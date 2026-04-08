// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initFloatingHearts();
    initCountdown();
    initAnimations();
});

// Floating Hearts Generator
function initFloatingHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const hearts = ['💖', '💕', '💓', '💗', '💘', '💝', '💞'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'fixed';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.opacity = Math.random() * 0.7 + 0.3;
        heart.style.animation = `floatHearts ${Math.random() * 6 + 4}s ease-in-out infinite ${Math.random() * 2}s, sparkle ${Math.random() * 3 + 2}s ease-in-out infinite`;
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '999';
        
        heartsContainer.appendChild(heart);
    }
}

// Modal Functions
function openLetter() {
    const modal = document.getElementById('loveModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeLetter() {
    const modal = document.getElementById('loveModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function scrollToMemories() {
    document.getElementById('memories').scrollIntoView({
        behavior: 'smooth'
    });
}

// Memory Popup Functions
function openMemory(text) {
    const popup = document.getElementById('memoryPopup');
    const memoryText = document.getElementById('memoryText');
    
    memoryText.textContent = text;
    popup.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeMemoryPopup() {
    const popup = document.getElementById('memoryPopup');
    popup.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Sweet Alert Function
function showSweetAlert() {
    const messages = [
        "Every day with you is a blessing I don't take for granted 💖",
        "You're the reason I believe in love at first sight... and every sight after 💫",
        "My favorite place is wherever you are 🏡",
        "You make my heart skip a beat every time I see you 💓",
        "I fall in love with you more every single day 🌸"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Create a sweet alert element
    const alert = document.createElement('div');
    alert.style.position = 'fixed';
    alert.style.top = '50%';
    alert.style.left = '50%';
    alert.style.transform = 'translate(-50%, -50%)';
    alert.style.background = 'rgba(255, 255, 255, 0.95)';
    alert.style.padding = '2rem';
    alert.style.borderRadius = '20px';
    alert.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
    alert.style.zIndex = '1000';
    alert.style.backdropFilter = 'blur(20px)';
    alert.style.border = '2px solid #ff758c';
    alert.style.textAlign = 'center';
    alert.style.fontSize = '1.2rem';
    alert.style.color = '#ff758c';
    alert.style.fontWeight = '600';
    alert.innerHTML = randomMessage + '<br><button style="margin-top: 1rem; padding: 0.5rem 1.5rem; background: #ff758c; color: white; border: none; border-radius: 25px; cursor: pointer;">💖</button>';
    
    document.body.appendChild(alert);
    
    // Add click event to close
    alert.querySelector('button').addEventListener('click', function() {
        document.body.removeChild(alert);
    });
}

// Countdown Timer
function initCountdown() {
    const countdownElement = document.getElementById('countdown');
    
    function updateCountdown() {
        const now = new Date();
        const nextMonth = new Date(now);
        
        // Set to next month's 8th (monthsary date)
        nextMonth.setMonth(now.getMonth() + 1);
        nextMonth.setDate(8);
        nextMonth.setHours(0, 0, 0, 0);
        
        const timeRemaining = nextMonth - now;
        
        const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
        
        countdownElement.innerHTML = `
            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">Until Our Next Monthsary 💙</div>
            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <div>${days} Days</div>
                <div>${hours} Hours</div>
                <div>${minutes} Minutes</div>
                <div>${seconds} Seconds</div>
            </div>
        `;
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Scroll Animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Animate sections on scroll
    document.querySelectorAll('.stat-card, .memory-card, .timeline-card, .reason-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    const loveModal = document.getElementById('loveModal');
    const memoryPopup = document.getElementById('memoryPopup');
    
    if (e.target === loveModal) closeLetter();
    if (e.target === memoryPopup) closeMemoryPopup();
});

// Keyboard escape to close modals
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLetter();
        closeMemoryPopup();
    }
});
