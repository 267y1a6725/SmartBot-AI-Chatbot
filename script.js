const messages = document.querySelector("#messages");
const welcome = document.querySelector("#welcome");
const form = document.querySelector("#chat-form");
const input = document.querySelector("#message-input");

const responseBank = [
  { keys:["hello","hi","hey","good morning","good evening"], answer:"Hello! 👋 I'm SmartBot, your friendly study companion. You can ask me about study planning, time management, HTML, CSS, JavaScript, Java, or exam preparation." },
  { keys:["study plan","exam preparation","prepare for exam","exams"], answer:"Here is a simple exam preparation plan:\n\n1. List the subjects and topics you need to study.\n2. Divide large topics into small sections.\n3. Study for 25 minutes, then take a 5-minute break.\n4. Practise questions after each topic.\n5. Review your notes before sleeping.\n\nStart with one small topic today. 📚" },
  { keys:["time management","manage time","productive day"], answer:"Try these time-management tips:\n\n• Write down your three most important tasks.\n• Give each task a realistic time limit.\n• Use a 25-minute focus session followed by a 5-minute break.\n• Keep your phone away while studying.\n• Review your progress at the end of the day.\n\nConsistency matters more than perfection! ⏰" },
  { keys:["html"], answer:"HTML stands for HyperText Markup Language. It creates the structure of a web page. For example, headings use <h1>, paragraphs use <p>, and links use <a>. Think of HTML as the skeleton of a website." },
  { keys:["css"], answer:"CSS stands for Cascading Style Sheets. It controls how a website looks, including colors, fonts, spacing, and layout. If HTML is the skeleton, CSS is the clothing and design." },
  { keys:["javascript"," js ","programming"], answer:"JavaScript is a programming language that makes websites interactive. It can respond to button clicks, validate forms, update page content, and build applications such as chat interfaces." },
  { keys:["java"], answer:"Java is a popular object-oriented programming language. A Java program is made from classes and objects. It is used in backend systems, Android development, and many enterprise applications." },
  { keys:["motivat","quote"], answer:"“Great things are done by a series of small things brought together.” — Vincent van Gogh\n\nKeep learning, keep practising, and trust your progress. ✨" },
  { keys:["who are you","what can you do","help"], answer:"I'm SmartBot, a demonstration chatbot built with HTML, CSS, and JavaScript. I can share prepared tips about studying, exam planning, time management, and basic programming topics. Try asking: “Help me prepare for exams” or “Explain HTML”." },
  { keys:["thank"], answer:"You're welcome! 😊 Keep up the good work. Is there another study or programming topic you'd like to explore?" },
  { keys:["bye","goodbye"], answer:"Goodbye! Best wishes with your studies. Come back whenever you want to practise or plan your learning. 👋" }
];

function addMessage(text, sender) {
  welcome.classList.add("hidden");
  const row = document.createElement("div");
  row.className = `message ${sender}`;
  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.textContent = sender === "bot" ? "✦" : "You";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  row.append(avatar, bubble);
  messages.appendChild(row);
  document.querySelector("#chat-area").scrollTop = document.querySelector("#chat-area").scrollHeight;
}
function getReply(rawText) {
  const text = rawText.toLowerCase();
  const match = responseBank.find(item => item.keys.some(key => text.includes(key)));
  if (match) return match.answer;
  return "Thanks for your question! I'm currently a beginner demo chatbot with prepared responses, so I may not know that topic yet.\n\nTry asking me about:\n• Exam preparation\n• Time management\n• HTML, CSS or JavaScript\n• Java basics\n\nThis project can be extended with a real AI service in a future version.";
}
function sendMessage(text) {
  const clean = text.trim();
  if (!clean) return;
  addMessage(clean, "user");
  input.value = "";
  window.setTimeout(() => addMessage(getReply(clean), "bot"), 350);
}
form.addEventListener("submit", event => {
  event.preventDefault();
  sendMessage(input.value);
});
document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => sendMessage(button.dataset.prompt));
});
document.querySelector("#clear-chat").addEventListener("click", () => {
  messages.replaceChildren();
  welcome.classList.remove("hidden");
});
document.querySelector("#new-chat").addEventListener("click", () => {
  messages.replaceChildren();
  welcome.classList.remove("hidden");
  input.focus();
});
