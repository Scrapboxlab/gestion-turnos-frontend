import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Clock, Shield, Upload, Save } from 'lucide-react';
import Toggle from '../../components/ui/Toggle';

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

const initialHours = DAYS.map((d, i) => ({ day: d, open: i < 6, start: '09:00', end: i === 5 ? '17:00' : '19:00' }));

export default function SettingsPage() {
  const [tab, setTab] = useState('business');
  const [hours, setHours] = useState(initialHours);
  const [business, setBusiness] = useState({ name: 'Beauty Studio', phone: '+54 9 11 0000-0000', email: 'hola@beautystudio.com', address: 'Av. Corrientes 1234, CABA', category: 'Peluquería / Barbería' });
  const [booking, setBooking] = useState({ advance: 30, minNotice: 2, maxAdvance: 30, autoConfirm: true, allowCancellation: true, cancellationHours: 24 });
  const [saved, setSaved] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const setH = (i, k, v) => setHours(prev => prev.map((h, idx) => idx === i ? { ...h, [k]: v } : h));
  const setB = (k, v) => setBusiness(b => ({ ...b, [k]: v }));

  const tabs = [
    { id: 'business', label: 'Negocio', icon: Building2 },
    { id: 'hours', label: 'Horarios', icon: Clock },
    { id: 'booking', label: 'Reservas', icon: Shield },
  ];

  return (
    <div className="space-y-5 max-w-2xl">
      {/* Tab nav */}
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

              {/* Logo upload */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">B</div>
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
                    <input className="input-base" value={business[key]} onChange={e => setB(key, e.target.value)} />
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
                <div key={h.day} className="flex items-center gap-4 px-5 py-3.5">
                  <Toggle checked={h.open} onChange={v => setH(i, 'open', v)} />
                  <span className={`w-20 text-sm font-medium ${h.open ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400 dark:text-slate-500'}`}>{h.day}</span>
                  {h.open ? (
                    <div className="flex items-center gap-2">
                      <input type="time" className="input-base w-28 text-xs" value={h.start} onChange={e => setH(i, 'start', e.target.value)} />
                      <span className="text-xs text-slate-400">a</span>
                      <input type="time" className="input-base w-28 text-xs" value={h.end} onChange={e => setH(i, 'end', e.target.value)} />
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
                  <input type="number" className="input-base" value={booking.minNotice} onChange={e => setBooking(b => ({ ...b, minNotice: +e.target.value }))} min={0} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Reserva máxima (días)</label>
                  <input type="number" className="input-base" value={booking.maxAdvance} onChange={e => setBooking(b => ({ ...b, maxAdvance: +e.target.value }))} min={1} />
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

      <button onClick={save} className="btn-primary">
        {saved ? <><span>✓</span> Guardado</> : <><Save size={15} /> Guardar cambios</>}
      </button>
    </div>
  );
}
