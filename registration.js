const form = document.getElementById('carForm');
const inputs = form.querySelectorAll('input, textarea');

const phoneInput = document.getElementById('phone');
  const errorMessage = document.getElementById('phone-error');

  phoneInput.addEventListener('input', function () {
    const phoneValue = phoneInput.value;
    // Regular expression to check if value is only digits
    const isValid = /^[0-9]*$/.test(phoneValue);

    if (!isValid) {
      errorMessage.style.display = 'block';
    } else {
      errorMessage.style.display = 'none';
    }
        
  });

  document.getElementById("carForm").addEventListener("submit", function (e) {
    e.preventDefault();

    if (window.Auth && window.Auth.requireLogin) {
      if (!window.Auth.requireLogin("Please login/signup to submit car registration.")) return;
    }
  
    const form = e.target;
    const formData = new FormData(form);
  
    const data = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });
  
    fetch('https://threed-car-website-2.onrender.com/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(res => res.json())
      .then(response => {
        alert("Car registered successfully!");
        form.reset();
      })
      .catch(err => {
        alert("Error registering car.");
        console.error(err);
      });
  });
  

window.onload = function() {
  const selectedModel = localStorage.getItem('selectedCarModel');
  if (selectedModel) {
      document.getElementById('car_model_input').value = selectedModel;
  }
};
