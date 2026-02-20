import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Brain, TrendingDown, DollarSign, Zap, Shield } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: TrendingDown,
    title: "Price Trend Analysis",
    desc: "Visualize how prices shift over time and find the perfect booking window.",
    stat: "30-day trends",
    statColor: "text-emerald-400",
    accent: "hsla(160,60%,30%,0.12)",
    iconBg: "bg-emerald-500/15 border-emerald-500/25",
    iconColor: "text-emerald-400",
  },
  {
    icon: DollarSign,
    title: "Save More Money",
    desc: "Users save an average of 34% by booking at the AI-recommended time.",
    stat: "Avg. 34% savings",
    statColor: "text-amber-400",
    accent: "hsla(43,90%,40%,0.10)",
    iconBg: "bg-amber-500/15 border-amber-500/25",
    iconColor: "text-amber-400",
  },
  {
    icon: Zap,
    title: "Instant Results",
    desc: "Lightning-fast predictions in under 2 seconds. No waiting, no loading screens.",
    stat: "< 2s response",
    statColor: "text-violet-400",
    accent: "hsla(270,60%,40%,0.10)",
    iconBg: "bg-violet-500/15 border-violet-500/25",
    iconColor: "text-violet-400",
  },
  {
    icon: Shield,
    title: "Reliable & Trusted",
    desc: "Backed by real airline data and trusted by 200K+ travelers worldwide.",
    stat: "200K+ users",
    statColor: "text-sky-400",
    accent: "hsla(199,80%,40%,0.10)",
    iconBg: "bg-sky-500/15 border-sky-500/25",
    iconColor: "text-sky-400",
  },
];

const BentoCards = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;

    cards.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: "power3.out",
          delay: i * 0.08,
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );

      // 3D tilt on hover (desktop only)
      const handleMouseMove = (e: MouseEvent) => {
        if (window.innerWidth < 768) return;
        const rect = card.getBoundingClientRect();
        const xRel = (e.clientX - rect.left) / rect.width - 0.5;
        const yRel = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, {
          rotateY: xRel * 10,
          rotateX: -yRel * 10,
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out",
          transformPerspective: 900,
        });
      };

      const handleMouseLeave = () => {
        gsap.to(card, {
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.5,
          ease: "power3.out",
        });
      };

      card.addEventListener("mousemove", handleMouseMove as EventListener);
      card.addEventListener("mouseleave", handleMouseLeave);
    });
  }, []);

  return (
    <section ref={sectionRef} id="features" className="relative z-10 py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest mb-5 px-4 py-2 rounded-full border border-primary/30 bg-primary/8">
            ✦ Why FlightPredict AI
          </span>
          <h2 className="text-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Built for smarter travel
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Everything you need to never overpay for a flight again.
          </p>
        </div>

        {/* ─── Mobile layout: simple stacked cards ─── */}
        <div className="flex flex-col gap-4 md:hidden">

          {/* Hero card */}
          <div
            ref={(el) => { if (el) cardsRef.current[0] = el; }}
            className="bento-card rounded-3xl p-6 cursor-pointer relative overflow-hidden"
            style={{ background: "linear-gradient(145deg, hsla(199,100%,54%,0.12), hsla(222,60%,8%,0.9))" }}
          >
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-20 pointer-events-none"
              style={{ background: "radial-gradient(circle, hsla(199,100%,54%,0.5) 0%, transparent 70%)" }} />
            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground mb-1">Smart AI Predictions</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our ML model trained on 10M+ historical fares for unbeatable accuracy.
                </p>
              </div>
            </div>
            <div className="space-y-2.5">
              <div className="p-3 rounded-2xl border border-primary/20 bg-primary/5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-medium text-muted-foreground">Prediction Accuracy</span>
                  <span className="text-xs font-bold text-primary">94.7%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-primary to-sky-300" style={{ width: "94.7%" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Trend card */}
          <div
            ref={(el) => { if (el) cardsRef.current[1] = el; }}
            className="bento-card rounded-3xl p-6 cursor-pointer relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, hsla(160,60%,30%,0.12), hsla(222,60%,8%,0.85))" }}
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center shrink-0">
                <TrendingDown className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-foreground mb-1">Price Trend Analysis</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Find the perfect booking window before it's too late.</p>
              </div>
            </div>
            <div className="flex items-end gap-1 h-12">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                <div key={i} className="flex-1 rounded-t-sm"
                  style={{ height: `${h}%`, background: i === 10 ? "hsl(199,100%,54%)" : "hsla(199,100%,54%,0.2)" }} />
              ))}
            </div>
            <p className="text-xs text-emerald-400 mt-2 font-medium">↓ Best time to book: now</p>
          </div>

          {/* Feature cards in a 2-col grid on mobile */}
          <div className="grid grid-cols-2 gap-3">
            {features.slice(2).map((f, i) => (
              <div
                key={f.title}
                ref={(el) => { if (el) cardsRef.current[i + 2] = el; }}
                className="bento-card rounded-2xl p-4 cursor-pointer relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${f.accent}, hsla(222,60%,8%,0.9))` }}
              >
                <div className={`w-9 h-9 rounded-xl ${f.iconBg} border flex items-center justify-center mb-3`}>
                  <f.icon className={`w-4 h-4 ${f.iconColor}`} />
                </div>
                <h3 className="font-display text-sm font-bold text-foreground mb-1 leading-tight">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2 line-clamp-3">{f.desc}</p>
                <span className={`text-xs font-bold ${f.statColor}`}>{f.stat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Desktop layout: bento grid ─── */}
        <div className="hidden md:grid grid-cols-12 gap-4 auto-rows-auto">

          {/* Hero card — 5 cols, 2 rows */}
          <div
            ref={(el) => { if (el) cardsRef.current[0] = el; }}
            className="bento-card rounded-3xl p-8 col-span-5 row-span-2 flex flex-col justify-between cursor-pointer relative overflow-hidden"
            style={{ background: "linear-gradient(145deg, hsla(199,100%,54%,0.12), hsla(222,60%,8%,0.9))", minHeight: 340 }}
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-20 pointer-events-none"
              style={{ background: "radial-gradient(circle, hsla(199,100%,54%,0.5) 0%, transparent 70%)" }} />
            <div>
              <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center mb-6 shadow-lg">
                <Brain className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">Smart AI Predictions</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Our proprietary ML model trained on 10M+ historical flight fares — learning from seasonal trends, events, and airline pricing patterns to give you unbeatable accuracy.
              </p>
            </div>
            <div className="mt-8 space-y-3">
              <div className="p-4 rounded-2xl border border-primary/20 bg-primary/5">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-xs font-medium text-muted-foreground">Prediction Accuracy</span>
                  <span className="text-xs font-bold text-primary">94.7%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-primary to-sky-300" style={{ width: "94.7%" }} />
                </div>
              </div>
              <div className="p-4 rounded-2xl border border-white/8 bg-white/3">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-xs font-medium text-muted-foreground">Data Points Analyzed</span>
                  <span className="text-xs font-bold text-foreground">10M+</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-white/20" style={{ width: "88%" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Top-right wide card */}
          <div
            ref={(el) => { if (el) cardsRef.current[1] = el; }}
            className="bento-card rounded-3xl p-7 col-span-7 cursor-pointer relative overflow-hidden flex flex-col justify-between"
            style={{ background: "linear-gradient(135deg, hsla(160,60%,30%,0.12), hsla(222,60%,8%,0.85))" }}
          >
            <div className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full opacity-15 pointer-events-none"
              style={{ background: "radial-gradient(circle, hsla(160,80%,54%,0.6) 0%, transparent 70%)" }} />
            <div className="flex items-start gap-5">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center shrink-0">
                <TrendingDown className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground mb-1.5">Price Trend Analysis</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Visualize how prices shift over time and find the perfect booking window before it's too late.</p>
              </div>
            </div>
            <div className="mt-6 flex items-end gap-1 h-14">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                <div key={i} className="flex-1 rounded-t-sm"
                  style={{ height: `${h}%`, background: i === 10 ? "hsl(199,100%,54%)" : "hsla(199,100%,54%,0.2)" }} />
              ))}
            </div>
            <p className="text-xs text-emerald-400 mt-2 font-medium">↓ Best time to book: now</p>
          </div>

          {/* 3 small cards */}
          {features.slice(2).map((f, i) => (
            <div
              key={f.title}
              ref={(el) => { if (el) cardsRef.current[i + 2] = el; }}
              className="bento-card rounded-3xl p-6 cursor-pointer relative overflow-hidden"
              style={{
                gridColumn: i === 0 ? "6 / span 4" : i === 1 ? "10 / span 3" : "6 / span 7",
                background: `linear-gradient(135deg, ${f.accent}, hsla(222,60%,8%,0.9))`
              }}
            >
              <div className={`w-10 h-10 rounded-xl ${f.iconBg} border flex items-center justify-center mb-4`}>
                <f.icon className={`w-5 h-5 ${f.iconColor}`} />
              </div>
              <h3 className="font-display text-base font-bold text-foreground mb-1.5">{f.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">{f.desc}</p>
              <span className={`text-xs font-bold ${f.statColor}`}>{f.stat}</span>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
          {[
            { label: "Routes Covered", value: "500+" },
            { label: "Countries", value: "120+" },
            { label: "Avg. Savings", value: "34%" },
            { label: "Happy Travelers", value: "200K+" },
          ].map((s) => (
            <div key={s.label} className="bento-card rounded-2xl p-4 text-center">
              <p className="text-xl sm:text-2xl font-display font-bold text-foreground mb-1">{s.value}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoCards;
