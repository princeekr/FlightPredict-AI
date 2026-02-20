import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import StarBackground from "@/components/StarBackground";
import SearchCard from "@/components/SearchCard";
import BentoCards from "@/components/BentoCards";
import SplitText from "@/components/SplitText";
import SplashScreen from "@/components/SplashScreen";
import { Plane, ChevronDown, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const badgeRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const bgPlaneRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showSplash) return; // wait until splash is done
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(
      badgeRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7 }
    )
      .fromTo(
        subRef.current,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.7 },
        "+=0.6"
      )
      .fromTo(
        searchRef.current,
        { opacity: 0, y: 36, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" },
        "-=0.4"
      )
      .fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        "-=0.2"
      );

    // Floating background plane
    gsap.to(bgPlaneRef.current, {
      x: "+=30",
      y: "-=15",
      duration: 6,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
  }, [showSplash]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <StarBackground />

      {/* Noise texture overlay */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      {/* Grid overlay */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(hsla(199,100%,54%,0.04) 1px, transparent 1px), linear-gradient(90deg, hsla(199,100%,54%,0.04) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <Navbar />

      {/* ─── Hero ─── */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-20">
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 60% at 50% 30%, hsla(199,100%,54%,0.1) 0%, transparent 70%)",
          }}
        />

        {/* Floating decorative plane */}
        <div
          ref={bgPlaneRef}
          className="absolute top-28 right-16 opacity-10 pointer-events-none hidden lg:block"
        >
          <Plane className="w-28 h-28 text-primary" style={{ transform: "rotate(-20deg)" }} />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div
            ref={badgeRef}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-8"
          >
            <Sparkles className="w-3 h-3" />
            AI-Powered Flight Intelligence
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          </div>

          {/* Heading — SplitText char-by-char animation */}
          <div className="mb-6">
            <SplitText
              text="Predict Flight Prices Before You Book"
              tag="h1"
              className="text-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight"
              splitType="chars"
              delay={30}
              duration={1.0}
              ease="power3.out"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="0px"
              textAlign="center"
            />
          </div>

          {/* Subheading */}
          <p
            ref={subRef}
            className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto mb-14 leading-relaxed"
          >
            AI powered flight price prediction with real-time insights. Stop guessing, start saving!
          </p>

          {/* Search card */}
          <div ref={searchRef} className="relative">
            <SearchCard />
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          ref={scrollRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-muted-foreground/50"
        >
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* ─── Bento Features ─── */}
      <BentoCards />

      {/* ─── Footer ─── */}
      <footer className="relative z-10 border-t border-white/8 py-10 px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Plane className="w-4 h-4 text-primary" />
          <span className="font-display font-bold text-foreground">FlightPredict AI</span>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 FlightPredict AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
