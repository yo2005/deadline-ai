import { motion } from \"framer-motion\";
import { Link } from \"react-router-dom\";
import { ArrowRight, Sparkles, Zap, ShieldAlert, Brain, Timer, Activity, Flame, Star } from \"lucide-react\";

const features = [
  { icon: ShieldAlert, title: \"Risk Meter\", desc: \"AI watches every deadline and assigns Low → Critical risk in real time.\" },
  { icon: Brain, title: \"Rescue Plan\", desc: \"When you're at risk, Claude generates a step-by-step rescue schedule.\" },
  { icon: Timer, title: \"Focus Mode\", desc: \"Pomodoro with glowing progress ring. Quiet UI, loud results.\" },
  { icon: Activity, title: \"Productivity Pulse\", desc: \"Track streaks, completion rate, and weekly velocity.\" },
  { icon: Zap, title: \"Floating Assistant\", desc: \"Ask anything — planning, motivation, breakdowns. Streaming AI.\" },
  { icon: Flame, title: \"Habit Graph\", desc: \"GitHub-style contribution graph keeps your streak alive.\" },
];

const timeline = [
  { time: \"T-72h\", title: \"AI detects risk early\", desc: \"Before you notice it, DeadlineAI flags overcommitted weeks.\" },
  { time: \"T-24h\", title: \"Rescue plan deployed\", desc: \"Step-by-step breakdown with break schedule auto-generated.\" },
  { time: \"T-2h\", title: \"Focus rescue mode\", desc: \"Sprint timer + motivational nudges keep you locked in.\" },
  { time: \"T-0\", title: \"Shipped on time\", desc: \"Streak survives. Future you, grateful.\" },
];

const testimonials = [
  { name: \"Sara K.\", role: \"Product Designer\", quote: \"Felt like having a chief of staff who never sleeps. I shipped 3 deadlines I would've blown.\" },
  { name: \"Marcus T.\", role: \"Solo Founder\", quote: \"The Risk Meter is the most addictive UI I've used since Linear. Genuinely changed my week.\" },
  { name: \"Priya R.\", role: \"PhD Candidate\", quote: \"Wrote my thesis in sprints DeadlineAI scheduled for me. Best AI productivity tool, hands down.\" },
];

export default function Landing() {
  return (
    <div className=\"relative overflow-hidden bg-background text-foreground\">
      {/* HERO */}
      <section className=\"relative\">
        <div className=\"halo absolute inset-0 -z-10\" />
        <Nav />
        <div className=\"max-w-7xl mx-auto px-6 md:px-12 pt-20 md:pt-32 pb-20 md:pb-28\">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            className=\"max-w-3xl\"
          >
            <div className=\"inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono uppercase tracking-[0.2em] text-white/70\" data-testid=\"hero-badge\">
              <span className=\"relative w-2 h-2 rounded-full bg-blaze pulse-ring\" />
              AI Hackathon · 2026
            </div>
            <h1 className=\"font-display text-5xl md:text-7xl tracking-tighter font-medium mt-6\">
              The last-minute <span className=\"text-gradient\">life saver</span>
              <br className=\"hidden md:block\" /> for your deadlines.
            </h1>
            <p className=\"mt-6 text-lg md:text-xl text-white/65 max-w-2xl leading-relaxed\">
              DeadlineAI predicts which deadlines you're about to miss — then deploys a personalized rescue plan, focus sprints, and gentle nudges to actually save you.
            </p>
            <div className=\"mt-10 flex flex-wrap items-center gap-3\">
              <Link
                to=\"/app\"
                data-testid=\"hero-cta-primary\"
                className=\"group inline-flex items-center gap-2 rounded-full bg-blaze hover:bg-blaze-hover text-white font-medium px-6 py-3 transition-all glow-accent\"
              >
                Launch dashboard
                <ArrowRight className=\"w-4 h-4 group-hover:translate-x-1 transition-transform\" />
              </Link>
              <a
                href=\"#features\"
                data-testid=\"hero-cta-secondary\"
                className=\"inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm transition-colors\"
              >
                See the demo
              </a>
            </div>
            <div className=\"mt-12 flex items-center gap-6 text-xs uppercase tracking-[0.2em] font-mono text-white/40\">
              <div className=\"flex items-center gap-2\"><Star className=\"w-3 h-3\" /> Built with Claude Sonnet 4.5</div>
              <div className=\"hidden md:block\">·</div>
              <div className=\"hidden md:flex items-center gap-2\"><Sparkles className=\"w-3 h-3\" /> Real-time risk AI</div>
            </div>
          </motion.div>

          {/* Floating preview card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
            className=\"mt-16 relative\"
          >
            <div className=\"absolute -inset-1 bg-gradient-to-r from-blaze/30 via-transparent to-blaze/10 blur-2xl rounded-3xl\" />
            <div className=\"relative glass rounded-3xl p-6 md:p-8 grain\">
              <div className=\"flex items-center gap-2 mb-4\">
                <div className=\"w-3 h-3 rounded-full bg-risk-critical\" />
                <div className=\"w-3 h-3 rounded-full bg-risk-medium\" />
                <div className=\"w-3 h-3 rounded-full bg-risk-low\" />
                <p className=\"ml-3 text-xs font-mono uppercase tracking-[0.2em] text-white/40\">deadlineai.app/dashboard</p>
              </div>
              <div className=\"grid grid-cols-1 md:grid-cols-3 gap-4\">
                {[
                  { label: \"Active Tasks\", value: \"12\", tone: \"\" },
                  { label: \"At Risk\", value: \"3\", tone: \"text-risk-high\" },
                  { label: \"Productivity\", value: \"87%\", tone: \"text-risk-low\" },
                ].map((s) => (
                  <div key={s.label} className=\"rounded-2xl bg-white/[0.03] border border-white/5 p-5\">
                    <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40\">{s.label}</p>
                    <p className={`font-mono text-4xl mt-2 ${s.tone}`}>{s.value}</p>
                  </div>
                ))}
              </div>
              <div className=\"mt-6 rounded-2xl bg-white/[0.03] border border-white/5 p-5\">
                <div className=\"flex items-center justify-between mb-3\">
                  <p className=\"text-sm text-white/70\">Ship hackathon demo</p>
                  <span className=\"text-xs font-mono uppercase tracking-[0.2em] px-2 py-1 rounded-md bg-risk-critical/15 text-risk-critical border border-risk-critical/30 glow-critical\">Critical · 92</span>
                </div>
                <div className=\"h-2 rounded-full bg-white/5 overflow-hidden\">
                  <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} transition={{ duration: 1.4, delay: 0.6 }} className=\"h-full bg-gradient-to-r from-blaze to-risk-critical\" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section id=\"features\" className=\"border-t border-white/5\">
        <div className=\"max-w-7xl mx-auto px-6 md:px-12 py-24\">
          <div className=\"max-w-2xl\">
            <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-blaze\">// Features</p>
            <h2 className=\"font-display text-4xl md:text-5xl tracking-tight font-medium mt-3\">
              Built to rescue you, not nag you.
            </h2>
          </div>
          <div className=\"mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4\">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className=\"group rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/15 p-6 transition-all\"
                data-testid={`feature-${i}`}
              >
                <div className=\"w-10 h-10 rounded-xl bg-blaze/15 border border-blaze/30 grid place-items-center mb-4 group-hover:bg-blaze/25 transition-colors\">
                  <f.icon className=\"w-5 h-5 text-blaze\" />
                </div>
                <h3 className=\"font-display text-xl\">{f.title}</h3>
                <p className=\"text-sm text-white/55 mt-2 leading-relaxed\">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className=\"border-t border-white/5\">
        <div className=\"max-w-7xl mx-auto px-6 md:px-12 py-24\">
          <div className=\"max-w-2xl\">
            <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-blaze\">// How it rescues you</p>
            <h2 className=\"font-display text-4xl md:text-5xl tracking-tight font-medium mt-3\">From red alert to shipped.</h2>
          </div>
          <div className=\"mt-12 grid grid-cols-1 md:grid-cols-4 gap-4\">
            {timeline.map((t, i) => (
              <motion.div
                key={t.time}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className=\"relative rounded-2xl border border-white/5 bg-white/[0.02] p-6\"
              >
                <p className=\"font-mono text-blaze text-sm\">{t.time}</p>
                <h3 className=\"font-display text-lg mt-3\">{t.title}</h3>
                <p className=\"text-sm text-white/55 mt-2\">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className=\"border-t border-white/5\">
        <div className=\"max-w-7xl mx-auto px-6 md:px-12 py-24\">
          <div className=\"grid grid-cols-1 md:grid-cols-3 gap-4\">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className=\"rounded-2xl border border-white/5 bg-white/[0.02] p-6\"
              >
                <blockquote className=\"text-white/80 leading-relaxed\">\"{t.quote}\"</blockquote>
                <figcaption className=\"mt-6 flex items-center gap-3\">
                  <div className=\"h-10 w-10 rounded-full bg-gradient-to-br from-blaze to-white/10 grid place-items-center font-mono text-sm\">{t.name[0]}</div>
                  <div>
                    <p className=\"text-sm\">{t.name}</p>
                    <p className=\"text-xs text-white/40\">{t.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className=\"border-t border-white/5\">
        <div className=\"max-w-7xl mx-auto px-6 md:px-12 py-24 text-center\">
          <h2 className=\"font-display text-4xl md:text-6xl tracking-tighter font-medium\">
            Stop missing what matters.
          </h2>
          <p className=\"mt-4 text-white/60 max-w-xl mx-auto\">DeadlineAI is the calm, sharp companion that turns 'I'll never finish' into 'I shipped.'</p>
          <Link
            to=\"/app\"
            data-testid=\"cta-launch\"
            className=\"mt-8 inline-flex items-center gap-2 rounded-full bg-blaze hover:bg-blaze-hover text-white font-medium px-7 py-3 transition-all glow-accent\"
          >
            Try DeadlineAI <ArrowRight className=\"w-4 h-4\" />
          </Link>
        </div>
      </section>

      <footer className=\"border-t border-white/5\">
        <div className=\"max-w-7xl mx-auto px-6 md:px-12 py-8 flex flex-wrap items-center justify-between gap-4 text-xs text-white/40 font-mono uppercase tracking-[0.2em]\">
          <p>© 2026 DeadlineAI</p>
          <p>Built for the AI Hackathon</p>
        </div>
      </footer>
    </div>
  );
}

function Nav() {
  return (
    <nav className=\"sticky top-0 z-40 backdrop-blur-xl bg-black/40 border-b border-white/5\">
      <div className=\"max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between\">
        <Link to=\"/\" className=\"flex items-center gap-2\" data-testid=\"nav-logo\">
          <div className=\"w-7 h-7 rounded-lg bg-blaze grid place-items-center glow-accent\">
            <Sparkles className=\"w-3.5 h-3.5 text-white\" />
          </div>
          <span className=\"font-display text-lg font-medium tracking-tight\">DeadlineAI</span>
        </Link>
        <div className=\"hidden md:flex items-center gap-7 text-sm text-white/65\">
          <a href=\"#features\" className=\"hover:text-white transition-colors\">Features</a>
          <a href=\"#features\" className=\"hover:text-white transition-colors\">How it works</a>
          <Link to=\"/app\" className=\"hover:text-white transition-colors\">Dashboard</Link>
        </div>
        <Link
          to=\"/app\"
          data-testid=\"nav-cta\"
          className=\"rounded-full bg-white text-black text-sm font-medium px-4 py-2 hover:bg-white/85 transition-colors\"
        >
          Launch
        </Link>
      </div>
    </nav>
  );
}
