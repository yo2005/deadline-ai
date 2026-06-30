import { motion } from \"framer-motion\";

export default function RiskMeter({ score = 0 }) {
  const clamped = Math.max(0, Math.min(100, score));
  const angle = -90 + (clamped / 100) * 180; // -90 to +90
  const color = clamped >= 85 ? '#DC2626' : clamped >= 65 ? '#FF4500' : clamped >= 35 ? '#F59E0B' : '#10B981';
  const label = clamped >= 85 ? 'Critical' : clamped >= 65 ? 'High' : clamped >= 35 ? 'Medium' : 'Low';
  return (
    <div className=\"mt-3\" data-testid=\"risk-meter\">
      <svg viewBox=\"0 0 200 120\" className=\"w-full max-w-[260px] mx-auto block\">
        <defs>
          <linearGradient id=\"risk-grad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">
            <stop offset=\"0%\" stopColor=\"#10B981\" />
            <stop offset=\"40%\" stopColor=\"#F59E0B\" />
            <stop offset=\"75%\" stopColor=\"#FF4500\" />
            <stop offset=\"100%\" stopColor=\"#DC2626\" />
          </linearGradient>
        </defs>
        <path d=\"M 20 100 A 80 80 0 0 1 180 100\" stroke=\"rgba(255,255,255,0.08)\" strokeWidth=\"14\" fill=\"none\" strokeLinecap=\"round\" />
        <path d=\"M 20 100 A 80 80 0 0 1 180 100\" stroke=\"url(#risk-grad)\" strokeWidth=\"14\" fill=\"none\" strokeLinecap=\"round\" strokeDasharray=\"251.3\" strokeDashoffset={251.3 - (clamped / 100) * 251.3} style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
        <motion.g
          initial={{ rotate: -90 }}
          animate={{ rotate: angle }}
          transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          style={{ transformOrigin: '100px 100px' }}
        >
          <line x1=\"100\" y1=\"100\" x2=\"100\" y2=\"30\" stroke=\"white\" strokeWidth=\"3\" strokeLinecap=\"round\" />
          <circle cx=\"100\" cy=\"100\" r=\"6\" fill=\"white\" />
        </motion.g>
      </svg>
      <div className=\"text-center -mt-2\">
        <p className=\"font-mono text-3xl\" style={{ color }}>{clamped}</p>
        <p className=\"text-xs font-mono uppercase tracking-[0.2em]\" style={{ color }}>{label}</p>
      </div>
    </div>
  );
}
