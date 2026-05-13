import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Grid3X3, List, CalendarDays, Clock, Trash2, Edit2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/ui/StatusBadge';
import Modal from '../../components/ui/Modal';
import Avatar from '../../components/ui/Avatar';

const DAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const HOURS = Array.from({ length: 12 }, (_, i) => `${(i + 8).toString().padStart(2, '0')}:00`);

function getDaysInMonth(year, month) {
  const days = [];
  const first = new Date(year, month, 1).getDay();
  const total = new Date(year, month + 1, 0).getDate();
  for (let i = 0; i < first; i++) days.push(null);
  for (let d = 1; d <= total; d++) days.push(d);
  return days;
}

const statusOptions = ['confirmed', 'pending', 'cancelled', 'completed', 'noshow'];
const statusLabels = { confirmed: 'Confirmado', pending: 'Pendiente', cancelled: 'Cancelado', completed: 'Completado', noshow: 'No asistió' };

export default function CalendarPage() {
  const { appointments, services, staff, clients, addAppointment, updateAppointment, deleteAppointment } = useApp();
  const [view, setView] = useState('month');
  const [current, setCurrent] = useState({ year: 2026, month: 4 }); // May 2026
  const [selectedDate, setSelectedDate] = useState('2026-05-11');
  const [modal, setModal] = useState(null); // null | 'create' | 'detail'
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ clientName: '', phone: '', email: '', serviceId: '', staffId: '', date: '', time: '09:00', duration: 60, notes: '', status: 'pending' });

  const days = getDaysInMonth(current.year, current.month);
  const today = `${current.year}-${String(current.month + 1).padStart(2, '0')}`;

  const prev = () => setCurrent(c => c.month === 0 ? { year: c.year - 1, month: 11 } : { ...c, month: c.month - 1 });
  const next = () => setCurrent(c => c.month === 11 ? { year: c.year + 1, month: 0 } : { ...c, month: c.month + 1 });

  const dateStr = (d) => `${current.year}-${String(current.month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const apptsByDate = (d) => appointments.filter(a => a.date === dateStr(d));
  const apptsBySelectedDate = appointments.filter(a => a.date === selectedDate).sort((a, b) => a.time.localeCompare(b.time));

  const openCreate = (date = '') => {
    setForm({ clientName: '', phone: '', email: '', serviceId: '', staffId: '', date, time: '09:00', duration: 60, notes: '', status: 'pending' });
    setModal('create');
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const svc = services.find(s => s.id === +form.serviceId);
    const stf = staff.find(s => s.id === +form.staffId);
    try {
      await addAppointment({
        ...form,
        serviceId: +form.serviceId,
        staffId: +form.staffId,
        serviceName: svc?.name || '',
        staffName: stf?.name || '',
        price: svc?.price || 0,
        color: svc?.color || '#14B8A6',
      });
      setModal(null);
    } catch { /* error handled in AppContext */ }
  };

  const handleDelete = async (id) => {
    try { await deleteAppointment(id); setModal(null); } catch { /* handled */ }
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-1">
          <button onClick={prev} className="btn-ghost p-1.5 rounded-lg"><ChevronLeft size={15} /></button>
          <span className="px-3 text-sm font-semibold text-slate-900 dark:text-slate-100 min-w-[130px] text-center">
            {MONTHS[current.month]} {current.year}
          </span>
          <button onClick={next} className="btn-ghost p-1.5 rounded-lg"><ChevronRight size={15} /></button>
        </div>

        <div className="flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-1 ml-auto">
          {[{ id: 'month', icon: Grid3X3 }, { id: 'week', icon: CalendarDays }, { id: 'day', icon: List }].map(({ id, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`p-2 rounded-lg transition-colors ${view === id ? 'bg-teal-500 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              <Icon size={15} />
            </button>
          ))}
        </div>

        <button onClick={() => openCreate(selectedDate)} className="btn-primary">
          <Plus size={15} /> Nuevo turno
        </button>
      </div>

      <div className="grid lg:grid-cols-[1fr_300px] gap-4">
        {/* Calendar grid */}
        <div className="card overflow-hidden">
          <div className="grid grid-cols-7 border-b border-slate-100 dark:border-slate-800">
            {DAYS.map(d => (
              <div key={d} className="py-2.5 text-center text-xs font-semibold text-slate-400 dark:text-slate-500">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {days.map((d, i) => {
              const appts = d ? apptsByDate(d) : [];
              const ds = d ? dateStr(d) : '';
              const isToday = ds === '2026-05-11';
              const isSelected = ds === selectedDate;
              return (
                <div
                  key={i}
                  onClick={() => d && setSelectedDate(ds)}
                  className={`min-h-[80px] md:min-h-[100px] p-1.5 border-b border-r border-slate-100 dark:border-slate-800 transition-colors cursor-pointer
                    ${d ? 'hover:bg-slate-50 dark:hover:bg-slate-800/40' : 'bg-slate-50/50 dark:bg-slate-900/20'}
                    ${isSelected ? 'bg-teal-50/60 dark:bg-teal-900/10' : ''}`}
                >
                  {d && (
                    <>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium mb-1 ${
                        isToday ? 'bg-teal-500 text-white' : 'text-slate-600 dark:text-slate-400'
                      }`}>
                        {d}
                      </div>
                      <div className="space-y-0.5">
                        {appts.slice(0, 2).map(a => (
                          <div
                            key={a.id}
                            onClick={e => { e.stopPropagation(); setSelected(a); setModal('detail'); }}
                            className="text-[10px] px-1.5 py-0.5 rounded-md text-white font-medium truncate cursor-pointer hover:opacity-90"
                            style={{ background: a.color }}
                          >
                            {a.time} {a.clientName.split(' ')[0]}
                          </div>
                        ))}
                        {appts.length > 2 && (
                          <div className="text-[10px] text-slate-400 dark:text-slate-500 px-1">+{appts.length - 2} más</div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Day detail panel */}
        <div className="card overflow-hidden">
          <div className="px-4 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {selectedDate ? new Date(selectedDate + 'T12:00').toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }) : 'Seleccioná un día'}
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{apptsBySelectedDate.length} turnos</p>
            </div>
            <button onClick={() => openCreate(selectedDate)} className="btn-ghost p-1.5 rounded-lg">
              <Plus size={15} />
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[500px] overflow-y-auto">
            {apptsBySelectedDate.length === 0 ? (
              <div className="py-12 text-center">
                <Clock size={24} className="mx-auto text-slate-300 dark:text-slate-700 mb-2" />
                <p className="text-xs text-slate-400 dark:text-slate-500">Sin turnos este día</p>
                <button onClick={() => openCreate(selectedDate)} className="btn-primary mt-3 text-xs py-2">
                  <Plus size={13} /> Agregar
                </button>
              </div>
            ) : (
              apptsBySelectedDate.map(a => (
                <div
                  key={a.id}
                  className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
                  onClick={() => { setSelected(a); setModal('detail'); }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-12 rounded-full shrink-0 mt-0.5" style={{ background: a.color }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{a.clientName}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 truncate">{a.serviceName}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1">
                          <Clock size={10} />{a.time}
                        </span>
                        <StatusBadge status={a.status} />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Create modal */}
      <Modal open={modal === 'create'} onClose={() => setModal(null)} title="Nuevo turno" size="md">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nombre del cliente *</label>
              <input className="input-base" placeholder="Valentina Torres" value={form.clientName} onChange={e => setForm({...form, clientName: e.target.value})} required />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Teléfono</label>
              <input className="input-base" placeholder="+54 9 11..." value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
              <input type="email" className="input-base" placeholder="email@..." value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Servicio *</label>
              <select className="input-base" value={form.serviceId} onChange={e => setForm({...form, serviceId: e.target.value})} required>
                <option value="">Seleccionar</option>
                {services.filter(s => s.active).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Profesional *</label>
              <select className="input-base" value={form.staffId} onChange={e => setForm({...form, staffId: e.target.value})} required>
                <option value="">Seleccionar</option>
                {staff.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Fecha *</label>
              <input type="date" className="input-base" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Hora *</label>
              <input type="time" className="input-base" value={form.time} onChange={e => setForm({...form, time: e.target.value})} required />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Duración (min)</label>
              <input type="number" className="input-base" value={form.duration} onChange={e => setForm({...form, duration: +e.target.value})} min={15} step={15} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Estado</label>
              <select className="input-base" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                {statusOptions.map(s => <option key={s} value={s}>{statusLabels[s]}</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Notas</label>
              <textarea className="input-base resize-none h-20" placeholder="Observaciones..." value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModal(null)} className="btn-secondary flex-1">Cancelar</button>
            <button type="submit" className="btn-primary flex-1">Crear turno</button>
          </div>
        </form>
      </Modal>

      {/* Detail modal */}
      <Modal open={modal === 'detail'} onClose={() => setModal(null)} title="Detalle del turno" size="md">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: selected.color + '18' }}>
              <div className="w-3 h-3 rounded-full" style={{ background: selected.color }} />
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{selected.clientName}</p>
                <p className="text-sm text-slate-500">{selected.serviceName} · {selected.staffName}</p>
              </div>
              <StatusBadge status={selected.status} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Fecha', value: selected.date },
                { label: 'Hora', value: selected.time },
                { label: 'Duración', value: `${selected.duration} min` },
                { label: 'Precio', value: `$${selected.price?.toLocaleString('es-AR')}` },
                { label: 'Teléfono', value: selected.phone || 'No registrado' },
                { label: 'Email', value: selected.email || 'No registrado' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
                  <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">{label}</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{value}</p>
                </div>
              ))}
            </div>
            {selected.notes && (
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800/30 rounded-xl p-3">
                <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mb-1">Notas</p>
                <p className="text-sm text-slate-700 dark:text-slate-300">{selected.notes}</p>
              </div>
            )}
            <div className="flex gap-2 pt-2">
              <button onClick={() => handleDelete(selected.id)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-100 transition-colors">
                <Trash2 size={14} /> Eliminar
              </button>
              <div className="flex-1" />
              <select
                value={selected.status}
                onChange={async e => {
                  const newStatus = e.target.value;
                  try { await updateAppointment(selected.id, { status: newStatus }); setSelected({ ...selected, status: newStatus }); } catch { /* handled */ }
                }}
                className="input-base w-auto"
              >
                {statusOptions.map(s => <option key={s} value={s}>{statusLabels[s]}</option>)}
              </select>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
