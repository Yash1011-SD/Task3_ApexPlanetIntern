// ========================================
// INTERACTIVE QUIZ - JavaScript
// ========================================

// Quiz Questions Data
const quizQuestions = [
    {
        id: 1,
        question: "Which of the following is used to declare a variable in JavaScript?",
        options: ["var", "let", "const", "All of the above"],
        correct: 3 // index 3 (All of the above)
    },
    {
        id: 2,
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 2 // index 2 (Cascading Style Sheets)
    },
    {
        id: 3,
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: ["<js>", "<script>", "<javascript>", "<link>"],
        correct: 1 // index 1 (<script>)
    },
    {
        id: 4,
        question: "What does API stand for?",
        options: [
            "Application Programming Interface",
            "Application Program Interface",
            "Applied Programming Interface",
            "Application Programming Integration"
        ],
        correct: 0 // index 0 (Application Programming Interface)
    },
    {
        id: 5,
        question: "Which CSS property is used to make a layout responsive using grid?",
        options: ["flex", "grid", "display: grid", "Both B and C"],
        correct: 3 // index 3 (Both B and C)
    }
];

let userAnswers = new Array(quizQuestions.length).fill(null);
let quizSubmitted = false;

// Render Quiz
function renderQuiz() {
    const quizContainer = document.getElementById('quizContainer');
    const quizResult = document.getElementById('quizResult');
    
    if (quizSubmitted) return;
    
    quizContainer.style.display = 'block';
    quizResult.style.display = 'none';
    
    let quizHTML = '';
    
    quizQuestions.forEach((q, index) => {
        quizHTML += `
            <div class="question-card" data-qid="${q.id}">
                <div class="question-text">
                    <strong>Q${index + 1}.</strong> ${q.question}
                </div>
                <div class="options-list">
                    ${q.options.map((opt, optIndex) => `
                        <label class="option-label">
                            <input type="radio" name="q${q.id}" value="${optIndex}" 
                                ${userAnswers[index] === optIndex ? 'checked' : ''}>
                            <span class="option-text">${String.fromCharCode(65 + optIndex)}. ${opt}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    quizHTML += `
        <button id="submitQuiz" class="submit-quiz-btn">
            <i class="fas fa-check-circle"></i> Submit Quiz
        </button>
    `;
    
    quizContainer.innerHTML = quizHTML;
    
    // Add event listeners to radio buttons
    quizQuestions.forEach((q, index) => {
        const radios = document.querySelectorAll(`input[name="q${q.id}"]`);
        radios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                userAnswers[index] = parseInt(e.target.value);
            });
        });
    });
    
    // Submit button event
    document.getElementById('submitQuiz')?.addEventListener('click', submitQuiz);
}

// Calculate and Show Score
function submitQuiz() {
    // Check if all questions are answered
    const allAnswered = userAnswers.every(answer => answer !== null);
    
    if (!allAnswered) {
        alert('⚠️ Please answer all 5 questions before submitting!');
        return;
    }
    
    // Calculate score
    let score = 0;
    quizQuestions.forEach((q, index) => {
        if (userAnswers[index] === q.correct) {
            score += 10;
        }
    });
    
    // Show result
    const quizContainer = document.getElementById('quizContainer');
    const quizResult = document.getElementById('quizResult');
    const scoreText = document.getElementById('scoreText');
    const feedbackText = document.getElementById('feedbackText');
    
    quizContainer.style.display = 'none';
    quizResult.style.display = 'block';
    scoreText.innerHTML = `<i class="fas fa-star"></i> Your Score: ${score}/50 <i class="fas fa-star"></i>`;
    
    // Feedback based on score
    if (score === 50) {
        feedbackText.innerHTML = '🎉 Perfect! You\'re a JavaScript master! 🎉';
        feedbackText.style.color = '#4ade80';
    } else if (score >= 40) {
        feedbackText.innerHTML = '🌟 Great job! Almost perfect! 🌟';
        feedbackText.style.color = '#a5b4fc';
    } else if (score >= 30) {
        feedbackText.innerHTML = '👍 Good effort! Keep learning! 👍';
        feedbackText.style.color = '#fbbf24';
    } else {
        feedbackText.innerHTML = '📚 Keep practicing! Review the basics and try again. 📚';
        feedbackText.style.color = '#f87171';
    }
    
    quizSubmitted = true;
}

// Restart Quiz
function restartQuiz() {
    userAnswers = new Array(quizQuestions.length).fill(null);
    quizSubmitted = false;
    renderQuiz();
}

// Add restart button listener
document.addEventListener('click', (e) => {
    if (e.target.id === 'restartQuizBtn' || e.target.closest('#restartQuizBtn')) {
        restartQuiz();
    }
});

// ========================================
// API DATA FETCHING - JOKE API
// ========================================

const jokeText = document.getElementById('jokeText');
const fetchJokeBtn = document.getElementById('fetchJokeBtn');
const apiLoading = document.getElementById('apiLoading');
const apiError = document.getElementById('apiError');

// Fetch joke from API
async function fetchJoke() {
    // Show loading
    apiLoading.style.display = 'block';
    apiError.style.display = 'none';
    jokeText.style.opacity = '0.5';
    
    try {
        // Using free Joke API (No API key required)
        const response = await fetch('https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Process joke based on type
        let joke = '';
        if (data.type === 'twopart') {
            joke = `${data.setup}<br><br><strong>🤣 ${data.delivery}</strong>`;
        } else if (data.type === 'single') {
            joke = data.joke;
        } else {
            joke = 'Why did the developer go broke? Because he used up all his cache! 😂';
        }
        
        // Display joke with animation
        jokeText.innerHTML = `<i class="fas fa-quote-left"></i> ${joke} <i class="fas fa-quote-right"></i>`;
        jokeText.style.opacity = '1';
        
    } catch (error) {
        console.error('Error fetching joke:', error);
        // Fallback joke if API fails
        jokeText.innerHTML = `😂 Why do programmers prefer dark mode? Because light attracts bugs! 😂`;
        apiError.style.display = 'block';
        setTimeout(() => {
            apiError.style.display = 'none';
        }, 3000);
    } finally {
        apiLoading.style.display = 'none';
        jokeText.style.opacity = '1';
    }
}

// Fetch joke on button click
fetchJokeBtn.addEventListener('click', fetchJoke);

// Fetch a joke automatically when page loads
document.addEventListener('DOMContentLoaded', () => {
    fetchJoke();
    renderQuiz();
});

// ========================================
// MOBILE MENU TOGGLE
// ========================================
const mobileMenuBtn = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'rgba(10, 15, 30, 0.98)';
            navLinks.style.padding = '1.5rem';
            navLinks.style.gap = '1rem';
            navLinks.style.backdropFilter = 'blur(12px)';
            navLinks.style.zIndex = '999';
        }
    });
}

// Reset mobile menu on window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        if (navLinks) {
            navLinks.style.display = '';
            navLinks.style.position = '';
            navLinks.style.flexDirection = '';
            navLinks.style.background = '';
        }
        if (mobileMenuBtn) {
            mobileMenuBtn.classList.remove('active');
        }
    }
});

// ========================================
// SMOOTH SCROLLING FOR NAVIGATION
// ========================================
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href !== '#') {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// ACTIVE NAVIGATION HIGHLIGHT ON SCROLL
// ========================================
window.addEventListener('scroll', () => {
    const sections = ['home', 'quiz-section', 'api-section'];
    let current = '';
    
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            const sectionTop = section.offsetTop - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                current = sectionId;
            }
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${current}`) {
            link.classList.add('active');
        } else if (current === 'home' && href === '#home') {
            link.classList.add('active');
        }
    });
});

console.log('✅ Task 3 loaded successfully! Quiz + API + Responsive Design ready.');