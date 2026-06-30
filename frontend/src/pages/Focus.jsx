import { useEffect, useRef, useState } from \"react\";
import { motion } from \"framer-motion\";
import { Play, Pause, RotateCcw, Coffee, Brain } from \"lucide-react\";
import { tasksApi } from \"../services/api\";

const FOCUS_MIN = 25;
const BREAK_MIN = 5;

const quotes = [
  \"Discipline is choosing what you want most over what you want now.\",
  \"The way to get started is to quit talking and begin doing. — Walt Disney\",
  \"Either you run the day or the day runs you. — Jim Rohn\",
  \"Action is the foundational key to all success. — Picasso\",
  \"Don't watch the clock; do what it does. Keep going. — Sam Levenson\",
];

export default function Focus() {
  const [mode, setMode] = useState(\"focus\"); // 'focus' | 'break'
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(FOCUS_MIN * 60);
  const [tasks, setTasks] = useState([]);
  const [current, setCurrent] = useState(null);
  const [quote, setQuote] = useState(quotes[0]);
  const tickRef = useRef();

  useEffect(() => { tasksApi.list().then((ts) => {
    const active = ts.filter((t) => !t.completed);
    setTasks(active);
    setCurrent(active[0] || null);
  }); }, []);

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, [mode]);

  useEffect(() => {
    if (!running) return;
    tickRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          // switch modes
          const next = mode === 'focus' ? 'break' : 'focus';
          setMode(next);
          return (next === 'focus' ? FOCUS_MIN : BREAK_MIN) * 60;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(tickRef.current);
  }, [running, mode]);

  const total = (mode === 'focus' ? FOCUS_MIN : BREAK_MIN) * 60;
  const pct = (total - seconds) / total;
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  const radius = 130;
  const C = 2 * Math.PI * radius;

  return (
    <div className=\"grid grid-cols-1 lg:grid-cols-3 gap-6\" data-testid=\"focus-root\">
      <div className=\"lg:col-span-2 rounded-3xl border border-white/5 bg-white/[0.02] p-8 relative overflow-hidden\">
        <div className=\"absolute -top-20 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-blaze/10 blur-3xl\" />
        <div className=\"relative\">
          <div className=\"flex items-center gap-2\">
            <span className={`text-xs font-mono uppercase tracking-[0.2em] px-2 py-1 rounded-md border ${mode === 'focus' ? 'border-blaze/40 text-blaze bg-blaze/10' : 'border-risk-low/40 text-risk-low bg-risk-low/10'}`}>
              {mode === 'focus' ? <span className=\"flex items-center gap-1\"><Brain className=\"w-3 h-3\" /> Focus sprint</span> : <span className=\"flex items-center gap-1\"><Coffee className=\"w-3 h-3\" /> Break</span>}
            </span>
          </div>

          <div className=\"mt-8 grid place-items-center\">
            <div className=\"relative\">
              <svg width=\"320\" height=\"320\" viewBox=\"0 0 320 320\">
                <circle cx=\"160\" cy=\"160\" r={radius} stroke=\"rgba(255,255,255,0.06)\" strokeWidth=\"14\" fill=\"none\" />
                <motion.circle
                  cx=\"160\" cy=\"160\" r={radius}
                  stroke={mode === 'focus' ? \"#FF4500\" : \"#10B981\"} strokeWidth=\"14\" fill=\"none\"
                  strokeLinecap=\"round\"
                  strokeDasharray={C}
                  strokeDashoffset={C - pct * C}
                  transform=\"rotate(-90 160 160)\"
                  style={{ filter: 'drop-shadow(0 0 12px rgba(255,69,0,0.5))' }}
                />
              </svg>
              <div className=\"absolute inset-0 grid place-items-center\">
                <div className=\"text-center\">
                  <p className=\"font-mono text-7xl tracking-tight\" data-testid=\"timer-display\">{mm}:{ss}</p>
                  <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40 mt-2\">{mode === 'focus' ? 'deep work' : 'recharge'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className=\"mt-8 flex items-center justify-center gap-3\">
            <button
              onClick={() => setRunning((r) => !r)}
              data-testid=\"btn-play-pause\"
              className=\"rounded-full bg-blaze hover:bg-blaze-hover text-white px-6 py-3 flex items-center gap-2 glow-accent\"
            >
              {running ? <><Pause className=\"w-4 h-4\" /> Pause</> : <><Play className=\"w-4 h-4\" /> Start</>}
            </button>
            <button
              onClick={() => { setRunning(false); setMode('focus'); setSeconds(FOCUS_MIN * 60); }}
              data-testid=\"btn-reset\"
              className=\"rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white px-4 py-3 flex items-center gap-2\"
            >
              <RotateCcw className=\"w-4 h-4\" /> Reset
            </button>
          </div>

          <p className=\"mt-8 text-center text-white/55 italic max-w-lg mx-auto\" data-testid=\"focus-quote\">\"{quote}\"</p>
        </div>
      </div>

      <div className=\"rounded-3xl border border-white/5 bg-white/[0.02] p-6\">
        <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40\">Current task</p>
        {current ? (
          <>
            <p className=\"font-display text-2xl mt-2 leading-tight\">{current.title}</p>
            <p className=\"text-white/50 text-sm mt-1\">{current.category} · est {current.estimated_hours}h</p>
          </>
        ) : <p className=\"text-white/40 mt-3\">No active task. Add one to focus.</p>}

        <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40 mt-8\">Up next</p>
        <ul className=\"mt-3 space-y-2\">
          {tasks.slice(0, 6).map((t) => (
            <li key={t.id}>
              <button
                onClick={() => setCurrent(t)}
                data-testid={`focus-select-${t.id}`}
                className={`w-full text-left rounded-xl px-3 py-2 border transition-colors ${current?.id === t.id ? 'border-blaze/40 bg-blaze/10' : 'border-white/5 bg-white/[0.02] hover:bg-white/5'}`}
              >
                <p className=\"text-sm truncate\">{t.title}</p>
                <p className=\"text-xs text-white/40 mt-0.5\">{t.category}</p>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
