// Real-time Chat App - Day 55
// Basic message sending functionality

const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const chatMessages = document.getElementById("chatMessages");

// Send message function
function sendMessage() {
  const messageText = messageInput.value.trim();

  if (messageText === "") {
    return;
  }

  // Create message element
  const messageGroup = document.createElement("div");
  messageGroup.className = "message-group message-group--sent";

  const message = document.createElement("div");
  message.className = "message";

  const messageP = document.createElement("p");
  messageP.textContent = messageText;

  const messageTime = document.createElement("span");
  messageTime.className = "message-time";
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  messageTime.textContent = `${displayHours}:${minutes
    .toString()
    .padStart(2, "0")} ${ampm}`;

  message.appendChild(messageP);
  message.appendChild(messageTime);
  messageGroup.appendChild(message);

  // Add to chat
  chatMessages.appendChild(messageGroup);

  // Clear input
  messageInput.value = "";

  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Simulate received message after 1 second (for demo)
  setTimeout(() => {
    const receivedGroup = document.createElement("div");
    receivedGroup.className = "message-group message-group--received";

    const receivedMessage = document.createElement("div");
    receivedMessage.className = "message";

    const receivedP = document.createElement("p");
    receivedP.textContent = "Got it! Thanks for the message.";

    const receivedTime = document.createElement("span");
    receivedTime.className = "message-time";
    const receivedNow = new Date();
    const receivedHours = receivedNow.getHours();
    const receivedMinutes = receivedNow.getMinutes();
    const receivedAmpm = receivedHours >= 12 ? "PM" : "AM";
    const receivedDisplayHours = receivedHours % 12 || 12;
    receivedTime.textContent = `${receivedDisplayHours}:${receivedMinutes
      .toString()
      .padStart(2, "0")} ${receivedAmpm}`;

    receivedMessage.appendChild(receivedP);
    receivedMessage.appendChild(receivedTime);
    receivedGroup.appendChild(receivedMessage);

    chatMessages.appendChild(receivedGroup);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 1000);
}

// Event listeners
sendButton.addEventListener("click", sendMessage);

messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

// Auto-scroll to bottom on load
window.addEventListener("load", () => {
  chatMessages.scrollTop = chatMessages.scrollHeight;
});

