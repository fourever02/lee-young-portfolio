
window.addEventListener('scroll',()=>{
document.querySelectorAll('section').forEach(section=>{
const top=section.getBoundingClientRect().top;
if(top<window.innerHeight-100){
section.style.opacity='1';
section.style.transform='translateY(0px)';
}
});
});

document.querySelectorAll('section').forEach(section=>{
section.style.opacity='0';
section.style.transform='translateY(60px)';
section.style.transition='all 1s ease';
});
