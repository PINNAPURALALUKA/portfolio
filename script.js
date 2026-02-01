
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".progress").forEach(bar => {
    const value = bar.dataset.progress;
    const percentText = bar.parentElement.nextElementSibling;

    let count = 0;
    const timer = setInterval(() => {
      if (count >= value) {
        clearInterval(timer);
      } else {
        count++;
        percentText.textContent = count + "%";
      }
    }, 18);

    setTimeout(() => {
      bar.style.width = value + "%";
    }, 300);
  });
});


const modal = document.getElementById("certModal");
  const modalImg = document.getElementById("certImage");
  const closeBtn = document.querySelector(".close-btn");

  document.querySelectorAll(".cert-link").forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      modal.style.display = "flex";
      modalImg.src = this.dataset.img;
    });
  });

  closeBtn.onclick = () => {
    modal.style.display = "none";
  };

  modal.onclick = (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  }; 


var typed = new Typed("#element", {
  strings: ["Web Developer"],
  typeSpeed: 50,
  backSpeed: 50,
  loop: true,
  showCursor: false,
});

document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
      alert("Please fill in all fields.");
      return;
    }

    if (!validateEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert("Message sent successfully!");
    this.reset(); // Clear the form after submission
  });

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}
