

const textHolder = document.querySelector(".text-holder");

gsap.to(textHolder, {
  x: "-50%",
  duration: 30,
  repeat: -1,
  ease: "none"
});