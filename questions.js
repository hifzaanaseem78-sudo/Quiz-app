let quest1Div = document.querySelector(".question1");
let quest1 = document.querySelector(".q1");
let allOptsq1 = document.querySelector("#optionsq1");
let option1q1 = document.querySelector("#opt1q1");
let option2q1 = document.querySelector("#opt2q1");
let option3q1 = document.querySelector("#opt3q1");
let option4q1 = document.querySelector("#opt4q1");

let quest2Div = document.querySelector(".question2");
let quest2 = document.querySelector(".q2");
let allOptsq2 = document.querySelector("#optionsq2");
let option1q2 = document.querySelector("#opt1q2");
let option2q2 = document.querySelector("#opt2q2");
let option3q2 = document.querySelector("#opt3q2");
let option4q2 = document.querySelector("#opt4q2");

let quest3Div = document.querySelector(".question3");
let quest3 = document.querySelector(".q3");
let allOptsq3 = document.querySelector("#optionsq3");
let option1q3 = document.querySelector("#opt1q3");
let option2q3 = document.querySelector("#opt2q3");
let option3q3 = document.querySelector("#opt3q3");
let option4q3 = document.querySelector("#opt4q3");

let quest4Div = document.querySelector(".question4");
let quest4 = document.querySelector(".q4");
let allOptsq4 = document.querySelector("#optionsq4");
let option1q4 = document.querySelector("#opt1q4");
let option2q4 = document.querySelector("#opt2q4");
let option3q4 = document.querySelector("#opt3q4");
let option4q4 = document.querySelector("#opt4q4");

let quest5Div = document.querySelector(".question5");
let quest5 = document.querySelector(".q5");
let allOptsq5 = document.querySelector("#optionsq5");
let option1q5 = document.querySelector("#opt1q5");
let option2q5 = document.querySelector("#opt2q5");
let option3q5 = document.querySelector("#opt3q5");
let option4q5 = document.querySelector("#opt4q5");

let countDisplay = document.querySelector("#questCount");
let count = 1;

let correctQuest = document.querySelector(".correct-count");
let correctCount = 0;
let correctOpts = [option1q1, option3q2, option4q3, option2q4, option3q5];


let nextBtn = document.querySelector("#next-btn");
//question 1
function disableOptsQ1() {
  [option1q1, option2q1, option3q1, option4q1].forEach(opt => {
    opt.style.pointerEvents = "none";  // disables clicking
  });
}

function selectOptq1() {
option1q1.addEventListener("click", () => {
  console.log("You selected the right option");
    option1q1.style.border = "1px solid green"; 
    correctCount++;
    console.log("correctCount",correctCount); 
    // correctQuest.innerText = correctCount;
  disableOptsQ1();


})

option2q1.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option1q1.style.border = "1px solid green";
    option2q1.style.border = "1px solid red";
    disableOptsQ1();
})

option3q1.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option1q1.style.border = "1px solid green";
    option3q1.style.border = "1px solid red";
    disableOptsQ1();
})

option4q1.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option1q1.style.border = "1px solid green";
    option4q1.style.border = "1px solid red";
    disableOptsQ1();
})
}


//question 2
function disableOptsQ2() {
  [option1q2, option2q2, option3q2, option4q2].forEach(opt => {
    opt.style.pointerEvents = "none";  // disables clicking
  });
}
function selectOptq2() {
option1q2.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option1q2.style.border = "1px solid red"; 
    option3q2.style.border = "1px solid green";
    disableOptsQ2();
})

option2q2.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option2q2.style.border = "1px solid red";
    option3q2.style.border = "1px solid green";
    disableOptsQ2();
})

option3q2.addEventListener("click", () => {
  console.log("You selected the right option");
    option3q2.style.border = "1px solid green";
    correctCount++;
    console.log("correctCount",correctCount);
// correctQuest.innerText = correctCount;
disableOptsQ2();

})

option4q2.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option4q2.style.border = "1px solid red";
    option3q2.style.border = "1px solid green";
    disableOptsQ2();
})
}


//question 3
function disableOptsQ3() {
  [option1q3, option2q3, option3q3, option4q3].forEach(opt => {
    opt.style.pointerEvents = "none";  // disables clicking
  });
}
function selectOptq3() {
let correctAnsq3 = option4q3.innerText;
console.log(correctAnsq3);

option1q3.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option1q3.style.border = "1px solid red"; 
    option4q3.style.border = "1px solid green";
    disableOptsQ3();
})

option2q3.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option2q3.style.border = "1px solid red";
    option4q3.style.border = "1px solid green";
    disableOptsQ3();
})

option3q3.addEventListener("click", () => {
    console.log("You selected the wrog option");
    option3q3.style.border = "1px solid red";
    option4q3.style.border = "1px solid green";
    disableOptsQ3();
})

option4q3.addEventListener("click", () => {
  console.log("You selected the right option");
    option4q3.style.border = "1px solid green";
    correctCount++;
    console.log("correctCount",correctCount);
    // correctQuest.innerText = correctCount;
    disableOptsQ3();
})
}


//question 4
function disableOptsQ4() {
  [option1q4, option2q4, option3q4, option4q4].forEach(opt => {
    opt.style.pointerEvents = "none";  // disables clicking
  });
}
function selectOptq4() {
option1q4.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option1q4.style.border = "1px solid red"; 
    option2q4.style.border = "1px solid green";
    disableOptsQ4();
})

option2q4.addEventListener("click", () => {
  console.log("You selected the right option");
    option2q4.style.border = "1px solid green";
  correctCount++;
  // correctQuest.innerText = correctCount;
   console.log("correctCount",correctCount); 
    disableOptsQ4();
})

option3q4.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option3q4.style.border = "1px solid red";
    option2q4.style.border = "1px solid green";
    disableOptsQ4();
})

option4q4.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option4q4.style.border = "1px solid red";
    option2q4.style.border = "1px solid green";
    disableOptsQ4();
})
}


//question 5
function disableOptsQ5() {
  [option1q5, option2q5, option3q5, option4q5].forEach(opt => {
    opt.style.pointerEvents = "none";  // disables clicking
  });
}
function selectOptq5() {
option1q5.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option1q5.style.border = "1px solid red"; 
    option3q5.style.border = "1px solid green";
    disableOptsQ5();
})

option2q5.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option2q5.style.border = "1px solid red";
    option3q5.style.border = "1px solid green";
    disableOptsQ5();
})

option3q5.addEventListener("click", () => {
  console.log("You selected the right option");
    option3q5.style.border = "1px solid green";
  correctCount++;
  console.log("correctCount",correctCount);
  // correctQuest.innerText = correctCount;
    
    disableOptsQ5();
})

option4q5.addEventListener("click", () => {
    console.log("You selected the wrong option");
    option4q5.style.border = "1px solid red";
    option3q5.style.border = "1px solid green";
    disableOptsQ5();
})
}

let currentQuestion = 1;

const questions = [quest1Div, quest2Div, quest3Div, quest4Div, quest5Div];

function showQuestion(num) {
  questions.forEach((q, i) => {
    q.style.display = (i === num - 1) ? "block" : "none";
  });
}

nextBtn.addEventListener("click", () => {
  if (currentQuestion < 5) {
    console.log(currentQuestion);
    currentQuestion++;
    count++;
    // countDisplay.innerText = count+"/5";
    countDisplay.innerText = "completed";
    showQuestion(currentQuestion);
    console.log("hifzaaHere!");
  }
  else if(currentQuestion === 5){
  console.log(window.location.href = `result.html?score=${correctCount}`);
  console.log("%DOEhifzaaHere!");
}
});

// Call your select functions once
selectOptq1();
selectOptq2();
selectOptq3();
selectOptq4();
selectOptq5();