const questions = [
  {
    q: "ما هو أقل نقطة على سطح الأرض؟",
    options: ["وادي رم", "البحر الميت", "جرش", "البتراء"],
    answer: "البحر الميت"
  },
  {
    q: "أي معلم يُعرف بالصحراء المذهلة والتشكيلات الصخرية؟",
    options: ["البتراء", "وادي رم", "جرش", "البحر الميت"],
    answer: "وادي رم"
  },
  {
    q: "أي مدينة تحتوي على آثار رومانية متكاملة؟",
    options: ["جرش", "البتراء", "وادي رم", "البحر الميت"],
    answer: "جرش"
  },
  {
    q: "البتراء معروفة بـ:",
    options: ["المناظر البحرية", "القصور الرومانية", "المدينة المحفورة في الصخور", "الصحراء"],
    answer: "المدينة المحفورة في الصخور"
  },
  {
    q: "أي مدينة ساحلية على البحر الأحمر مشهورة بالشواطئ والرياضات المائية؟",
    options: ["العقبة", "وادي رم", "جرش", "البحر الميت"],
    answer: "العقبة"
  },
];

let currentQuestion = 0;
let score = 0;

const questionContainer = document.getElementById('question-container');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const finishBtn = document.getElementById('finish-btn');
const scoreDisplay = document.getElementById('score-display');
const successSound = document.getElementById('success-sound');

function loadQuestion() {
  const q = questions[currentQuestion];
  questionContainer.textContent = q.q;
  optionsContainer.innerHTML = '';
  q.options.forEach(option => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.classList.add('btn');
    btn.addEventListener('click', () => checkAnswer(option));
    optionsContainer.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const correct = questions[currentQuestion].answer;
  if(selected === correct){
    alert("إجابة صحيحة 🎉");
    successSound.play();
    score++;
  } else {
    alert("حاول مرة أخرى ❌");
  }
}

nextBtn.addEventListener('click', () => {
  currentQuestion++;
  if(currentQuestion < questions.length){
    loadQuestion();
  } else {
    questionContainer.textContent = "لقد انتهى الاختبار!";
    optionsContainer.innerHTML = '';
    nextBtn.style.display = 'none';
    finishBtn.style.display = 'inline-block';
    scoreDisplay.textContent = `مجموع نقاطك: ${score} / ${questions.length}`;
  }
});

window.onload = loadQuestion;