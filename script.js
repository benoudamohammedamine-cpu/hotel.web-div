let btn = document.getElementById("learnMore");
let overlay = document.getElementById("Overlay");
let closeBtn = document.getElementById("closeOverlay");

btn.onclick = function() {
  overlay.style.display = "flex";
};

closeBtn.onclick = function() {
  overlay.style.display = "none";
};



document.querySelectorAll(".room-card").forEach(card => {

  let index = 0;
  let images = card.querySelectorAll("img");

  let nextBtn = card.querySelector(".next");
  let prevBtn = card.querySelector(".prev");

  function showImage(i) {
    images.forEach(img => img.classList.remove("active"));
    images[i].classList.add("active");
  };

  nextBtn.onclick = () => {
    index = (index + 1) % images.length;
    showImage(index);
  };

  prevBtn.onclick = () => {
    index = (index - 1 + images.length) % images.length;
    showImage(index);
  };

});


function goToBooking() {
  document.getElementById("booking").scrollIntoView({
    behavior: "smooth"
  });
}
const form = document.getElementById("bookingForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
  e.preventDefault(); 

  message.style.display = "block";
  message.textContent = "Booking confirmed ✅";

  form.reset(); 
  setTimeout(function() {
    message.style.display = "none";
} ,  2000);
});
