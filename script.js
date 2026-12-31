// effet de chargement
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    // On laisse le logo visible un court instant
    setTimeout(() => {
        loader.classList.add("hide");
    }, 1800);
});





// interaction images
const grandeImage = document.querySelector('.grandeImage');
const miniatures = document.querySelectorAll('.miniature');

miniatures.forEach(function(image){
    image.addEventListener('click',
        function(){
            grandeImage.src = image.src
        }
    )
})


//Animationdes éléments 
const elements = document.querySelectorAll('.anime');

const observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });
});

elements.forEach(function(element){
    observer.observe(element);
});


// Formulaire 

const formulaire = document.getElementById('form');
const nom = document.getElementById('nom');
const tel = document.getElementById('tel');
const email = document.getElementById('email');
const textarea = document.getElementById('textarea');


formulaire.addEventListener('submit', function(e){
    e.preventDefault()
    alert('Formulaire envoyer');
})
