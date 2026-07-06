/**
 * Productivity Dashboard - Main JavaScript
 * Follows a modular, class-based architecture for optimal performance and maintainability.
 */

// ==========================================================================
// Constants & Fallbacks
// ==========================================================================
const STORE_PREFIX = 'prodash_';
const LOCAL_QUOTES = [
    { content: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { content: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { content: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { content: "Productivity is never an accident. It is always the result of a commitment to excellence.", author: "Paul J. Meyer" },
    { content: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
    { content: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { content: "You don't have to see the whole staircase, just take the first step.", author: "Martin Luther King Jr." },
    { content: "Amateurs sit and wait for inspiration, the rest of us just get up and go to work.", author: "Stephen King" },
    { content: "Efficiency is doing better what is already being done.", author: "Peter Drucker" },
    { content: "Simplicity boils down to two steps: Identify the essential. Eliminate the rest.", author: "Leo Babauta" },
    { content: "Action is the foundational key to all success.", author: "Pablo Picasso" },
    { content: "Nothing is less productive than to make more efficient what should not be done at all.", author: "Peter Drucker" },
    { content: "Lost time is never found again.", author: "Benjamin Franklin" },
    { content: "If you spend too much time thinking about a thing, you'll never get it done.", author: "Bruce Lee" },
    { content: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { content: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
    { content: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
    { content: "I attribute my success to this: I never gave or took any excuse.", author: "Florence Nightingale" },
    { content: "The most difficult thing is the decision to act, the rest is merely tenacity.", author: "Amelia Earhart" },
    { content: "Definiteness of purpose is the starting point of all achievement.", author: "W. Clement Stone" },
    { content: "Life is what happens to you while you're busy making other plans.", author: "John Lennon" },
    { content: "We become what we think about.", author: "Earl Nightingale" },
    { content: "Twenty years from now you will be more disappointed by the things that you didn't do than by the ones you did do.", author: "Mark Twain" },
    { content: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
    { content: "An unexamined life is not worth living.", author: "Socrates" },
    { content: "Eighty percent of success is showing up.", author: "Woody Allen" },
    { content: "Your work is going to fill a large part of your life, and the only way to be truly satisfied is to do what you believe is great work.", author: "Steve Jobs" },
    { content: "Time is what we want most, but what we use worst.", author: "William Penn" },
    { content: "He who is not courageous enough to take risks will accomplish nothing in life.", author: "Muhammad Ali" },
    { content: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt" }
];

// ==========================================================================
// Core Utilities
// ==========================================================================
class StorageManager {
    static get(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(STORE_PREFIX + key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            return defaultValue;
        }
    }

    static set(key, value) {
        try {
            localStorage.setItem(STORE_PREFIX + key, JSON.stringify(value));
        } catch (e) {
            UIManager.showToast('Failed to save data. Storage might be full.', 'error');
        }
    }

    static clearAll() {
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
            if (key.startsWith(STORE_PREFIX)) {
                localStorage.removeItem(key);
            }
        });
    }

    static exportData() {
        const data = {};
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
            if (key.startsWith(STORE_PREFIX)) {
                data[key.replace(STORE_PREFIX, '')] = JSON.parse(localStorage.getItem(key));
            }
        });
        return data;
    }

    static importData(parsedData) {
        Object.keys(parsedData).forEach(key => {
            this.set(key, parsedData[key]);
        });
    }
}

class UIManager {
    static showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'alert-circle' : 'info';
        
        toast.innerHTML = `<i data-lucide="${icon}"></i> <span>${this.escapeHTML(message)}</span>`;
        container.appendChild(toast);
        lucide.createIcons({ root: toast });
        
        // Remove toast securely after animation
        setTimeout(() => {
            toast.classList.add('hide');
            toast.addEventListener('animationend', () => toast.remove());
        }, 3000);
    }

    static escapeHTML(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
}

// ==========================================================================
// Application Modules
// ==========================================================================

class NavigationManager {
    constructor() {
        this.isNavigating = false;
        this.mainDashboard = document.getElementById('dashboard-view');
        this.allFeatures = document.querySelectorAll('.feature-view');
        this.initListeners();
    }

    initListeners() {
        document.querySelectorAll('.dashboard-card').forEach(card => {
            card.addEventListener('click', () => {
                this.showFeature(card.getAttribute('data-target'));
            });
        });

        document.querySelectorAll('.back-btn').forEach(btn => {
            btn.addEventListener('click', () => this.showDashboard());
        });

        const settingsBtn = document.getElementById('settings-btn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => this.showFeature('settings-view'));
        }

        // Global Keyboard Shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.showDashboard();
            if (e.ctrlKey && e.key === 'd') {
                e.preventDefault();
                document.getElementById('theme-toggle')?.click();
            }
        });
    }

    showDashboard() {
        if (this.isNavigating) return;
        
        // Check if already on dashboard
        if (!this.mainDashboard.classList.contains('hidden-view') && this.mainDashboard.classList.contains('view-active')) return;
        
        this.isNavigating = true;

        this.allFeatures.forEach(view => view.classList.remove('view-active'));

        setTimeout(() => {
            this.allFeatures.forEach(view => view.classList.add('hidden-view'));
            this.mainDashboard.classList.remove('hidden-view');
            
            requestAnimationFrame(() => {
                this.mainDashboard.classList.add('view-active');
                this.isNavigating = false;
            });
        }, 400);
    }

    showFeature(featureId) {
        if (this.isNavigating) return;
        this.isNavigating = true;

        const targetFeature = document.getElementById(featureId);

        this.mainDashboard.classList.remove('view-active');

        setTimeout(() => {
            this.mainDashboard.classList.add('hidden-view');
            this.allFeatures.forEach(view => view.classList.add('hidden-view'));
            
            if (targetFeature) {
                targetFeature.classList.remove('hidden-view');
                requestAnimationFrame(() => {
                    targetFeature.classList.add('view-active');
                    this.isNavigating = false;
                });
            } else {
                this.isNavigating = false;
            }
        }, 400);
    }
}

class ThemeManager {
    constructor() {
        this.toggleBtn = document.getElementById('theme-toggle');
        this.init();
    }

    init() {
        const currentTheme = StorageManager.get('theme', 'dark');
        document.documentElement.setAttribute('data-theme', currentTheme);

        if (this.toggleBtn) {
            this.toggleBtn.addEventListener('click', () => this.toggleTheme());
        }
        
        this.updateBackground();
        // Update background gradient based on time every minute
        setInterval(() => this.updateBackground(), 60000);
    }

    toggleTheme() {
        const theme = document.documentElement.getAttribute('data-theme');
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        StorageManager.set('theme', newTheme);
    }

    updateBackground() {
        const hours = new Date().getHours();
        const body = document.body;
        body.className = ''; // reset existing background classes
        
        if (hours >= 5 && hours < 12) body.classList.add('background-morning');
        else if (hours >= 12 && hours < 17) body.classList.add('background-afternoon');
        else if (hours >= 17 && hours < 20) body.classList.add('background-evening');
        else body.classList.add('background-night');
    }
}

class ClockManager {
    constructor() {
        this.timeEl = document.getElementById('current-time');
        this.dateEl = document.getElementById('current-date');
        this.msgEl = document.getElementById('welcome-message');
        this.init();
    }

    init() {
        this.update();
        setInterval(() => this.update(), 1000);
    }

    update() {
        const now = new Date();
        const hours = now.getHours();
        
        if (this.timeEl) this.timeEl.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        if (this.dateEl) this.dateEl.textContent = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

        let greeting = 'Good Evening';
        if (hours >= 5 && hours < 12) greeting = 'Good Morning';
        else if (hours >= 12 && hours < 17) greeting = 'Good Afternoon';
        
        if (this.msgEl && !this.msgEl.textContent.startsWith(greeting)) {
             this.msgEl.textContent = `${greeting}, Ready to conquer the day?`;
        }
    }
}

class TodoManager {
    constructor() {
        this.todos = StorageManager.get('todos', []);
        this.listEl = document.getElementById('todo-list');
        this.formEl = document.getElementById('todo-form');
        this.searchInput = document.getElementById('todo-search');
        this.draggedId = null;
        this.init();
    }

    init() {
        if (this.formEl) {
            this.formEl.addEventListener('submit', (e) => this.addTodo(e));
        }
        if (this.searchInput) {
            this.searchInput.addEventListener('input', () => this.render());
        }
        if (this.listEl) {
            this.listEl.addEventListener('click', (e) => this.handleListClick(e));
            this.initDragAndDrop();
        }
        this.render();
    }

    addTodo(e) {
        e.preventDefault();
        const input = document.getElementById('todo-input');
        const dateInput = document.getElementById('todo-date');
        const catInput = document.getElementById('todo-category');
        
        const text = input.value.trim();
        const dateStr = dateInput.value;
        
        // Strict Validation
        if (!text || !dateStr) {
            UIManager.showToast('Please fill out all required fields.', 'error');
            return;
        }

        // Format Date to Month Day, Year (prevent timezone offset shifting it back a day)
        const parts = dateStr.split('-');
        const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
        const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

        this.todos.push({
            id: Date.now().toString(),
            text: text,
            completed: false,
            important: false,
            dueDate: formattedDate,
            category: catInput.value || 'Personal',
            createdAt: Date.now()
        });
        
        this.save();
        this.formEl.reset();
        this.render();
        window.app.updateGlobalStats();
    }

    handleListClick(e) {
        const itemEl = e.target.closest('.todo-item');
        if (!itemEl) return;
        
        const id = itemEl.dataset.id;
        const todo = this.todos.find(t => t.id === id);
        if (!todo) return;

        // Toggle Checkbox
        if (e.target.classList.contains('todo-checkbox')) {
            todo.completed = e.target.checked;
            this.save();
            this.render();
            window.app.updateGlobalStats();
            return;
        }

        // Action Buttons
        const actionBtn = e.target.closest('.icon-btn');
        if (actionBtn) {
            const label = actionBtn.getAttribute('aria-label');
            if (label === 'Mark Important') {
                todo.important = !todo.important;
                this.save();
                this.render();
            } else if (label === 'Delete Task') {
                this.todos = this.todos.filter(t => t.id !== id);
                this.save();
                this.render();
                window.app.updateGlobalStats();
                UIManager.showToast('Task deleted');
            }
        }
    }

    initDragAndDrop() {
        this.listEl.addEventListener('dragstart', (e) => {
            const item = e.target.closest('.todo-item');
            if (item) {
                this.draggedId = item.dataset.id;
                setTimeout(() => item.style.opacity = '0.5', 0);
            }
        });

        this.listEl.addEventListener('dragend', (e) => {
            const item = e.target.closest('.todo-item');
            if (item) {
                item.style.opacity = '1';
                this.draggedId = null;
            }
        });

        this.listEl.addEventListener('dragover', (e) => {
            e.preventDefault(); // Necessary to allow dropping
            const item = e.target.closest('.todo-item');
            if (item && item.dataset.id !== this.draggedId) {
                item.style.background = 'var(--glass-border)';
            }
        });

        this.listEl.addEventListener('dragleave', (e) => {
            const item = e.target.closest('.todo-item');
            if (item) item.style.background = 'var(--glass-bg)';
        });

        this.listEl.addEventListener('drop', (e) => {
            e.preventDefault();
            const targetItem = e.target.closest('.todo-item');
            if (targetItem) {
                targetItem.style.background = 'var(--glass-bg)';
                const droppedId = targetItem.dataset.id;
                
                if (this.draggedId && this.draggedId !== droppedId) {
                    const draggedIdx = this.todos.findIndex(t => t.id === this.draggedId);
                    const droppedIdx = this.todos.findIndex(t => t.id === droppedId);
                    
                    if (draggedIdx > -1 && droppedIdx > -1) {
                        const [draggedTodo] = this.todos.splice(draggedIdx, 1);
                        this.todos.splice(droppedIdx, 0, draggedTodo);
                        this.save();
                        this.render(); // Re-render to ensure DOM matches state exactly
                    }
                }
            }
        });
    }

    save() {
        StorageManager.set('todos', this.todos);
    }

    render() {
        if (!this.listEl) return;
        
        const filterText = this.searchInput ? this.searchInput.value.toLowerCase() : '';
        const filtered = this.todos.filter(t => t.text.toLowerCase().includes(filterText));
        
        // Sorting logic: Incomplete first, then important first, then newest first
        filtered.sort((a, b) => {
            if (a.completed !== b.completed) return a.completed ? 1 : -1;
            if (a.important !== b.important) return a.important ? -1 : 1;
            return b.createdAt - a.createdAt;
        });

        // Use DocumentFragment for batched DOM insertion
        const fragment = document.createDocumentFragment();
        
        if (filtered.length === 0) {
            const emptyMsg = document.createElement('div');
            emptyMsg.style.textAlign = 'center';
            emptyMsg.style.padding = '2rem';
            emptyMsg.style.color = 'var(--text-secondary)';
            emptyMsg.textContent = filterText ? 'No matching tasks found.' : 'All caught up! Add a new task above.';
            fragment.appendChild(emptyMsg);
        }

        filtered.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''} ${todo.important ? 'important' : ''}`;
            li.setAttribute('draggable', 'true');
            li.dataset.id = todo.id;
            
            const starColor = todo.important ? 'var(--warning-color)' : 'inherit';
            const starFill = todo.important ? 'var(--warning-color)' : 'none';

            li.innerHTML = `
                <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} aria-label="Toggle completion">
                <div class="todo-content">
                    <span class="todo-text">${UIManager.escapeHTML(todo.text)}</span>
                    <div class="todo-meta">
                        <span class="todo-category-badge">${UIManager.escapeHTML(todo.category)}</span>
                        ${todo.dueDate ? `<span><i data-lucide="calendar" style="width:12px;height:12px"></i> ${todo.dueDate}</span>` : ''}
                    </div>
                </div>
                <div class="todo-actions">
                    <button class="icon-btn" aria-label="Mark Important">
                        <i data-lucide="star" style="fill: ${starFill}; color: ${starColor}"></i>
                    </button>
                    <button class="icon-btn" aria-label="Delete Task">
                        <i data-lucide="trash-2" style="color: var(--danger-color)"></i>
                    </button>
                </div>
            `;
            fragment.appendChild(li);
        });

        this.listEl.innerHTML = '';
        this.listEl.appendChild(fragment);
        lucide.createIcons({ root: this.listEl });
    }
}

class GoalsManager {
    constructor() {
        this.goals = StorageManager.get('goals', []);
        this.listEl = document.getElementById('goals-list');
        this.formEl = document.getElementById('goal-form');
        this.confettiTriggered = false;
        this.init();
    }

    init() {
        if (this.formEl) {
            this.formEl.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = document.getElementById('goal-input');
                const text = input.value.trim();
                if (!text) return;

                this.goals.push({ id: Date.now().toString(), text, completed: false });
                this.save();
                this.formEl.reset();
                this.render();
            });
        }

        if (this.listEl) {
            this.listEl.addEventListener('click', (e) => {
                const item = e.target.closest('.goal-item');
                if (!item) return;
                
                const id = item.dataset.id;
                const goal = this.goals.find(g => g.id === id);
                if (!goal) return;

                if (e.target.classList.contains('todo-checkbox')) {
                    goal.completed = e.target.checked;
                    this.save();
                    this.render();
                } else if (e.target.closest('.icon-btn')) {
                    this.goals = this.goals.filter(g => g.id !== id);
                    this.save();
                    this.render();
                }
            });
        }
        
        this.render();
    }

    save() {
        StorageManager.set('goals', this.goals);
        window.app.updateGlobalStats();
    }

    triggerConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const colors = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

        for (let i = 0; i < 150; i++) {
            particles.push({
                x: canvas.width / 2,
                y: canvas.height / 2 + 100,
                vx: (Math.random() - 0.5) * 20,
                vy: (Math.random() - 1) * 20 - 5,
                size: Math.random() * 10 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                tilt: Math.random() * 10,
                tiltAngle: 0,
                tiltAngleInc: (Math.random() * 0.07) + 0.05
            });
        }

        let animationId;
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let active = false;
            
            particles.forEach(p => {
                p.tiltAngle += p.tiltAngleInc;
                p.y += (Math.cos(p.tiltAngle) + 1 + p.size / 2) / 2;
                p.x += Math.sin(p.tiltAngle) * 2;
                p.vy += 0.1; // Gravity
                p.x += p.vx;
                p.y += p.vy;

                if (p.y < canvas.height) active = true;

                ctx.beginPath();
                ctx.lineWidth = p.size;
                ctx.strokeStyle = p.color;
                ctx.moveTo(p.x + p.tilt + p.size, p.y);
                ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.size);
                ctx.stroke();
            });

            if (active) {
                animationId = requestAnimationFrame(draw);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        };
        
        draw();
        // Clean up safely
        setTimeout(() => {
            cancelAnimationFrame(animationId);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }, 5000);
    }

    render() {
        if (!this.listEl) return;

        const fragment = document.createDocumentFragment();
        let completedCount = 0;

        if (this.goals.length === 0) {
            const emptyMsg = document.createElement('div');
            emptyMsg.className = 'goal-item';
            emptyMsg.style.justifyContent = 'center';
            emptyMsg.style.color = 'var(--text-secondary)';
            emptyMsg.textContent = 'No goals set for today.';
            fragment.appendChild(emptyMsg);
        }

        this.goals.forEach(goal => {
            if (goal.completed) completedCount++;
            
            const li = document.createElement('li');
            li.className = `goal-item ${goal.completed ? 'completed' : ''}`;
            li.dataset.id = goal.id;
            li.innerHTML = `
                <div style="display: flex; gap: 1rem; align-items: center;">
                    <input type="checkbox" class="todo-checkbox" ${goal.completed ? 'checked' : ''} aria-label="Toggle goal">
                    <span>${UIManager.escapeHTML(goal.text)}</span>
                </div>
                <button class="icon-btn" aria-label="Delete Goal"><i data-lucide="x"></i></button>
            `;
            fragment.appendChild(li);
        });

        this.listEl.innerHTML = '';
        this.listEl.appendChild(fragment);
        lucide.createIcons({ root: this.listEl });

        // Update Progress UI
        const total = this.goals.length;
        document.getElementById('goals-completed-text').textContent = completedCount;
        document.getElementById('goals-total-text').textContent = total;
        
        const progressCircle = document.querySelector('.progress');
        if (progressCircle) {
            const circumference = 283; 
            const offset = total > 0 ? circumference - (completedCount / total) * circumference : circumference;
            progressCircle.style.strokeDashoffset = offset;
        }

        // Trigger Confetti Check
        if (total > 0 && completedCount === total) {
            if (!this.confettiTriggered) {
                this.triggerConfetti();
                this.confettiTriggered = true;
                UIManager.showToast('All daily goals completed! 🎉', 'success');
            }
        } else {
            this.confettiTriggered = false;
        }
    }
}

class PomodoroManager {
    constructor() {
        this.durationInput = document.getElementById('pomodoro-duration');
        this.WORK_TIME = (parseInt(this.durationInput?.value) || 25) * 60;
        this.timeLeft = this.WORK_TIME;
        this.interval = null;
        this.isRunning = false;
        
        this.displayEl = document.getElementById('pomodoro-time');
        this.startBtn = document.getElementById('pomodoro-start');
        this.pauseBtn = document.getElementById('pomodoro-pause');
        this.resetBtn = document.getElementById('pomodoro-reset');
        this.statusText = document.getElementById('pomodoro-status');
        this.audioCtx = null;
        
        this.init();
    }

    init() {
        if (!this.startBtn) return;

        if (this.durationInput) {
            this.durationInput.addEventListener('change', () => {
                let val = parseInt(this.durationInput.value);
                if (isNaN(val) || val <= 0) {
                    val = 25;
                    this.durationInput.value = 25;
                    UIManager.showToast('Please enter a valid positive number for duration.', 'error');
                }
                this.WORK_TIME = val * 60;
                if (!this.isRunning) {
                    this.timeLeft = this.WORK_TIME;
                    this.updateDisplay();
                }
            });
        }

        this.startBtn.addEventListener('click', () => {
            // Initialize AudioContext on first user interaction to bypass browser blocks
            if (!this.audioCtx) {
                this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            this.start();
        });
        
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.updateDisplay();
    }

    formatTime(seconds) {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }

    updateDisplay() {
        const timeStr = this.formatTime(this.timeLeft);
        if (this.displayEl) this.displayEl.textContent = timeStr;
        document.title = this.isRunning ? `(${timeStr}) Focus - ProDash` : 'Productivity Dashboard';
    }

    playBeep() {
        if (!this.audioCtx) return;
        try {
            const osc = this.audioCtx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(880, this.audioCtx.currentTime); // A5 note
            osc.connect(this.audioCtx.destination);
            osc.start();
            osc.stop(this.audioCtx.currentTime + 0.5);
        } catch (e) {
            // Silently fail
        }
    }

    complete() {
        this.pause();
        this.statusText.textContent = "Session complete! Take a well-deserved break.";
        
        // Update Stats
        let sessions = parseInt(StorageManager.get('focus_sessions', 0)) + 1;
        StorageManager.set('focus_sessions', sessions);
        window.app.updateGlobalStats();

        this.playBeep();

        if (Notification.permission === "granted") {
            new Notification("Focus Session Complete!", {
                body: "Great job! Take a 5 minute break to recharge.",
                icon: "assets/icons/timer.svg" // Fallback if missing
            });
        }
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.startBtn.disabled = true;
        this.pauseBtn.disabled = false;
        if (this.durationInput) this.durationInput.disabled = true;
        this.statusText.textContent = "Deep Focus...";

        this.interval = setInterval(() => {
            this.timeLeft--;
            this.updateDisplay();
            if (this.timeLeft <= 0) this.complete();
        }, 1000);
    }

    pause() {
        clearInterval(this.interval);
        this.isRunning = false;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        if (this.durationInput) this.durationInput.disabled = false;
        this.statusText.textContent = "Timer Paused";
        document.title = "Productivity Dashboard";
    }

    reset() {
        clearInterval(this.interval);
        this.isRunning = false;
        this.timeLeft = this.WORK_TIME;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        if (this.durationInput) this.durationInput.disabled = false;
        this.statusText.textContent = "Ready to focus";
        this.updateDisplay();
    }
}

class PlannerManager {
    constructor() {
        // Migration: If planner is an object, convert it to an array safely
        let rawData = StorageManager.get('planner');
        if (rawData && !Array.isArray(rawData)) {
            rawData = [];
            StorageManager.set('planner', rawData);
        }
        this.planner = rawData || [];
        this.container = document.getElementById('planner-container');
        this.formEl = document.getElementById('planner-form');
        this.init();
    }

    init() {
        if (this.formEl) {
            this.formEl.addEventListener('submit', (e) => {
                e.preventDefault();
                const timeInput = document.getElementById('planner-time');
                const textInput = document.getElementById('planner-input');
                const time = timeInput.value;
                const text = textInput.value.trim();
                
                if (!time || !text) return;
                
                this.planner.push({ id: Date.now().toString(), time, text });
                
                // Sort array chronologically
                this.planner.sort((a, b) => a.time.localeCompare(b.time));
                this.save();
                this.formEl.reset();
                this.render();
                UIManager.showToast('Planner task added', 'success');
            });
        }
        
        if (this.container) {
            this.container.addEventListener('click', (e) => {
                const item = e.target.closest('.planner-slot');
                if (!item) return;
                const id = item.dataset.id;
                
                if (e.target.closest('.delete-btn')) {
                    this.planner = this.planner.filter(p => p.id !== id);
                    this.save();
                    this.render();
                    UIManager.showToast('Task removed');
                } else if (e.target.closest('.edit-btn')) {
                    const task = this.planner.find(p => p.id === id);
                    if (task) {
                        document.getElementById('planner-time').value = task.time;
                        document.getElementById('planner-input').value = task.text;
                        this.planner = this.planner.filter(p => p.id !== id);
                        this.save();
                        this.render();
                    }
                }
            });
        }
        
        this.render();
        // Update highlight every minute
        setInterval(() => this.updateHighlight(), 60000);
    }

    save() {
        StorageManager.set('planner', this.planner);
    }

    formatTime(timeStr) {
        const [h, m] = timeStr.split(':');
        const hour = parseInt(h);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const formattedHour = hour % 12 || 12;
        return `${formattedHour}:${m} ${ampm}`;
    }

    render() {
        if (!this.container) return;
        this.container.innerHTML = '';
        
        if (this.planner.length === 0) {
            this.container.innerHTML = `<div style="text-align:center;color:var(--text-secondary);padding:2rem;">No tasks scheduled. Add one above.</div>`;
            return;
        }

        const fragment = document.createDocumentFragment();
        this.planner.forEach(task => {
            const slot = document.createElement('div');
            slot.className = `planner-slot`;
            slot.dataset.id = task.id;
            slot.dataset.slotTime = task.time;
            
            slot.innerHTML = `
                <div class="time-label">${this.formatTime(task.time)}</div>
                <div class="planner-input" style="cursor:default;">${UIManager.escapeHTML(task.text)}</div>
                <div style="display:flex;gap:0.5rem;">
                    <button class="icon-btn edit-btn" aria-label="Edit"><i data-lucide="edit-2" style="width:16px;height:16px;color:var(--text-secondary);"></i></button>
                    <button class="icon-btn delete-btn" aria-label="Delete"><i data-lucide="trash-2" style="color:var(--danger-color);width:16px;height:16px;"></i></button>
                </div>
            `;
            fragment.appendChild(slot);
        });
        
        this.container.appendChild(fragment);
        lucide.createIcons({ root: this.container });
        this.updateHighlight();
    }

    updateHighlight() {
        const now = new Date();
        const currentHour = now.getHours().toString().padStart(2, '0');
        const currentMin = now.getMinutes().toString().padStart(2, '0');
        const currentTime = `${currentHour}:${currentMin}`;
        
        const slots = this.container.querySelectorAll('.planner-slot');
        
        // Remove highlight from all
        slots.forEach(slot => slot.classList.remove('current-hour'));
        
        // Find the slot that is closest in the past (active task)
        let activeSlot = null;
        for (let i = slots.length - 1; i >= 0; i--) {
            if (slots[i].dataset.slotTime <= currentTime) {
                activeSlot = slots[i];
                break;
            }
        }
        
        if (activeSlot) {
            activeSlot.classList.add('current-hour');
        }
    }
}

class WeatherManager {
    constructor() {
        this.mini = document.getElementById('weather-widget-mini');
        this.full = document.getElementById('weather-full-details');
        this.init();
    }

    async init() {
        if (!this.mini || !this.full) return;

        // Try getting cached data (expires after 15 mins)
        const cache = StorageManager.get('weather_cache');
        if (cache && (Date.now() - cache.timestamp < 15 * 60 * 1000)) {
            this.renderData(cache.data, cache.city);
            return;
        }

        // Request location
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                pos => this.fetchWeather(pos.coords.latitude, pos.coords.longitude),
                () => this.fetchWeather(51.5074, -0.1278) // Fallback to London
            );
        } else {
            this.fetchWeather(51.5074, -0.1278);
        }
    }

    async fetchWeather(lat, lon) {
        try {
            // Reverse geocode to get city name using Nominatim (Free, no API key)
            let cityName = "Current Location";
            try {
                const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
                const geoData = await geoRes.json();
                cityName = geoData.address.city || geoData.address.town || geoData.address.village || geoData.address.county || "Current Location";
            } catch (geoErr) {
                // Silently fallback to default name
            }

            // Fetch weather from Open-Meteo (Free, no API key)
            const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`);
            if (!res.ok) throw new Error('Weather network error');
            const data = await res.json();
            
            StorageManager.set('weather_cache', { timestamp: Date.now(), data, city: cityName });
            this.renderData(data, cityName);
        } catch (e) {
            this.displayError('Weather unavailable (Network Error)');
        }
    }

    renderData(data, cityName) {
        const current = data.current;
        
        // Open-Meteo WMO Code Mapping
        const code = current.weather_code;
        let lucideIcon = 'cloud';
        let desc = 'Cloudy';
        
        if (code === 0) { lucideIcon = 'sun'; desc = 'Clear Sky'; }
        else if (code === 1 || code === 2 || code === 3) { lucideIcon = 'cloud-sun'; desc = 'Partly Cloudy'; }
        else if (code === 45 || code === 48) { lucideIcon = 'cloud-fog'; desc = 'Foggy'; }
        else if (code >= 51 && code <= 55) { lucideIcon = 'cloud-drizzle'; desc = 'Drizzle'; }
        else if (code >= 61 && code <= 65) { lucideIcon = 'cloud-rain'; desc = 'Rain'; }
        else if (code >= 71 && code <= 77) { lucideIcon = 'cloud-snow'; desc = 'Snow'; }
        else if (code >= 80 && code <= 82) { lucideIcon = 'cloud-rain'; desc = 'Showers'; }
        else if (code >= 95 && code <= 99) { lucideIcon = 'cloud-lightning'; desc = 'Thunderstorm'; }

        this.mini.innerHTML = `<i data-lucide="${lucideIcon}"></i> <span style="margin-left:0.5rem;font-weight:600">${Math.round(current.temperature_2m)}°</span>`;
        this.mini.setAttribute('data-tooltip', `${cityName}, ${desc}`);

        this.full.innerHTML = `
            <div class="weather-info">
                <h3>${cityName}</h3>
                <p style="text-transform: capitalize; color: var(--text-secondary)">${desc}</p>
                <div class="temp-large">${Math.round(current.temperature_2m)}°C</div>
                <i data-lucide="${lucideIcon}" style="width: 64px; height: 64px; color: var(--accent-color)"></i>
            </div>
            <div class="weather-details-grid">
                <div class="weather-detail-item">
                    <i data-lucide="droplets"></i>
                    <span>Humidity</span>
                    <strong>${current.relative_humidity_2m}%</strong>
                </div>
                <div class="weather-detail-item">
                    <i data-lucide="wind"></i>
                    <span>Wind</span>
                    <strong>${current.wind_speed_10m} km/h</strong>
                </div>
                <div class="weather-detail-item">
                    <i data-lucide="thermometer"></i>
                    <span>Feels Like</span>
                    <strong>${Math.round(current.apparent_temperature)}°C</strong>
                </div>
            </div>
        `;
        lucide.createIcons();
    }

    displayError(msg) {
        this.mini.innerHTML = `<i data-lucide="cloud-off"></i>`;
        this.mini.setAttribute('data-tooltip', 'Weather Error');
        this.full.innerHTML = `<div class="flex-center" style="gap:1rem"><i data-lucide="cloud-off" style="width:48px;height:48px;color:var(--danger-color)"></i><p>${msg}</p></div>`;
        lucide.createIcons();
    }
}

class QuotesManager {
    constructor() {
        this.textEl = document.getElementById('quote-text');
        this.authorEl = document.getElementById('quote-author');
        this.btn = document.getElementById('new-quote-btn');
        this.abortController = null;
        this.lastFallbackQuote = null;
        this.init();
    }

    init() {
        if (!this.btn) return;
        this.btn.addEventListener('click', () => {
            const icon = this.btn.querySelector('i');
            if (icon) {
                icon.style.animation = "spin 1s linear";
                setTimeout(() => icon.style.animation = "", 1000);
            }
            this.fetchQuote();
        });
        this.fetchQuote();
    }

    async fetchQuote() {
        if (this.abortController) {
            this.abortController.abort(); // Cancel ongoing request if clicked repeatedly
        }
        
        this.abortController = new AbortController();
        const signal = this.abortController.signal;

        this.textEl.style.opacity = 0;
        this.authorEl.style.opacity = 0;

        setTimeout(async () => {
            try {
                // Short timeout to avoid hanging the UI
                const timeoutId = setTimeout(() => this.abortController.abort(), 4000);
                const res = await fetch('https://dummyjson.com/quotes/random', { signal });
                clearTimeout(timeoutId);
                
                if (!res.ok) throw new Error('API failed');
                const data = await res.json();
                this.updateUI(data.quote, data.author);
            } catch (error) {
                // Ignore DOMException aborts from overlapping clicks
                if (error.name === 'AbortError') return;
                
                // Fallback completely silently, but guarantee uniqueness on consecutive clicks
                let fallback;
                do {
                    fallback = LOCAL_QUOTES[Math.floor(Math.random() * LOCAL_QUOTES.length)];
                } while (this.lastFallbackQuote === fallback.content && LOCAL_QUOTES.length > 1);
                
                this.lastFallbackQuote = fallback.content;
                this.updateUI(fallback.content, fallback.author);
            }
        }, 300); // Wait for fade out
    }

    updateUI(content, author) {
        this.textEl.textContent = `"${content}"`;
        this.authorEl.textContent = `- ${author}`;
        this.textEl.style.transition = "opacity 0.5s ease";
        this.authorEl.style.transition = "opacity 0.5s ease";
        this.textEl.style.opacity = 1;
        this.authorEl.style.opacity = 1;
    }
}

class SettingsManager {
    constructor() {
        this.init();
    }

    init() {
        const exportBtn = document.getElementById('export-data-btn');
        const importInput = document.getElementById('import-data-input');
        const clearBtn = document.getElementById('clear-data-btn');

        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                const data = StorageManager.exportData();
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `prodash-backup-${new Date().toISOString().split('T')[0]}.json`;
                a.click();
                URL.revokeObjectURL(url);
                UIManager.showToast('Data exported successfully', 'success');
            });
        }

        if (importInput) {
            importInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (!file) return;

                const reader = new FileReader();
                reader.onload = (ev) => {
                    try {
                        const parsed = JSON.parse(ev.target.result);
                        StorageManager.importData(parsed);
                        UIManager.showToast('Data imported safely. Reloading...', 'success');
                        setTimeout(() => window.location.reload(), 1500);
                    } catch (err) {
                        UIManager.showToast('Invalid backup file. Failed to import.', 'error');
                    }
                };
                reader.readAsText(file);
            });
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                if (confirm("WARNING: This will delete ALL your tasks, goals, and settings permanently. Proceed?")) {
                    StorageManager.clearAll();
                    window.location.reload();
                }
            });
        }
    }
}

// ==========================================================================
// Application Bootstrap
// ==========================================================================
class App {
    constructor() {
        // Initialize global stats first
        this.updateGlobalStats();

        // Boot subsystems
        this.navManager = new NavigationManager();
        this.themeManager = new ThemeManager();
        this.clockManager = new ClockManager();
        this.todoManager = new TodoManager();
        this.goalsManager = new GoalsManager();
        this.pomodoroManager = new PomodoroManager();
        this.plannerManager = new PlannerManager();
        this.weatherManager = new WeatherManager();
        this.quotesManager = new QuotesManager();
        this.settingsManager = new SettingsManager();

        lucide.createIcons();
        this.registerServiceWorker();
    }

    updateGlobalStats() {
        const todos = StorageManager.get('todos', []);
        const goals = StorageManager.get('goals', []);
        
        const pendingTasks = todos.filter(t => !t.completed).length;
        const completedGoals = goals.filter(g => g.completed).length;
        const focusSessions = StorageManager.get('focus_sessions', 0);

        const taskStat = document.getElementById('stat-tasks');
        const goalStat = document.getElementById('stat-goals');
        const focusStat = document.getElementById('stat-focus');

        if (taskStat) taskStat.textContent = pendingTasks;
        if (goalStat) goalStat.textContent = `${completedGoals}/${goals.length}`;
        if (focusStat) focusStat.textContent = focusSessions;
    }

    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('./sw.js')
                    .catch(() => {});
            });
        }
    }
}

// Boot the application
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
