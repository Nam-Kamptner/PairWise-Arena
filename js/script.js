
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#main-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const cookieBanner = document.querySelector("#cookie-banner");
  const cookieButton = document.querySelector("#accept-cookies");

  const acceptedAt = Number(localStorage.getItem("pairwise-arenaCookieNotice"));
  const expirationDate = new Date(acceptedAt);
  expirationDate.setMonth(expirationDate.getMonth() + 6);

  if (acceptedAt > 0 && Date.now() < expirationDate.getTime()) {
    if (cookieBanner) {
      cookieBanner.hidden = true;
    }
  } else {
    localStorage.removeItem("pairwise-arenaCookieNotice");
  }

  if (cookieButton && cookieBanner) {
    cookieButton.addEventListener("click", () => {
      localStorage.setItem("pairwise-arenaCookieNotice", Date.now());
      cookieBanner.hidden = true;
    });
  }

  const cartButtons = document.querySelectorAll("[data-cart-product]");
  const cartStatus = document.querySelector("#cart-status");

  cartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const product = button.getAttribute("data-cart-product");
      if (cartStatus) {
        cartStatus.textContent = product + " wurde dem Demo-Warenkorb hinzugefügt.";
      }
    });
  });

  const checkoutForm = document.querySelector("#checkout-form");
  const checkoutStatus = document.querySelector("#checkout-status");

  if (checkoutForm && checkoutStatus) {
    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      checkoutStatus.textContent = "Danke! Der Demo-Kauf wurde simuliert. Es wurden keine Daten gespeichert und keine Zahlung ausgelöst.";
      checkoutForm.reset();
    });
  }

  const contactForm = document.querySelector("#contact-form");
  const contactStatus = document.querySelector("#contact-status");

  if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      contactStatus.textContent = "Danke! Die Demo-Nachricht wurde lokal simuliert. Es wurden keine Daten versendet.";
      contactForm.reset();
    });
  }
});
