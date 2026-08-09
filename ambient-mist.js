/*
 * Ambient Mist Cursor
 * Copyright (c) 2026 Noguzadericshenskiy
 * SPDX-License-Identifier: MIT
 */

(() => {
    const canvas = document.getElementById("ambient-mist");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    if (!canvas || reduceMotion.matches || coarsePointer.matches) return;

    const settings = {
        maxParticles: 240,
        brightness: 0.14,
        sizeScale: 1.2,
        spreadScale: 1.2,
        colors: [
            [56, 189, 248],
            [34, 211, 238],
            [129, 140, 248],
        ],
    };

    const context = canvas.getContext("2d", { alpha: true });
    const particles = [];
    const pointer = { x: 0, y: 0, active: false };
    let previousTime = performance.now();

    function resize() {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
        canvas.width = Math.round(window.innerWidth * pixelRatio);
        canvas.height = Math.round(window.innerHeight * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    function addParticle(x, y, velocityX, velocityY, strength = 1) {
        const color = settings.colors[Math.floor(Math.random() * settings.colors.length)];
        const size = settings.sizeScale;
        const spread = settings.spreadScale;

        particles.push({
            x: x + (Math.random() - 0.5) * 15,
            y: y + (Math.random() - 0.5) * 15,
            velocityX: velocityX * 0.055 * spread + (Math.random() - 0.5) * 0.4 * spread,
            velocityY: velocityY * 0.055 * spread + (Math.random() - 0.5) * 0.4 * spread - 0.12 * spread,
            radius: (22 + Math.random() * 30) * strength * size,
            life: 1,
            decay: 0.009 + Math.random() * 0.008,
            color,
            phase: Math.random() * Math.PI * 2,
        });
    }

    function handlePointerMove(event) {
        const velocityX = pointer.active ? event.clientX - pointer.x : 0;
        const velocityY = pointer.active ? event.clientY - pointer.y : 0;
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;

        const distance = Math.hypot(velocityX, velocityY);
        const amount = Math.min(7, Math.max(2, Math.ceil(distance / 7)));

        for (let index = 0; index < amount; index += 1) {
            const progress = amount === 1 ? 1 : index / (amount - 1);
            addParticle(
                event.clientX - velocityX * (1 - progress),
                event.clientY - velocityY * (1 - progress),
                velocityX,
                velocityY,
                Math.min(1.25, 0.75 + distance / 110),
            );
        }

        if (particles.length > settings.maxParticles) {
            particles.splice(0, particles.length - settings.maxParticles);
        }
    }

    function draw(time) {
        const frameScale = Math.min(2, (time - previousTime) / 16.67);
        previousTime = time;
        context.clearRect(0, 0, window.innerWidth, window.innerHeight);
        context.globalCompositeOperation = "lighter";

        for (let index = particles.length - 1; index >= 0; index -= 1) {
            const particle = particles[index];
            particle.phase += 0.025 * frameScale;
            particle.x += (particle.velocityX + Math.sin(particle.phase) * 0.16) * frameScale;
            particle.y += (particle.velocityY + Math.cos(particle.phase * 0.7) * 0.1) * frameScale;
            particle.velocityX *= Math.pow(0.985, frameScale);
            particle.velocityY *= Math.pow(0.985, frameScale);
            particle.radius += 0.23 * settings.spreadScale * frameScale;
            particle.life -= particle.decay * frameScale;

            if (particle.life <= 0) {
                particles.splice(index, 1);
                continue;
            }

            const [red, green, blue] = particle.color;
            const gradient = context.createRadialGradient(
                particle.x,
                particle.y,
                0,
                particle.x,
                particle.y,
                particle.radius,
            );
            const alpha = Math.sin(Math.PI * particle.life) * settings.brightness;
            gradient.addColorStop(0, `rgba(${red}, ${green}, ${blue}, ${alpha})`);
            gradient.addColorStop(0.28, `rgba(${red}, ${green}, ${blue}, ${alpha * 0.62})`);
            gradient.addColorStop(1, `rgba(${red}, ${green}, ${blue}, 0)`);
            context.fillStyle = gradient;
            context.beginPath();
            context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            context.fill();
        }

        requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", () => { pointer.active = false; }, { passive: true });

    resize();
    requestAnimationFrame(draw);
})();
