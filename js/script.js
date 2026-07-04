const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Tutup menu saat link diklik (mobile)

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// 
// SMOOTH SCROLLING
//

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
        document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

// 
// FORM VALIDATION
// 

const form =
document.getElementById("contactForm");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const name =
        document.getElementById("name").value.trim();

        const email =
        document.getElementById("email").value.trim();

        const message =
        document.getElementById("message").value.trim();

        const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(name === ""){

            alert("Nama tidak boleh kosong.");
            return;

        }

        if(!emailPattern.test(email)){

            alert("Masukkan email yang valid.");
            return;

        }

        if(message.length < 10){

            alert("Pesan minimal 10 karakter.");
            return;

        }

        alert("Pesan berhasil dikirim!");

        form.reset();

    });

}


// BACK TO TOP BUTTON


const backToTop =
document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        backToTop.style.display = "flex";

    }else{

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

// 
// NAVBAR SHADOW ON SCROLL
// 
// 

const header =
document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 0 20px rgba(0,255,136,0.15)";

    }else{

        header.style.boxShadow = "none";

    }

});

// 
// ANIMASI SAAT SCROLL
// 
// 

const sections =
document.querySelectorAll(
".about, .skills, .experience, .portfolio, .contact"
);

const observer =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

sections.forEach(section=>{

    observer.observe(section);

});