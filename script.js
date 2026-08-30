document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  // Mobile navigation
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Book listing
  const bookList = document.querySelector("#book-list");

  const books = [
    {
      title: "The Midnight Library",
      author: "Matt Haig",
      category: "Fiction",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      category: "Self Development",
      image: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      category: "Classic",
      image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Ikigai",
      author: "Héctor García",
      category: "Lifestyle",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80"
    }
  ];

  if (bookList) {
    if (books.length === 0) {
      bookList.innerHTML = `
        <p class="empty-state">
          Our shelves are being refreshed. Please check back soon.
        </p>
      `;
    } else {
      bookList.innerHTML = books.map(book => `
        <article class="book-card">
          <img
            src="${book.image}"
            alt="Cover of ${book.title} by ${book.author}"
            loading="lazy"
          >
          <div class="book-card-content">
            <span>${book.category}</span>
            <h3>${book.title}</h3>
            <p>by ${book.author}</p>
          </div>
        </article>
      `).join("");
    }
  }

  // Contact form
  const form = document.querySelector(".contact-form");
  const status = document.querySelector(".form-status");

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = document.querySelector("#name");
      const email = document.querySelector("#email");
      const message = document.querySelector("#message");
      const submitButton = form.querySelector(".submit-btn");

      document.querySelectorAll(".error-message").forEach(el => {
        el.textContent = "";
      });

      let valid = true;

      if (!name.value.trim()) {
        const error = document.querySelector("#name-error");
        if (error) error.textContent = "Please enter your name.";
        valid = false;
      }

      if (!email.value.trim() || !email.validity.valid) {
        const error = document.querySelector("#email-error");
        if (error) error.textContent = "Please enter a valid email.";
        valid = false;
      }

      if (!message.value.trim()) {
        const error = document.querySelector("#message-error");
        if (error) error.textContent = "Please enter your message.";
        valid = false;
      }

      if (!valid) {
        if (status) {
          status.textContent = "Please fix the errors above.";
          status.className = "form-status error";
        }
        return;
      }

      submitButton.disabled = true;
submitButton.textContent = "Sending...";

try {
  // Simulate sending the message
  await new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve();
    }, 900);
  });

  if (status) {
    status.textContent = "Thank you! Your message has been received.";
    status.className = "form-status success";
  }

  form.reset();

} catch (error) {
  if (status) {
    status.textContent =
      "Something went wrong. Please try again later.";
    status.className = "form-status error";
  }
} finally {
  submitButton.disabled = false;
  submitButton.textContent = "Send Message";
}
    });
  }
});