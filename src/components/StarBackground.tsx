import { useEffect, useRef } from "react";

interface CloudParticle {
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
  opacity: number;
}

interface SilhouettePlane {
  x: number;
  y: number;
  speed: number;
  size: number;
  opacity: number;
}

const StarBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let W = window.innerWidth;
    let H = window.innerHeight;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    resize();

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX / W, y: e.clientY / H };
    };
    window.addEventListener("mousemove", handleMouse);
    window.addEventListener("resize", resize);

    // Grid lines
    const gridSpacing = 60;

    // Clouds
    const clouds: CloudParticle[] = Array.from({ length: 8 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H * 0.7 + H * 0.05,
      w: Math.random() * 200 + 120,
      h: Math.random() * 40 + 20,
      speed: Math.random() * 0.12 + 0.04,
      opacity: Math.random() * 0.045 + 0.015,
    }));

    // Silhouette planes
    const planes: SilhouettePlane[] = Array.from({ length: 3 }, (_, i) => ({
      x: -100 - i * 600,
      y: Math.random() * H * 0.5 + 50,
      speed: Math.random() * 0.25 + 0.15,
      size: Math.random() * 18 + 10,
      opacity: Math.random() * 0.12 + 0.04,
    }));

    const drawPlane = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, opacity: number) => {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = `rgba(0, 195, 255, 1)`;
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 1.8, size * 0.3, 0, 0, Math.PI * 2);
      ctx.moveTo(-size * 0.2, 0);
      ctx.lineTo(-size * 0.8, -size * 0.9);
      ctx.lineTo(-size * 0.1, -size * 0.15);
      ctx.lineTo(size * 0.4, -size * 0.1);
      ctx.moveTo(-size * 1.4, 0);
      ctx.lineTo(-size * 1.8, -size * 0.5);
      ctx.lineTo(-size * 1.3, -size * 0.05);
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      ctx.fillStyle = `hsl(222, 47%, 5%)`;
      ctx.fillRect(0, 0, W, H);

      // Radial glow top center
      const grad = ctx.createRadialGradient(W * 0.5 + mx * 60 - 30, -60, 0, W * 0.5 + mx * 60 - 30, H * 0.4, H * 0.8);
      grad.addColorStop(0, "hsla(199,100%,54%,0.08)");
      grad.addColorStop(0.5, "hsla(222,60%,20%,0.04)");
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Grid with parallax
      const pX = (mx - 0.5) * 30;
      const pY = (my - 0.5) * 20;
      ctx.strokeStyle = "rgba(0,195,255,0.05)";
      ctx.lineWidth = 1;
      const offsetX = (pX % gridSpacing + gridSpacing) % gridSpacing;
      const offsetY = (pY % gridSpacing + gridSpacing) % gridSpacing;
      for (let x = -gridSpacing + offsetX; x < W + gridSpacing; x += gridSpacing) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = -gridSpacing + offsetY; y < H + gridSpacing; y += gridSpacing) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Clouds
      clouds.forEach((c) => {
        c.x += c.speed;
        if (c.x > W + c.w) c.x = -c.w;
        const cloudGrad = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.w * 0.5);
        cloudGrad.addColorStop(0, `rgba(180,220,255,${c.opacity})`);
        cloudGrad.addColorStop(1, "transparent");
        ctx.fillStyle = cloudGrad;
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, c.w, c.h, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      // Silhouette planes
      planes.forEach((p) => {
        p.x += p.speed;
        if (p.x > W + 200) {
          p.x = -200;
          p.y = Math.random() * H * 0.5 + 50;
        }
        drawPlane(ctx, p.x, p.y, p.size, p.opacity);
      });

      frameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 1 }}
    />
  );
};

export default StarBackground;
