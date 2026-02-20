import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Plane } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut",
          onComplete,
        });
      },
    });

    // Logo fades in
    tl.fromTo(
      logoRef.current,
      { opacity: 0, y: 20, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" }
    )
      // Plane enters from left
      .fromTo(
        planeRef.current,
        { x: "-20vw", y: "30vh", opacity: 0, rotate: -15 },
        { x: "0vw", y: "0vh", opacity: 1, duration: 0.5, ease: "power2.out" },
        "+=0.2"
      )
      // Trail appears
      .fromTo(
        trailRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.4, ease: "power2.out" },
        "-=0.2"
      )
      // Plane flies across screen diagonally
      .to(planeRef.current, {
        x: "110vw",
        y: "-40vh",
        rotate: -20,
        duration: 1.4,
        ease: "power2.inOut",
      })
      .to(trailRef.current, { opacity: 0, duration: 0.5 }, "-=0.8")
      // Progress bar fills
      .fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.0, ease: "power2.inOut" },
        "-=1.4"
      )
      // Logo fades out
      .to(logoRef.current, { opacity: 0, y: -10, duration: 0.4, ease: "power2.in" }, "-=0.1");
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      style={{ background: "hsl(222, 47%, 5%)" }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(hsla(199,100%,54%,0.05) 1px, transparent 1px), linear-gradient(90deg, hsla(199,100%,54%,0.05) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, hsla(199,100%,54%,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Flying plane */}
      <div
        ref={planeRef}
        className="absolute pointer-events-none"
        style={{ left: "50%", top: "55%", transform: "translate(-50%,-50%)" }}
      >
        <div className="relative flex items-center">
          <Plane
            className="w-14 h-14 text-primary"
            fill="currentColor"
            style={{ filter: "drop-shadow(0 0 20px hsl(199,100%,54%))" }}
          />
          {/* Wing glow */}
          <div
            className="absolute inset-0 rounded-full blur-xl opacity-40"
            style={{ background: "hsl(199,100%,54%)" }}
          />
        </div>
      </div>

      {/* Trail line */}
      <div
        ref={trailRef}
        className="absolute pointer-events-none"
        style={{
          top: "55%",
          left: 0,
          right: 0,
          height: "1px",
          background: "linear-gradient(90deg, transparent, hsla(199,100%,54%,0.6), transparent)",
          transformOrigin: "left center",
          opacity: 0,
        }}
      />

      {/* Logo / branding */}
      <div ref={logoRef} className="flex flex-col items-center gap-4" style={{ opacity: 0 }}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center">
            <Plane className="w-6 h-6 text-primary" />
          </div>
          <div>
            <span className="font-display text-2xl font-bold text-foreground">FlightPredict</span>
            <span className="font-display text-2xl font-bold text-primary"> AI</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground tracking-widest uppercase">Loading experience...</p>

        {/* Progress bar */}
        <div className="w-48 h-0.5 bg-white/10 rounded-full overflow-hidden mt-2">
          <div
            ref={progressRef}
            className="h-full bg-primary rounded-full"
            style={{ transformOrigin: "left center", transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
