import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Building2, Clock, Shield, Upload, Save } from 'lucide-react';
import Toggle from '../../components/ui/Toggle';
import { api } from '../../services/api';
import toast from 'react-hot-toast';

const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export default function SettingsPage() {
  const [tab, setTab] = useState('business');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [business, setBusiness] = useState({ name: '', phone: '', email: '', address: '', category: '' });
  const [hours, setHours] = useState([]);
  const [booking, setBooking] = useState({ minNoticeHours: 2, maxAdvanceDays: 30, autoConfirm: true, allowCancellation: true, cancellationHours: 24 });

  useEffect(() => {
    api.get('/settings').then(d => {
      if (d.business) setBusiness(d.business);
      if (d.hours?.length) setHours(d.hours);
      if (d.bookingRules) setBooking(d.bookingRules);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      if (tab === 'business') {
        await api.put('/settings/business', business);
      } else if (tab === 'hours') {
        await api.put('/settings/hours', {
          hours: hours.map(h => ({
            dayOfWeek: h.dayOfWeek,
            isOpen: h.isOpen,
            openTime: h.openTime,
            closeTime: h.closeTime,
          })),
        });
      } else if (tab === 'booking') {
        await api.put('/settings/booking', booking);
      }
      toast.success('Cambios guardados');
    } catch (err) {
      toast.error(err.message || 'Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  const setH = (i, k, v) => setHours(prev => prev.map((h, idx) => idx === i ? { ...h, [k]: v } : h));
  const setB = (k, v) => setBusiness(b => ({ ...b, [k]: v }));

  const tabs = [
    { id: 'business', label: 'Negocio',   icon: Building2 },
    { id: 'hours',    label: 'Horarios',  icon: Clock },
    { id: 'booking',  label: 'Reservas',  icon: Shield },
  ];

  if (loading) return <div className="animate-pulse space-y-4"><div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl w-64" /><div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-2xl" /></div>;

  return (
    <div className="space-y-5 max-w-2xl">
      <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1 w-fit">
        {tabs.map(t => {
          const Icon = t.icon;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${tab === t.id ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}>
              <Icon size={14} />{t.label}
            </button>
          );
        })}
      </div>

      <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        {tab === 'business' && (
          <div className="card p-6 space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">Información del negocio</h3>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {business.name?.[0] || 'B'}
                </div>
                <div>
                  <button className="btn-secondary text-xs py-2"><Upload size={13} /> Subir logo</button>
                  <p className="text-[11px] text-slate-400 mt-1">PNG, JPG hasta 2MB</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Nombre del negocio', key: 'name' },
                  { label: 'Email de contacto', key: 'email' },
                  { label: 'Teléfono', key: 'phone' },
                  { label: 'Dirección', key: 'address' },
                ].map(({ label, key }) => (
                  <div key={key}>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
                    <input className="input-base" value={business[key] || ''} onChange={e => setB(key, e.target.value)} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'hours' && (
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Horarios de atención</h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {hours.map((h, i) => (
                <div key={h.dayOfWeek} className="flex items-center gap-4 px-5 py-3.5">
                  <Toggle checked={h.isOpen} onChange={v => setH(i, 'isOpen', v)} />
                  <span className={`w-20 text-sm font-medium ${h.isOpen ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400 dark:text-slate-500'}`}>
                    {DAYS[h.dayOfWeek] || h.day}
                  </span>
                  {h.isOpen ? (
                    <div className="flex items-center gap-2">
                      <input type="time" className="input-base w-28 text-xs" value={h.openTime || '09:00'} onChange={e => setH(i, 'openTime', e.target.value)} />
                      <span className="text-xs text-slate-400">a</span>
                      <input type="time" className="input-base w-28 text-xs" value={h.closeTime || '19:00'} onChange={e => setH(i, 'closeTime', e.target.value)} />
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400 dark:text-slate-500">Cerrado</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'booking' && (
          <div className="card p-6 space-y-5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Reglas de reserva</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Anticipación mínima (horas)</label>
                  <input type="number" className="input-base" value={booking.minNoticeHours} onChange={e => setBooking(b => ({ ...b, minNoticeHours: +e.target.value }))} min={0} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Reserva máxima (días)</label>
                  <input type="number" className="input-base" value={booking.maxAdvanceDays} onChange={e => setBooking(b => ({ ...b, maxAdvanceDays: +e.target.value }))} min={1} />
                </div>
              </div>
              {[
                { key: 'autoConfirm', label: 'Confirmación automática', desc: 'Los turnos se confirman sin aprobación manual' },
                { key: 'allowCancellation', label: 'Permitir cancelaciones', desc: 'Los clientes pueden cancelar desde el link de confirmación' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-start gap-4 py-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{label}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{desc}</p>
                  </div>
                  <Toggle checked={booking[key]} onChange={v => setBooking(b => ({ ...b, [key]: v }))} />
                </div>
              ))}
              {booking.allowCancellation && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Horas mínimas para cancelar</label>
                  <input type="number" className="input-base w-32" value={booking.cancellationHours} onChange={e => setBooking(b => ({ ...b, cancellationHours: +e.target.value }))} min={0} />
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>

      <button onClick={save} disabled={saving} className="btn-primary">
        {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Save size={15} /> Guardar cambios</>}
      </button>
    </div>
  );
}
