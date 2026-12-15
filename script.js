const schoolConfig = {
  address: "",
  phone: "",
  email: "",
  whatsapp: "",
  programmeAgeRanges: {}
};

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

document.querySelectorAll(".faq-item button").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

const form = document.querySelector("#admission-form");
const formStatus = form.querySelector(".form-status");
const submitButton = form.querySelector(".form-submit");

function isValidIndianMobile(value) {
  const digits = value.replace(/\D/g, "").replace(/^91/, "");
  return /^[6-9]\d{9}$/.test(digits);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  formStatus.textContent = "";
  formStatus.className = "form-status";

  const requiredFields = [...form.querySelectorAll("[required]")];
  let firstInvalid = null;
  requiredFields.forEach(field => {
    const invalid = !field.value.trim();
    field.classList.toggle("invalid", invalid);
    if (invalid && !firstInvalid) firstInvalid = field;
  });

  const mobile = form.elements.mobile;
  if (mobile.value.trim() && !isValidIndianMobile(mobile.value)) {
    mobile.classList.add("invalid");
    if (!firstInvalid) firstInvalid = mobile;
  }

  const email = form.elements.email;
  if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    email.classList.add("invalid");
    if (!firstInvalid) firstInvalid = email;
  }

  if (firstInvalid) {
    formStatus.textContent = firstInvalid.id === "mobile" ? "Please enter a valid 10-digit Indian mobile number." : "Please complete the required fields.";
    formStatus.classList.add("error");
    firstInvalid.focus();
    return;
  }

  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "Preparing Enquiry...";
  window.setTimeout(() => {
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "Submit Enquiry";
    formStatus.textContent = "Thank you. This demo has not submitted or saved any personal data. Connect a secure form service to receive enquiries.";
    formStatus.classList.add("success");
  }, 650);
});

form.querySelectorAll("input, select, textarea").forEach(field => {
  field.addEventListener("input", () => field.classList.remove("invalid"));
});

const filterButtons = document.querySelectorAll(".gallery-filters button");
const galleryItems = document.querySelectorAll(".gallery-item");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    galleryItems.forEach(item => item.classList.toggle("hidden", filter !== "all" && item.dataset.category !== filter));
  });
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("p");
function closeLightbox() { lightbox.hidden = true; lightboxImage.src = ""; }
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });

const testimonialCards = [...document.querySelectorAll(".testimonial-card")];
let testimonialIndex = 0;
function showTestimonial(index) {
  testimonialCards.forEach(card => card.classList.remove("active"));
  testimonialIndex = (index + testimonialCards.length) % testimonialCards.length;
  testimonialCards[testimonialIndex].classList.add("active");
}
document.querySelector(".carousel-prev").addEventListener("click", () => showTestimonial(testimonialIndex - 1));
document.querySelector(".carousel-next").addEventListener("click", () => showTestimonial(testimonialIndex + 1));

const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 600), { passive:true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.querySelector("#year").textContent = new Date().getFullYear();

const programmeDetails = {
  "play-group": {
    title: "Play Group",
    image: "https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=900&q=86",
    alt: "Young children enjoying Play Group activities",
    summary: "Play Group introduces little learners to routines, friendships and sensory discovery through joyful, gentle experiences.",
    details: [["Learning focus", "Sensory play and first routines"], ["Daily experience", "Stories, music, movement and free play"], ["Social growth", "Sharing, turn-taking and group comfort"], ["Age guidance", "Age range to be confirmed"]]
  },
  nursery: {
    title: "Nursery",
    image: "https://images.unsplash.com/photo-1602030028438-4cf153cbae9e?auto=format&fit=crop&w=900&q=86",
    alt: "Nursery children learning through activities",
    summary: "Nursery builds confidence through language, creative expression, movement and meaningful early-learning activities.",
    details: [["Learning focus", "Language, colours and early concepts"], ["Creative time", "Drawing, craft and imaginative play"], ["Foundation skills", "Listening, speaking and coordination"], ["Age guidance", "Age range to be confirmed"]]
  },
  lkg: {
    title: "Lower Kindergarten",
    image: "https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&w=900&q=86",
    alt: "LKG children taking part in classroom activities",
    summary: "Lower Kindergarten strengthens early literacy, numeracy and communication through stories, projects and hands-on exploration.",
    details: [["Learning focus", "Phonics, numbers and observation"], ["Daily experience", "Themed projects and guided learning"], ["Social growth", "Collaboration and independent choices"], ["Age guidance", "Age range to be confirmed"]]
  },
  ukg: {
    title: "Upper Kindergarten",
    image: "https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=900&q=86",
    alt: "UKG students collaborating on creative learning",
    summary: "Upper Kindergarten encourages curiosity, confident communication and independent thinking in preparation for the next stage.",
    details: [["Learning focus", "Reading readiness and number concepts"], ["Thinking skills", "Puzzles, experiments and problem-solving"], ["Personal growth", "Confidence, responsibility and expression"], ["Age guidance", "Age range to be confirmed"]]
  }
};

const programmeModal = document.querySelector(".programme-modal");
const programmeModalImage = programmeModal.querySelector(".programme-modal-photo img");
const programmeModalTitle = document.querySelector("#programme-modal-title");
const programmeModalSummary = programmeModal.querySelector(".programme-modal-summary");
const programmeDetailGrid = programmeModal.querySelector(".programme-detail-grid");

function openProgramme(key) {
  const details = programmeDetails[key];
  if (!details) return;
  programmeModalImage.src = details.image;
  programmeModalImage.alt = details.alt;
  programmeModalTitle.textContent = details.title;
  programmeModalSummary.textContent = details.summary;
  programmeDetailGrid.innerHTML = details.details.map(([title, text]) =>
    `<div><strong>${title}</strong><span>${text}</span></div>`
  ).join("");
  programmeModal.querySelector(".programme-enquiry").dataset.programmeName =
    details.title === "Lower Kindergarten" ? "Lower Kindergarten (LKG)" :
    details.title === "Upper Kindergarten" ? "Upper Kindergarten (UKG)" :
    details.title;
  programmeModal.hidden = false;
  document.body.classList.add("menu-open");
}

function closeProgramme() {
  programmeModal.hidden = true;
  document.body.classList.remove("menu-open");
}

document.querySelectorAll(".programme-link").forEach(button => {
  button.addEventListener("click", () => openProgramme(button.dataset.programme));
});
programmeModal.querySelector(".programme-modal-close").addEventListener("click", closeProgramme);
programmeModal.addEventListener("click", event => {
  if (event.target === programmeModal) closeProgramme();
});

const admissionModal = document.querySelector(".admission-modal");
const popupForm = admissionModal.querySelector(".admission-popup-form");
const popupStatus = popupForm.querySelector(".form-status");
const popupSubmit = popupForm.querySelector(".form-submit");

function openAdmission(preferredProgramme) {
  closeProgramme();
  admissionModal.hidden = false;
  document.body.classList.add("menu-open");
  if (preferredProgramme) {
    popupForm.elements.programme.value = preferredProgramme;
  }
  window.setTimeout(() => popupForm.elements.parentName.focus(), 100);
}

function closeAdmission() {
  admissionModal.hidden = true;
  document.body.classList.remove("menu-open");
}

document.querySelectorAll("[data-open-admission]").forEach(button => {
  button.addEventListener("click", () => openAdmission(button.dataset.programmeName));
});
document.querySelector(".float-admission").addEventListener("click", event => {
  event.preventDefault();
  openAdmission();
});
document.querySelector(".admission-modal-close").addEventListener("click", closeAdmission);
admissionModal.addEventListener("click", event => {
  if (event.target === admissionModal) closeAdmission();
});

let admissionAutoOpened = false;
window.addEventListener("scroll", () => {
  if (!admissionAutoOpened && window.scrollY >= 350) {
    admissionAutoOpened = true;
    openAdmission();
  }
}, { passive: true });

popupForm.querySelectorAll("input, select, textarea").forEach(field => {
  field.addEventListener("input", () => field.classList.remove("invalid"));
});

popupForm.addEventListener("submit", event => {
  event.preventDefault();
  popupStatus.textContent = "";
  popupStatus.className = "form-status";
  let firstInvalid = null;
  popupForm.querySelectorAll("[required]").forEach(field => {
    const invalid = !field.value.trim();
    field.classList.toggle("invalid", invalid);
    if (invalid && !firstInvalid) firstInvalid = field;
  });
  if (popupForm.elements.mobile.value.trim() && !isValidIndianMobile(popupForm.elements.mobile.value)) {
    popupForm.elements.mobile.classList.add("invalid");
    if (!firstInvalid) firstInvalid = popupForm.elements.mobile;
  }
  if (popupForm.elements.email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(popupForm.elements.email.value.trim())) {
    popupForm.elements.email.classList.add("invalid");
    if (!firstInvalid) firstInvalid = popupForm.elements.email;
  }
  if (firstInvalid) {
    popupStatus.textContent = firstInvalid.name === "mobile" ? "Please enter a valid 10-digit Indian mobile number." : "Please complete the required fields.";
    popupStatus.classList.add("error");
    firstInvalid.focus();
    return;
  }
  popupSubmit.disabled = true;
  popupSubmit.querySelector("span").textContent = "Preparing Enquiry...";
  window.setTimeout(() => {
    popupSubmit.disabled = false;
    popupSubmit.querySelector("span").textContent = "Submit Enquiry";
    popupStatus.textContent = "Thank you. This demo has not submitted or saved your details.";
    popupStatus.classList.add("success");
  }, 650);
});

let galleryLightboxIndex = 0;
function visibleGalleryItems() {
  return [...galleryItems].filter(item => !item.classList.contains("hidden"));
}
function showLightboxAtIndex(index) {
  const visibleItems = visibleGalleryItems();
  if (!visibleItems.length) return;
  galleryLightboxIndex = (index + visibleItems.length) % visibleItems.length;
  const item = visibleItems[galleryLightboxIndex];
  const sourceImage = item.querySelector("img");
  lightboxImage.src = sourceImage.src;
  lightboxImage.alt = sourceImage.alt;
  lightboxCaption.textContent = item.dataset.caption;
  lightbox.hidden = false;
}
galleryItems.forEach(item => {
  item.addEventListener("click", () => showLightboxAtIndex(visibleGalleryItems().indexOf(item)));
});
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showLightboxAtIndex(galleryLightboxIndex - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showLightboxAtIndex(galleryLightboxIndex + 1));

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (!lightbox.hidden) closeLightbox();
    if (!programmeModal.hidden) closeProgramme();
    if (!admissionModal.hidden) closeAdmission();
  }
  if (!lightbox.hidden && event.key === "ArrowLeft") showLightboxAtIndex(galleryLightboxIndex - 1);
  if (!lightbox.hidden && event.key === "ArrowRight") showLightboxAtIndex(galleryLightboxIndex + 1);
});
