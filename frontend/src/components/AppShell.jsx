import { NavLink, Outlet, Link } from \"react-router-dom\";
import { LayoutDashboard, ListChecks, BarChart3, Timer, Sparkles, Github } from \"lucide-react\";
import { motion } from \"framer-motion\";

const items = [
  { to: \"/app\", label: \"Dashboard\", icon: LayoutDashboard, end: true, testid: \"nav-dashboard\" },
  { to: \"/app/tasks\", label: \"Tasks\", icon: ListChecks, testid: \"nav-tasks\" },
  { to: \"/app/analytics\", label: \"Analytics\", icon: BarChart3, testid: \"nav-analytics\" },
  { to: \"/app/focus\", label: \"Focus\", icon: Timer, testid: \"nav-focus\" },
];

export default function AppShell() {
  return (
    <div className=\"min-h-screen bg-background text-foreground flex\">
      {/* Sidebar */}
      <aside className=\"hidden md:flex w-64 shrink-0 flex-col border-r border-white/5 bg-[#070707]\">
        <Link to=\"/\" className=\"px-6 py-6 flex items-center gap-2 group\" data-testid=\"sidebar-logo\">
          <div className=\"w-8 h-8 rounded-lg bg-blaze grid place-items-center glow-accent\">
            <Sparkles className=\"w-4 h-4 text-white\" />
          </div>
          <span className=\"font-display text-xl font-medium tracking-tight\">DeadlineAI</span>
        </Link>
        <nav className=\"px-3 flex flex-col gap-1 mt-2\">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.end}
              data-testid={it.testid}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive ? \"bg-white/5 text-white\" : \"text-white/60 hover:text-white hover:bg-white/5\"
                }`
              }
            >
              <it.icon className=\"w-4 h-4\" />
              {it.label}
            </NavLink>
          ))}
        </nav>
        <div className=\"mt-auto p-4\">
          <div className=\"glass rounded-2xl p-4\">
            <p className=\"text-xs uppercase tracking-[0.2em] text-white/50 font-mono\">Pro tip</p>
            <p className=\"text-sm mt-2 text-white/80\">Run a 25-min focus block to break momentum on any task.</p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className=\"flex-1 min-w-0\">
        <Topbar />
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className=\"px-6 md:px-10 py-6 md:py-8\"
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}

function Topbar() {
  return (
    <header className=\"sticky top-0 z-30 backdrop-blur-xl bg-black/40 border-b border-white/5\">
      <div className=\"flex items-center justify-between px-6 md:px-10 h-16\">
        <div className=\"flex items-center gap-3\">
          <p className=\"text-sm text-white/50 font-mono uppercase tracking-[0.2em]\">DeadlineAI · v1</p>
        </div>
        <div className=\"flex items-center gap-3\">
          <a
            href=\"https://github.com\"
            target=\"_blank\" rel=\"noreferrer\"
            className=\"text-white/50 hover:text-white transition-colors\"
            data-testid=\"topbar-github\"
          >
            <Github className=\"w-4 h-4\" />
          </a>
          <div className=\"h-9 w-9 rounded-full bg-gradient-to-br from-blaze to-white/20 grid place-items-center text-xs font-mono font-semibold\" data-testid=\"topbar-avatar\">DM</div>
        </div>
      </div>
    </header>
  );
}
