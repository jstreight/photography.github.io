const allImages = document.getElementById('all-img');
const imageTitle = document.getElementById('image-title');
const imageTitle2 = document.getElementById('image-title2');

function displayAll(){
    if (allImages.style.display == "none"){
        allImages.style.display = "block";
    }
    else{
        allImages.style.display = "none";
    }
    
}

function displayTitle(){
    if(imageTitle.style.opacity == 0){
        // RESOURCES: https://www.youtube.com/watch?v=r1iul4uRFuE
        gsap.to('.image-title',{opacity:1, duration:2})
    }

    else{
        gsap.to('.image-title',{ opacity:0, duration:2})
    }
}

function displayTitle2(){
    if(imageTitle2.style.opacity == 0){
        // RESOURCES: https://www.youtube.com/watch?v=r1iul4uRFuE
        gsap.to('.image-title2',{opacity:1, duration:2})
    }
    else{
        gsap.to('.image-title2',{ opacity:0, duration:2})
    }
}


// REOURCES:https://www.youtube.com/watch?v=F_p4LWpBNfw
let images = document.querySelectorAll('img');
let wrapper = document.getElementById('img-wrap')
let overlay = document.getElementById('overlay');
let wrapper2 = document.getElementById('img-wrap2')
let overlay2 = document.getElementById('overlay2');
let wrapper3 = document.getElementById('img-wrap3')
let overlay3 = document.getElementById('overlay3');
let close = document.querySelector('#close');
let right = document.querySelector('#right');
let left = document.querySelector('#left');


function openOverlay(pic) {
    overlay.style.display ='flex';
    wrapper.style.display= 'flex';
    wrapper.src=pic;
}

function openOverlay2(pic) {
    overlay2.style.display ='flex';
    wrapper2.style.display= 'flex';
    wrapper2.src=pic;
}

function openOverlay3(pic) {
    overlay3.style.display ='flex';
    wrapper3.style.display= 'flex';
    wrapper3.src=pic;
}

images.forEach((img, index)=> {
    img.addEventListener('click', () => {
        openOverlay(`images/kananaskis/${index}.jpg`)
        right.addEventListener('click', () => {
            index ++
            openOverlay(`images/kananaskis/${index}.jpg`)
        });
        left.addEventListener('click', () => {
            index --
            openOverlay(`images/kananaskis/${index}.jpg`)
        });
    });
});

images.forEach((img, index)=> {
    img.addEventListener('click', () => {
        openOverlay2(`images/usa/${index}.jpg`)
        right.addEventListener('click', () => {
            index ++
            openOverlay2(`images/usa/${index}.jpg`)
        });
        left.addEventListener('click', () => {
            index --
            openOverlay2(`images/usa/${index}.jpg`)
        });
    });
});

images.forEach((img, index)=> {
    img.addEventListener('click', () => {
        openOverlay3(`images/newzealand/${index}.jpg`)
        right.addEventListener('click', () => {
            index ++
            openOverlay(`images/newzealand/${index}.jpg`)
        });
        left.addEventListener('click', () => {
            index --
            openOverlay(`images/newzealand/${index}.jpg`)
        });
    });
});

close.addEventListener('click', () => overlay.style.display='none');
close.addEventListener('click', () => overlay2.style.display='none');
close.addEventListener('click', () => overlay3.style.display='none');




