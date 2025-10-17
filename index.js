// EXAM (random question) — unchanged
const questions = [
  "What is wudhu?",
  "How many rakats in Fajr?",
  "What breaks the fast?",
  "Conditions of Salah?",
  "What is tayammum?",
  "How many obligatory prayers?",
  "What is zakat nisab?",
  "What invalidates ghusl?",
  "What are makruh acts in salah?",
  "What is wajib in Eid prayer?"
];

document.getElementById("randomBtn")?.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * questions.length);
  alert("Random Question:\n\n" + questions[randomIndex]);
});

// No JS needed for chapter navigation anymore — anchors handle it.
