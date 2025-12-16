// Ensure GSAP and ScrollTrigger are loaded in index.html (via CDN links)

document.addEventListener('DOMContentLoaded', () => {
  // 1. Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  // 2. HERO SECTION ANIMATION (Initial Load)
  // Stagger the hero elements (Role, Title, Subtitle, CTA) for a dramatic intro
  // FIX: Targets are now explicitly hidden and moved using the 'from' property.
  gsap.from('.hero-section > *', {
    opacity: 0,
    y: 50,
    rotationX: -10,
    stagger: 0.2, // Time between each element's start
    duration: 1,
    ease: 'power3.out',
  });

  // 3. NAVBAR STICKY ANIMATION (Subtle shrink/fade)
  gsap.to('.navbar', {
    paddingTop: '10px',
    paddingBottom: '10px',
    opacity: 0.9,
    scrollTrigger: {
      trigger: 'body',
      start: 'top -50px', // Start when user scrolls 50px down
      end: 'top -51px',
      toggleActions: 'play none none reverse', // Play on scroll down, reverse on scroll up
    },
  });

  // 4. SECTION HEADER ANIMATION (Reveal from bottom)
  gsap.utils.toArray('.section-title').forEach((title) => {
    gsap.from(title, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: title,
        start: 'top 90%', // Start animation when the title enters the viewport
        toggleActions: 'play none none reverse',
      },
    });
  });

  // 5. PROJECT CARDS ANIMATION (Staggered Reveal on Scroll)
  gsap.utils.toArray('.project-card').forEach((card) => {
    gsap.from(card, {
      opacity: 0,
      y: 50,
      scale: 0.95,
      duration: 0.6,
      ease: 'back.out(1.1)',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  // 6. SKILL CARD ANIMATION (3D Pop-up on Scroll)
  gsap.utils.toArray('.skill-card').forEach((card) => {
    gsap.from(card, {
      opacity: 0,
      rotationY: 90,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  // Optional: Interactive Mouse-Follow Effect (Light animation to feel trendy/heavy)
  document.body.addEventListener('mousemove', (e) => {
    // Simple Parallax Effect on the Hero Title for a dynamic feel
    const x = (e.clientX / window.innerWidth - 0.5) * 20; // -10 to 10
    const y = (e.clientY / window.innerHeight - 0.5) * 20; // -10 to 10

    gsap.to('.hero-title', {
      x: x * 0.5,
      y: y * 0.5,
      duration: 0.5,
      ease: 'power1.out',
    });
    gsap.to('.hero-subtitle', {
      x: x * -0.2,
      y: y * -0.2,
      duration: 0.5,
      ease: 'power1.out',
    });
  });
});
