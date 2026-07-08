const ideas = [
  {
    code: "A-01",
    title: "Memory Capsule",
    short: "Simpan momen digital dalam bentuk kartu futuristik.",
    detail: "Konsep ini cocok untuk website portfolio, diary visual, atau halaman dokumentasi event.",
    points: ["Card-based layout", "Micro animation", "Cocok untuk personal branding"]
  },
  {
    code: "B-14",
    title: "Signal Room",
    short: "Dashboard kecil untuk menampilkan status dan informasi penting.",
    detail: "Bagian ini bisa dikembangkan menjadi admin dashboard mini dengan data real-time sederhana.",
    points: ["Panel interaktif", "Responsive grid", "Visual data sederhana"]
  },
  {
    code: "C-29",
    title: "Dream Index",
    short: "Kumpulan ide kreatif yang dapat dipilih user secara langsung.",
    detail: "User dapat memilih kartu lalu detailnya muncul tanpa reload halaman, menggunakan JavaScript murni.",
    points: ["DOM manipulation", "Active state", "Clean user flow"]
  },
  {
    code: "D-77",
    title: "Focus Portal",
    short: "Mode tampilan tenang untuk mengurangi distraksi visual.",
    detail: "Fitur ini menunjukkan kemampuan mengatur tema website secara dinamis melalui class di body.",
    points: ["Theme switching", "Readable contrast", "User preference"]
  }
];

const ideaList = document.getElementById("ideaList");
const detailPanel = document.getElementById("detailPanel");
const cursorGlow = document.getElementById("cursorGlow");
const shuffleBtn = document.getElementById("shuffleBtn");
const statusText = document.getElementById("statusText");
const focusBtn = document.getElementById("focusBtn");
const contactForm = document.getElementById("contactForm");
const formResult = document.getElementById("formResult");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function renderIdeas() {
  ideaList.innerHTML = ideas.map((idea, index) => `
    <article class="idea-card" data-index="${index}">
      <small>${idea.code}</small>
      <h3>${idea.title}</h3>
      <p>${idea.short}</p>
    </article>
  `).join("");
}

function selectIdea(index) {
  const idea = ideas[index];
  document.querySelectorAll(".idea-card").forEach(card => card.classList.remove("active"));
  document.querySelector(`[data-index="${index}"]`).classList.add("active");

  detailPanel.innerHTML = `
    <p class="panel-kicker">${idea.code}</p>
    <h3>${idea.title}</h3>
    <p>${idea.detail}</p>
    <ul>
      ${idea.points.map(point => `<li>${point}</li>`).join("")}
    </ul>
  `;
}

renderIdeas();
ideaList.addEventListener("click", event => {
  const card = event.target.closest(".idea-card");
  if (!card) return;
  selectIdea(card.dataset.index);
});
selectIdea(0);

window.addEventListener("mousemove", event => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const moodPalettes = [
  ["#8b5cf6", "#22d3ee", "#f472b6", "Creative Mode"],
  ["#14b8a6", "#facc15", "#fb7185", "Solar Mode"],
  ["#60a5fa", "#c084fc", "#34d399", "Aurora Mode"],
  ["#f97316", "#ef4444", "#fde68a", "Meteor Mode"]
];

shuffleBtn.addEventListener("click", () => {
  const palette = moodPalettes[Math.floor(Math.random() * moodPalettes.length)];
  document.documentElement.style.setProperty("--primary", palette[0]);
  document.documentElement.style.setProperty("--secondary", palette[1]);
  document.documentElement.style.setProperty("--accent", palette[2]);
  statusText.textContent = palette[3];
});

focusBtn.addEventListener("click", () => {
  document.body.classList.toggle("focused");
  focusBtn.textContent = document.body.classList.contains("focused")
    ? "Matikan Focus"
    : "Aktifkan Focus";
});

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("nameInput").value.trim();
  const dream = document.getElementById("dreamInput").value.trim();

  formResult.textContent = `Halo ${name}, ide '${dream}' sudah masuk ke Nebula Archive. Saatnya dibangun jadi nyata.`;
  contactForm.reset();
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

document.querySelectorAll("[data-tilt]").forEach(card => {
  card.addEventListener("mousemove", event => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 12;
    const rotateX = ((y / rect.height) - 0.5) * -12;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
});
