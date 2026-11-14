import { motion } from 'framer-motion';

export function HeroVisual() {
  return (
    <div className="relative w-full h-full min-h-[480px] flex items-center justify-center">
      {/* Glow backdrop */}
      <div className="absolute inset-0 bg-gradient-radial from-[#087BFF]/20 via-transparent to-transparent rounded-3xl" />

      {/* Main dashboard card */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-full max-w-sm bg-[#0D1B3E]/80 border border-white/10 backdrop-blur-xl rounded-2xl p-5 shadow-2xl shadow-blue-500/20"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
          <div className="text-[10px] text-[#A8B2C5] font-mono">EJO Dashboard v2.0</div>
          <div className="w-2 h-2 rounded-full bg-[#12C8E8] animate-pulse" />
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: 'Revenue', value: '+24%', color: 'text-[#12C8E8]' },
            { label: 'Users', value: '1.2k', color: 'text-[#087BFF]' },
            { label: 'Orders', value: '89', color: 'text-emerald-400' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/5 rounded-xl p-2.5 text-center">
              <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-[10px] text-[#A8B2C5]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Bar chart */}
        <div className="mb-4">
          <div className="text-[11px] text-[#A8B2C5] mb-2">Monthly Growth</div>
          <div className="flex items-end gap-1.5 h-16">
            {[40, 65, 50, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.05, duration: 0.6, ease: 'easeOut' }}
                className="flex-1 rounded-t-sm"
                style={{
                  background: `linear-gradient(to top, #087BFF, #12C8E8)`,
                  opacity: 0.6 + i * 0.03,
                }}
              />
            ))}
          </div>
        </div>

        {/* Activity list */}
        <div className="space-y-2">
          {[
            { action: 'New booking received', time: '2m ago', dot: '#12C8E8' },
            { action: 'Invoice #042 sent', time: '15m ago', dot: '#087BFF' },
            { action: 'Report generated', time: '1h ago', dot: '#10B981' },
          ].map((item) => (
            <div key={item.action} className="flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: item.dot }}
              />
              <div className="text-[11px] text-white/80 flex-1">{item.action}</div>
              <div className="text-[10px] text-[#A8B2C5]">{item.time}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Floating mini card — top right */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-6 right-0 md:right-4 bg-[#087BFF]/20 border border-[#087BFF]/30 backdrop-blur-xl rounded-xl px-3 py-2 shadow-lg"
      >
        <div className="text-[10px] text-[#A8B2C5]">Conversion Rate</div>
        <div className="text-base font-bold text-white">+37.4%</div>
        <div className="text-[10px] text-[#12C8E8]">↑ vs last month</div>
      </motion.div>

      {/* Floating mini card — bottom left */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-8 left-0 md:-left-4 bg-[#10172E]/90 border border-white/10 backdrop-blur-xl rounded-xl px-3 py-2 shadow-lg"
      >
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#12C8E8] animate-pulse" />
          <div className="text-[10px] text-white font-semibold">Live Tracking</div>
        </div>
        <div className="text-[10px] text-[#A8B2C5] mt-0.5">3 active projects</div>
      </motion.div>

      {/* Decorative orbit ring */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="w-80 h-80 rounded-full border border-[#087BFF]/10"
          style={{
            borderStyle: 'dashed',
          }}
        />
      </div>
    </div>
  );
}
