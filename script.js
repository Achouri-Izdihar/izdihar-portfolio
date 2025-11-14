// === Set current year ===
document.getElementById('year').textContent = new Date().getFullYear();

// === Typewriter effect ===
const tw = "Creative • Thoughtful • Curious";
const twEl = document.querySelector('.typewriter');
let tIndex = 0;

function typeTick() {
    if (!twEl) return;
    if (tIndex <= tw.length) {
        twEl.textContent = tw.slice(0, tIndex);
        tIndex++;
        setTimeout(typeTick, 50);
    }
}

window.addEventListener('load', typeTick);

// === Reveal on scroll + fill skill bars ===
(() => {
    const opts = { threshold: 0.15 };
    const revealCb = (entries, obs) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('show');
                obs.unobserve(e.target);
            }
        });
    };
    const obs = new IntersectionObserver(revealCb, opts);
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

(() => {
    const cb = (entries, obs) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const filler = e.target.querySelectorAll('.filler');
                filler.forEach(f => {
                    const v = f.dataset.value || 70;
                    f.style.width = v + '%';
                });
                obs.unobserve(e.target);
            }
        });
    };
    const o = new IntersectionObserver(cb, { threshold: 0.25 });
    document.querySelectorAll('.skills-grid').forEach(el => o.observe(el));
})();

// === Project modal ===
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');

document.querySelectorAll('.proj-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        modalTitle.textContent = btn.dataset.title;
        modalDesc.textContent = btn.dataset.desc;
        modal.setAttribute('aria-hidden', 'false');
    });
});

modal.querySelector('.close').addEventListener('click', () => {
    modal.setAttribute('aria-hidden', 'true');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.setAttribute('aria-hidden', 'true');
});

// Contact form handler (real email sending via Formspree)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = new FormData(contactForm);
        const response = await fetch("https://formspree.io/f/mwkjekdl", {
            method: "POST",
            body: data,
            headers: { 'Accept': 'application/json' }
        });
        if (response.ok) {
            alert("✅ Message sent successfully! I’ll reply to you by email soon.");
            contactForm.reset();
        } else {
            alert("❌ Something went wrong. Please try again later.");
        }
    });
}


// === Smooth navigation scroll ===
document.querySelectorAll('.side-nav .nav-link').forEach(a => {
    a.addEventListener('click', (ev) => {
        ev.preventDefault();
        const id = a.getAttribute('href').slice(1);
        document.getElementById(id).scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});



const modal1 = document.getElementById('projModal');
const modalTitle1 = document.getElementById('modal-title');
const modalDesc1 = document.getElementById('modal-desc');
const modalVideo = document.getElementById('modal-video');
const modalImage = document.getElementById('modal-image');
const modalBlend = document.getElementById('modal-blend');
const modalReport = document.getElementById('modal-report');
const closeBtn = modal1.querySelector('.close');

document.querySelectorAll('.proj1-btn').forEach(button => {
    button.addEventListener('click', () => {
        modalTitle1.textContent = button.dataset.title;
        modalDesc1.textContent = button.dataset.desc;
        modalBlend.href = button.dataset.blend;
        modalReport.href = button.dataset.report;

        // Show video if exists, otherwise show image
        if (button.dataset.video) {
            modalVideo.src = button.dataset.video;
            modalVideo.style.display = 'block';
            modalImage.style.display = 'none';
        } else {
            modalVideo.src = '';
            modalVideo.style.display = 'none';
            modalImage.src = button.closest('.project-card').querySelector('img').src;
            modalImage.style.display = 'block';
        }

        modal1.style.display = 'block';
    });
});

// Close modal
closeBtn.addEventListener('click', () => {
    modal1.style.display = 'none';
    modalVideo.pause();
});

window.addEventListener('click', (e) => {
    if (e.target === modal1) {
        modal1.style.display = 'none';
        modalVideo.pause();
    }
});
