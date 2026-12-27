const BASE = new URL("../assets/som/", import.meta.url).href;
const VERSAO = new URL(import.meta.url).search;
const FOLGA = 0.12;
const PECAS = {
  porta: [[0.07, 4.52]],
  passo: [[4.65, 1.09], [5.8, 1.09], [6.95, 1.09], [8.1, 1.09], [9.25, 1.09]],
  taca: [[10.4, 3.12], [13.58, 3.12], [16.76, 3.12], [19.94, 3.12], [23.12, 3.12]],
  talher: [[26.3, 2.32], [28.68, 2.32], [31.06, 2.32]],
};

export async function criaSom(ctx, celular = false) {
  const base = celular ? 760 : 260, forca = celular ? 1.35 : 1;
  const pega = async (nome) => ctx.decodeAudioData(await fetch(BASE + nome + ".mp3" + VERSAO).then((r) => {
    if (!r.ok) throw new Error("som " + nome + ": " + r.status);
    return r.arrayBuffer();
  }));
  const [musica, vozes, avulsos] = await Promise.all(["musica", "vozes", "avulsos"].map(pega));
  const ganho = (v, para) => { const g = ctx.createGain(); g.gain.value = v; g.connect(para); return g; };
  const abafa = (para) => { const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 300; f.Q.value = 0.3; f.connect(para); return f; };

  const teto = ctx.createDynamicsCompressor();
  teto.threshold.value = -9; teto.knee.value = 6; teto.ratio.value = 14; teto.attack.value = 0.003; teto.release.value = 0.2;
  if (celular) teto.connect(ctx.destination);
  const mestre = ganho(0, celular ? teto : ctx.destination);
  const parede = abafa(mestre), parede2 = abafa(parede);
  const gMusica = ganho(0.3, parede2), gVozes = ganho(0.1, parede2), gSalao = ganho(0.3, parede2), gPerto = ganho(0.55, mestre);
  const laco = (som, dura, para) => {
    const f = ctx.createBufferSource();
    f.buffer = som; f.loop = true; f.loopStart = FOLGA; f.loopEnd = FOLGA + dura;
    f.connect(para); f.start(0, FOLGA);
  };
  laco(musica, 60.95238, gMusica);
  laco(vozes, 34, gVozes);

  const toca = (tipo, para, volume, lado = 0, ritmo = 1) => {
    const [de, dura] = PECAS[tipo][Math.floor(Math.random() * PECAS[tipo].length)];
    const f = ctx.createBufferSource(), pan = ctx.createStereoPanner();
    f.buffer = avulsos; f.playbackRate.value = ritmo; pan.pan.value = lado;
    f.connect(pan).connect(ganho(volume, para));
    f.start(0, de, dura);
  };

  let proxima = ctx.currentTime + 2.5, pe = 1, ultimoPasso = 0;
  const vai = (p, v, tempo) => p.setTargetAtTime(v, ctx.currentTime, tempo);
  return {
    volume(v) { vai(mestre.gain, v * forca, v ? (celular ? 0.25 : 0.5) : 0.16); },
    ajusta({ abre, fundo, fora }) {
      const k = fora ? 0.22 : Math.sqrt(Math.min(Math.max(abre, 0), 1)), corte = base * (9000 / base) ** k;
      [parede, parede2].forEach((f) => vai(f.frequency, corte, 0.18));
      vai(gMusica.gain, fora ? 0.26 : 0.34 + 0.2 * k + 0.24 * fundo, 0.35);
      vai(gVozes.gain, fora ? 0.07 : 0.11 + 0.05 * k, 0.35);
      if (ctx.currentTime < proxima) return;
      proxima = ctx.currentTime + 3.5 + Math.random() * 6.5;
      if (k > 0.3) toca(Math.random() < 0.55 ? "taca" : "talher", gSalao, 0.3 + Math.random() * 0.5, Math.random() * 1.5 - 0.75, 0.94 + Math.random() * 0.12);
    },
    porta() { toca("porta", gPerto, 0.9); },
    passo() {
      if (ctx.currentTime - ultimoPasso < 0.22) return;
      ultimoPasso = ctx.currentTime;
      pe = -pe;
      toca("passo", gPerto, 0.5 + Math.random() * 0.14, pe * 0.14, 0.95 + Math.random() * 0.1);
    },
  };
}
