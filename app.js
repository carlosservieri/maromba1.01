const mockups = {
  sideral: 'moc_sideral_melancia.png',
  lunar: 'moc_lunar_vodka.png',
  cometa: 'moc_cometa_coconut.png',
  krypto: 'moc_krypto_apple.png',
  orbita: 'moc_orbita_berry.png'
};

function selectCombo(combo) {
  const buttons = document.querySelectorAll('.nav-btn');
  buttons.forEach(btn => btn.classList.remove('active-combo'));
  
  const targetBtn = Array.from(buttons).find(btn => btn.textContent.toLowerCase().includes(combo) || (combo === 'all' && btn.textContent.toLowerCase() === 'todos'));
  if (targetBtn) {
    targetBtn.classList.add('active-combo');
  }

  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    if (combo === 'all' || card.getAttribute('data-combo') === combo) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });

  const root = document.documentElement;
  if (combo === 'sideral') {
    root.style.setProperty('--accent', '#ff007f');
    updateHeroShowcase('sideral');
  } else if (combo === 'lunar') {
    root.style.setProperty('--accent', '#00e5ff');
    updateHeroShowcase('lunar');
  } else if (combo === 'cometa') {
    root.style.setProperty('--accent', '#ffffff');
    updateHeroShowcase('cometa');
  } else if (combo === 'krypto') {
    root.style.setProperty('--accent', '#39ff14');
    updateHeroShowcase('krypto');
  } else if (combo === 'orbita') {
    root.style.setProperty('--accent', '#ffea00');
    updateHeroShowcase('orbita');
  } else {
    root.style.setProperty('--accent', '#ff007f');
  }
}

function updateHeroShowcase(comboKey) {
  const heroImg = document.getElementById('hero-mockup-real-img');
  const heroUI = document.getElementById('hero-placeholder-ui');
  const showCase = document.getElementById('hero-showcase');
  
  let glowColor = '#ff007f';
  if (comboKey === 'lunar') glowColor = '#00e5ff';
  if (comboKey === 'cometa') glowColor = '#ffffff';
  if (comboKey === 'krypto') glowColor = '#39ff14';
  if (comboKey === 'orbita') glowColor = '#ffea00';
  
  showCase.style.boxShadow = `0px 0px 40px ${glowColor}33, 8px 8px 0px ${glowColor}`;

  const src = mockups[comboKey];
  if (src && src !== '') {
    const imgTest = new Image();
    imgTest.onload = function() {
      heroImg.src = src;
      heroImg.style.display = 'block';
      heroUI.style.display = 'none';
    };
    imgTest.onerror = function() {
      heroImg.style.display = 'none';
      heroUI.style.display = 'flex';
      const sizeTag = heroUI.querySelector('.mockup-size-tag');
      sizeTag.textContent = `src="${src}"`;
    };
    imgTest.src = src;
  }
}

function calculatePump() {
  const weight = parseFloat(document.getElementById('weight').value) || 80;
  const duration = parseFloat(document.getElementById('duration').value) || 60;

  let dose = Math.round((weight * 6) + (duration * 2));
  let taurine = Math.round(dose * 4.2);
  
  if (dose < 350) dose = 350;
  if (dose > 1200) dose = 1200;

  document.getElementById('calculated-dose').textContent = `${dose}ml`;
  document.getElementById('calculated-taurine').textContent = `${taurine}mg`;

  let pumpLevel = 'ANABÓLICO';
  let pumpColor = '#ffffff';

  if (dose >= 800) {
    pumpLevel = 'MONSTRUOSO';
    pumpColor = '#ff007f';
  } else if (dose >= 600) {
    pumpLevel = 'GIGANTE';
    pumpColor = '#39ff14';
  } else if (dose >= 450) {
    pumpLevel = 'MUTANTE';
    pumpColor = '#00e5ff';
  } else {
    pumpLevel = 'EM EVOLUÇÃO';
    pumpColor = '#a39eb0';
  }

  const pumpEl = document.getElementById('calculated-pump');
  pumpEl.textContent = pumpLevel;
  pumpEl.style.color = pumpColor;
}

function stepValue(id, amount) {
  const input = document.getElementById(id);
  if (input) {
    let val = parseFloat(input.value) || 0;
    val += amount;
    const min = parseFloat(input.min) || 0;
    const max = parseFloat(input.max) || 999;
    if (val < min) val = min;
    if (val > max) val = max;
    input.value = val;
    calculatePump();
  }
}

function scrollToElement(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

function buyProduct(name) {
  alert(`Combo Adicionado ao Treino: ${name}!\nPrepare-se para o Pump Extremo.`);
}

window.addEventListener('DOMContentLoaded', () => {
  calculatePump();
  
  Object.keys(mockups).forEach(key => {
    const imgEl = document.getElementById(`moc-img-${key}`);
    const uiEl = document.getElementById(`moc-ui-${key}`);
    if (imgEl && uiEl) {
      const testImg = new Image();
      testImg.onload = function() {
        imgEl.src = mockups[key];
        imgEl.style.display = 'block';
        uiEl.style.display = 'none';
      };
      testImg.src = mockups[key];
    }
  });

  updateHeroShowcase('orbita');
});

let audioPlaying = false;
let clangInterval = null;

function toggleGymAudio() {
  const music = document.getElementById('bg-workout-music');
  const widget = document.getElementById('audio-widget');
  const audioText = widget.querySelector('.audio-text');
  const audioIcon = widget.querySelector('.audio-icon');

  if (!audioPlaying) {
    music.volume = 0.45;
    music.play().then(() => {
      audioPlaying = true;
      audioText.textContent = "PUMP SOUND: ON";
      audioIcon.textContent = "🔊";
      widget.style.boxShadow = "6px 6px 0px var(--accent-secondary)";
      startGymAmbience();
    }).catch(err => {
      console.log("Autoplay blocked by browser.", err);
      alert("Clique na tela primeiro para ativar o som da Mansão!");
    });
  } else {
    music.pause();
    audioPlaying = false;
    audioText.textContent = "PUMP SOUND: OFF";
    audioIcon.textContent = "🔈";
    widget.style.boxShadow = "6px 6px 0px var(--accent)";
    if (clangInterval) {
      clearTimeout(clangInterval);
    }
  }
}

function startGymAmbience() {
  if (clangInterval) clearTimeout(clangInterval);
  
  const playClang = () => {
    if (!audioPlaying) return;
    const clang = document.getElementById('bg-gym-ambience');
    if (clang) {
      clang.volume = 0.18; // Subtle metallic clang
      clang.currentTime = 0;
      clang.play().catch(e => console.log(e));
    }
    const nextDelay = Math.random() * 4000 + 4000;
    clangInterval = setTimeout(playClang, nextDelay);
  };
  
  clangInterval = setTimeout(playClang, 3000);
}
