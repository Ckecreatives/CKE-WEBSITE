// ==========================================
// CREATIVE KINGS EMPIRE - JavaScript App
// ==========================================

// ==========================================
// FORM HANDLING WITH FORMSPREE
// ==========================================
class BookingForm_ {
  constructor() {
    this.form = document.getElementById("bookingForm");
    this.submitBtn = document.getElementById("submitBtn");
    this.btnText = document.getElementById("btnText");
    this.btnIcon = document.getElementById("btnIcon");
    this.formStatus = document.getElementById("formStatus");
    this.FORMSPREE_URL = "https://formspree.io/f/xqenvorb"; // Replace with your Formspree ID
    this.init();
  }

  init() {
    if (this.form) {
      this.form.addEventListener("submit", (e) => this.handleSubmit(e));
    }
  }

  getFormData() {
    const formData = new FormData(this.form);
    return {
      fullName: formData.get("fullName") || "",
      email: formData.get("email") || "",
      phone: formData.get("phone") || "",
      eventType: formData.get("eventType") || "",
      crewSize: formData.get("crewSize") || "",
      duration: formData.get("duration") || "",
      eventDate: formData.get("eventDate") || "",
      eventLocation: formData.get("eventLocation") || "",
      budget: formData.get("budget") || "",
      message: formData.get("message") || "",
      agree: formData.get("agree") === "on",
    };
  }

  setLoading(isLoading) {
    if (isLoading) {
      this.submitBtn.classList.add("loading");
      this.btnText.textContent = "Sending...";
      this.btnIcon.className = "fas fa-spinner";
    } else {
      this.submitBtn.classList.remove("loading");
      this.btnText.textContent = "Send Booking Request";
      this.btnIcon.className = "fas fa-paper-plane";
    }
  }

  showStatus(message, type) {
    this.formStatus.textContent = message;
    this.formStatus.className = `form-status ${type}`;
    this.formStatus.style.display = "block";

    if (type === "success") {
      setTimeout(() => {
        this.formStatus.style.display = "none";
      }, 6000);
    }
  }

  async handleSubmit(e) {
    e.preventDefault();

    const data = this.getFormData();

    // Basic validation
    if (
      !data.fullName ||
      !data.email ||
      !data.phone ||
      !data.eventType ||
      !data.crewSize ||
      !data.duration ||
      !data.eventDate ||
      !data.eventLocation ||
      !data.budget ||
      !data.message
    ) {
      this.showStatus("Please fill in all required fields.", "error");
      return;
    }

    if (!data.agree) {
      this.showStatus(
        "Please agree to be contacted regarding your booking inquiry.",
        "error"
      );
      return;
    }

    this.setLoading(true);

    try {
      // Prepare data for Formspree
      const formData = new FormData();
      formData.append("_subject", `New Booking Request from ${data.fullName}`);
      formData.append("Full Name", data.fullName);
      formData.append("Email", data.email);
      formData.append("Phone", data.phone);
      formData.append("Event Type", data.eventType);
      formData.append("Crew Size", data.crewSize);
      formData.append("Performance Duration", data.duration);
      formData.append("Event Date", data.eventDate);
      formData.append("Event Location", data.eventLocation);
      formData.append("Budget Range", data.budget);
      formData.append("Event Description", data.message);

      const response = await fetch(this.FORMSPREE_URL, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        this.showStatus(
          "Booking request sent successfully! We'll get back to you within 24 hours. 🎉",
          "success"
        );
        this.form.reset();
      } else {
        throw new Error("Failed to send booking request.");
      }
    } catch (error) {
      this.showStatus(
        "Oops! Something went wrong. Please try again or email us directly.",
        "error"
      );
      console.error("Form submission error:", error);
    } finally {
      this.setLoading(false);
    }
  }
}

// ==========================================
// NAVIGATION
// ==========================================
class Navigation_ {
  constructor() {
    this.navbar = document.getElementById("navbar");
    this.navToggle = document.getElementById("navToggle");
    this.navMenu = document.getElementById("navMenu");
    this.navLinks = document.querySelectorAll(".nav-link");
    this.init();
  }

  init() {
    // Mobile menu toggle
    this.navToggle.addEventListener("click", () => {
      this.navToggle.classList.toggle("active");
      this.navMenu.classList.toggle("active");
    });

    // Close menu on link click
    this.navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        this.navToggle.classList.remove("active");
        this.navMenu.classList.remove("active");
      });
    });

    // Scroll effect
    window.addEventListener("scroll", () => {
      this.handleScroll();
      this.updateActiveLink();
    });
  }

  handleScroll() {
    if (window.scrollY > 50) {
      this.navbar.classList.add("scrolled");
    } else {
      this.navbar.classList.remove("scrolled");
    }
  }

  updateActiveLink() {
    const sections = document.querySelectorAll("section[id]");
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id") || "";
      }
    });

    this.navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }
}

// ==========================================
// HERO SLIDESHOW
// ==========================================
class HeroSlideshow_ {
  constructor() {
    this.slides = document.querySelectorAll(".slide");
    this.currentSlide = 0;
    this.interval = 5000;
    this.init();
  }

  init() {
    if (this.slides.length > 1) {
      setInterval(() => this.nextSlide(), this.interval);
    }
  }

  nextSlide() {
    this.slides[this.currentSlide].classList.remove("active");
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.slides[this.currentSlide].classList.add("active");
  }
}

// ==========================================
// COUNTER ANIMATION
// ==========================================
class CounterAnimation_ {
  constructor() {
    this.counters = document.querySelectorAll(".stat-number");
    this.animated = false;
    this.init();
  }

  init() {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !this.animated) {
              this.animated = true;
              this.animateCounters();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.5 }
      );

      if (this.counters.length > 0) {
        observer.observe(
          this.counters[0].closest(".hero-stats") || this.counters[0]
        );
      }
    } else {
      this.counters.forEach((counter) => {
        counter.textContent = counter.getAttribute("data-target") || "0";
      });
    }
  }

  animateCounters() {
    this.counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute("data-target") || "0");
      const duration = 2000;
      const step = Math.ceil(target / (duration / 16));
      let current = 0;

      const increment = () => {
        current += step;
        if (current >= target) {
          counter.textContent = target.toString();
          return;
        }
        counter.textContent = current.toString();
        requestAnimationFrame(increment);
      };

      increment();
    });
  }
}

// ==========================================
// TESTIMONIAL SLIDER
// ==========================================
class TestimonialSlider_ {
  constructor() {
    this.track = document.getElementById("testimonialTrack");
    this.dots = document.querySelectorAll(".dot");
    this.currentIndex = 0;
    this.autoPlayInterval = null;
    this.init();
  }

  init() {
    if (!this.track || this.dots.length === 0) return;

    this.dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const index = parseInt(dot.getAttribute("data-index") || "0");
        this.goToSlide(index);
        this.resetAutoPlay();
      });
    });

    this.startAutoPlay();
  }

  goToSlide(index) {
    this.currentIndex = index;
    this.track.style.transform = `translateX(-${index * 100}%)`;
    this.dots.forEach((dot) => dot.classList.remove("active"));
    this.dots[index].classList.add("active");
  }

  startAutoPlay() {
    this.autoPlayInterval = window.setInterval(() => {
      const next = (this.currentIndex + 1) % this.dots.length;
      this.goToSlide(next);
    }, 4000);
  }

  resetAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
    this.startAutoPlay();
  }
}

// ==========================================
// FAQ ACCORDION
// ==========================================
class FAQAccordion_ {
  constructor() {
    this.items = document.querySelectorAll(".faq-item");
    this.init();
  }

  init() {
    this.items.forEach((item) => {
      const question = item.querySelector(".faq-question");
      question?.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Close all items
        this.items.forEach((i) => i.classList.remove("active"));

        // Toggle current
        if (!isActive) {
          item.classList.add("active");
        }
      });
    });
  }
}

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================
class ScrollReveal_ {
  constructor() {
    const sections = document.querySelectorAll(
      ".about, .services, .gallery, .booking, .testimonials, .faq, .contact"
    );
    sections.forEach((section) => {
      section.classList.add("fade-in");
    });

    this.elements = document.querySelectorAll(".fade-in");
    this.init();
  }

  init() {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
      );

      this.elements.forEach((el) => observer.observe(el));
    } else {
      this.elements.forEach((el) => el.classList.add("visible"));
    }
  }
}

// ==========================================
// SMOOTH SCROLL
// ==========================================
class SmoothScroll_ {
  constructor() {
    this.init();
  }

  init() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (href && href !== "#") {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        }
      });
    });
  }
}

// ==========================================
// INITIALIZE ALL CLASSES
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  new Navigation_();
  new HeroSlideshow_();
  new CounterAnimation_();
  new TestimonialSlider_();
  new FAQAccordion_();
  new ScrollReveal_();
  new SmoothScroll_();
  new BookingForm_();

  console.log("🏆 Creative Kings Empire — Website Loaded");
});
