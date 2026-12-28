// Select HTMl elements

const quizScreen = document.querySelector("#quiz_screen");
const resultScreen = document.querySelector("#result_screen");

const questionNumber = document.querySelector("#question_number");
const quizScore = document.querySelector("#score");
const progressBar = document.querySelector("#progress_bar");
const answerButtons = document.querySelector("#answer_buttons");

const questionElement = document.querySelector("#question");
const feedback = document.querySelector("#feedback");

const nextButton = document.querySelector("#next_button");
const restartButton = document.querySelector("#restart_button");
const finalScore = document.querySelector("#final_score");

// Quiz questions
const questions = [
  {
    question: "Which method converts JSON text into a JavaScript object?",
    answers: [
      "JSON.stringify()",
      "JSON.parse()",
      "JSON.convert()",
      "JSON.object()",
    ],
    correctAnswer: "JSON.parse()",
  },
  {
    question: "Which keyword declares a variable that cannot be reassigned?",
    answers: ["var", "let", "const", "static"],
    correctAnswer: "const",
  },
  {
    question:
      "Which array method creates a new array by transforming each element?",
    answers: ["forEach()", "filter()", "reduce()", "map()"],
    correctAnswer: "map()",
  },
  {
    question: "What does === check in JavaScript?",
    answers: [
      "Only value",
      "Only data type",
      "Value and data type",
      "Variable name",
    ],
    correctAnswer: "Value and data type",
  },
  {
    question: "Which method adds an element to the end of an array?",
    answers: ["pop()", "shift()", "push()", "unshift()"],
    correctAnswer: "push()",
  },
];

// Application State
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

// 4. Display Questions
function showQuestion(){
    //Get the current question object
    const currentQuestion=questions[currentQuestionIndex]

    // Update question number and score

    questionNumber.textContent=`Question${currentQuestionIndex+1} of ${questions.length}`
    quizScore.textContent=`Score: ${score}`


    // Calculate progress
    const progress= ((currentQuestionIndex+1)/ questions.length)*100
    progressBar.style.width= `${progress}%`

    // Display Question

    questionElement.textContent=currentQuestion.question;

    // remove previous answer buttons
    answerButtons.textContent=''

    // reset feedback
    feedback.textContent=''
    feedback.className=''
    
    //reset answer state
    answered=false;


    // Disable next button until an answer is selected
    nextButton.disabled = true;

    // Create answer buttons
    currentQuestion.answers.forEach((answer)=>{
        const button= document.createElement('button')
        button.type='button'
        button.textContent=answer
        button.className='answer-btn'
        button.addEventListener('click', ()=>{
            selectAnswer(button, answer)
        })
        answerButtons.append(button)
    })




}

// Handle answer selections
function selectAnswer(selectedButton, selectedAnswer){
    // prevent answering more than once

    if(answered) return;
    answered=true;

    // get currentQuestion

    const currentQuestion= questions[currentQuestionIndex]

    // check whether the answer is correct

    const isCorrect= selectedAnswer===currentQuestion.correctAnswer
    if(isCorrect){
        score++
        feedback.textContent='correct answer! Well done!!'
        feedback.className='correct-message'
        selectedButton.classList.add('correct')


    }else {
        feedback.textContent =
            `Incorrect! Correct answer: ${currentQuestion.correctAnswer}`;

        feedback.className = "incorrect-message";

        selectedButton.classList.add("incorrect");
    }

    // disable all answers button
    const allButtons= answerButtons.querySelectorAll('.answer-btn')
    allButtons.forEach((button)=>{
        button.disabled=true;
        // Highlight the correct answer
         if (button.textContent === currentQuestion.correctAnswer) {
            button.classList.add("correct");
        }

    })

    // update score

    quizScore.textContent=`Score:${score}`

    // Enable next button
    nextButton.disabled=false;
    
}


// Move to next questions
function nextQuestion(){
    currentQuestionIndex++

    if(currentQuestionIndex<questions.length){
        showQuestion()

    }else {
        showResults()
    }
}


// display the final results
function showResults(){
    quizScreen.hidden=true;
    resultScreen.hidden=false;
    finalScore.textContent=`You scored ${score} out of ${questions.length}`

}


// restart the quiz
function restartQuiz(){
    currentQuestionIndex=0;
    score=0;
    answered=false;
    quizScreen.hidden=false;
    resultScreen.hidden=true;
    showQuestion()


}


//Add eventListeners

nextButton.addEventListener('click', nextQuestion)
restartButton.addEventListener('click', restartQuiz)

showQuestion()
