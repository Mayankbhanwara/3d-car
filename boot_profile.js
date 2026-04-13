function openProfile() {
    const modal = document.getElementById("profileModal");
    const container = document.getElementById("profileDisplay");
    const profileData = JSON.parse(localStorage.getItem("profile"));

    if (profileData) {
      container.innerHTML = `
          <h3>Name: ${profileData.name}</h3>
          <p><strong>Email:</strong> ${profileData.email}</p>
        `;
    } else {
      container.textContent = "No user data found.";
    }

    modal.style.display = "block";
  }

  function closeModal() {
    document.getElementById("profileModal").style.display = "none";
  }

  // Optional: close modal on click outside
  window.onclick = function (event) {
    const modal = document.getElementById("profileModal");
    if (event.target === modal) {
      modal.style.display = "none";
    }
  };
const text = "User Dashboard";

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function typeWriterLoop() {
  const el = document.getElementById("typing-text");
  if (!el) return;

  while (true) {
    // type
    for (let i = 0; i <= text.length; i++) {
      el.textContent = text.slice(0, i);
      await sleep(70);
    }
    await sleep(900);

    // delete
    for (let i = text.length; i >= 0; i--) {
      el.textContent = text.slice(0, i);
      await sleep(35);
    }
    await sleep(350);
  }
}

document.addEventListener("DOMContentLoaded", typeWriterLoop);
