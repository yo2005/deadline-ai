import { useEffect, useState } from \"react\";
import { motion } from \"framer-motion\";
import { useNavigate } from \"react-router-dom\";
import { dashboardApi, tasksApi, planApi, seedApi } from \"../services/api\";
import { formatCountdown, riskColor } from \"../lib/utils\";
import { Sparkles, Plus, ShieldAlert, CheckCircle2, Activity, AlarmClock, ArrowUpRight, Wand2 } from \"lucide-react\";
import RescuePlanModal from \"../components/RescuePlanModal\";
import RiskMeter from \"../components/RiskMeter\";
import { toast } from \"sonner\";

const stat = \"rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/15 transition-colors p-5\";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [planTask, setPlanTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  async function load() {
    setLoading(true);
    try {
      const d = await dashboardApi.get();
      setData(d);
    } catch (e) {
      toast.error(\"Couldn't load dashboard\");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function reseed() {
    await seedApi.seed();
    toast.success(\"Demo data reseeded\");
    load();
  }

  async function toggleDone(t) {
    await tasksApi.update(t.id, { completed: !t.completed });
    load();
  }

  if (loading || !data) {
    return <div className=\"text-white/50 text-sm font-mono\">Loading dashboard…</div>;
  }

  const stats = [
    { label: \"Active Tasks\", value: data.total_tasks - data.completed_tasks, icon: Activity },
    { label: \"At Risk\", value: data.at_risk_tasks, icon: ShieldAlert, tone: \"text-risk-high\" },
    { label: \"Due Today\", value: data.due_today_tasks, icon: AlarmClock, tone: \"text-risk-medium\" },
    { label: \"Completed\", value: data.completed_tasks, icon: CheckCircle2, tone: \"text-risk-low\" },
  ];

  return (
    <div className=\"space-y-8\" data-testid=\"dashboard-root\">
      {/* Greeting */}
      <div className=\"flex flex-wrap items-end justify-between gap-4\">
        <div>
          <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40\">{new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <h1 className=\"font-display text-3xl md:text-5xl tracking-tight mt-1 font-medium\">Good {greeting()}, <span className=\"text-blaze\">Demo</span>.</h1>
          <p className=\"text-white/55 mt-2 max-w-xl\">You have <span className=\"text-white\">{data.at_risk_tasks} task{data.at_risk_tasks === 1 ? '' : 's'} at risk</span>. Generate a rescue plan to ship on time.</p>
        </div>
        <div className=\"flex gap-2\">
          <button onClick={reseed} data-testid=\"btn-reseed\" className=\"rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2 text-sm flex items-center gap-2\">
            <Wand2 className=\"w-4 h-4\" /> Reset demo
          </button>
          <button onClick={() => navigate('/app/tasks')} data-testid=\"btn-new-task\" className=\"rounded-full bg-blaze hover:bg-blaze-hover text-white px-4 py-2 text-sm flex items-center gap-2 glow-accent\">
            <Plus className=\"w-4 h-4\" /> New task
          </button>
        </div>
      </div>

      {/* Stats grid */}
      <motion.div
        initial=\"hidden\" animate=\"show\"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        className=\"grid grid-cols-2 lg:grid-cols-4 gap-4\"
      >
        {stats.map((s) => (
          <motion.div key={s.label} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className={stat} data-testid={`stat-${s.label.toLowerCase().replace(/ /g,'-')}`}>
            <div className=\"flex items-center justify-between\">
              <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40\">{s.label}</p>
              <s.icon className={`w-4 h-4 ${s.tone || 'text-white/30'}`} />
            </div>
            <p className={`font-mono text-4xl mt-3 ${s.tone || ''}`}>{s.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Bento: Risk + Next deadline + Productivity */}
      <div className=\"grid grid-cols-1 lg:grid-cols-3 gap-4\">
        <div className=\"lg:col-span-1 rounded-2xl border border-white/5 bg-white/[0.02] p-6\">
          <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40\">Risk Meter</p>
          <RiskMeter score={data.avg_risk_score} />
          <p className=\"text-sm text-white/55 mt-3\">Average across active tasks. <span className=\"text-blaze\">Lower is better.</span></p>
        </div>

        <div className=\"lg:col-span-1 rounded-2xl border border-white/5 bg-white/[0.02] p-6 flex flex-col\">
          <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40\">Next Deadline</p>
          {data.next_deadline ? (
            <>
              <p className=\"font-display text-2xl mt-3 leading-tight\">{data.next_deadline.title}</p>
              <p className=\"text-white/50 text-sm mt-1\">{data.next_deadline.category}</p>
              <div className=\"mt-auto pt-4\">
                <p className=\"font-mono text-5xl text-blaze\">{formatCountdown(data.next_deadline.deadline)}</p>
                <p className=\"text-xs uppercase tracking-[0.2em] font-mono text-white/40 mt-1\">remaining</p>
              </div>
              <button onClick={() => setPlanTask(data.next_deadline)} data-testid=\"btn-rescue-next\" className=\"mt-4 rounded-full bg-blaze hover:bg-blaze-hover text-white px-4 py-2 text-sm flex items-center justify-center gap-2 glow-accent\">
                <Sparkles className=\"w-4 h-4\" /> Generate Rescue Plan
              </button>
            </>
          ) : <p className=\"text-white/50 mt-2\">No upcoming deadlines.</p>}
        </div>

        <div className=\"lg:col-span-1 rounded-2xl border border-white/5 bg-white/[0.02] p-6\">
          <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40\">Productivity Score</p>
          <div className=\"relative mt-4\">
            <p className=\"font-mono text-6xl\">{data.productivity_score}<span className=\"text-2xl text-white/30\">%</span></p>
            <div className=\"mt-4 h-2 rounded-full bg-white/5 overflow-hidden\">
              <motion.div initial={{ width: 0 }} animate={{ width: `${data.productivity_score}%` }} transition={{ duration: 1 }} className=\"h-full bg-gradient-to-r from-risk-low to-blaze\" />
            </div>
            <p className=\"text-sm text-white/55 mt-3\">Based on completed tasks / total this period.</p>
          </div>
        </div>
      </div>

      {/* Today's tasks */}
      <div className=\"rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden\">
        <div className=\"flex items-center justify-between px-6 py-4 border-b border-white/5\">
          <p className=\"font-display text-lg\">Today's tasks</p>
          <button onClick={() => navigate('/app/tasks')} className=\"text-xs text-white/50 hover:text-white flex items-center gap-1\" data-testid=\"link-view-all\">
            View all <ArrowUpRight className=\"w-3 h-3\" />
          </button>
        </div>
        <ul className=\"divide-y divide-white/5\">
          {(data.today_tasks || []).map((t) => (
            <li key={t.id} className=\"px-6 py-4 flex flex-wrap items-center gap-4 hover:bg-white/[0.02] transition-colors\">
              <button
                onClick={() => toggleDone(t)}
                data-testid={`toggle-${t.id}`}
                className={`w-5 h-5 rounded-md border ${t.completed ? 'bg-risk-low border-risk-low' : 'border-white/20'} grid place-items-center transition-colors`}
              >
                {t.completed && <CheckCircle2 className=\"w-3 h-3 text-black\" />}
              </button>
              <div className=\"flex-1 min-w-0\">
                <p className={`text-sm ${t.completed ? 'line-through text-white/40' : ''}`}>{t.title}</p>
                <p className=\"text-xs text-white/40 mt-0.5\">{t.category} · est {t.estimated_hours}h</p>
              </div>
              <span className={`text-xs font-mono uppercase tracking-[0.2em] px-2 py-1 rounded-md border ${riskColor[t.risk_level]}`}>
                {t.risk_level} · {t.risk_score}
              </span>
              <span className=\"font-mono text-sm text-white/60 min-w-[60px] text-right\">{formatCountdown(t.deadline)}</span>
              <button onClick={() => setPlanTask(t)} data-testid={`btn-rescue-${t.id}`} className=\"text-xs text-blaze hover:underline\">Rescue</button>
            </li>
          ))}
          {(!data.today_tasks || data.today_tasks.length === 0) && (
            <li className=\"px-6 py-8 text-center text-white/40 text-sm\">All clear — no active tasks.</li>
          )}
        </ul>
      </div>

      <RescuePlanModal task={planTask} onClose={() => setPlanTask(null)} />
    </div>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return 'night';
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  if (h < 21) return 'evening';
  return 'night';
}
