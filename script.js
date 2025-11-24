// we can use api to fetch questions 
const allQuestions = [
    { category: 'tech', difficulty: 'easy', question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Multi Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"], answer: "Hyper Text Markup Language" },
    { category: 'tech', difficulty: 'easy', question: "Which language is primarily used for styling web pages?", options: ["JQuery", "CSS", "PHP", "SQL"], answer: "CSS" },
    { category: 'tech', difficulty: 'easy', question: "What Git command initializes a new repository?", options: ["git start", "git begin", "git init", "git new"], answer: "git init" },
    { category: 'tech', difficulty: 'easy', question: "In JavaScript, which keyword is used to declare a variable?", options: ["def", "string", "var", "int"], answer: "var" },
    { category: 'tech', difficulty: 'easy', question: "Which protocol is used for secure communication over a network?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], answer: "HTTPS" },

    { category: 'tech', difficulty: 'medium', question: "Which HTTP status code means 'Not Found'?", options: ["200", "404", "500", "301"], answer: "404" },
    { category: 'tech', difficulty: 'medium', question: "In Python, which built-in data structure is mutable?", options: ["Tuple", "String", "Set", "List"], answer: "List" },
    { category: 'tech', difficulty: 'medium', question: "What SQL clause is used to filter records?", options: ["SELECT", "FROM", "WHERE", "ORDER BY"], answer: "WHERE" },
    { category: 'tech', difficulty: 'medium', question: "What is the primary function of Encapsulation in OOP?", options: ["Code reuse", "Data hiding", "Polymorphism", "Function overloading"], answer: "Data hiding" },
    { category: 'tech', difficulty: 'medium', question: "What is the 7th layer of the OSI model?", options: ["Transport", "Network", "Application", "Presentation"], answer: "Application" },

    { category: 'tech', difficulty: 'hard', question: "What is the time complexity of Quick Sort in the worst case using Big O notation?", options: ["O(n log n)", "O(n)", "O(n^2)", "O(log n)"], answer: "O(n^2)" },
    { category: 'tech', difficulty: 'hard', question: "The primary difference between a Process and a Thread is:", options: ["Memory space", "CPU usage", "Concurrency model", "Storage method"], answer: "Memory space" },
    { category: 'tech', difficulty: 'hard', question: "Which ACID property ensures data remains valid after a transaction completes?", options: ["Atomicity", "Consistency", "Isolation", "Durability"], answer: "Consistency" },
    { category: 'tech', difficulty: 'hard', question: "What are the four fundamental REST methods?", options: ["GET, ADD, UPDATE, DELETE", "SELECT, INSERT, ALTER, DROP", "GET, POST, PUT, DELETE", "SEND, RECEIVE, PULL, PUSH"], answer: "GET, POST, PUT, DELETE" },
    { category: 'tech', difficulty: 'hard', question: "What technology virtualizes the operating system level rather than the hardware?", options: ["Virtual Machine (VM)", "Hypervisor", "Docker Containers", "Emulation"], answer: "Docker Containers" },

    { category: 'math', difficulty: 'easy', question: "What is the value of 2 + 3 * 4?", options: ["20", "14", "10", "24"], answer: "14" },
    { category: 'math', difficulty: 'easy', question: "What is the square root of 49?", options: ["6", "7", "8", "9"], answer: "7" },
    { category: 'math', difficulty: 'easy', question: "How many degrees are in a right angle?", options: ["45", "90", "180", "360"], answer: "90" },

    { category: 'math', difficulty: 'medium', question: "What is the area formula for a circle?", options: ["2πr", "πr²", "2πr²", "l*w"], answer: "πr²" },
    { category: 'math', difficulty: 'medium', question: "If x = 10 and y = 4, what is (x * y) - x?", options: ["30", "40", "14", "26"], answer: "30" },
    { category: 'math', difficulty: 'medium', question: "What is 15% of 200?", options: ["20", "30", "45", "50"], answer: "30" },

    { category: 'math', difficulty: 'hard', question: "Which number is both even and prime?", options: ["0", "1", "2", "4"], answer: "2" },
    { category: 'math', difficulty: 'hard', question: "What is the derivative of x^2?", options: ["2x", "x", "2", "x^3/3"], answer: "2x" },
    { category: 'math', difficulty: 'hard', question: "What is the symbol for integration in calculus?", options: ["Σ", "∫", "Δ", "≈"], answer: "∫" },

    { category: 'science', difficulty: 'easy', question: "What is the chemical formula for water?", options: ["CO2", "O2", "H2O", "H2SO4"], answer: "H2O" },
    { category: 'science', difficulty: 'easy', question: "Which planet is known as the 'Red Planet'?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: "Mars" },
    { category: 'science', difficulty: 'easy', question: "What is the product of photosynthesis?", options: ["Carbon Dioxide", "Water", "Glucose and Oxygen", "Nitrogen"], answer: "Glucose and Oxygen" },

    { category: 'science', difficulty: 'medium', question: "What is the chemical symbol for Gold?", options: ["Go", "Gd", "Ag", "Au"], answer: "Au" },
    { category: 'science', difficulty: 'medium', question: "What is the universal blood donor type?", options: ["A+", "B-", "AB+", "O-"], answer: "O-" },
    { category: 'science', difficulty: 'medium', question: "Which part of the cell is responsible for producing energy (ATP)?", options: ["Nucleus", "Ribosome", "Mitochondria", "Cell Wall"], answer: "Mitochondria" },

    { category: 'science', difficulty: 'hard', question: "Which layer of the Earth is liquid?", options: ["Inner Core", "Mantle", "Outer Core", "Crust"], answer: "Outer Core" },
    { category: 'science', difficulty: 'hard', question: "What is the structure of DNA often called?", options: ["Single Helix", "Triple Helix", "Double Helix", "Quaternary Structure"], answer: "Double Helix" },
    { category: 'science', difficulty: 'hard', question: "What fundamental particle is responsible for giving other particles mass?", options: ["Electron", "Neutrino", "Higgs Boson", "Photon"], answer: "Higgs Boson" },
];

let filteredQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = []; 
let timerInterval;
const TIME_PER_QUESTION = 15; 
let timeSpentOnCurrentQuestion = 0;

const configScreen = document.getElementById('config-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-quiz-btn');
const nextButton = document.getElementById('next-btn');
const submitButton = document.getElementById('submit-btn');
const timerDisplay = document.getElementById('timer');
const optionsContainer = document.getElementById('options-container');
const questionIndexElement = document.getElementById('question-index');

startButton.addEventListener('click', startQuiz);
nextButton.addEventListener('click', handleNextOrSubmit); 
submitButton.addEventListener('click', handleNextOrSubmit); 


function startQuiz() {
    const category = document.getElementById('category').value;
    const difficulty = document.getElementById('difficulty').value;

    filteredQuestions = allQuestions.filter(q => 
        q.category === category && q.difficulty === difficulty
    );
    
    if (filteredQuestions.length < 3) {
        if (filteredQuestions.length === 0) {
            alert("Not enough unique questions found for the selected configuration. Please try another combination.");
            return;
        }
    }
    
    filteredQuestions = shuffleArray(filteredQuestions);
    
    currentQuestionIndex = 0;
    userAnswers = []; 
    clearInterval(timerInterval); 
    
    configScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    
    displayQuestion(); 
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function displayQuestion() {
    if (currentQuestionIndex >= filteredQuestions.length) {
        calculateAndDisplayResults();
        return;
    }

    const currentQuestion = filteredQuestions[currentQuestionIndex];
    document.getElementById('question-text').textContent = currentQuestion.question;
    questionIndexElement.textContent = `Question ${currentQuestionIndex + 1}/${filteredQuestions.length}`;
    
    optionsContainer.innerHTML = ''; 
    nextButton.disabled = true;
    currentQuestion.options.forEach((option, index) => {
        const optionHTML = `
            <label class="option-label">
                <input type="radio" name="answer" value="${option}" data-option-id="${index + 1}">
                ${option}
            </label>
        `;
        optionsContainer.innerHTML += optionHTML;
    });
    optionsContainer.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', () => {
            nextButton.disabled = false;
        });
    });
    if (currentQuestionIndex === filteredQuestions.length - 1) {
        nextButton.classList.add('hidden');
        submitButton.classList.remove('hidden');
    } else {
        nextButton.classList.remove('hidden');
        submitButton.classList.add('hidden');
    }

    startTimer();
}
function startTimer() {
    clearInterval(timerInterval);
    timeSpentOnCurrentQuestion = 0;
    let timeLeft = TIME_PER_QUESTION;
    timerDisplay.textContent = `Time Left: ${timeLeft}s`;

    timerInterval = setInterval(() => {
        timeLeft--;
        timeSpentOnCurrentQuestion++;
        timerDisplay.textContent = `Time Left: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            recordAnswer(null); 
            handleNextOrSubmit();
        }
    }, 1000);
}

function recordAnswer(selectedAnswer) {
    const currentQuestion = filteredQuestions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.answer;
    userAnswers.push({
        isCorrect: isCorrect,
        timeSpent: timeSpentOnCurrentQuestion 
    });
}

function handleNextOrSubmit() {
    const selectedRadio = optionsContainer.querySelector('input[name="answer"]:checked');
    recordAnswer(selectedRadio ? selectedRadio.value : null);
    clearInterval(timerInterval);
    currentQuestionIndex++;
    if (currentQuestionIndex < filteredQuestions.length) {
        displayQuestion();
    } else {
        calculateAndDisplayResults();
    }
}
function calculateAndDisplayResults() {
    clearInterval(timerInterval); 
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    const correctCount = userAnswers.filter(a => a.isCorrect).length;
    const incorrectCount = userAnswers.length - correctCount;
    const totalScore = correctCount * 5; 
    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('incorrect-count').textContent = incorrectCount;
    document.getElementById('total-score').textContent = totalScore;
    
    // Render Charts
    renderTimeSpentChart(userAnswers);
    renderPerformanceChart(correctCount, incorrectCount);
}

let timeChartInstance = null;
function renderTimeSpentChart(results) {
    if (timeChartInstance) timeChartInstance.destroy();    
    const qLabels = results.map((_, i) => `Q${i + 1}`);
    const timeData = results.map(a => a.timeSpent);

    const ctx = document.getElementById('timeChartCanvas').getContext('2d');
    timeChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: qLabels,
            datasets: [{
                label: 'Time Spent (seconds)',
                data: timeData,
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Time (s)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

let performanceChartInstance = null;
function renderPerformanceChart(correct, incorrect) {
    if (performanceChartInstance) performanceChartInstance.destroy();

    const ctx = document.getElementById('performanceChartCanvas').getContext('2d');
    performanceChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Correct', 'Incorrect'],
            datasets: [{
                label: 'Performance',
                data: [correct, incorrect],
                backgroundColor: [
                    'rgba(75, 192, 192, 0.8)', // Green for Correct
                    'rgba(255, 99, 132, 0.8)' // Red for Incorrect
                ],
                borderColor: [
                    'rgba(75, 192, 192, 1)',
                    'rgba(255, 99, 132, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                },
                title: {
                    display: true,
                    text: 'Percentage of Right and Wrong Answers'
                }
            }
        }
    });
}
// Initial states
configScreen.classList.remove('hidden');
quizScreen.classList.add('hidden');
resultScreen.classList.add('hidden');