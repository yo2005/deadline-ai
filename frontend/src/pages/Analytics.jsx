import { useEffect, useState } from \"react\";
import { analyticsApi } from \"../services/api\";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from \"recharts\";
import { Flame, Clock, CheckCircle2, TrendingUp } from \"lucide-react\";
import { motion } from \"framer-motion\";

const COLORS = [\"#FF4500\", \"#FFFFFF\", \"#F59E0B\", \"#10B981\", \"#71717A\", \"#DC2626\"];

export default function Analytics() {
  const [data, setData] = useState(null);
  useEffect(() => { analyticsApi.get().then(setData); }, []);
  if (!data) return <div className=\"text-white/50 text-sm font-mono\">Loading analytics…</div>;

  const stats = [
    { label: \"Streak\", value: `${data.streak}d`, icon: Flame, tone: \"text-blaze\" },
    { label: \"Completion Rate\", value: `${data.completion_rate}%`, icon: CheckCircle2, tone: \"text-risk-low\" },
    { label: \"Hours Worked\", value: data.hours_worked, icon: Clock },
    { label: \"Avg Velocity\", value: `${Math.round(data.completed_tasks / 7 * 10) / 10}/day`, icon: TrendingUp },
  ];

  return (
    <div className=\"space-y-8\" data-testid=\"analytics-root\">
      <div>
        <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40\">Insights</p>
        <h1 className=\"font-display text-3xl md:text-4xl font-medium tracking-tight mt-1\">Productivity analytics</h1>
      </div>

      <motion.div initial=\"hidden\" animate=\"show\" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }} className=\"grid grid-cols-2 lg:grid-cols-4 gap-4\">
        {stats.map((s) => (
          <motion.div key={s.label} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className=\"rounded-2xl border border-white/5 bg-white/[0.02] p-5\" data-testid={`analytics-stat-${s.label.toLowerCase().replace(/ /g,'-')}`}>
            <div className=\"flex items-center justify-between\">
              <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40\">{s.label}</p>
              <s.icon className={`w-4 h-4 ${s.tone || 'text-white/30'}`} />
            </div>
            <p className={`font-mono text-4xl mt-3 ${s.tone || ''}`}>{s.value}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className=\"grid grid-cols-1 lg:grid-cols-3 gap-4\">
        <div className=\"lg:col-span-2 rounded-2xl border border-white/5 bg-white/[0.02] p-6\">
          <p className=\"font-display text-lg\">Weekly throughput</p>
          <p className=\"text-xs text-white/40 font-mono uppercase tracking-[0.2em]\">last 7 days</p>
          <div className=\"h-64 mt-4\">
            <ResponsiveContainer width=\"100%\" height=\"100%\">
              <BarChart data={data.weekly}>
                <CartesianGrid strokeDasharray=\"3 3\" stroke=\"rgba(255,255,255,0.06)\" />
                <XAxis dataKey=\"day\" stroke=\"rgba(255,255,255,0.4)\" tick={{ fontFamily: 'JetBrains Mono', fontSize: 11 }} />
                <YAxis stroke=\"rgba(255,255,255,0.4)\" tick={{ fontFamily: 'JetBrains Mono', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontFamily: 'JetBrains Mono', fontSize: 12 }} />
                <Bar dataKey=\"created\" fill=\"rgba(255,255,255,0.3)\" radius={[6, 6, 0, 0]} />
                <Bar dataKey=\"completed\" fill=\"#FF4500\" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className=\"rounded-2xl border border-white/5 bg-white/[0.02] p-6\">
          <p className=\"font-display text-lg\">Category mix</p>
          <p className=\"text-xs text-white/40 font-mono uppercase tracking-[0.2em]\">distribution</p>
          <div className=\"h-64 mt-4\">
            <ResponsiveContainer width=\"100%\" height=\"100%\">
              <PieChart>
                <Pie data={data.category_distribution} dataKey=\"value\" nameKey=\"name\" innerRadius={48} outerRadius={84} paddingAngle={2}>
                  {data.category_distribution.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} stroke=\"none\" />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, fontFamily: 'JetBrains Mono', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className=\"flex flex-wrap gap-2 mt-2\">
            {data.category_distribution.map((c, i) => (
              <span key={c.name} className=\"text-xs font-mono text-white/60 inline-flex items-center gap-1.5\">
                <span className=\"w-2 h-2 rounded-full\" style={{ background: COLORS[i % COLORS.length] }} />{c.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className=\"rounded-2xl border border-white/5 bg-white/[0.02] p-6\">
        <p className=\"font-display text-lg\">Habit graph</p>
        <p className=\"text-xs text-white/40 font-mono uppercase tracking-[0.2em]\">last 90 days</p>
        <HabitGraph contributions={data.contributions} />
      </div>
    </div>
  );
}

function HabitGraph({ contributions }) {
  // group into weeks of 7
  const weeks = [];
  for (let i = 0; i < contributions.length; i += 7) weeks.push(contributions.slice(i, i + 7));
  const colorFor = (n) => n === 0 ? 'rgba(255,255,255,0.06)' : n === 1 ? 'rgba(255,69,0,0.35)' : n === 2 ? 'rgba(255,69,0,0.6)' : 'rgba(255,69,0,0.9)';
  return (
    <div className=\"mt-4 overflow-x-auto\">
      <div className=\"flex gap-1.5\" data-testid=\"habit-graph\">
        {weeks.map((w, wi) => (
          <div key={wi} className=\"flex flex-col gap-1.5\">
            {w.map((d) => (
              <div key={d.date} title={`${d.date}: ${d.count} completed`} className=\"w-3.5 h-3.5 rounded-sm\" style={{ background: colorFor(d.count) }} />
            ))}
          </div>
        ))}
      </div>
      <div className=\"flex items-center gap-2 mt-4 text-xs font-mono text-white/40\">
        Less
        {[0,1,2,3].map((n) => <span key={n} className=\"w-3.5 h-3.5 rounded-sm\" style={{ background: colorFor(n) }} />)}
        More
      </div>
    </div>
  );
}
