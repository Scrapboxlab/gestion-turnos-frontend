import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import StatCard from '../../components/ui/StatCard';
import { api } from '../../services/api';

const METHODS = ['Efectivo', 'Transferencia', 'Tarjeta'];
const METHOD_COLORS = { Efectivo: '#14B8A6', Transferencia: '#8B5CF6', Tarjeta: '#F59E0B' };

export default function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    Promise.all([api.get('/payments'), api.get('/payments/summary')])
      .then(([p, s]) => { setPayments(p); setSummary(s); })
      .catch(() => {});
  }, []);

  if (!summary) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-28 bg-slate-200 dark:bg-slate-800 rounded-2xl" />)}
        </div>
      </div>
    );
  }

  const barData = (summary.monthly || []).slice(-6).map(d => ({ ...d, revenue: d.revenue / 1000 }));
  const paid = payments.filter(p => p.status === 'paid');
  const methodTotals = METHODS.map(m => ({
    method: m,
    total: paid.filter(p => p.method === m).reduce((a, p) => a + p.amount, 0),
  }));
  const totalPaid = paid.reduce((a, p) => a + p.amount, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Ingresos este mes" value={`$${(summary.monthRevenue || 0).toLocaleString('es-AR')}`} icon={DollarSign} color="teal" trend="up" trendValue={8} delay={0} />
        <StatCard title="Cobrado" value={`$${(summary.totalPaid || 0).toLocaleString('es-AR')}`} icon={CheckCircle2} color="green" delay={0.05} />
        <StatCard title="Pendiente" value={`$${(summary.totalPending || 0).toLocaleString('es-AR')}`} icon={Clock} color="amber" delay={0.1} />
        <StatCard title="Crecimiento mensual" value="+12%" icon={TrendingUp} color="violet" trend="up" trendValue={12} delay={0.15} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1">Ingresos últimos 6 meses</h3>
          <p className="text-xs text-slate-400 mb-4">En miles de pesos ARS</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} tickFormatter={v => `$${v}K`} />
              <Tooltip formatter={(v) => [`$${v}K`, 'Ingresos']} contentStyle={{ background: 'white', border: '1px solid #f1f5f9', borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                {barData.map((_, i) => <Cell key={i} fill={i === barData.length - 1 ? '#14B8A6' : '#e2e8f0'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">Por método de pago</h3>
          <div className="space-y-3">
            {methodTotals.map(({ method, total }) => {
              const pct = totalPaid > 0 ? Math.round(total / totalPaid * 100) : 0;
              return (
                <div key={method}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">{method}</span>
                    <span className="text-slate-900 dark:text-slate-100 font-semibold">{pct}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.4, duration: 0.6, ease: 'easeOut' }}
                      className="h-full rounded-full" style={{ background: METHOD_COLORS[method] }} />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Historial de pagos</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                {['Cliente', 'Servicio', 'Fecha', 'Método', 'Monto', 'Estado'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-slate-400 dark:text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {payments.map((p, i) => (
                <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 + i * 0.04 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-slate-100">{p.clientName}</td>
                  <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">{p.service}</td>
                  <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">{p.date}</td>
                  <td className="px-5 py-3.5">
                    {p.method ? (
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ background: (METHOD_COLORS[p.method] || '#94a3b8') + '20', color: METHOD_COLORS[p.method] || '#94a3b8' }}>
                        {p.method}
                      </span>
                    ) : <span className="text-slate-400">—</span>}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">${p.amount.toLocaleString('es-AR')}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${p.status === 'paid' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                      {p.status === 'paid' ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                      {p.status === 'paid' ? 'Pagado' : 'Pendiente'}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {payments.length === 0 && <p className="text-center text-xs text-slate-400 py-8">Sin pagos registrados</p>}
        </div>
      </motion.div>
    </div>
  );
}
