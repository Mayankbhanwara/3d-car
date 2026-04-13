document.getElementById("reviewForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const rating = parseInt(document.getElementById("rating").value);
  const comment = document.getElementById("comment").value.trim();

  if (comment === "") {
    alert("Please enter a comment.");
    return;
  }

fetch('https://threed-car-website-2.onrender.com/reviews',{
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ rating, comment })
})
    .then(async res => {
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Server Error ${res.status}: ${text}`);
      }

      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        return res.json();
      } else {
        const text = await res.text();
        throw new Error("Expected JSON but got: " + text);
      }
    })
    .then(data => {
      alert("Review saved!");

      // ✅ Move UI update inside the .then() after successful save
      const commentBox = document.createElement("div");
      commentBox.classList.add("comment-box");
      commentBox.innerHTML = `<strong>Rating:</strong> ${rating}/5 <br> ${comment}`;

      commentBox.addEventListener("click", function () {
        document.getElementById("modalComment").innerHTML = `<strong>Rating:</strong> ${rating}/5 <br> ${comment}`;
        document.getElementById("commentModal").style.display = "block";
      });

      document.getElementById("commentSection").appendChild(commentBox);
      document.getElementById("reviewForm").reset();
    })
    .catch(err => {
      alert("Error saving review");
      console.error("Fetch error:", err);
    });
});

// Modal close
document.querySelector(".close").addEventListener("click", function () {
  document.getElementById("commentModal").style.display = "none";
});

window.addEventListener("click", function (event) {
  const modal = document.getElementById("commentModal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
});
