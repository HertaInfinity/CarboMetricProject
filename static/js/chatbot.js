const chatbotResponses = {
  "what is carbon footprint": "A carbon footprint is the total amount of greenhouse gases produced by human activities, usually measured in CO2 equivalents.",
  "how to take part in upcoming challenges": "Go to the 'Challenges' section from the dashboard and click on 'Join Challenge' under any active challenge.",
  "how to scan a bill": "Use the 'Scan Bill' option in the sidebar. Upload or take a photo of your bill to automatically extract carbon data.",
  "how are points calculated": "Points are based on your carbon-saving actions, such as reducing energy, recycling, and sustainable transport use.",
  "what is carbon wallet": "Your Carbon Wallet keeps track of all your carbon savings, points earned, and certified achievements.",
  "how to view leaderboard": "Click on the 'Leaderboard' from the sidebar to see top participants and global ranks.",
  "how to invite friends": "Use the invite option on the dashboard to share a referral link with your friends and earn bonus points!",
  "who can participate": "Anyone registered on CarbonMetric can participate in challenges and start reducing their carbon footprint."
};

function handleQuestion() {
  const input = document.getElementById("user-input");
  const chat = document.getElementById("chat");
  const userQuestion = input.value.trim().toLowerCase();

  if (!userQuestion) return;

  const userMessage = document.createElement("div");
  userMessage.className = "message user";
  userMessage.textContent = "You: " + input.value;
  chat.appendChild(userMessage);

  const response = chatbotResponses[userQuestion] || "Sorry, I couldn't understand that. Try asking something else.";
  const botMessage = document.createElement("div");
  botMessage.className = "message bot";
  botMessage.textContent = "Bot: " + response;
  chat.appendChild(botMessage);

  chat.scrollTop = chat.scrollHeight;
  input.value = "";
}
