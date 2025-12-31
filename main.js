document.addEventListener("DOMContentLoaded", () => {

/* ===== STYLE ===== */
const style = document.createElement("style");
style.innerHTML = `
body{margin:0;font-family:Arial;background:#f4f6f9}
.header{background:#0d6efd;color:#fff;padding:15px;text-align:center;font-size:22px}
.nav{background:#fff;padding:10px;text-align:center;border-bottom:1px solid #ddd}
.nav button{
  background:#0d6efd;color:#fff;border:none;
  padding:8px 14px;margin:5px;
  border-radius:4px;cursor:pointer
}

/* side menu */
.side-toggle{
  position:fixed;top:15px;left:15px;
  background:#0d6efd;color:#fff;
  padding:10px 14px;font-size:20px;
  cursor:pointer;border-radius:4px;z-index:2000
}
.side-menu{
  position:fixed;top:0;left:-240px;
  width:240px;height:100%;
  background:#0d6efd;padding-top:70px;
  transition:.3s;z-index:1500
}
.side-menu a{
  display:block;color:#fff;
  padding:14px 18px;text-decoration:none;
  border-bottom:1px solid rgba(255,255,255,.3)
}
.side-menu a:hover{background:rgba(0,0,0,.2)}
.side-menu.show{left:0}

/* content */
.content{padding:30px}
textarea,input{width:100%;margin:6px 0;padding:6px}
textarea{height:90px}
button{margin:5px}
.output{
  background:#000;color:#0f0;
  padding:10px;min-height:30px;margin-top:5px
}
.card{
  background:#fff;padding:20px;border-radius:8px;
  box-shadow:0 2px 6px rgba(0,0,0,.1)
}
`;
document.head.appendChild(style);

/* ===== STRUCTURE ===== */
document.body.innerHTML = `
<div class="header">JavaScript Final Project</div>

<div class="nav">
  <button onclick="home()">Home</button>
  <button onclick="service()">Service</button>
  <button onclick="chapters()">Chapters</button>
  <button onclick="about()">About Us</button>
  <button onclick="contact()">Contact Us</button>
</div>

<div class="side-toggle" onclick="toggleSide()">☰</div>

<div class="side-menu" id="sideMenu">
  <a onclick="home();toggleSide()">Home</a>
  <a onclick="service();toggleSide()">Service</a>
  <a onclick="chapters();toggleSide()">Chapters</a>
  <a onclick="about();toggleSide()">About Us</a>
  <a onclick="contact();toggleSide()">Contact Us</a>
</div>

<div class="content" id="content"></div>
`;

/* ===== SIDE MENU ===== */
window.toggleSide = () =>{
  document.getElementById("sideMenu").classList.toggle("show");
};

/* ===== OUTPUT SYSTEM ===== */
window.show = t =>{
  document.currentOutput.innerHTML += t + "<br>";
};
window.run = (c,o)=>{
  document.currentOutput=document.getElementById(o);
  document.currentOutput.innerHTML="";
  try{eval(document.getElementById(c).value)}
  catch(e){document.currentOutput.innerHTML=e.message}
};
window.reset = (c,o)=>{
  document.getElementById(c).value=document.getElementById(c).defaultValue;
  document.getElementById(o).innerHTML="";
};

/* ===== HOME ===== */
window.home = () =>{
content.innerHTML=`
<div style="text-align:center;padding:60px 20px">
  <h1 style="color:#0d6efd;font-size:36px">JavaScript Final Project</h1>
  <p style="max-width:600px;margin:auto;font-size:18px">
    This website demonstrates JavaScript concepts including
    Functions, Objects, DOM Events and Validation with live output.
  </p>
  <div class="card" style="display:inline-block;margin-top:25px">
    <p><b>Course:</b> JavaScript</p>
    <p><b>Project:</b> Final Project</p>
    <p><b>Student:</b> Caamir Ahmed</p>
  </div>
</div>`;
};

/* ===== SERVICE ===== */
window.service = () =>{
content.innerHTML=`
<h2 style="text-align:center;color:#0d6efd">Our Learning Services</h2>
<p style="text-align:center;max-width:600px;margin:auto">
  These are the learning programs offered in this project.
</p>

<div style="
display:grid;
grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
gap:20px;margin-top:30px">

  <div class="card">
    <h3 style="color:#0d6efd">Learning HTML</h3>
    <p>Learn website structure using HTML elements and forms.</p>
  </div>

  <div class="card">
    <h3 style="color:#0d6efd">Learning Java</h3>
    <p>Learn Java basics such as variables, loops and OOP.</p>
  </div>

  <div class="card">
    <h3 style="color:#0d6efd">Learning C++</h3>
    <p>Learn C++ fundamentals including functions and classes.</p>
  </div>

</div>`;
};

/* ===== CHAPTERS ===== */
window.chapters = () =>{
content.innerHTML=`
<h2>Chapters 7, 8 & 9</h2>

<h3>Chapter 7 – Objects</h3>
<textarea id="c7">
let student={
  name:"Caamir",
  id:"C6240174",
  info:function(){
    return this.name+" - "+this.id;
  }
};
show(student.info());
</textarea>
<button onclick="run('c7','o7')">Run</button>
<button onclick="reset('c7','o7')">Reset</button>
<div id="o7" class="output"></div>

<h3>Chapter 8 – Functions</h3>
<textarea id="c8">
function add(a,b){
  return a+b;
}
show(add(10,20));
</textarea>
<button onclick="run('c8','o8')">Run</button>
<button onclick="reset('c8','o8')">Reset</button>
<div id="o8" class="output"></div>

<h3>Chapter 9 – DOM Events & Validation</h3>

<button id="eventBtn">Click Me</button>
<div id="o9" class="output"></div>

<input id="vname" placeholder="Your Name">
<input id="vemail" placeholder="Your Email">
<button id="validateBtn">Submit</button>
<div id="vout" class="output"></div>
`;

document.getElementById("eventBtn").onclick = () =>{
  document.getElementById("o9").innerHTML =
    "Button clicked successfully (DOM Event Working)";
};

document.getElementById("validateBtn").onclick = () =>{
  const n = vname.value;
  const e = vemail.value;
  if(n===""||e===""){
    vout.innerHTML="Fadlan buuxi dhammaan fields-ka.";
  }else{
    vout.innerHTML="Mahadsanid "+n+", xogtaadu waa sax.";
  }
};
};

/* ===== ABOUT ===== */
window.about = () =>{
content.innerHTML=`
<div style="
  max-width:500px;
  margin:40px auto;
  text-align:center;
  background:#fff;
  padding:30px;
  border-radius:12px;
  box-shadow:0 4px 10px rgba(0,0,0,.1)
">

  <h2 style="color:#0d6efd">About Us</h2>

  <img src="photo.jpg" style="
    width:140px;
    height:140px;
    border-radius:50%;
    object-fit:contain;
    background:#fff;
    border:4px solid #0d6efd;
    margin:15px 0
  ">

  <p><b>Name:</b> Caamir Ahmed Muhudin</p>
  <p><b>ID:</b> C6240174</p>
  <p><b>Phone:</b> 0612 70 08 18</p>
  <p><b>Email:</b> caamirlucky53@gmail.com</p>

  <hr style="margin:20px 0">

  <p><b>University:</b> Jamhuriya University</p>
  <p><b>Class:</b> CNS242</p>

  <hr style="margin:20px 0">

  <p><b>Skills:</b> HTML, CSS, JavaScript</p>

  <hr style="margin:20px 0">

  <p><b>References:</b></p>
  <a href="https://developer.mozilla.org" target="_blank">MDN</a><br>
  <a href="https://www.w3schools.com" target="_blank">W3Schools</a>

</div>`;
};

/* ===== CONTACT ===== */
window.contact = () =>{
content.innerHTML=`
<h2>Contact Us</h2>
<input id="cname" placeholder="Your Name">
<input id="cemail" placeholder="Your Email">
<textarea id="cmsg" placeholder="Your Message"></textarea>
<button onclick="sendMessage()">Send Message</button>
<div id="contactOut" class="output"></div>`;
};

window.sendMessage = () =>{
if(!cname.value||!cemail.value||!cmsg.value){
  contactOut.innerHTML="Fadlan buuxi dhammaan xogta";
  return;
}
contactOut.innerHTML="Mahadsanid "+cname.value+", fariintaada waa la helay.";
};

home();
});