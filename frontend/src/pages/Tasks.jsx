import { useEffect, useState } from \"react\";
import { motion, AnimatePresence } from \"framer-motion\";
import { Plus, Trash2, Sparkles, X, Calendar, Tag, Flag, Clock } from \"lucide-react\";
import { tasksApi } from \"../services/api\";
import { formatCountdown, riskColor } from \"../lib/utils\";
import RescuePlanModal from \"../components/RescuePlanModal\";
import { toast } from \"sonner\";

const empty = { title: \"\", description: \"\", priority: \"medium\", estimated_hours: 1, deadline: \"\", category: \"Work\" };

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [planTask, setPlanTask] = useState(null);
  const [filter, setFilter] = useState(\"all\");

  async function load() {
    const t = await tasksApi.list();
    setTasks(t);
  }
  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault();
    if (!form.title || !form.deadline) {
      toast.error(\"Title and deadline are required\");
      return;
    }
    const payload = { ...form, estimated_hours: parseFloat(form.estimated_hours), deadline: new Date(form.deadline).toISOString() };
    await tasksApi.create(payload);
    toast.success(\"Task created\");
    setOpen(false);
    setForm(empty);
    load();
  }

  async function remove(id) {
    await tasksApi.remove(id);
    toast.success(\"Deleted\");
    load();
  }

  async function toggle(t) {
    await tasksApi.update(t.id, { completed: !t.completed });
    load();
  }

  const filtered = tasks.filter((t) => {
    if (filter === \"all\") return true;
    if (filter === \"active\") return !t.completed;
    if (filter === \"done\") return t.completed;
    return t.risk_level === filter;
  });

  return (
    <div className=\"space-y-6\" data-testid=\"tasks-root\">
      <div className=\"flex flex-wrap items-end justify-between gap-4\">
        <div>
          <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40\">Workspace</p>
          <h1 className=\"font-display text-3xl md:text-4xl tracking-tight font-medium mt-1\">All tasks</h1>
        </div>
        <button onClick={() => setOpen(true)} data-testid=\"btn-open-new-task\" className=\"rounded-full bg-blaze hover:bg-blaze-hover text-white px-4 py-2 text-sm flex items-center gap-2 glow-accent\">
          <Plus className=\"w-4 h-4\" /> New task
        </button>
      </div>

      <div className=\"flex flex-wrap gap-2\">
        {[\"all\", \"active\", \"done\", \"critical\", \"high\", \"medium\", \"low\"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            data-testid={`filter-${f}`}
            className={`px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.15em] border transition-colors ${filter === f ? 'bg-white text-black border-white' : 'border-white/10 bg-white/5 text-white/60 hover:text-white'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className=\"rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden\">
        <ul className=\"divide-y divide-white/5\">
          {filtered.map((t) => (
            <li key={t.id} className=\"px-5 py-4 flex flex-wrap items-center gap-4 hover:bg-white/[0.02] transition-colors\" data-testid={`task-row-${t.id}`}>
              <button
                onClick={() => toggle(t)}
                data-testid={`task-toggle-${t.id}`}
                className={`w-5 h-5 rounded-md border ${t.completed ? 'bg-risk-low border-risk-low' : 'border-white/20'} grid place-items-center transition-colors`}
              />
              <div className=\"flex-1 min-w-0\">
                <p className={`text-sm ${t.completed ? 'line-through text-white/40' : ''}`}>{t.title}</p>
                {t.description && <p className=\"text-xs text-white/40 mt-0.5 line-clamp-1\">{t.description}</p>}
              </div>
              <span className=\"text-xs px-2 py-1 rounded-md border border-white/10 bg-white/5 font-mono\">{t.category}</span>
              <span className={`text-xs font-mono uppercase tracking-[0.2em] px-2 py-1 rounded-md border ${riskColor[t.risk_level]}`}>
                {t.risk_level} · {t.risk_score}
              </span>
              <span className=\"font-mono text-sm text-white/60 min-w-[60px] text-right\">{formatCountdown(t.deadline)}</span>
              <button onClick={() => setPlanTask(t)} data-testid={`task-rescue-${t.id}`} className=\"text-xs px-3 py-1.5 rounded-full bg-blaze/15 border border-blaze/30 text-blaze hover:bg-blaze/25 transition-colors flex items-center gap-1\">
                <Sparkles className=\"w-3 h-3\" /> Rescue
              </button>
              <button onClick={() => remove(t.id)} data-testid={`task-delete-${t.id}`} className=\"text-white/40 hover:text-risk-critical transition-colors\"><Trash2 className=\"w-4 h-4\" /></button>
            </li>
          ))}
          {filtered.length === 0 && <li className=\"px-6 py-12 text-center text-white/40 text-sm\">No tasks here.</li>}
        </ul>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className=\"fixed inset-0 z-50 bg-black/60 backdrop-blur-md grid place-items-center p-4\"
            onClick={() => setOpen(false)}
            data-testid=\"new-task-modal\"
          >
            <motion.form
              onSubmit={submit}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }}
              className=\"glass rounded-3xl w-full max-w-lg p-6 space-y-4\"
            >
              <div className=\"flex items-center justify-between\">
                <p className=\"font-display text-xl\">New task</p>
                <button type=\"button\" onClick={() => setOpen(false)} data-testid=\"new-task-close\" className=\"text-white/50 hover:text-white\"><X className=\"w-5 h-5\" /></button>
              </div>
              <Field label=\"Title\">
                <input data-testid=\"input-title\" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className=\"w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-blaze\" />
              </Field>
              <Field label=\"Description\">
                <textarea data-testid=\"input-description\" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className=\"w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-blaze resize-none\" />
              </Field>
              <div className=\"grid grid-cols-2 gap-3\">
                <Field label=\"Deadline\" icon={Calendar}>
                  <input data-testid=\"input-deadline\" type=\"datetime-local\" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className=\"w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-blaze [color-scheme:dark]\" />
                </Field>
                <Field label=\"Est. hours\" icon={Clock}>
                  <input data-testid=\"input-hours\" type=\"number\" step=\"0.25\" min=\"0.25\" value={form.estimated_hours} onChange={(e) => setForm({ ...form, estimated_hours: e.target.value })} className=\"w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-blaze\" />
                </Field>
              </div>
              <div className=\"grid grid-cols-2 gap-3\">
                <Field label=\"Priority\" icon={Flag}>
                  <select data-testid=\"input-priority\" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className=\"w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-blaze\">
                    <option value=\"low\">Low</option><option value=\"medium\">Medium</option><option value=\"high\">High</option>
                  </select>
                </Field>
                <Field label=\"Category\" icon={Tag}>
                  <input data-testid=\"input-category\" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className=\"w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-blaze\" />
                </Field>
              </div>
              <div className=\"flex justify-end gap-2 pt-2\">
                <button type=\"button\" onClick={() => setOpen(false)} className=\"px-4 py-2 rounded-full border border-white/10 hover:bg-white/5 text-sm\">Cancel</button>
                <button type=\"submit\" data-testid=\"btn-submit-task\" className=\"px-5 py-2 rounded-full bg-blaze hover:bg-blaze-hover text-white text-sm glow-accent\">Create</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      <RescuePlanModal task={planTask} onClose={() => setPlanTask(null)} />
    </div>
  );
}

function Field({ label, icon: Icon, children }) {
  return (
    <label className=\"block\">
      <span className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40 flex items-center gap-1.5\">
        {Icon && <Icon className=\"w-3 h-3\" />} {label}
      </span>
      <div className=\"mt-1.5\">{children}</div>
    </label>
  );
}
