import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Clock, User, Zap, CheckCircle2 } from 'lucide-react';
import { api } from '../../services/api';
import toast from 'react-hot-toast';

const BUSINESS_ID = import.meta.env.VITE_BUSINESS_ID || 1;
const STEPS = ['Servicio', 'Profesional', 'Fecha y hora', 'Tus datos', 'Confirmar'];

function StepIndicator({ step }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {STEPS.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${i < step ? 'bg-teal-500 text-white' : i === step ? 'bg-teal-500 text-white ring-4 ring-teal-500/20' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
            {i < step ? <Check size={13} /> : i + 1}
          </div>
          {i < STEPS.length - 1 && <div className={`w-6 md:w-12 h-0.5 rounded-full transition-all duration-300 ${i < step ? 'bg-teal-500' : 'bg-slate-200 dark:bg-slate-700'}`} />}
        </div>
      ))}
    </div>
  );
}

function getDays(year, month) {
  const first = new Date(year, month, 1).getDay();
  const total = new Date(year, month + 1, 0).getDate();
  const days = [];
  for (let i = 0; i < first; i++) days.push(null);
  for (let d = 1; d <= total; d++) days.push(d);
  return days;
}

const MONTHS = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

export default function BookingPage() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [booking, setBooking] = useState({ service: null, staff: null, date: '', time: '', name: '', phone: '', email: '', notes: '' });
  const set = (k, v) => setBooking(b => ({ ...b, [k]: v }));

  const [services, setServices] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [loadingAvail, setLoadingAvail] = useState(false);

  const [displayMonth, setDisplayMonth] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });

  useEffect(() => {
    api.get(`/booking/${BUSINESS_ID}/services`).then(setServices).catch(() => {});
  }, []);

  useEffect(() => {
    if (step === 1 && booking.service) {
      api.get(`/booking/${BUSINESS_ID}/staff?serviceId=${booking.service.id}`)
        .then(setStaffList).catch(() => {});
    }
  }, [step, booking.service]);

  useEffect(() => {
    if (booking.date && booking.staff?.id) {
      setLoadingAvail(true);
      const serviceId = booking.service?.id ? `&serviceId=${booking.service.id}` : '';
      api.get(`/booking/${BUSINESS_ID}/availability?staffId=${booking.staff.id}&date=${booking.date}${serviceId}`)
        .then(d => setAvailability(d.available || []))
        .catch(() => setAvailability([]))
        .finally(() => setLoadingAvail(false));
    }
  }, [booking.date, booking.staff]);

  const confirm = async () => {
    setSubmitting(true);
    try {
      await api.post(`/booking/${BUSINESS_ID}`, {
        serviceId: booking.service.id,
        staffId: booking.staff?.id || 0,
        date: booking.date,
        time: booking.time,
        name: booking.name,
        phone: booking.phone,
        email: booking.email,
        notes: booking.notes,
      });
      setDone(true);
    } catch (err) {
      toast.error(err.message || 'Error al confirmar el turno');
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-sm">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-20 h-20 rounded-full bg-teal-500 flex items-center justify-center mx-auto mb-6 shadow-[0_4px_24px_rgb(20_184_166_/_0.5)]">
            <CheckCircle2 size={40} className="text-white" />
          </motion.div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">¡Turno confirmado!</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">Te enviamos un email de confirmación con todos los detalles.</p>
          <div className="card p-5 text-left space-y-3 mb-6">
            {[
              { label: 'Servicio', value: booking.service?.name },
              { label: 'Profesional', value: booking.staff?.name },
              { label: 'Fecha', value: booking.date },
              { label: 'Hora', value: booking.time },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between">
                <span className="text-xs text-slate-400">{label}</span>
                <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{value}</span>
              </div>
            ))}
          </div>
          <button onClick={() => { setDone(false); setStep(0); setBooking({ service: null, staff: null, date: '', time: '', name: '', phone: '', email: '', notes: '' }); }} className="btn-secondary w-full">
            Nueva reserva
          </button>
        </motion.div>
      </div>
    );
  }

  const days = getDays(displayMonth.year, displayMonth.month);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-4 py-4">
        <div className="max-w-xl mx-auto flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-teal-500 flex items-center justify-center shadow-[0_2px_8px_rgb(20_184_166_/_0.4)]">
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Beauty Studio</p>
            <p className="text-xs text-slate-400">Reservá tu turno online</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center px-4 py-8">
        <div className="w-full max-w-xl">
          <StepIndicator step={step} />
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>

              {/* Step 0: Service */}
              {step === 0 && (
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">¿Qué servicio querés?</h2>
                  <p className="text-sm text-slate-500 mb-4">Seleccioná el servicio que necesitás</p>
                  {services.length === 0 ? (
                    <div className="text-center py-8 text-slate-400 text-sm">Cargando servicios...</div>
                  ) : (
                    <div className="grid gap-3">
                      {services.map(svc => (
                        <button key={svc.id} onClick={() => { set('service', svc); setStep(1); }}
                          className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${booking.service?.id === svc.id ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/10' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-500/50'}`}>
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: svc.color + '20' }}>
                            <div className="w-3 h-3 rounded-full" style={{ background: svc.color }} />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-slate-900 dark:text-slate-100">{svc.name}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                              <Clock size={11} />{svc.duration} min
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-teal-600 dark:text-teal-400">${svc.price.toLocaleString('es-AR')}</p>
                          </div>
                          {booking.service?.id === svc.id && <Check size={16} className="text-teal-500 shrink-0" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Step 1: Staff */}
              {step === 1 && (
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">¿Con quién querés atenderte?</h2>
                  <p className="text-sm text-slate-500 mb-4">Elegí tu profesional preferido</p>
                  <div className="grid gap-3">
                    {staffList.map(m => (
                      <button key={m.id} onClick={() => { set('staff', m); setStep(2); }}
                        className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${booking.staff?.id === m.id ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/10' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-500/50'}`}>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center text-white font-bold">
                          {m.name[0]}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{m.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{m.role} · ★ {m.rating}</p>
                        </div>
                        {booking.staff?.id === m.id && <Check size={16} className="text-teal-500 shrink-0" />}
                      </button>
                    ))}
                    <button onClick={() => { set('staff', { id: 0, name: 'Cualquier profesional' }); setStep(2); }}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${booking.staff?.id === 0 ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/10' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-500/50'}`}>
                      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                        <User size={18} />
                      </div>
                      <p className="font-semibold text-slate-900 dark:text-slate-100">Cualquier profesional</p>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Date & time */}
              {step === 2 && (
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">¿Cuándo te viene bien?</h2>
                  <p className="text-sm text-slate-500 mb-4">Elegí fecha y horario</p>
                  <div className="card p-4 mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <button onClick={() => setDisplayMonth(m => m.month === 0 ? { year: m.year - 1, month: 11 } : { ...m, month: m.month - 1 })} className="btn-ghost p-1.5 rounded-lg"><ChevronLeft size={15} /></button>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{MONTHS[displayMonth.month]} {displayMonth.year}</p>
                      <button onClick={() => setDisplayMonth(m => m.month === 11 ? { year: m.year + 1, month: 0 } : { ...m, month: m.month + 1 })} className="btn-ghost p-1.5 rounded-lg"><ChevronRight size={15} /></button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 mb-1">
                      {['D','L','M','M','J','V','S'].map((d, i) => <div key={i} className="text-center text-[10px] font-semibold text-slate-400 py-1">{d}</div>)}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {days.map((d, i) => {
                        const ds = d ? `${displayMonth.year}-${String(displayMonth.month + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}` : '';
                        const isSelected = ds === booking.date;
                        const isPast = d && new Date(ds) < new Date(new Date().toDateString());
                        return (
                          <button key={i} disabled={!d || isPast} onClick={() => d && !isPast && set('date', ds)}
                            className={`h-8 rounded-xl text-xs font-medium transition-colors ${!d ? '' : isPast ? 'text-slate-300 dark:text-slate-700 cursor-not-allowed' : isSelected ? 'bg-teal-500 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>
                            {d}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {booking.date && (
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-2">Horarios disponibles</p>
                      {loadingAvail ? (
                        <div className="grid grid-cols-4 gap-2">
                          {[...Array(8)].map((_, i) => <div key={i} className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl animate-pulse" />)}
                        </div>
                      ) : (
                        <div className="grid grid-cols-4 gap-2">
                          {availability.map(slot => (
                            <button key={slot.time} disabled={!slot.available} onClick={() => set('time', slot.time)}
                              className={`py-2 rounded-xl text-sm font-medium border transition-all ${!slot.available ? 'bg-slate-50 dark:bg-slate-800/30 text-slate-300 dark:text-slate-600 border-transparent line-through cursor-not-allowed' : booking.time === slot.time ? 'bg-teal-500 text-white border-transparent shadow-[0_2px_8px_rgb(20_184_166_/_0.3)]' : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500'}`}>
                              {slot.time}
                            </button>
                          ))}
                          {availability.length === 0 && <p className="col-span-4 text-center text-xs text-slate-400 py-4">Sin horarios disponibles este día</p>}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Personal info */}
              {step === 3 && (
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">Tus datos</h2>
                  <p className="text-sm text-slate-500 mb-4">Para confirmar tu reserva</p>
                  <div className="space-y-4">
                    {[
                      { label: 'Nombre completo *', key: 'name', placeholder: 'Tu nombre' },
                      { label: 'Teléfono *', key: 'phone', placeholder: '+54 9 11...' },
                      { label: 'Email *', key: 'email', placeholder: 'tu@email.com', type: 'email' },
                    ].map(({ label, key, placeholder, type = 'text' }) => (
                      <div key={key}>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
                        <input type={type} className="input-base" value={booking[key]} onChange={e => set(key, e.target.value)} placeholder={placeholder} />
                      </div>
                    ))}
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Notas (opcional)</label>
                      <textarea className="input-base resize-none h-20" value={booking.notes} onChange={e => set('notes', e.target.value)} placeholder="Algo que debamos saber..." />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Confirm */}
              {step === 4 && (
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">Confirmá tu turno</h2>
                  <p className="text-sm text-slate-500 mb-4">Revisá los detalles antes de reservar</p>
                  <div className="card p-5 space-y-4">
                    {[
                      { label: 'Servicio', value: booking.service?.name, extra: `$${booking.service?.price?.toLocaleString('es-AR')} · ${booking.service?.duration} min` },
                      { label: 'Profesional', value: booking.staff?.name },
                      { label: 'Fecha', value: booking.date },
                      { label: 'Hora', value: booking.time },
                      { label: 'Tu nombre', value: booking.name },
                      { label: 'Teléfono', value: booking.phone },
                      { label: 'Email', value: booking.email },
                    ].map(({ label, value, extra }) => value ? (
                      <div key={label} className="flex justify-between items-start">
                        <span className="text-xs text-slate-400">{label}</span>
                        <div className="text-right">
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{value}</p>
                          {extra && <p className="text-xs text-slate-400">{extra}</p>}
                        </div>
                      </div>
                    ) : null)}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-3 mt-6">
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)} className="btn-secondary flex-none">
                <ChevronLeft size={15} /> Volver
              </button>
            )}
            {step < 4 ? (
              <button onClick={() => setStep(s => s + 1)}
                disabled={
                  (step === 0 && !booking.service) ||
                  (step === 1 && !booking.staff) ||
                  (step === 2 && (!booking.date || !booking.time)) ||
                  (step === 3 && (!booking.name || !booking.phone || !booking.email))
                }
                className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed">
                Continuar <ChevronRight size={15} />
              </button>
            ) : (
              <button onClick={confirm} disabled={submitting} className="btn-primary flex-1">
                {submitting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Check size={15} /> Confirmar reserva</>}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
