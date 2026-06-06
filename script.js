const cards = document.querySelectorAll(".card");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const caption = document.getElementById("caption");
const counter = document.getElementById("counter");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;
let slideshow;

function showImage(index){

    const card = cards[index];

    lightboxImg.src =
        card.querySelector("img").src;

    caption.textContent =
        card.querySelector("h3").textContent;

    counter.textContent =
        `${index + 1} / ${cards.length}`;

    document.getElementById("downloadBtn").href =
        lightboxImg.src;
}

cards.forEach((card,index)=>{

    card.addEventListener("click",()=>{

        currentIndex = index;

        showImage(currentIndex);

        lightbox.style.display = "flex";

        clearInterval(slideshow);

        slideshow = setInterval(()=>{
            nextBtn.click();
        },4000);
    });

});

document.querySelector(".close")
.addEventListener("click",()=>{

    lightbox.style.display = "none";

    clearInterval(slideshow);
});

nextBtn.addEventListener("click",()=>{

    currentIndex =
        (currentIndex + 1) % cards.length;

    showImage(currentIndex);
});

prevBtn.addEventListener("click",()=>{

    currentIndex =
        (currentIndex - 1 + cards.length)
        % cards.length;

    showImage(currentIndex);
});

document.addEventListener("keydown",(e)=>{

    if(lightbox.style.display === "flex"){

        if(e.key === "ArrowRight"){
            nextBtn.click();
        }

        if(e.key === "ArrowLeft"){
            prevBtn.click();
        }

        if(e.key === "Escape"){
            lightbox.style.display = "none";
        }
    }
});

document.getElementById("themeBtn")
.addEventListener("click",()=>{

    document.body.classList.toggle("light-mode");
});

document.getElementById("search")
.addEventListener("keyup",function(){

    let value =
        this.value.toLowerCase();

    cards.forEach(card=>{

        let title =
            card.querySelector("h3")
            .textContent
            .toLowerCase();

        card.style.display =
            title.includes(value)
            ? "block"
            : "none";
    });
});

document.querySelectorAll(".filter-btn")
.forEach(button=>{

    button.addEventListener("click",()=>{

        document
        .querySelectorAll(".filter-btn")
        .forEach(btn=>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter =
            button.dataset.filter;

        cards.forEach(card=>{

            if(filter === "all"){

                card.style.display = "block";
            }
            else{

                card.style.display =
                    card.dataset.category === filter
                    ? "block"
                    : "none";
            }
        });
    });
});

document.getElementById("shareBtn")
.addEventListener("click",()=>{

    if(navigator.share){

        navigator.share({
            title: caption.textContent,
            url: lightboxImg.src
        });

    }else{

        alert(
            "Sharing is not supported in this browser."
        );
    }
});