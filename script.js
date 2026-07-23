const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

// YES Button
yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
    <div style="
        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:center;
        height:100vh;
        background:linear-gradient(135deg,#ff9a9e,#fad0c4);
        font-family:Arial;
        text-align:center;
        color:white;">

       <h1 style="
font-size:50px;
font-family:'Poppins';
font-weight:700;
text-shadow:2px 2px 10px #ff1493;">
🥰 You Said YES! ❤️
</h1>
        <h2>Now let's plan our first date... 🌹</h2>

        <button onclick="showPlan('coffee')" style="
            padding:15px 30px;
            margin:10px;
            font-size:18px;
            border:none;
            border-radius:10px;
            cursor:pointer;">
            ☕ Coffee Date
        </button>

        <button onclick="showPlan('tankbund')" style="
            padding:15px 30px;
            margin:10px;
            font-size:18px;
            border:none;
            border-radius:10px;
            cursor:pointer;">
            🌅 Tank Bund Walk
        </button>

        <button onclick="showPlan('movie')" style="
            padding:15px 30px;
            margin:10px;
            font-size:18px;
            border:none;
            border-radius:10px;
            cursor:pointer;">
            🎬 Movie Date
        </button>

        <button onclick="showPlan('dinner')" style="
            padding:15px 30px;
            margin:10px;
            font-size:18px;
            border:none;
            border-radius:10px;
            cursor:pointer;">
            🍽️ Dinner Date
        </button>

    </div>`;
});

// Show Date Plan
function showPlan(plan) {

    let message = "";

    if(plan === "coffee"){
        message = `
        <h1>☕ Coffee Date ❤️</h1>
        <p>Let's meet at a cozy café, enjoy our favorite coffee, talk for hours,
        and get to know each other better. 😊</p>`;
    }

    if(plan === "tankbund"){
        message = `
        <h1>🌅 Tank Bund Walk ❤️</h1>
        <p>Let's take a peaceful walk at Tank Bund, enjoy the lake view,
        click some cute pictures, and watch the sunset together. 🌇</p>`;
    }

    if(plan === "movie"){
        message = `
        <h1>🎬 Movie Date ❤️</h1>
        <p>We'll watch a movie together, share popcorn 🍿,
        laugh, and make beautiful memories. 🥰</p>`;
    }

    if(plan === "dinner"){
        message = `
        <h1>🍽️ Dinner Date ❤️</h1>
        <p>Let's have a wonderful dinner together, enjoy good food,
        and celebrate our first date. 🌹</p>`;
    }

    document.body.innerHTML = `
    <div style="
        display:flex;
        flex-direction:column;
        justify-content:center;
        align-items:center;
        height:100vh;
        background:#ffe6f0;
        font-family:Arial;
        text-align:center;
        padding:20px;">

        ${message}

        <h2>💖 I'm really excited to spend time with you! 💖</h2>

        <div style="font-size:80px;">🥰🌹❤️✨</div>

        <button onclick="finalSurprise()" style="
            margin-top:25px;
            padding:15px 35px;
            font-size:20px;
            border:none;
            border-radius:30px;
            background:#ff1493;
            color:white;
            cursor:pointer;
            box-shadow:0 8px 20px rgba(255,20,147,.4);">
            💖 One More Surprise
        </button>

    </div>`;
}

// Final Surprise
function finalSurprise() {

    document.body.innerHTML = `
   <div style="
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    height:100vh;
    background:linear-gradient(135deg,#ff9a9e,#fecfef,#fad0c4);
    color:white;
    text-align:center;
    font-family:'Poppins',sans-serif;
    padding:30px;">
        <div style="font-size:90px;">🌹❤️🥰</div>

        

        

        <p style="
    font-size:24px;
    max-width:850px;
    line-height:1.8;
    color:#111;
    font-family:'Poppins',sans-serif;
    font-weight:700;
    background:rgba(255,255,255,0.65);
    padding:25px;
    border-radius:25px;
    box-shadow:0 10px 30px rgba(0,0,0,0.2);
    text-shadow:0 1px 2px rgba(0,0,0,0.1);">

    💕 Today isn't just about saying <span style="color:#ff1493;">YES</span>...
    it's about starting something beautiful together. 💖

    <br><br>

    🌹 I promise to respect you, make you smile whenever I can,
    support you through every moment,
    and create memories we'll always remember. ❤️

    <br><br>

    ☕ Whether it's a cup of coffee,
    🌅 a walk by the lake,
    🎬 watching movies,
    or simply talking for hours...

    <br><br>

    ✨ Every moment will be special because
    <span style="
    color:#ff1493;
    font-weight:900;
    font-size:28px;">
    you'll be there. ❤️
    </span>

</p>

            ❤️✨
        </p>

        
        <h2 style="
    margin-top:20px;
    font-size:32px;
    font-family:'Poppins',sans-serif;
    font-weight:700;
    color:#ff1493;
    text-shadow:0 0 15px rgba(255,20,147,0.6);
    animation:glow 1.5s infinite;">
    
    💖 Looking forward to our first date! 🌹✨

        </h2>

        <div style="
font-size:20px;
animation:float 5s infinite;">
    
🌹💖🥰✨💍💐❤️

</div>

       <button onclick="location.reload()" style="
    margin-top:40px;
    padding:18px 50px;
    font-size:24px;
    border:none;
    border-radius:50px;
    background:linear-gradient(45deg,#ff1493,#ff69b4);
    color:white;
    cursor:pointer;
    font-weight:bold;
    font-family:'Poppins',sans-serif;
    box-shadow:0 0 25px rgba(255,20,147,0.8);
    animation:pulse 1.5s infinite;
    transition:0.3s;">
    
    💖✨ Start Again 🌹❤️

</button>

    </div>`;
}

// NO Button
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});