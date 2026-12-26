import * as T from "./vendor/three-salao.min.js";

const BASE = new URL("../assets/3d/", import.meta.url).href;
const VENDOR = new URL("./vendor/", import.meta.url).href;
const VERSAO = new URL(import.meta.url).search;
const DO_BLENDER = (x, y, z) => new T.Vector3(x, z, -y);

const MATERIAIS = {
  piso: { cor: "piso_cor", rug: "piso_rug", nor: "piso_nor", forca: 0.1, tinta: [0.62, 0.6, 0.8], ior: 1.6, espelho: true },
  pedra: { cor: "pedra_cor", nor: "pedra_nor", forca: 0.6, tinta: [0.84, 0.79, 0.88], r: 0.38, dir: 0, amb: 0.7 },
  madeira: { cor: "madeira_cor", rug: "madeira_rug", nor: "madeira_nor", forca: 0.35, tinta: [0.8, 0.6, 0.52], verniz: 0.5, vr: 0.16, dir: 0.036, amb: 0.93 },
  madeira_porta: { cor: "madeira_cor", nor: "madeira_nor", forca: 0.35, tinta: [1, 0.6, 0.44], r: 0.42, ior: 1.32, porta: true, dir: 0.22, amb: 0.5 },
  parede: { cor: "parede_cor", nor: "parede_nor", forca: 0.4, tinta: [0.62, 0.56, 0.52], r: 0.62, dir: 0.3, amb: 0.5 },
  parede_escura: { cor: "parede_cor", tinta: [0.42, 0.36, 0.32], r: 0.6 },
  teto: { cor: "parede_cor", tinta: [0.5, 0.44, 0.4], r: 0.55, dir: 0, amb: 1.3 },
  tecido_mesa: { cor: "linho_cor", nor: "linho_nor", forca: 0.5, tinta: [1, 0.94, 0.86], r: 0.85, dir: 0, amb: 0.7 },
  estofado: { tinta: [0.44, 0.35, 0.24], r: 0.9, dir: 0.7, amb: 1 },
  ouro: { tinta: [1, 0.62, 0.24], m: 1, r: 0.27, luz: [1, 0.44, 0.1, 0.035], porta: true, dir: 0.12, amb: 0.3 },
  ouro_porta: { cor: "ouro_cor", rug: "ouro_rug", nor: "ouro_nor", forca: 0.8, m: 1, dir: 0.05, amb: 0.72 },
  ouro_fundo: { cor: "ouro_cor", rug: "ouro_rug", nor: "ouro_nor", forca: 0.5, m: 1, dir: 0.12, amb: 1 },
  bronze: { cor: "ouro_cor", nor: "ouro_nor", forca: 0.25, tinta: [0.4, 0.3, 0.26], m: 1, r: 0.38, dir: 0.05, amb: 0.7 },
  ouro_velho: { tinta: [0.93, 0.55, 0.2], m: 1, r: 0.32, dir: 0, amb: 1.8 },
  prata: { tinta: [0.8, 0.66, 0.5], m: 1, r: 0.2, dir: 0.012, amb: 0.9, cheio: true },
  porcelana: { tinta: [0.86, 0.83, 0.77], r: 0.13, dir: 0.17, amb: 0.2 },
  cera: { tinta: [0.93, 0.86, 0.72], r: 0.45, luz: [1, 0.55, 0.2, 0.12] },
  cera_v: { tinta: [0.9, 0.6, 0.08], r: 0.5, luz: [1, 0.46, 0.03, 0.16] },
  ambar: { tinta: [0.95, 0.46, 0.02], r: 0.1, luz: [1, 0.42, 0.02, 0.05] },
  petala: { tinta: [0.96, 0.94, 0.86], r: 0.45, lados: true },
  estame: { tinta: [0.55, 0.2, 0.03], r: 0.7 },
  miolo: { tinta: [0.45, 0.58, 0.18], r: 0.6 },
  folha: { tinta: [0.06, 0.15, 0.03], r: 0.62, lados: true },
  folha_clara: { tinta: [0.15, 0.27, 0.06], r: 0.6, lados: true },
  caule: { tinta: [0.09, 0.055, 0.03], r: 0.7 },
  vaso: { tinta: [0.035, 0.028, 0.022], r: 0.35 },
  com_gratinado: { cor: "com_gratinado", nor: "com_gratinado_nor", forca: 0.6, r: 0.34 },
  com_frango: { cor: "com_frango", nor: "com_frango_nor", forca: 0.6, r: 0.3 },
  com_arroz: { cor: "com_arroz", r: 0.5 },
  com_palha: { cor: "com_palha", tinta: [1.5, 1.36, 1.2], r: 0.5 },
  carne: { cor: "carne_fatia", nor: "carne_fatia_nor", forca: 0.5, r: 0.34 },
  crosta: { cor: "carne_crosta", nor: "carne_crosta_nor", forca: 0.9, r: 0.38 },
  jus: { tinta: [0.16, 0.045, 0.012], r: 0.08 },
  pao: { cor: "paes", nor: "paes_nor", forca: 1, r: 0.52 },
  pao_fatia: { cor: "pao_fatias", r: 0.85 },
  vime: { cor: "vime_cor", nor: "vime_nor", forca: 1, r: 0.62 },
  salada: { cor: "folhas", r: 0.42, lados: true },
  tomate: { tinta: [0.42, 0.012, 0.006], r: 0.1 },
  uva: { tinta: [0.13, 0.018, 0.045], r: 0.2 },
  uva_v: { tinta: [0.36, 0.44, 0.1], r: 0.2 },
  alecrim: { tinta: [0.075, 0.135, 0.04], r: 0.55, lados: true },
  creme_c: { tinta: [0.92, 0.86, 0.72], r: 0.35 },
  salmao: { tinta: [0.86, 0.25, 0.1], r: 0.2 },
  vidro: { tinta: [0, 0, 0], r: 0.04, vidro: 0.05, dir: 0.03, amb: 0.9, lados: true, taca: true },
  cristal: { tinta: [0, 0, 0], r: 0.06, vidro: 0.16, luz: [1, 0.47, 0.09, 0.5] },
  cristal_b: { tinta: [0, 0, 0], r: 0.08, vidro: 0.3, luz: [1, 0.5, 0.1, 1.5] },
  led: { brilho: [1, 0.45, 0.1, 6] },
  chama: { brilho: [1, 0.5, 0.12, 9] },
  luzinha: { brilho: [1, 0.45, 0.09, 3] },
  lente: { brilho: [1, 0.62, 0.27, 14] },
  lente_piso: { brilho: [1, 0.6, 0.25, 5] },
  cartao_porta: { brilho: [1, 0.56, 0.22, 1.9], lados: true },
  cartao_chao: { brilho: [1, 0.52, 0.19, 0.2], lados: true },
  so_reflexo: { brilho: [1, 0.43, 0.1, 2.6], lados: true },
};

const FRENTE = `
uniform float uFrente;
float acende( const in vec3 p, const in float menor, const in float faixa ) {
  return p.z > 0.0 || p.y > 3.6 ? 1.0 : mix( menor, 1.0, 1.0 - smoothstep( uFrente - faixa, uFrente, - p.z ) );
}
`;

const TREME = " float treme( vec2 p ) { float f = dot( p, vec2( 11.3, 17.9 ) ); return 0.9 + 0.1 * sin( uHora * 7.3 + f ) * sin( uHora * 3.1 + f * 2.7 ) + 0.06 * sin( uHora * 13.7 + f * 4.1 ); }";

const TACA = `vec3 paraOlho = normalize( vViewPosition );
float f = 1.0 - abs( dot( paraOlho, normal ) );
float borda = f * f * f;
vec3 vidroR = transformDirectionByInverseViewMatrix( reflect( - paraOlho, normal ), viewMatrix );
vec3 vidroT = transformDirectionByInverseViewMatrix( refract( - paraOlho, normal, 0.69 ), viewMatrix );
vec3 fundo = textureLod( envMap, naCaixa( vidroT, uCaixaMin, uCaixaMax, uSonda ), 1.5 ).rgb;
vec3 luzes = vec3( 1.0, 0.72, 0.42 ) * 7.0 * smoothstep( 0.9915, 0.9985, dot( vidroR, normalize( uLustre - vMundo ) ) );
for ( int i = 0; i < N_VELAS; i ++ ) {
  vec3 l = uVelas[ i ] - vMundo;
  float d = length( l );
  luzes += vec3( 1.0, 0.56, 0.2 ) * 3.5 * smoothstep( 0.988, 0.998, dot( vidroR, l / d ) ) / ( 1.0 + d * d * 9.0 );
}
float cobre = clamp( 0.1 + 0.7 * pow( f, 2.2 ), 0.0, 0.8 );
fundo = mix( fundo, vec3( dot( fundo, vec3( 0.2126, 0.7152, 0.0722 ) ) ), 0.3 ) * 0.55;
vec3 brilho = mix( outgoingLight, vec3( dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) ) ), 0.25 ) * 0.5 + luzes + vec3( 0.95, 0.74, 0.52 ) * 0.12 * borda * borda;
#ifdef TONE_MAPPING
  brilho = linearToOutputTexel( vec4( toneMapping( brilho ), 1.0 ) ).rgb;
#endif
gl_FragColor = vec4( fundo, cobre );`;

const PONTOS = [
  { p: [0, -7.4, 1.5], a: [0, 0, 1.5], entrada: true },
  { p: [0, -3.45, 1.3], a: [0, 3, 1.24], h: 0.6 },
  { p: [-0.3, 0.4, 1.55], a: [0, 5.6, 1.12], h: 0.66 },
  { p: [-0.55, 2.7, 1.66], a: [0.06, 6.4, 0.92], h: 0.643, lado: 0.2 },
  { p: [-1.25, 3.85, 1.32], a: [-0.1, 5.15, 0.86], h: 0.45, lado: 0.24, sobe: 0.27 },
  { p: [-2.1, 5.1, 1.48], a: [-0.45, 9.6, 1.3], h: 0.62, lado: 0.1 },
  { p: [-2.4, 8.4, 1.58], a: [-0.5, 16.4, 1.52], h: 0.72 },
  { p: [-2.3, 13.2, 1.62], a: [-0.3, 22.4, 1.74], h: 0.72 },
  { p: [-1.5, 17.3, 1.62], a: [-0.08, 25, 2.02], h: 0.69, lado: 0.12 },
  { p: [0, 19.7, 1.62], a: [0, 25, 2.18], h: 0.667, lado: 0.22, sobe: 0.21 },
];

T.ShaderChunk.tonemapping_pars_fragment = T.ShaderChunk.tonemapping_pars_fragment.replace(
  "vec3 CustomToneMapping( vec3 color ) { return color; }",
  `uniform highp sampler3D curva;
vec3 CustomToneMapping( vec3 color ) {
  vec3 u = clamp( ( log2( max( color * toneMappingExposure, vec3( 1e-6 ) ) ) + 12.0 ) / 17.0, 0.0, 1.0 );
  vec3 s = texture( curva, u * ( 31.0 / 32.0 ) + 0.5 / 32.0 ).rgb;
  return mix( s / 12.92, pow( ( s + 0.055 ) / 1.055, vec3( 2.4 ) ), step( vec3( 0.04045 ), s ) );
}`,
);

const LUZ_ASSADA = `
#if defined( RE_IndirectDiffuse )
  #ifdef USE_LIGHTMAP
    vec3 luzAqui = texture2D( lightMap, vLightMapUv ).rgb;
    luzAqui = luzAqui * luzAqui * luzAqui * lightMapIntensity;
    #ifdef DUAS
      vec3 luzAntes = texture2D( tFechada, vLightMapUv ).rgb;
      luzAqui = mix( luzAntes * luzAntes * luzAntes * uFechada, luzAqui, uAbre );
    #endif
  #else
    vec3 luzAqui = vLuz;
  #endif
  #ifdef DUAS
    float aceso = 1.0;
  #else
    float aceso = vMundo.z > 0.0 ? 1.0 : mix( 0.24, 1.0, 1.0 - smoothstep( uFrente - 7.0, uFrente, - vMundo.z ) );
  #endif
  luzAqui *= aceso * ( 1.0 + 0.045 * sin( uHora * 5.3 + vMundo.z * 0.9 ) * sin( uHora * 2.1 + vMundo.x * 1.3 ) );
  irradiance += luzAqui;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  #ifdef ESPELHO
    radiance += espelho( geometryNormal, material.roughness );
  #else
    #ifdef CHEIO
      float sombra = 1.0;
    #else
      float sombra = smoothstep( 0.0, uMeia, dot( luzAqui, vec3( 0.2126, 0.7152, 0.0722 ) ) );
    #endif
    sombra = mix( uPiso, 1.0, sombra ) * mix( 0.4, 1.0, aceso );
    radiance += reflexo( geometryViewDir, geometryNormal, material.roughness ) * sombra;
    vec3 direta = luzAqui * RECIPROCAL_PI * uDireta;
    radiance += direta;
    #ifdef USE_CLEARCOAT
      clearcoatRadiance += reflexo( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness ) * sombra + direta;
    #endif
  #endif
#endif
`;

const FUNCOES = `
varying vec3 vLuz;
varying vec3 vMundo;
uniform float uMeia;
uniform float uPiso;
uniform float uDireta;
uniform float uFrente;
uniform float uHora;
#ifdef DUAS
  uniform sampler2D tFechada;
  uniform float uFechada;
  uniform float uAbre;
#endif
#ifdef PORTAL
  uniform samplerCube tDentro;
  uniform vec3 uDentroMin;
  uniform vec3 uDentroMax;
  uniform vec3 uDentroSonda;
#endif
#ifdef ESPELHO
  uniform sampler2D tEspelho;
  uniform mat4 mEspelho;
  uniform float uNitidez;
#endif
`;

const REFLEXO = `
#ifdef USE_ENVMAP
vec3 naCaixa( const in vec3 d, const in vec3 menor, const in vec3 maior, const in vec3 sonda ) {
  vec3 s = 1.0 / ( abs( d ) + 1e-4 ) * sign( d + 1e-6 );
  vec3 m = max( ( maior - vMundo ) * s, ( menor - vMundo ) * s );
  return normalize( vMundo + d * max( min( min( m.x, m.y ), m.z ), 0.0 ) - sonda );
}
vec3 reflexo( const in vec3 v, const in vec3 n, const in float r ) {
  vec3 d = reflect( - v, n );
  d = normalize( mix( d, n, pow4( r ) ) );
  d = transformDirectionByInverseViewMatrix( d, viewMatrix );
  vec3 c = textureLod( envMap, naCaixa( d, uCaixaMin, uCaixaMax, uSonda ), roughnessToMip( r ) ).rgb;
  #ifdef PORTAL
    float dentro = smoothstep( 0.05, 0.4, - vMundo.z );
    if ( dentro > 0.0 ) c = mix( c, textureLod( tDentro, naCaixa( d, uDentroMin, uDentroMax, uDentroSonda ), roughnessToMip( r ) ).rgb, dentro );
  #endif
  return c * envMapIntensity;
}
#endif
#ifdef ESPELHO
vec3 espelho( const in vec3 n, const in float r ) {
  vec4 q = mEspelho * vec4( vMundo, 1.0 );
  vec2 uv = q.xy / q.w;
  vec3 w = transformDirectionByInverseViewMatrix( n, viewMatrix );
  uv += w.xz * vec2( 0.55, 0.9 ) / max( q.w, 0.6 );
  float a = r * r;
  float lod = clamp( log2( 1.0 + a * uNitidez ), 0.0, 5.0 );
  float passo = a * 0.62;
  vec3 s = vec3( 0.0 );
  s += textureLod( tEspelho, uv, lod ).rgb * 0.34;
  s += textureLod( tEspelho, uv + vec2( 0.0, passo ), lod ).rgb * 0.22;
  s += textureLod( tEspelho, uv - vec2( 0.0, passo ), lod ).rgb * 0.22;
  s += textureLod( tEspelho, uv + vec2( 0.0, passo * 2.2 ), lod + 0.6 ).rgb * 0.11;
  s += textureLod( tEspelho, uv - vec2( 0.0, passo * 2.2 ), lod + 0.6 ).rgb * 0.11;
  return s;
}
#endif
`;

const respira = () => new Promise((f) => setTimeout(f, 0));

const carregaImagem = async (nome) => {
  const r = await fetch(BASE + nome + VERSAO);
  if (!r.ok) throw new Error(nome + " " + r.status);
  return createImageBitmap(await r.blob(), { imageOrientation: "none", premultiplyAlpha: "none", colorSpaceConversion: "none" });
};

export async function criaSalao({ canvas, leve = false, dprMax = 1.75 }) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", alpha: false });
  gl.toneMapping = T.CustomToneMapping;
  gl.setClearColor(0x11110e, 1);
  let perdido = false;
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); perdido = true; canvas.dispatchEvent(new Event("salao-perdido")); });

  const cena = new T.Scene();
  const fundo = new T.Color().setRGB(0.01, 0.006, 0.003);
  cena.background = null;
  const camera = new T.PerspectiveCamera(50, 1, 0.08, 60);

  const comum = {
    curva: { value: null },
    uCaixaMin: { value: DO_BLENDER(-7.8, 25, 0).set(-7.8, 0, -25) },
    uCaixaMax: { value: new T.Vector3(7.8, 6.2, 0.2) },
    uSonda: { value: DO_BLENDER(0, 9, 1.75) },
    uMeia: { value: 0.5 },
    uPiso: { value: 0.12 },
    tEspelho: { value: null },
    mEspelho: { value: new T.Matrix4() },
    uNitidez: { value: 260 },
    uAbre: { value: 1 },
    uHora: { value: 0 },
    uFrente: { value: 99 },
    tFechada: { value: null },
    uFechada: { value: 0 },
  };

  const deFora = {
    uCaixaMin: { value: new T.Vector3(-7.8, 0, 0.05) },
    uCaixaMax: { value: new T.Vector3(7.8, 5.55, 9) },
    uSonda: { value: DO_BLENDER(0, -2.2, 1.6) },
    tDentro: { value: null },
    uDentroMin: comum.uCaixaMin,
    uDentroMax: comum.uCaixaMax,
    uDentroSonda: comum.uSonda,
  };

  const aniso = Math.min(leve ? 4 : 8, gl.capabilities.getMaxAnisotropy());
  const texturas = new Map();
  const textura = (nome, cor, repete = true) => {
    const chave = nome + cor;
    if (!texturas.has(chave)) {
      texturas.set(chave, carregaImagem(nome + ".webp").then((img) => {
        const t = new T.Texture(img);
        t.flipY = false;
        t.colorSpace = cor ? T.SRGBColorSpace : T.NoColorSpace;
        if (repete) { t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = aniso; }
        t.needsUpdate = true;
        return t;
      }));
    }
    return texturas.get(chave);
  };

  const carregaCurva = async () => {
    const img = await carregaImagem("curva.png");
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 32;
    const x = c.getContext("2d", { willReadFrequently: true });
    x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, 1024, 32).data;
    const v = new Uint8Array(32 * 32 * 32 * 4);
    for (let b = 0; b < 32; b++) for (let g = 0; g < 32; g++) for (let r = 0; r < 32; r++) {
      const de = (g * 1024 + b * 32 + r) * 4;
      const para = ((b * 32 + g) * 32 + r) * 4;
      v[para] = d[de]; v[para + 1] = d[de + 1]; v[para + 2] = d[de + 2]; v[para + 3] = 255;
    }
    const t = new T.Data3DTexture(v, 32, 32, 32);
    t.format = T.RGBAFormat; t.type = T.UnsignedByteType;
    t.minFilter = t.magFilter = T.LinearFilter;
    t.needsUpdate = true;
    comum.curva.value = t;
  };

  const draco = new T.DRACOLoader();
  draco.setDecoderPath({ js: VENDOR + "draco_wasm_wrapper.js", wasm: VENDOR + "draco_decoder.wasm" });
  const [gltf, info] = await Promise.all([
    new T.GLTFLoader().setDRACOLoader(draco).loadAsync(BASE + "salao.glb" + VERSAO),
    fetch(BASE + "salao.json" + VERSAO).then((r) => r.json()),
    carregaCurva(),
  ]);
  draco.dispose();

  const daMesa = info.chamas.filter(([k, x]) => k === "votivo" && x > 0 && x < 0.4).map(([, x, y, z]) => DO_BLENDER(0, y, z + 0.02));
  const velas = daMesa.length ? daMesa : [DO_BLENDER(0, 5, 0.87)];
  const lustre = DO_BLENDER(0, 9.4, 5.3);
  const materiais = new Map();
  const pedidos = new Map();
  const material = (nome, luzMapa) => {
    const chave = nome + "|" + (luzMapa || "");
    if (!pedidos.has(chave)) pedidos.set(chave, criaMaterial(nome, luzMapa, chave));
    return pedidos.get(chave);
  };
  const criaMaterial = async (nome, luzMapa, chave) => {
    const d = MATERIAIS[nome];
    if (!d) throw new Error("material sem receita: " + nome);
    let m;
    if (d.brilho) {
      const [r, g, b, f] = d.brilho;
      m = new T.MeshBasicMaterial({ color: new T.Color().setRGB(r * f, g * f, b * f), side: d.lados ? T.DoubleSide : T.FrontSide });
      const treme = nome === "chama", parado = /^(so_reflexo|cartao_)/.test(nome);
      m.onBeforeCompile = (s) => {
        s.uniforms.curva = comum.curva;
        if (parado) return;
        s.uniforms.uHora = comum.uHora;
        s.uniforms.uFrente = comum.uFrente;
        s.vertexShader = s.vertexShader
          .replace("#include <common>", "#include <common>\nuniform float uHora; varying float vTreme;" + TREME + FRENTE)
          .replace("#include <project_vertex>", `#include <project_vertex>
#ifdef USE_INSTANCING
  vec3 noMundo = ( modelMatrix * instanceMatrix * vec4( transformed, 1.0 ) ).xyz;
#else
  vec3 noMundo = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
#endif
vTreme = ${treme ? "treme( noMundo.xz ) * acende( noMundo, 0.0, 1.6 )" : "acende( noMundo, 0.12, 5.0 )"};`);
        s.fragmentShader = s.fragmentShader
          .replace("#include <common>", "#include <common>\nvarying float vTreme;")
          .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb *= vTreme;");
      };
      m.customProgramCacheKey = () => (treme ? "chama" : parado ? "brilho" : "acende");
    } else {
      const fisico = d.ior || d.verniz;
      const o = { roughness: d.r ?? 1, metalness: d.m ?? 0, side: d.lados ? T.DoubleSide : T.FrontSide };
      m = fisico ? new T.MeshPhysicalMaterial(o) : new T.MeshStandardMaterial(o);
      if (d.ior) m.ior = d.ior;
      if (d.verniz) { m.clearcoat = d.verniz; m.clearcoatRoughness = d.vr; }
      if (d.tinta) m.color.setRGB(...d.tinta);
      if (d.luz) { m.emissive.setRGB(d.luz[0], d.luz[1], d.luz[2]); m.emissiveIntensity = d.luz[3]; }
      const [cor, rug, nor, lm, fechada] = await Promise.all([
        d.cor && textura(d.cor, true), d.rug && textura(d.rug, false), d.nor && textura(d.nor, false), luzMapa && textura("luz_" + luzMapa, false, false),
        luzMapa === "frente" && textura("luz_frente_f", false, false),
      ]);
      if (cor) m.map = cor;
      if (rug) { m.roughnessMap = rug; m.roughness = 1; }
      if (nor) { m.normalMap = nor; m.normalScale.set(d.forca, -d.forca); }
      if (lm) { lm.channel = 1; m.lightMap = lm; m.lightMapIntensity = Math.PI * info.atlas[luzMapa]; }
      if (fechada) {
        m.userData.fora = !!d.m;
        comum.tFechada.value = fechada;
        comum.uFechada.value = Math.PI * info.atlas.frente_f;
        m.defines = { ...m.defines, DUAS: "", ...(d.m && { CHEIO: "", PORTAL: "" }) };
      }
      if (d.vidro) {
        m.transparent = true; m.depthWrite = false; m.blending = T.CustomBlending;
        m.forceSinglePass = true;
        m.blendEquation = T.AddEquation; m.blendSrc = T.OneFactor; m.blendDst = T.OneMinusSrcAlphaFactor;
      }
      m.userData.direta = { value: d.dir ?? (d.m ? 0.4 : 0.08) };
      m.envMapIntensity = d.amb ?? 1;
      if (d.espelho) m.defines = { ...m.defines, ESPELHO: "" };
      if (d.cheio) m.defines = { ...m.defines, CHEIO: "" };
      m.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, comum);
        if (m.userData.fora) Object.assign(s.uniforms, deFora);
        s.uniforms.uDireta = m.userData.direta;
        if (!luzMapa) {
          s.vertexShader = s.vertexShader
            .replace("#include <common>", "#include <common>\nattribute vec3 luz;\nattribute vec3 tinta;\nvarying vec3 vLuz;\nvarying vec3 vMundo;")
            .replace("#include <begin_vertex>", "#include <begin_vertex>\nvLuz = luz * luz * tinta;");
        } else {
          s.vertexShader = s.vertexShader
            .replace("#include <common>", "#include <common>\nvarying vec3 vLuz;\nvarying vec3 vMundo;")
            .replace("#include <begin_vertex>", "#include <begin_vertex>\nvLuz = vec3( 0.0 );");
        }
        s.vertexShader = s.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
#ifdef USE_INSTANCING
  vMundo = ( modelMatrix * instanceMatrix * vec4( transformed, 1.0 ) ).xyz;
#else
  vMundo = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
#endif`);
        s.fragmentShader = s.fragmentShader
          .replace("#include <common>", "#include <common>\n" + FUNCOES + "\nuniform vec3 uCaixaMin;\nuniform vec3 uCaixaMax;\nuniform vec3 uSonda;")
          .replace("#include <lights_physical_pars_fragment>", "#include <lights_physical_pars_fragment>\n" + REFLEXO)
          .replace("#include <lights_fragment_maps>", LUZ_ASSADA);
        if (d.taca) {
          s.uniforms.uLustre = { value: lustre };
          s.uniforms.uVelas = { value: velas };
          s.fragmentShader = s.fragmentShader
            .replace("#include <common>", `#include <common>\n#define N_VELAS ${velas.length}\nuniform vec3 uLustre;\nuniform vec3 uVelas[ N_VELAS ];`)
            .replace("#include <opaque_fragment>", TACA)
            .replace("#include <colorspace_fragment>", "#include <colorspace_fragment>\ngl_FragColor.rgb = gl_FragColor.rgb * cobre + brilho;");
        } else if (d.vidro) {
          s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `float borda = pow( 1.0 - abs( dot( normalize( vViewPosition ), normal ) ), 3.0 );
gl_FragColor = vec4( outgoingLight, clamp( ${d.vidro.toFixed(3)} + borda * 0.35, 0.0, 0.8 ) );`);
        }
      };
      m.customProgramCacheKey = () => [d.vidro || 0, d.taca ? 1 : 0, luzMapa ? 1 : 0, d.espelho ? 1 : 0].join();
    }
    m.name = nome;
    materiais.set(chave, m);
    return m;
  };

  const grupos = new Map();
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    let u = o.userData;
    if (!u.m && o.parent) u = o.parent.userData;
    const chave = o.geometry.uuid + o.material.name;
    if (!grupos.has(chave)) grupos.set(chave, { geo: o.geometry, mat: o.material.name, malha: u.m, itens: [] });
    grupos.get(chave).itens.push({ matriz: o.matrixWorld.clone(), t: u.t || [1, 1, 1], nome: o.name });
  });

  const pecas = [];
  await Promise.all([...grupos.values()].map(async ({ geo, mat, malha, itens }) => {
    const atlas = /^(piso|casca|moveis|frente)__/.exec(malha || "")?.[1];
    const m = await material(mat, atlas);
    let o;
    if (atlas || MATERIAIS[mat].brilho) {
      if (geo.attributes.color) geo.deleteAttribute("color");
      if (itens.length === 1) { o = new T.Mesh(geo, m); o.matrixAutoUpdate = false; o.matrix.copy(itens[0].matriz); }
    } else {
      const c = geo.attributes.color || new T.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3);
      geo.setAttribute("luz", c);
      geo.deleteAttribute("color");
      const e = (info.malhas[malha] || 1) * Math.PI;
      geo.setAttribute("tinta", new T.InstancedBufferAttribute(new Float32Array(itens.flatMap(({ t }) => t.map((x) => x * e))), 3));
    }
    if (!o) {
      o = new T.InstancedMesh(geo, m, itens.length);
      itens.forEach(({ matriz }, i) => o.setMatrixAt(i, matriz));
      o.computeBoundingSphere();
    }
    o.name = malha + "|" + mat;
    o.userData.mat = mat;
    pecas.push(o);
    cena.add(o);
  }));

  const so = pecas.filter((o) => o.userData.mat === "so_reflexo");
  const cartoes = pecas.filter((o) => o.userData.mat.startsWith("cartao_"));
  const vidros = pecas.filter((o) => MATERIAIS[o.userData.mat].vidro);
  const cristais = pecas.filter((o) => o.name.startsWith("lustre_cristais"));
  const piso = pecas.filter((o) => o.userData.mat === "piso");
  const miudos = pecas.filter((o) => /^(talher|guardanapo|prato|comida|lr\d)/.test(o.name) || /estame|miolo|alecrim|jus/.test(o.userData.mat));
  [...so, ...cartoes].forEach((o) => { o.visible = false; });
  vidros.forEach((o) => { o.renderOrder = 2; });

  const pontos = new Float32Array(info.chamas.flatMap(([, x, y, z]) => [x, z, -y]));
  const tam = new Float32Array(info.chamas.map(([k]) => ({ lustre: 1.05, arandela: 1.2, votivo: 0.62, vela: 0.95, holofote: 1.5 })[k]));
  const vivo = new Float32Array(info.chamas.map(([k]) => (k === "holofote" ? 0 : 1)));
  const geoHalo = new T.BufferGeometry();
  geoHalo.setAttribute("position", new T.Float32BufferAttribute(pontos, 3));
  geoHalo.setAttribute("tam", new T.Float32BufferAttribute(tam, 1));
  geoHalo.setAttribute("vivo", new T.Float32BufferAttribute(vivo, 1));
  const halo = new T.Points(geoHalo, new T.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false, blending: T.AdditiveBlending,
    uniforms: { uPx: { value: 1 }, uForca: { value: 0.2 }, uHora: comum.uHora, uFrente: comum.uFrente },
    vertexShader: "attribute float tam; attribute float vivo; uniform float uPx; uniform float uHora; varying float vF;" + TREME + FRENTE + " void main() { vec4 v = modelViewMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * v; float d = max( -v.z, 0.4 ); gl_PointSize = clamp( tam * 0.34 * uPx / d, 2.0, 420.0 ); vF = smoothstep( 0.35, 1.2, d ) * mix( 1.5, treme( position.xz ) * acende( position, 0.0, 1.6 ), vivo ); }",
    fragmentShader: "uniform float uForca; varying float vF; void main() { float r = length( gl_PointCoord - 0.5 ) * 2.0; float a = pow( max( 1.0 - r, 0.0 ), 2.6 ); gl_FragColor = vec4( vec3( 1.0, 0.62, 0.24 ) * a * uForca * vF, 1.0 ); }",
  }));
  halo.renderOrder = 3;
  cena.add(halo);

  const LADOS = 40, posF = [], norF = [], idxF = [];
  (info.fachos || []).forEach(([x, y, z, dx, dy, dz]) => {
    const p0 = DO_BLENDER(x, y, z), d = DO_BLENDER(dx, dy, dz).normalize();
    const u = new T.Vector3(1, 0, 0).cross(d).normalize(), w = d.clone().cross(u), base = posF.length / 4;
    for (let i = 0; i <= 8; i++) for (let k = 0; k <= LADOS; k++) {
      const t = i / 8, g = (k / LADOS) * Math.PI * 2;
      const n = u.clone().multiplyScalar(Math.cos(g)).addScaledVector(w, Math.sin(g));
      const q = p0.clone().addScaledVector(d, t * 2.3 - 0.02).addScaledVector(n, 0.09 + t * 0.62);
      posF.push(q.x, q.y, q.z, t); norF.push(n.x, n.y, n.z);
      if (i < 8 && k < LADOS) { const v = base + i * (LADOS + 1) + k; idxF.push(v, v + 1, v + LADOS + 1, v + 1, v + LADOS + 2, v + LADOS + 1); }
    }
  });
  const geoFacho = new T.BufferGeometry();
  geoFacho.setAttribute("position", new T.Float32BufferAttribute(posF.filter((_, i) => i % 4 < 3), 3));
  geoFacho.setAttribute("longe", new T.Float32BufferAttribute(posF.filter((_, i) => i % 4 === 3), 1));
  geoFacho.setAttribute("normal", new T.Float32BufferAttribute(norF, 3));
  geoFacho.setIndex(idxF);
  const facho = new T.Mesh(geoFacho, new T.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false, blending: T.AdditiveBlending, side: T.DoubleSide,
    uniforms: { uForca: { value: 0.17 } },
    vertexShader: "attribute float longe; varying float vT; varying vec3 vN; varying vec3 vV; void main() { vec4 v = modelViewMatrix * vec4( position, 1.0 ); vT = longe; vN = normalMatrix * normal; vV = - v.xyz; gl_Position = projectionMatrix * v; }",
    fragmentShader: "uniform float uForca; varying float vT; varying vec3 vN; varying vec3 vV; void main() { float f = abs( dot( normalize( vN ), normalize( vV ) ) ); float a = f * f * pow( 1.0 - vT, 2.2 ) * uForca; gl_FragColor = vec4( vec3( 1.0, 0.66, 0.31 ) * a, 1.0 ); }",
  }));
  facho.renderOrder = 3;
  cena.add(facho);

  const VAO = 1.21, brilhoPorta = { uAbre: comum.uAbre, uHora: comum.uHora, uForca: { value: 1 } };
  const vazando = [0.16, 0.8, 1.7].map((z, i) => {
    const l = 2.3 + i * 0.25, plano = new T.BufferGeometry();
    plano.setAttribute("position", new T.Float32BufferAttribute([-l, -0.35, 0, l, -0.35, 0, l, 3.75, 0, -l, 3.75, 0], 3));
    plano.setIndex([0, 1, 2, 0, 2, 3]);
    const o = new T.Mesh(plano, new T.ShaderMaterial({
      transparent: true, depthWrite: false, toneMapped: false, blending: T.AdditiveBlending,
      uniforms: { ...brilhoPorta, uLonge: { value: i } },
      vertexShader: "varying vec2 vP; varying float vD; void main() { vec4 v = modelViewMatrix * vec4( position, 1.0 ); vP = position.xy; vD = - v.z; gl_Position = projectionMatrix * v; }",
      fragmentShader: `uniform float uAbre; uniform float uHora; uniform float uForca; uniform float uLonge; varying vec2 vP; varying float vD;
void main() {
  float meio = ${VAO.toFixed(2)} * sin( uAbre * 1.5708 ) * ( 1.0 + uLonge * 0.14 );
  float solto = mix( 0.045, 0.42, smoothstep( 0.0, 0.5, uAbre ) ) * ( 1.0 + uLonge * 0.5 );
  float x = exp( - max( abs( vP.x ) - meio, 0.0 ) / solto );
  float y = smoothstep( 3.35, 2.7, vP.y ) * smoothstep( - 0.1, 0.25, vP.y );
  float chao = exp( - abs( vP.y - 0.03 ) / 0.05 ) * smoothstep( ${VAO.toFixed(2)}, 0.7, abs( vP.x ) ) * ( 1.0 - smoothstep( 0.0, 0.3, uAbre ) );
  float vida = 0.93 + 0.07 * sin( uHora * 2.7 ) * sin( uHora * 1.3 + 1.0 );
  float pouco = uLonge > 0.5 ? smoothstep( 0.02, 0.35, uAbre ) : 1.0;
  float a = ( x * y * mix( 0.34, 0.052, smoothstep( 0.0, 0.4, uAbre ) ) + chao * 0.4 * ( 1.0 - min( uLonge, 1.0 ) ) ) * pouco * vida;
  gl_FragColor = vec4( vec3( 1.0, 0.6, 0.25 ) * a * uForca * smoothstep( 0.3, 2.2, vD ), 1.0 );
}`,
    }));
    o.position.z = z;
    o.renderOrder = 4;
    cena.add(o);
    return o;
  });

  const folhas = pecas.flatMap((o) => {
    const lado = /folha([ED])/.exec(o.name)?.[1];
    return lado ? [{ o, s: lado === "D" ? 1 : -1, base: o.matrix.clone() }] : [];
  });
  const giro = new T.Matrix4(), vai = new T.Matrix4();
  const abrePortas = (k) => {
    comum.uAbre.value = k;
    for (const { o, s, base } of folhas) {
      giro.makeRotationY(s * (1 - k) * 1.52716);
      o.matrix.makeTranslation(s * 1.245, 0, -0.0575).multiply(giro).multiply(vai.makeTranslation(s * -1.245, 0, 0.0575)).multiply(base);
      o.matrixWorldNeedsUpdate = true;
    }
  };

  const pmrem = new T.PMREMGenerator(gl);
  cena.background = fundo;
  so.forEach((o) => { o.visible = true; });
  [...vidros, ...cristais, halo, facho, ...vazando].forEach((o) => { o.visible = false; });
  const vazio = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType });
  comum.tEspelho.value = vazio.texture;
  const lado3d = leve ? 128 : 256;
  const nulo = pmrem.fromScene(new T.Scene(), 0, 0.1, 10, { size: lado3d });
  const reflexivos = [...materiais.values()].filter((m) => m.isMeshStandardMaterial);
  for (const m of reflexivos) m.envMap = nulo.texture;
  deFora.tDentro.value = nulo.texture;
  gl.setRenderTarget(vazio);
  const semTom = gl.compileAsync(cena, camera);
  gl.setRenderTarget(null);
  await semTom;
  await gl.compileAsync(cena, camera);
  await respira();
  const ambiente = pmrem.fromScene(cena, 0, 0.1, 60, { size: lado3d, position: comum.uSonda.value });
  deFora.tDentro.value = ambiente.texture;
  await respira();
  abrePortas(0);
  cartoes.forEach((o) => { o.visible = true; });
  const entrada = pmrem.fromScene(cena, 0, 0.1, 60, { size: lado3d, position: deFora.uSonda.value });
  for (const m of reflexivos) m.envMap = m.userData.fora ? entrada.texture : ambiente.texture;
  cartoes.forEach((o) => { o.visible = false; });
  nulo.dispose();
  pmrem.dispose();
  so.forEach((o) => { o.visible = false; });
  [...vidros, ...cristais, halo, facho, ...vazando].forEach((o) => { o.visible = true; });
  gltf.scene.clear();

  const alvoEspelho = new T.WebGLRenderTarget(16, 16, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, samples: 0 });
  comum.tEspelho.value = alvoEspelho.texture;
  const camE = new T.PerspectiveCamera();
  const meiaTela = new T.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  const dir = new T.Vector3();
  const foraDoEspelho = [...piso, ...vidros, ...miudos, halo, facho, ...vazando.slice(1)];

  const eixo = PONTOS.map(({ p, a }) => {
    const de = DO_BLENDER(...p), para = DO_BLENDER(...a);
    return { p: de, a: para, d: para.clone().sub(de).normalize() };
  });
  const NOS = eixo.reduce((s, x, i) => {
    if (i) s.push(s[i - 1] + eixo[i - 1].p.distanceTo(x.p) + 1.6 * eixo[i - 1].d.distanceTo(x.d));
    return s;
  }, [0]);
  const passa = (valor, s) => {
    let i = 0;
    while (i < NOS.length - 2 && s > NOS[i + 1]) i += 1;
    const h = NOS[i + 1] - NOS[i], t = Math.min(Math.max((s - NOS[i]) / h, 0), 1);
    const x0 = valor(i), x1 = valor(i + 1);
    const antes = i ? valor(i - 1) : null, depois = i < NOS.length - 2 ? valor(i + 2) : null;
    const t2 = t * t, t3 = t2 * t;
    return x0.map((v, k) => {
      const reta = (x1[k] - v) / h;
      const inclina = (a, b, ha, hb) => (a * hb + b * ha) / (ha + hb);
      const m0 = antes ? inclina((v - antes[k]) / (NOS[i] - NOS[i - 1]), reta, NOS[i] - NOS[i - 1], h) : reta;
      const m1 = depois ? inclina(reta, (depois[k] - x1[k]) / (NOS[i + 2] - NOS[i + 1]), h, NOS[i + 2] - NOS[i + 1]) : reta;
      return (2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * h * m0 + (3 * t2 - 2 * t3) * x1[k] + (t3 - t2) * h * m1;
    });
  };

  const anda = (n) => {
    const fase = n * Math.PI, perto = Math.min(...[0, 7, 10, 18].map((x) => Math.abs(n - x))), forca = Math.min(1, perto / 1.2);
    return { forca: forca * forca * (3 - 2 * forca), sobe: Math.sin(fase) ** 2 - 0.5, balanca: Math.sin(fase) };
  };

  const estado = { s: 0, abre: 0, luz: 0, pe: 0, ginga: 1, px: 0, py: 0, l: 1, a: 1, dpr: 1, sujo: true, pose: null };
  const p = new T.Vector3(), a = new T.Vector3(), lado = new T.Vector3();

  const borda = (i, prop) => {
    if (PONTOS[i].entrada) {
      const larga = prop >= 1.15;
      const h = larga ? 0.79 : Math.max(0.385, 0.6673 * prop), x = larga ? 0.66 : 0.5, y = larga ? 0.826 : 0.5;
      const chao = -1.5 / 7.42, topo = chao + y * 2 * h / prop;
      return [-x * 2 * h, (1 - x) * 2 * h, topo, topo - 2 * h / prop];
    }
    const [h, v] = abertura(i, prop);
    const d = (PONTOS[i].lado ?? 0) * h * Math.min(Math.max((prop - 1.15) / 0.35, 0), 1);
    const e = (PONTOS[i].sobe ?? 0) * v * Math.min(Math.max((1 - prop) / 0.3, 0), 1);
    return [-h - d, h - d, v - e, -v - e];
  };
  const abertura = (i, prop) => {
    const h = PONTOS[i].h;
    const v = h / (16 / 9);
    if (prop >= 1.5) return prop > 16 / 9 ? [h, h / prop] : [v * prop, v];
    const alvo = Math.max(v, Math.min(h * 0.62 / prop, 0.86));
    return [alvo * prop, alvo];
  };

  const posiciona = () => {
    const prop = estado.l / estado.a;
    let l, r, t, b;
    if (estado.pose) {
      const c = estado.pose;
      camera.position.copy(DO_BLENDER(...c.p));
      camera.quaternion.set(...c.q).premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), -Math.PI / 2));
      const maior = 18 / c.lente;
      const h = c.prop >= 1 ? maior : maior * c.prop;
      const v = h / c.prop;
      const sx = c.shift[0] * 2 * maior, sy = c.shift[1] * 2 * maior;
      l = -h + sx; r = h + sx; t = v + sy; b = -v + sy;
    } else {
      const s = Math.min(Math.max(estado.s, 0), NOS[NOS.length - 1]);
      p.fromArray(passa((i) => eixo[i].p.toArray(), s));
      a.fromArray(passa((i) => eixo[i].a.toArray(), s));
      camera.position.copy(p);
      camera.up.set(0, 1, 0);
      camera.lookAt(a);
      lado.set(1, 0, 0).applyQuaternion(camera.quaternion);
      const passo = anda(estado.pe);
      passo.forca *= estado.ginga;
      camera.position.addScaledVector(lado, estado.px * 0.06 + passo.balanca * passo.forca * 0.014);
      camera.position.y += estado.py * 0.035 + passo.sobe * passo.forca * 0.026;
      camera.lookAt(a);
      camera.rotateZ(passo.balanca * passo.forca * -0.0022);
      [l, r, t, b] = passa((i) => borda(i, prop), s);
    }
    const n = camera.near;
    camera.projectionMatrix.makePerspective(l * n, r * n, t * n, b * n, n, camera.far, camera.coordinateSystem, camera.reversedDepth);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld(true);
    halo.material.uniforms.uPx.value = (estado.a * estado.dpr) / (t - b);
  };

  const refletePiso = () => {
    camE.position.copy(camera.position); camE.position.y *= -1;
    camera.getWorldDirection(dir); dir.y *= -1;
    camE.up.set(0, 1, 0);
    camE.lookAt(dir.add(camE.position));
    camE.updateMatrixWorld(true);
    camE.projectionMatrix.copy(camera.projectionMatrix);
    camE.projectionMatrix.elements[9] *= -1;
    camE.projectionMatrixInverse.copy(camE.projectionMatrix).invert();
    comum.mEspelho.value.copy(meiaTela).multiply(camE.projectionMatrix).multiply(camE.matrixWorldInverse);
    foraDoEspelho.forEach((o) => { o.visible = false; });
    so.forEach((o) => { o.visible = true; });
    cristais.forEach((o) => { o.visible = false; });
    gl.setRenderTarget(alvoEspelho);
    gl.clear();
    gl.render(cena, camE);
    gl.setRenderTarget(null);
    foraDoEspelho.forEach((o) => { o.visible = true; });
    so.forEach((o) => { o.visible = false; });
    cristais.forEach((o) => { o.visible = true; });
  };

  const desenha = (parado = false) => {
    if (perdido) return 0;
    gl.info.autoReset = false; gl.info.reset();
    if (!parado) {
      abrePortas(estado.abre);
      comum.uFrente.value = estado.pose ? 99 : 1.5 + estado.luz * 34;
      posiciona();
      refletePiso();
    }
    gl.render(cena, camera);
    estado.sujo = false;
    return gl.info.render.triangles;
  };

  const mede = (l, a, dpr = estado.dpr) => {
    estado.l = l; estado.a = a; estado.dpr = Math.min(dpr, dprMax);
    gl.setPixelRatio(estado.dpr);
    gl.setSize(l, a, false);
    const f = leve ? 0.4 : 0.5;
    alvoEspelho.setSize(Math.max(16, Math.round(l * estado.dpr * f)), Math.max(16, Math.round(a * estado.dpr * f)));
    comum.uNitidez.value = a * estado.dpr * f * 0.5;
    estado.sujo = true;
  };

  const prova = async () => {
    const c = gl.getContext(), px = new Uint8Array(4), antes = [estado.s, estado.abre, estado.luz], tempos = [];
    for (const x of texturas.values()) { gl.initTexture(await x); await respira(); }
    pecas.forEach((o) => { o.frustumCulled = false; });
    for (let volta = 0; volta < 2; volta++) for (const u of volta ? [9, 6, 4, 2, 0] : [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]) {
      await new Promise(requestAnimationFrame);
      estado.s = NOS[u]; estado.abre = Math.min(1, u / 2); estado.luz = 1;
      const t = performance.now();
      desenha();
      c.readPixels(0, 0, 1, 1, c.RGBA, c.UNSIGNED_BYTE, px);
      if (volta) tempos.push(performance.now() - t);
      else if (u === 9) pecas.forEach((o) => { o.frustumCulled = true; });
    }
    [estado.s, estado.abre, estado.luz] = antes; estado.sujo = true;
    return tempos.sort((x, y) => x - y)[2];
  };

  mede(canvas.clientWidth || 1, canvas.clientHeight || 1, window.devicePixelRatio || 1);
  posiciona();

  return {
    estado, comum, gl, cena, info, pecas, materiais, nos: NOS,
    desenha, mede, prova,
    descarta() {
      cena.traverse((o) => { o.geometry?.dispose(); });
      materiais.forEach((m) => m.dispose());
      alvoEspelho.dispose(); ambiente.dispose(); entrada.dispose(); vazio.dispose();
      gl.dispose();
    },
  };
}
