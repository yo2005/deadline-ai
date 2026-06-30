import { useEffect, useState } from \"react\";
import { AnimatePresence, motion } from \"framer-motion\";
import { Sparkles, X, Loader2, Clock, CheckCircle2, Coffee } from \"lucide-react\";
import { planApi } from \"../services/api\";
import { riskColor } from \"../lib/utils\";

export default function RescuePlanModal({ task, onClose }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!task) { setResult(null); return; }
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const data = await planApi.generate(task.id);
        if (!cancelled) setResult(data);
      } catch {} finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [task]);

  return (
    <AnimatePresence>
      {task && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className=\"fixed inset-0 z-50 bg-black/60 backdrop-blur-md grid place-items-center p-4\"
          onClick={onClose}
          data-testid=\"rescue-plan-modal\"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 250, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className=\"glass rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto grain relative\"
          >
            <div className=\"sticky top-0 z-10 backdrop-blur-xl bg-black/60 px-6 py-4 border-b border-white/10 flex items-center justify-between\">
              <div className=\"flex items-center gap-3\">
                <div className=\"w-9 h-9 rounded-xl bg-blaze grid place-items-center glow-accent\"><Sparkles className=\"w-4 h-4 text-white\" /></div>
                <div>
                  <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40\">AI Rescue Plan</p>
                  <p className=\"font-display text-lg leading-tight\">{task.title}</p>
                </div>
              </div>
              <button onClick={onClose} className=\"text-white/50 hover:text-white\" data-testid=\"modal-close\"><X className=\"w-5 h-5\" /></button>
            </div>

            <div className=\"p-6 space-y-5\">
              {loading && (
                <div className=\"flex items-center gap-3 text-white/60 text-sm py-12 justify-center\">
                  <Loader2 className=\"w-5 h-5 animate-spin text-blaze\" />
                  Claude is engineering your rescue plan…
                </div>
              )}
              {!loading && result && (
                <>
                  <div className=\"flex items-center gap-2\">
                    <span className={`text-xs font-mono uppercase tracking-[0.2em] px-2 py-1 rounded-md border ${riskColor[result.risk_level]}`}>
                      {result.risk_level} · {result.risk_score}
                    </span>
                    <span className=\"text-xs text-white/40 font-mono\">est completion {result.plan.estimated_completion_hours}h</span>
                  </div>

                  <p className=\"text-white/85 leading-relaxed\">{result.plan.summary}</p>

                  <div>
                    <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40 mb-3\">Execution sprint</p>
                    <ol className=\"space-y-3\">
                      {result.plan.steps.map((s, i) => (
                        <li key={i} className=\"rounded-2xl border border-white/5 bg-white/[0.02] p-4 flex gap-4\">
                          <div className=\"w-7 h-7 rounded-full bg-blaze/15 border border-blaze/30 grid place-items-center font-mono text-xs text-blaze shrink-0\">{i + 1}</div>
                          <div className=\"flex-1 min-w-0\">
                            <div className=\"flex items-center justify-between gap-2\">
                              <p className=\"text-sm font-medium\">{s.title}</p>
                              <p className=\"text-xs font-mono text-white/40 flex items-center gap-1\"><Clock className=\"w-3 h-3\" />{s.duration_minutes}m</p>
                            </div>
                            <p className=\"text-sm text-white/55 mt-1\">{s.description}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {result.plan.breaks?.length > 0 && (
                    <div>
                      <p className=\"text-xs font-mono uppercase tracking-[0.2em] text-white/40 mb-3\">Recommended breaks</p>
                      <div className=\"grid grid-cols-1 md:grid-cols-2 gap-3\">
                        {result.plan.breaks.map((b, i) => (
                          <div key={i} className=\"rounded-xl border border-white/5 bg-white/[0.02] p-3 flex items-center gap-3\">
                            <Coffee className=\"w-4 h-4 text-blaze\" />
                            <div>
                              <p className=\"text-sm\">{b.activity}</p>
                              <p className=\"text-xs font-mono text-white/40\">@ minute {b.minute}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className=\"rounded-xl bg-blaze/10 border border-blaze/30 px-4 py-3 flex items-start gap-3\">
                    <CheckCircle2 className=\"w-4 h-4 text-blaze shrink-0 mt-0.5\" />
                    <p className=\"text-sm text-white/85\">Stick to the order above. Phone in another room. You've got this.</p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
