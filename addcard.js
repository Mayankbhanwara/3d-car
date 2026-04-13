// function loadCart() {
//     let cart = JSON.parse(localStorage.getItem('cart')) || [];
//     let cartContainer = document.getElementById('cartItems');
//     cartContainer.innerHTML = ''; // Clear existing

//     if (cart.length === 0) {
//         cartContainer.innerHTML = '<p>No items in cart!</p>';
//         return;
//     }

//     cart.forEach((car, index) => {
//         cartContainer.innerHTML += `
//             <div class="col-12 col-md-6 col-lg-4 mb-3" id="card-${index}">
//                 <div class="card h-100">
//                     <button class="remove-btn" onclick="removeItem(${index})">&times;</button>
//                     <img src="${car.image}" class="card-img-top" alt="Car Image">
//                     <div class="card-body">
//                         <h5 class="card-title">${car.name}</h5>
//                         <p><strong>Model No:</strong> ${car.model}</p>
//                         <p><strong>Color:</strong> ${car.color}</p>
//                         <p><strong>Top Speed:</strong> ${car.speed}</p>
//                         <p><strong>Engine:</strong> ${car.engine}</p>
//                      <p><strong>SELECT FOR REGISTER: </strong> <input class="form-check-input" type="checkbox" id="check-${index}"></p>
//                     </div>
//                 </div>
//             </div>
//         `;
//     });
// }

// function removeItem(index) {
//     let cart = JSON.parse(localStorage.getItem('cart')) || [];
//     cart.splice(index, 1); // Remove item from array
//     localStorage.setItem('cart', JSON.stringify(cart)); // Save updated cart
//     loadCart(); // Reload cart items
// }

// // Load cart items on page load
// window.onload = loadCart;


function loadCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let cartContainer = document.getElementById('cartItems');
    cartContainer.innerHTML = '';
  
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>No items in cart!</p>';
        return;
    }
  
    cart.forEach((car, index) => {
        cartContainer.innerHTML += `
            <div class="col-12 col-md-6 col-lg-4 mb-3" id="card-${index}">
                <div class="card h-100">
                    <button class="remove-btn" onclick="removeItem(${index})">&times;</button>
                    <img src="${car.image}" class="card-img-top" alt="Car Image">
                    <div class="card-body">
                        <h5 class="card-title">${car.name}</h5>
                        <p><strong>Model No:</strong> ${car.model}</p>
                        <p><strong>Color:</strong> ${car.color}</p>
                        <p><strong>Top Speed:</strong> ${car.speed}</p>
                        <p><strong>Engine:</strong> ${car.engine}</p>
                        <p><strong>SELECT FOR REGISTER:</strong> 
                            <input class="form-check-input" type="checkbox" id="check-${index}" onclick="selectCar('${car.model}')">
                        </p>
                    </div>
                </div>
            </div>
        `;
    });
  
    // Add a Register button at the bottom
    cartContainer.innerHTML += `
        <div class="text-center mt-4">
            <a class="btn btn-outline-success" style="width:250px;" onclick="goToRegister()">Register</a>
        </div>
    `;
  }
  
  let selectedModel = "";
  
  function selectCar(model) {
    selectedModel = model; 
  }
  
  function goToRegister() {
    if (window.Auth && window.Auth.requireLogin) {
      if (!window.Auth.requireLogin("Please login/signup to register a car.")) return;
    }
    if (selectedModel) {
        localStorage.setItem('selectedCarModel', selectedModel); 
        window.location.href = 'registration.html';
    } else {
        alert("Please select a car before registering!");
    }
  }
  
  function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    if (window.UI && typeof window.UI.updateCartCount === "function") {
      window.UI.updateCartCount();
    }
    loadCart();
  }
  
  // Load cart items on page load
  window.onload = function () {
    if (window.Auth && window.Auth.requireLogin) {
      if (!window.Auth.requireLogin("Please login/signup to view your cart.")) return;
    }
    loadCart();
  };
  
  