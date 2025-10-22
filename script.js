// DOM Elements
// Inject floating theme toggle and persist preference
(() => {
    function setInitialTheme() {
        const stored = localStorage.getItem('darkMode');
        if (stored === 'true') document.body.classList.add('dark-mode');
    }
    function ensureToggle() {
        if (document.querySelector('.theme-toggle')) return;
        const btn = document.createElement('button');
        btn.className = 'theme-toggle';
        btn.setAttribute('aria-label', 'Toggle color mode');
        btn.innerHTML = document.body.classList.contains('dark-mode')
            ? '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="white" stroke-width="1.5"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4" stroke="white" stroke-width="1.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="white" stroke-width="1.5"/></svg>';
        btn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDark);
            btn.innerHTML = isDark
                ? '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="white" stroke-width="1.5"/></svg>'
                : '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4" stroke="white" stroke-width="1.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="white" stroke-width="1.5"/></svg>';
        });
        document.body.appendChild(btn);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { setInitialTheme(); ensureToggle(); });
    } else {
        setInitialTheme(); ensureToggle();
    }
})();
const loginOption = document.getElementById('login-option');
const registerOption = document.getElementById('register-option');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const studentOption = document.getElementById('student-option');
const counselorOption = document.getElementById('counselor-option');
const studentRegForm = document.getElementById('studentRegForm');
const counselorRegForm = document.getElementById('counselorRegForm');
const loginFormEl = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');
const studentRegMessage = document.getElementById('studentRegMessage');
const counselorRegMessage = document.getElementById('counselorRegMessage');

// Database simulation (localStorage)
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));
}

if (!localStorage.getItem('counselors')) {
    localStorage.setItem('counselors', JSON.stringify([]));
}

// Admin credentials (hardcoded)
const admin = {
    name: 'Aditya',
    password: '123456',
    type: 'admin'
};

// Event Listeners for Auth Options
loginOption.addEventListener('click', () => {
    loginOption.classList.add('active');
    registerOption.classList.remove('active');
    loginForm.classList.remove('hidden');
    registerForm.classList.add('hidden');
});

registerOption.addEventListener('click', () => {
    registerOption.classList.add('active');
    loginOption.classList.remove('active');
    registerForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
});

// Event Listeners for Registration Options
studentOption.addEventListener('click', () => {
    studentOption.classList.add('active');
    counselorOption.classList.remove('active');
    studentRegForm.classList.remove('hidden');
    counselorRegForm.classList.add('hidden');
});

counselorOption.addEventListener('click', () => {
    counselorOption.classList.add('active');
    studentOption.classList.remove('active');
    counselorRegForm.classList.remove('hidden');
    studentRegForm.classList.add('hidden');
});

// Student Registration Form Submission
studentRegForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('studentName').value;
    const email = document.getElementById('studentEmail').value;
    const password = document.getElementById('studentPassword').value;
    const confirmPassword = document.getElementById('studentConfirmPassword').value;
    const qualification = document.getElementById('studentQualification').value;
    
    // Validate passwords match
    if (password !== confirmPassword) {
        studentRegMessage.textContent = 'Passwords do not match!';
        return;
    }
    
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('users'));
    if (users.some(user => user.name === name)) {
        studentRegMessage.textContent = 'User with this name already exists!';
        return;
    }
    
    // Add new student user
    const newUser = {
        name,
        email,
        password,
        qualification,
        type: 'student',
        createdAt: Date.now()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    studentRegMessage.textContent = 'Registration successful! You can now login.';
    studentRegMessage.classList.add('success');
    
    // Reset form
    studentRegForm.reset();
    
    // Switch to login form after 2 seconds
    setTimeout(() => {
        loginOption.click();
        studentRegMessage.textContent = '';
        studentRegMessage.classList.remove('success');
    }, 2000);
});

// Counselor Registration Form Submission
counselorRegForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('counselorName').value;
    const email = document.getElementById('counselorEmail').value;
    const password = document.getElementById('counselorPassword').value;
    const confirmPassword = document.getElementById('counselorConfirmPassword').value;
    const resumeInput = document.getElementById('counselorResume');
    
    // Validate passwords match
    if (password !== confirmPassword) {
        counselorRegMessage.textContent = 'Passwords do not match!';
        return;
    }
    
    // Check if counselor already exists
    const counselors = JSON.parse(localStorage.getItem('counselors'));
    if (counselors.some(counselor => counselor.name === name)) {
        counselorRegMessage.textContent = 'Counselor with this name already exists!';
        return;
    }
    
    // Handle resume file
    if (resumeInput.files.length === 0) {
        counselorRegMessage.textContent = 'Please upload your resume!';
        return;
    }
    
    const resumeFile = resumeInput.files[0];
    const reader = new FileReader();
    
    reader.onload = function(fileEvent) {
        // Add new counselor
        const newCounselor = {
            name,
            email,
            password,
            resumeData: fileEvent.target.result,
            resumeName: resumeFile.name,
            approved: false,
            type: 'counselor',
            createdAt: Date.now()
        };
        
        counselors.push(newCounselor);
        localStorage.setItem('counselors', JSON.stringify(counselors));
        
        counselorRegMessage.textContent = 'Registration successful! Please wait for admin approval before logging in.';
        counselorRegMessage.classList.add('success');
        
        // Reset form
        counselorRegForm.reset();
        
        // Switch to login form after 3 seconds
        setTimeout(() => {
            loginOption.click();
            counselorRegMessage.textContent = '';
            counselorRegMessage.classList.remove('success');
        }, 3000);
    };
    
    reader.readAsDataURL(resumeFile);
});

// Login Form Submission
loginFormEl.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('loginName').value;
    const password = document.getElementById('loginPassword').value;
    
    // Clear any existing chat session data
    sessionStorage.removeItem('currentChatAppointment');
    localStorage.setItem('chatVisible', 'false');
    
    // Check if admin
    if (name === admin.name && password === admin.password) {
        // Store admin session
        sessionStorage.setItem('currentUser', JSON.stringify(admin));
        window.location.href = 'admin-dashboard.html';
        return;
    }
    
    // Check if student
    const users = JSON.parse(localStorage.getItem('users'));
    const student = users.find(user => user.name === name && user.password === password);
    
    if (student) {
        // Store student session
        sessionStorage.setItem('currentUser', JSON.stringify(student));
        window.location.href = 'student-dashboard.html';
        return;
    }
    
    // Check if counselor
    const counselors = JSON.parse(localStorage.getItem('counselors'));
    const counselor = counselors.find(c => c.name === name && c.password === password);
    
    if (counselor) {
        if (counselor.approved) {
            // Store counselor session
            sessionStorage.setItem('currentUser', JSON.stringify(counselor));
            window.location.href = 'counselor-dashboard.html';
        } else {
            loginMessage.textContent = 'Your account is pending approval by admin. Please try again later.';
        }
        return;
    }
    
    // If no match found
    loginMessage.textContent = 'Invalid username or password!';
});