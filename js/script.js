const menu=document.querySelector('#menu');
menu?.addEventListener('click',()=>{const open=document.querySelector('#nav').classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
const search=document.querySelector('#search'), semester=document.querySelector('#semester');
function update(){let n=0;document.querySelectorAll('tbody tr').forEach(row=>{row.hidden=!row.textContent.toLowerCase().includes(search.value.trim().toLowerCase())||(semester.value!=='all'&&row.dataset.semester!==semester.value);if(!row.hidden)n++;});document.querySelector('#count').textContent=n+' courses found';}
if(search){search.addEventListener('input',update);semester.addEventListener('change',update);update();}
const faculty=document.querySelector('#faculty-search');faculty?.addEventListener('input',()=>document.querySelectorAll('.content .card').forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(faculty.value.trim().toLowerCase())));
const filter=document.querySelector('#filter');filter?.addEventListener('change',()=>document.querySelectorAll('#news article').forEach(card=>card.hidden=filter.value!=='all'&&card.dataset.category!==filter.value));

// ==================================
// PROFESSIONAL WEBSITE ANIMATIONS
// ==================================

document.addEventListener("DOMContentLoaded", () => {

    // Scroll reveal animations

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealElements = document.querySelectorAll(
        "main section:not(.hero), .feature"
    );

    if (!reducedMotion && "IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    }

    // Animated statistics counters

    const counters = document.querySelectorAll("[data-target]");

    function animateCounter(counter) {

        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix || "";

        if (!Number.isFinite(target)) return;

        if (reducedMotion) {
            counter.textContent = target + suffix;
            return;
        }

        const duration = 1500;
        const start = performance.now();

        function updateCounter(now) {

            const progress = Math.min(
                (now - start) / duration, 1
            );

            counter.textContent =
                Math.floor(progress * target) + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }

        requestAnimationFrame(updateCounter);
    }

    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        counterObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.3 }
        );

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    // Back-to-top button

    const topButton = document.createElement("button");

    topButton.id = "backToTop";
    topButton.innerHTML = "&#8593;";
    topButton.setAttribute("aria-label", "Back to top");

    document.body.appendChild(topButton);

    function updateTopButton() {
        topButton.classList.toggle(
            "show", window.scrollY > 350
        );
    }

    window.addEventListener("scroll", updateTopButton);
    updateTopButton();

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });
    });

});
