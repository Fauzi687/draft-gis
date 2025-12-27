// DOM Elements
const header = document.getElementById("header")
const menuBtn = document.getElementById("menuBtn")
const mobileMenu = document.getElementById("mobileMenu")
const hamburger = menuBtn.querySelector(".hamburger")
const backToTop = document.getElementById("backToTop")
const particles = document.getElementById("particles")
const profilModal = document.getElementById("profilModal") || null
const profilBtn =
  document.querySelector('[data-action="open-profil"]') || document.querySelector('a[href="tentang.html"]')
const modalClose = profilModal ? profilModal.querySelector(".modal-close") : null
const filterBtns = document.querySelectorAll(".filter-btn")
const newsCards = document.querySelectorAll("[data-category]")
const statsValue = document.querySelectorAll(".stats-value[data-target]")
const paginationBtns = document.querySelectorAll(".pagination-btn")

// Header Scroll Effect
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  // Header background
  if (currentScroll > 50) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }

  // Back to top button
  if (currentScroll > 500) {
    backToTop.classList.add("visible")
  } else {
    backToTop.classList.remove("visible")
  }

  lastScroll = currentScroll
})

// Mobile Menu Toggle
menuBtn.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  mobileMenu.classList.toggle("open")
})

// Close mobile menu on link click
document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    mobileMenu.classList.remove("open")
  })
})

// Back to Top
backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Reveal on Scroll Animation
const revealElements = document.querySelectorAll(".reveal-on-scroll")

const revealOnScroll = () => {
  revealElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top
    const windowHeight = window.innerHeight

    if (elementTop < windowHeight - 100) {
      el.classList.add("revealed")
    }
  })
}

window.addEventListener("scroll", revealOnScroll)
window.addEventListener("load", revealOnScroll)

// Counter Animation
const counterElements = document.querySelectorAll(".stat-number")
let counterAnimated = false

const animateCounters = () => {
  if (counterAnimated) return

  const heroSection = document.getElementById("beranda")
  const heroBottom = heroSection.getBoundingClientRect().bottom

  if (heroBottom > 0 && heroBottom < window.innerHeight + 200) {
    counterAnimated = true

    counterElements.forEach((counter) => {
      const target = Number.parseInt(counter.getAttribute("data-target"))
      const duration = 2000
      const step = target / (duration / 16)
      let current = 0

      const updateCounter = () => {
        current += step
        if (current < target) {
          counter.textContent = Math.floor(current).toLocaleString()
          requestAnimationFrame(updateCounter)
        } else {
          counter.textContent = target.toLocaleString()
        }
      }

      updateCounter()
    })
  }
}

window.addEventListener("scroll", animateCounters)
window.addEventListener("load", animateCounters)

// Create Particles
const createParticles = () => {
  const particleCount = 30

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div")
    particle.className = "particle"
    particle.style.left = Math.random() * 100 + "%"
    particle.style.top = Math.random() * 100 + "%"
    particle.style.animationDelay = Math.random() * 6 + "s"
    particle.style.animationDuration = Math.random() * 4 + 4 + "s"
    particle.style.opacity = Math.random() * 0.5 + 0.2
    particle.style.width = Math.random() * 4 + 2 + "px"
    particle.style.height = particle.style.width
    particles.appendChild(particle)
  }
}

createParticles()

// Parallax Effect for Hero Background
const heroSection = document.getElementById("beranda")
const heroBg = document.querySelector(".hero-bg")

window.addEventListener("scroll", () => {
  if (heroSection) {
    const scrolled = window.pageYOffset
    const rate = scrolled * 0.3

    if (heroBg) {
      heroBg.style.transform = `scale(1.1) translateY(${rate}px)`
    }
  }
})

// Active Navigation Link
const sections = document.querySelectorAll("section[id]")
const navLinks = document.querySelectorAll(".nav-link")

const updateActiveLink = () => {
  const scrollPos = window.scrollY + 100

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.offsetHeight
    const sectionId = section.getAttribute("id")

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active")
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active")
        }
      })
    }
  })
}

window.addEventListener("scroll", updateActiveLink)

// Image Lazy Loading
document.addEventListener("DOMContentLoaded", () => {
  const lazyImages = document.querySelectorAll("img[data-src]")

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.removeAttribute("data-src")
        observer.unobserve(img)
      }
    })
  })

  lazyImages.forEach((img) => imageObserver.observe(img))
})

// Tilt Effect for Feature Cards
const featureCards = document.querySelectorAll(".feature-card")

featureCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateX(8px)`
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateX(0)"
  })
})

// Service Cards Hover Effect
const serviceCards = document.querySelectorAll(".service-card")

serviceCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.background = "linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(255, 255, 255, 1))"
  })

  card.addEventListener("mouseleave", () => {
    card.style.background = "#fff"
  })
})

// Profile Modal
if (profilModal) {
  // Open modal from CTA button (if element exists)
  const cta = document.querySelector('a[href="tentang.html"]')
  if (cta && cta.textContent.includes("Profil Kecamatan")) {
    cta.addEventListener("click", (e) => {
      // Allow normal navigation instead of modal
    })
  }

  // Close button functionality
  const modalCloseButtons = profilModal.querySelectorAll(".modal-close")
  modalCloseButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      profilModal.classList.remove("active")
    })
  })

  // Close when clicking outside modal
  profilModal.addEventListener("click", (e) => {
    if (e.target === profilModal) {
      profilModal.classList.remove("active")
    }
  })

  // Close button text (X) functionality
  const closeBtn = profilModal.querySelector("button.modal-close")
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      profilModal.classList.remove("active")
    })
  }
}

// News Filter
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter")

    filterBtns.forEach((b) => b.classList.remove("active"))
    btn.classList.add("active")

    newsCards.forEach((card) => {
      if (filter === "all" || card.getAttribute("data-category") === filter) {
        card.style.display = "block"
        setTimeout(() => card.classList.add("revealed"), 10)
      } else {
        card.style.display = "none"
        card.classList.remove("revealed")
      }
    })
  })
})

// Counter Animation for Stats
const animateStats = () => {
  statsValue.forEach((stat) => {
    const target = Number.parseInt(stat.getAttribute("data-target"))
    const duration = 1500
    const step = target / (duration / 16)
    let current = 0

    const updateStat = () => {
      current += step
      if (current < target) {
        stat.textContent = Math.floor(current).toLocaleString()
        requestAnimationFrame(updateStat)
      } else {
        stat.textContent = target.toLocaleString()
      }
    }

    // Trigger animation when stats card is in view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !stat.classList.contains("animated")) {
          stat.classList.add("animated")
          updateStat()
        }
      })
    })

    observer.observe(stat)
  })
}

document.addEventListener("DOMContentLoaded", animateStats)

// Smooth scroll for pagination
paginationBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    paginationBtns.forEach((b) => b.classList.remove("active"))
    if (btn.textContent && !["<", ">"].includes(btn.textContent)) {
      btn.classList.add("active")
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
  })
})
