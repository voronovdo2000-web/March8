let compliments = [
    "Ты самая добрая!",
    "Ты невероятная!",
    "Ты вдохновляешь!",
    "Ты делаешь каждый день лучше!",
    "Ты прекрасна!",
    "Ты словно весенний цветок!",
    "Твоя улыбка согревает сердце!",
    "Ты наполняешь мир светом!"
];

function generate() {
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let randomText = compliments[Math.floor(Math.random() * compliments.length)];
    
    if (name.trim() === "") {
        name = "дорогая";
    }
    
    let message = `🌸 С 8 Марта, ${role} ${name}! 🌸\n${randomText}`;
    document.getElementById("output").innerText = message;
    
    createConfetti();
}

function createConfetti() {
    // Удаляем старые конфетти
    let oldConfetti = document.querySelectorAll('.confetti');
    oldConfetti.forEach(conf => conf.remove());
    
    for(let i = 0; i < 50; i++) {
        let conf = document.createElement("div");
        conf.className = "confetti";
        
        // Рандомный цвет для конфетти
        let colors = ['#ffb3c6', '#ff9ebb', '#ff80a5', '#ffc2d1', '#ffd9e8', '#fcc0d0'];
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Рандомный размер
        let size = Math.random() * 15 + 8;
        conf.style.width = size + "px";
        conf.style.height = size + "px";
        
        // Рандомная форма
        if (Math.random() > 0.5) {
            conf.style.borderRadius = "0";
            conf.style.transform = "rotate(" + Math.random() * 45 + "deg)";
        }
        
        conf.style.left = Math.random() * 100 + "vw";
        conf.style.animationDuration = (Math.random() * 3 + 2) + "s";
        conf.style.animationDelay = Math.random() * 2 + "s";
        
        document.body.appendChild(conf);
        
        // Удаляем конфетти после анимации
        setTimeout(() => {
            if (conf && conf.parentNode) {
                conf.remove();
            }
        }, 5000);
    }
}

// Добавляем дополнительный эффект при загрузке страницы
window.addEventListener('load', function() {
    // Маленький сюрприз - несколько конфетти при загрузке
    setTimeout(() => {
        createConfetti();
    }, 500);
});