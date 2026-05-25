/**
 * UDA Campaign Platform - 3D Kinetic Tilt Engine
 * Hardware-accelerated vanilla JS tracking for isometric surface depth
 */
document.addEventListener("DOMContentLoaded", () => {
    // Select all floating premium surfaces on the page
    const 3dCards = document.querySelectorAll(".surface-card, .donation-card");

    3dCards.forEach(card => {
        // Core tracking metrics
        let cardRect = card.getBoundingClientRect();
        
        // Dynamic boundary updates on window resizing or scrolling
        const updateRect = () => {
            cardRect = card.getBoundingClientRect();
        };
        window.addEventListener("resize", updateRect);
        window.addEventListener("scroll", updateRect);

        // Mouse Move Event listener - Calculate spatial rotation angles
        card.addEventListener("mousemove", (e) => {
            const mouseX = e.clientX - cardRect.left; // X coordinate inside card
            const mouseY = e.clientY - cardRect.top;  // Y coordinate inside card

            // Find center coordinates of the card
            const centerX = cardRect.width / 2;
            const centerY = cardRect.height / 2;

            // Calculate the angle displacement (-1 to 1 scale multiplied by maximum rotation degree)
            // Maximum tilt angle set to 12 degrees to keep prose content readable
            const maxTilt = 12; 
            const tiltX = ((centerY - mouseY) / centerY) * maxTilt;
            const tiltY = ((mouseX - centerX) / centerX) * maxTilt;

            // Apply hardware-accelerated 3D matrix transformation
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px) translateZ(15px) scale(1.025)`;
            card.style.transition = "transform 0.05s linear, box-shadow 0.1s ease";
        });

        // Mouse Leave Event listener - Restore flat baseline structure smoothly
        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) translateZ(0) scale(1)";
            card.style.transition = "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
        });
    });
});