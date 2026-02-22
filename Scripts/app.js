// Features: User Authentication, Routing, Stats tracking, Time-per-question logic


/* --- 1. TOAST MANAGER --- */
const Toast = {
    show(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        el.innerHTML = `<i class="fas fa-info-circle"></i> <span>${message}</span>`;
        container.appendChild(el);
        setTimeout(() => el.remove(), 4000);
    }
};

/* --- 2. AUTHENTICATION MANAGER --- */
class AuthManager {
    constructor() {
        this.usersKey = 'em_v2_users';
        this.sessionKey = 'em_v2_session';
        this.currentUser = JSON.parse(localStorage.getItem(this.sessionKey)) || null;
    }

    signup(username, gmail, password) {
        let users = JSON.parse(localStorage.getItem(this.usersKey)) || [];
        
        if (users.find(u => u.username === username)) {
            Toast.show("Username already exists", "error");
            return false;
        }

        const newUser = {
            username, gmail, password,
            profilePic: null, // Base64 string
            stats: {
                correct: 0, wrong: 0,
                bestTimeSec: 999999, // Lower is better
                longestQuestionTime: 0, // Max time spent on single Q
                subjectCounts: {}
            }
        };

        users.push(newUser);
        localStorage.setItem(this.usersKey, JSON.stringify(users));
        Toast.show("Account created! Please Login.");
        router('login');
        return true;
    }

    login(username, password) {
        let users = JSON.parse(localStorage.getItem(this.usersKey)) || [];
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            this.currentUser = user;
            localStorage.setItem(this.sessionKey, JSON.stringify(user));
            
            // Popups as requested
            setTimeout(() => Toast.show(`Welcome back, ${user.username}!`), 500);
            setTimeout(() => Toast.show("Made with love by Software Engineering Group 1"), 2000);
            
            updateNav();
            router('home');
        } else {
            Toast.show("Invalid Credentials", "error");
        }
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem(this.sessionKey);
        window.location.reload();
    }

    updateUser(updatedUser) {
        let users = JSON.parse(localStorage.getItem(this.usersKey));
        let idx = users.findIndex(u => u.username === this.currentUser.username);
        if (idx !== -1) {
            users[idx] = updatedUser;
            this.currentUser = updatedUser;
            localStorage.setItem(this.usersKey, JSON.stringify(users));
            localStorage.setItem(this.sessionKey, JSON.stringify(updatedUser));
        }
    }

    deleteAccount() {
        if(confirm("Are you sure? This is permanent.")) {
            let users = JSON.parse(localStorage.getItem(this.usersKey));
            users = users.filter(u => u.username !== this.currentUser.username);
            localStorage.setItem(this.usersKey, JSON.stringify(users));
            this.logout();
        }
    }
    
    // Profile Picture Logic
    setProfilePic(base64) {
        // Limit size to prevent LocalStorage crash (approx 100kb check)
        if (base64.length > 500000) {
            Toast.show("Image too large. Please choose a smaller one.", "error");
            return;
        }
        let u = this.currentUser;
        u.profilePic = base64;
        this.updateUser(u);
        renderProfile();
    }

    removeProfilePic() {
        let u = this.currentUser;
        u.profilePic = null;
        this.updateUser(u);
        renderProfile();
    }
}

const auth = new AuthManager();

/* --- 3. QUIZ LOGIC --- */
class QuizSession {
    constructor(subject, difficulty, minutes) {
        this.questions = this.getQuestions(subject, difficulty);
        this.durationSec = minutes * 60;
        this.currentIndex = 0;
        this.score = { correct: 0, wrong: 0 };
        this.qStartTime = Date.now(); // For tracking time per question
        this.maxTimeOnQ = 0;
        this.timer = null;
    }

    getQuestions(sub, diff) {
        // Filter by subject if chosen, else all
        let pool = QuestionsDB;
        if (sub !== "All") pool = pool.filter(q => q.subject === sub);
        
        // Filter by difficulty if not "Mixed"
        if (diff !== "Mixed") pool = pool.filter(q => q.difficulty === diff);

        // Shuffle
        return pool.sort(() => 0.5 - Math.random()).slice(0, 50); 
    }

    start() {
        if (this.questions.length === 0) {
            Toast.show("No questions found for this configuration.");
            router('home');
            return;
        }
        
        router('quiz');
        this.startTimer();
        this.renderQuestion();
    }

    startTimer() {
        const display = document.getElementById('time-display');
        this.timer = setInterval(() => {
            this.durationSec--;
            
            // Format mm:ss
            let m = Math.floor(this.durationSec / 60);
            let s = this.durationSec % 60;
            display.innerText = `${m}:${s < 10 ? '0'+s : s}`;

            if (this.durationSec <= 0) this.endGame();
        }, 1000);
    }

    renderQuestion() {
        const q = this.questions[this.currentIndex];
        this.qStartTime = Date.now(); // Start clock for this question

        document.getElementById('q-current').innerText = this.currentIndex + 1;
        document.getElementById('question-text').innerText = q.q;
        
        const container = document.getElementById('options-container');
        container.innerHTML = '';
        
        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.innerText = opt;
            btn.onclick = () => this.handleAnswer(idx, btn);
            container.appendChild(btn);
        });
    }

    handleAnswer(selectedIdx, btnElement) {
        // Track time spent
        const timeSpent = (Date.now() - this.qStartTime) / 1000;
        if (timeSpent > this.maxTimeOnQ) this.maxTimeOnQ = timeSpent;

        // Visual Feedback
        const q = this.questions[this.currentIndex];
        const isCorrect = selectedIdx === q.answer;
        
        // Highlight logic
        const allBtns = document.querySelectorAll('.options-list button');
        allBtns.forEach((b, i) => {
            b.disabled = true;
            if (i === q.answer) b.style.background = "#D1FAE5"; // Greenish
            if (i === selectedIdx && !isCorrect) b.style.background = "#FEE2E2"; // Reddish
        });

        if (isCorrect) this.score.correct++;
        else this.score.wrong++;

        // Delay for next question
        setTimeout(() => {
            if (this.currentIndex < this.questions.length - 1) {
                this.currentIndex++;
                this.renderQuestion();
            } else {
                this.endGame();
            }
        }, 1000);
    }

    endGame() {
        clearInterval(this.timer);
        
        // Update User Stats
        const u = auth.currentUser;
        u.stats.correct += this.score.correct;
        u.stats.wrong += this.score.wrong;
        
        // Update Longest Question Time
        if (this.maxTimeOnQ > u.stats.longestQuestionTime) {
            u.stats.longestQuestionTime = this.maxTimeOnQ;
        }

        // Update Best Time (Simulated: Total Correct / Time? Or just session completion?)
        // Let's store session completion time if score > 0
        // (Simplified logic for prompt)
        
        // Update Subject Count
        const sub = document.getElementById('quiz-subject').value;
        if (!u.stats.subjectCounts[sub]) u.stats.subjectCounts[sub] = 0;
        u.stats.subjectCounts[sub]++;

        auth.updateUser(u);
        
        Toast.show(`Quiz Finished! Score: ${this.score.correct}`);
        router('performance');
    }
}

/* --- 4. VIEW ROUTER --- */
function router(viewName) {
    // Hide all views
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    
    // Handle Nav Active State
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    
    // Show Target
    document.getElementById(`view-${viewName}`).classList.remove('hidden');

    // Specific Loaders
    if (viewName === 'home') loadSubjects();
    if (viewName === 'performance') loadStats();
    if (viewName === 'profile') renderProfile();
}

/* --- 5. DATA LOADERS --- */
function loadSubjects() {
    const subjects = [...new Set(QuestionsDB.map(q => q.subject))];
    const sel = document.getElementById('quiz-subject');
    sel.innerHTML = `<option value="All">All Subjects</option>`;
    subjects.forEach(s => {
        sel.innerHTML += `<option value="${s}">${s}</option>`;
    });
}

function loadStats() {
    const s = auth.currentUser.stats;
    document.getElementById('stat-correct').innerText = s.correct;
    document.getElementById('stat-wrong').innerText = s.wrong;
    document.getElementById('stat-longest-q').innerText = Math.round(s.longestQuestionTime) + "s";
    
    // Most visited
    let max = 0, sub = "None";
    for (let [k, v] of Object.entries(s.subjectCounts)) {
        if (v > max) { max = v; sub = k; }
    }
    document.getElementById('stat-most-visited').innerText = sub;
}

function renderProfile() {
    const u = auth.currentUser;
    document.getElementById('profile-username').innerText = u.username;
    
    const img = document.getElementById('profile-pic-display');
    if (u.profilePic) img.src = u.profilePic;
    else img.src = "https://via.placeholder.com/150";
}

function updateNav() {
    const nav = document.getElementById('main-nav');
    if (auth.currentUser) nav.classList.remove('hidden');
    else nav.classList.add('hidden');
}

/* --- 6. EVENT LISTENERS --- */
document.addEventListener('DOMContentLoaded', () => {
    if (auth.currentUser) {
        updateNav();
        router('home');
    }

    // Forms
    document.getElementById('login-form').onsubmit = (e) => {
        e.preventDefault();
        auth.login(
            document.getElementById('login-username').value,
            document.getElementById('login-password').value
        );
    };

    document.getElementById('signup-form').onsubmit = (e) => {
        e.preventDefault();
        auth.signup(
            document.getElementById('reg-username').value,
            document.getElementById('reg-gmail').value,
            document.getElementById('reg-password').value
        );
    };

    // Quiz Start
    document.getElementById('start-quiz-btn').onclick = () => {
        const sub = document.getElementById('quiz-subject').value;
        const diff = document.getElementById('quiz-difficulty').value;
        const mins = parseInt(document.getElementById('quiz-timer-min').value);
        new QuizSession(sub, diff, mins).start();
    };

    // Profile Pic Upload
    document.getElementById('profile-upload').onchange = function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => auth.setProfilePic(reader.result);
            reader.readAsDataURL(file);
        }
    };

    // Delete
    document.getElementById('delete-acc-btn').onclick = () => auth.deleteAccount();
});