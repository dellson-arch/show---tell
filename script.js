gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
   scrollTrigger: {
    trigger: "main",
    start: "top top",
    end: "+=100%",
    scrub: true,
    pin: true
  }
});


gsap.to(".bg-layer", {
  y: -450,
  ease: "none",
  scrollTrigger: {
    trigger: "main",
    start: "top top",
    end: "+=100%",
       scrub: 0.5 
  }
});

tl.to(".hero-media", {
  width: "75vw",
  height: "55vh",
  y: -120,                // 👈 this is the missing magic
  borderRadius: "30vh",
  ease: "none"
}, 0);

tl.to("#text", {
  y: -100,
  opacity: 0,
  ease: "none"
}, 0);


// tl.to(".bg-layer", {
//   y: -500,
//   ease: "none",
//   scrollTrigger: {
//     trigger: "main",
//     start: "top top",
//     end: "+=100%",
//     scrub: 0.2
//   }
// });
// tl.to("main", {
//   y: -200,  // background moves faster upward
//   ease: "none",
//   scrollTrigger: {
//     trigger: "main",
//     start: "top top",
//     end: "+=100%",
//     scrub: 0.3  // 👈 smaller value = faster reaction
//   }
// });