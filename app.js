// Application State Management
class TutorialApp {
    constructor() {
        this.currentModule = 'overview';
        this.completedModules = new Set();
        this.moduleProgress = {};
        this.startTime = Date.now();
        this.timeSpent = 0;
        
        // Module data from the provided JSON
        this.modules = [
            {
                id: "overview",
                title: "Course Overview",
                description: "Introduction to AI chatbot integration fundamentals",
                estimatedTime: "15 minutes",
                difficulty: "Beginner"
            },
            {
                id: "prerequisites",
                title: "Prerequisites & Setup",
                description: "Required knowledge and development environment setup",
                estimatedTime: "45 minutes",
                difficulty: "Beginner",
                lessons: [
                    "Development Environment Setup",
                    "Programming Fundamentals", 
                    "API Basics",
                    "Database Concepts",
                    "Version Control"
                ]
            },
            {
                id: "security",
                title: "Security Fundamentals",
                description: "Data protection, privacy, and secure coding practices",
                estimatedTime: "90 minutes",
                difficulty: "Intermediate",
                lessons: [
                    "Data Classification & Handling",
                    "Encryption & Secure Storage",
                    "Authentication & Authorization",
                    "Input Validation & Sanitization",
                    "Privacy by Design",
                    "Compliance Requirements"
                ]
            },
            {
                id: "architecture",
                title: "Integration Architecture",
                description: "Chatbot system design and integration patterns",
                estimatedTime: "75 minutes",
                difficulty: "Intermediate",
                lessons: [
                    "System Architecture Overview",
                    "API Design Patterns",
                    "Database Design",
                    "Real-time Communication",
                    "Scalability Planning",
                    "Error Handling Strategies"
                ]
            },
            {
                id: "implementation",
                title: "Hands-On Implementation",
                description: "Step-by-step chatbot integration development",
                estimatedTime: "120 minutes",
                difficulty: "Advanced",
                lessons: [
                    "Basic Chatbot Setup",
                    "User System Integration",
                    "Secure Data Access",
                    "Training Data Management",
                    "Response Generation",
                    "Testing & Validation"
                ]
            },
            {
                id: "production",
                title: "Production Deployment",
                description: "Deploying and maintaining chatbot systems",
                estimatedTime: "60 minutes",
                difficulty: "Advanced",
                lessons: [
                    "Monitoring & Logging",
                    "Performance Optimization",
                    "Security Auditing",
                    "Compliance Verification",
                    "Maintenance Procedures",
                    "User Feedback Integration"
                ]
            }
        ];
        
        this.init();
    }

    init() {
        this.buildModuleNavigation();
        this.bindEventListeners();
        this.showModule('overview');
        this.updateProgress();
        this.startTimer();
        this.addGitHubButton();
    }

    // Build sidebar navigation
    buildModuleNavigation() {
        const moduleList = document.getElementById('moduleList');
        if (!moduleList) return;

        moduleList.innerHTML = '';
        
        this.modules.forEach((module, index) => {
            const li = document.createElement('li');
            li.className = 'module-item';
            
            const difficultyClass = module.difficulty.toLowerCase();
            const isCompleted = this.completedModules.has(module.id);
            const isActive = this.currentModule === module.id;
            
            li.innerHTML = `
                <a href="#${module.id}" 
                   class="module-link ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}" 
                   data-module="${module.id}">
                    <div>${module.title}</div>
                    <div class="module-meta-sidebar">
                        <span class="badge badge--${difficultyClass}">${module.difficulty}</span>
                        <span>${module.estimatedTime}</span>
                    </div>
                </a>
            `;
            
            moduleList.appendChild(li);
        });
    }

    // Bind all event listeners
    bindEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', this.toggleTheme.bind(this));
        }

        // Module navigation clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('.module-link') || e.target.closest('.module-link')) {
                e.preventDefault();
                const link = e.target.closest('.module-link');
                const moduleId = link.dataset.module;
                if (moduleId) {
                    this.showModule(moduleId);
                }
            }
        });

        // Tab switching
        document.addEventListener('click', (e) => {
            if (e.target.matches('.tab-btn')) {
                e.preventDefault();
                const tabText = e.target.textContent.toLowerCase().replace(/\s+/g, '');
                let tabId;
                if (tabText.includes('rest')) tabId = 'rest';
                else if (tabText.includes('websocket')) tabId = 'websocket';
                else if (tabText.includes('graphql')) tabId = 'graphql';
                
                if (tabId) {
                    this.showTab(tabId, e.target);
                }
            }
        });

        // Checklist interactions
        document.addEventListener('change', (e) => {
            if (e.target.matches('input[type="checkbox"]')) {
                this.handleChecklistChange(e.target);
            }
        });

        // Navigation buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const completeBtn = document.getElementById('completeBtn');

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.previousModule();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.nextModule();
            });
        }

        if (completeBtn) {
            completeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.completeModule();
            });
        }

        // Modal close functionality
        document.addEventListener('click', (e) => {
            if (e.target.matches('.modal-close')) {
                const modal = e.target.closest('.modal');
                if (modal) {
                    this.closeModal(modal.id);
                }
            }
            
            // Close modal when clicking outside
            if (e.target.matches('.modal')) {
                this.closeModal(e.target.id);
            }
        });
    }

    // Add GitHub button to header
    addGitHubButton() {
        const headerControls = document.querySelector('.header__controls');
        if (headerControls && !document.getElementById('githubBtn')) {
            const repoButton = document.createElement('button');
            repoButton.id = 'githubBtn';
            repoButton.className = 'btn btn--outline btn--sm';
            repoButton.innerHTML = '📁 GitHub Scaffold';
            repoButton.addEventListener('click', () => this.showModal('repoModal'));
            headerControls.appendChild(repoButton);
        }
    }

    // Theme switching functionality
    toggleTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('themeToggle');
        
        const isDark = body.getAttribute('data-color-scheme') === 'dark';
        
        if (isDark) {
            body.setAttribute('data-color-scheme', 'light');
            if (themeToggle) themeToggle.innerHTML = '🌙 Dark Mode';
        } else {
            body.setAttribute('data-color-scheme', 'dark');
            if (themeToggle) themeToggle.innerHTML = '☀️ Light Mode';
        }
    }

    // Show specific module
    showModule(moduleId) {
        console.log('Showing module:', moduleId);
        
        // Hide all modules
        document.querySelectorAll('.module').forEach(module => {
            module.classList.add('hidden');
        });

        // Show target module
        const targetModule = document.getElementById(moduleId);
        if (targetModule) {
            targetModule.classList.remove('hidden');
            targetModule.classList.add('fade-in');
            
            // Update current module
            this.currentModule = moduleId;
            
            // Update navigation
            this.updateNavigation();
            this.updateProgress();
            
            // Scroll to top
            window.scrollTo(0, 0);
        } else {
            console.error('Module not found:', moduleId);
        }
    }

    // Navigation methods
    nextModule() {
        const currentIndex = this.modules.findIndex(m => m.id === this.currentModule);
        if (currentIndex < this.modules.length - 1) {
            const nextModuleId = this.modules[currentIndex + 1].id;
            this.showModule(nextModuleId);
        }
    }

    previousModule() {
        const currentIndex = this.modules.findIndex(m => m.id === this.currentModule);
        if (currentIndex > 0) {
            const prevModuleId = this.modules[currentIndex - 1].id;
            this.showModule(prevModuleId);
        }
    }

    // Update navigation buttons and sidebar
    updateNavigation() {
        // Update sidebar active state
        document.querySelectorAll('.module-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.module === this.currentModule) {
                link.classList.add('active');
            }
        });

        // Update navigation buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const completeBtn = document.getElementById('completeBtn');

        const currentIndex = this.modules.findIndex(m => m.id === this.currentModule);
        
        if (prevBtn) {
            prevBtn.disabled = currentIndex === 0;
        }
        
        if (nextBtn) {
            nextBtn.style.display = currentIndex === this.modules.length - 1 ? 'none' : 'inline-flex';
        }
        
        if (completeBtn) {
            completeBtn.style.display = currentIndex === this.modules.length - 1 ? 'inline-flex' : 'none';
        }
    }

    // Progress tracking
    updateProgress() {
        const totalModules = this.modules.length;
        const completed = this.completedModules.size;
        const progressPercent = Math.round((completed / totalModules) * 100);

        // Update progress bar
        const progressFill = document.getElementById('overallProgress');
        const progressPercentEl = document.getElementById('progressPercent');
        
        if (progressFill) {
            progressFill.style.width = `${progressPercent}%`;
        }
        
        if (progressPercentEl) {
            progressPercentEl.textContent = `${progressPercent}%`;
        }

        // Update sidebar stats
        const completedModulesEl = document.getElementById('completedModules');
        if (completedModulesEl) {
            completedModulesEl.textContent = `${completed}/${totalModules}`;
        }

        // Rebuild navigation to show completed state
        this.buildModuleNavigation();
    }

    // Timer functionality
    startTimer() {
        setInterval(() => {
            this.timeSpent = Math.floor((Date.now() - this.startTime) / 60000); // minutes
            const timeSpentEl = document.getElementById('timeSpent');
            if (timeSpentEl) {
                timeSpentEl.textContent = `${this.timeSpent} min`;
            }
        }, 60000); // Update every minute
    }

    // Handle checklist changes
    handleChecklistChange(checkbox) {
        const section = checkbox.closest('.lesson-section');
        if (section) {
            // Add visual feedback
            checkbox.parentElement.style.backgroundColor = checkbox.checked ? 
                'var(--color-bg-3)' : 'var(--color-bg-1)';
        }
    }

    // Mark module as completed
    completeModule(moduleId = this.currentModule) {
        this.completedModules.add(moduleId);
        this.updateProgress();
        
        // Show completion feedback
        this.showCompletionFeedback(moduleId);
        
        // Move to next module if available
        this.nextModule();
    }

    // Show completion feedback
    showCompletionFeedback(moduleId) {
        const moduleData = this.modules.find(m => m.id === moduleId);
        if (!moduleData) return;

        // Create temporary notification
        const notification = document.createElement('div');
        notification.className = 'completion-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <h4>🎉 Module Completed!</h4>
                <p>Great job completing "${moduleData.title}"</p>
            </div>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--color-bg-3);
            border: 2px solid var(--color-success);
            padding: 16px;
            border-radius: 8px;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Tab functionality
    showTab(tabId, clickedTab = null) {
        const tabContainer = clickedTab ? clickedTab.closest('.pattern-tabs') : 
                            document.querySelector('.pattern-tabs');
        
        if (!tabContainer) return;

        // Handle tab buttons
        tabContainer.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        if (clickedTab) {
            clickedTab.classList.add('active');
        }

        // Handle tab content
        tabContainer.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const targetContent = tabContainer.querySelector(`#${tabId}`);
        if (targetContent) {
            targetContent.classList.add('active');
        }
    }

    // Modal functionality
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }
}

// Global functions for HTML event handlers
function startLearning() {
    if (window.app) {
        window.app.showModule('prerequisites');
    }
}

function nextModule() {
    if (window.app) {
        window.app.nextModule();
    }
}

function previousModule() {
    if (window.app) {
        window.app.previousModule();
    }
}

function completeModule() {
    if (window.app) {
        window.app.completeModule();
    }
}

// Copy code functionality
function copyCode(button) {
    const codeBlock = button.closest('.code-example').querySelector('code');
    if (!codeBlock) return;

    const textArea = document.createElement('textarea');
    textArea.value = codeBlock.textContent;
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
        button.textContent = '✓ Copied!';
        button.style.color = 'var(--color-success)';
        
        setTimeout(() => {
            button.textContent = '📋 Copy';
            button.style.color = '';
        }, 2000);
    } catch (err) {
        console.error('Copy failed:', err);
        button.textContent = '❌ Failed';
        setTimeout(() => {
            button.textContent = '📋 Copy';
        }, 2000);
    }
    
    document.body.removeChild(textArea);
}

// Quiz functionality
function checkAnswer(questionId, correctAnswer) {
    const selectedAnswer = document.querySelector(`input[name="${questionId}"]:checked`);
    const feedbackEl = document.getElementById(`${questionId}-feedback`);
    
    if (!feedbackEl) return;
    
    if (!selectedAnswer) {
        feedbackEl.textContent = 'Please select an answer first.';
        feedbackEl.className = 'quiz-feedback incorrect';
        feedbackEl.classList.remove('hidden');
        return;
    }
    
    const isCorrect = selectedAnswer.value === correctAnswer;
    
    feedbackEl.classList.remove('hidden');
    
    if (isCorrect) {
        feedbackEl.className = 'quiz-feedback correct';
        feedbackEl.textContent = '✓ Correct! Great job understanding the concept.';
    } else {
        feedbackEl.className = 'quiz-feedback incorrect';
        feedbackEl.textContent = `✗ Incorrect. The correct answer is "${correctAnswer}". Review the material and try again.`;
    }
}

// Interactive lab functionality
function runCode() {
    const codeEditor = document.getElementById('codeEditor');
    const output = document.getElementById('labOutput');
    
    if (!codeEditor || !output) return;
    
    const code = codeEditor.value;
    
    // Simulate code execution
    output.textContent = 'Running code...\n';
    
    setTimeout(() => {
        // Simulate different outputs based on code content
        if (code.includes('def process_chat_message')) {
            if (code.includes('sanitized_message') && code.includes('strip()')) {
                output.textContent = `Code executed successfully!

✓ Function defined correctly
✓ Input validation implemented
✓ Sanitization applied
✓ Response logic working

Test Cases:
- Input: "Hello there!" → Output: "Hello! How can I help you today?"
- Input: "I need help" → Output: "I'm here to assist you. What do you need help with?"
- Input: "Random message" → Output: "I understand you said: Random message"

Great work! Your chatbot function handles input securely.`;
            } else {
                output.textContent = `Code executed with warnings:

⚠️ Missing input sanitization
⚠️ No length validation
⚠️ Consider adding more security checks

Please review the security section and add proper input validation.`;
            }
        } else {
            output.textContent = `Syntax error: Function 'process_chat_message' not found.
Please implement the required function.`;
        }
    }, 1000);
}

function resetCode() {
    const codeEditor = document.getElementById('codeEditor');
    const output = document.getElementById('labOutput');
    
    if (codeEditor) {
        codeEditor.value = `def process_chat_message(message):
    # Your code here
    pass`;
    }
    
    if (output) {
        output.textContent = '';
    }
}

// Modal functions
function showModal(modalId) {
    if (window.app) {
        window.app.showModal(modalId);
    }
}

function closeModal(modalId) {
    if (window.app) {
        window.app.closeModal(modalId);
    }
}

// GitHub scaffold download (simulated)
function downloadScaffold() {
    const content = `# AI Chatbot Integration Project

This repository contains a complete scaffold for implementing AI chatbot integration in your application.

## Project Structure

\`\`\`
chatbot-integration-project/
├── README.md                    # Project documentation
├── requirements.txt             # Python dependencies
├── package.json                # Node.js dependencies
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore rules
├── docker-compose.yml          # Docker setup
├── src/
│   ├── api/                    # Backend API
│   │   ├── __init__.py
│   │   ├── app.py              # Main Flask application
│   │   ├── auth.py             # Authentication middleware
│   │   ├── chatbot.py          # Chatbot logic
│   │   └── models.py           # Database models
│   ├── frontend/               # Frontend interface
│   │   ├── index.html
│   │   ├── style.css
│   │   └── app.js
│   └── tests/                  # Test suite
│       ├── test_api.py
│       ├── test_auth.py
│       └── test_chatbot.py
├── docs/                       # Documentation
│   ├── API.md                  # API documentation
│   ├── SECURITY.md             # Security guidelines
│   └── DEPLOYMENT.md           # Deployment guide
└── scripts/                    # Utility scripts
    ├── setup.sh                # Setup script
    └── deploy.sh               # Deployment script
\`\`\`

## Quick Start

1. Clone this repository
2. Copy \`.env.example\` to \`.env\` and configure your environment variables
3. Run \`./scripts/setup.sh\` to install dependencies
4. Start development server with \`python src/api/app.py\`

## Security Features

- ✅ Input validation and sanitization
- ✅ JWT authentication
- ✅ Rate limiting
- ✅ SQL injection prevention
- ✅ XSS protection
- ✅ Environment variable configuration

## Next Steps

1. Complete the tutorial modules
2. Customize the chatbot logic in \`src/api/chatbot.py\`
3. Implement your specific business logic
4. Add comprehensive tests
5. Deploy using the provided deployment scripts

For detailed instructions, see the tutorial at: [Your Tutorial URL]
`;
    
    // Create and download file
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chatbot-integration-scaffold-README.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    // Show success message
    const notification = document.createElement('div');
    notification.innerHTML = '✓ Project scaffold downloaded successfully!';
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--color-bg-3);
        color: var(--color-success);
        padding: 12px 20px;
        border-radius: 8px;
        font-weight: bold;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
    
    closeModal('repoModal');
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the tutorial app
    window.app = new TutorialApp();
    
    // Handle keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Right Arrow: Next module
        if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowRight') {
            e.preventDefault();
            nextModule();
        }
        
        // Ctrl/Cmd + Left Arrow: Previous module
        if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowLeft') {
            e.preventDefault();
            previousModule();
        }
        
        // Escape: Close modals
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal:not(.hidden)').forEach(modal => {
                modal.classList.add('hidden');
                document.body.style.overflow = '';
            });
        }
    });
    
    // Add smooth scrolling for anchor links
    document.addEventListener('click', (e) => {
        if (e.target.matches('a[href^="#"]')) {
            e.preventDefault();
            const target = document.querySelector(e.target.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
    
    // Add loading feedback for buttons
    document.addEventListener('click', (e) => {
        if (e.target.matches('.btn') && !e.target.disabled) {
            const originalText = e.target.textContent;
            if (originalText.includes('Run') || originalText.includes('Check')) {
                e.target.style.opacity = '0.7';
                setTimeout(() => {
                    e.target.style.opacity = '';
                }, 500);
            }
        }
    });
});

// Export for potential external use
window.TutorialApp = TutorialApp;