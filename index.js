const bouton=document.getElementById('myButton')
bouton.addEventListener('click', ()=>{
window.location.href ='menu.html';
});

/*Slider image index.html*/
let img__sldier=document.getElementsByClassName("img__slider");

const suivant=document.querySelector(".suivant");
const precedant=document.querySelector(".precedant");
let etape=0;
function afficherImage(){
    for (let i=0;i<img__sldier.length;i++){
img__sldier[i].classList.remove('active');
    }
img__sldier[etape].classList.add("active");
}
afficherImage();
suivant.addEventListener('click', () =>{
etape++;
if(etape>3){
    etape=0;
}

afficherImage();
});

precedant.addEventListener('click', () =>{
etape--;
if(etape<0){
    etape=2;
}

afficherImage();
});
/*nav sroll bar fixy*/
