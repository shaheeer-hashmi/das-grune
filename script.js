const textHolder = document.querySelector(".text-holder");
const circle = document.querySelector(".circle");
const navElements = document.querySelectorAll('.tags')

gsap.to(textHolder, {
  x: "-50%",
  duration: 30,
  repeat: -1,
  ease: "none"
});

gsap.to(circle, {
  rotation: 360,
  duration: 8,
  repeat: -1,
  ease: "none"
});


navElements.forEach(element => {
  element.addEventListener('mouseenter',()=>{
    element.classList.add('nav-tags');
    gsap.to(element, {
      duration: 2, 
      opacity: 1,
    })
  })
  element.addEventListener('mouseleave', ()=>{
    element.classList.remove('nav-tags')
  })
  

});
