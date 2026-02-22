gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: "main",
    start: "top top",
    endTrigger: ".next",
end: "top top",
    scrub: 1.2,
    pin: true,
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
  x: "-29vw",
  y: "-20vh",          // 👈 reduced upward movement
  width: "85vw",
  height: "55vh",
  borderRadius: "30vh",
  ease: "none"         // 👈 smoother with scrub
}, 0);

tl.to("#text", {
  y: -400,             // 👈 less aggressive
  opacity: 0.5,
  ease: "none"
}, 0);