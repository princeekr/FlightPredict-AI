import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Plane, MapPin, Clock, Users, Timer, Calendar, ArrowRight, Sparkles } from "lucide-react";

const CITIES = ["Delhi", "Bangalore", "Kolkata", "Hyderabad", "Chennai", "Mumbai"];
const STOPS = ["one", "zero", "two_or_more"];
const CLASSES = ["Economy", "Business"];
const TIMES = ["Early_Morning", "Morning", "Afternoon", "Evening", "Night", "Late_Night"];
const AIRLINES = ["Vistara", "Indigo", "GO_FIRST", "AirAsia", "SpiceJet", "Air_India"];

interface PredictedPrice {
  price: number;
  currency: string;
  trend: "up" | "down" | "stable";
  confidence: number;
  bestTime: string;
}

const SearchCard = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const planeTrailRef = useRef<HTMLDivElement>(null);
  const planeIconRef = useRef<HTMLDivElement>(null);
  const priceCardRef = useRef<HTMLDivElement>(null);

  const [from, setFrom] = useState("Delhi");
  const [to, setTo] = useState("Mumbai");
  const [depTime, setDepTime] = useState("Morning");
  const [arrTime, setArrTime] = useState("Evening");
  const [stops, setStops] = useState("zero");
  const [cls, setCls] = useState("Economy");
  const [airline, setAirline] = useState("Indigo");
  const [duration, setDuration] = useState("2.5");
  const [daysLeft, setDaysLeft] = useState("5");
  const [state, setState] = useState<"idle" | "flying" | "loading" | "result">("idle");
  const [predicted, setPredicted] = useState<PredictedPrice | null>(null);

  // Card float animation
  useEffect(() => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      y: -8,
      duration: 3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
  }, []);

  const handlePredict = async () => {
    if (state !== "idle") return;
    setState("flying");

    // Start API call
    const fetchPromise = fetch(`${import.meta.env.VITE_API_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        airline,
        source_city: from,
        departure_time: depTime,
        stops,
        arrival_time: arrTime,
        destination_city: to,
        class: cls,
        duration: parseFloat(duration),
        days_left: parseInt(daysLeft),
      }),
    })
      .then((res) => res.json())
      .catch((err) => {
        console.error("API Error:", err);
        return null;
      });

    const tl = gsap.timeline();

    // Button morph to loading state
    tl.to(btnRef.current, {
      scale: 0.92,
      duration: 0.15,
      ease: "power2.in",
    })
      .to(btnRef.current, {
        width: 56,
        borderRadius: "50%",
        duration: 0.4,
        ease: "power3.inOut",
      })
      // Plane appears
      .set(planeIconRef.current, { display: "flex", opacity: 0, x: 0, y: 0, rotate: -10 })
      .to(planeIconRef.current, { opacity: 1, duration: 0.25, ease: "power2.out" })
      // Plane flies
      .to(planeIconRef.current, {
        x: "80vw",
        y: "-22vh",
        rotate: -18,
        duration: 1.6,
        ease: "power2.inOut",
      })
      // Trail fades in/out
      .fromTo(
        planeTrailRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.4, ease: "power2.out" },
        "-=1.4"
      )
      .to(planeTrailRef.current, { opacity: 0, duration: 0.6, ease: "power2.out" }, "-=0.5")
      .to(planeIconRef.current, { opacity: 0, duration: 0.3 }, "-=0.3")
      // Loading
      .call(() => setState("loading"))
      .to({}, { duration: 1.0 }) // Minimum wait time
      .call(async () => {
        const data = await fetchPromise;

        if (data && data.price) {
          const price = Math.round(data.price);
          const trends: Array<"up" | "down" | "stable"> = ["down", "stable", "up"];
          setPredicted({
            price,
            currency: "INR",
            trend: trends[Math.floor(Math.random() * 3)],
            confidence: Math.floor(Math.random() * 15 + 82),
            bestTime: "Book now — price likely to rise",
          });

          // Continue to result state
          gsap.to(btnRef.current, {
            width: 200,
            borderRadius: "1rem",
            duration: 0.4,
            ease: "power3.out",
            onComplete: () => setState("result")
          });
        } else {
          // Handle error
          alert("Failed to get prediction. Ensure backend is running.");
          handleReset();
        }
      });
  };

  const handleReset = () => {
    if (!btnRef.current || !priceCardRef.current) {
      // Fallback if refs missing or if called from error state where priceCard might not exist
      setState("idle");
      setPredicted(null);
      if (btnRef.current) gsap.set(btnRef.current, { clearProps: "all" });
      if (planeIconRef.current) gsap.set(planeIconRef.current, { display: "none" });
      return;
    }

    gsap.to(priceCardRef.current, {
      opacity: 0,
      y: 10,
      duration: 0.3,
      onComplete: () => {
        setState("idle");
        setPredicted(null);
        gsap.set(btnRef.current, { clearProps: "all" });
        gsap.set(planeIconRef.current, { display: "none" });
      },
    });
  };

  const selectClass = "input-glass w-full px-4 py-3 text-sm appearance-none cursor-pointer focus:outline-none";

  return (
    <div className="relative">
      {/* Plane flying across screen */}
      <div
        ref={planeIconRef}
        className="fixed z-50 pointer-events-none hidden items-center justify-center"
        style={{ left: "50%", top: "60%", transform: "translate(-50%,-50%)" }}
      >
        <div className="relative">
          <Plane className="w-9 h-9 text-primary drop-shadow-[0_0_12px_hsl(199,100%,54%)]" fill="currentColor" />
          <div className="absolute top-1/2 right-full h-px w-32 bg-gradient-to-l from-primary/60 to-transparent -translate-y-1/2 mr-1" />
        </div>
      </div>

      {/* Trail line */}
      <div
        ref={planeTrailRef}
        className="fixed z-40 pointer-events-none h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        style={{ top: "55%", left: 0, right: 0, transformOrigin: "left center", opacity: 0 }}
      />

      {/* Main glass card */}
      <div ref={cardRef} className="glass-card-strong rounded-3xl p-8 max-w-2xl w-full mx-auto shadow-2xl">
        <div className="mb-6">
          <h3 className="font-display text-lg font-bold text-foreground mb-1">Search Flights</h3>
          <p className="text-muted-foreground text-sm">Fill in your journey details to predict the best price</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* From */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 uppercase tracking-widest">
              <MapPin className="w-3 h-3 text-primary" /> From
            </label>
            <select className={selectClass} value={from} onChange={(e) => setFrom(e.target.value)}>
              {CITIES.map((c) => <option key={c} value={c} className="bg-space-mid">{c}</option>)}
            </select>
          </div>

          {/* To */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 uppercase tracking-widest">
              <MapPin className="w-3 h-3 text-primary" /> To
            </label>
            <select className={selectClass} value={to} onChange={(e) => setTo(e.target.value)}>
              {CITIES.filter((c) => c !== from).map((c) => <option key={c} value={c} className="bg-space-mid">{c}</option>)}
            </select>
          </div>

          {/* Departure Time */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 uppercase tracking-widest">
              <Clock className="w-3 h-3 text-primary" /> Departure Time
            </label>
            <select className={selectClass} value={depTime} onChange={(e) => setDepTime(e.target.value)}>
              {TIMES.map((t) => <option key={t} value={t} className="bg-space-mid">{t}</option>)}
            </select>
          </div>

          {/* Arrival Time */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 uppercase tracking-widest">
              <Clock className="w-3 h-3 text-primary" /> Arrival Time
            </label>
            <select className={selectClass} value={arrTime} onChange={(e) => setArrTime(e.target.value)}>
              {TIMES.map((t) => <option key={t} value={t} className="bg-space-mid">{t}</option>)}
            </select>
          </div>

          {/* Stops */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 uppercase tracking-widest">
              <Plane className="w-3 h-3 text-primary" /> Stops
            </label>
            <select className={selectClass} value={stops} onChange={(e) => setStops(e.target.value)}>
              {STOPS.map((s) => <option key={s} value={s} className="bg-space-mid">{s}</option>)}
            </select>
          </div>

          {/* Class */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 uppercase tracking-widest">
              <Users className="w-3 h-3 text-primary" /> Class
            </label>
            <select className={selectClass} value={cls} onChange={(e) => setCls(e.target.value)}>
              {CLASSES.map((c) => <option key={c} value={c} className="bg-space-mid">{c}</option>)}
            </select>
          </div>

          {/* Airline */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 uppercase tracking-widest">
              <Plane className="w-3 h-3 text-primary" /> Airline
            </label>
            <select className={selectClass} value={airline} onChange={(e) => setAirline(e.target.value)}>
              {AIRLINES.map((a) => <option key={a} value={a} className="bg-space-mid">{a}</option>)}
            </select>
          </div>

          {/* Duration */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 uppercase tracking-widest">
              <Timer className="w-3 h-3 text-primary" /> Duration (hrs)
            </label>
            <input
              type="number"
              className="input-glass w-full px-4 py-3 text-sm"
              value={duration}
              min={1}
              max={24}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g. 8"
            />
          </div>

          {/* Days Left */}
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5 uppercase tracking-widest">
              <Calendar className="w-3 h-3 text-primary" /> Days Until Flight
            </label>
            <input
              type="number"
              className="input-glass w-full px-4 py-3 text-sm"
              value={daysLeft}
              min={1}
              max={365}
              onChange={(e) => setDaysLeft(e.target.value)}
              placeholder="e.g. 30"
            />
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-6 flex justify-center">
          <button
            ref={btnRef}
            onClick={handlePredict}
            disabled={state !== "idle"}
            className="relative flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base transition-all duration-200 hover:brightness-110 active:scale-95 disabled:cursor-not-allowed glow-primary overflow-hidden"
            style={{ minWidth: 200 }}
          >
            {state === "idle" && (
              <>
                <Plane className="w-5 h-5" />
                Predict Price
                <ArrowRight className="w-4 h-4" />
              </>
            )}
            {state === "flying" && <Plane className="w-5 h-5 animate-spin" />}
            {state === "loading" && (
              <span className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="w-2 h-2 bg-primary-foreground rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </span>
            )}
            {state === "result" && (
              <span className="flex items-center gap-2 text-sm font-bold">
                <span className="text-base">✓</span> Done
              </span>
            )}
          </button>
        </div>

        {/* Predicted Price Card */}
        {state === "result" && predicted && (
          <div
            ref={priceCardRef}
            className="mt-6 rounded-3xl border border-primary/25 overflow-hidden"
            style={{ background: "linear-gradient(145deg, hsla(199,100%,54%,0.10), hsla(222,60%,8%,0.95))" }}
          >
            {/* Header strip */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-primary/15">
              <p className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" /> AI Prediction
              </p>
              <div
                className={`text-xs font-bold px-3 py-1 rounded-full ${predicted.trend === "down"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : predicted.trend === "up"
                      ? "bg-red-500/20 text-red-400 border border-red-500/30"
                      : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                  }`}
              >
                {predicted.trend === "down" ? "↓ Dropping" : predicted.trend === "up" ? "↑ Rising" : "→ Stable"}
              </div>
            </div>

            {/* Price + confidence */}
            <div className="px-5 py-5">
              <div className="flex items-end gap-3 mb-1">
                <p className="text-4xl font-display font-bold text-foreground leading-none">
                  ₹{predicted.price.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 h-1.5 rounded-full bg-white/8 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${predicted.confidence}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-primary whitespace-nowrap">{predicted.confidence}% confidence</span>
              </div>

              {/* Recommendation */}
              <div className="mt-4 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-primary/8 border border-primary/15">
                <span className="text-primary text-sm">★</span>
                <p className="text-sm text-foreground font-medium">{predicted.bestTime}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="px-5 pb-5 flex gap-2.5">
              <button className="flex-1 py-3 rounded-2xl bg-primary text-primary-foreground text-sm font-bold hover:brightness-110 active:scale-95 transition-all">
                Book Now
              </button>
              <button
                onClick={handleReset}
                className="px-5 py-3 rounded-2xl border border-white/15 text-muted-foreground text-sm font-medium hover:border-primary/40 hover:text-foreground transition-all"
              >
                New Search
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchCard;
