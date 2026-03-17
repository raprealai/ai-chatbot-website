const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const promptChips = document.querySelectorAll(".prompt-chip");

const keywordResponses = [
  {
    match: ["hello", "hi", "hey"],
    reply: "Hello. How can I help you today?"
  },
  {
    match: ["weather"],
    reply: "I cannot fetch live weather in this static demo, but I can help you phrase a forecast request or plan around weather scenarios."
  },
  {
    match: ["idea", "business", "startup"],
    reply: "Try narrowing the problem, audience, and distribution channel first. Good ideas become stronger when they solve one painful problem for one specific group."
  },
  {
    match: ["code", "javascript", "html", "css"],
    reply: "For frontend work, start with the smallest working UI, then layer style and interaction. That keeps debugging manageable."
  }
];

const fallbackReplies = [
  "That is an interesting prompt. In a real AI setup, this is where an API response would appear.",
  "I can help structure that. Break it into goal, constraints, and desired tone, then answer each part directly.",
  "This demo uses rule-based replies, but the interface is ready for a real backend or AI API integration.",
  "A concise answer would start with the core point, then add one example and one next step."
];

function addMessage(role, text) {
  const article = document.createElement("article");
  article.className = `message ${role}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "You" : "AI";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  article.append(avatar, bubble);
  chatMessages.appendChild(article);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(message) {
  const normalized = message.toLowerCase();
  const matched = keywordResponses.find(({ match }) =>
    match.some((keyword) => normalized.includes(keyword))
  );

  if (matched) {
    return matched.reply;
  }

  const index = Math.floor(Math.random() * fallbackReplies.length);
  return fallbackReplies[index];
}

function handleUserMessage(message) {
  addMessage("user", message);
  userInput.value = "";

  window.setTimeout(() => {
    const reply = getBotReply(message);
    addMessage("bot", reply);
  }, 500);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = userInput.value.trim();

  if (!message) {
    return;
  }

  handleUserMessage(message);
});

promptChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    userInput.value = chip.textContent.trim();
    handleUserMessage(userInput.value);
  });
});
