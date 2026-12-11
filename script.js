(() => {
  const config = window.CHRISTMAS_CONFIG;
  if (!config || !Array.isArray(config.letters)) return;

  const STORAGE_KEY = "christmas_letters_read_en_v1";

  const welcomeScreen = document.getElementById("welcomeScreen");
  const welcomeBadge = document.getElementById("welcomeBadge");
  const welcomeRecipient = document.getElementById("welcomeRecipient");
  const welcomeSubtitle = document.getElementById("welcomeSubtitle");
  const welcomeBtnText = document.getElementById("welcomeBtnText");
  const enterBtn = document.getElementById("enterBtn");

  const mainScene = document.getElementById("mainScene");
  const scenePhoto = document.getElementById("scenePhoto");
  const sceneOverlay = document.getElementById("sceneOverlay");
  const treeHeader = document.getElementById("treeHeader");
  const treeHint = document.getElementById("treeHint");
  const envelopesLayer = document.getElementById("envelopesLayer");
  const progressText = document.getElementById("progressText");
  const allReadBanner = document.getElementById("allReadBanner");

  // Keep the envelope & glint overlay pixel-aligned with the object-fit: cover background photo
  const syncOverlayBounds = () => {
    if (!scenePhoto || !sceneOverlay) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const naturalRatio =
      scenePhoto.naturalWidth && scenePhoto.naturalHeight
        ? scenePhoto.naturalWidth / scenePhoto.naturalHeight
        : 16 / 9;
    const viewRatio = vw / vh;

    let renderW, renderH, offsetX, offsetY;
    if (viewRatio > naturalRatio) {
      renderW = vw;
      renderH = vw / naturalRatio;
      offsetX = 0;
      offsetY = (vh - renderH) / 2;
    } else {
      renderH = vh;
      renderW = vh * naturalRatio;
      offsetX = (vw - renderW) / 2;
      offsetY = 0;
    }

    sceneOverlay.style.left = `${offsetX}px`;
    sceneOverlay.style.top = `${offsetY}px`;
    sceneOverlay.style.width = `${renderW}px`;
    sceneOverlay.style.height = `${renderH}px`;
  };

  if (scenePhoto) {
    if (scenePhoto.complete) syncOverlayBounds();
    scenePhoto.addEventListener("load", syncOverlayBounds);
  }
  window.addEventListener("resize", syncOverlayBounds);
  syncOverlayBounds();

  const letterModal = document.getElementById("letterModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const envelope3D = document.getElementById("envelope3D");
  const letterBadge = document.getElementById("letterBadge");
  const letterDate = document.getElementById("letterDate");
  const letterTitle = document.getElementById("letterTitle");
  const letterBody = document.getElementById("letterBody");
  const letterSignature = document.getElementById("letterSignature");
  const letterSender = document.getElementById("letterSender");
  const paperInner = document.querySelector(".paper-inner");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const backToTreeBtn = document.getElementById("backToTreeBtn");
  const prevLetterBtn = document.getElementById("prevLetterBtn");
  const nextLetterBtn = document.getElementById("nextLetterBtn");
  const letterReplyBtn = document.getElementById("letterReplyBtn");

  // Write Back message dialog elements
  const openMessageBtn = document.getElementById("openMessageBtn");
  const messageModal = document.getElementById("messageModal");
  const messageBackdrop = document.getElementById("messageBackdrop");
  const closeMessageBtn = document.getElementById("closeMessageBtn");
  const cancelMessageBtn = document.getElementById("cancelMessageBtn");
  const messageForm = document.getElementById("messageForm");
  const messageInput = document.getElementById("messageInput");
  const messageStatus = document.getElementById("messageStatus");
  const sendMessageBtn = document.getElementById("sendMessageBtn");

  const openMessageDialog = () => {
    if (!messageModal) return;
    messageStatus.textContent = "";
    messageStatus.className = "message-status";
    messageModal.classList.add("is-open");
    messageModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => messageInput && messageInput.focus(), 120);
  };

  const closeMessageDialog = () => {
    if (!messageModal) return;
    messageModal.classList.remove("is-open");
    messageModal.setAttribute("aria-hidden", "true");
    if (!letterModal.classList.contains("is-open")) {
      document.body.classList.remove("modal-open");
    }
  };

  if (openMessageBtn) openMessageBtn.addEventListener("click", openMessageDialog);
  if (letterReplyBtn) letterReplyBtn.addEventListener("click", openMessageDialog);
  if (closeMessageBtn) closeMessageBtn.addEventListener("click", closeMessageDialog);
  if (cancelMessageBtn) cancelMessageBtn.addEventListener("click", closeMessageDialog);
  if (messageBackdrop) messageBackdrop.addEventListener("click", closeMessageDialog);

  if (messageForm) {
    messageForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const rawText = (messageInput.value || "").trim();
      if (!rawText) return;

      const api = config.notificator || {};
      if (!api.endpoint || !api.token) {
        messageStatus.textContent = "Message service is not configured.";
        messageStatus.className = "message-status is-error";
        return;
      }

      sendMessageBtn.disabled = true;
      sendMessageBtn.textContent = "Sending...";
      messageStatus.textContent = "";
      messageStatus.className = "message-status";

      const params = new URLSearchParams({
        to: api.token,
        text: `🎄 Note from Eli:\n\n${rawText}`
      });

      try {
        try {
          const res = await fetch(api.endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
            body: params.toString()
          });
          if (!res.ok) throw new Error("Request failed");
        } catch {
          // Fallback to no-cors simple POST when the remote endpoint omits CORS headers
          await fetch(api.endpoint, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
            body: params.toString()
          });
        }

        messageInput.value = "";
        messageStatus.textContent = "Your note has been sent into the winter night.";
        messageStatus.className = "message-status is-success";
      } catch {
        messageStatus.textContent = "Could not send right now. Please try again.";
        messageStatus.className = "message-status is-error";
      } finally {
        sendMessageBtn.disabled = false;
        sendMessageBtn.textContent = "Send Note";
      }
    });
  }

  // Ambient music controls
  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");
  const musicLabel = document.getElementById("musicLabel");
  const targetVolume = typeof config.musicVolume === "number" ? config.musicVolume : 0.45;
  let fadeTimer = null;

  if (bgMusic && config.musicSrc) {
    bgMusic.src = config.musicSrc;
  }

  const updateMusicUI = (playing) => {
    if (!musicToggle) return;
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.setAttribute("aria-pressed", String(playing));
    if (musicLabel) {
      musicLabel.textContent = playing ? "Sound On" : "Sound Off";
    }
  };

  const fadeInMusic = () => {
    if (!bgMusic || !config.musicSrc) return;
    clearInterval(fadeTimer);
    bgMusic.volume = 0;
    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          updateMusicUI(true);
          let v = 0;
          fadeTimer = setInterval(() => {
            v = Math.min(targetVolume, v + 0.03);
            bgMusic.volume = v;
            if (v >= targetVolume) clearInterval(fadeTimer);
          }, 80);
        })
        .catch(() => {
          updateMusicUI(false);
        });
    }
  };

  const pauseMusic = () => {
    if (!bgMusic) return;
    clearInterval(fadeTimer);
    bgMusic.pause();
    updateMusicUI(false);
  };

  if (musicToggle) {
    musicToggle.addEventListener("click", () => {
      if (!bgMusic) return;
      if (bgMusic.paused) {
        fadeInMusic();
      } else {
        pauseMusic();
      }
    });
  }

  let readIds = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) readIds = new Set(saved);
  } catch {
    readIds = new Set();
  }

  let currentIndex = 0;
  let animTimers = [];

  const clearAnimTimers = () => {
    animTimers.forEach((id) => clearTimeout(id));
    animTimers = [];
  };

  const saveReadState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...readIds]));
    } catch {
      // Ignore storage errors in private browsing
    }
  };

  // Populate initial copy
  welcomeBadge.textContent = config.welcomeBadge;
  welcomeRecipient.textContent = config.recipientName;
  welcomeSubtitle.textContent = config.welcomeSubtitle;
  welcomeBtnText.textContent = config.welcomeButton;
  treeHeader.textContent = config.treeHeader;
  treeHint.textContent = config.treeHint;
  allReadBanner.textContent = config.allReadMessage || "";

  const updateProgress = () => {
    const total = config.letters.length;
    const count = config.letters.filter((l) => readIds.has(l.id)).length;
    progressText.textContent = `${count} of ${total} letters opened`;

    if (count >= total) {
      allReadBanner.hidden = false;
    }

    document.querySelectorAll(".tree-envelope").forEach((btn) => {
      const id = Number(btn.dataset.letterId);
      btn.classList.toggle("is-read", readIds.has(id));
    });
  };

  const renderEnvelopes = () => {
    envelopesLayer.innerHTML = "";
    config.letters.forEach((letter, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tree-envelope";
      btn.dataset.letterId = String(letter.id);
      btn.setAttribute("aria-label", `Open ${letter.badge}: ${letter.title}`);
      btn.style.setProperty("--x", `${letter.position.x}%`);
      btn.style.setProperty("--y", `${letter.position.y}%`);
      btn.style.setProperty("--rot", `${letter.rotation || 0}deg`);
      btn.style.setProperty("--sway-delay", `${(idx * 0.85).toFixed(2)}s`);

      const numeral = letter.numeral || String(letter.id).padStart(2, "0");
      btn.innerHTML = `
        <span class="env-tooltip">${numeral} · ${letter.title}</span>
        <span class="env-hang-wrap">
          <span class="env-thread" aria-hidden="true"></span>
          <span class="mini-envelope theme-${letter.theme || "ivory"}">
            <span class="mini-seal" aria-hidden="true"></span>
            <span class="mini-num" aria-hidden="true">${numeral}</span>
          </span>
        </span>
      `;

      btn.addEventListener("click", () => {
        openLetter(idx, true);
      });

      envelopesLayer.appendChild(btn);
    });
    updateProgress();
  };

  const populateLetterPaper = (letter) => {
    letterBadge.textContent = letter.badge;
    letterDate.textContent = letter.date || "Christmas Eve";
    letterTitle.textContent = letter.title;
    letterBody.textContent = letter.body;
    letterSignature.textContent = letter.signature || "";
    letterSender.textContent = config.senderName || "";
    if (paperInner) paperInner.scrollTop = 0;

    readIds.add(letter.id);
    saveReadState();
    updateProgress();
  };

  const openLetter = (index, animateEnvelope = true) => {
    clearAnimTimers();
    currentIndex = (index + config.letters.length) % config.letters.length;
    const letter = config.letters[currentIndex];

    populateLetterPaper(letter);

    envelope3D.className = `envelope-3d theme-${letter.theme || "ivory"}`;
    letterModal.classList.remove("show-paper");
    letterModal.classList.add("is-open");
    letterModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    if (!animateEnvelope) {
      letterModal.classList.add("show-paper");
      return;
    }

    animTimers.push(
      setTimeout(() => envelope3D.classList.add("step-break"), 220),
      setTimeout(() => envelope3D.classList.add("step-open"), 500),
      setTimeout(() => envelope3D.classList.add("step-pull"), 880),
      setTimeout(() => letterModal.classList.add("show-paper"), 1320)
    );
  };

  const closeModal = () => {
    clearAnimTimers();
    letterModal.classList.remove("is-open", "show-paper");
    letterModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  enterBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("is-hidden");
    mainScene.classList.add("is-visible");
    mainScene.setAttribute("aria-hidden", "false");
    fadeInMusic();
  });

  closeModalBtn.addEventListener("click", closeModal);
  backToTreeBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  prevLetterBtn.addEventListener("click", () => {
    openLetter(currentIndex - 1, false);
  });

  nextLetterBtn.addEventListener("click", () => {
    openLetter(currentIndex + 1, false);
  });

  window.addEventListener("keydown", (e) => {
    if (messageModal && messageModal.classList.contains("is-open")) {
      if (e.key === "Escape") closeMessageDialog();
      return;
    }
    if (!letterModal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") openLetter(currentIndex - 1, false);
    if (e.key === "ArrowRight") openLetter(currentIndex + 1, false);
  });

  // Soft, atmospheric multi-depth falling snow
  const initSnowfall = () => {
    const canvas = document.getElementById("snowCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(90, Math.max(40, Math.floor(width / 16)));
      flakes = Array.from({ length: targetCount }, () => {
        const depth = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.9 + depth * 2.1,
          speedY: 0.28 + depth * 0.72,
          drift: (Math.random() - 0.5) * 0.3,
          phase: Math.random() * Math.PI * 2,
          opacity: 0.2 + depth * 0.5
        };
      });
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.phase += 0.009;
        f.y += f.speedY;
        f.x += Math.sin(f.phase) * 0.28 + f.drift;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(238, 245, 252, ${f.opacity})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(tick);
  };

  renderEnvelopes();
  initSnowfall();
})();
