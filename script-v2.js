document.addEventListener('DOMContentLoaded', () => {
    // 🎧 تشغيل الموسيقى في كل صفحة (للتأكد من أنها لا تتوقف)
    const music = document.getElementById('background-music');
    if (music) {
        music.play().catch(error => {
            // قد تمنع المتصفحات التشغيل التلقائي. لإجبارها، يجب على المستخدم النقر مرة واحدة.
            console.log("Auto-play blocked, user must click to start music.");
        });
    }

    // ===========================================
    // 1. تأثير الترحيب البطيء (الصفحة الرئيسية)
    // ===========================================
    const arGreeting = document.getElementById('ar-greeting');
    const enGreeting = document.getElementById('en-greeting');

    if (arGreeting && enGreeting) {
        const arMessage = "مرحبًا يا أميرة قلبي";
        const enMessage = "Hello, My Heart's Princess";
        
        function typeText(element, message, delay) {
            return new Promise(resolve => {
                let i = 0;
                function typing() {
                    if (i < message.length) {
                        element.innerHTML += message.charAt(i);
                        i++;
                        setTimeout(typing, delay);
                    } else {
                        element.style.borderRight = 'none'; // إزالة مؤشر الكتابة
                        resolve();
                    }
                }
                typing();
            });
        }

        async function startGreetings() {
            // بدء الرسالة العربية
            await typeText(arGreeting, arMessage, 120); // أبطأ قليلاً (120ms)
            
            // بدء الرسالة الإنجليزية
            enGreeting.style.opacity = 1;
            await typeText(enGreeting, enMessage, 100);
        }

        startGreetings();
    }
});


// ===========================================
// 2. وظيفة الكتابة سطرًا سطرًا (صفحة الرسالة)
// ===========================================
function typeMessageByLine(messageArray, charDelay) {
    let lineIndex = 0;

    function typeLine() {
        if (lineIndex < messageArray.length) {
            const lineElement = document.getElementById(`line${lineIndex + 1}`);
            if (lineElement) {
                lineElement.style.opacity = 1;
                lineElement.style.borderRight = '2px solid rgba(255, 192, 203, 0.5)';

                let charIndex = 0;
                function typeChar() {
                    if (charIndex < messageArray[lineIndex].length) {
                        lineElement.innerHTML += messageArray[lineIndex].charAt(charIndex);
                        charIndex++;
                        setTimeout(typeChar, charDelay);
                    } else {
                        lineElement.style.borderRight = 'none';
                        lineIndex++;
                        // فترة انتظار بسيطة بين السطور
                        setTimeout(typeLine, 1000); 
                    }
                }
                typeChar();
            } else {
                // إذا انتهت السطور المحددة، أظهر التوقيع
                document.querySelector('.signature-v2').style.opacity = 1;
            }
        }
    }
    // البدء بعد فترة انتظار بسيطة
    setTimeout(typeLine, 1500); 
}


// ===========================================
// 3. تأثير مطر الكلمات (صفحة أحبك)
// ===========================================
function startLoveRain(numWords) {
    const container = document.getElementById('love-rain-container');
    if (!container) return;

    for (let i = 0; i < numWords; i++) {
        const word = document.createElement('span');
        word.textContent = 'أُحِبُكِ ❤️';
        word.className = 'love-rain-word';
        
        // تعيين موقع وسرعة عشوائية
        word.style.left = `${Math.random() * 100}vw`;
        word.style.animationDuration = `${Math.random() * 5 + 5}s`; // بين 5 إلى 10 ثواني
        word.style.animationDelay = `${Math.random() * 8}s`; 
        word.style.opacity = Math.random() * 0.5 + 0.5; // شفافية عشوائية
        
        container.appendChild(word);
    }
    
    // إضافة تنسيق الكلمات المتساقطة هنا لتبسيط style-v2.css
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fall {
            0% { transform: translateY(-100vh); opacity: 0; }
            5% { opacity: 0.8; }
            95% { opacity: 0.8; }
            100% { transform: translateY(100vh); opacity: 0; }
        }
        .love-rain-word {
            position: absolute;
            font-size: ${Math.random() * 1.5 + 1}em; /* حجم عشوائي */
            animation: fall linear infinite;
            pointer-events: none;
        }
    `;
    document.head.appendChild(style);
}

// ===========================================
// 4. تأثير المطر الحقيقي (صفحة لك أنتِ)
// ===========================================
function startRainEffect() {
    const canvas = document.getElementById('rain-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let drops = [];
    const maxDrops = 100;

    // كائن يمثل قطرة المطر
    function Drop() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.speed = Math.random() * 5 + 2;
        this.length = Math.random() * 15 + 5;
    }

    Drop.prototype.draw = function() {
        ctx.strokeStyle = 'rgba(174,194,224,0.7)'; // لون المطر
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y + this.length);
        ctx.stroke();
    };

    Drop.prototype.update = function() {
        this.y += this.speed;
        if (this.y > canvas.height) {
            this.y = -this.length;
            this.x = Math.random() * canvas.width;
        }
    };

    function initRain() {
        for (let i = 0; i < maxDrops; i++) {
            drops.push(new Drop());
        }
    }

    function animateRain() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < drops.length; i++) {
            drops[i].update();
            drops[i].draw();
        }
        requestAnimationFrame(animateRain);
    }
    
    initRain();
    animateRain();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}


// ===========================================
// 5. تأثير الورد والقلوب (الصفحة الرئيسية)
// ===========================================
(function() {
    const canvas = document.getElementById('love-petals-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    let state = 'petals'; // petals -> hearts -> both
    let startTime = Date.now();
    
    function Petal(isHeart) {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 8 + 5;
        this.speedY = Math.random() * 1.5 + 0.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.isHeart = isHeart;
        this.color = isHeart ? '#FF69B4' : '#FFC0CB';
    }

    Petal.prototype.draw = function() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        
        if (this.isHeart) {
            // رسم قلب بسيط
            ctx.fillText('❤️', this.x, this.y); // استخدام إيموجي القلب
        } else {
            // رسم دائرة تمثل بتلة ورد
            ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
    };

    Petal.prototype.update = function() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.y > canvas.height) {
            this.y = -this.size;
            this.x = Math.random() * canvas.width;
            this.isHeart = (state === 'hearts' || state === 'both');
            this.color = this.isHeart ? '#FF69B4' : '#FFC0CB';
        }
    };
    
    // إنشاء جسيمات البداية (ورد فقط)
    for (let i = 0; i < 50; i++) {
        particles.push(new Petal(false));
    }

    function animatePetals() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const elapsed = Date.now() - startTime;

        // تبديل حالة التأثير:
        if (elapsed > 10000 && elapsed < 20000) { // بعد 10 ثواني: قلوب
            state = 'hearts';
            if (particles.every(p => !p.isHeart)) {
                 particles.forEach(p => p.isHeart = true);
            }
        } else if (elapsed > 20000) { // بعد 20 ثانية: ورد وقلوب معاً
            state = 'both';
            if (particles.some(p => p.isHeart !== (Math.random() < 0.5))) {
                 particles.forEach(p => p.isHeart = (Math.random() < 0.5));
            }
        }
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
        }
        requestAnimationFrame(animatePetals);
    }
    animatePetals();
})();

