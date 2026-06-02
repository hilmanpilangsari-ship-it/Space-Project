import { useState, useMemo } from "react";
import {
  Sparkles,
  RotateCcw,
  TrendingUp,
  Activity,
  Compass,
  ArrowRight,
  Maximize2,
  Globe,
  Scaling,
  Orbit,
  BookOpen,
  HelpCircle,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { planets, Planet } from "./data/planets";

// Stars background component generating randomized twinkle elements
function Stars() {
  const starsArray = useMemo(() => {
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2.2 + 0.6,
      delay: Math.random() * 4,
      duration: Math.random() * 4 + 3,
    }));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {starsArray.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-slate-100 twinkle-anim"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
            opacity: 0.75,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  // Input states for Interstellar Interactive Gravity Calculator
  const [weightInput, setWeightInput] = useState<string>("");
  const [jumpInput, setJumpInput] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"all" | "planets" | "others">("all");
  const [chartSortOrder, setChartSortOrder] = useState<"asc" | "desc">("asc");
  const [showFormulaGuide, setShowFormulaGuide] = useState<boolean>(false);

  // Dictionary text in English only
  const t = {
    badge: "Interactive Gravity Calculator",
    subtitle: "Discover your celestial weight (W = m · g) and jump threshold across different celestial bodies using standard SI units. Derived from formal NASA Planetary and Simbad astronomical metrics database.",
    weightLabel: "Mass on Earth",
    jumpLabel: "Jump Height on Earth",
    searchFilterAll: "All Cosmic Objects",
    searchFilterPlanets: "Planets Only",
    searchFilterOthers: "Moons & Stars",
    hintText: "Pro-Tip: Click cards to flip and reveal cosmic classification, gravity metrics, planetary notes, and fun insights!",
    exploreTitle: "Explore Cosmic Objects",
    quickStatsTitle: "Cosmic Highlights",
    chartTitle: "Comparative Gravitational Matrix",
    chartSortLabel: "Sort list:",
    chartSortAsc: "Lighter First",
    chartSortDesc: "Heavier First",
    resetBtn: "Reset Metrics",
    randomizeBtn: "Randomize",
  };

  const parsedWeight = parseFloat(weightInput) || 0;
  const parsedJump = parseFloat(jumpInput) || 0;

  // Filter planets for list
  const filteredPlanets = useMemo(() => {
    return planets.filter((planet) => {
      if (activeTab === "all") return true;
      if (activeTab === "planets") {
        return planet.id !== "moon" && planet.id !== "sun" && planet.id !== "sirius-a" && planet.id !== "sirius-b";
      }
      if (activeTab === "others") {
        return planet.id === "moon" || planet.id === "sun" || planet.id === "sirius-a" || planet.id === "sirius-b";
      }
      return true;
    });
  }, [activeTab]);

  // Sorted list for comparative weights chart
  const sortedPlanetsForChart = useMemo(() => {
    const list = [...planets];
    return list.sort((a, b) => {
      if (parsedWeight > 0) {
        const weightA = a.id === "earth" ? parsedWeight * 9.8 : parsedWeight * a.gravity;
        const weightB = b.id === "earth" ? parsedWeight * 9.8 : parsedWeight * b.gravity;
        return chartSortOrder === "asc" ? weightA - weightB : weightB - weightA;
      } else {
        const jumpA = parsedJump * (9.8 / a.gravity);
        const jumpB = parsedJump * (9.8 / b.gravity);
        return chartSortOrder === "asc" ? jumpA - jumpB : jumpB - jumpA;
      }
    });
  }, [parsedWeight, parsedJump, chartSortOrder]);

  const handleRandomize = () => {
    const weightsList = ["45", "65", "75", "10", "120", "8"];
    const jumpsList = ["20", "40", "60", "15", "80"];
    setWeightInput(weightsList[Math.floor(Math.random() * weightsList.length)]);
    setJumpInput(jumpsList[Math.floor(Math.random() * jumpsList.length)]);
  };

  const handleReset = () => {
    setWeightInput("");
    setJumpInput("");
  };

  // Highlights calculated variables
  const lightestChoice = useMemo(() => {
    return planets.reduce((prev, current) => (prev.gravity < current.gravity ? prev : current), planets[0]);
  }, []);

  const heaviestChoice = useMemo(() => {
    return planets.reduce((prev, current) => (prev.gravity > current.gravity ? prev : current), planets[0]);
  }, []);

  const venusChoice = useMemo(() => {
    return planets.find(p => p.id === "venus") || planets[0];
  }, []);

  const marsChoice = useMemo(() => {
    return planets.find(p => p.id === "mars") || planets[0];
  }, []);

  return (
    <div className="min-h-screen bg-[#030308] text-slate-100 relative overflow-x-hidden pb-12 select-none">
      {/* Background Starscape & Nebulae */}
      <Stars />
      <div className="fixed inset-0 pointer-events-none z-0" id="universe-bg">
        <div className="absolute -top-[10%] left-[10%] w-[35rem] h-[35rem] bg-indigo-900/15 rounded-full blur-[140px]" />
        <div className="absolute top-[40%] -right-[15%] w-[40rem] h-[40rem] bg-purple-900/15 rounded-full blur-[150px]" />
        <div className="absolute -bottom-[10%] left-[20%] w-[30rem] h-[30rem] bg-cyan-950/15 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Header Title with brand rebranding */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 border-b border-white/5 pb-4 gap-4" id="app-nav-container">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold font-display tracking-wider bg-gradient-to-r from-blue-400 via-indigo-300 to-pink-400 bg-clip-text text-transparent">
              INTERACTIVE GRAVITY CALCULATOR
            </span>
          </div>

          <div className="text-right hidden sm:block">
            <span className="text-xs font-mono text-slate-500">
              System Scale: 1G = 9.8 m/s²
            </span>
          </div>
        </div>

        {/* ----------------- CALCULATOR BLOCK ----------------- */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          id="calculator-view"
        >
          {/* Hero Section */}
          <header className="text-center mt-4 mb-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-indigo-950/40 border border-indigo-500/20 rounded-full px-4 py-1.5 mb-6 text-xs text-indigo-200 font-mono tracking-wide">
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-ping inline-block"></span>
              <span>{t.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black mb-4 tracking-tight leading-none font-display">
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-pink-400 bg-clip-text text-transparent">
                Interactive Gravity Calculator
              </span>
            </h1>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
              {t.subtitle}
            </p>

            {/* Input Console */}
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto shadow-2xl pulse-glow">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                {/* Weight Box */}
                <div className="text-left">
                  <label className="block text-xs font-mono font-medium text-slate-400 uppercase tracking-widest mb-2.5 flex items-center justify-between">
                    <span>{t.weightLabel}</span>
                    <Activity className="w-3.5 h-3.5 text-blue-400 opacity-80" />
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="1"
                      max="999"
                      value={weightInput}
                      onChange={(e) => setWeightInput(e.target.value)}
                      placeholder="e.g. 60"
                      id="weight-input-field"
                      className="w-full bg-slate-950/90 border border-white/10 rounded-2xl px-5 py-3.5 text-slate-100 text-2xl font-bold placeholder-slate-700 focus:outline-none focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500/50 transition-all font-mono"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-500 uppercase">kg</span>
                    </div>
                  </div>
                </div>

                {/* Jump Height Box */}
                <div className="text-left">
                  <label className="block text-xs font-mono font-medium text-slate-400 uppercase tracking-widest mb-2.5 flex items-center justify-between">
                    <span>{t.jumpLabel}</span>
                    <Compass className="w-3.5 h-3.5 text-pink-400 opacity-80" />
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="1"
                      max="999"
                      value={jumpInput}
                      onChange={(e) => setJumpInput(e.target.value)}
                      placeholder="e.g. 45"
                      id="jump-input-field"
                      className="w-full bg-slate-950/90 border border-white/10 rounded-2xl px-5 py-3.5 text-slate-100 text-2xl font-bold placeholder-slate-700 focus:outline-none focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500/50 transition-all font-mono"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-500 uppercase">cm</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Micro utility stats buttons */}
              <div className="flex justify-between items-center pt-2 gap-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setShowFormulaGuide(!showFormulaGuide)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all text-xs font-semibold ${
                    showFormulaGuide
                      ? "bg-indigo-600/20 text-indigo-300 border-indigo-500/30"
                      : "bg-white/5 text-slate-400 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showFormulaGuide ? "Hide Formulas" : "Manual Calculation Guide"}</span>
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleRandomize}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-400/10 transition-all hover:scale-105 active:scale-95 text-xs text-indigo-300 font-semibold"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>{t.randomizeBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 transition-all text-xs text-slate-400"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{t.resetBtn}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsible Manual Calculation & Formula Guide */}
            <AnimatePresence>
              {showFormulaGuide && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="overflow-hidden mt-4 max-w-2xl mx-auto text-left"
                >
                  <div className="bg-slate-900/55 backdrop-blur-xl border border-indigo-500/20 rounded-3xl p-6 shadow-2xl relative">
                    <div className="absolute top-4 right-4 text-[10px] font-mono bg-indigo-950 text-indigo-400 px-2.5 py-0.5 rounded-full border border-indigo-500/10">
                      Earth-Base: 9.8 m/s²
                    </div>

                    <h3 className="text-base font-bold text-slate-100 font-display flex items-center gap-2 mb-4">
                      <HelpCircle className="w-4 h-4 text-indigo-400" />
                      <span>Manual Calculation Formulas (Mass & Jump)</span>
                    </h3>

                    <div className="space-y-6 text-xs text-slate-300">
                      {/* Section 1: Weight / Mass equivalence */}
                      <div className="bg-indigo-950/20 border border-indigo-500/10 rounded-2xl p-4">
                        <h4 className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5" />
                          <span>1. Calculating Celestial Weight (W = m · g)</span>
                        </h4>
                        <p className="leading-relaxed text-slate-400 mb-3">
                          Your physical weight on another cosmic body is the product of your constant mass and the local surface gravity acceleration:
                        </p>
                        
                        {/* Formula Display */}
                        <div className="bg-slate-950/90 rounded-xl px-4 py-3 font-mono text-center border border-white/5 my-2">
                          <span className="text-slate-400">Weight (W) = </span>
                          <span className="font-bold text-slate-100">Mass (m)</span>
                          <span className="text-slate-400"> × </span>
                          <span className="text-blue-400">Local Gravity (g)</span>
                        </div>

                        {/* Step By Step Guide */}
                        <div className="space-y-1.5 text-slate-300 pt-2 border-t border-white/5 mt-3">
                          <p><strong className="text-slate-400">Step-by-Step Instructions:</strong></p>
                          <ol className="list-decimal pl-4 space-y-1">
                            <li>Find your constant <span className="font-bold">Mass (m)</span> in kilograms (the value you input in Mass on Earth is in kg).</li>
                            <li>Identify the target cosmic body's local gravity <span className="font-bold text-blue-400">acceleration (g)</span> in m/s² (e.g., Moon = <span className="font-mono text-blue-400">1.62 m/s²</span>).</li>
                            <li>Multiply your mass by the local gravity acceleration to calculate your weight in Newtons (<span className="font-semibold text-emerald-400">N</span>).</li>
                          </ol>
                        </div>

                        {/* Interactive Example */}
                        <div className="mt-3 bg-white/5 rounded-xl p-3 border border-white/5">
                          <span className="text-slate-400 block font-mono uppercase text-[9px] tracking-wider mb-1">REAL-TIME EXAMPLE:</span>
                          <p className="leading-relaxed">
                            For a Mass = <span className="font-bold font-mono text-slate-100">{parsedWeight > 0 ? `${parsedWeight} kg` : "70 kg"}</span> on Moon gravity (<span className="text-blue-400 font-mono">1.62 m/s²</span>) :
                            <br />
                            <code className="text-[11px] block mt-1.5 py-1 px-2 bg-slate-950 rounded text-slate-300 font-mono">
                              W = {(parsedWeight > 0 ? parsedWeight : 70)} kg × 1.62 m/s² = <span className="text-emerald-400 font-bold">{((parsedWeight > 0 ? parsedWeight : 70) * 1.62).toFixed(1)} N</span>
                            </code>
                          </p>
                        </div>
                      </div>

                      {/* Section 2: Jump Height */}
                      <div className="bg-indigo-950/20 border border-indigo-500/10 rounded-2xl p-4">
                        <h4 className="text-xs font-mono font-bold text-pink-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <Compass className="w-3.5 h-3.5" />
                          <span>2. Calculating Maximum Jump Height</span>
                        </h4>
                        <p className="leading-relaxed text-slate-400 mb-3">
                          According to conservation of kinetic energy laws, your jump height is inversely proportional to surface gravity. The manual formula is:
                        </p>

                        {/* Formula Display */}
                        <div className="bg-slate-950/90 rounded-xl px-4 py-3 font-mono text-center border border-white/5 my-2">
                          <span className="text-slate-400">New Jump Height = </span>
                          <span className="font-bold text-slate-100">Earth Jump</span>
                          <span className="text-slate-400"> × (</span>
                          <span className="text-amber-400">9.8</span>
                          <span className="text-slate-400"> ÷ </span>
                          <span className="text-pink-400">Planet Gravity</span>
                          <span className="text-slate-400">)</span>
                        </div>

                        {/* Step By Step Guide */}
                        <div className="space-y-1.5 text-slate-300 pt-2 border-t border-white/5 mt-3">
                          <p><strong className="text-slate-400">Step-by-Step Instructions:</strong></p>
                          <ol className="list-decimal pl-4 space-y-1">
                            <li>Divide standard Earth gravity <span className="font-mono text-amber-400">9.8 m/s²</span> by the target planet's surface gravity.</li>
                            <li>The result is your relative jump height multiplier factor (e.g., Moon: 9.8 ÷ 1.62 = <span className="text-emerald-400">6.05×</span> higher jump).</li>
                            <li>Multiply your baseline Earth jump height by this multiplier.</li>
                          </ol>
                        </div>

                        {/* Interactive Example */}
                        <div className="mt-3 bg-white/5 rounded-xl p-3 border border-white/5">
                          <span className="text-slate-400 block font-mono uppercase text-[9px] tracking-wider mb-1">REAL-TIME EXAMPLE:</span>
                          <p className="leading-relaxed">
                            If Earth Jump = <span className="font-bold font-mono text-slate-100">{parsedJump > 0 ? `${parsedJump} cm` : "50 cm"}</span> on Moon gravity (<span className="text-blue-400 font-mono">1.62 m/s²</span>) :
                            <br />
                            <code className="text-[11px] block mt-1.5 py-1 px-2 bg-slate-950 rounded text-slate-300 font-mono">
                              {(parsedJump > 0 ? parsedJump : 50)} × (9.8 ÷ 1.62) = {(parsedJump > 0 ? parsedJump : 50)} × 6.049 = <span className="text-emerald-400 font-bold">{((parsedJump > 0 ? parsedJump : 50) * (9.8 / 1.62)).toFixed(1)} cm</span>
                            </code>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          {/* Comparison highlights */}
          {(parsedWeight > 0 || parsedJump > 0) && (
            <section className="mb-14" id="highlights-panel">
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-block p-1 rounded-md bg-indigo-600/10 border border-indigo-500/20 text-indigo-400">
                  <TrendingUp className="w-4 h-4" />
                </span>
                <h2 className="text-base font-semibold text-slate-300 font-display uppercase tracking-widest">
                  {t.quickStatsTitle}
                </h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Featherlight Minimum", planet: lightestChoice },
                  { label: "Colossal Maximum", planet: heaviestChoice },
                  { label: "Symmetrical to Earth", planet: venusChoice },
                  { label: "Perfect Colonization", planet: marsChoice },
                ].map((item, i) => {
                  const isEarth = item.planet.id === "earth";
                  const computedVal = isEarth 
                    ? parsedWeight.toFixed(1) 
                    : (parsedWeight * item.planet.gravity).toFixed(1);
                  const computedUnit = isEarth ? "kg" : "N";
                  const computedJump = (parsedJump * (9.8 / item.planet.gravity)).toFixed(1);
                  return (
                    <div
                      key={i}
                      className={`bg-slate-900/40 backdrop-blur-xl border ${item.planet.border} rounded-2xl p-4 flex flex-col justify-between hover:scale-[1.02] hover:bg-slate-900/50 transition-all`}
                      id={`highlight-box-${i}`}
                    >
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider">
                            {item.label}
                          </span>
                        </div>
                        <p className={`text-base font-bold bg-gradient-to-r ${item.planet.color} bg-clip-text text-transparent font-display`}>
                          {item.planet.name.en}
                        </p>
                      </div>
                      <div className="mt-3 flex flex-col gap-1.5 items-start">
                        {parsedWeight > 0 && (
                          <div className="flex items-baseline gap-1 animate-fadeIn">
                            <span className="text-xl font-bold font-mono text-slate-100">{computedVal}</span>
                            <span className="text-[10px] text-slate-500 uppercase font-bold font-mono">{computedUnit}</span>
                          </div>
                        )}
                        {parsedJump > 0 && (
                          <div className="flex items-baseline gap-1 animate-fadeIn">
                            <span className="text-sm font-bold font-mono text-indigo-400">{computedJump}</span>
                            <span className="text-[9px] text-indigo-500/80 uppercase font-bold font-mono">cm jump</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Categories filter and planet selection grids */}
          <section className="mb-8" id="explore-cards-section">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-white/5 pb-5">
              <div>
                <h2 className="text-2xl font-bold text-slate-100 font-display flex items-center gap-2">
                  <span>{t.exploreTitle}</span>
                </h2>
                <p className="text-slate-500 text-xs mt-1">
                  {t.hintText}
                </p>
              </div>

              {/* Filter Sub-Tabs */}
              <div className="flex bg-slate-950/80 border border-white/5 rounded-xl p-1 w-full sm:w-auto" id="filter-wrapper">
                {(["all", "planets", "others"] as const).map((tab) => {
                  const label =
                    tab === "all"
                      ? t.searchFilterAll
                      : tab === "planets"
                      ? t.searchFilterPlanets
                      : tab === "others"
                      ? t.searchFilterOthers
                      : "";
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 sm:flex-none text-xs font-semibold px-4 py-2 rounded-lg transition-all ${
                        activeTab === tab
                          ? "bg-gradient-to-r from-indigo-600 to-blue-500 text-white shadow-lg shadow-indigo-600/20"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                      id={`filter-tab-${tab}`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Planets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="cards-rendering-grid">
              <AnimatePresence mode="popLayout">
                {filteredPlanets.map((planet) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={planet.id}
                  >
                    <PlanetCard
                      planet={planet}
                      weight={parsedWeight}
                      jumpHeight={parsedJump}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>

          {/* Quantitative Comparative Matrix Section */}
          {(parsedWeight > 0 || parsedJump > 0) && (
            <section className="mt-16 mb-8 max-w-4xl mx-auto" id="comparative-chart-section">
              <div className="bg-slate-900/20 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 font-display flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-indigo-400" />
                      <span>{t.chartTitle}</span>
                    </h3>
                    <p className="text-slate-500 text-xs mt-1">
                      Comparative dynamic range horizontal gravity matrix representation
                    </p>
                  </div>

                  {/* Sort Order controller */}
                  <div className="flex items-center gap-2" id="sort-controls">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                      {t.chartSortLabel}
                    </span>
                    <div className="inline-flex bg-slate-950/80 rounded-lg p-0.5 border border-white/5">
                      <button
                        onClick={() => setChartSortOrder("asc")}
                        className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${
                          chartSortOrder === "asc"
                            ? "bg-slate-900 text-indigo-400 border border-indigo-500/20"
                            : "text-slate-500 hover:text-slate-300"
                        }`}
                      >
                        {t.chartSortAsc}
                      </button>
                      <button
                        onClick={() => setChartSortOrder("desc")}
                        className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${
                          chartSortOrder === "desc"
                            ? "bg-slate-900 text-indigo-400 border border-indigo-500/20"
                            : "text-slate-500 hover:text-slate-300"
                        }`}
                      >
                        {t.chartSortDesc}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Dynamic horizontal charts */}
                <div className="space-y-4" id="metric-bars-parent">
                  {sortedPlanetsForChart.map((p) => {
                    const isEarth = p.id === "earth";
                    const computedWeightVal = isEarth 
                      ? parsedWeight.toFixed(1)
                      : (parsedWeight * p.gravity).toFixed(1);
                    const computedWeightUnit = isEarth ? "kg" : "N";
                    const computedJump = (parsedJump * (9.8 / p.gravity)).toFixed(1);

                    let percentageWidth = 50;
                    if (parsedWeight > 0) {
                      const largestComputed = Math.max(...planets.map((pl) => 
                        pl.id === "earth" ? parsedWeight * 9.8 : parsedWeight * pl.gravity
                      ));
                      const currentWeightValue = isEarth ? parsedWeight * 9.8 : parsedWeight * p.gravity;
                      percentageWidth = Math.max(
                        4,
                        Math.min(100, (currentWeightValue / (largestComputed || 1)) * 100)
                      );
                    } else if (parsedJump > 0) {
                      const largestComputed = Math.max(...planets.map((pl) => parsedJump * (9.8 / pl.gravity)));
                      percentageWidth = Math.max(
                        4,
                        Math.min(100, ((parsedJump * (9.8 / p.gravity)) / (largestComputed || 1)) * 100)
                      );
                    }

                    return (
                      <div key={p.id} className="group/row flex items-center gap-4 hover:bg-white/5 p-2 rounded-xl transition-all" id={`chart-row-${p.id}`}>
                        {/* Label info */}
                        <div className="w-24 text-right">
                          <span className={`text-xs font-bold bg-gradient-to-r ${p.color} bg-clip-text text-transparent font-mono`}>
                            {p.name.en}
                          </span>
                        </div>

                        {/* Graphical bar showing m/s² */}
                        <div className="flex-1 bg-slate-950/80 rounded-full h-8 overflow-hidden relative border border-white/5">
                          <div
                            className={`h-full bg-gradient-to-r ${p.color} rounded-full transition-all duration-700 flex items-center pr-3 justify-end`}
                            style={{ width: `${percentageWidth}%` }}
                          >
                            {percentageWidth > 15 && (
                              <span className="text-[10px] font-mono font-black text-black/95 drop-shadow-sm">
                                {p.gravity} m/s²
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Final computed numbers */}
                        <div className="w-32 text-left font-mono flex flex-col justify-center">
                          {parsedWeight > 0 && (
                            <span className="text-xs font-bold text-slate-100">{computedWeightVal} {computedWeightUnit}</span>
                          )}
                          {parsedJump > 0 && (
                            <span className="text-[11px] font-semibold text-indigo-300">{computedJump} cm</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}
        </motion.div>

        {/* Empty layout spacing */}
        <div className="h-14" />
      </div>
    </div>
  );
}

// Flip Card Display Interface for Calculator
interface PlanetCardProps {
  planet: Planet;
  weight: number;
  jumpHeight: number;
}

function PlanetCard({ planet, weight, jumpHeight }: PlanetCardProps) {
  const [flipped, setFlipped] = useState<boolean>(false);

  const hasWeight = weight > 0;
  const hasJump = jumpHeight > 0;
  const hasMetrics = hasWeight || hasJump;

  const isEarth = planet.id === "earth";
  const interstellarWeightLabel = isEarth ? "MASS CALCULATED" : "WEIGHT (W = mg)";
  const interstellarWeight = hasWeight 
    ? isEarth 
      ? weight.toFixed(1) 
      : (weight * planet.gravity).toFixed(1) 
    : null;
  const interstellarWeightUnit = isEarth ? "kg" : "N";
  const interstellarJump = hasJump ? (jumpHeight * (9.8 / planet.gravity)).toFixed(1) : null;

  return (
    <div
      onClick={() => setFlipped(!flipped)}
      className="relative cursor-pointer group h-[445px]"
      style={{ perspective: "1200px" }}
      id={`card-${planet.id}`}
    >
      <div
        className="relative w-full h-full transition-all duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT FACE */}
        <div
          className={`absolute inset-0 rounded-3xl border ${planet.border} bg-gradient-to-b ${planet.bg} backdrop-blur-md overflow-hidden flex flex-col justify-between shadow-lg ${planet.glow} hover:shadow-2xl transition-all duration-300`}
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Header image section */}
          <div className="relative h-40 overflow-hidden bg-slate-950/20 flex items-center justify-center">
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 bg-gradient-to-b ${planet.color} rounded-full blur-2xl opacity-40`} />

            <img
              src={planet.imgUrl}
              alt={planet.name.en}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover relative z-0 transition-transform duration-700 opacity-100 group-hover:scale-110"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80";
              }}
            />

            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/70 to-transparent z-10" />

            <div className="absolute top-3 left-3 z-20 flex gap-1.5 items-center">
              <span className="text-[9px] font-mono tracking-widest uppercase font-bold px-2.5 py-0.5 rounded-full bg-slate-950/80 border border-white/10 text-slate-300">
                {planet.description.en}
              </span>
            </div>

            <div className={`absolute bottom-3 right-3 z-20 text-[10px] font-bold px-3 py-1 rounded-full bg-gradient-to-r ${planet.color} text-slate-900 font-mono shadow-md whitespace-nowrap`}>
              {planet.gravity} m/s²
            </div>
          </div>

          {/* Primary details contents */}
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <h3 className={`text-xl font-bold bg-gradient-to-r ${planet.color} bg-clip-text text-transparent font-display tracking-wide mb-1`}>
                {planet.name.en}
              </h3>
              <p className="text-[11px] font-mono text-slate-500">
                Distance: {planet.distance.en}
              </p>
            </div>

            {hasMetrics ? (
              <div className="space-y-3 mt-2 pr-1">
                {hasWeight && (
                  <div className="flex justify-between items-center bg-white/5 border border-white/5 rounded-xl px-3 py-2 animate-fadeIn">
                    <span className="text-[9px] uppercase font-bold text-slate-400 font-mono">
                      {interstellarWeightLabel}
                    </span>
                    <div className="text-right">
                      <span className="text-base font-extrabold font-mono text-slate-100">
                        {interstellarWeight}
                      </span>
                      <span className="text-[9px] font-bold text-slate-500 font-mono uppercase ml-1">
                        {interstellarWeightUnit}
                      </span>
                    </div>
                  </div>
                )}

                {hasJump && (
                  <div className="flex justify-between items-center bg-white/5 border border-white/5 rounded-xl px-3 py-1.5 animate-fadeIn">
                    <span className="text-[9px] uppercase font-bold text-slate-400 font-mono">
                      MAX JUMP
                    </span>
                    <div className="text-right">
                      <span className="text-sm font-extrabold font-mono text-slate-200">
                        {interstellarJump}
                      </span>
                      <span className="text-[9px] font-bold text-slate-500 font-mono uppercase ml-1">
                        cm
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="my-auto py-2.5 px-2 rounded-xl bg-slate-950/40 text-center border border-white/5">
                <span className="text-[10px] text-slate-500 italic block">
                  Enter Earth metrics above to calculate
                </span>
              </div>
            )}

            <div className="flex items-center justify-between text-[9px] font-mono text-slate-600 mt-3 pt-2 border-t border-white/5">
              <span>Gravity Force Info</span>
              <span className="flex items-center gap-1 group-hover:text-indigo-400 transition-colors">
                Notes & Stats <ArrowRight className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div
          className={`absolute inset-0 rounded-3xl border ${planet.border} bg-gradient-to-b ${planet.bg} backdrop-blur-md p-5 flex flex-col justify-between shadow-2xl items-stretch`}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="space-y-2.5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-base font-bold bg-gradient-to-r ${planet.color} bg-clip-text text-transparent`}>
                  {planet.name.en}
                </span>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-950/80 text-slate-400">
                  Data Panel
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/5 border border-white/10 rounded-xl p-2 flex flex-col">
                  <span className="text-[8px] uppercase font-bold text-slate-500 font-mono tracking-wider">
                    Classification
                  </span>
                  <span className={`text-[10px] font-bold bg-gradient-to-r ${planet.color} bg-clip-text text-transparent mt-0.5 leading-tight`}>
                    {planet.description.en}
                  </span>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-2 flex flex-col">
                  <span className="text-[8px] uppercase font-bold text-slate-500 font-mono tracking-wider">
                    Acceleration
                  </span>
                  <span className="text-[10px] font-mono font-black text-slate-200 mt-0.5">
                    {planet.gravity} m/s²
                  </span>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-2 col-span-2 flex flex-col">
                  <span className="text-[8px] uppercase font-bold text-slate-500 font-mono tracking-wider">
                    Orbit Distance
                  </span>
                  <span className="text-[10px] font-semibold text-slate-200 mt-0.5">
                    {planet.distance.en}
                  </span>
                </div>
              </div>
            </div>

            {/* Dedicated Notes Section (Yang terakhir tambahkan juga notes untuk setiap kosmik objek) */}
            <div className="bg-slate-950/50 border border-indigo-500/10 rounded-xl p-2.5 text-left flex flex-col gap-1">
              <span className="text-[8px] uppercase font-bold text-indigo-300 font-mono tracking-wider flex items-center gap-1">
                <BookOpen className="w-2.5 h-2.5" />
                <span>Cosmic Notes</span>
              </span>
              <p className="text-[10.5px] leading-relaxed text-slate-300 font-normal">
                {planet.notes}
              </p>
            </div>

            {hasMetrics && (
              <div className="bg-indigo-950/20 border border-indigo-400/10 rounded-xl p-2 text-left">
                <span className="text-[8px] font-mono font-bold text-indigo-400 uppercase tracking-wide block mb-0.5">
                  Comparative Insight
                </span>
                <p className="text-[10px] leading-tight text-slate-300">
                  {planet.fact(parseFloat(interstellarWeight || interstellarJump || "0"), true)}
                </p>
              </div>
            )}
          </div>

          <div className="text-center pt-2 mt-2 border-t border-white/5 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-[9px] font-mono text-slate-500 hover:text-indigo-400 transition-colors">
              <Maximize2 className="w-2.5 h-2.5" />
              Click card to flip
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
