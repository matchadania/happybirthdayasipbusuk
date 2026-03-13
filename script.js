function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.style.display = 'none';
    });

    // Show the selected page
    document.getElementById(pageId).style.display = 'block';

    // Update active button
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find the button that was clicked and make it active
    event.currentTarget.classList.add('active');
}

// Add this to the bottom of your script.js
const balloonContainer = document.getElementById('balloon-container');
const winMessage = document.getElementById('game-win');
let balloonsPopped = 0;
const totalBalloons = 6;

function createBalloons() {
    balloonContainer.innerHTML = ''; // Clear old balloons
    balloonsPopped = 0;
    winMessage.classList.add('hidden');

    for (let i = 0; i < totalBalloons; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        // Random colors for balloons
        const colors = ['#ff4d6d', '#ff758f', '#ff8fa3', '#ffb3c1', '#fb6f92'];
        balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        balloon.addEventListener('click', function() {
            if (!balloon.classList.contains('pop')) {
                balloon.classList.add('pop');
                balloonsPopped++;
                checkWin();
            }
        });
        balloonContainer.appendChild(balloon);
    }
}

function checkWin() {
    if (balloonsPopped === totalBalloons) {
        setTimeout(() => {
            winMessage.classList.remove('hidden');
            balloonContainer.innerHTML = '🎉✨🎊';
        }, 500);
    }
}

// Update your existing showPage function to trigger createBalloons
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');
    document.getElementById(pageId).style.display = 'block';

    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');

    // NEW: If the game page is opened, reset the balloons
    if (pageId === 'game') {
        createBalloons();
    }
}