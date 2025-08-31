document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initFormValidation();
    initMobileMenu();
    initSmoothScrolling();
    initEventFiltering();
    initFormEnhancements();
});

function initNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
    if (currentPage === 'index.html' || currentPage === '') {
        const homeLink = document.querySelector('a[href="index.html"]');
        if (homeLink) homeLink.classList.add('active');
    }
}

function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('mobile-active');
            hamburger.classList.toggle('active');
            const spans = hamburger.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (hamburger.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(6px, 6px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(6px, -6px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
        const mobileLinks = document.querySelectorAll('.nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('mobile-active');
                hamburger.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            });
        });
    }
}

function initFormValidation() {
    const registrationForm = document.getElementById('registrationForm');
    const contactForm = document.getElementById('contactForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(event) {
            event.preventDefault();
            let isValid = true;
            clearErrorMessages();
            const fullName = document.getElementById('fullName');
            if (!validateName(fullName.value)) {
                showError('nameError', 'Please enter a valid full name (at least 2 words)');
                isValid = false;
            }
            const email = document.getElementById('email');
            if (!validateEmail(email.value)) {
                showError('emailError', 'Please enter a valid email address');
                isValid = false;
            }
            const phone = document.getElementById('phone');
            if (!validatePhone(phone.value)) {
                showError('phoneError', 'Please enter a valid 10-digit phone number');
                isValid = false;
            }
            const studentId = document.getElementById('studentId');
            if (!validateStudentId(studentId.value)) {
                showError('idError', 'Please enter a valid student ID');
                isValid = false;
            }
            const department = document.getElementById('department');
            if (department.value === '') {
                showError('deptError', 'Please select your department');
                isValid = false;
            }
            const year = document.getElementById('year');
            if (year.value === '') {
                showError('yearError', 'Please select your year of study');
                isValid = false;
            }
            const event = document.getElementById('event');
            if (event.value === '') {
                showError('eventError', 'Please select an event');
                isValid = false;
            }
            const terms = document.getElementById('terms');
            if (!terms.checked) {
                showError('termsError', 'You must agree to the terms and conditions');
                isValid = false;
            }
            if (isValid) {
                submitRegistrationForm(registrationForm);
            }
        });
    }
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            let isValid = true;
            clearErrorMessages();
            const contactName = document.getElementById('contactName');
            if (!validateName(contactName.value)) {
                showError('contactNameError', 'Please enter a valid name');
                isValid = false;
            }
            const contactEmail = document.getElementById('contactEmail');
            if (!validateEmail(contactEmail.value)) {
                showError('contactEmailError', 'Please enter a valid email address');
                isValid = false;
            }
            const subject = document.getElementById('subject');
            if (subject.value === '') {
                showError('subjectError', 'Please select a subject');
                isValid = false;
            }
            const message = document.getElementById('message');
            if (message.value.trim().length < 10) {
                showError('messageError', 'Please enter a message (at least 10 characters)');
                isValid = false;
            }
            if (isValid) {
                submitContactForm(contactForm);
            }
        });
    }
}

function validateName(name) {
    const namePattern = /^[a-zA-Z\s]{2,}$/;
    const words = name.trim().split(' ').filter(word => word.length > 0);
    return namePattern.test(name) && words.length >= 2;
}
function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}
function validatePhone(phone) {
    const phonePattern = /^[0-9]{10}$/;
    return phonePattern.test(phone.replace(/[\s\-\(\)]/g, ''));
}
function validateStudentId(studentId) {
    const idPattern = /^[a-zA-Z0-9]{5,15}$/;
    return idPattern.test(studentId);
}
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}
function clearErrorMessages() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });
}

function submitRegistrationForm(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Registering...';
    submitBtn.disabled = true;
    setTimeout(function() {
        showSuccessMessage('Registration successful! You will receive a confirmation email shortly.');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
}
function submitContactForm(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    setTimeout(function() {
        showSuccessMessage('Message sent successfully! We will get back to you within 24 hours.');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
}
function showSuccessMessage(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success';
    alert.textContent = message;
    const container = document.querySelector('.container');
    if (container) {
        container.insertBefore(alert, container.firstChild);
        setTimeout(function() {
            alert.remove();
        }, 5000);
    }
}

function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initEventFiltering() {
    if (!document.querySelector('.events-grid')) return;
    createEventFilters();
    const filterButtons = document.querySelectorAll('.filter-btn');
    const eventCards = document.querySelectorAll('.event-card');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const filterValue = this.getAttribute('data-filter');
            eventCards.forEach(card => {
                if (filterValue === 'all' || card.querySelector('.event-category').classList.contains(filterValue)) {
                    card.style.display = 'block';
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}
function createEventFilters() {
    const eventsSection = document.querySelector('.events-section .container');
    if (!eventsSection) return;
    const filterContainer = document.createElement('div');
    filterContainer.className = 'event-filters';
    filterContainer.innerHTML = `
        <div class="filter-buttons">
            <button class="filter-btn btn-secondary active" data-filter="all">All Events</button>
            <button class="filter-btn btn-secondary" data-filter="tech">Technical</button>
            <button class="filter-btn btn-secondary" data-filter="cultural">Cultural</button>
            <button class="filter-btn btn-secondary" data-filter="sports">Sports</button>
            <button class="filter-btn btn-secondary" data-filter="academic">Academic</button>
        </div>
    `;
    const eventsGrid = document.querySelector('.events-grid');
    eventsSection.insertBefore(filterContainer, eventsGrid);
}

function initFormEnhancements() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 10) value = value.slice(0, 10);
            if (value.length >= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
            } else if (value.length >= 3) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            }
            this.value = value;
        });
    });
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        const maxLength = textarea.getAttribute('maxlength') || 500;
        const counter = document.createElement('div');
        counter.className = 'char-counter';
        counter.textContent = `0 / ${maxLength}`;
        textarea.parentNode.insertBefore(counter, textarea.nextSibling);
        textarea.addEventListener('input', function() {
            const length = this.value.length;
            counter.textContent = `${length} / ${maxLength}`;
            if (length > maxLength * 0.9) {
                counter.style.color = '#e74c3c';
            } else {
                counter.style.color = '#6c757d';
            }
        });
    });
    const teamMembersField = document.getElementById('teamMembers');
    if (teamMembersField) {
        teamMembersField.addEventListener('input', function() {
            const lines = this.value.split('\n').length;
            if (lines > 3) {
                this.rows = Math.min(lines, 8);
            }
        });
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
function showLoader(element) {
    element.classList.add('loading');
}
function hideLoader(element) {
    element.classList.remove('loading');
}
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
