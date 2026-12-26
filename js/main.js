const CONFIG = {
  whatsapp: "554898079937",

  cardapio: [
    {
      categoria: "Entradas",
      pratos: [
        { nome: "Canapés de salmão defumado", desc: "Pão tostado, cream cheese e ervas", foto: "assets/img/prato-entrada" },
        { nome: "Bruschetta de tomate", desc: "Pão italiano, tomate fresco e manjericão", foto: "assets/img/prato-bruschetta" },
        { nome: "Tábua de frios", desc: "Queijos, embutidos, castanhas e geleia", foto: "assets/img/prato-frios" },
        { nome: "Caldo verde", desc: "Servido em copinhos, com linguiça", foto: "assets/img/prato-caldo-verde" },
      ],
    },
    {
      categoria: "Pratos principais",
      pratos: [
        { nome: "Carne assada ao molho", desc: "Fatiada, com alecrim e molho da casa", foto: "assets/img/prato-carne" },
        { nome: "Frango ao molho de mostarda", desc: "Peito grelhado com molho cremoso", foto: "assets/img/prato-frango" },
        { nome: "Lombo com abacaxi", desc: "Assado lentamente, abacaxi caramelizado", foto: "assets/img/prato-lombo" },
        { nome: "Peixe ao molho de alcaparras", desc: "Filé grelhado na manteiga", foto: "assets/img/prato-peixe" },
      ],
    },
    {
      categoria: "Acompanhamentos",
      pratos: [
        { nome: "Gratinado de batatas", desc: "Batatas em creme com queijo dourado", foto: "assets/img/prato-gratinado" },
        { nome: "Arroz à grega", desc: "Com legumes e uvas-passas", foto: "assets/img/prato-arroz" },
        { nome: "Salada da estação", desc: "Folhas, tomate-cereja e molho de mostarda e mel", foto: "assets/img/prato-salada" },
        { nome: "Farofa da casa", desc: "Com bacon e cebola dourada", foto: "assets/img/prato-farofa" },
      ],
    },
    {
      categoria: "Sobremesas",
      pratos: [
        { nome: "Mousse de chocolate", desc: "Em taças individuais", foto: "assets/img/prato-mousse" },
        { nome: "Pudim de leite", desc: "Com calda de caramelo", foto: "assets/img/prato-pudim" },
        { nome: "Pavê de chocolate", desc: "Camadas de creme e biscoito", foto: "assets/img/prato-pave" },
        { nome: "Frutas da estação", desc: "Fatiadas e servidas no gelo", foto: "assets/img/prato-frutas" },
      ],
    },
  ],
};

(() => {
  const doc = document.documentElement;
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const temGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const animar = temGsap && !reduz;

  const topo = document.querySelector("[data-topo]");
  const topoAltura = () => topo.offsetHeight + (document.querySelector(".cornija")?.offsetHeight || 0);

  document.querySelectorAll("[data-ano]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  const serveMesa = () => document.querySelectorAll("[data-servida]").forEach((img) => { img.src = img.dataset.src; });
  const aoCarregar = (f) => (document.readyState === "complete" ? f() : window.addEventListener("load", f, { once: true }));
  if (!doc.classList.contains("tem-salao")) aoCarregar(serveMesa);

  let lenis = null;
  if (animar && typeof window.Lenis !== "undefined") {
    lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
    lenis.on("scroll", window.ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  let rolandoAte = 0, passeio = null, cenas = null;
  const rola = (y, { duration = 1.6, onComplete } = {}) => {
    rolandoAte = performance.now() + duration * 1000 + 120;
    cenas?.segue(y);
    lenis.scrollTo(y, { duration, lock: true, force: true, easing: (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2), onComplete });
  };

  const destino = (id, alvo = document.querySelector(id)) => {
    const topoDe = (el) => el.getBoundingClientRect().top + window.scrollY;
    if (doc.classList.contains("cenas-ativas")) {
      const comeco = topoDe(document.querySelector("[data-cenas]"));
      if (id === "#cozinha") return comeco + 1;
      if (id === "#experiencia") return comeco + window.innerHeight * 0.3;
      if (id === "#contato") return comeco + window.innerHeight * 0.48;
    }
    return topoDe(alvo) - topoAltura() + 1;
  };

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const alvo = document.querySelector(id);
      if (!alvo) return;
      e.preventDefault();
      const focar = () => {
        if (a.hasAttribute("data-abre-cardapio")) setTimeout(() => abreCardapio(), 900);
        else if (id === "#contato") setTimeout(() => document.getElementById("tipo").focus({ preventScroll: true }), 900);
        else if (id === "#conteudo") alvo.setAttribute("tabindex", "-1"), alvo.focus({ preventScroll: true });
      };
      if (lenis) {
        if (id === "#inicio") passeio?.aoInicio();
        rola(id === "#inicio" ? 0 : destino(id, alvo), { onComplete: focar });
      } else {
        alvo.scrollIntoView({ behavior: reduz ? "auto" : "smooth" });
        focar();
      }
      history.replaceState(null, "", id);
    });
  });

  const atualizaTopo = () => {
    topo.classList.toggle("is-livre", window.scrollY <= window.innerHeight * 0.55);
  };
  if (lenis) lenis.on("scroll", atualizaTopo);
  else window.addEventListener("scroll", atualizaTopo, { passive: true });
  atualizaTopo();

  const abreCardapio = iniciaPedido();

  const videos = [...document.querySelectorAll("[data-video]")];
  const ICONE_PAUSA = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const ICONE_PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
  videos.forEach((v) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "video__botao";
    const desenha = () => {
      const tocando = !v.paused;
      botao.innerHTML = tocando ? ICONE_PAUSA : ICONE_PLAY;
      botao.setAttribute("aria-label", tocando ? "Pausar vídeo" : "Reproduzir vídeo");
    };
    botao.addEventListener("click", () => {
      if (v.paused) {
        delete v.dataset.pausadoPeloUsuario;
        v.preload = "auto";
        v.play().catch(() => {});
      } else {
        v.dataset.pausadoPeloUsuario = "1";
        v.pause();
      }
    });
    v.addEventListener("play", desenha);
    v.addEventListener("pause", desenha);
    desenha();
    v.parentElement.appendChild(botao);
  });
  if (!reduz && "IntersectionObserver" in window) {
    const observa = new IntersectionObserver((entradas) => {
      entradas.forEach(({ target, isIntersecting }) => {
        if (isIntersecting && !target.dataset.pausadoPeloUsuario) {
          target.preload = "auto";
          target.play().catch(() => {});
        } else if (!isIntersecting) {
          target.pause();
        }
      });
    }, { threshold: 0.25 });
    videos.forEach((v) => observa.observe(v));
  }

  if (!animar) {
    if (doc.classList.contains("tem-salao")) aoCarregar(serveMesa);
    doc.classList.remove("js-motion", "tem-salao");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  doc.classList.add("js-motion");

  const cena = document.querySelector("[data-cena]");
  const salao = document.querySelector("[data-salao]");
  const brilho = document.querySelector("[data-brilho]");
  const conteudo = document.querySelector("[data-abertura-conteudo]");

  const entrada = gsap.timeline({ defaults: { ease: "power3.out" } });
  entrada
    .fromTo("[data-camada]", { opacity: 0.2 }, { opacity: 1, duration: 2.2, ease: "power2.out" }, 0)
    .fromTo(salao, { scale: 1.08 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0)
    .fromTo(brilho, { opacity: 0 }, { opacity: 1, duration: 2.2, ease: "power1.inOut" }, 0.3)
    .from(topo, { yPercent: -100, duration: 1, clearProps: "transform" }, 0.2)
    .from("[data-linha]", { yPercent: 115, duration: 1.1, stagger: 0.14 }, 0.35)
    .from(".abertura [data-entra]", { opacity: 0, y: 18, duration: 0.9, stagger: 0.12 }, 0.95)
    .from(".trilho", { opacity: 0, duration: 1.2 }, 1.1);

  gsap.to(brilho, { opacity: 0.82, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.6 });

  const camada = document.querySelector("[data-camada]");
  const usaSalao = doc.classList.contains("tem-salao") && podeSalao();
  if (!usaSalao) aoCarregar(serveMesa);
  doc.classList.toggle("tem-salao", usaSalao);

  const avancaFoto = () => gsap.timeline({
    scrollTrigger: { trigger: "[data-abertura]", start: "top top", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true },
  })
    .fromTo(camada,
      { y: () => -Math.max(0, camada.offsetHeight - cena.offsetHeight) * 0.13 },
      { y: () => -Math.max(0, camada.offsetHeight - cena.offsetHeight) * 0.5, ease: "power1.inOut", duration: 0.7 }, 0)
    .fromTo(cena, { scale: 1 }, { scale: () => (window.innerWidth < window.innerHeight ? 2.1 : 1.6), ease: "sine.out", duration: 1, immediateRender: false }, 0)
    .to(conteudo, { y: "-=70", ease: "power1.in", duration: 0.2 }, 0)
    .fromTo(conteudo, { autoAlpha: 1 }, { autoAlpha: 0, ease: "power1.in", duration: 0.2, immediateRender: false }, 0)
    .fromTo(".abertura__rolagem, .trilho", { autoAlpha: 1 }, { autoAlpha: 0, ease: "none", duration: 0.1, immediateRender: false }, 0)
    .to("[data-scrim]", { opacity: 0.25, ease: "none", duration: 0.25 }, 0.08)
    .to("[data-servida]", { opacity: 1, ease: "sine.inOut", duration: 0.12, stagger: 0.08 }, 0.12);

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const px = gsap.quickTo(salao, "x", { duration: 1.4, ease: "power3.out" });
    const py = gsap.quickTo(salao, "y", { duration: 1.4, ease: "power3.out" });
    document.querySelector("[data-abertura]").addEventListener("pointermove", (e) => {
      px((e.clientX / window.innerWidth - 0.5) * -18);
      py((e.clientY / window.innerHeight - 0.5) * -12);
    });
  }

  const poeira = iniciaPoeira(document.querySelector("[data-poeira]"));
  if (usaSalao) passeio = iniciaPasseio();
  if (!usaSalao) avancaFoto();

  const palcoAbertura = document.querySelector(".abertura__palco");
  const mostraAbertura = (on) => {
    palcoAbertura.style.visibility = on ? "" : "hidden";
    doc.classList.toggle("fora-da-abertura", !on);
    poeira(on);
    passeio?.visivel(on);
  };
  ScrollTrigger.create({
    trigger: "[data-cenas]", start: "top top",
    onEnter: () => mostraAbertura(false),
    onLeaveBack: () => mostraAbertura(true),
  });

  const revelaPorRolagem = (sel) => {
    gsap.set(sel, { opacity: 0, y: 40 });
    ScrollTrigger.batch(sel, {
      start: "top 86%",
      once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.1, overwrite: true }),
    });
  };

  const fotos = [...document.querySelectorAll("[data-foto]")];
  const abreFoto = (foto) => gsap.timeline()
    .fromTo(foto.querySelector(".foto__janela"), { clipPath: "inset(100% -8px -8px -8px)" }, { clipPath: "inset(-8px -8px -60px -8px)", duration: 1.1, ease: "expo.out", clearProps: "clipPath" })
    .from(foto.querySelector(".foto__video"), { scale: 1.18, duration: 1.4, ease: "expo.out" }, 0)
    .from(foto.querySelector("figcaption"), { opacity: 0, y: 10, duration: 0.7, ease: "power2.out" }, 0.45);

  revelaPorRolagem(".cozinha [data-revela]");
  fotos.forEach((foto, i) => {
    gsap.timeline({ scrollTrigger: { trigger: foto, start: "top 88%", once: true }, delay: i * 0.1 }).add(abreFoto(foto));
  });
  gsap.from(".cardapio__fio", {
    scaleX: 0, transformOrigin: "left center", duration: 1.2, ease: "power2.out", stagger: 0.1,
    scrollTrigger: { trigger: ".cardapio", start: "top 85%", once: true },
  });

  gsap.fromTo("[data-guardanapo]", { scaleY: 0.06, opacity: 0.4 }, {
    scaleY: 1, opacity: 1, duration: 1.2, ease: "power3.out", clearProps: "transform,opacity",
    scrollTrigger: { trigger: ".rodape", start: "top 96%", once: true },
  });

  const palco = "(min-width: 1180px) and (min-height: 700px)";
  const mm = gsap.matchMedia();

  mm.add(palco, () => {
    doc.classList.add("cenas-ativas");
    const caixa = document.querySelector("[data-cenas]");
    const cozinha = document.querySelector(".cozinha");
    const experiencia = document.querySelector(".experiencia");
    const miolo = document.querySelector(".experiencia__inner");
    const contato = document.querySelector(".contato__inner");
    const parede = document.querySelector(".fundo-salao").cloneNode(true);
    parede.className = "cenas__parede";
    caixa.firstElementChild.prepend(parede);
    const lado = { x: 0 };
    let alvo = 0, mira = 0, medida = { inicio: 0, alto: 0 };

    const topoCenas = () => caixa.getBoundingClientRect().top + window.scrollY;
    const painelEm = (y) => {
      const desce = (y - topoCenas()) / window.innerHeight;
      return desce >= 0.39 ? 2 : desce >= 0.15 ? 1 : 0;
    };
    const desloca = (el, vw) => { el.style.transform = vw ? `translate3d(${vw}vw, 0, 0)` : ""; };
    const poe = () => {
      const { x } = lado;
      desloca(cozinha, -104 * Math.min(x, 1));
      desloca(miolo, (1 - x) * 100);
      desloca(contato, (2 - x) * 100);
      cozinha.style.visibility = x < 1 ? "" : "hidden";
      experiencia.style.visibility = x > 0 && x < 2 ? "" : "hidden";
      contato.style.visibility = x > 1 ? "" : "hidden";
    };
    const fixa = (n) => {
      gsap.killTweensOf(lado);
      alvo = lado.x = n;
      poe();
    };
    const painel = (n) => {
      if (n === alvo) return;
      alvo = n;
      gsap.to(lado, { x: n, duration: Math.abs(n - lado.x) > 1.2 ? 1.4 : 1, ease: "power2.inOut", overwrite: true, onUpdate: poe });
    };
    const cruza = (n) => () => painel(performance.now() < rolandoAte ? mira : n);

    cenas = {
      segue(y) {
        const inicio = topoCenas(), alto = window.innerHeight, agora = window.scrollY;
        mira = y < inicio - 4 ? alvo : painelEm(y);
        if (agora < inicio - alto * 0.97) fixa(mira);
        else if (agora >= inicio - 4 && agora <= inicio + alto * 0.48 + 6) painel(mira);
      },
    };

    ScrollTrigger.create({ trigger: caixa, start: "top top-=15%", onEnter: cruza(1), onLeaveBack: cruza(0) });
    ScrollTrigger.create({ trigger: caixa, start: "top top-=39%", onEnter: cruza(2), onLeaveBack: cruza(1) });
    ScrollTrigger.create({ trigger: caixa, start: "top 97%", onLeaveBack: () => fixa(0) });

    const guarda = () => { medida = { inicio: topoCenas(), alto: window.innerHeight }; };
    const mantem = () => {
      const y = window.scrollY, { inicio, alto } = medida;
      if (lenis && y >= inicio - 4 && y <= inicio + alto * 0.48 + 6) {
        mira = alvo;
        rolandoAte = performance.now() + 600;
        lenis.scrollTo(destino(["#cozinha", "#experiencia", "#contato"][alvo]), { immediate: true, force: true });
      }
      guarda();
    };
    window.addEventListener("resize", mantem);

    ScrollTrigger.refresh();
    fixa(painelEm(window.scrollY));
    guarda();
    window.addEventListener("load", guarda, { once: true });
    ScrollTrigger.addEventListener("refresh", guarda);
    return () => {
      cenas = null;
      window.removeEventListener("resize", mantem);
      window.removeEventListener("load", guarda);
      ScrollTrigger.removeEventListener("refresh", guarda);
      gsap.killTweensOf(lado);
      parede.remove();
      [cozinha, miolo, contato, experiencia].forEach((el) => { el.style.transform = el.style.visibility = ""; });
      doc.classList.remove("cenas-ativas");
    };
  });

  mm.add(`not all and ${palco}`, () => {
    revelaPorRolagem(".experiencia [data-revela], .contato [data-revela]");
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());

  function podeSalao() {
    const rede = navigator.connection;
    if (!lenis || rede?.saveData || /2g|3g/.test(rede?.effectiveType || "")) return false;
    if ((navigator.deviceMemory || 8) < 4 || (navigator.hardwareConcurrency || 8) < 4) return false;
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  }

  function iniciaPasseio() {
    const abertura = document.querySelector("[data-abertura]");
    const tela = document.querySelector("[data-tres]");
    const toque = window.matchMedia("(pointer: coarse)").matches;
    const camera = { s: 0, abre: 0, px: 0, py: 0 };
    const NOMES = ["entrada", "mesa", "pratos", "data"];
    let salao3d = null, acabou = false, naTela = true, sujo = true, lentos = 0, seguidos = 0, chama = 0;
    let parada = 0, anda = null, andaAte = 0, pendente = 0, mestra = null, comeca = null;
    gsap.ticker.lagSmoothing(400, 33);

    const montaMestra = (nos) => {
      mestra = gsap.timeline({ paused: true })
        .addLabel("entrada", 0)
        .to(camera, { abre: 1, duration: 2.3, ease: "power2.inOut" }, 0.1)
        .to(camera, { s: nos[3], duration: 4.3, ease: "power2.inOut" }, 0.55)
        .addLabel("mesa", 4.85)
        .to(camera, { s: nos[4], duration: 2, ease: "power2.inOut" }, 4.85)
        .addLabel("pratos", 6.85)
        .to(camera, { s: nos[9], duration: 4.6, ease: "power2.inOut" }, 6.85)
        .addLabel("data", 11.45);
    };

    const botoes = [...document.querySelectorAll("[data-ir]")];
    const textos = {
      entrada: [conteudo, document.querySelector(".abertura__rolagem"), document.querySelector("[data-scrim]")],
      mesa: [document.querySelector(".parada--mesa")],
      pratos: [document.querySelector(".parada--pratos")],
      data: [document.querySelector(".parada--data")],
    };
    const guia = [document.querySelector(".roteiro")];
    const some = (el, d) => {
      el.inert = true;
      gsap.to(el, { opacity: 0.003, y: el.matches("[data-scrim]") ? 0 : -18 * d, duration: 0.4, ease: "power2.in", overwrite: true });
    };
    const surge = (el, d, espera) => {
      gsap.killTweensOf(el);
      gsap.set(el, { y: el.matches("[data-scrim]") ? 0 : 26 * d });
      gsap.to(el, { opacity: 1, y: 0, duration: 0.7, delay: espera, ease: "power3.out", onStart: () => { el.inert = false; } });
    };
    const mostra = (nome, d, espera) => {
      NOMES.forEach((n) => { if (n !== nome) textos[n].forEach((el) => some(el, d)); });
      textos[nome].forEach((el, i) => surge(el, d, espera + i * 0.08));
      if (nome === "entrada") guia.forEach((el) => some(el, 0));
      else if (guia[0].inert) guia.forEach((el) => surge(el, 0, espera));
      botoes.forEach((b) => (b.dataset.ir === nome ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
    };
    NOMES.slice(1).forEach((n) => { textos[n][0].inert = true; });
    guia.forEach((el) => { el.inert = true; });
    botoes[0].setAttribute("aria-current", "step");

    const irPara = (n) => {
      if (n < 0 || n >= NOMES.length || (n === parada && !pendente)) return;
      if (!mestra) { pendente = n; doc.classList.add("salao-espera"); comeca(); return; }
      const agora = mestra.time(), alvo = mestra.labels[NOMES[n]];
      const d = alvo < agora ? -1 : 1;
      const dura = Math.max(0.6, Math.abs(alvo - agora) * (d < 0 ? 0.6 : 1) / (Math.abs(n - parada) > 1 ? 1.7 : 1));
      anda?.kill();
      parada = n;
      andaAte = performance.now() + dura * 1000;
      mostra(NOMES[n], d, Math.max(0.3, dura - 0.95));
      anda = gsap.to(mestra, { time: alvo, duration: dura, ease: "none" });
    };
    const aoInicio = () => {
      if (window.scrollY < window.innerHeight * 0.5) { irPara(0); return; }
      anda?.kill();
      mestra?.time(0);
      parada = 0;
      mostra("entrada", -1, 0.9);
    };

    const trilho = () => (doc.classList.contains("cenas-ativas") ? ["#cozinha", "#experiencia", "#contato"] : ["#cozinha"]).map((id) => destino(id));
    const lugar = (t) => t.filter((y) => window.scrollY >= y - 4).length;
    const ocupado = () => performance.now() < Math.max(rolandoAte, andaAte - 150);
    const passo = (d) => {
      if (ocupado()) return;
      const t = trilho(), i = lugar(t);
      if (i > 0) {
        if (d > 0 && i < t.length) rola(t[i], { duration: 1 });
        else if (d < 0) rola(i > 1 ? t[i - 2] : 0, { duration: i > 1 ? 1 : 1.15 });
      } else if (d > 0 && parada === NOMES.length - 1) rola(t[0], { duration: 1.25 });
      else irPara(parada + d);
    };

    let ultimo = 0, forca = 0, chegou = false;
    const roda = (e) => {
      if (e.ctrlKey) return;
      const t = trilho(), i = lugar(t), fim = t[t.length - 1];
      const deitado = t.length > 1 && i > 0 && Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (deitado && e.target.closest?.(".abas")) return;
      const delta = deitado ? e.deltaX : e.deltaY;
      const agora = performance.now(), d = Math.abs(delta);
      const novo = agora - ultimo > 160 || d > forca * 1.6 + 4;
      ultimo = agora;
      forca = d;
      if (i === t.length) {
        const sobe = delta < 0 && Math.max(lenis.targetScroll ?? 0, window.scrollY) + (deitado ? 0 : delta * 0.9) <= fim + (deitado ? 6 : 0);
        if (novo && !ocupado()) chegou = false;
        if (!sobe && !chegou && !ocupado()) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!sobe || ocupado()) return;
        if (window.scrollY > fim + 6) lenis.scrollTo(fim, { duration: 0.4 });
        else if (novo) passo(-1);
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      if (novo && d > 3 && !(deitado && i === 1 && delta < 0)) { passo(Math.sign(delta)); chegou = true; }
    };

    const emCampo = (el) => el.closest?.("input, select, textarea");
    const teclas = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || emCampo(e.target)) return;
      const desce = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey && !e.target.closest?.("a, button, summary"));
      const sobe = e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey);
      if (!desce && !sobe && e.key !== "Home") return;
      const t = trilho(), livre = lugar(t) === t.length;
      if (e.key === "Home") { e.preventDefault(); aoInicio(); rola(0); return; }
      if (livre && (desce || window.scrollY > t[t.length - 1] + 6)) return;
      e.preventDefault();
      if (!e.repeat) passo(desce ? 1 : -1);
    };

    let x0 = 0, y0 = 0, preso = false;
    const toca = (e) => {
      const t = trilho();
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
      preso = lugar(t) < t.length ? "sempre" : window.scrollY <= t[t.length - 1] + 3 ? "borda" : "";
    };
    const move = (e) => {
      if (!preso || e.touches.length > 1 || e.target.closest?.("input[type=range]")) return;
      if (preso === "borda" && e.touches[0].clientY <= y0) { preso = ""; return; }
      if (e.cancelable) e.preventDefault();
      e.stopImmediatePropagation();
    };
    const larga = (e) => {
      if (!preso) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      const t = trilho(), i = lugar(t);
      if (Math.abs(dy) > 36 && Math.abs(dy) > Math.abs(dx)) passo(dy < 0 ? 1 : -1);
      else if (Math.abs(dx) > 48 && t.length > 1 && i > 0 && (i > 1 || dx < 0)) passo(dx < 0 ? 1 : -1);
      preso = false;
    };

    let assenta = 0;
    const acomoda = () => {
      clearTimeout(assenta);
      assenta = setTimeout(() => {
        if (acabou || ocupado() || preso || emCampo(document.activeElement)) return;
        const y = window.scrollY, fim = destino("#cozinha");
        if (y > 2 && y < fim - 6) rola(y > fim * 0.4 ? fim : 0, { duration: 0.7 });
      }, 180);
    };

    const ouve = (liga) => {
      const f = liga ? "addEventListener" : "removeEventListener";
      window[f]("wheel", roda, { passive: false, capture: true });
      window[f]("keydown", teclas);
      window[f]("touchstart", toca, { passive: true, capture: true });
      window[f]("touchmove", move, { passive: false, capture: true });
      window[f]("touchend", larga, { passive: true, capture: true });
      window[f]("scroll", acomoda, { passive: true });
    };
    ouve(true);
    acomoda();

    botoes.forEach((b) => b.addEventListener("click", () => irPara(NOMES.indexOf(b.dataset.ir))));
    document.querySelector(".abertura__rolagem").addEventListener("click", (e) => {
      if (acabou) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      irPara(1);
    }, true);

    const agenda = document.querySelector("[data-agenda]");
    const nota = agenda.querySelector("[data-agenda-nota]");
    const textoNota = nota.textContent;
    const pedido = document.querySelector("[data-pedido]");
    agenda.data.min = pedido.data.min;
    agenda.addEventListener("input", (e) => {
      e.target.removeAttribute("aria-invalid");
      nota.textContent = textoNota;
      nota.classList.remove("is-erro");
    });
    agenda.addEventListener("submit", (e) => {
      e.preventDefault();
      const falhas = [];
      if (!agenda.data.value || agenda.data.value < agenda.data.min) falhas.push([agenda.data, "Informe uma data a partir de hoje."]);
      const n = Number(agenda.pessoas.value);
      if (!(n >= 10 && n <= 2000)) falhas.push([agenda.pessoas, "Informe a partir de 10 pessoas."]);
      if (falhas.length) {
        falhas.forEach(([campo]) => campo.setAttribute("aria-invalid", "true"));
        nota.textContent = falhas.map(([, texto]) => texto).join(" ");
        nota.classList.add("is-erro");
        falhas[0][0].focus({ preventScroll: true });
        return;
      }
      for (const nome of ["data", "pessoas"]) {
        pedido[nome].value = agenda[nome].value;
        pedido[nome].dispatchEvent(new Event("input", { bubbles: true }));
        pedido[nome].dispatchEvent(new Event("change", { bubbles: true }));
      }
      document.querySelector(".topo__cta").click();
    });

    const mede = () => {
      if (!salao3d) return;
      const l = tela.clientWidth, a = tela.clientHeight;
      salao3d.mede(l, a, salao3d.estado.dpr);
      sujo = true;
    };

    const quadro = (t, passou) => {
      if (!salao3d || !naTela || document.hidden) return;
      const e = salao3d.estado;
      if (e.s !== camera.s || e.abre !== camera.abre || e.px !== camera.px || e.py !== camera.py) sujo = true;
      if (!sujo) {
        seguidos = 0;
        if (!toque && camera.abre > 0.5 && t - chama > 0.066) {
          chama = t;
          salao3d.comum.uHora.value = t;
          salao3d.desenha(true);
        }
        return;
      }
      salao3d.comum.uHora.value = t;
      Object.assign(e, camera);
      salao3d.desenha();
      sujo = false;
      seguidos += 1;
      if (seguidos < 20) return;
      lentos = lentos * 0.94 + Math.min(passou, 60) * 0.06;
      if (lentos > 24 && e.dpr > 0.8) {
        salao3d.mede(e.l, e.a, Math.max(0.8, e.dpr * 0.85));
        salao3d.desenha();
        lentos = 16;
        seguidos = 0;
      }
    };

    const desiste = () => {
      if (acabou) return;
      acabou = true;
      const y = window.scrollY, antes = abertura.offsetHeight;
      ouve(false);
      anda?.kill();
      clearTimeout(limite);
      serveMesa();
      gsap.killTweensOf([conteudo, ...textos.entrada]);
      textos.entrada.forEach((el) => { el.inert = false; });
      gsap.set(textos.entrada, { clearProps: "opacity,transform,visibility" });
      doc.classList.remove("tem-salao", "salao-pronto", "salao-espera");
      gsap.ticker.lagSmoothing(0);
      const encolheu = antes - abertura.offsetHeight;
      gsap.ticker.remove(quadro);
      window.removeEventListener("resize", mede);
      salao3d = null;
      avancaFoto();
      ScrollTrigger.refresh();
      lenis.scrollTo(y > antes - window.innerHeight ? y - encolheu : 0, { immediate: true, force: true });
    };

    let limite = 0;
    const carrega = async () => {
      limite = setTimeout(desiste, 20000);
      try {
        const { criaSalao } = await import("./salao.js?v=5");
        salao3d = await criaSalao({ canvas: tela, leve: toque, dprMax: toque ? 1.5 : 1.75 });
        tela.addEventListener("salao-perdido", desiste, { once: true });
        mede();
        const ms = await salao3d.prova();
        if (ms > 45) { salao3d.descarta(); throw new Error("aparelho lento para a cena"); }
        if (ms > 22) salao3d.estado.dpr = Math.max(0.8, salao3d.estado.dpr * 0.8);
        mede();
        window.addEventListener("resize", mede);
        if (acabou) { salao3d.descarta(); return; }
        clearTimeout(limite);
        Object.assign(salao3d.estado, camera);
        salao3d.desenha();
        gsap.ticker.add(quadro);
        montaMestra(salao3d.nos);
        requestAnimationFrame(() => doc.classList.add("salao-pronto"));
        if (pendente) {
          const n = pendente;
          setTimeout(() => { doc.classList.remove("salao-espera"); irPara(n); pendente = 0; }, 350);
        }
      } catch (erro) {
        console.warn("Salão 3D indisponível, a página segue com a foto.", erro);
        desiste();
      }
    };
    entrada.timeScale(1.25);
    aoCarregar(() => ["js/salao.js?v=5", "js/vendor/three-salao.min.js", "assets/3d/salao.glb?v=5", "assets/3d/luz_frente_f.webp?v=5", "assets/3d/luz_moveis.webp?v=5"].forEach((href) => {
      document.head.append(Object.assign(document.createElement("link"), { rel: "prefetch", href }));
    }));
    let pediu = false;
    comeca = () => {
      if (pediu) return;
      pediu = true;
      carrega();
    };
    entrada.call(() => aoCarregar(comeca), null, 2.05);

    if (!toque) {
      const px = gsap.quickTo(camera, "px", { duration: 1.4, ease: "power3.out" });
      const py = gsap.quickTo(camera, "py", { duration: 1.4, ease: "power3.out" });
      abertura.addEventListener("pointermove", (e) => {
        px(e.clientX / window.innerWidth - 0.5);
        py(0.5 - e.clientY / window.innerHeight);
      });
    }

    return { aoInicio: () => { if (!acabou) aoInicio(); }, visivel(on) { naTela = on; sujo = on; } };
  }

  function iniciaPoeira(canvas) {
    const ctx = canvas.getContext("2d");
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sc = sprite.getContext("2d");
    const g = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,226,160,1)");
    g.addColorStop(0.25, "rgba(240,190,100,0.55)");
    g.addColorStop(1, "rgba(214,170,85,0)");
    sc.fillStyle = g;
    sc.fillRect(0, 0, 64, 64);

    let w = 0, h = 0, dpr = 1, particulas = [], ativo = false, raf = 0;
    const nova = (y) => ({
      x: Math.random() * w,
      y: y ?? Math.random() * h,
      r: 2 + Math.random() * 6,
      vy: 0.08 + Math.random() * 0.32,
      fase: Math.random() * Math.PI * 2,
      amp: 0.2 + Math.random() * 0.5,
      brilho: 0.25 + Math.random() * 0.6,
    });
    const medir = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(70, Math.round(w / 22));
      particulas = Array.from({ length: n }, () => nova());
    };
    const quadro = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particulas) {
        p.y -= p.vy;
        p.x += Math.sin(t * 0.0004 + p.fase) * p.amp * 0.3;
        if (p.y < -10) Object.assign(p, nova(h + 10));
        const pisca = 0.55 + 0.45 * Math.sin(t * 0.0015 + p.fase);
        ctx.globalAlpha = p.brilho * pisca;
        ctx.drawImage(sprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }
      raf = requestAnimationFrame(quadro);
    };
    let liberada = true;
    const liga = (on) => {
      if (on === ativo) return;
      ativo = on;
      if (on) raf = requestAnimationFrame(quadro);
      else cancelAnimationFrame(raf);
    };
    medir();
    window.addEventListener("resize", medir);
    new IntersectionObserver(([e]) => liga(liberada && e.isIntersecting && !document.hidden)).observe(canvas);
    document.addEventListener("visibilitychange", () => liga(liberada && !document.hidden && canvas.getBoundingClientRect().bottom > 0));
    gsap.fromTo(canvas, { opacity: 0 }, { opacity: 1, duration: 2, delay: 1 });
    return (on) => { liberada = on; liga(on && !document.hidden); };
  }
})();

function iniciaCardapio() {
  const abas = document.querySelector("[data-abas]");
  const grade = document.querySelector("[data-pratos]");
  const lista = document.querySelector("[data-selecao-lista]");
  const vazio = document.querySelector("[data-selecao-vazio]");
  const total = document.querySelector("[data-selecao-total]");
  if (!abas || !grade) return { pratosEscolhidos: () => [], abreCardapio: () => {} };

  const check = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const fotoHtml = (p) => p.foto
    ? `<span class="prato__foto"><picture><source srcset="${p.foto}.webp" type="image/webp"><img src="${p.foto}.jpg" alt="" width="480" height="360" loading="lazy" decoding="async"></picture></span>`
    : "";

  const botoesAba = [];
  CONFIG.cardapio.forEach((cat, i) => {
    const aba = document.createElement("button");
    aba.type = "button";
    aba.className = "aba";
    aba.id = `aba-${i}`;
    aba.setAttribute("role", "tab");
    aba.setAttribute("aria-controls", "pratos-painel");
    aba.innerHTML = `${cat.categoria} <span class="aba__conta" hidden>0</span>`;
    aba.addEventListener("click", () => seleciona(i, true));
    abas.appendChild(aba);
    botoesAba.push(aba);

    cat.pratos.forEach((p, j) => {
      const card = document.createElement("label");
      card.className = "prato";
      card.dataset.cat = i;
      const id = `prato-${i}-${j}`;
      card.innerHTML = `<input class="prato__check" type="checkbox" id="${id}" value="${p.nome}" data-cat="${i}"><span class="prato__info"><span class="prato__nome">${p.nome}</span><span class="prato__desc">${p.desc || ""}</span></span>${fotoHtml(p)}<span class="prato__marca" aria-hidden="true">${check}</span>`;
      grade.appendChild(card);
    });
  });
  grade.id = "pratos-painel";

  abas.addEventListener("keydown", (e) => {
    const atual = botoesAba.findIndex((b) => b.getAttribute("aria-selected") === "true");
    const mapa = { ArrowRight: atual + 1, ArrowLeft: atual - 1, Home: 0, End: botoesAba.length - 1 };
    if (!(e.key in mapa)) return;
    e.preventDefault();
    const n = (mapa[e.key] + botoesAba.length) % botoesAba.length;
    seleciona(n, true);
    botoesAba[n].focus();
  });

  function seleciona(i, animar) {
    botoesAba.forEach((b, k) => {
      b.setAttribute("aria-selected", String(k === i));
      b.tabIndex = k === i ? 0 : -1;
    });
    grade.setAttribute("aria-labelledby", botoesAba[i].id);
    grade.querySelectorAll(".prato").forEach((c) => { c.hidden = Number(c.dataset.cat) !== i; });
    if (animar && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      grade.classList.remove("is-trocando");
      void grade.offsetWidth;
      grade.classList.add("is-trocando");
    }
  }
  seleciona(0, false);

  const marcados = () => [...grade.querySelectorAll(".prato__check:checked")];
  const atualiza = () => {
    const sel = marcados();
    total.textContent = sel.length === 1 ? "1 prato" : `${sel.length} pratos`;
    vazio.hidden = sel.length > 0;
    lista.replaceChildren(...sel.map((c) => {
      const li = document.createElement("li");
      li.className = "selecao__item";
      li.append(c.value);
      const tirar = document.createElement("button");
      tirar.type = "button";
      tirar.className = "selecao__tirar";
      tirar.setAttribute("aria-label", `Tirar ${c.value}`);
      tirar.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      tirar.addEventListener("click", () => { c.checked = false; atualiza(); });
      li.append(tirar);
      return li;
    }));
    botoesAba.forEach((b, k) => {
      const n = sel.filter((c) => Number(c.dataset.cat) === k).length;
      const conta = b.querySelector(".aba__conta");
      conta.textContent = n;
      conta.hidden = n === 0;
    });
  };
  grade.addEventListener("change", atualiza);
  grade.addEventListener("change", () => {
    const n = marcados().length;
    conta.textContent = n;
    conta.hidden = n === 0;
  });
  atualiza();

  const botao = document.querySelector("[data-escolha-botao]");
  const corpo = document.querySelector("[data-escolha-corpo]");
  const conta = document.querySelector("[data-escolha-conta]");
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const alterna = (abrir) => {
    botao.setAttribute("aria-expanded", String(abrir));
    corpo.classList.toggle("is-aberto", abrir);
    corpo.inert = !abrir;
    if (abrir && !reduz) {
      grade.classList.remove("is-trocando");
      void grade.offsetWidth;
      grade.classList.add("is-trocando");
    }
  };
  botao.addEventListener("click", () => alterna(botao.getAttribute("aria-expanded") !== "true"));
  const abreCardapio = () => {
    if (botao.getAttribute("aria-expanded") !== "true") alterna(true);
    botao.focus({ preventScroll: true });
  };
  corpo.addEventListener("transitionend", (e) => {
    if (e.target === corpo && window.ScrollTrigger) window.ScrollTrigger.refresh();
  });
  lista.addEventListener("click", () => {
    const n = marcados().length;
    conta.textContent = n;
    conta.hidden = n === 0;
  });

  const pratosEscolhidos = () => CONFIG.cardapio
    .map((cat, k) => [cat.categoria, marcados().filter((c) => Number(c.dataset.cat) === k).map((c) => c.value)])
    .filter(([, nomes]) => nomes.length)
    .map(([categoria, nomes]) => `• ${categoria}: ${nomes.join(", ")}`);
  return { pratosEscolhidos, abreCardapio };
}

function iniciaPedido() {
  const form = document.querySelector("[data-pedido]");
  if (!form) return () => {};
  const { pratosEscolhidos, abreCardapio } = iniciaCardapio();
  const status = form.querySelector("[data-pedido-status]");
  const botao = form.querySelector('button[type="submit"]');
  const rotuloBotao = botao.innerHTML;
  const hoje = new Date();
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  form.data.min = iso(hoje);

  const regras = {
    tipo: (v) => v !== "",
    data: (v) => v !== "" && v >= form.data.min,
    pessoas: (v) => Number(v) >= 10 && Number(v) <= 2000,
  };
  const marca = (nome, ok) => {
    const campo = form[nome];
    const erro = document.getElementById(`${nome}-erro`);
    campo.setAttribute("aria-invalid", String(!ok));
    const dica = document.getElementById(`${nome}-dica`);
    const ligados = [ok ? null : erro.id, dica ? dica.id : null].filter(Boolean).join(" ");
    if (ligados) campo.setAttribute("aria-describedby", ligados);
    else campo.removeAttribute("aria-describedby");
    erro.hidden = ok;
    return ok;
  };
  Object.keys(regras).forEach((nome) => {
    form[nome].addEventListener("change", () => marca(nome, regras[nome](form[nome].value)));
    form[nome].addEventListener("input", () => { if (regras[nome](form[nome].value)) marca(nome, true); });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const invalidos = Object.keys(regras).filter((nome) => !marca(nome, regras[nome](form[nome].value)));
    if (invalidos.length) {
      form[invalidos[0]].focus();
      status.classList.remove("is-ok");
      status.textContent = "Confira os campos destacados.";
      return;
    }
    const [a, m, d] = form.data.value.split("-");
    const texto = [
      "Olá! Gostaria de um orçamento com a Colunas & Sabores.",
      `Tipo de encontro: ${form.tipo.value}`,
      `Data prevista: ${d}/${m}/${a}`,
      `Pessoas: ${form.pessoas.value}`,
    ];
    const pratos = pratosEscolhidos();
    if (pratos.length) texto.push("", "Pratos de interesse:", ...pratos);
    else texto.push("", "Cardápio: gostaria de sugestões.");
    const mensagem = texto.join("\n");
    const numero = CONFIG.whatsapp.replace(/\D/g, "");
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    botao.disabled = true;
    botao.textContent = "Abrindo o WhatsApp…";
    const janela = window.open(url, "_blank");
    if (janela) janela.opener = null;
    else window.location.href = url;
    status.classList.add("is-ok");
    status.textContent = "Mensagem pronta no WhatsApp. É só confirmar o envio por lá.";
    setTimeout(() => { botao.disabled = false; botao.innerHTML = rotuloBotao; }, 1600);
  });
  return abreCardapio;
}
