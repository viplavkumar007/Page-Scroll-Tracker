 let h3=document.querySelector("h3");
let prg=document.querySelector("#prg");
let spn=document.querySelector("#spn");
window.addEventListener("scroll",()=>{
    const scrollTop=document.documentElement.scrollTop;
    const scrollHeight=document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled=(scrollTop/scrollHeight)*100;
    console.log(scrolled)
    prg.style.width=(scrolled*4)+"px"
    spn.textContent=scrolled.toFixed(1)


})