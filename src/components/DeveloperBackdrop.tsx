import React, { useEffect, useRef } from 'react';
import { Database, Cpu, Code2, Braces, Terminal, Layers, Globe, Server } from 'lucide-react';

interface FloatingCodeToken {
  text: string;
  top: string;
  left: string;
  tone: 'blue' | 'red' | 'white';
  delay: string;
  slow?: boolean;
}

const CODE_TOKENS: FloatingCodeToken[] = [
  { text: 'const mernStack = ["MongoDB", "Express", "React", "Node"];', top: '9%', left: '5%', tone: 'blue', delay: '0s' },
  { text: '<section className="glass-panel" />', top: '16%', left: '68%', tone: 'white', delay: '-2.5s', slow: true },
  { text: 'backdrop-filter: blur(18px);', top: '28%', left: '12%', tone: 'blue', delay: '-5s', slow: true },
  { text: 'app.listen(3000, () => console.log("API Ready"));', top: '36%', left: '72%', tone: 'red', delay: '-1.5s' },
  { text: 'useEffect(() => { initScrollTrigger(); }, []);', top: '49%', left: '4%', tone: 'white', delay: '-4s' },
  { text: 'await db.collection("projects").find().toArray();', top: '57%', left: '66%', tone: 'blue', delay: '-7s', slow: true },
  { text: 'export default function Portfolio() { return <UI />; }', top: '71%', left: '10%', tone: 'red', delay: '-3s' },
  { text: 'display: grid; gap: 1.5rem;', top: '79%', left: '69%', tone: 'blue', delay: '-6s', slow: true },
  { text: 'const roi = (leads * conversion) / spend;', top: '89%', left: '18%', tone: 'white', delay: '-8s' },
  { text: '{ status: 200, stack: "MERN", theme: "Futuristic" }', top: '91%', left: '62%', tone: 'blue', delay: '-2s' },
];

const TECH_GLYPHS = [
  { label: 'React.js', Icon: Code2, top: '12%', left: '48%', color: 'text-[#0066FF]/35' },
  { label: 'Node.js', Icon: Server, top: '24%', left: '84%', color: 'text-[#FF304F]/30' },
  { label: 'MongoDB', Icon: Database, top: '44%', left: '87%', color: 'text-[#0066FF]/35' },
  { label: 'JS ES6+', Icon: Braces, top: '61%', left: '42%', color: 'text-[#FF304F]/25' },
  { label: 'Express', Icon: Terminal, top: '74%', left: '84%', color: 'text-[#0066FF]/35' },
  { label: 'Full Stack', Icon: Layers, top: '39%', left: '26%', color: 'text-[#4DA6FF]/30' },
  { label: 'Digital Web', Icon: Globe, top: '84%', left: '45%', color: 'text-[#FF304F]/28' },
  { label: 'Architecture', Icon: Cpu, top: '19%', left: '24%', color: 'text-[#0066FF]/30' },
];

export const DeveloperBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      mouseRef.current.x = e.clientX / (window.innerWidth || 1);
      mouseRef.current.y = e.clientY / (window.innerHeight || 1);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = width < 768 ? 36 : 70;
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: 1.4 + (i % 3) * 0.85,
      isAccent: i % 7 === 0,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle glowing ambient mesh grid lines
      ctx.strokeStyle = 'rgba(0, 102, 255, 0.055)';
      ctx.lineWidth = 1;
      const gridStep = 72;
      const offsetX = (mouseRef.current.x - 0.5) * -22;
      const offsetY = (mouseRef.current.y - 0.5) * -22;

      for (let x = offsetX % gridStep; x < width; x += gridStep) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = offsetY % gridStep; y < height; y += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update & draw particles + glowing connection lines
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        const px = p.x + offsetX * 0.5;
        const py = p.y + offsetY * 0.5;

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const qx = q.x + offsetX * 0.5;
          const qy = q.y + offsetY * 0.5;
          const dx = px - qx;
          const dy = py - qy;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.24;
            ctx.strokeStyle =
              p.isAccent || q.isAccent
                ? `rgba(255, 48, 79, ${alpha * 0.7})`
                : `rgba(0, 102, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(qx, qy);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isAccent ? 'rgba(255, 48, 79, 0.72)' : 'rgba(0, 102, 255, 0.78)';
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#050B18]">
      {/* Deep Navy + Royal Blue + Electric Blue + Selective Neon Red Atmospheric Glows */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 20%, rgba(18, 59, 138, 0.48) 0%, transparent 48%), radial-gradient(circle at 82% 28%, rgba(0, 102, 255, 0.24) 0%, transparent 45%), radial-gradient(circle at 74% 82%, rgba(255, 48, 79, 0.14) 0%, transparent 42%), radial-gradient(circle at 22% 84%, rgba(18, 59, 138, 0.35) 0%, transparent 50%)',
        }}
        aria-hidden="true"
      />

      {/* Interactive Particle & Glowing Neural Lines Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-90" />

      {/* Futuristic Geometric Wireframe Shapes */}
      <div
        className="hidden md:block absolute top-[14%] right-[12%] w-64 h-64 rounded-full border border-[#0066FF]/20 animate-geo-spin"
        aria-hidden="true"
      >
        <div className="absolute inset-6 rounded-3xl border border-[#FF304F]/20 rotate-45" />
      </div>
      <div
        className="hidden md:block absolute bottom-[12%] left-[8%] w-72 h-72 rounded-3xl border border-[#0066FF]/15 rotate-12 animate-geo-spin"
        aria-hidden="true"
      />

      {/* Floating Programming Code Snippets, HTML Tags, CSS Props & JS Syntax */}
      <div className="absolute inset-0 select-none overflow-hidden" aria-hidden="true">
        {CODE_TOKENS.map((token, idx) => {
          const colorClass =
            token.tone === 'red'
              ? 'text-[#FF304F]/30 border-[#FF304F]/20'
              : token.tone === 'white'
              ? 'text-white/25 border-white/10'
              : 'text-[#4DA6FF]/30 border-[#0066FF]/20';
          return (
            <div
              key={idx}
              style={{ top: token.top, left: token.left, animationDelay: token.delay }}
              className={`hidden sm:block absolute font-mono text-[11px] px-3 py-1.5 rounded-lg bg-[#07112A]/45 border ${colorClass} ${
                token.slow ? 'animate-code-drift-slow' : 'animate-code-drift'
              }`}
            >
              {token.text}
            </div>
          );
        })}

        {/* Floating Technology Symbols (React, Node, MongoDB, JS, Express, DB) */}
        {TECH_GLYPHS.map((item, idx) => {
          const Icon = item.Icon;
          return (
            <div
              key={idx}
              style={{
                top: item.top,
                left: item.left,
                animationDelay: `${idx * -1.8}s`,
              }}
              className={`absolute flex items-center gap-1.5 ${item.color} ${
                idx % 2 === 0 ? 'animate-code-drift' : 'animate-code-drift-slow'
              }`}
            >
              <Icon className="w-7 h-7 sm:w-9 sm:h-9 stroke-[1.35]" />
              <span className="hidden lg:inline font-mono text-[10px] uppercase tracking-widest opacity-80">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
