// script.js
let compliments = [
    "Ты самая добрая!",
    "Ты невероятная!",
    "Ты вдохновляешь!",
    "Ты делаешь каждый день лучше!", 
    "Я благодарен тебе за всё"
];

function generate() {
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let randomText = compliments[Math.floor(Math.random() * compliments.length)];
    
    // Исправлено: вместо $(role) используем ${role}
    let message = `С 8 Марта, ${role} ${name}! ${randomText}`;
    document.getElementById("output").innerText = message;

    createConfetti();
}

function createConfetti() {
    for (let i = 0; i < 30; i++) {
        let conf = document.createElement("div");
        conf.className = "confetti"; // Исправлено: classname -> className
        conf.style.left = Math.random() * window.innerWidth + "px"; // Исправлено: stylle -> style
        conf.style.animationDuration = (Math.random() * 3 + 2) + "s";
        document.body.appendChild(conf);
    }
    
    // Удаляем конфетти через 5 секунд
    setTimeout(() => {
        let confetti = document.querySelectorAll('.confetti');
        confetti.forEach(conf => conf.remove());
    }, 5000);
}