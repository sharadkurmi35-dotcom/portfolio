/* ==========================================================================
   Sharad Kurmi — Portfolio Scripts
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initSpotlight();
    initScrollUI();
    initMobileMenu();
    initImageFallbacks();
    initRoleTyping();
    initRevealObserver();
    initFilters();
    initProjectModal();
    initResumeModal();
    initCopyButtons();
    initContactForm();
});

/* 1. Theme Toggle (Dark / Light persisted in localStorage) */
function initThemeToggle() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    const savedTheme = localStorage.getItem("sharad-portfolio-theme");
    const initialTheme = savedTheme === "light" ? "light" : "dark";
    applyTheme(initialTheme);

    toggleBtn.addEventListener("click", () => {
        const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        localStorage.setItem("sharad-portfolio-theme", nextTheme);
    });

    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        const icon = toggleBtn.querySelector("i");
        if (icon) {
            icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
        }
        toggleBtn.setAttribute(
            "aria-label",
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        );
    }
}

/* 2. Smooth Interpolated Cursor Glow (Desktop only) */
function initSpotlight() {
    const spotlight = document.querySelector(".spotlight");
    if (!spotlight) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let isActive = false;

    document.addEventListener("mousemove", (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        if (!isActive) {
            currentX = targetX;
            currentY = targetY;
            isActive = true;
            requestAnimationFrame(animateSpotlight);
        }
    });

    function animateSpotlight() {
        currentX += (targetX - currentX) * 0.16;
        currentY += (targetY - currentY) * 0.16;
        spotlight.style.left = `${currentX}px`;
        spotlight.style.top = `${currentY}px`;
        requestAnimationFrame(animateSpotlight);
    }
}

/* 3. Sticky Header Shadow and Active Nav Scroll-Spy */
function initScrollUI() {
    const header = document.getElementById("site-header");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    const updateOnScroll = () => {
        const scrollTop = window.scrollY;

        if (header) {
            header.classList.toggle("scrolled", scrollTop > 20);
        }

        let currentSectionId = "home";
        sections.forEach((section) => {
            const top = section.offsetTop - 130;
            if (scrollTop >= top) {
                currentSectionId = section.id;
            }
        });

        navLinks.forEach((link) => {
            const matches = link.getAttribute("data-section") === currentSectionId;
            link.classList.toggle("active", matches);
        });
    };

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();
}

/* 4. Accessible Mobile Drawer Menu */
function initMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    if (!menuToggle || !mobileMenu) return;

    const icon = menuToggle.querySelector("i");

    const setMenuState = (open) => {
        mobileMenu.hidden = !open;
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
        if (icon) {
            icon.className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        }
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuState(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            setMenuState(false);
        }
    });
}

/* 5. Clean SVG Fallback if External Profile CDN Fails */
function initImageFallbacks() {
    const applyFallback = (img) => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "true";
        const initials = img.dataset.fallbackInitials || "SK";
        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
                <defs>
                    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#1e3a8a"/>
                        <stop offset="100%" stop-color="#ea580c"/>
                    </linearGradient>
                </defs>
                <rect width="200" height="200" fill="url(#bg)"/>
                <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
                      font-family="Arial, sans-serif" font-weight="700" font-size="72" fill="#ffffff">${initials}</text>
            </svg>
        `.trim();
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    };

    document.querySelectorAll("img[data-fallback-initials]").forEach((img) => {
        if (img.complete && img.naturalWidth === 0) {
            applyFallback(img);
        }
        img.addEventListener("error", () => applyFallback(img));
    });
}

/* 6. Role Typing Animation in Hero */
function initRoleTyping() {
    const roleEl = document.getElementById("typed-role");
    if (!roleEl) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const roles = [
        "Full Stack Developer",
        "B.Tech (IT) Student",
        "Frontend UI Crafter",
        "JavaScript & API Builder"
    ];

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    setTimeout(tick, 1800);

    function tick() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            charIndex -= 1;
            roleEl.textContent = currentRole.slice(0, charIndex);
            if (charIndex <= 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(tick, 350);
                return;
            }
            setTimeout(tick, 45);
        } else {
            charIndex += 1;
            roleEl.textContent = currentRole.slice(0, charIndex);
            if (charIndex >= currentRole.length) {
                isDeleting = true;
                setTimeout(tick, 1800);
                return;
            }
            setTimeout(tick, 80);
        }
    }
}

/* 7. Scroll Reveal Observer */
function initRevealObserver() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;

    if (!("IntersectionObserver" in window)) {
        revealEls.forEach((el) => el.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
}

/* 8. Skills & Projects Filter Pills */
function initFilters() {
    setupFilterGroup("[data-skill-filter]", ".skill-card", "data-skill-filter", "data-category");
    setupFilterGroup("[data-project-filter]", ".project-card", "data-project-filter", "data-project-type");

    function setupFilterGroup(btnSelector, cardSelector, filterAttr, itemAttr) {
        const buttons = document.querySelectorAll(btnSelector);
        const cards = document.querySelectorAll(cardSelector);
        if (!buttons.length || !cards.length) return;

        buttons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const selected = btn.getAttribute(filterAttr);

                buttons.forEach((other) => {
                    const active = other === btn;
                    other.classList.toggle("active", active);
                    other.setAttribute("aria-selected", String(active));
                });

                cards.forEach((card) => {
                    const match = selected === "all" || card.getAttribute(itemAttr) === selected;
                    card.classList.toggle("is-hidden", !match);
                    if (match) {
                        card.classList.add("visible");
                    }
                });
            });
        });
    }
}

/* 9. Project Preview Modal */
function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");
    const modalImg = document.getElementById("modal-image");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalTags = document.getElementById("modal-tags");
    const modalLink = document.getElementById("modal-link");
    const modalCta = document.getElementById("modal-cta");

    if (!modal) return;

    let lastFocused = null;

    document.querySelectorAll(".preview-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            lastFocused = btn;
            modalImg.src = btn.dataset.image || "";
            modalImg.alt = `${btn.dataset.title || "Project"} preview`;
            modalTitle.textContent = btn.dataset.title || "Project";
            modalDesc.textContent = btn.dataset.desc || "";
            modalLink.href = btn.dataset.url || "#";
            modalCta.textContent = btn.dataset.cta || "Open Project";

            modalTags.innerHTML = "";
            (btn.dataset.tags || "")
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean)
                .forEach((tag) => {
                    const chip = document.createElement("span");
                    chip.textContent = tag;
                    modalTags.appendChild(chip);
                });

            modal.hidden = false;
            document.body.style.overflow = "hidden";
            closeBtn.focus();
        });
    });

    const closeModal = () => {
        modal.hidden = true;
        document.body.style.overflow = "";
        if (lastFocused) {
            lastFocused.focus();
            lastFocused = null;
        }
    };

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.hidden) {
            closeModal();
        }
    });
}

/* 9b. Resume Preview Modal */
function initResumeModal() {
    const openBtn = document.getElementById("open-resume-modal");
    const modal = document.getElementById("resume-modal");
    const closeBtn = document.getElementById("resume-modal-close");
    const frame = document.getElementById("resume-frame");
    if (!openBtn || !modal || !closeBtn || !frame) return;

    const closeModal = () => {
        modal.hidden = true;
        document.body.style.overflow = "";
        openBtn.focus();
    };

    openBtn.addEventListener("click", () => {
        if (!frame.getAttribute("src")) {
            frame.setAttribute("src", "Sharad_Kurmi_Resume.pdf");
        }
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    });

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.hidden) {
            closeModal();
        }
    });
}

/* 10. Copy-to-Clipboard Contact Buttons + Toast */
function initCopyButtons() {
    document.querySelectorAll(".copy-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const value = btn.dataset.copy;
            if (!value) return;

            try {
                await navigator.clipboard.writeText(value);
                showToast(`Copied "${value}" to clipboard!`);
            } catch {
                showToast("Copy failed — please select and copy manually.");
            }
        });
    });
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

/* 11. Contact Form Handling (EmailJS Primary + FormSubmit Fallback) */
function initContactForm() {
    const form = document.getElementById("contact-form");
    const submitBtn = document.getElementById("submit-btn");
    const statusBox = document.getElementById("form-status");
    if (!form || !submitBtn || !statusBox) return;

    const RECIPIENT_EMAIL = "sharadkurmi35@gmail.com";

    if (typeof emailjs !== "undefined") {
        emailjs.init({
            publicKey: "I-zf9H1GXif9zikPX"
        });
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = form.from_name.value.trim();
        const email = form.from_email.value.trim();
        const message = form.message.value.trim();

        if (!name || !email || !message) {
            showStatus("Please fill in your name, email, and message.", "error");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showStatus("Please enter a valid email address.", "error");
            return;
        }

        const btnLabel = submitBtn.querySelector(".btn-text");
        const btnIcon = submitBtn.querySelector("i");

        submitBtn.disabled = true;
        if (btnLabel) btnLabel.textContent = "Sending...";
        if (btnIcon) btnIcon.className = "fa-solid fa-spinner fa-spin";
        statusBox.hidden = true;

        let delivered = false;
        let lastErrorDetail = "";

        // Primary: EmailJS
        if (typeof emailjs !== "undefined") {
            try {
                await emailjs.sendForm("service_hw52q1l", "template_i8ijnud", form);
                delivered = true;
            } catch (error) {
                lastErrorDetail = error?.text || error?.message || "";
                console.warn("EmailJS delivery failed, trying FormSubmit fallback:", error);
            }
        }

        // Fallback: FormSubmit AJAX endpoint (delivers straight to Gmail once activated)
        if (!delivered) {
            try {
                const res = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        message,
                        _subject: `Portfolio Inquiry from ${name}`,
                        _replyto: email,
                        _template: "table",
                        _captcha: "false"
                    })
                });
                const data = await res.json().catch(() => ({}));
                if (res.ok && (data.success === "true" || data.success === true)) {
                    delivered = true;
                } else {
                    lastErrorDetail = data.message || lastErrorDetail;
                }
            } catch (fallbackErr) {
                console.warn("FormSubmit fallback failed:", fallbackErr);
            }
        }

        if (delivered) {
            showStatus("Message sent successfully! Thank you for reaching out.", "success");
            showToast("Message sent successfully!");
            form.reset();
        } else {
            const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
            const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
            const hint = lastErrorDetail
                ? `Could not send automatically (${lastErrorDetail}).`
                : "Could not send automatically right now.";
            showStatusWithMailto(hint, mailtoUrl);
        }

        submitBtn.disabled = false;
        if (btnLabel) btnLabel.textContent = "Send Message";
        if (btnIcon) btnIcon.className = "fa-solid fa-paper-plane";
    });

    function showStatus(text, type) {
        statusBox.textContent = text;
        statusBox.className = `form-status ${type}`;
        statusBox.hidden = false;
    }

    function showStatusWithMailto(text, mailtoUrl) {
        statusBox.innerHTML = "";
        const msgEl = document.createElement("div");
        msgEl.textContent = `${text} You can send it directly via your email app:`;
        const link = document.createElement("a");
        link.href = mailtoUrl;
        link.className = "status-mailto-link";
        link.innerHTML = '<i class="fa-solid fa-envelope" aria-hidden="true"></i> Open in Email App';
        statusBox.appendChild(msgEl);
        statusBox.appendChild(link);
        statusBox.className = "form-status error";
        statusBox.hidden = false;
    }
}
