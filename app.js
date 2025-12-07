class BirthdayApp {
  constructor() {
    this.currentScreen = "splash";
    this.quizData = [
      {
        question: "What's the best gift Eniola gives to others?",
        answers: [
          "Her time",
          "Her sarcasm",
          "Her kindness",
          "All of the above",
        ],
        correct: 3,
      },
      {
        question: "What quality shines brightest in Eniola?",
        answers: ["Patience", "Creativity", "Loyalty", "Compassion"],
        correct: 3,
      },
      {
        question: "What makes Eniola truly unique?",
        answers: [
          "Her perspective",
          "Her sense of humor",
          "Her gentle strength",
          "All of these",
        ],
        correct: 3,
      },
      {
        question: "What would friends say about Eniola?",
        answers: [
          "She's reliable",
          "She's thoughtful",
          "She doesn't like nonsense",
          "All of these",
        ],
        correct: 3,
      },
      {
        question: "What's Eniola's superpower?",
        answers: [
          "Making people feel seen",
          "Patience",
          "Being optimistic",
          "All of these",
        ],
        correct: 3,
      },
    ];
    this.currentQuestion = 0;
    this.score = 0;
    this.confettiActive = false;

    this.init();
  }

  init() {
    // Add floating particles
    this.createParticles();

    // Handle splash screen animation
    setTimeout(() => {
      this.showScreen("home");
      document.querySelector(".bottom-nav").style.display = "flex";
    }, 6000);

    // Navigation click handlers
    document.querySelectorAll(".nav-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const screen = item.dataset.screen;
        if (screen === "final") {
          this.showScreen("home");
          this.updateNav("home");
        } else {
          this.showScreen(screen);
          this.updateNav(screen);
        }
      });
    });

    // Card click handlers
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("click", () => {
        const screen = card.dataset.screen;
        this.showScreen(screen);
        this.updateNav(screen);
      });
    });

    // Initialize quiz
    this.initQuiz();
  }

  showScreen(screenId) {
    // Return to home if trying to navigate from final screen
    if (this.currentScreen === "final" && screenId !== "final") {
      // Special handling to properly exit final screen
      const finalScreen = document.querySelector("#final");
      finalScreen.classList.remove("active");
      finalScreen.classList.add("exiting");

      setTimeout(() => {
        finalScreen.classList.remove("exiting");
        finalScreen.style.opacity = "0";
        finalScreen.style.visibility = "hidden";
        finalScreen.style.transform = "translateX(30px)";
      }, 500);
    }

    // Hide current screen with exit animation
    const currentScreen = document.querySelector(`#${this.currentScreen}`);
    if (currentScreen && this.currentScreen !== "splash") {
      currentScreen.classList.add("exiting");
      setTimeout(() => {
        currentScreen.classList.remove("active", "exiting");
        currentScreen.style.opacity = "0";
        currentScreen.style.visibility = "hidden";
        currentScreen.style.transform = "translateX(-30px)";
      }, 300);
    } else {
      currentScreen.classList.remove("active");
    }

    // Show new screen
    setTimeout(() => {
      const newScreen = document.querySelector(`#${screenId}`);
      newScreen.style.opacity = "1";
      newScreen.style.visibility = "visible";
      newScreen.style.transform = "translateX(0)";
      newScreen.classList.add("active");

      // Trigger confetti for final screen
      if (screenId === "final" && !this.confettiActive) {
        this.triggerConfetti();
        this.confettiActive = true;
      }

      // Update current screen
      this.currentScreen = screenId;

      // If going to quiz, reset it
      if (screenId === "quiz") {
        this.resetQuiz();
        this.confettiActive = false;
      }

      // Stop confetti when leaving final screen
      if (screenId !== "final" && this.confettiActive) {
        this.stopConfetti();
        this.confettiActive = false;
      }
    }, 300);
  }

  updateNav(screenId) {
    // Update nav items
    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.remove("active");
      if (item.dataset.screen === screenId) {
        item.classList.add("active");
      }
    });
  }

  createParticles() {
    const particlesContainer = document.createElement("div");
    particlesContainer.className = "floating-particles";

    for (let i = 0; i < 20; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";

      // Random properties
      const size = Math.random() * 10 + 5;
      const posX = Math.random() * 100;
      const delay = Math.random() * 15;
      const duration = Math.random() * 10 + 15;

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${posX}%`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.animationDuration = `${duration}s`;

      // Random color
      const colors = [
        "rgba(212, 175, 55, 0.15)",
        "rgba(155, 143, 206, 0.1)",
        "rgba(90, 177, 187, 0.1)",
        "rgba(183, 110, 121, 0.1)",
      ];
      particle.style.background =
        colors[Math.floor(Math.random() * colors.length)];

      particlesContainer.appendChild(particle);
    }

    document.body.appendChild(particlesContainer);
  }

  triggerConfetti() {
    const confettiContainer = document.createElement("div");
    confettiContainer.id = "confetti";
    confettiContainer.style.opacity = "1";

    // Create confetti pieces
    const colors = ["#D4AF37", "#B76E79", "#9B8FCE", "#5AB1BB", "#C9CEDA"];
    const shapes = ["square", "rectangle", "circle"];

    for (let i = 0; i < 150; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";

      // Random properties
      const color = colors[Math.floor(Math.random() * colors.length)];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      const size = Math.random() * 12 + 8;
      const posX = Math.random() * 100;
      const rotation = Math.random() * 360;
      const fallDuration = Math.random() * 3 + 2;
      const swingAmount = Math.random() * 100 - 50;
      const delay = Math.random() * 2;

      // Apply properties
      piece.style.background = color;
      piece.style.width = `${size}px`;
      piece.style.height =
        shape === "rectangle" ? `${size * 0.3}px` : `${size}px`;
      piece.style.borderRadius = shape === "circle" ? "50%" : "2px";
      piece.style.left = `${posX}%`;
      piece.style.top = "-20px";
      piece.style.transform = `rotate(${rotation}deg)`;
      piece.style.opacity = Math.random() * 0.7 + 0.3;

      // Animation
      piece.style.animation = `
                fall ${fallDuration}s ease-in ${delay}s forwards,
                swing 1s ease-in-out ${delay}s infinite alternate
            `;

      // Add keyframes
      const style = document.createElement("style");
      style.textContent = `
                @keyframes fall {
                    to {
                        top: 100vh;
                        transform: rotate(${
                          rotation + 720
                        }deg) translateX(${swingAmount}px);
                    }
                }
                @keyframes swing {
                    from { transform: rotate(${rotation}deg) translateX(0); }
                    to { transform: rotate(${rotation + 10}deg) translateX(${
        swingAmount * 0.3
      }px); }
                }
            `;
      document.head.appendChild(style);

      confettiContainer.appendChild(piece);

      // Remove piece after animation
      setTimeout(() => {
        if (piece.parentNode) {
          piece.style.opacity = "0";
          setTimeout(() => piece.remove(), 1000);
        }
      }, (fallDuration + delay) * 1000);
    }

    document.body.appendChild(confettiContainer);

    // Add falling hearts occasionally
    this.createFallingHearts();
  }

  createFallingHearts() {
    setInterval(() => {
      if (!this.confettiActive || this.currentScreen !== "final") return;

      const heart = document.createElement("div");
      heart.innerHTML = "❤️";
      heart.style.position = "fixed";
      heart.style.top = "-50px";
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${Math.random() * 20 + 15}px`;
      heart.style.opacity = "0.6";
      heart.style.zIndex = "9998";
      heart.style.pointerEvents = "none";
      heart.style.animation = `fallHeart ${
        Math.random() * 3 + 2
      }s linear forwards`;

      // Add heart animation
      const style = document.createElement("style");
      style.textContent = `
                @keyframes fallHeart {
                    to {
                        top: 100vh;
                        opacity: 0;
                        transform: rotate(${Math.random() * 360}deg);
                    }
                }
            `;
      document.head.appendChild(style);

      document.body.appendChild(heart);

      // Remove after animation
      setTimeout(() => heart.remove(), 5000);
    }, 1000);
  }

  stopConfetti() {
    const confetti = document.getElementById("confetti");
    if (confetti) {
      confetti.style.opacity = "0";
      setTimeout(() => confetti.remove(), 1000);
    }
  }

  initQuiz() {
    const quizContent = document.getElementById("quiz-content");
    const playAgainBtn = document.getElementById("play-again");

    playAgainBtn.addEventListener("click", () => {
      this.resetQuiz();
    });

    this.renderQuestion();
  }

  renderQuestion() {
    const quizContent = document.getElementById("quiz-content");
    const quizResults = document.getElementById("quiz-results");

    if (this.currentQuestion >= this.quizData.length) {
      // Show results
      quizContent.style.display = "none";
      quizResults.style.display = "block";
      document.getElementById("score").textContent = this.score;
      return;
    }

    quizContent.style.display = "block";
    quizResults.style.display = "none";

    const question = this.quizData[this.currentQuestion];

    quizContent.innerHTML = `
            <div class="quiz-question">
                <h3>${question.question}</h3>
                <div class="answers">
                    ${question.answers
                      .map(
                        (answer, index) => `
                        <button class="answer-btn" data-index="${index}">${answer}</button>
                    `
                      )
                      .join("")}
                </div>
                <div class="quiz-progress">
                    Question ${this.currentQuestion + 1} of ${
      this.quizData.length
    }
                </div>
            </div>
        `;

    // Add answer click handlers
    quizContent.querySelectorAll(".answer-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const selectedIndex = parseInt(e.target.dataset.index);
        this.handleAnswer(selectedIndex);
      });
    });
  }

  handleAnswer(selectedIndex) {
    const question = this.quizData[this.currentQuestion];
    const buttons = document.querySelectorAll(".answer-btn");

    // Disable all buttons
    buttons.forEach((btn) => {
      btn.style.pointerEvents = "none";
    });

    // Mark correct/incorrect
    buttons.forEach((btn, index) => {
      if (index === question.correct) {
        btn.classList.add("correct");
      } else if (
        index === selectedIndex &&
        selectedIndex !== question.correct
      ) {
        btn.classList.add("incorrect");
      }
    });

    // Update score
    if (selectedIndex === question.correct) {
      this.score++;
    }

    // Move to next question after delay
    setTimeout(() => {
      this.currentQuestion++;

      // If last question, show final screen after delay
      if (this.currentQuestion >= this.quizData.length) {
        setTimeout(() => {
          this.showScreen("final");
          // Don't update nav for final screen (no nav item for it)
        }, 1500);
      }

      this.renderQuestion();
    }, 1500);
  }

  resetQuiz() {
    this.currentQuestion = 0;
    this.score = 0;
    this.renderQuestion();
  }
}

// Initialize app when DOM loads
document.addEventListener("DOMContentLoaded", () => {
  const app = new BirthdayApp();

  // Better font loading
  const link = document.createElement("link");
  link.href =
    "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500&display=swap";
  link.rel = "stylesheet";
  document.head.appendChild(link);

  // iOS PWA install prompt
  if (window.navigator.standalone === false) {
    setTimeout(() => {
      if (
        confirm(
          "For the best experience, tap 'Share' then 'Add to Home Screen' to install this app."
        )
      ) {
        // User acknowledged
      }
    }, 10000);
  }
});
