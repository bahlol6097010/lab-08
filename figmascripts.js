
document.addEventListener("DOMContentLoaded",()=>{
    const lazyImg=document.querySelectorAll(".lazy-screenshot")


    function inViewport(img){
const rect=img.getBoundingClientRect();
return rect.top<window.innerHeight+200 && rect.bottom>0;
    }

    function load(){
lazyImg.forEach(img=>{
    if(img.dataset.src && inViewport(img)){
        img.src=img.dataset.src
        img.onload=()=>{
            img.style.opacity="1";
        }
        img.removeAttribute("data-src"); //removing toload n aagain
    }
})
    }

load();

window.addEventListener("scroll",load);
window.addEventListener("resize",load);

})


