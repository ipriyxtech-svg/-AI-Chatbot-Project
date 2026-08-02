const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");

// ✅ Enter key support
function handleEnter(e) {
  if (e.key === "Enter") {
    sendMessage();
  }
}

// ✅ Add message to UI
function addMessage(text, sender) {
  const div = document.createElement("div");
  div.classList.add("message", sender);
  div.innerText = text;
  chatBox.appendChild(div);

  chatBox.scrollTop = chatBox.scrollHeight;
}

// ✅ Send message to backend
async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, "user");
  userInput.value = "";

  // loading message
  const loading = document.createElement("div");
  loading.classList.add("message", "bot");
  loading.innerText = "Typing...";
  chatBox.appendChild(loading);

  try {
    const res = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await res.json();

    loading.remove();

    addMessage(data.reply || "No response", "bot");

  } catch (error) {
    loading.remove();
    addMessage("❌ Server error. Check backend.", "bot");
    console.error(error);
  }
}