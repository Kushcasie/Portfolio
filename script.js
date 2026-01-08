const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-btn');

// Only trigger Lightbox for images with the 'gallery-img' class (your posters)
document.querySelectorAll('.gallery-img').forEach(image => {
    image.onclick = () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = image.src;
    };
});

closeBtn.onclick = () => {
    lightbox.style.display = 'none';
};

lightbox.onclick = (e) => {
    if (e.target !== lightboxImg) {
        lightbox.style.display = 'none';
    }
}

let mybutton = document.getElementById("scrollTopBtn");

// Show button when user scrolls down 400px
window.onscroll = function() {
    if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
};

// Scroll to top on click
mybutton.onclick = function() {
    window.scrollTo({top: 0, behavior: 'smooth'});
};