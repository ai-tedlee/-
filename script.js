const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    tabs.forEach((item) => item.classList.remove('active'));
    panels.forEach((panel) => panel.classList.remove('active'));

    tab.classList.add('active');
    document.getElementById(target)?.classList.add('active');
  });
});

const quizData = [
  {
    question: '下列哪一個最符合低碳飲食與低碳排的共同原則？',
    options: ['多吃高糖飲料與進口加工零食', '選擇當季在地蔬菜與原型食物', '完全不吃任何蔬菜，只吃肉'],
    answer: 1,
    explanation: '當季、在地、原型食物可以減少運輸與加工負擔，也更符合健康低碳飲食原則。'
  },
  {
    question: '低碳飲食的正確觀念是什麼？',
    options: ['完全禁止所有碳水化合物', '控制精製碳水比例，保留適量天然碳水', '只要少吃就一定是低碳飲食'],
    answer: 1,
    explanation: '低碳飲食不是完全斷醣，而是減少精製澱粉與糖，保留適量天然來源。'
  },
  {
    question: '哪一份早餐比較符合低碳原則？',
    options: ['白吐司加含糖奶茶', '水煮蛋、沙拉與黑咖啡', '甜麵包搭配果汁'],
    answer: 1,
    explanation: '水煮蛋、沙拉與無糖飲品可降低血糖波動，並提高蛋白質與纖維比例。'
  },
  {
    question: '午餐設計時，最建議的餐盤配置是？',
    options: ['白飯佔一半、蔬菜很少', '蛋白質、蔬菜為主，碳水適量控制', '只吃醬料重的炸物'],
    answer: 1,
    explanation: '理想低碳午餐以蛋白質與蔬菜為主，並避免讓精製主食成為餐盤主體。'
  },
  {
    question: '晚餐想兼顧低碳與睡眠品質，哪個做法較佳？',
    options: ['大量吃麵和甜點', '清蒸魚搭配青菜，避免過飽', '睡前再吃一份炸雞排'],
    answer: 1,
    explanation: '晚餐宜清爽、適量，能減少消化負擔，也更有助於夜間休息與修復。'
  }
];

const questionText = document.getElementById('question-text');
const answerOptions = document.getElementById('answer-options');
const feedback = document.getElementById('feedback');
const nextQuestionButton = document.getElementById('next-question');
const restartButton = document.getElementById('restart-game');
const currentQuestionElement = document.getElementById('current-question');
const totalQuestionsElement = document.getElementById('total-questions');
const scoreElement = document.getElementById('score');
const progressFill = document.getElementById('progress-fill');

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

if (totalQuestionsElement) {
  totalQuestionsElement.textContent = String(quizData.length);
}

function renderQuestion() {
  const current = quizData[currentQuestionIndex];
  if (!current) return;

  answered = false;
  questionText.textContent = current.question;
  answerOptions.innerHTML = '';
  feedback.textContent = '請選擇一個你認為正確的答案。';
  feedback.className = 'feedback';
  nextQuestionButton.disabled = true;

  current.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-button';
    button.textContent = option;
    button.addEventListener('click', () => handleAnswer(index));
    answerOptions.appendChild(button);
  });

  currentQuestionElement.textContent = String(currentQuestionIndex + 1);
  progressFill.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;
}

function handleAnswer(selectedIndex) {
  if (answered) return;

  answered = true;
  const current = quizData[currentQuestionIndex];
  const buttons = answerOptions.querySelectorAll('.answer-button');

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === current.answer) button.classList.add('correct');
    if (index === selectedIndex && index !== current.answer) button.classList.add('wrong');
  });

  if (selectedIndex === current.answer) {
    score += 1;
    feedback.textContent = `答對了！${current.explanation}`;
    feedback.className = 'feedback success';
  } else {
    feedback.textContent = `這題答錯了。${current.explanation}`;
    feedback.className = 'feedback error';
  }

  scoreElement.textContent = String(score);
  nextQuestionButton.disabled = false;

  if (currentQuestionIndex === quizData.length - 1) {
    nextQuestionButton.textContent = '查看結果';
  } else {
    nextQuestionButton.textContent = '下一題';
  }
}

function showFinalResult() {
  questionText.textContent = '挑戰完成！';
  answerOptions.innerHTML = '';
  feedback.className = 'feedback success';

  if (score === quizData.length) {
    feedback.textContent = `太棒了，你拿到 ${score}/${quizData.length} 分，已完整掌握低碳飲食關鍵概念！`;
  } else if (score >= 3) {
    feedback.textContent = `你拿到 ${score}/${quizData.length} 分，已經具備不錯的低碳飲食觀念，再回頭複習就更完整了。`;
  } else {
    feedback.textContent = `你拿到 ${score}/${quizData.length} 分，建議再看看上方的低碳原則與食譜範例，會更容易掌握。`;
  }

  nextQuestionButton.disabled = true;
  nextQuestionButton.textContent = '已完成';
  currentQuestionElement.textContent = String(quizData.length);
  progressFill.style.width = '100%';
}

function handleNextQuestion() {
  if (currentQuestionIndex === quizData.length - 1) {
    showFinalResult();
    return;
  }

  currentQuestionIndex += 1;
  renderQuestion();
}

function restartGame() {
  currentQuestionIndex = 0;
  score = 0;
  answered = false;
  scoreElement.textContent = '0';
  nextQuestionButton.textContent = '下一題';
  renderQuestion();
}

nextQuestionButton?.addEventListener('click', handleNextQuestion);
restartButton?.addEventListener('click', restartGame);

renderQuestion();