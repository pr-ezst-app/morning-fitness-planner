import { useState } from "react";
import Icon from "@/components/ui/icon";
import { Progress } from "@/components/ui/progress";

const HERO_IMG = "https://cdn.ezst.app/projects/2ab27ce1-7ce1-46cb-910b-7f1cd1d6970c/files/1663bfb9-bb90-4375-a3bb-1792f7ee2948.jpg";
const EQUIPMENT_IMG = "https://cdn.ezst.app/projects/2ab27ce1-7ce1-46cb-910b-7f1cd1d6970c/files/41c076d9-af7b-48f0-bf50-633df51de5ee.jpg";

const EXERCISES = [
  {
    id: 1,
    name: "Barbell Squat",
    category: "Legs",
    emoji: "🦵",
    level: "Intermediate",
    sets: "4x8",
    muscles: ["Quads", "Glutes", "Hamstrings"],
    description: "The king of all leg exercises. Keep your chest up, drive your knees out, and descend until hips are parallel or below.",
    tips: ["Keep feet shoulder-width apart", "Drive through your heels on the way up", "Brace your core throughout the movement"],
  },
  {
    id: 2,
    name: "Bench Press",
    category: "Chest",
    emoji: "💪",
    level: "Beginner",
    sets: "4x10",
    muscles: ["Chest", "Triceps", "Shoulders"],
    description: "The definitive upper-body push. Lower the bar to your mid-chest with control, then press explosively.",
    tips: ["Retract your shoulder blades", "Keep a slight arch in your lower back", "Touch the bar to your chest — no bouncing"],
  },
  {
    id: 3,
    name: "Deadlift",
    category: "Back",
    emoji: "🏋️",
    level: "Advanced",
    sets: "3x5",
    muscles: ["Hamstrings", "Glutes", "Traps", "Lower back"],
    description: "The ultimate full-body strength builder. Hinge at the hips, keep the bar close, and lock out at the top.",
    tips: ["Set your lats before pulling", "Think 'push the floor away'", "Hip hinge — not a squat"],
  },
  {
    id: 4,
    name: "Pull-Up",
    category: "Back",
    emoji: "🙌",
    level: "Intermediate",
    sets: "4x8",
    muscles: ["Lats", "Biceps", "Rhomboids"],
    description: "The bodyweight test of upper-body pulling strength. Full hang at the bottom, chin above bar at the top.",
    tips: ["Depress your scapula before pulling", "Engage your lats — not just your arms", "Control the descent"],
  },
  {
    id: 5,
    name: "Overhead Press",
    category: "Shoulders",
    emoji: "☝️",
    level: "Intermediate",
    sets: "4x8",
    muscles: ["Deltoids", "Triceps", "Core"],
    description: "Standing press builds serious shoulder mass and core stability. Press the bar in a straight line overhead.",
    tips: ["Squeeze your glutes for a solid base", "Don't flare your elbows excessively", "Bar path should pass ears at the top"],
  },
  {
    id: 6,
    name: "Romanian Deadlift",
    category: "Legs",
    emoji: "🔥",
    level: "Intermediate",
    sets: "3x12",
    muscles: ["Hamstrings", "Glutes", "Lower back"],
    description: "The best exercise to isolate and stretch your hamstrings under load. Feel the tension in your posterior chain.",
    tips: ["Push hips back — not down", "Keep a slight bend in the knee", "Lower until you feel a deep stretch"],
  },
];

const SCHEDULE = [
  { day: "MON", label: "Monday", workout: "Upper Body A", type: "active", exercises: ["Bench Press", "OHP", "Pull-Up"], icon: "Dumbbell" },
  { day: "TUE", label: "Tuesday", workout: "Lower Body A", type: "active", exercises: ["Squat", "Romanian DL", "Leg Press"], icon: "Zap" },
  { day: "WED", label: "Wednesday", workout: "Rest & Recover", type: "rest", exercises: [], icon: "Moon" },
  { day: "THU", label: "Thursday", workout: "Upper Body B", type: "active", exercises: ["Deadlift", "Rows", "Dips"], icon: "Dumbbell" },
  { day: "FRI", label: "Friday", workout: "Lower Body B", type: "active", exercises: ["Front Squat", "Lunges", "Calf Raises"], icon: "Zap" },
  { day: "SAT", label: "Saturday", workout: "Cardio + Core", type: "cardio", exercises: ["HIIT 20min", "Plank 3x60s", "Ab Wheel"], icon: "Activity" },
  { day: "SUN", label: "Sunday", workout: "Full Rest", type: "rest", exercises: [], icon: "Sunset" },
];

const WEEK_PROGRESS = [
  { week: 1, label: "Week 1", completed: true, load: 100 },
  { week: 2, label: "Week 2", completed: true, load: 105 },
  { week: 3, label: "Week 3", completed: true, load: 110 },
  { week: 4, label: "Week 4 (Current)", completed: false, load: 115 },
  { week: 5, label: "Week 5", completed: false, load: 120 },
  { week: 6, label: "Week 6 (Deload)", completed: false, load: 95 },
];

const CATEGORIES = ["All", "Legs", "Chest", "Back", "Shoulders"];

const LEVEL_COLOR: Record<string, string> = {
  Beginner: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  Intermediate: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
  Advanced: "text-red-400 border-red-400/30 bg-red-400/10",
};

export default function Index() {
  const [activeSection, setActiveSection] = useState<"exercises" | "schedule" | "progress">("exercises");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedExercise, setSelectedExercise] = useState<typeof EXERCISES[0] | null>(null);
  const currentWeek = 4;

  const filtered = EXERCISES.filter((e) =>
    activeCategory === "All" ? true : e.category === activeCategory
  );

  return (
    <div className="min-h-screen font-body" style={{ background: "var(--ff-bg)" }}>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Hero" className="w-full h-full object-cover object-center" />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(10,10,15,0.3) 0%, rgba(10,10,15,0.6) 40%, rgba(10,10,15,0.98) 100%)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse at 20% 80%, rgba(57,255,20,0.07) 0%, transparent 60%)" }}
          />
        </div>

        {/* Nav */}
        <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-6">
          <div className="font-display text-3xl font-black tracking-wider" style={{ color: "var(--ff-neon)" }}>
            FIT<span className="text-white">FORGE</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <button onClick={() => setActiveSection("exercises")} className="hover:text-white transition-colors">Exercises</button>
            <button onClick={() => setActiveSection("schedule")} className="hover:text-white transition-colors">Schedule</button>
            <button onClick={() => setActiveSection("progress")} className="hover:text-white transition-colors">Progress</button>
            <button
              className="px-5 py-2 rounded-full font-semibold text-black transition-all"
              style={{ background: "var(--ff-neon)" }}
            >
              Start Training
            </button>
          </div>
        </nav>

        <div className="relative z-10 px-8 pb-20 max-w-5xl">
          <p className="font-display text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "var(--ff-neon)" }}>
            Your Personal Platform
          </p>
          <h1
            className="font-display font-black leading-none mb-6 text-white"
            style={{ fontSize: "clamp(3.5rem, 9vw, 7rem)", lineHeight: "0.92" }}
          >
            FORGE YOUR{" "}
            <span style={{ background: "linear-gradient(135deg, var(--ff-neon) 0%, #00d4ff 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              BEST
            </span>
            <br />BODY EVER.
          </h1>
          <p className="text-white/60 text-lg max-w-xl mb-10 leading-relaxed">
            Science-backed exercises, smart weekly scheduling, and built-in progression tracking — everything you need to get stronger.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => setActiveSection("exercises")}
              className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-black text-base transition-all"
              style={{ background: "var(--ff-neon)" }}
            >
              <Icon name="Dumbbell" size={18} /> Browse Exercises
            </button>
            <button
              onClick={() => setActiveSection("schedule")}
              className="flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white text-base border border-white/20 hover:border-white/50 transition-all"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <Icon name="Calendar" size={18} /> See Schedule
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="relative z-10 mx-8 mb-0 grid grid-cols-3 rounded-t-2xl overflow-hidden"
          style={{ background: "rgba(10,10,15,0.85)", border: "1px solid rgba(255,255,255,0.08)", borderBottom: "none" }}
        >
          {[
            { label: "Exercises", value: "30+", icon: "Dumbbell" },
            { label: "Weekly Sessions", value: "5", icon: "Calendar" },
            { label: "Muscle Groups", value: "8", icon: "Activity" },
          ].map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-3 px-6 py-4" style={{ borderRight: i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
              <div className="p-2 rounded-lg" style={{ background: "rgba(57,255,20,0.1)" }}>
                <Icon name={stat.icon} fallback="Activity" size={16} style={{ color: "var(--ff-neon)" }} />
              </div>
              <div>
                <div className="font-display font-bold text-xl text-white">{stat.value}</div>
                <div className="text-xs" style={{ color: "var(--ff-muted)" }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION TABS */}
      <div className="sticky top-0 z-30 px-8" style={{ background: "var(--ff-bg)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex gap-0 max-w-5xl">
          {(["exercises", "schedule", "progress"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setActiveSection(s)}
              className="relative px-8 py-4 font-display font-semibold text-sm tracking-widest uppercase transition-colors"
              style={{ color: activeSection === s ? "var(--ff-neon)" : "var(--ff-muted)" }}
            >
              {s === "exercises" && "Exercise Library"}
              {s === "schedule" && "Weekly Schedule"}
              {s === "progress" && "Progression"}
              {activeSection === s && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5" style={{ background: "var(--ff-neon)" }} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ===== EXERCISE LIBRARY ===== */}
      {activeSection === "exercises" && (
        <section className="px-8 py-12 max-w-6xl section-anim">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="font-display font-black text-5xl text-white leading-none">EXERCISE LIBRARY</h2>
              <p className="mt-2 text-sm" style={{ color: "var(--ff-muted)" }}>Click any exercise for details and coaching tips.</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-1.5 rounded-full text-sm font-semibold border transition-all"
                  style={{
                    background: activeCategory === cat ? "var(--ff-neon)" : "transparent",
                    color: activeCategory === cat ? "#0a0a0f" : "var(--ff-muted)",
                    borderColor: activeCategory === cat ? "var(--ff-neon)" : "rgba(255,255,255,0.15)",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((ex, i) => (
              <button
                key={ex.id}
                onClick={() => setSelectedExercise(selectedExercise?.id === ex.id ? null : ex)}
                className="text-left rounded-2xl border p-6 ff-card-hover transition-all section-anim"
                style={{
                  animationDelay: `${i * 0.07}s`,
                  background: selectedExercise?.id === ex.id ? "var(--ff-surface2)" : "var(--ff-surface)",
                  borderColor: selectedExercise?.id === ex.id ? "var(--ff-neon)" : "rgba(255,255,255,0.07)",
                  boxShadow: selectedExercise?.id === ex.id ? "0 0 30px rgba(57,255,20,0.2)" : "none",
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{ex.emoji}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${LEVEL_COLOR[ex.level]}`}>
                    {ex.level}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-1">{ex.name}</h3>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs px-2 py-0.5 rounded-md" style={{ background: "rgba(57,255,20,0.1)", color: "var(--ff-neon)" }}>
                    {ex.category}
                  </span>
                  <span className="text-xs" style={{ color: "var(--ff-muted)" }}>{ex.sets} sets</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ff-muted)" }}>
                  {ex.description}
                </p>

                {selectedExercise?.id === ex.id && (
                  <div className="mt-5 pt-5 border-t border-white/10 section-anim">
                    <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--ff-neon)" }}>
                      Pro Tips
                    </p>
                    <ul className="space-y-2">
                      {ex.tips.map((tip, ti) => (
                        <li key={ti} className="flex items-start gap-2 text-sm text-white/80">
                          <Icon name="ChevronRight" size={14} className="mt-0.5 shrink-0" style={{ color: "var(--ff-neon)" }} />
                          {tip}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4">
                      <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--ff-muted)" }}>
                        Target Muscles
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {ex.muscles.map((m) => (
                          <span key={m} className="text-xs px-2 py-0.5 rounded-md border border-white/10 text-white/60">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Equipment banner */}
          <div className="mt-16 rounded-3xl overflow-hidden relative h-64">
            <img src={EQUIPMENT_IMG} alt="Equipment" className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(10,10,15,0.9) 0%, rgba(10,10,15,0.15) 100%)" }} />
            <div className="absolute inset-0 flex flex-col justify-center px-12">
              <h3 className="font-display font-black text-4xl text-white mb-2">READY TO TRAIN?</h3>
              <p className="text-white/60 text-sm mb-5">All exercises use standard gym equipment.</p>
              <button
                onClick={() => setActiveSection("schedule")}
                className="self-start flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-black text-sm"
                style={{ background: "var(--ff-neon)" }}
              >
                <Icon name="Calendar" size={16} /> View Schedule
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ===== WEEKLY SCHEDULE ===== */}
      {activeSection === "schedule" && (
        <section className="px-8 py-12 max-w-5xl section-anim">
          <div className="mb-10">
            <h2 className="font-display font-black text-5xl text-white leading-none">WEEKLY PLAN</h2>
            <p className="mt-2 text-sm" style={{ color: "var(--ff-muted)" }}>Balanced training with strategic rest days for optimal recovery.</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {SCHEDULE.map((day, i) => (
              <div
                key={day.day}
                className="flex flex-col md:flex-row md:items-center gap-4 rounded-2xl border p-5 section-anim ff-card-hover"
                style={{
                  animationDelay: `${i * 0.08}s`,
                  background: day.type === "rest" ? "var(--ff-surface)" : "var(--ff-surface2)",
                  borderColor: day.type === "active" ? "rgba(57,255,20,0.2)" : day.type === "cardio" ? "rgba(255,107,53,0.25)" : "rgba(255,255,255,0.06)",
                }}
              >
                <div className="flex items-center gap-4 min-w-[160px]">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background:
                        day.type === "active" ? "rgba(57,255,20,0.12)" : day.type === "cardio" ? "rgba(255,107,53,0.12)" : "rgba(255,255,255,0.05)",
                    }}
                  >
                    <Icon
                      name={day.icon}
                      fallback="Dumbbell"
                      size={22}
                      style={{
                        color: day.type === "active" ? "var(--ff-neon)" : day.type === "cardio" ? "var(--ff-neon2)" : "rgba(255,255,255,0.25)",
                      }}
                    />
                  </div>
                  <div>
                    <div
                      className="font-display font-black text-2xl"
                      style={{
                        color: day.type === "active" ? "var(--ff-neon)" : day.type === "cardio" ? "var(--ff-neon2)" : "rgba(255,255,255,0.25)",
                      }}
                    >
                      {day.day}
                    </div>
                    <div className="text-xs" style={{ color: "var(--ff-muted)" }}>{day.label}</div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="font-semibold text-white mb-1">{day.workout}</div>
                  {day.exercises.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {day.exercises.map((ex) => (
                        <span
                          key={ex}
                          className="text-xs px-2.5 py-1 rounded-lg border text-white/60"
                          style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)" }}
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm" style={{ color: "var(--ff-muted)" }}>Sleep, stretch, eat well. Recovery is training.</p>
                  )}
                </div>

                <div className="shrink-0">
                  <span
                    className="text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider"
                    style={{
                      background: day.type === "active" ? "rgba(57,255,20,0.15)" : day.type === "cardio" ? "rgba(255,107,53,0.15)" : "rgba(255,255,255,0.05)",
                      color: day.type === "active" ? "var(--ff-neon)" : day.type === "cardio" ? "var(--ff-neon2)" : "rgba(255,255,255,0.3)",
                    }}
                  >
                    {day.type === "rest" ? "Rest" : day.type === "cardio" ? "Cardio" : "Lift"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border p-6" style={{ background: "var(--ff-surface)", borderColor: "rgba(255,255,255,0.07)" }}>
            <div className="flex items-center gap-3 mb-4">
              <Icon name="Lightbulb" size={18} style={{ color: "var(--ff-neon)" }} />
              <span className="font-display font-bold text-lg text-white">Schedule Logic</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm" style={{ color: "var(--ff-muted)" }}>
              <div>
                <div className="text-white font-medium mb-1">Mon–Tue: Push/Pull split</div>
                Upper and lower split to maximize volume per muscle group.
              </div>
              <div>
                <div className="text-white font-medium mb-1">Wed: Full Rest</div>
                Mid-week break prevents CNS fatigue and maintains consistency.
              </div>
              <div>
                <div className="text-white font-medium mb-1">Sat: Active Recovery</div>
                Light cardio and core keeps metabolism high without overstressing.
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== PROGRESSION ===== */}
      {activeSection === "progress" && (
        <section className="px-8 py-12 max-w-5xl section-anim">
          <div className="mb-10">
            <h2 className="font-display font-black text-5xl text-white leading-none">PROGRESSION</h2>
            <p className="mt-2 text-sm" style={{ color: "var(--ff-muted)" }}>6-week linear progression cycle with a planned deload week.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { label: "Current Week", value: `Week ${currentWeek}`, icon: "Calendar", color: "var(--ff-neon)" },
              { label: "Weeks Done", value: "3 / 6", icon: "CheckCircle", color: "var(--ff-neon)" },
              { label: "Load Increase", value: "+15kg", icon: "TrendingUp", color: "#ff6b35" },
              { label: "Deload In", value: "2 Weeks", icon: "Clock", color: "#00d4ff" },
            ].map((stat, i) => (
              <div key={stat.label} className="rounded-2xl border p-5 section-anim" style={{ animationDelay: `${i * 0.08}s`, background: "var(--ff-surface)", borderColor: "rgba(255,255,255,0.07)" }}>
                <Icon name={stat.icon} fallback="Activity" size={20} style={{ color: stat.color }} className="mb-3" />
                <div className="font-display font-black text-3xl text-white">{stat.value}</div>
                <div className="text-xs mt-1" style={{ color: "var(--ff-muted)" }}>{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border p-6 mb-6" style={{ background: "var(--ff-surface)", borderColor: "rgba(255,255,255,0.07)" }}>
            <h3 className="font-display font-bold text-xl text-white mb-6">6-Week Cycle</h3>
            <div className="space-y-5">
              {WEEK_PROGRESS.map((w, i) => (
                <div key={w.week} className="section-anim" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                        style={{
                          background: w.completed ? "var(--ff-neon)" : w.week === currentWeek ? "rgba(57,255,20,0.15)" : "rgba(255,255,255,0.07)",
                          color: w.completed ? "#0a0a0f" : w.week === currentWeek ? "var(--ff-neon)" : "rgba(255,255,255,0.3)",
                          border: w.week === currentWeek && !w.completed ? "1.5px solid var(--ff-neon)" : "none",
                        }}
                      >
                        {w.completed ? <Icon name="Check" size={14} /> : w.week}
                      </div>
                      <span className="font-medium text-sm" style={{ color: w.week === currentWeek ? "white" : w.completed ? "rgba(255,255,255,0.7)" : "var(--ff-muted)" }}>
                        {w.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs" style={{ color: "var(--ff-muted)" }}>{w.load}% load</span>
                      {w.week === currentWeek && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: "rgba(57,255,20,0.15)", color: "var(--ff-neon)" }}>
                          Active
                        </span>
                      )}
                    </div>
                  </div>
                  <Progress
                    value={w.completed ? 100 : w.week === currentWeek ? 60 : 0}
                    className="h-1.5"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: "TrendingUp", title: "Progressive Overload", body: "Add 2.5–5kg per week to compound lifts. Small, consistent increments beat big sporadic jumps.", color: "var(--ff-neon)" },
              { icon: "RefreshCw", title: "Deload Week", body: "Every 6th week drop volume and intensity by 40%. This is when real growth happens.", color: "#00d4ff" },
              { icon: "Battery", title: "Recovery Metrics", body: "Track sleep (8h target), HRV, and daily energy score. Recovery drives performance.", color: "#ff6b35" },
            ].map((card, i) => (
              <div
                key={card.title}
                className="rounded-2xl border p-5 section-anim ff-card-hover"
                style={{ animationDelay: `${i * 0.12}s`, background: "var(--ff-surface2)", borderColor: "rgba(255,255,255,0.07)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${card.color}18` }}>
                  <Icon name={card.icon} fallback="Activity" size={20} style={{ color: card.color }} />
                </div>
                <h4 className="font-display font-bold text-lg text-white mb-2">{card.title}</h4>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ff-muted)" }}>{card.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="mt-20 px-8 py-10 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-5xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="font-display text-2xl font-black mb-1" style={{ color: "var(--ff-neon)" }}>
              FIT<span className="text-white">FORGE</span>
            </div>
            <p className="text-xs" style={{ color: "var(--ff-muted)" }}>Built for athletes who take training seriously.</p>
          </div>
          <div className="flex gap-6 text-sm" style={{ color: "var(--ff-muted)" }}>
            <button onClick={() => setActiveSection("exercises")} className="hover:text-white transition-colors">Exercises</button>
            <button onClick={() => setActiveSection("schedule")} className="hover:text-white transition-colors">Schedule</button>
            <button onClick={() => setActiveSection("progress")} className="hover:text-white transition-colors">Progress</button>
          </div>
        </div>
      </footer>
    </div>
  );
}