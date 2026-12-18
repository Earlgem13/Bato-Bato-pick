const hands = ["bato", "papel", "gunting"];

const lines = {
  lose: [
    " hHAhAHA tanga oh boboo",
    " magaling pa si jownex sayo boi",
    " oh walang iiyak AHHAHA",
    " Bato-bato pick nalang nga grabeng katangahan nmn oh",
    " oh baka umiyak?"
  ],
  win: [
    " Lakas tsamba ampt.",
    " papapwet ka?",
    " isa panga bading nato",
    " daya ampt"
    
  ],
  draw: [
    " gaya gaya amp bading ka siguro",
    " lala mo John 3:16. i shall return",
    " Ayos boii"
  ]
};

let you = 0, ai = 0, streak = 0, locked = false;
let audio;

const $ = id => document.getElementById(id);

// Retro sound: tinutugtog ang mga nota nang sunud-sunod
function sound(notes) {
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
  notes.forEach((freq, i) => {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    const start = audio.currentTime + i * 0.12;
    osc.type = "square";
    osc.frequency.value = freq;
    gain.gain.value = 0.1;
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start);
    osc.stop(start + 0.11);
  });
}

function updateScores() {
  $("you").textContent = you;
  $("ai").textContent = ai;
  $("streak").textContent = streak;
}

function play(player) {
  if (locked) return;

  const computer = Math.floor(Math.random() * 3);
  // 0 = tabla, 1 = panalo, 2 = talo
  const result = (player - computer + 3) % 3;
  const type = ["draw", "win", "lose"][result];
  const title = ["DRAW ", "WIN", "LOSE "][result];
  const list = lines[type];

  $("handL").src = hands[player] + "-left.png";
  $("handR").src = hands[computer] + "-right.png";
  $("message").textContent = title + list[Math.floor(Math.random() * list.length)];
  sound([660]); // click

  if (type === "win") {
    you++;
    streak++;
    setTimeout(() => sound([523, 659, 784]), 100);
  } else if (type === "lose") {
    ai++;
    streak = 0;
    setTimeout(() => sound([330, 250, 160]), 100);
    $("game").classList.remove("shake");
    void $("game").offsetWidth; // para umulit ang animation
    $("game").classList.add("shake");
  } else {
    setTimeout(() => sound([300, 300]), 100);
  }

  updateScores();

  // Pikon AI: 3 sunod na panalo = pekeng crash
  if (streak === 3) {
    locked = true;
    document.activeElement.blur();
    setTimeout(() => {
      $("bsod").style.display = "block";
      sound([900, 600, 400, 200, 100, 100]);
    }, 1200);
  }
}

function restart() {
  you = ai = streak = 0;
  locked = false;
  updateScores();
  $("handL").src = "bato-left.png";
  $("handR").src = "bato-right.png";
  $("message").textContent = "Pumili ka na, bilis!";
  $("bsod").style.display = "none";
  sound([660]);
}
