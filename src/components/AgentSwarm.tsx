import { useCallback, useEffect, useRef } from 'react';
import { theme } from '@/lib/theme';

interface AgentSwarmProps {
  isActive: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSpeed: number;
  noiseOffsetX: number;
  noiseOffsetY: number;
  color: string;
  alpha: number;
  radius: number;
  trail: Array<{ x: number; y: number; alpha: number }>;
  spawnProgress: number;
  originX: number;
  originY: number;
}

// Detect mobile/touch for performance scaling
const isMobile =
  typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);

const PARTICLE_COUNT = isMobile ? 25 : 60;
const TRAIL_LENGTH = isMobile ? 8 : 16;
const CONNECTION_DISTANCE = isMobile ? 120 : 200;
const SPAWN_DURATION = 1400;

/**
 * Canvas-based particle system visualizing parallel AI agents.
 * Features flowing movement, trails, connections, and spawn animation.
 */
export function AgentSwarm({ isActive, className }: AgentSwarmProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  const spawnStartRef = useRef<number>(0);

  // Simple noise function using layered sine waves
  const noise = useCallback((x: number, y: number, t: number): number => {
    return (
      Math.sin(x * 0.01 + t * 0.001) * 0.5 +
      Math.sin(y * 0.012 + t * 0.0008) * 0.5 +
      Math.sin((x + y) * 0.008 + t * 0.0012) * 0.3 +
      Math.sin(x * 0.02 - y * 0.015 + t * 0.0006) * 0.2
    );
  }, []);

  // Initialize particles from center
  const initParticles = useCallback((width: number, height: number) => {
    const centerX = width / 2;
    const centerY = height / 2;
    const particles: Particle[] = [];

    const palette = [theme.colors.neonCyan, theme.colors.electricPurple, theme.colors.coral];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2 + Math.random() * 0.5;
      const color = palette[i % palette.length] ?? theme.colors.neonCyan;

      particles.push({
        x: centerX,
        y: centerY,
        vx: 0,
        vy: 0,
        baseSpeed: 0.6 + Math.random() * 1.1,
        noiseOffsetX: Math.random() * 1000,
        noiseOffsetY: Math.random() * 1000,
        color,
        alpha: 0,
        radius: 2.2 + Math.random() * 2.8,
        trail: [],
        spawnProgress: 0,
        originX: Math.cos(angle) * (150 + Math.random() * 200),
        originY: Math.sin(angle) * (100 + Math.random() * 150),
      });
    }

    particlesRef.current = particles;
    spawnStartRef.current = performance.now();
  }, []);

  // Update canvas size
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const rect = parent.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
    }

    // Re-init particles on resize
    if (particlesRef.current.length === 0 || !isActive) {
      initParticles(rect.width, rect.height);
    }
  }, [initParticles, isActive]);

  // Animation loop
  const animate = useCallback(
    (timestamp: number) => {
      if (!isActive) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      // Clear with trail fade - use lower opacity to keep background visible
      ctx.fillStyle = 'rgba(5, 5, 8, 0.08)';
      ctx.fillRect(0, 0, width, height);

      timeRef.current = timestamp;
      const spawnElapsed = timestamp - spawnStartRef.current;

      // Update and draw particles
      const particles = particlesRef.current;

      // Draw connections first (behind particles)
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        if (!p1) continue;

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          if (!p2) continue;

          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < CONNECTION_DISTANCE && p1.alpha > 0.3 && p2.alpha > 0.3) {
            const opacity =
              (1 - distance / CONNECTION_DISTANCE) * 0.3 * Math.min(p1.alpha, p2.alpha);
            ctx.strokeStyle = `rgba(128, 255, 234, ${opacity})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Update and draw each particle
      for (const particle of particles) {
        // Spawn animation
        if (particle.spawnProgress < 1) {
          particle.spawnProgress = Math.min(1, spawnElapsed / SPAWN_DURATION);
          const eased = 1 - (1 - particle.spawnProgress) ** 3;

          const centerX = width / 2;
          const centerY = height / 2;
          particle.x = centerX + particle.originX * eased;
          particle.y = centerY + particle.originY * eased;
          particle.alpha = eased;
        } else {
          // Flow field movement
          const noiseVal = noise(
            particle.x + particle.noiseOffsetX,
            particle.y + particle.noiseOffsetY,
            timestamp
          );

          const angle = noiseVal * Math.PI * 2;
          const targetVx = Math.cos(angle) * particle.baseSpeed;
          const targetVy = Math.sin(angle) * particle.baseSpeed;

          // Smooth velocity changes
          particle.vx += (targetVx - particle.vx) * 0.02;
          particle.vy += (targetVy - particle.vy) * 0.02;

          particle.x += particle.vx;
          particle.y += particle.vy;

          // Wrap around edges with margin
          const margin = 50;
          if (particle.x < -margin) particle.x = width + margin;
          if (particle.x > width + margin) particle.x = -margin;
          if (particle.y < -margin) particle.y = height + margin;
          if (particle.y > height + margin) particle.y = -margin;

          particle.alpha = 0.8 + Math.sin(timestamp * 0.002 + particle.noiseOffsetX) * 0.2;
        }

        // Update trail
        particle.trail.unshift({ x: particle.x, y: particle.y, alpha: particle.alpha });
        if (particle.trail.length > TRAIL_LENGTH) {
          particle.trail.pop();
        }

        // Draw trail
        for (let i = particle.trail.length - 1; i >= 0; i--) {
          const point = particle.trail[i];
          if (!point) continue;

          const trailAlpha = (1 - i / TRAIL_LENGTH) * 0.3 * point.alpha;
          const trailRadius = particle.radius * (1 - i / TRAIL_LENGTH) * 0.8;

          ctx.beginPath();
          ctx.arc(point.x, point.y, trailRadius, 0, Math.PI * 2);
          ctx.fillStyle =
            particle.color === theme.colors.neonCyan
              ? `rgba(128, 255, 234, ${trailAlpha})`
              : `rgba(225, 53, 255, ${trailAlpha})`;
          ctx.fill();
        }

        // Draw main particle with glow
        ctx.save();
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = isMobile ? 6 : 15;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          particle.color === theme.colors.neonCyan
            ? `rgba(128, 255, 234, ${particle.alpha})`
            : `rgba(225, 53, 255, ${particle.alpha})`;
        ctx.fill();

        // Extra glow layer (skip on mobile for performance)
        if (!isMobile) {
          ctx.shadowBlur = 25;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.radius * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${particle.alpha * 0.4})`;
          ctx.fill();
        }
        ctx.restore();
      }

      animationRef.current = requestAnimationFrame(animate);
    },
    [isActive, noise]
  );

  // Setup and cleanup
  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [resizeCanvas]);

  // Animation control
  useEffect(() => {
    if (isActive) {
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = window.devicePixelRatio || 1;
        const width = canvas.width / dpr;
        const height = canvas.height / dpr;

        // Clear on activation - keep transparent
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, width, height);
        }

        initParticles(width, height);
      }

      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isActive, animate, initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 ${className ?? ''}`}
      style={{ background: 'transparent' }}
    />
  );
}
