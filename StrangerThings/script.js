//GSAP nesse projeto -> Scroll suave -> Animações com rolagem -> Animações

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText); //carregando as minhas extensoes do GSAP

  ScrollSmoother.create({
    smooth: 1.5,
    effects: true,
  });

function animarPagina() {

  gsap.from(".hero", {
    //hero aparecendo em slow ao abrir o site
    opacity: 0,
    duration: 2,
  });

  gsap.from("picture:nth-child(2)", {
    //animação para os atores subirem de baixo pra cima
    y: 200,
    duration: 2,
  });

  gsap.from("picture:nth-child(1)", {
    //animação para o monstro descer de cima pra baixo
    y: -200,
    duration: 2,
  });

  gsap.from(".card", {
    //aqui para animar os cards, a animação que aparece ao iniciair o arquivo
    opacity: 0, //para ele começão sem aparecer
    y: 30, //para ele subir 30px ao iniciar a animação
    filter: "blur(20px)", //para quando ele aparecer ele ter um filtro meio embaçado
    stagger: 0.5, //stagger seria uma funcionalidade do GSAP que serviria para (efeito
    // de escalonamento ou atraso entre animações de múltiplos elementos)

    scrollTrigger: {
      //scrolltrigger serve para animar a parte dos cards ou qualquer elemento somente quando a minha configuração de scroll chegar naquele elemento
      trigger: ".cards", //aqui eu falo que o meu trigger as minhas marcações de animação fiquem em volta da minha div cards
      markers: false, //markers e uma propriedade usada para a configuração das linhas do scroll que eu coloco nos start eu
      // deixo ela true para ver as linhas enquanto eu estou codando, porem após isso eu deixo false para nao ficar visivel na tela
      start: "0% 75%", //start seria para configurar em que lugar do meu scroll as linhas para tocar na div do trigger vao ficar nesse
      // caso ela marca o inicio que e 0 em cima maximo do scroll, e o fim que no caso seria o lugar que iria acionar a animação
      end: "100% 70%",
      scrub: true,
    },
  });

  gsap.from(".agradecimentos ul li", {
    opacity: 0,
    x: 40,
    stagger: 0.1,
    filter: "blur(10px)",

    scrollTrigger: {
      trigger: ".agradecimentos ul",
      markers: false,
      start: "0% 80%",
      scrub: true,
      end: "100% 70%",
    },
  });

  // animação footer de descoberta da pagina
  gsap.from("footer", {
    y: -400,
    immediateRender: false,
    scrollTrigger: {
      trigger: "footer",
      markers: false,
      start: "0% 80%",
      scrub: true,
      end: "100% 70%",
      invalidadeOnRefresh: true,
    },
  });

  //eu teno muitos textos que eu gostaria de animar com essa minha animação porem eu teria de copiar muito codigo para aplicar para todos
  // semelhante ao java aqui no JS podese usar o foreach para aplicar uma propriedade ou manusear algo atraves de um forEach, entao eu vou
  // pegar todos os elementos que tiverem a minha classe .textosplit e vou aplicar essa minha regra

  const grupotextoSplit = document.querySelectorAll(".textoSplit");

  // aqui em baixo eu estou animando cada elemento desse grupo com o forEach e dou um nome para cada um deles que e textounico Split
  grupotextoSplit.forEach((textoUnicoSplit) => {
    // Animações de letras animadas ja aplicada ao foreach entao todos que tiverem essa classe vao herdar essa animação
    const split = SplitText.create(textoUnicoSplit, {
      type: "lines, words, chars",
      mask: "lines",
    });

    gsap.from(split.chars, {
      opacity: 0,
      y: 40,
      duration: 0.7,
      stagger: 0.03,

      scrollTrigger: {
        trigger: textoUnicoSplit,
        start: "0% 80%",
        end: "100% 50%",
        scrub: true,
      },
    });
  });
}

// animação do preloader

const timeline = gsap.timeline({
  onComplete() {
    animarPagina()
    gsap.to("#preLoader", {
      opacity: 0,
      display: "none",

    });
  },
});

timeline.to("#preLoader path", {
  duration: 4,
  strokeDashoffset: 0,
});

timeline.to("#preLoader path", {
  duration: 0.3,
  fill: "rgb(255, 68, 68)",
});
