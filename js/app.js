const controls=document.querySelector('.floating-controls');
const topButtons=[...document.querySelectorAll('.basic-button,.premium-button')];
function updateFloatingButtons(){
  controls.classList.toggle('visible',window.scrollY>240);
}
window.addEventListener('scroll',updateFloatingButtons,{passive:true});
updateFloatingButtons();
topButtons.forEach(button=>{
  button.addEventListener('click',()=>{
    window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  });
});
