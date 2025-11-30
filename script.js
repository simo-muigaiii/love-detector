// Love language statements
const statements = [
    // Words of Affirmation (WA)
    { text: "I feel most loved when someone tells me how much they appreciate me", code: "WA" },
    { text: "Hearing 'I love you' means more to me than gifts or actions", code: "WA" },
    { text: "I value verbal compliments and encouragement", code: "WA" },
    { text: "Kind words make me feel secure in a relationship", code: "WA" },
    { text: "I appreciate when my partner expresses their feelings for me verbally", code: "WA" },
    { text: "Written love notes or texts mean a lot to me", code: "WA" },
    { text: "I enjoy when my partner verbally acknowledges my efforts", code: "WA" },
    { text: "Hearing why someone loves me is very meaningful", code: "WA" },
    { text: "I like when my partner tells me I look nice", code: "WA" },
    { text: "Verbal support during tough times is important to me", code: "WA" },
    { text: "I appreciate when my partner says positive things about me to others", code: "WA" },
    { text: "Hearing 'I'm proud of you' makes me feel loved", code: "WA" },

    // Acts of Service (AS)
    { text: "I feel loved when my partner helps me with tasks or chores", code: "AS" },
    { text: "Actions speak louder than words for me", code: "AS" },
    { text: "I appreciate when someone goes out of their way to make my life easier", code: "AS" },
    { text: "When my partner does something practical for me, I feel cared for", code: "AS" },
    { text: "I value when my partner remembers and takes care of small details", code: "AS" },
    { text: "Making me coffee in the morning shows me love", code: "AS" },
    { text: "I feel loved when my partner anticipates my needs", code: "AS" },
    { text: "Taking care of something I dislike doing is a meaningful gesture", code: "AS" },
    { text: "I appreciate when my partner helps without being asked", code: "AS" },
    { text: "Preparing a meal for me is a loving act", code: "AS" },
    { text: "Running errands for me makes me feel special", code: "AS" },
    { text: "I feel loved when my partner takes initiative to solve problems", code: "AS" },

    // Receiving Gifts (RG)
    { text: "I feel most loved when I receive thoughtful gifts", code: "RG" },
    { text: "A small meaningful gift means more to me than words or time", code: "RG" },
    { text: "I appreciate when my partner brings me souvenirs from trips", code: "RG" },
    { text: "The thought behind a gift is what matters most to me", code: "RG" },
    { text: "I feel valued when my partner remembers special occasions with gifts", code: "RG" },
    { text: "Surprise presents make me feel loved", code: "RG" },
    { text: "I cherish gifts that show my partner really knows me", code: "RG" },
    { text: "Flowers or other tokens of affection mean a lot to me", code: "RG" },
    { text: "I appreciate when my partner puts effort into gift wrapping", code: "RG" },
    { text: "Handmade gifts are especially meaningful to me", code: "RG" },
    { text: "I feel loved when my partner gives me something 'just because'", code: "RG" },
    { text: "Tangible symbols of love are important to me", code: "RG" },

    // Quality Time (QT)
    { text: "I feel most loved when my partner gives me their undivided attention", code: "QT" },
    { text: "Meaningful conversations make me feel connected", code: "QT" },
    { text: "I value when my partner makes time for me despite being busy", code: "QT" },
    { text: "Doing activities together is how I feel closest to someone", code: "QT" },
    { text: "I appreciate when my partner plans special time for just us", code: "QT" },
    { text: "Eye contact and active listening make me feel valued", code: "QT" },
    { text: "I feel loved when my partner wants to share experiences with me", code: "QT" },
    { text: "Uninterrupted time together is important to me", code: "QT" },
    { text: "I enjoy when we can just be together without distractions", code: "QT" },
    { text: "Deep conversations strengthen our bond", code: "QT" },
    { text: "I feel closest when we're doing something meaningful together", code: "QT" },
    { text: "Shared hobbies and interests help me feel connected", code: "QT" },

    // Physical Touch (PT)
    { text: "I feel most loved through physical affection", code: "PT" },
    { text: "Hugs, kisses, and cuddling make me feel secure", code: "PT" },
    { text: "Physical closeness is important to me in a relationship", code: "PT" },
    { text: "I appreciate when my partner initiates holding hands", code: "PT" },
    { text: "A gentle touch on the arm means more to me than words", code: "PT" },
    { text: "I feel connected through non-sexual physical contact", code: "PT" },
    { text: "Massages or back rubs make me feel cared for", code: "PT" },
    { text: "I like when my partner sits close to me", code: "PT" },
    { text: "Physical presence is more meaningful to me than gifts", code: "PT" },
    { text: "I feel loved when my partner is physically affectionate in public", code: "PT" },
    { text: "A spontaneous hug can brighten my whole day", code: "PT" },
    { text: "Physical intimacy helps me feel emotionally connected", code: "PT" }
];

// Shuffle and pair statements
function createQuestionPairs() {
    // Shuffle each love language's statements
    const shuffledWA = shuffleArray(statements.filter(s => s.code === "WA"));
    const shuffledAS = shuffleArray(statements.filter(s => s.code === "AS"));
    const shuffledRG = shuffleArray(statements.filter(s => s.code === "RG"));
    const shuffledQT = shuffleArray(statements.filter(s => s.code === "QT"));
    const shuffledPT = shuffleArray(statements.filter(s => s.code === "PT"));

    const pairs = [];
    
    // Create pairs ensuring different love languages
    for (let i = 0; i < 12; i++) {
        pairs.push({ 
            optionA: shuffledWA[i], 
            optionB: shuffledAS[i] 
        });
        pairs.push({ 
            optionA: shuffledRG[i], 
            optionB: shuffledQT[i] 
        });
        pairs.push({ 
            optionA: shuffledPT[i], 
            optionB: shuffledWA[i % 6 + 6] 
        });
    }
    
    // Take first 30 pairs (since we have 60 statements total)
    return shuffleArray(pairs).slice(0, 30);
}

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Quiz state
let currentQuestion = 0;
let answers = [];
const questionPairs = createQuestionPairs();
const scores = { WA: 0, AS: 0, RG: 0, QT: 0, PT: 0 };

// DOM elements
const startQuizBtn = document.getElementById('startQuiz');
const quizContainer = document.getElementById('quizContainer');
const resultsContainer = document.getElementById('resultsContainer');
const questionContainer = document.getElementById('questionContainer');
const progressText = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const retakeQuizBtn = document.getElementById('retakeQuiz');

// Event listeners
startQuizBtn.addEventListener('click', startQuiz);
prevBtn.addEventListener('click', showPreviousQuestion);
nextBtn.addEventListener('click', showNextQuestion);
retakeQuizBtn.addEventListener('click', retakeQuiz);

// Start the quiz
function startQuiz() {
    startQuizBtn.parentElement.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    showQuestion();
}

// Show current question
function showQuestion() {
    const pair = questionPairs[currentQuestion];
    
    // Update progress
    progressText.textContent = `Question ${currentQuestion + 1} of 30`;
    progressBar.style.width = `${((currentQuestion + 1) / 30) * 100}%`;
    
    // Update navigation buttons
    prevBtn.classList.toggle('hidden', currentQuestion === 0);
    nextBtn.textContent = currentQuestion === 29 ? 'See Results' : 'Next';
    
    // Render question
    questionContainer.innerHTML = `
        <div class="space-y-4">
            <h3 class="text-xl font-semibold text-gray-800">Which statement is more true for you?</h3>
            <div class="grid md:grid-cols-2 gap-6 mt-6">
                <div class="love-language-card p-6 border-2 border-gray-200 rounded-xl transition ${answers[currentQuestion] === 'A' ? 'selected' : ''}" onclick="selectAnswer('A')">
                    <div class="flex items-start">
                        <div class="flex-shrink-0 h-6 w-6 rounded-full border-2 border-gray-300 flex items-center justify-center mr-4 mt-1 ${answers[currentQuestion] === 'A' ? 'bg-pink-500 border-pink-500 text-white' : ''}">
                            ${answers[currentQuestion] === 'A' ? '✓' : 'A'}
                        </div>
                        <p class="text-gray-700">${pair.optionA.text}</p>
                    </div>
                </div>
                <div class="love-language-card p-6 border-2 border-gray-200 rounded-xl transition ${answers[currentQuestion] === 'B' ? 'selected' : ''}" onclick="selectAnswer('B')">
                    <div class="flex items-start">
                        <div class="flex-shrink-0 h-6 w-6 rounded-full border-2 border-gray-300 flex items-center justify-center mr-4 mt-1 ${answers[currentQuestion] === 'B' ? 'bg-pink-500 border-pink-500 text-white' : ''}">
                            ${answers[currentQuestion] === 'B' ? '✓' : 'B'}
                        </div>
                        <p class="text-gray-700">${pair.optionB.text}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Select answer
function selectAnswer(answer) {
    answers[currentQuestion] = answer;
    showQuestion(); // Re-render to update selection
}

// Show previous question
function showPreviousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

// Show next question or results
function showNextQuestion() {
    if (answers[currentQuestion] === undefined) {
        alert('Please select an answer before continuing');
        return;
    }
    
    if (currentQuestion < 29) {
        currentQuestion++;
        showQuestion();
    } else {
        calculateResults();
    }
}

// Calculate final results
function calculateResults() {
    // Reset scores
    Object.keys(scores).forEach(key => scores[key] = 0);
    
    // Calculate scores
    questionPairs.forEach((pair, index) => {
        const selectedOption = answers[index];
        const selectedCode = selectedOption === 'A' ? pair.optionA.code : pair.optionB.code;
        scores[selectedCode]++;
    });
    
    // Calculate percentages
    const totalSelected = Object.values(scores).reduce((a, b) => a + b, 0);
    const percentages = {};
    Object.keys(scores).forEach(key => {
        percentages[key] = Math.round((scores[key] / totalSelected) * 100);
    });
    
    // Adjust to ensure total is 100%
    const totalPercent = Object.values(percentages).reduce((a, b) => a + b, 0);
    if (totalPercent !== 100) {
        const primaryLang = Object.keys(percentages).reduce((a, b) => percentages[a] > percentages[b] ? a : b);
        percentages[primaryLang] += 100 - totalPercent;
    }
    
    // Show results
    showResults(percentages);
}

// Show results page
function showResults(percentages) {
    quizContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    
    // Get sorted languages
    const sortedLangs = Object.keys(percentages).sort((a, b) => percentages[b] - percentages[a]);
    
    // Render primary result
    const primaryLang = sortedLangs[0];
    document.getElementById('primaryResult').innerHTML = `
        <div class="flex items-center">
            <div class="flex-shrink-0 h-16 w-16 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold mr-4">
                ${getLangEmoji(primaryLang)}
            </div>
            <div>
                <h4 class="text-2xl font-bold text-gray-800">${getLangName(primaryLang)}</h4>
                <p class="text-gray-600">${percentages[primaryLang]}% match</p>
            </div>
        </div>
        <p class="mt-4 text-gray-700">${getLangDescription(primaryLang)}</p>
    `;
    
    // Render secondary results
    const secondaryResultsContainer = document.getElementById('secondaryResults');
    secondaryResultsContainer.innerHTML = '';
    
    for (let i = 1; i < sortedLangs.length; i++) {
        const lang = sortedLangs[i];
        secondaryResultsContainer.innerHTML += `
            <div class="result-item bg-white p-4 rounded-lg shadow-sm">
                <div class="flex justify-between items-center">
                    <div class="flex items-center">
                        <div class="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 flex items-center justify-center text-pink-600 font-bold mr-3">
                            ${getLangEmoji(lang)}
                        </div>
                        <span class="font-medium text-gray-800">${getLangName(lang)}</span>
                    </div>
                    <span class="font-bold text-gray-700">${percentages[lang]}%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div class="bg-pink-500 h-2 rounded-full" style="width: ${percentages[lang]}%"></div>
                </div>
            </div>
        `;
    }
    
    // Render chart
    renderChart(percentages);
}

// Helper functions for language info
function getLangName(code) {
    const names = {
        WA: "Words of Affirmation",
        AS: "Acts of Service",
        RG: "Receiving Gifts",
        QT: "Quality Time",
        PT: "Physical Touch"
    };
    return names[code];
}

function getLangEmoji(code) {
    const emojis = {
        WA: "💬",
        AS: "🛠️",
        RG: "🎁",
        QT: "⏳",
        PT: "🤗"
    };
    return emojis[code];
}

function getLangDescription(code) {
    const descriptions = {
        WA: "You feel most loved when your partner expresses their affection through spoken words, praise, or appreciation. Compliments, words of affirmation, and verbal support mean the world to you.",
        AS: "Actions speak louder than words for you. You feel loved when your partner does things for you like helping with chores, running errands, or other acts that make your life easier.",
        RG: "You feel most loved when you receive thoughtful gifts. It's not about materialism - the thoughtfulness and effort behind the gift is what makes you feel valued and cared for.",
        QT: "Nothing says 'I love you' like full, undivided attention. You feel most loved when your partner actively wants to spend quality time with you, free from distractions.",
        PT: "Physical touch is your primary love language. You feel loved through hugs, holding hands, cuddling, and other forms of physical intimacy and closeness."
    };
    return descriptions[code];
}

// Render chart
function renderChart(percentages) {
    const ctx = document.createElement('canvas');
    document.getElementById('chartContainer').appendChild(ctx);
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(percentages).map(getLangName),
            datasets: [{
                data: Object.values(percentages),
                backgroundColor: [
                    'rgba(236, 72, 153, 0.7)',
                    'rgba(168, 85, 247, 0.7)',
                    'rgba(244, 114, 182, 0.7)',
                    'rgba(192, 132, 252, 0.7)',
                    'rgba(249, 168, 212, 0.7)'
                ],
                borderColor: [
                    'rgba(236, 72, 153, 1)',
                    'rgba(168, 85, 247, 1)',
                    'rgba(244, 114, 182, 1)',
                    'rgba(192, 132, 252, 1)',
                    'rgba(249, 168, 212, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.raw + '%';
                        }
                    }
                }
            }
        }
    });
}

// Retake quiz
function retakeQuiz() {
    // Reset state
    currentQuestion = 0;
    answers = [];
    Object.keys(scores).forEach(key => scores[key] = 0);
    
    // Show quiz container
    resultsContainer.classList.add('hidden');
    startQuizBtn.parentElement.classList.remove('hidden');
    
    // Remove chart canvas
    document.getElementById('chartContainer').innerHTML = '';
}