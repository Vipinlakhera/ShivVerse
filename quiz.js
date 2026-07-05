 let current=0;
let score=0;

const question=document.getElementById("question");
const answers=document.getElementById("answers");
const next=document.getElementById("nextBtn");
const scoreBox=document.getElementById("scoreBox");

function loadQuestion(){

const q=quizData[current];

question.innerText=q.question;

answers.innerHTML="";

q.answers.forEach((a,i)=>{

answers.innerHTML+=`
<button class="btn answer" onclick="check(${i})">
${a}
</button>
`;

});

}

function check(index){

if(index===quizData[current].correct){

score++;

}

document.querySelectorAll(".answer").forEach(btn=>{

btn.disabled=true;

});

}

next.onclick=()=>{

current++;

if(current<quizData.length){

loadQuestion();

}else{

question.innerHTML="🎉 Quiz Completed";

answers.innerHTML="";

next.style.display="none";

scoreBox.innerHTML=`
<h2>Your Score</h2>
<h1>${score}/${quizData.length}</h1>
`;

}

};

loadQuestion();