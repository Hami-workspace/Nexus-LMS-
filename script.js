// ==========================================================================
// COURSE DATA
// ==========================================================================
const courses = [
    { id: 1, title: 'Digital Marketing', icon: 'fas fa-bullhorn', desc: 'Master SEO, SEM, and social media strategies to grow any business.' },
    { id: 2, title: 'SEO Mastery', icon: 'fas fa-search-dollar', desc: 'Rank websites on Google page 1 with advanced off-page & on-page SEO.' },
    { id: 3, title: 'Ecommerce', icon: 'fas fa-shopping-cart', desc: 'Build and scale profitable eCommerce stores on Shopify & WooCommerce.' },
    { id: 4, title: 'Amazon VA', icon: 'fab fa-amazon', desc: 'Become a Virtual Assistant and manage Amazon FBA wholesale & private label.' },
    { id: 5, title: 'Web Development', icon: 'fas fa-code', desc: 'Learn HTML, CSS, JavaScript, React, and Node.js to build stunning web apps.' },
    { id: 6, title: 'Cyber Security', icon: 'fas fa-shield-alt', desc: 'Protect systems & networks from digital attacks and become an ethical hacker.' },
    { id: 7, title: 'Prompt Engineering', icon: 'fas fa-robot', desc: 'Master AI. Learn how to write effective prompts for ChatGPT, Midjourney, etc.' },
    { id: 8, title: 'App Development', icon: 'fas fa-mobile-alt', desc: 'Build cross-platform mobile applications for iOS and Android.' },
    { id: 9, title: 'Game Development', icon: 'fas fa-gamepad', desc: 'Design and develop immersive 2D and 3D games using modern engines.' },
    { id: 10, title: 'Basic Coding', icon: 'fas fa-terminal', desc: 'Start your programming journey with Python, C++, and fundamental logic.' },
    { id: 11, title: 'Youtube Automation', icon: 'fab fa-youtube', desc: 'Create faceless YouTube channels that generate passive income automatically.' },
    { id: 12, title: 'Video Editing', icon: 'fas fa-film', desc: 'Edit professional videos using Premiere Pro, After Effects, and CapCut.' }
];

// ==========================================================================
// STATE MANAGEMENT & ROUTING
// ==========================================================================
let currentUser = null; // null means not logged in
let selectedCourseTitle = '';

// DOM Elements
const views = {
    auth: document.getElementById('auth-view'),
    dashboard: document.getElementById('dashboard-view'),
    enrollment: document.getElementById('enrollment-view'),
    schedule: document.getElementById('schedule-view'),
    quizzes: document.getElementById('quizzes-view'),
    assignments: document.getElementById('assignments-view'),
    services: document.getElementById('services-view')
};

function switchView(viewName) {
    // Hide all
    Object.values(views).forEach(el => {
        el.classList.remove('active-view');
        el.classList.add('hidden-view');
    });
    // Show target
    views[viewName].classList.remove('hidden-view');
    views[viewName].classList.add('active-view');

    // Scroll to top
    window.scrollTo(0, 0);
}

// ==========================================================================
// NOTIFICATIONS
// ==========================================================================
const toast = document.getElementById('notification-toast');
const toastMsg = document.getElementById('toast-message');

function showNotification(message) {
    toastMsg.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Restricted Tabs Logic
document.querySelectorAll('.restricted').forEach(tab => {
    tab.addEventListener('click', (e) => {
        e.preventDefault();

        // Prevent action if not logged in
        if (!currentUser) {
            showNotification('Please login to access this feature');
            return;
        }

        const targetView = tab.getAttribute('data-target');

        // Always allow student services if enrolled, but check enrollment
        if (!currentUser.enrolledCourse) {
            showNotification('Please Enroll in the Course First');
            return;
        }

        // If enrolled, generate dynamic content and show view
        if (targetView === 'schedule-view') generateSchedule();
        if (targetView === 'quizzes-view') generateQuizzes();
        if (targetView === 'assignments-view') generateAssignments();

        // Update dynamic titles
        document.querySelectorAll('.dynamic-course-title').forEach(el => {
            el.textContent = currentUser.enrolledCourse.title;
        });

        switchView(targetView.replace('-view', ''));
    });
});

// Common Back Button Logic
document.querySelectorAll('.back-to-dash').forEach(btn => {
    btn.addEventListener('click', () => {
        switchView('dashboard');
    });
});
// Handle Close Modal
document.querySelector('.close-modal-btn').addEventListener('click', () => {
    successModal.classList.add('hidden');
    enrollmentForm.reset();
    switchView('dashboard');
});

// ==========================================================================
// AUTHENTICATION LOGIC
// ==========================================================================
const authTabs = document.querySelectorAll('.auth-tab');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const userGreeting = document.getElementById('user-greeting');
const logoutBtn = document.getElementById('logout-btn');

// Toggle Login / Signup forms
authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        authTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        if (tab.dataset.target === 'login') {
            loginForm.classList.remove('hidden');
            signupForm.classList.add('hidden');
        } else {
            loginForm.classList.add('hidden');
            signupForm.classList.remove('hidden');
        }
    });
});

// Handle Login Form
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;

    // Mock login logic
    loginUser(email.split('@')[0]);
});

// Handle Google Login Mock
document.querySelector('.btn-google').addEventListener('click', () => {
    loginUser('Google User');
});

// Handle Signup Form
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;

    // Switch to login tab automatically to simulate flow
    authTabs[0].click();
    showNotification('Account created successfully! Please login.');
});

function loginUser(name) {
    currentUser = { name: name };
    userGreeting.textContent = `Hello, ${name}`;
    userGreeting.classList.remove('hidden');
    logoutBtn.classList.remove('hidden');

    // Initialize Dashboard
    renderCourses();
    switchView('dashboard');
}

// Logout
logoutBtn.addEventListener('click', () => {
    currentUser = null;
    userGreeting.classList.add('hidden');
    logoutBtn.classList.add('hidden');
    loginForm.reset();
    signupForm.reset();
    switchView('auth');
});


// ==========================================================================
// DASHBOARD & COURSES LOGIC
// ==========================================================================
const courseGrid = document.getElementById('course-grid');

function renderCourses() {
    courseGrid.innerHTML = '';
    courses.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <div class="course-icon">
                <i class="${course.icon}"></i>
            </div>
            <h3>${course.title}</h3>
            <p>${course.desc}</p>
            <button class="btn" onclick="startEnrollment('${course.title}')">
                Enroll <i class="fas fa-arrow-right"></i>
            </button>
        `;
        courseGrid.appendChild(card);
    });
}

// ==========================================================================
// ENROLLMENT LOGIC
// ==========================================================================
const enrollmentCourseTitle = document.getElementById('enrollment-course-title');
const enrollmentForm = document.getElementById('enrollment-form');
const successModal = document.getElementById('success-modal');

// Called when clicking "Enroll" on a course card
window.startEnrollment = function (courseTitle) {
    selectedCourseTitle = courseTitle;
    enrollmentCourseTitle.textContent = courseTitle;
    switchView('enrollment');
    // Pre-fill name if logged in
    if (currentUser && currentUser.name !== 'Google User') {
        document.getElementById('enroll-name').value = currentUser.name;
    }
};

// Handle Back Button
/* Back button logic handled centrally above now */

// Handle Enrollment Submit
enrollmentForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Process Enrollment
    const enrolledDetails = {
        title: selectedCourseTitle,
        dateEnrolled: new Date().toLocaleDateString()
    };

    if (currentUser) {
        currentUser.enrolledCourse = enrolledDetails;
    }

    // Show success modal
    successModal.classList.remove('hidden');
});

// Handle Close Modal
/* Modal close logic handled centrally above now */

// INITIALIZATION
// Check if already logged in (Mock handling, in real app check localStorage or API)
if (!currentUser) {
    switchView('auth');
}

// ==========================================================================
// DYNAMIC CONTENT GENERATORS
// ==========================================================================

function generateSchedule() {
    const container = document.getElementById('schedule-container');
    const course = currentUser.enrolledCourse.title;

    const scheduleData = [
        { day: 'Monday', time: '10:00 AM - 12:00 PM', topic: `Introduction to ${course}` },
        { day: 'Wednesday', time: '02:00 PM - 04:00 PM', topic: `Core Concepts of ${course}` },
        { day: 'Friday', time: '11:00 AM - 01:00 PM', topic: `Practical Session: ${course}` },
        { day: 'Saturday', time: '08:00 PM - 09:30 PM', topic: `Live Q&A / Doubt Clearing` }
    ];

    container.innerHTML = scheduleData.map(item => `
        <div class="schedule-row">
            <span class="day-col">${item.day}</span>
            <span class="time-col"><i class="far fa-clock"></i> ${item.time}</span>
            <span class="topic-col">${item.topic}</span>
        </div>
    `).join('');
}

function generateQuizzes() {
    const container = document.getElementById('quizzes-container');
    const course = currentUser.enrolledCourse.title;

    container.innerHTML = `
        <div class="info-card">
            <div class="info-details">
                <h3>Module 1: ${course} Basics Quiz</h3>
                <p>Test your knowledge on the fundamental concepts discussed in the first week.</p>
                <div class="info-meta">
                    <span><i class="far fa-clock"></i> 30 mins</span>
                    <span><i class="fas fa-question-circle"></i> 15 Questions</span>
                </div>
            </div>
            <button class="btn btn-outline" onclick="showNotification('Quiz started!')">Start Quiz <i class="fas fa-play"></i></button>
        </div>
    `;
}

function generateAssignments() {
    const container = document.getElementById('assignments-container');
    const course = currentUser.enrolledCourse.title;

    container.innerHTML = `
        <div class="info-card">
            <div class="info-details">
                <h3>Project: ${course} Case Study</h3>
                <p>Analyze a real-world scenario and apply the principles learned in this course.</p>
                <div class="info-meta">
                    <span><i class="far fa-calendar-times"></i> Due: Next Friday</span>
                    <span><i class="fas fa-star"></i> 50 Points</span>
                </div>
            </div>
            <button class="btn btn-outline" onclick="showNotification('Assignment prompt opened!')">View Details <i class="fas fa-paperclip"></i></button>
        </div>
    `;
}

// ==========================================================================
// STUDENT SERVICES LOGIC
// ==========================================================================
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const action = e.target.getAttribute('data-action');
        switch (action) {
            case 'certificate':
                showNotification(`Certificate requested for ${currentUser.enrolledCourse.title}. You'll receive it via email.`);
                break;
            case 'tutor':
                showNotification(`Tutor message window opened for ${currentUser.enrolledCourse.title}.`);
                break;
            case 'support':
                showNotification('Support ticket #7291 opened. An agent will contact you soon.');
                break;
            case 'materials':
                showNotification(`Extra materials for ${currentUser.enrolledCourse.title} sent to your email.`);
                break;
        }
    });
});
