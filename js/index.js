import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);
window.addEventListener("load", () => {
  const video = document.querySelector(".hero video");
  const videoFooter = document.querySelector("footer video");
  video.src = "assets/img/video-hero.mp4";
  video.autoplay = true;
  video.loop = true;
  video.muted = true;

  videoFooter.src = "assets/img/video-footer.mp4";
  videoFooter.autoplay = true;
  videoFooter.loop = true;
  videoFooter.muted = true;

  const linhaDoTempo = gsap.timeline({
    scrollTrigger: {
      trigger: ".transicao",
      scrub: 2,
      start: "0% 0",
      end: "+=3000",
      pin: true,
    },
  });
  // Animação dos retângulos
  linhaDoTempo.to(".retangulos div", {
    y: 0,
    stagger: 0.2,
    duration: 4,
  });

  linhaDoTempo.to(".texto-animado", {
    opacity: 1,
    duration: 0.1,
  });

  const split = new SplitText(".texto-animado h2", {
    types: "chars",
    mask: "lines",
  });

  linhaDoTempo.from(split.chars, {
    y: 100,
    stagger: 0.1,
    duration: 1,
  });

  //animação textos final
  const linhaDoTempoFinal = gsap.timeline({
    scrollTrigger: {
      trigger: ".animacaoFooter",
      end: "+=3000",
      scrub: 2,
      pin: true,
    },
  });
  const textosFinal = document.querySelectorAll(".final h2");
  textosFinal.forEach((texto) => {
    const splitTexto2 = new SplitText(texto, {
      types: "chars",
    });
    linhaDoTempoFinal.from(splitTexto2.chars, {
      opacity: 0,
      filter: "blur(20px)",
      stagger: {
        each: 0.2,
        from: "random",
      },
    });

    linhaDoTempoFinal.to(
      splitTexto2.chars,
      {
        opacity: 0,
        stagger: {
          each: 0.2,
          from: "random",
        },
      },
      "+=3",
    );
  });

  // Animação do modelo 3D
  // Configuração básica da cena, câmera e renderizador
  const cena = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    40,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );

  camera.position.z = 4;

  const renderizador = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
  });
  renderizador.setSize(window.innerWidth, window.innerHeight);
  let diamanteModelo = null;
  const diamante = document.querySelector(".diamante");
  diamante.appendChild(renderizador.domElement);
  // Carregamento do modelo 3D usando GLTFLoader
  const loader = new GLTFLoader();
  loader.load("assets/img/diamond-compressed.glb", (modelo) => {
    diamanteModelo = modelo.scene;
    diamanteModelo.position.z = -8;
    diamanteModelo.position.y = 2;

    const linhadoTempoDiamante = gsap.timeline({
      scrollTrigger: {
        trigger: ".animacaoFooter",
        end: "+=3800",
        scrub: 2,
      },
    });

    linhadoTempoDiamante.to(diamanteModelo.position, {
      y: 0,
      duration: 2,
    });

    linhadoTempoDiamante.to(
      diamanteModelo.rotation,
      {
        x: 4.7,
        duration: 2,
      },
      "<",
    );

    linhadoTempoDiamante.to(diamanteModelo.position, {
      z: 4,
      duration: 0.3,
    });

    linhadoTempoDiamante.to("footer", {
      opacity: 1,
      duration: 0.3,
    });

    cena.add(diamanteModelo);
  });

  //textura
  const txtLoader = new THREE.TextureLoader();
  txtLoader.load("assets/img/hdri.webp", (textura) => {
    textura.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderizador);
    const ambiente = pmrem.fromEquirectangular(textura).texture;
    cena.environment = ambiente;
  });

  function animar() {
    if (diamanteModelo !== null) {
      diamanteModelo.rotation.y += 0.01;
    }
    renderizador.render(cena, camera);
    requestAnimationFrame(animar);
  }

  animar();
});
