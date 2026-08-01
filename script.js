// ======================
// Lấy phần tử
// ======================

const typing = document.getElementById("typing");
const play = document.getElementById("play");
const gift = document.getElementById("gift");
const msg = document.getElementById("msg");
const bgm = document.getElementById("bgm");

const cakeBox = document.getElementById("cakeBox");
const giftBox = document.getElementById("giftBox");
const micBtn = document.getElementById("micBtn");

// ======================
// Hiệu ứng gõ chữ
// ======================

const text =
"Chúc em luôn hạnh phúc, bình an và luôn nở nụ cười. Cảm ơn em đã xuất hiện trong cuộc đời anh. ❤️";

let index = 0;

function typeWriter() {

    if (index < text.length) {

        typing.textContent += text.charAt(index);

        index++;

        setTimeout(typeWriter, 45);

    }

}

typeWriter();

// ======================
// Tim bay liên tục
// ======================

setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.bottom = "-30px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);

}, 250);

// ======================
// Hoa rơi
// ======================

setInterval(() => {

    const flower = document.createElement("div");

    flower.className = "petal";

    flower.innerHTML = "🌸";

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.top = "-20px";

    document.body.appendChild(flower);

    setTimeout(() => flower.remove(), 8000);

}, 500);

// ======================
// Bắt đầu
// ======================

play.addEventListener("click", () => {

    bgm.play().catch(() => {});

    cakeBox.classList.add("show");

});

// ======================
// Mở quà
// ======================

gift.addEventListener("click", () => {

    giftBox.classList.add("open");

    createHearts();

    createBalloons();

    msg.innerHTML = `
        <h2>
    💌 Anh yêu em rất nhiều!<br><br>

    Cảm ơn em vì đã đến bên anh.<br><br>

    Cảm ơn em vì đã cho anh biết thế nào là hạnh phúc.<br><br>

    Anh mong từ sinh nhật này đến thật nhiều sinh nhật sau nữa...<br><br>

    Người cùng em thổi nến, cắt bánh và chúc mừng vẫn sẽ là anh. ❤️<br><br>

    Happy Birthday, Thannh Vân! 🎂💕❤️
</h2>
    `;

});

// ======================
// Micro
// ======================

let analyser;
let dataArray;
let audioContext;

micBtn.addEventListener("click", async () => {

    try {

        const stream = await navigator.mediaDevices.getUserMedia({
            audio: true
        });

        audioContext = new AudioContext();

        analyser = audioContext.createAnalyser();

        const microphone = audioContext.createMediaStreamSource(stream);

        microphone.connect(analyser);

        analyser.fftSize = 256;

        dataArray = new Uint8Array(analyser.frequencyBinCount);

        detectBlow();

    } catch {

        alert("Không thể sử dụng Micro.");

    }

});

// ======================
// Phát hiện thổi
// ======================

function detectBlow() {

    analyser.getByteFrequencyData(dataArray);

    let sum = 0;

    for (let i = 0; i < dataArray.length; i++) {

        sum += dataArray[i];

    }

    const volume = sum / dataArray.length;

    if (volume > 40) {

        document.querySelectorAll(".flame").forEach(flame => {

            flame.classList.add("off");

        });

        msg.innerHTML = `
            <h2>
                🎉 Chúc mừng sinh nhật Thannh Vân ❤️
            </h2>
        `;

        launchFireworks();

        setTimeout(() => {

            cakeBox.classList.remove("show");

        }, 3000);

        return;

    }

    requestAnimationFrame(detectBlow);

}

// ======================
// Pháo hoa
// ======================

function launchFireworks() {

    for (let i = 0; i < 120; i++) {

        const fire = document.createElement("div");

        fire.className = "fire";

        fire.innerHTML = ["🎆", "✨", "💖"][i % 3];

        fire.style.left = Math.random() * 100 + "vw";

        fire.style.top = Math.random() * 100 + "vh";

        document.body.appendChild(fire);

        setTimeout(() => fire.remove(), 1200);

    }

}

// ======================
// Tim khi mở quà
// ======================

function createHearts() {

    for (let i = 0; i < 40; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "❤️";

        heart.style.left = "50%";

        heart.style.top = "60%";

        document.body.appendChild(heart);

        const x = (Math.random() - 0.5) * 600;

        const y = -Math.random() * 500;

        heart.animate([
            {
                transform: "translate(0,0) scale(1)",
                opacity: 1
            },
            {
                transform: `translate(${x}px,${y}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 3000,
            easing: "ease-out"
        });

        setTimeout(() => heart.remove(), 3000);

    }

}

// ======================
// Bong bóng
// ======================

function createBalloons() {

    for (let i = 0; i < 20; i++) {

        const balloon = document.createElement("div");

        balloon.innerHTML = "🎈";

        balloon.style.position = "fixed";

        balloon.style.left = Math.random() * 100 + "vw";

        balloon.style.bottom = "-60px";

        balloon.style.fontSize = "40px";

        document.body.appendChild(balloon);

        balloon.animate([
            {
                transform: "translateY(0)"
            },
            {
                transform: "translateY(-120vh)"
            }
        ], {
            duration: 6000
        });

        setTimeout(() => balloon.remove(), 6000);

    }

}