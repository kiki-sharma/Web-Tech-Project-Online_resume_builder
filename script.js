function generateResume(){

document.getElementById("rname").innerText =
document.getElementById("name").value;

document.getElementById("remail").innerText =
document.getElementById("email").value;

document.getElementById("rphone").innerText =
document.getElementById("phone").value;

document.getElementById("reducation").innerText =
document.getElementById("education").value;

document.getElementById("rexperience").innerText =
document.getElementById("experience").value;

/* Skills */

let skills = document.getElementById("skills").value.split(",");
let skillsList = document.getElementById("rskills");

skillsList.innerHTML="";

skills.forEach(skill=>{
let li=document.createElement("li");
li.innerText=skill.trim();
skillsList.appendChild(li);
});

/* Photo */

let file = document.getElementById("photo").files[0];

if(file){
let reader = new FileReader();

reader.onload=function(){
document.getElementById("rphoto").src = reader.result;
}

reader.readAsDataURL(file);
}

}


/* PDF Download */

function downloadPDF(){

const element = document.getElementById("resume");

html2pdf(element,{
margin:0.5,
filename:'Resume.pdf',
html2canvas:{scale:2},
jsPDF:{unit:'in',format:'letter',orientation:'portrait'}
});

}