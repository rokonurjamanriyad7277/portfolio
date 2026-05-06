// TYPING

new Typed(".typing-text",{

strings:[
"AI Automation Specialist",
"OpenAI API Developer",
"Workflow Automation Engineer",
"Voice AI Developer"
],

typeSpeed:60,
backSpeed:40,
loop:true

});

// PARTICLES

particlesJS("particles-js",{

particles:{
number:{value:80},

color:{value:"#8b5cf6"},

shape:{type:"circle"},

opacity:{value:0.5},

size:{value:3},

move:{enable:true,speed:2}
}

});

// AOS

AOS.init();

// GSAP

gsap.from(".hero-title",{
y:-50,
opacity:0,
duration:1
});

gsap.from(".profile-img",{
x:100,
opacity:0,
duration:1.5
});

// DARK MODE

const themeToggle=document.getElementById("themeToggle");

themeToggle.onclick=()=>{

document.body.classList.toggle("light-mode");

};

// CUSTOM CURSOR

const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";

});

// EMAILJS

emailjs.init({
  publicKey: "F3UbDjpOIqDAq15M0",
});

const contactForm =
document.getElementById("contact-form");

contactForm.addEventListener("submit", function (e) {

  e.preventDefault();

  emailjs.sendForm(
    "service_mq22qou",
    "template_it8frly",
    this
  )

  .then(() => {

    alert("Message Sent Successfully!");

    contactForm.reset();

  })

 .catch((error) => {

console.log("EMAILJS ERROR:", error);

alert(JSON.stringify(error));

});

});
// GITHUB API

fetch("https://api.github.com/users/rjriyad3077-beep/repos")

.then(res => res.json())

.then(data => {

const container =
document.getElementById("github-projects");

container.innerHTML = "";

const projectImages = {

"AI-LinkedIn-Outreach-Automation":
"assets/images/linkedin-ai.png",

"Integrate-AI-Chatbot":
"assets/images/chatbot.png",

"Integrate-AI-Chatbot-Using-N8N":
"assets/images/n8n-chatbot.png",

"AI-Email-Auto-Responder-Gmail-AI-Agent-":
"assets/images/gmail-agent.png",

"AI-Email-Auto-Responder-Gmail-AI-Agent-1":
"assets/images/gmail-agent.png",

"AI-Expense-Tracker-Agent-Telegram-Gemini-Airtable-":
"assets/images/expense-ai.png"

};

data.slice(0,6).forEach(repo => {

const image =
projectImages[repo.name]
||
"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop";

container.innerHTML += `

<div class="col-lg-4 col-md-6">

<div class="project-card">

<img src="${image}"
class="project-image">

<div class="p-4">

<h4>${repo.name}</h4>

<p>
${repo.description || "AI Automation Project"}
</p>

<a href="${repo.html_url}"
target="_blank"
class="btn btn-primary">

View Project

</a>

</div>

</div>

</div>

`;

});

});