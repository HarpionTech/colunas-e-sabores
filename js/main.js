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
        { nome: "Arroz carreteiro", desc: "Com charque desfiado e cebolinha", foto: "assets/img/prato-carreteiro" },
        { nome: "Massa à bolonhesa ou 4 queijos", desc: "O molho se escolhe na conversa", foto: "assets/img/prato-massa" },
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

const poucoMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches && !document.documentElement.classList.contains("com-movimento");
const anota = {
  le(chave) { try { return Number(sessionStorage.getItem(chave)) || 0; } catch { return 0; } },
  poe(chave, n) { try { if (n) sessionStorage.setItem(chave, n); else sessionStorage.removeItem(chave); } catch { return; } },
};

(() => {
  const doc = document.documentElement;
  const calmo = poucoMovimento();
  const temGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const usaSalao = temGsap && typeof window.Lenis !== "undefined" && doc.classList.contains("tem-salao") && podeSalao();
  const animar = temGsap && (!calmo || usaSalao);
  doc.classList.toggle("tem-salao", usaSalao);

  const topo = document.querySelector("[data-topo]");
  const topoAltura = () => topo.offsetHeight + (document.querySelector(".cornija")?.offsetHeight || 0);

  document.querySelectorAll("[data-ano]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  const serveMesa = () => document.querySelectorAll("[data-servida]").forEach((img) => { img.src = img.dataset.src; });
  const aoCarregar = (f) => (document.readyState === "complete" ? f() : window.addEventListener("load", f, { once: true }));
  if (!usaSalao) aoCarregar(serveMesa);

  let lenis = null;
  if (animar && typeof window.Lenis !== "undefined") {
    lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 0.9, smoothWheel: !calmo });
    lenis.on("scroll", window.ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  let rolandoAte = 0, passeio = null, cenas = null;
  const rola = (y, { duration = 1.6, onComplete } = {}) => {
    rolandoAte = performance.now() + (calmo ? 0 : duration * 1000) + 120;
    cenas?.segue(y);
    if (calmo) {
      lenis.scrollTo(y, { immediate: true, force: true });
      onComplete?.();
      return;
    }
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
      if (e.detail) a.blur();
      const focar = () => {
        if (a.hasAttribute("data-abre-cardapio")) setTimeout(() => abreCardapio(), 900);
        else if (id === "#contato") setTimeout(() => document.getElementById("tipo").focus({ preventScroll: true }), 900);
        else if (id === "#conteudo") alvo.setAttribute("tabindex", "-1"), alvo.focus({ preventScroll: true });
      };
      if (lenis) {
        if (id === "#inicio") passeio?.aoInicio();
        rola(id === "#inicio" ? 0 : destino(id, alvo), { onComplete: focar });
      } else {
        alvo.scrollIntoView({ behavior: calmo ? "auto" : "smooth" });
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

  const somDeFora = () => ({ abre: 0.55, fundo: 0.35, fora: window.scrollY > window.innerHeight * 0.6 });
  let leSom = somDeFora;
  const sons = iniciaSom(() => leSom());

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
  if (!calmo && "IntersectionObserver" in window) {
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
    doc.classList.remove("js-motion");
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

  if (calmo) entrada.progress(1);
  else gsap.to(brilho, { opacity: 0.82, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.6 });

  const camada = document.querySelector("[data-camada]");

  const avancaFoto = () => gsap.timeline({
    scrollTrigger: { trigger: "[data-abertura]", start: "top top", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true },
  })
    .fromTo(camada,
      { y: () => -Math.max(0, camada.offsetHeight - cena.offsetHeight) * 0.13 },
      { y: () => -Math.max(0, camada.offsetHeight - cena.offsetHeight) * 0.5, ease: "power1.inOut", duration: 0.7 }, 0)
    .fromTo(cena, { scale: 1 }, { scale: () => (window.innerWidth < window.innerHeight ? 2.1 : 1.6), ease: "sine.out", duration: 1, immediateRender: false }, 0)
    .to(conteudo, { y: "-=70", ease: "power1.in", duration: 0.2 }, 0)
    .fromTo(conteudo, { autoAlpha: 1 }, { autoAlpha: 0, ease: "power1.in", duration: 0.2, immediateRender: false }, 0)
    .fromTo(".abertura__pe, .trilho", { autoAlpha: 1 }, { autoAlpha: 0, ease: "none", duration: 0.1, immediateRender: false }, 0)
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

  if (calmo) poeira.mostra(false);

  const palcoAbertura = document.querySelector(".abertura__palco");
  const mostraAbertura = (on) => {
    palcoAbertura.style.visibility = on ? "" : "hidden";
    doc.classList.toggle("fora-da-abertura", !on);
    poeira.mostra(on && !calmo);
    passeio?.visivel(on);
  };
  ScrollTrigger.create({
    trigger: "[data-cenas]", start: "top top",
    onEnter: () => mostraAbertura(false),
    onLeaveBack: () => mostraAbertura(true),
  });

  const desenrola = calmo ? null : (() => {
    const raiz = document.querySelector("[data-pergaminho]");
    const folha = raiz.querySelector(".pergaminho__folha");
    const sombra = raiz.querySelector(".pergaminho__sombra");
    const rolos = [...raiz.querySelectorAll(".rolo")];
    const papeis = rolos.map((r) => r.querySelector(".rolo__papel"));
    const texturas = rolos.map((r) => r.querySelector(".rolo__textura"));
    const emPe = window.matchMedia("(min-width: 981px)");
    const folga = { p: 0 };
    let largura = 0, altura = 0, fino = 0;
    const limpa = () => {
      [folha, sombra, ...rolos, ...papeis, ...texturas].forEach((el) => { el.style.cssText = ""; });
    };
    const enrola = (i, eixo, desloca, grosso, giro) => {
      rolos[i].style.transform = desloca;
      rolos[i].style.setProperty("--meio", `${(grosso - fino) / 2}px`);
      papeis[i].style.transform = `scale${eixo}(${grosso / fino})`;
      texturas[i].style.transform = `scale${eixo}(${fino / grosso})`;
      texturas[i].style.setProperty("--gira", `${giro}px`);
    };
    const poe = () => {
      const falta = 1 - folga.p;
      if (falta <= 0) { limpa(); return; }
      if (emPe.matches) {
        const grosso = Math.sqrt(fino ** 2 + (Math.min(112, largura * 0.08) ** 2 - fino ** 2) * falta);
        const x = (largura - grosso) / 2 * falta;
        folha.style.clipPath = `inset(-80px ${x}px)`;
        sombra.style.transform = `scaleX(${1 - 2 * x / largura})`;
        [1, -1].forEach((lado, i) => enrola(i, "X", `translateX(${lado * x}px) translateX(${lado * -50}%)`, grosso, lado * x));
      } else {
        const grosso = Math.sqrt(fino ** 2 + (Math.min(88, fino * 3.2) ** 2 - fino ** 2) * falta);
        const y = (altura - (grosso + fino) / 2) * falta;
        folha.style.clipPath = `inset(-80px -80px ${y}px)`;
        sombra.style.transformOrigin = "50% 0";
        sombra.style.transform = `scaleY(${1 - y / altura})`;
        enrola(1, "Y", `translateY(${-y}px) translateY(50%)`, grosso, -y);
      }
    };
    const mede = () => {
      limpa();
      largura = raiz.offsetWidth;
      altura = raiz.offsetHeight;
      fino = emPe.matches ? rolos[0].offsetWidth : rolos[0].offsetHeight;
      poe();
    };
    mede();
    ScrollTrigger.addEventListener("refresh", mede);
    return {
      abre: () => gsap.to(folga, { p: 1, duration: emPe.matches ? 1.25 : 1.4, ease: "power2.inOut", overwrite: true, onUpdate: poe }),
      fecha: () => { gsap.killTweensOf(folga); folga.p = 0; poe(); },
    };
  })();
  if (desenrola) {
    ScrollTrigger.create({ trigger: "[data-cenas]", start: "top 62%", onEnter: desenrola.abre });
    ScrollTrigger.create({ trigger: "[data-cenas]", start: "top bottom", onLeaveBack: desenrola.fecha });
    animaSecoes();
  }

  const palco = "(min-width: 1180px) and (min-height: 700px)";
  const mm = gsap.matchMedia();

  if (!calmo) mm.add(palco, () => {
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

  mm.add(calmo ? "all" : `not all and ${palco}`, () => {
    const parede = document.createElement("div");
    parede.className = "cozinha__parede";
    parede.append(document.querySelector(".fundo-salao").cloneNode(true));
    document.querySelector(".cozinha").prepend(parede);
    return () => parede.remove();
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());

  function animaSecoes() {
    const um = (sel, raiz = document) => raiz.querySelector(sel);
    const todos = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];
    const cria = (classe, dentro = "") => {
      const el = document.createElement("span");
      el.className = classe;
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = dentro;
      return el;
    };
    const fila = new Map();
    const vigia = new IntersectionObserver((vistos) => vistos.forEach((v) => {
      const item = fila.get(v.target);
      if (!item) return;
      clearTimeout(item.espera);
      if (v.intersectionRatio < (v.boundingClientRect.height < window.innerHeight * 0.4 ? 0.6 : 0.24)) return;
      item.espera = setTimeout(() => {
        vigia.unobserve(v.target);
        fila.delete(v.target);
        item.toca();
      }, doc.classList.contains("cenas-ativas") ? 340 : 120);
    }), { threshold: [0, 0.24, 0.3, 0.6, 0.75], rootMargin: "0px 0px -8% 0px" });
    const quando = (el, toca) => { fila.set(el, { toca }); vigia.observe(el); };
    const vivos = new IntersectionObserver((vistos) => vistos.forEach((v) => v.target.classList.toggle("is-vivo", v.isIntersecting)));

    const fio = (el) => {
      const linha = cria("fio", '<svg><rect width="100%" height="100%" pathLength="1"/></svg>');
      el.append(linha);
      el.classList.add("sem-borda");
      return (dura = 1.3) => gsap.fromTo(linha.querySelector("rect"), { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, duration: dura, ease: "power2.inOut",
        onComplete() { el.classList.remove("sem-borda"); linha.remove(); },
      });
    };

    const escreve = (titulo) => {
      const original = titulo.innerHTML;
      titulo.setAttribute("aria-label", titulo.textContent.replace(/\s+/g, " ").trim());
      const divide = (no) => [...no.childNodes].forEach((f) => {
        if (f.nodeType !== 3) { divide(f); return; }
        f.replaceWith(...f.data.split(/(\s+)/).filter(Boolean).map((p) => {
          if (!p.trim()) return " ";
          const s = cria("palavra");
          s.textContent = p;
          return s;
        }));
      });
      divide(titulo);
      const manuscritas = todos("em .palavra", titulo);
      const retas = todos(".palavra", titulo).filter((p) => !manuscritas.includes(p));
      const fechado = "inset(-20% 104% -30% -6%)", aberto = "inset(-20% -12% -30% -6%)";
      if (retas.length) gsap.set(retas, { yPercent: 45, opacity: 0 });
      gsap.set(manuscritas, { clipPath: fechado });
      return () => {
        const t = gsap.timeline({ onComplete() { titulo.innerHTML = original; titulo.removeAttribute("aria-label"); } });
        if (retas.length) t.to(retas, { yPercent: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.06 });
        manuscritas.forEach((p, i) => t.to(p, { clipPath: aberto, duration: 0.09 + p.textContent.length * 0.042, ease: "none" }, i ? ">" : retas.length ? 0.55 : 0));
        return t;
      };
    };
    const sobe = (els, y = 22) => {
      gsap.set(els, { opacity: 0, y });
      return { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.09, clearProps: "transform,opacity" };
    };

    const janela = um(".experiencia__janela"), retrato = um("img", janela), legenda = um(".experiencia__foto figcaption");
    const folha = '<span class="porta-foto__folha"><img src="assets/img/porta.webp" alt="" width="680" height="850" loading="lazy"><b></b></span>';
    const porta = cria("porta-foto", folha + folha);
    janela.append(porta);
    janela.append(cria("vapores", "<i></i><i></i><i></i><i></i>"));
    vivos.observe(janela);
    const riscaJanela = fio(janela), poeLegenda = sobe(legenda, 10);
    gsap.set(retrato, { scale: 1.16 });
    quando(janela, () => {
      const [esq, dir] = todos(".porta-foto__folha", porta), giro = { duration: 1.9, ease: "power2.inOut" };
      riscaJanela();
      gsap.timeline({ delay: 0.35 })
        .to(esq, { rotateY: 104, ...giro }, 0)
        .to(dir, { rotateY: -104, ...giro }, 0)
        .to(todos("b", porta), { opacity: 0.82, ...giro }, 0)
        .to(retrato, { scale: 1, duration: 2.5, ease: "power2.out", clearProps: "transform" }, 0.2)
        .to(porta, { opacity: 0, duration: 0.3, onComplete: () => porta.remove() }, 1.62)
        .to(legenda, poeLegenda, 1.5)
        .add(() => janela.classList.add("tem-vapor"), 1.5);
    });

    const cabeca = um(".experiencia__cabeca"), escreveExperiencia = escreve(um(".titulo-2", cabeca)), textoExperiencia = um(".texto", cabeca), poeTexto = sobe(textoExperiencia);
    quando(cabeca, () => { escreveExperiencia(); gsap.to(textoExperiencia, { ...poeTexto, delay: 0.5 }); });

    const etapas = todos(".tempo");
    const [conversa, cardapio, mesa] = etapas.map((li) => um(".tempo__cena", li));
    const zap = um(".tempo__zap", conversa), balao = um(".balao", conversa), vistos = todos(".balao__visto path", conversa);
    const digita = cria("digitando", "<i></i><i></i><i></i>");
    conversa.append(digita);
    gsap.set([zap, balao, digita], { opacity: 0 });
    gsap.set(vistos, { strokeDasharray: 20, strokeDashoffset: 20 });
    const pratos = todos("img", cardapio);
    cardapio.classList.add("is-servindo");
    gsap.set(pratos, { yPercent: (i) => (i % 2 ? -101 : 101) });
    const noite = cria("noite"), velas = cria("velas", "<i></i><i></i><i></i><i></i>");
    mesa.append(noite, velas);
    gsap.set(todos("i", velas), { opacity: 0, scale: 0.4 });
    vivos.observe(mesa);
    const tocaEtapa = [
      () => gsap.timeline()
        .to(zap, { opacity: 1, duration: 0.4 }, 0.15)
        .add(() => { digita.style.top = `${balao.offsetTop}px`; }, 0.2)
        .fromTo(digita, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }, 0.4)
        .to(digita, { opacity: 0, duration: 0.18, onComplete: () => digita.remove() }, 1.75)
        .fromTo(balao, { opacity: 0, scale: 0.9, transformOrigin: "0 0" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out", clearProps: "transform,opacity" }, 1.85)
        .to(vistos, { strokeDashoffset: 0, duration: 0.3, ease: "power1.out", stagger: 0.16 }, 2.6),
      () => gsap.to(pratos, { yPercent: 0, duration: 1.1, ease: "power3.out", stagger: 0.16, delay: 0.15, clearProps: "transform", onComplete: () => cardapio.classList.remove("is-servindo") }),
      () => gsap.timeline()
        .to(todos("i", velas), { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out", stagger: 0.22 }, 0.25)
        .to(noite, { opacity: 0, duration: 1.7, ease: "power1.inOut", onComplete: () => noite.remove() }, 0.55),
    ];
    etapas.forEach((li, i) => {
      const risca = fio(um(".tempo__cena", li)), textos = todos(".tempo__titulo, .tempo__texto", li), poe = sobe(textos, 16);
      li.classList.add("is-solto");
      quando(li, () => {
        const atraso = doc.classList.contains("cenas-ativas") ? 0.45 + i * 0.4 : 0;
        gsap.delayedCall(atraso, () => {
          li.classList.remove("is-solto");
          risca(1);
          tocaEtapa[i]();
          gsap.to(textos, { ...poe, delay: 0.25 });
        });
      });
    });

    const chamada = um(".contato__chamada"), escreveContato = escreve(um(".titulo-2", chamada)), textoContato = um(".texto", chamada), poeContato = sobe(textoContato);
    quando(chamada, () => { escreveContato(); gsap.to(textoContato, { ...poeContato, delay: 0.7 }); });

    const escolha = um(".escolha"), fotos = um(".escolha__fotos", escolha), servidos = todos("img", fotos), poeEscolha = sobe(escolha, 30);
    const cloche = '<svg viewBox="0 0 64 44" width="64" height="44"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 34a24 23 0 0 1 48 0z"/><circle cx="32" cy="7.5" r="3.2"/><path d="M3 39h58M16 29a16 14 0 0 1 9-10"/></g></svg>';
    const tampas = servidos.map((_, i) => {
      const tampa = cria("tampa", cloche);
      tampa.style.left = `${i * 100 / 3}%`;
      fotos.append(tampa);
      return tampa;
    });
    fotos.classList.add("is-servindo");
    gsap.set(servidos, { clipPath: "inset(100% 0% 0% 0%)", transition: "none" });
    quando(escolha, () => {
      const t = gsap.timeline({ onComplete() { fotos.classList.remove("is-servindo"); tampas.forEach((x) => x.remove()); gsap.set(servidos, { clearProps: "clipPath,transition" }); } });
      t.to(escolha, poeEscolha, 0);
      servidos.forEach((img, i) => {
        const em = 0.55 + i * 0.28;
        t.to(tampas[i].firstElementChild, { y: () => -fotos.offsetHeight * 0.5 - 30, duration: 0.95, ease: "power2.inOut" }, em)
          .to(tampas[i], { opacity: 0, duration: 0.3 }, em + 0.6)
          .to(img, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.95, ease: "power2.inOut" }, em + 0.06);
      });
    });

    const pedido = um("[data-pedido]"), linhas = [...pedido.children], riscaPedido = fio(pedido), poeLinhas = sobe(linhas, 14);
    gsap.set(pedido, { transformPerspective: 1300, transformOrigin: "50% 0", rotateX: -72, opacity: 0 });
    quando(pedido, () => {
      riscaPedido(1.6);
      gsap.timeline()
        .to(pedido, { opacity: 1, duration: 0.25 }, 0.1)
        .to(pedido, { rotateX: 0, duration: 1.15, ease: "power3.out", clearProps: "transform,transformOrigin,opacity" }, 0.1)
        .to(linhas, { ...poeLinhas, stagger: 0.07 }, 0.55);
    });

    const guardanapo = um("[data-guardanapo]"), costura = um(".guardanapo__costura"), bordado = [...um(".guardanapo__conteudo").children];
    const agulhas = [cria("agulha"), cria("agulha")], poeBordado = sobe(bordado, 12);
    guardanapo.append(...agulhas);
    gsap.set(guardanapo, { scaleY: 0.06, opacity: 0.4 });
    gsap.set(costura, { clipPath: "inset(0% -4% 100% -4%)" });
    ScrollTrigger.create({
      trigger: ".rodape", start: "top 96%", once: true,
      onEnter() {
        const linha = todos("polygon", costura).find((p) => getComputedStyle(p).display !== "none");
        const pontos = linha.getAttribute("points").trim().split(/\s+/).map((p) => p.split(",").map(Number));
        const direita = pontos.filter(([x]) => x >= 50).sort((a, b) => a[1] - b[1]);
        const alinha = (y) => {
          const n = Math.max(1, direita.findIndex((p) => p[1] >= y)), [x0, y0] = direita[n - 1], [x1, y1] = direita[n];
          return y1 > y0 ? x0 + (x1 - x0) * (y - y0) / (y1 - y0) : x1;
        };
        const ponto = { y: 6.5 };
        gsap.timeline()
          .to(guardanapo, { scaleY: 1, opacity: 1, duration: 1.1, ease: "power3.out", clearProps: "transform,opacity" })
          .to(agulhas, { opacity: 1, duration: 0.2 }, 0.75)
          .to(ponto, {
            y: 95, duration: 1.9, ease: "power1.inOut",
            onUpdate() {
              const w = costura.clientWidth, h = costura.clientHeight, x = alinha(ponto.y);
              costura.style.clipPath = `inset(0% -4% ${100 - ponto.y}% -4%)`;
              const inclina = Math.atan2(h * 0.89, w * 0.45) * 180 / Math.PI;
              agulhas.forEach((a, i) => { a.style.transform = `translate(${costura.clientLeft + 6 + (i ? 100 - x : x) / 100 * w}px, ${7 + ponto.y / 100 * h}px) rotate(${i ? 180 - inclina : inclina}deg)`; });
            },
            onComplete() { costura.style.clipPath = ""; },
          }, 0.8)
          .to(agulhas, { opacity: 0, duration: 0.25, onComplete: () => agulhas.forEach((a) => a.remove()) }, 2.6)
          .to(bordado, poeBordado, 1.05);
      },
    });
  }

  function podeSalao() {
    if (anota.le("salao") >= 2) return false;
    const toque = window.matchMedia("(pointer: coarse)").matches;
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: !toque });
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  }

  function iniciaPasseio() {
    const abertura = document.querySelector("[data-abertura]");
    let tela = document.querySelector("[data-tres]");
    const toque = window.matchMedia("(pointer: coarse)").matches;
    const camera = { s: 0, abre: 0, luz: 0, pe: 0, ginga: 1, px: 0, py: 0 }, fresta = { v: 0 };
    const NOMES = ["entrada", "mesa", "pratos", "data"];
    let salao3d = null, acabou = false, naTela = true, sujo = true, lentos = 0, seguidos = 0, chama = 0, andouEm = 0, pisou = 0;
    let parada = 0, anda = null, andaAte = 0, pendente = 0, mestra = null, comeca = null, solta = false;
    let marcos = null, corte = calmo, ritmo = 16.7, pediuEm = 0;
    gsap.ticker.lagSmoothing(400, 33);

    const montaMestra = (nos) => {
      marcos = nos;
      mestra = gsap.timeline({ paused: true })
        .addLabel("entrada", 0)
        .to(camera, { abre: 1, duration: 2.3, ease: "power2.inOut" }, 0.1)
        .to(camera, { luz: 1, duration: 4.2, ease: "power1.in" }, 0.35)
        .to(camera, { s: nos[3], duration: 4.3, ease: "power2.inOut" }, 0.55)
        .to(camera, { pe: 7, duration: 4.1, ease: "none" }, 0.7)
        .addLabel("mesa", 4.85)
        .to(camera, { s: nos[4], duration: 2, ease: "power2.inOut" }, 4.85)
        .to(camera, { pe: 10, duration: 1.8, ease: "none" }, 4.95)
        .addLabel("pratos", 6.85)
        .to(camera, { s: nos[9], duration: 4.6, ease: "power2.inOut" }, 6.85)
        .to(camera, { pe: 18, duration: 4.4, ease: "none" }, 6.95)
        .addLabel("data", 11.45);
    };

    const botoes = [...document.querySelectorAll("[data-ir]")];
    const textos = {
      entrada: [conteudo, document.querySelector(".abertura__pe"), document.querySelector("[data-scrim]")],
      mesa: [document.querySelector(".parada--mesa")],
      pratos: [document.querySelector(".parada--pratos")],
      data: [document.querySelector(".parada--data")],
    };
    const guia = [document.querySelector(".roteiro")];
    leSom = () => ({ abre: Math.max(camera.abre, fresta.v), fundo: marcos ? camera.s / marcos[9] : 0, fora: !naTela || window.scrollY > window.innerHeight * 0.6 });
    const sobe = calmo ? 0 : 1;
    const some = (el, d) => {
      el.inert = true;
      gsap.to(el, { opacity: 0.003, y: el.matches("[data-scrim]") ? 0 : -18 * d * sobe, duration: 0.4, ease: "power2.in", overwrite: true });
    };
    const surge = (el, d, espera) => {
      gsap.killTweensOf(el);
      gsap.set(el, { y: el.matches("[data-scrim]") ? 0 : 26 * d * sobe });
      gsap.to(el, { opacity: 1, y: 0, duration: 0.7, delay: espera, ease: "power3.out", onStart: () => { el.inert = false; } });
    };
    const mostra = (nome, d, espera) => {
      NOMES.forEach((n) => { if (n !== nome) textos[n].forEach((el) => some(el, d)); });
      textos[nome].forEach((el, i) => surge(el, d, espera + i * 0.08));
      doc.classList.toggle("na-porta", nome === "entrada");
      if (nome === "entrada") guia.forEach((el) => some(el, 0));
      else if (guia[0].inert) guia.forEach((el) => surge(el, 0, espera));
      botoes.forEach((b) => (b.dataset.ir === nome ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
    };
    NOMES.slice(1).forEach((n) => { textos[n][0].inert = true; });
    guia.forEach((el) => { el.inert = true; });
    botoes[0].setAttribute("aria-current", "step");
    doc.classList.add("na-porta");

    const PASSOS = [0, 7, 10, 18];
    const veu = document.createElement("span");
    veu.className = "abertura__veu";
    veu.setAttribute("aria-hidden", "true");
    document.querySelector("[data-poeira]").after(veu);
    const lugares = () => [0, marcos[3], marcos[4], marcos[9]];
    const firma = (n) => {
      solta = false;
      mestra.time(mestra.labels[NOMES[n]]);
      pisou = PASSOS[n];
      Object.assign(camera, { s: lugares()[n], abre: n ? 1 : 0, luz: n ? 1 : 0, pe: PASSOS[n], ginga: 1 });
    };
    const corta = (n) => {
      solta = true;
      return gsap.timeline()
        .to(veu, { opacity: 1, duration: 0.34, ease: "power2.in" })
        .add(() => firma(n))
        .to(veu, { opacity: 0, duration: 0.8, ease: "power2.out" }, "+=0.08");
    };
    const recua = (n) => {
      const para = lugares()[n], dura = Math.max(0.9, 1.3 + Math.abs(camera.s - para) * 0.075);
      solta = true;
      return gsap.timeline({ onComplete: () => firma(n) })
        .to(camera, { ginga: 0, duration: 0.3, ease: "power1.out" }, 0)
        .to(camera, { s: para, duration: dura, ease: "sine.inOut" }, 0)
        .to(camera, { abre: 1, luz: 1, duration: 0.9, ease: "power2.out" }, 0);
    };
    const irPara = (n) => {
      if (n < 0 || n >= NOMES.length || (n === parada && !pendente)) return;
      if (!mestra) {
        if (pendente && performance.now() - pediuEm > 6000) {
          pendente = 0;
          doc.classList.remove("salao-espera");
          rola(destino("#cozinha"), { duration: 1.25 });
          return;
        }
        if (!pendente) pediuEm = performance.now();
        pendente = n;
        doc.classList.add("salao-espera");
        comeca();
        return;
      }
      const agora = mestra.time(), alvo = mestra.labels[NOMES[n]];
      const d = n < parada ? -1 : 1;
      anda?.kill();
      if (camera.abre < 0.05 && n > 0) sons.porta();
      const pula = corte || n === 0 || camera.s - lugares()[n] > 6;
      if (!pula && veu.style.opacity > 0) gsap.to(veu, { opacity: 0, duration: 0.3 });
      const livre = pula ? corta(n) : solta || d < 0 ? recua(n) : null;
      const dura = livre ? livre.duration() : Math.max(0.6, (alvo - agora) / (n - parada > 1 ? 1.7 : 1));
      parada = n;
      andaAte = performance.now() + dura * 1000;
      mostra(NOMES[n], d, pula ? 0.46 : Math.max(0.3, dura - 0.95));
      anda = livre ?? gsap.to(mestra, { time: alvo, duration: dura, ease: "none" });
    };
    const aoInicio = () => {
      if (window.scrollY < window.innerHeight * 0.5) { irPara(0); return; }
      anda?.kill();
      gsap.set(veu, { opacity: 0 });
      if (mestra) firma(0);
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
      const e = salao3d.estado, abre = Math.max(camera.abre, fresta.v);
      if (e.s !== camera.s || e.abre !== abre || e.luz !== camera.luz || e.px !== camera.px || e.py !== camera.py) sujo = true;
      if (!sujo) {
        seguidos = 0;
        ritmo += (Math.min(passou, 50) - ritmo) * 0.04;
        if (camera.abre > 0.5 && t - chama > (toque ? 0.08 : 0.05) && (!toque || t - andouEm < 45)) {
          chama = t;
          salao3d.comum.uHora.value = t;
          salao3d.desenha(true);
        }
        return;
      }
      salao3d.comum.uHora.value = t;
      poeira.caminha((camera.s - e.s) * 0.8);
      Object.assign(e, camera, { abre });
      andouEm = t;
      const pe = Math.floor(camera.pe + 0.5);
      if (pe > pisou && !solta) sons.passo();
      pisou = pe;
      salao3d.desenha();
      sujo = false;
      seguidos += 1;
      if (seguidos < 20) return;
      lentos = lentos * 0.94 + Math.min(passou, 60) * 0.06;
      if (lentos > Math.max(24, ritmo * 1.35) && e.dpr > 0.8) {
        salao3d.mede(e.l, e.a, Math.max(0.8, e.dpr * 0.85));
        salao3d.desenha();
        lentos = Math.min(ritmo, 20);
        seguidos = 0;
      }
    };

    const desiste = () => {
      if (acabou) return;
      acabou = true;
      const y = window.scrollY, antes = abertura.offsetHeight;
      ouve(false);
      leSom = somDeFora;
      vez += 1;
      anota.poe("salao", 0);
      anda?.kill();
      clearTimeout(limite);
      veu.remove();
      serveMesa();
      gsap.killTweensOf([conteudo, ...textos.entrada]);
      textos.entrada.forEach((el) => { el.inert = false; });
      gsap.set(textos.entrada, { clearProps: "opacity,transform,visibility" });
      doc.classList.remove("tem-salao", "salao-pronto", "salao-espera", "salao-refaz", "na-porta");
      if (calmo) doc.classList.remove("js-motion");
      gsap.ticker.lagSmoothing(0);
      const encolheu = antes - abertura.offsetHeight;
      gsap.ticker.remove(quadro);
      window.removeEventListener("resize", mede);
      salao3d = null;
      if (!calmo) avancaFoto();
      ScrollTrigger.refresh();
      lenis.scrollTo(y > antes - window.innerHeight ? y - encolheu : 0, { immediate: true, force: true });
    };

    let limite = 0, vez = 0, faltas = 0, quedas = 0, caiuEm = -1e6;
    const rede = navigator.connection, poupa = rede?.saveData || /2g/.test(rede?.effectiveType || "");
    const memoria = navigator.deviceMemory || 8;
    const traz = async (href) => {
      const r = await fetch(href);
      if (!r.ok) throw new Error(`${href} ${r.status}`);
      await r.arrayBuffer();
    };
    const joga = (velho) => { try { velho?.descarta(); } catch (erro) { console.warn(erro); } };
    const recomeca = (espera) => {
      const minha = ++vez, velha = tela;
      tela = velha.cloneNode();
      velha.replaceWith(tela);
      velha.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
      const vai = () => {
        if (minha !== vez || acabou) return;
        if (document.hidden) document.addEventListener("visibilitychange", vai, { once: true });
        else carrega();
      };
      setTimeout(vai, espera);
    };
    const refaz = () => {
      const velho = salao3d, agora = performance.now();
      quedas = agora - caiuEm > 60000 ? 1 : quedas + 1;
      caiuEm = agora;
      salao3d = null;
      gsap.ticker.remove(quadro);
      window.removeEventListener("resize", mede);
      doc.classList.remove("salao-pronto");
      doc.classList.toggle("salao-refaz", parada > 0 || camera.s > 0.5);
      joga(velho);
      if (quedas > 3) desiste();
      else recomeca(150);
    };
    const carrega = async () => {
      const minha = ++vez, lona = tela, passou = () => minha !== vez || acabou;
      let novo = null;
      lona.addEventListener("webglcontextlost", () => { if (!passou()) refaz(); }, { once: true });
      clearTimeout(limite);
      limite = setTimeout(desiste, 120000);
      anota.poe("salao", anota.le("salao") + 1);
      try {
        await Promise.all(["js/salao.js?v=7", "js/vendor/three-salao.min.js"].map(traz));
        const { criaSalao } = await import("./salao.js?v=7");
        if (passou()) return;
        novo = await criaSalao({ canvas: lona, leve: toque, dprMax: toque ? (memoria < 4 ? 1.1 : 1.5) : 1.75 });
        const ajusta = (dpr) => novo.mede(lona.clientWidth, lona.clientHeight, dpr);
        ajusta(novo.estado.dpr);
        let ms = passou() ? 0 : await novo.prova();
        while (ms > 26 && novo.estado.dpr > 0.8 && !passou()) {
          ajusta(Math.max(0.8, novo.estado.dpr * Math.min(0.85, Math.sqrt(22 / ms))));
          ms = await novo.prova();
        }
        if (passou()) { joga(novo); return; }
        if (ms > 400) throw Object.assign(new Error("aparelho lento para a cena"), { definitivo: true });
        clearTimeout(limite);
        corte = calmo || ms > 60;
        faltas = 0;
        salao3d = novo;
        mede();
        window.addEventListener("resize", mede);
        Object.assign(novo.estado, camera);
        novo.desenha();
        gsap.ticker.add(quadro);
        if (!mestra) montaMestra(novo.nos);
        requestAnimationFrame(() => { if (salao3d === novo) doc.classList.add("salao-pronto"); });
        setTimeout(() => { if (salao3d === novo) doc.classList.remove("salao-refaz"); }, 800);
        setTimeout(() => { if (salao3d === novo) anota.poe("salao", 0); }, 4000);
        if (pendente) {
          const n = pendente;
          setTimeout(() => { doc.classList.remove("salao-espera"); irPara(n); pendente = 0; }, 350);
        }
      } catch (erro) {
        if (passou()) return;
        joga(novo);
        if (!erro.definitivo && faltas < 3 && !/webgl/i.test(erro.message)) {
          faltas += 1;
          anota.poe("salao", 0);
          recomeca(1500 * 2 ** (faltas - 1));
          return;
        }
        console.warn("Salão 3D indisponível, a página segue com a foto.", erro);
        desiste();
      }
    };
    window.addEventListener("pagehide", () => anota.poe("salao", 0));

    if (calmo || doc.classList.contains("com-movimento")) {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "movimento";
      botao.textContent = calmo ? "Ativar movimento" : "Reduzir movimento";
      botao.addEventListener("click", () => {
        try {
          if (calmo) localStorage.setItem("movimento", "sim");
          else localStorage.removeItem("movimento");
        } catch (erro) { console.warn(erro); }
        window.location.reload();
      });
      document.querySelector(".paradas__nota").append(botao);
    }

    entrada.timeScale(1.25);
    if (!poupa) aoCarregar(() => ["js/salao.js?v=7", "js/vendor/three-salao.min.js", "assets/3d/salao.glb?v=7", "assets/3d/luz_frente_f.webp?v=7", "assets/3d/luz_moveis.webp?v=7"].forEach((href) => {
      document.head.append(Object.assign(document.createElement("link"), { rel: "prefetch", href }));
    }));
    let pediu = false;
    comeca = () => {
      if (pediu) return;
      pediu = true;
      carrega();
    };
    if (calmo && !poupa) aoCarregar(() => setTimeout(comeca, 300));
    else if (!poupa) entrada.call(() => aoCarregar(comeca), null, 2.05);

    const encosta = (v) => { if (parada === 0) gsap.to(fresta, { v, duration: v ? 0.7 : 0.45, ease: v ? "power2.out" : "power2.in", overwrite: true }); };
    const pe = document.querySelector(".abertura__rolagem");
    if (!toque && !calmo) {
      pe.addEventListener("pointerenter", () => encosta(0.09));
      pe.addEventListener("pointerleave", () => encosta(0));
      const px = gsap.quickTo(camera, "px", { duration: 1.4, ease: "power3.out" });
      const py = gsap.quickTo(camera, "py", { duration: 1.4, ease: "power3.out" });
      abertura.addEventListener("pointermove", (e) => {
        px(e.clientX / window.innerWidth - 0.5);
        py(0.5 - e.clientY / window.innerHeight);
      });
    }

    return { aoInicio: () => { if (!acabou) aoInicio(); }, visivel(on) { naTela = on; sujo = on; } };
  }

  function iniciaSom(le) {
    const botoes = [...document.querySelectorAll("[data-som]")];
    let ctx = null, motor = null, ligado = false, relogio = 0, sono = 0, mudo = null;
    const celular = window.matchMedia("(pointer: coarse)").matches;
    const comoMusica = (sim) => {
      if (navigator.audioSession) {
        try { navigator.audioSession.type = sim ? "playback" : "auto"; } catch (erro) { console.warn(erro); }
        return;
      }
      if (!/iP(hone|ad|od)/.test(navigator.userAgent)) return;
      if (!mudo && sim) {
        const onda = new Uint8Array(8044).fill(128), v = new DataView(onda.buffer);
        [[0, 0x52494646], [8, 0x57415645], [12, 0x666d7420], [36, 0x64617461]].forEach(([i, n]) => v.setUint32(i, n));
        [[4, 8036], [16, 16], [24, 8000], [28, 8000], [40, 8000]].forEach(([i, n]) => v.setUint32(i, n, true));
        [[20, 1], [22, 1], [32, 1], [34, 8]].forEach(([i, n]) => v.setUint16(i, n, true));
        mudo = new Audio(URL.createObjectURL(new Blob([onda], { type: "audio/wav" })));
        mudo.loop = true;
      }
      if (sim) mudo.play().catch((erro) => console.warn(erro));
      else mudo?.pause();
    };
    const acorda = () => { if (ligado && ctx && !document.hidden && ctx.state !== "running") ctx.resume(); };
    const pinta = () => botoes.forEach((b) => {
      b.setAttribute("aria-pressed", String(ligado));
      b.setAttribute("aria-label", ligado ? "Desligar o som do salão" : "Ligar o som do salão");
      b.classList.toggle("is-chegando", ligado && !motor);
      const texto = b.querySelector("[data-som-texto]");
      if (texto) texto.textContent = ligado ? "Desligar o som" : "Ligar o som";
    });
    const acerta = () => {
      clearTimeout(sono);
      clearInterval(relogio);
      if (!ctx || !motor) return;
      if (ligado && !document.hidden) {
        comoMusica(true);
        ctx.resume();
        motor.ajusta(le());
        motor.volume(1);
        relogio = setInterval(() => motor.ajusta(le()), 120);
        return;
      }
      motor.volume(0);
      sono = setTimeout(() => {
        ctx.suspend();
        comoMusica(false);
      }, document.hidden ? 0 : 900);
    };
    const muda = async (sim) => {
      ligado = sim;
      pinta();
      if (sim && !ctx) {
        try {
          comoMusica(true);
          ctx = new (window.AudioContext || window.webkitAudioContext)();
          ctx.resume();
          motor = await (await import("./som.js?v=7")).criaSom(ctx, celular);
        } catch (erro) {
          console.warn("Som do salão indisponível.", erro);
          ctx?.close();
          ctx = null;
          ligado = false;
          comoMusica(false);
        }
        pinta();
      }
      acerta();
    };
    botoes.forEach((b) => b.addEventListener("click", () => muda(!ligado)));
    document.addEventListener("visibilitychange", acerta);
    ["pointerup", "touchend", "keydown"].forEach((gesto) => window.addEventListener(gesto, acorda, { passive: true }));
    return {
      porta() { if (ligado) motor?.porta(); },
      passo() { if (ligado) motor?.passo(); },
    };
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

    let w = 0, h = 0, dpr = 1, foco = 1, andou = 0, particulas = [], ativo = false, raf = 0;
    const nova = (z, nasce = 0) => ({
      x: (Math.random() - 0.5) * w * z / foco, y: (Math.random() - 0.5) * h * z / foco, z, nasce,
      r: 2 + Math.random() * 6,
      vy: 0.08 + Math.random() * 0.32,
      fase: Math.random() * Math.PI * 2,
      amp: 0.2 + Math.random() * 0.5,
      brilho: 0.25 + Math.random() * 0.6,
    });
    const medir = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      foco = Math.max(w, h) * 0.8;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(70, Math.round(w / 22) + 12);
      particulas = Array.from({ length: n }, () => nova(0.8 + Math.random() * 3.2, 1));
    };
    const quadro = (t) => {
      ctx.clearRect(0, 0, w, h);
      const ds = andou;
      andou = 0;
      for (const p of particulas) {
        const k = foco / p.z;
        p.z -= ds;
        p.y -= p.vy / k;
        p.x += Math.sin(t * 0.0004 + p.fase) * p.amp * 0.3 / k;
        p.nasce = Math.min(1, p.nasce + 0.03);
        const x = w / 2 + p.x * k, y = h / 2 + p.y * k;
        if (p.z < 0.45 || p.z > 4.6 || y < -20 || x < -30 || x > w + 30 || y > h + 40) {
          Object.assign(p, nova(ds < 0 ? 0.6 + Math.random() : 1.6 + Math.random() * 2.6));
          continue;
        }
        const pisca = 0.55 + 0.45 * Math.sin(t * 0.0015 + p.fase), r = p.r * Math.min(1.9 / p.z, 2.6);
        ctx.globalAlpha = p.brilho * pisca * p.nasce * Math.min(1, (p.z - 0.45) * 2.5);
        ctx.drawImage(sprite, x - r, y - r, r * 2, r * 2);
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
    return { mostra(on) { liberada = on; liga(on && !document.hidden); }, caminha(ds) { andou += ds; } };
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
    if (animar && !poucoMovimento()) {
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
  const reduz = poucoMovimento();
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
  let toque = 0;
  grade.addEventListener("pointerdown", () => { toque = performance.now(); });
  const voa = (check) => {
    const foto = check.closest(".prato").querySelector(".prato__foto img, .prato__marca");
    const item = lista.children[marcados().indexOf(check)], naTela = (el) => {
      const r = el.getBoundingClientRect();
      return r.width && r.top > 80 && r.bottom < window.innerHeight;
    };
    const chega = [item, conta].find(naTela);
    if (!chega || !foto.animate) return;
    const a = foto.getBoundingClientRect(), b = chega.getBoundingClientRect(), voo = foto.cloneNode(true);
    voo.className = "voo";
    voo.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(voo);
    const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
    voo.animate([
      { transform: "none", opacity: 1 },
      { transform: `translate(${x * 0.45}px, ${y * 0.45 - 70}px) scale(0.72) rotate(-4deg)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${x}px, ${y}px) scale(0.16)`, opacity: 0.35 },
    ], { duration: 680, easing: "cubic-bezier(0.45, 0.05, 0.3, 1)" }).onfinish = () => {
      voo.remove();
      chega.animate([{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }], { duration: 260, easing: "ease-out" });
    };
  };
  grade.addEventListener("change", (e) => {
    if (e.target.checked && !reduz && performance.now() - toque < 900) voa(e.target);
  });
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

  const datas = [...document.querySelectorAll(".quando input")];
  const marcaVazias = () => datas.forEach((c) => c.parentElement.classList.toggle("is-vazio", !c.value && !c.validity.badInput));
  datas.forEach((c) => ["input", "change", "blur"].forEach((ev) => c.addEventListener(ev, marcaVazias)));
  window.addEventListener("pageshow", marcaVazias);
  marcaVazias();

  const regras = {
    tipo: (v) => v !== "",
    data: (v) => v !== "" && v >= form.data.min,
    horario: (v) => v !== "",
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
      `Horário de servir: ${form.horario.value}`,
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
