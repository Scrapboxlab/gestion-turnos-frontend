import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  ResponsiveContainer, XAxis, YAxis, Tooltip, Legend
} from 'recharts';
import StatCard from '../../components/ui/StatCard';
import { TrendingUp, Users, Calendar, Star } from 'lucide-react';
import { api } from '../../services/api';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl px-3 py-2 shadow-lg text-xs">
      <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1">{label}</p>
      {payload.map(p => <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>)}
    </div>
  );
};

export default function AnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/analytics').then(setData).catch(() => {});
  }, []);

  if (!data) {
    return (
      <div className="space-y-6 animate-pulse">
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

  const { revenueData, serviceStats, weeklyData, staffPerformance, retentionData, totals } = data;
  const totalRevenue = revenueData.reduce((s, r) => s + r.revenue, 0);
  const totalAppointments = revenueData.reduce((s, r) => s + r.appointments, 0);
  const avgRating = staffPerformance.length
    ? (staffPerformance.reduce((s, m) => s + m.rating, 0) / staffPerformance.length).toFixed(1)
    : '—';

  const revenueK = revenueData.map(d => ({ ...d, revenue: d.revenue / 1000 }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Ingresos anuales" value={`$${(totalRevenue / 1000000).toFixed(2)}M`} icon={TrendingUp} color="teal" trend="up" trendValue={23} delay={0} />
        <StatCard title="Total clientes" value={totals.clients.toLocaleString()} icon={Users} color="violet" trend="up" trendValue={18} delay={0.05} />
        <StatCard title="Turnos registrados" value={totalAppointments.toLocaleString()} icon={Calendar} color="blue" trend="up" trendValue={15} delay={0.1} />
        <StatCard title="Rating promedio" value={`${avgRating}/5`} icon={Star} color="amber" delay={0.15} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-0.5">Evolución de ingresos</h3>
          <p className="text-xs text-slate-400 mb-4">Últimos 12 meses — en pesos ARS</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueK} margin={{ left: -20, right: 0, top: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#14B8A6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} tickFormatter={v => `$${v}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#14B8A6" strokeWidth={2} fill="url(#grad1)" dot={false} activeDot={{ r: 4, fill: '#14B8A6' }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-0.5">Turnos por día</h3>
          <p className="text-xs text-slate-400 mb-4">Promedio semanal (últimas 8 semanas)</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData} margin={{ left: -30, right: 0, top: 0, bottom: 0 }}>
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: 'white', border: '1px solid #f1f5f9', borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]} fill="#14B8A6" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">Servicios más solicitados</h3>
          {serviceStats.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">Sin datos</p>
          ) : (
            <div className="flex items-center gap-4">
              <ResponsiveContainer width={140} height={140}>
                <PieChart>
                  <Pie data={serviceStats} dataKey="count" cx="50%" cy="50%" innerRadius={40} outerRadius={65} strokeWidth={0}>
                    {serviceStats.map((s, i) => <Cell key={i} fill={s.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {serviceStats.map(s => {
                  const max = serviceStats[0]?.count || 1;
                  return (
                    <div key={s.name} className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-700 dark:text-slate-300 font-medium truncate">{s.name}</span>
                          <span className="text-slate-400 ml-2">{s.count}</span>
                        </div>
                        <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full mt-1 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${Math.round(s.count / max * 100)}%`, background: s.color }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-0.5">Retención de clientes</h3>
          <p className="text-xs text-slate-400 mb-4">Nuevos vs recurrentes</p>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={retentionData} margin={{ left: -30, right: 0, top: 0, bottom: 0 }}>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: 'white', border: '1px solid #f1f5f9', borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="recurrentes" name="Recurrentes" radius={[4, 4, 0, 0]} stackId="a" fill="#14B8A6" />
              <Bar dataKey="nuevos" name="Nuevos" radius={[4, 4, 0, 0]} stackId="a" fill="#8B5CF6" />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Performance del equipo</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                {['Profesional', 'Turnos', 'Rating'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-slate-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {staffPerformance.map(s => (
                <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-xs font-bold">
                        {s.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100 text-xs">{s.name}</p>
                        <p className="text-[11px] text-slate-400">{s.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">{s.appointments}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1">
                      <span className="text-amber-400">★</span>
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{s.rating}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {staffPerformance.length === 0 && <p className="text-center text-xs text-slate-400 py-8">Sin datos de staff</p>}
        </div>
      </motion.div>
    </div>
  );
}
