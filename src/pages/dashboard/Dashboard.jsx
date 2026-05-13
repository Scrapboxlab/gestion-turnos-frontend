import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, DollarSign, TrendingUp, XCircle, AlertCircle, Clock, CheckCircle2, Activity } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import StatCard from '../../components/ui/StatCard';
import StatusBadge from '../../components/ui/StatusBadge';
import { api } from '../../services/api';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl px-3 py-2 shadow-lg text-xs">
      <p className="font-semibold text-slate-900 dark:text-slate-100">{label}</p>
      <p className="text-teal-600 dark:text-teal-400">${(payload[0].value / 1000).toFixed(0)}K</p>
    </div>
  );
};

const NOTIF_ICONS = {
  booking: CheckCircle2,
  cancellation: XCircle,
  payment: DollarSign,
  reminder: Clock,
};
const NOTIF_COLORS = {
  booking: { bg: 'bg-teal-100 dark:bg-teal-900/30', icon: 'text-teal-600' },
  cancellation: { bg: 'bg-red-100 dark:bg-red-900/30', icon: 'text-red-500' },
  payment: { bg: 'bg-green-100 dark:bg-green-900/30', icon: 'text-green-600' },
  reminder: { bg: 'bg-amber-100 dark:bg-amber-900/30', icon: 'text-amber-600' },
};

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/dashboard').then(setData).catch(() => {});
  }, []);

  if (!data) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-xl w-48" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-28 bg-slate-200 dark:bg-slate-800 rounded-2xl" />)}
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-2xl lg:col-span-2" />
          <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        </div>
      </div>
    );
  }

  const { today, month, todayAppointments, revenueData, recentNotifications } = data;
  const todayRevFmt = `$${(today.revenue / 1000).toFixed(0)}K`;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">¡Buen día! 👋</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          {new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} — Hoy tenés {today.total} turnos
        </p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Turnos hoy" value={today.total} subtitle={`${today.confirmed} confirmados`} icon={Calendar} color="teal" trend="up" trendValue={12} delay={0} />
        <StatCard title="Pendientes" value={today.pending} subtitle="Esperando confirmación" icon={AlertCircle} color="amber" delay={0.05} />
        <StatCard title="Cancelados" value={today.cancelled} subtitle="Hoy" icon={XCircle} color="rose" delay={0.1} />
        <StatCard title="Ingresos hoy" value={todayRevFmt} subtitle="Confirmados + completados" icon={DollarSign} color="green" trend="up" trendValue={8} delay={0.15} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }} className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Ingresos anuales</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                ${(revenueData.reduce((s, r) => s + r.revenue, 0) / 1000).toFixed(0)}K acumulado
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2.5 py-1 rounded-full">
              <TrendingUp size={11} />+{month.appointments} turnos este mes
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

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.4 }} className="card p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Resumen del mes</h3>
          {[
            { label: 'Nuevos clientes', value: month.newClients, icon: Calendar, color: 'text-violet-500', bg: 'bg-violet-100 dark:bg-violet-900/30' },
            { label: 'Turnos totales', value: month.appointments, icon: Calendar, color: 'text-teal-500', bg: 'bg-teal-100 dark:bg-teal-900/30' },
            { label: 'Completados', value: today.completed, icon: Activity, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
            { label: 'Ingresos hoy', value: todayRevFmt, icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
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
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.4 }} className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Turnos de hoy</h3>
            <span className="text-xs text-slate-400 dark:text-slate-500">{todayAppointments.length} total</span>
          </div>
          <div className="space-y-2.5">
            {todayAppointments.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">Sin turnos hoy</p>
            ) : (
              todayAppointments.map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.05 }}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="w-1 h-10 rounded-full shrink-0" style={{ background: a.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{a.clientName}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{a.serviceName} · {a.staffName}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400 mb-1">
                      <Clock size={11} />{a.time}
                    </div>
                    <StatusBadge status={a.status} />
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.4 }} className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Actividad reciente</h3>
            <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
          </div>
          <div className="space-y-1">
            {recentNotifications.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">Sin actividad reciente</p>
            ) : (
              recentNotifications.map((n, i) => {
                const cfg = NOTIF_COLORS[n.type] || NOTIF_COLORS.reminder;
                const Icon = NOTIF_ICONS[n.type] || Clock;
                return (
                  <motion.div key={n.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.05 }}
                    className={`flex items-start gap-3 p-3 rounded-xl transition-colors ${!n.read ? 'bg-teal-50/60 dark:bg-teal-900/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${cfg.bg}`}>
                      <Icon size={13} className={cfg.icon} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{n.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{n.message}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 shrink-0">
                      {new Date(n.time).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </motion.div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
