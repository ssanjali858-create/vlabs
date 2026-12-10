document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".sidebar-link");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  const sections = document.querySelectorAll(".vlabs-section");
  const crumbSep = document.getElementById("crumb-sep");
  const crumbActive = document.getElementById("crumb-active");
  const workspaceRow = document.getElementById("vlabs-workspace-row");
  const toggleBtn = document.getElementById("sidebar-toggle");
  const mobileModal = document.getElementById("mobileNavModal");
  const mobileModalClose = document.getElementById("mobile-modal-close");

  const isMobileViewport = () => window.innerWidth <= 780;

  function openSection(targetId) {
    navLinks.forEach((btn) => btn.classList.toggle("active", btn.dataset.target === targetId));
    mobileLinks.forEach((btn) => btn.classList.toggle("active", btn.dataset.target === targetId));
    sections.forEach((sec) => sec.classList.toggle("active", sec.id === targetId));

    const activeBtn = document.querySelector(`.sidebar-link[data-target="${targetId}"]`);
    const label = activeBtn ? activeBtn.textContent.trim() : "";
    if (crumbSep && crumbActive) {
      if (targetId === "aim") {
        crumbSep.classList.add("d-none");
        crumbActive.textContent = "";
      } else {
        crumbSep.classList.remove("d-none");
        crumbActive.textContent = label;
      }
    }
  }

  function closeMobileModal() {
    if (mobileModal) mobileModal.classList.add("d-none");
    if (toggleBtn && isMobileViewport()) toggleBtn.setAttribute("aria-expanded", "false");
  }

  function openMobileModal() {
    if (mobileModal) mobileModal.classList.remove("d-none");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
  }

  navLinks.forEach((btn) => {
    btn.addEventListener("click", () => openSection(btn.dataset.target));
  });

  mobileLinks.forEach((btn) => {
    btn.addEventListener("click", () => {
      openSection(btn.dataset.target);
      closeMobileModal();
    });
  });

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openSection(el.dataset.nav);
      closeMobileModal();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (isMobileViewport()) {
        const isClosed = mobileModal && mobileModal.classList.contains("d-none");
        if (isClosed) openMobileModal();
        else closeMobileModal();
      } else if (workspaceRow) {
        const willClose = !workspaceRow.classList.contains("sidebar-closed");
        workspaceRow.classList.toggle("sidebar-closed", willClose);
        toggleBtn.setAttribute("aria-expanded", String(!willClose));
      }
    });
  }

  if (mobileModalClose) {
    mobileModalClose.addEventListener("click", closeMobileModal);
  }

  if (mobileModal) {
    mobileModal.addEventListener("click", (e) => {
      if (e.target === mobileModal) closeMobileModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileModal();
  });

  window.addEventListener("resize", () => {
    if (!isMobileViewport()) {
      closeMobileModal();
    }
  });

  const stars = document.querySelectorAll(".star-icon");
  let selectedStars = 3;

  function renderStars(count) {
    stars.forEach((btn) => {
      const val = Number(btn.dataset.star);
      btn.innerHTML = val <= count ? "&#9733;" : "&#9734;";
    });
  }

  stars.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedStars = Number(btn.dataset.star);
      renderStars(selectedStars);
    });
  });

  const rateBtn = document.getElementById("rate-me-btn");
  if (rateBtn) {
    rateBtn.addEventListener("click", () => {
      openSection("feedback");
      alert(`Selected rating: ${selectedStars}/5. Add any comments in the Feedback section.`);
    });
  }

  function openBugFeedback() {
    openSection("feedback");
    const box = document.getElementById("fb-comments");
    if (box && !box.value) {
      box.value = "[Bug Report] ";
    }
  }

  const bugBtn = document.getElementById("report-bug-btn");
  if (bugBtn) bugBtn.addEventListener("click", openBugFeedback);

  const fabBugBtn = document.getElementById("floating-bug-btn");
  if (fabBugBtn) fabBugBtn.addEventListener("click", openBugFeedback);

  initQuiz("pretest-container", pretestQuestions, "pre");
  initQuiz("posttest-container", posttestQuestions, "post");
  initFeedbackForm();
});

const optionLetters = ["a", "b", "c", "d"];

const pretestQuestions = [
  {
    q: "1. What causes O(N) worst-case delay in a standard ripple-carry adder?",
    options: [
      "Sequential carry propagation through N stages",
      "Using two clock signals per bit",
      "Parallel carry lookahead trees",
      "Decimal-to-binary conversion"
    ],
    answer: 0,
    explanation: "Carries can ripple stage by stage across all N bits in the worst case."
  },
  {
    q: "2. What is the formula for bit propagate P_i?",
    options: [
      "A_i · B_i",
      "A_i ⊕ B_i",
      "A_i + B_i",
      "~(A_i + B_i)"
    ],
    answer: 1,
    explanation: "P_i = A_i ⊕ B_i equals 1 when inputs A_i and B_i differ."
  },
  {
    q: "3. What is the formula for bit generate G_i?",
    options: [
      "A_i ⊕ B_i",
      "A_i + C_i",
      "A_i · B_i",
      "B_i ⊕ C_i"
    ],
    answer: 2,
    explanation: "G_i = A_i · B_i equals 1 when both A_i and B_i are 1."
  },
  {
    q: "4. Which device selects between bypassed carry and internal ripple carry in a carry-skip block?",
    options: [
      "2:1 Multiplexer",
      "BCD Counter",
      "Flip-Flop",
      "Demultiplexer"
    ],
    answer: 0,
    explanation: "A 2:1 multiplexer selects the bypass path when P_block = 1 or the ripple path when P_block = 0."
  },
  {
    q: "5. What is the worst-case delay order of an N-bit ripple-carry adder?",
    options: [
      "O(1)",
      "O(log N)",
      "O(N)",
      "O(N^2)"
    ],
    answer: 2,
    explanation: "Ripple-carry delay scales linearly as O(N)."
  }
];

const posttestQuestions = [
  {
    q: "1. For bits 0 to 3 in a block, how is P_block computed?",
    options: [
      "P_0 + P_1 + P_2 + P_3",
      "P_0 · P_1 · P_2 · P_3",
      "G_0 · G_1 · G_2 · G_3",
      "P_0 ⊕ P_3"
    ],
    answer: 1,
    explanation: "All bits in the block must propagate, so P_block = P_0 · P_1 · P_2 · P_3."
  },
  {
    q: "2. When P_block = 1 for a block, what happens to the skip path?",
    options: [
      "It is active and bypasses internal ripple delay",
      "It blocks all carries",
      "It resets sum bits to 0",
      "It doubles the ripple chain"
    ],
    answer: 0,
    explanation: "P_block = 1 enables the skip multiplexer to route incoming carry around the block."
  },
  {
    q: "3. When P_block = 0 for a block, which carry output is used?",
    options: [
      "Always 0",
      "The block's internal ripple carry-out",
      "A constant 1",
      "The previous block's P_block"
    ],
    answer: 1,
    explanation: "When P_block = 0, the multiplexer routes the internal ripple carry-out."
  },
  {
    q: "4. Why can variable block sizes improve carry-skip performance?",
    options: [
      "They balance ripple and skip delays across blocks",
      "They eliminate XOR gates",
      "They turn the adder into a multiplier",
      "They remove the need for carry-in"
    ],
    answer: 0,
    explanation: "Smaller edge blocks and wider center blocks balance carry arrival and skip times."
  },
  {
    q: "5. Compared to a carry-select adder, a carry-skip adder generally has:",
    options: [
      "Lower hardware area overhead",
      "Duplicated full-adder blocks for every stage",
      "O(N^2) worst-case delay",
      "No block propagate logic"
    ],
    answer: 0,
    explanation: "Carry-skip avoids duplicating full-adder chains, keeping area low."
  }
];

function formatChoiceLabel(idx, text) {
  return `(${optionLetters[idx] || idx + 1}) ${text}`;
}

function initQuiz(containerId, items, prefix) {
  const host = document.getElementById(containerId);
  if (!host) return;

  host.innerHTML = `
    <form id="${prefix}-quiz-form">
      ${items.map((item, idx) => `
        <div class="quiz-item">
          <div class="quiz-q">${item.q}</div>
          ${item.options.map((opt, oIdx) => `
            <label class="quiz-opt">
              <input type="radio" name="${prefix}-q${idx}" value="${oIdx}" />
              <span class="quiz-opt-letter">${optionLetters[oIdx]})</span>
              <span>${opt}</span>
            </label>
          `).join("")}
          <div class="quiz-fb" id="${prefix}-fb-${idx}"></div>
        </div>
      `).join("")}
      <div class="quiz-actions">
        <button type="submit" class="vlabs-pill-btn">Submit</button>
        <button type="button" class="btn-secondary-flat" id="${prefix}-reset">Reset</button>
        <span class="quiz-score" id="${prefix}-score"></span>
      </div>
    </form>
  `;

  const form = document.getElementById(`${prefix}-quiz-form`);
  const resetBtn = document.getElementById(`${prefix}-reset`);
  const scoreEl = document.getElementById(`${prefix}-score`);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let score = 0;
    items.forEach((item, idx) => {
      const picked = form.querySelector(`input[name="${prefix}-q${idx}"]:checked`);
      const fb = document.getElementById(`${prefix}-fb-${idx}`);
      fb.className = "quiz-fb";
      const ansFormatted = formatChoiceLabel(item.answer, item.options[item.answer]);

      if (!picked) {
        fb.classList.add("err");
        fb.textContent = `Not answered. Correct answer: ${ansFormatted}. ${item.explanation}`;
      } else if (Number(picked.value) === item.answer) {
        score++;
        fb.classList.add("ok");
        fb.textContent = `Correct! ${item.explanation}`;
      } else {
        fb.classList.add("err");
        fb.textContent = `Incorrect. Correct answer: ${ansFormatted}. ${item.explanation}`;
      }
    });
    scoreEl.textContent = `Score: ${score} / ${items.length}`;
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    scoreEl.textContent = "";
    items.forEach((_, idx) => {
      const fb = document.getElementById(`${prefix}-fb-${idx}`);
      fb.className = "quiz-fb";
      fb.textContent = "";
    });
  });
}

function initFeedbackForm() {
  const form = document.getElementById("vlab-feedback-form");
  const status = document.getElementById("fb-status");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fb-name").value.trim();
    const record = {
      name,
      email: document.getElementById("fb-email").value.trim(),
      comments: document.getElementById("fb-comments").value.trim(),
      submittedAt: new Date().toISOString()
    };
    const list = JSON.parse(localStorage.getItem("vlabs_csa_feedback_entries") || "[]");
    list.push(record);
    localStorage.setItem("vlabs_csa_feedback_entries", JSON.stringify(list));

    status.className = "fb-status show";
    status.textContent = `Thank you, ${name}. Your feedback has been recorded.`;
    form.reset();
  });
}