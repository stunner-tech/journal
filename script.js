// script.js

function analyzeMood() {
  const input = document.getElementById("journalInput").value.toLowerCase();
  const resultDiv = document.getElementById("result");
  const historyDiv = document.getElementById("history");

  // Simple keyword-based "AI"
  let mood = "😐 Neutral";
  let color = "#555";

  if (input.includes("happy") || input.includes("great") || input.includes("amazing") || input.includes("love")) {
    mood = "😊 Happy";
    color = "#4CAF50";
  } else if (input.includes("sad") || input.includes("upset") || input.includes("cry") || input.includes("hate")) {
    mood = "😢 Sad";
    color = "#2196F3";
  } else if (input.includes("angry") || input.includes("mad") || input.includes("hate") || input.includes("annoyed")) {
    mood = "😠 Angry";
    color = "#F44336";
  }

  // Display result
  resultDiv.innerHTML = `Mood: <span style="color:$[color]">${mood}</span>`;
  resultDiv.style.color = color;

  // Save to "history"
  const entry = { text: input, mood: mood };
  let history = JSON.parse(localStorage.getItem("journalHistory") || "[]");
  history.push(entry);
  localStorage.setItem("journalHistory", JSON.stringify(history));

  // Show last 3 entries
  historyDiv.innerHTML = "<h3>Recent Entries</h3>" + 
    history.slice(-3).map(e => `<p><strong>${e.mood}</strong>: ${e.text}</p>`).join("");
}