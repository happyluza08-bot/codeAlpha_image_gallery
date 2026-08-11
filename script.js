let images=document.querySelectorAll(".gallery-item");
let lightbox=document.getElementById("lightbox");
let lightboxImg=document.getElementById("lightbox-img");

let current=0;

function openLightbox(img){
    lightbox.style.display="flex";
    lightboxImg.src=img.src;

    images.forEach((image,index)=>{
        if(image.src===img.src){
            current=index;
        }
    });
}

function closeLightbox(){
    lightbox.style.display="none";
}

function nextImage(){
    current=(current+1)%images.length;
    lightboxImg.src=images[current].src;
}

function prevImage(){
    current=(current-1+images.length)%images.length;
    lightboxImg.src=images[current].src;
}

function filterSelection(category){

    images.forEach(img=>{

        if(category==="all"){
            img.style.display="block";
        }

        else if(img.classList.contains(category)){
            img.style.display="block";
        }

        else{
            img.style.display="none";
        }

    });

}