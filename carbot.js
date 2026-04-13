(() => {
  const chatbotWindow = document.getElementById("chatbot-window");
  const chatbotBody = document.getElementById("chatbot-body");
  const chatbotInput = document.getElementById("chatbot-input");
  const chatbotSend = document.getElementById("chatbot-send");
  const chatbotClose = document.getElementById("chatbot-close");

  if (!chatbotWindow || !chatbotBody || !chatbotInput || !chatbotSend) return;

  function isOpen() {
    return chatbotWindow.style.display === "block";
  }

  function open() {
    chatbotWindow.style.display = "block";
    chatbotInput.focus?.();
  }

  function close() {
    chatbotWindow.style.display = "none";
  }

  function toggle() {
    if (isOpen()) close();
    else open();
  }

  // Expose a stable API used by the menu item in `boot.html`
  window.toggleCarBot = toggle;

  // Optional: if a dedicated button exists on a page, wire it.
  const chatbotBtn = document.getElementById("chatbot-button");
  if (chatbotBtn) chatbotBtn.addEventListener("click", toggle);

  if (chatbotClose) chatbotClose.addEventListener("click", close);

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) close();
  });

  function appendMsg(cssClass, who, text) {
    const safe = document.createElement("div");
    safe.className = cssClass;
    safe.innerHTML = `<b>${who}:</b> `;
    safe.appendChild(document.createTextNode(text));
    chatbotBody.appendChild(safe);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
  }

  function getReply(userMsg) {
    let botReply = "Sorry, I don't understand that.";
    const responses = {
      hello: "Hi there! I'm CarBot. Ask me about car models, pricing, or features.",
      hi: "Hello! Need info about a car?",
      "price range": "Our cars range from 50,000 to 1,000,000 depending on the model.",
      "car model": "We have Sedan, SUV and Electric models.",
      "electric car available": "Yes! We offer electric models too.",
      bye: "Goodbye! Feel free to chat again.",
    };

    const lowerMsg = userMsg.toLowerCase();
    for (const key of Object.keys(responses)) {
      if (lowerMsg.includes(key)) return responses[key];
    }
    return botReply;
  }

  function send() {
    const userMsg = chatbotInput.value.trim();
    if (!userMsg) return;
    appendMsg("user-msg", "You", userMsg);
    chatbotInput.value = "";

    const botReply = getReply(userMsg);
    setTimeout(() => appendMsg("bot-msg", "CarBot", botReply), 300);
  }

  chatbotSend.addEventListener("click", send);
  chatbotInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      send();
    }
  });
})();
