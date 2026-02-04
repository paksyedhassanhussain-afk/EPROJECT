// Animation
 AOS.init({
            duration: 1000,
            once: true
        });

// Add To Cart System
document.addEventListener("DOMContentLoaded", function () {

  let total = 0;

  const cartBox   = document.getElementById("cartBox");
  const cartItems = document.getElementById("cartItems");
  const totalEl   = document.getElementById("totalPrice");
  const buyAllBtn = document.getElementById("buyAll");

  document.addEventListener("click", function (e) {

    
    const addBtn = e.target.closest(".add-to-cart");
    if (!addBtn) return;

  
    const card = addBtn.closest(".child-card, .slider-card, .Mtop");
    if (!card) return;

  
    const name =
      card.querySelector("p")?.innerText.trim() ||
      card.querySelector("h3, h4, h5")?.innerText.trim() ||
      "Product";

  
    let priceText = "";

    
    const priceDiv = card.querySelector(".price[data-tooltip]");
    if (priceDiv) {
      priceText = priceDiv.getAttribute("data-tooltip");
    }

    
    if (!priceText) {
      const p = card.querySelector("p");
      if (p) priceText = p.innerText;
    }

    const price = Number(priceText.replace(/[^0-9.]/g, ""));
    if (!price) return;

    
    cartBox.classList.add("active");

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${name}</span>
      <span>$${price}</span>
      <button class="remove-item">×</button>
    `;

    li.querySelector(".remove-item").onclick = () => {
      total -= price;
      totalEl.innerText = total;
      li.remove();
      if (!cartItems.children.length) {
        cartBox.classList.remove("active");
      }
    };

    cartItems.appendChild(li);
    total += price;
    totalEl.innerText = total;
  });

  
  buyAllBtn?.addEventListener("click", () => {
    if (!cartItems.children.length) return;

    alert("Your items have been submitted");

    cartItems.innerHTML = "";
    total = 0;
    totalEl.innerText = 0;
    cartBox.classList.remove("active");
  });

});


// Cards Dropdown
function toggleDrop(id){
  var drop = document.getElementById(id);

  var all = document.getElementsByClassName("dropdown");
  for(var i=0;i<all.length;i++){
    if(all[i] !== drop){
      all[i].style.display = "none";
    }
  }

  if(drop.style.display === "block"){
    drop.style.display = "none";
    return;
  }

  drop.style.display = "block";

  var cards = drop.getElementsByClassName("child-card");
  for(var i=0;i<cards.length;i++){
    cards[i].classList.remove("show");
  }

  for(let i=0;i<cards.length;i++){
    setTimeout(function(){
      cards[i].classList.add("show");
    }, i * 80);
  }
}

// Contact Form Alert
  function data(e){
  e.preventDefault(); // reload band
  alert("Your data has been filled ✅");

  e.target.reset();
}

// top product slider
const track = document.getElementById("track");
const cards = Array.from(track.children);

cards.forEach(card => {
  const clone = card.cloneNode(true);
  track.appendChild(clone);
});
