//==============================
// STICKY NAVBAR
//==============================

const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


//==============================
// ACTIVE NAV LINK
//==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


//==============================
// SMOOTH SCROLL
//==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            window.scrollTo({

                top: target.offsetTop - 70,

                behavior: "smooth"

            });

        }

    });

});


//==============================
// CLOSE MOBILE MENU
//==============================

const navItems = document.querySelectorAll(".nav-link");

const menu = document.querySelector(".navbar-collapse");

navItems.forEach(item => {

    item.addEventListener("click", () => {

        if(menu.classList.contains("show")){

            new bootstrap.Collapse(menu).hide();

        }

    });

});


//==============================
// AOS
//==============================

AOS.init({

    duration:1000,

    once:true,

    offset:120

});


//==============================
// IMAGE HOVER EFFECT
//==============================

document.querySelectorAll(".image-wrapper").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-8px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0)";

    });

});


//==============================
// SCROLL TO TOP
//==============================

const scrollBtn=document.createElement("div");

scrollBtn.className="scroll-top";

scrollBtn.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(scrollBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        scrollBtn.classList.add("show");

    }else{

        scrollBtn.classList.remove("show");

    }

});

scrollBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

//==============================
// EMAIL JS
//==============================

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const button = document.querySelector(".send-btn");

    button.innerHTML = "Sending...";

    button.disabled = true;

    emailjs.sendForm(

        "service_rrqu3lm",

        "template_qb2g0ce",

        this

    ).then(function(){

        alert("Message Sent Successfully ✅");

        form.reset();

        button.innerHTML =
        '<i class="fa-solid fa-paper-plane"></i> Send Message';

        button.disabled = false;

    },function(error){

        alert("Failed to Send ❌");

        console.log(error);

        button.innerHTML =
        '<i class="fa-solid fa-paper-plane"></i> Send Message';

        button.disabled = false;

    });

});