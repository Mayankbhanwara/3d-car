const text = "WELCOME TO OUR COMPANY";
  const typeText = document.getElementById("typeText");
  let index = 0;

  function typeEffect() {
    if (index < text.length) {
      typeText.textContent += text.charAt(index);
      index++;
      setTimeout(typeEffect, 100);
    } else {
      setTimeout(() => {
        typeText.textContent = "";
        index = 0;
        typeEffect();
      }, 3000);
    }
  }

  window.onload = typeEffect;

  function showCustomAlert(event) {
    event.preventDefault();
    const alertBox = document.getElementById("customAlert");
    alertBox.style.display = "block";
    setTimeout(() => {
      alertBox.style.display = "none";
      window.location.href = "index1.html";
    }, 4000);
  }