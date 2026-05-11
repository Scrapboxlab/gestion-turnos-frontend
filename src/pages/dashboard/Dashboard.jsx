import { motion } from 'framer-motion';
import { Calendar, Users, DollarSign, TrendingUp, Clock, CheckCircle2, XCircle, AlertCircle, Activity } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import StatCard from '../../components/ui/StatCard';
import StatusBadge from '../../components/ui/StatusBadge';
import Avatar from '../../components/ui/Avatar';
import { appointments, revenueData, notifications } from '../../data/mock';

const today = '2026-05-11';
const todayAppts = appointments.filter(a => a.date === today);
const confirmed = todayAppts.filter(a => a.status === 'confirmed').length;
const pending = todayAppts.filter(a => a.status === 'pending').length;
const cancelled = todayAppts.filter(a => a.status === 'cancelled').length;

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl px-3 py-2 shadow-lg text-xs">
      <p className="font-semibold text-slate-900 dark:text-slate-100">{label}</p>
      <p className="text-teal-600 dark:text-teal-400">${(payload[0].value / 1000).toFixed(0)}K</p>
    </div>
  );
};

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Greeting */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">¡Buen día! 👋</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Lunes 11 de mayo, 2026 — Hoy tenés {todayAppts.length} turnos</p>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Turnos hoy" value={todayAppts.length} subtitle={`${confirmed} confirmados`} icon={Calendar} color="teal" trend="up" trendValue={12} delay={0} />
        <StatCard title="Pendientes" value={pending} subtitle="Esperando confirmación" icon={AlertCircle} color="amber" delay={0.05} />
        <StatCard title="Cancelados" value={cancelled} subtitle="Hoy" icon={XCircle} color="rose" delay={0.1} />
        <StatCard title="Ingresos hoy" value="$37.800" subtitle="Vs ayer +8%" icon={DollarSign} color="green" trend="up" trendValue={8} delay={0.15} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="card p-5 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Ingresos anuales</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">$2.481.000 acumulado</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2.5 py-1 rounded-full">
              <TrendingUp size={11} />
              +23% vs año anterior
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={revenueData} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#14B8A6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} tickFormatter={v => `$${v / 1000}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#14B8A6" strokeWidth={2} fill="url(#revenueGrad)" dot={false} activeDot={{ r: 4, fill: '#14B8A6' }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="card p-5 space-y-4"
        >
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Resumen del mes</h3>
          {[
            { label: 'Nuevos clientes', value: 24, icon: Users, color: 'text-violet-500', bg: 'bg-violet-100 dark:bg-violet-900/30' },
            { label: 'Turnos totales', value: 91, icon: Calendar, color: 'text-teal-500', bg: 'bg-teal-100 dark:bg-teal-900/30' },
            { label: 'Tasa de ocupación', value: '78%', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
            { label: 'Crecimiento', value: '+23%', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
          ].map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${bg}`}>
                <Icon size={15} className={color} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{value}</p>
              </div>
            </div>
          ))}

          {/* Occupancy bar */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
              <span>Ocupación</span>
              <span className="font-medium text-slate-900 dark:text-slate-100">78%</span>
            </div>
            <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '78%' }}
                transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-teal-500 rounded-full"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Today's appointments */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Turnos de hoy</h3>
            <span className="text-xs text-slate-400 dark:text-slate-500">{todayAppts.length} total</span>
          </div>
          <div className="space-y-2.5">
            {todayAppts.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="w-1 h-10 rounded-full shrink-0" style={{ background: a.color }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{a.clientName}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">{a.serviceName} · {a.staffName}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400 mb-1">
                    <Clock size={11} />
                    {a.time}
                  </div>
                  <StatusBadge status={a.status} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
          className="card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Actividad reciente</h3>
            <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
          </div>
          <div className="space-y-1">
            {notifications.map((n, i) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className={`flex items-start gap-3 p-3 rounded-xl transition-colors ${!n.read ? 'bg-teal-50/60 dark:bg-teal-900/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                  n.type === 'booking' ? 'bg-teal-100 dark:bg-teal-900/30' :
                  n.type === 'cancellation' ? 'bg-red-100 dark:bg-red-900/30' :
                  n.type === 'payment' ? 'bg-green-100 dark:bg-green-900/30' :
                  'bg-amber-100 dark:bg-amber-900/30'
                }`}>
                  {n.type === 'booking' ? <CheckCircle2 size={13} className="text-teal-600" /> :
                   n.type === 'cancellation' ? <XCircle size={13} className="text-red-500" /> :
                   n.type === 'payment' ? <DollarSign size={13} className="text-green-600" /> :
                   <Clock size={13} className="text-amber-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{n.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{n.message}</p>
                </div>
                <span className="text-[10px] text-slate-400 shrink-0">{n.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
