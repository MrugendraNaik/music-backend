console.log("✅ ACTIVE LOGIN.JS LOADED");

let currentTab = 'signin';
const API_BASE = "http://localhost:4000/api/auth";

// ================== TAB SWITCHING ==================
function switchTab(tab) {
    currentTab = tab;

    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const slider = document.getElementById('tabSlider');
    if (tab === 'signup') {
        slider.classList.add('signup');
    } else {
        slider.classList.remove('signup');
    }

    document.querySelectorAll('.form-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(tab + 'Section').classList.add('active');
}

// ================== SIGN IN (LOGIN) ==================
document.getElementById('signinForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    console.log("🔐 LOGIN CLICK DETECTED");

    const button = document.getElementById('signinBtn');
    const email = document.getElementById('signinEmail').value;
    const password = document.getElementById('signinPassword').value;

    if (!email || !password) return;

    button.classList.add('loading');
    button.textContent = 'Signing In...';
    button.disabled = true;

    try {
        console.log("🚀 FETCH LOGIN →", `${API_BASE}/login`);

        const res = await fetch(`${API_BASE}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        console.log("📥 LOGIN RESPONSE STATUS:", res.status);

        const data = await res.json();
        console.log("📦 LOGIN RESPONSE DATA:", data);

        if (res.status === 200) {
            localStorage.setItem("user", JSON.stringify(data));

            button.classList.remove('loading');
            button.classList.add('success');
            button.textContent = 'Welcome Back! 🎵';

            setTimeout(() => window.location.href = 'landing.html', 1200);
        } else {
            showError(button, data.msg || "Invalid credentials");
        }
    } catch (err) {
        console.log("❌ LOGIN ERROR:", err);
        showError(button, "Server Error");
    } finally {
        button.disabled = false;
    }
});

// ================== SIGN UP (REGISTER) ==================
document.getElementById('signupForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    console.log("✅ SIGNUP CLICK TRIGGERED");

    const button = document.getElementById('signupBtn');
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    console.log("🎯 USER INPUT:", { name, email, password });

    if (!name || !email || !password || !confirmPassword) return showError(button, 'Please fill all fields');
    if (password !== confirmPassword) return showError(button, 'Passwords do not match');
    if (password.length < 6) return showError(button, 'At least 6 characters');

    button.classList.add('loading');
    button.textContent = 'Creating Account...';
    button.disabled = true;

    try {
        console.log("🚀 SENDING FETCH →", `${API_BASE}/signup`);

        const res = await fetch(`${API_BASE}/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
        });

        console.log("📥 SIGNUP RESPONSE STATUS:", res.status);

        const data = await res.json();
        console.log("📦 SIGNUP RESPONSE DATA:", data);

        if (res.status === 200) {
            localStorage.setItem("user", JSON.stringify(data));

            button.classList.remove('loading');
            button.classList.add('success');
            button.textContent = 'Account Created! 🎉';

            setTimeout(() => window.location.href = 'landing.html', 1200);
        } else {
            showError(button, data.msg || "Signup failed");
        }
    } catch (err) {
        console.log("❌ SIGNUP ERROR:", err);
        showError(button, "Server Error");
    } finally {
        button.disabled = false;
    }
});

// ================== ERROR UI HANDLER ==================
function showError(button, message) {
    const originalText = button.textContent;
    button.classList.remove('loading');
    button.classList.add('error');
    button.textContent = message;

    setTimeout(() => {
        button.classList.remove('error');
        button.textContent = originalText;
    }, 2000);
}

// ================== INPUT VALIDATION VISUAL FEEDBACK ==================
document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('blur', function () {
        if (this.type === 'email' && this.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            this.style.borderColor = emailRegex.test(this.value) ? '#16a34a' : '#ef4444';
        }
        if (this.id === 'confirmPassword' && this.value) {
            const password = document.getElementById('signupPassword').value;
            this.style.borderColor = this.value === password ? '#16a34a' : '#ef4444';
        }
    });
    input.addEventListener('input', function () {
        this.style.borderColor = 'rgba(255, 255, 255, 0.15)';
    });
});

// ================== ENTER KEY NAVIGATION ==================
document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.matches('.form-input')) {
        e.preventDefault();
        const form = e.target.closest('form');
        const inputs = Array.from(form.querySelectorAll('.form-input'));
        const currentIndex = inputs.indexOf(e.target);

        if (currentIndex < inputs.length - 1) {
            inputs[currentIndex + 1].focus();
        } else {
            form.dispatchEvent(new Event('submit'));
        }
    }
});

// ================== BACKGROUND PARTICLES ==================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particlesContainer.appendChild(particle);
    }
}
window.addEventListener('load', createParticles);
