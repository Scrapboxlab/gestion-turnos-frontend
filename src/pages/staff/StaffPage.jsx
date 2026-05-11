import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Star, Calendar, Pencil, Trash2, UserCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';

const DAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const ROLES = ['Estilista Senior', 'Estilista', 'Barbero', 'Esteticista', 'Colorista', 'Recepcionista', 'Asistente'];
const emptyForm = { name: '', role: 'Estilista', workHours: { start: '09:00', end: '18:00' }, daysOff: [0], services: [] };

export default function StaffPage() {
  const { staff, services, addStaff, updateStaff, deleteStaff } = useApp();
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const openCreate = () => { setForm(emptyForm); setEditing(null); setModal('form'); };
  const openEdit = (m) => {
    setForm({ name: m.name, role: m.role, workHours: m.workHours, daysOff: m.daysOff, services: m.services });
    setEditing(m); setModal('form');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) updateStaff(editing.id, { ...form, rating: editing.rating, appointments: editing.appointments });
    else addStaff({ ...form, rating: 0, appointments: 0 });
    setModal(null);
  };

  const toggleDay = (d) => setForm(f => ({ ...f, daysOff: f.daysOff.includes(d) ? f.daysOff.filter(x => x !== d) : [...f.daysOff, d] }));
  const toggleSvc = (id) => setForm(f => ({ ...f, services: f.services.includes(id) ? f.services.filter(x => x !== id) : [...f.services, id] }));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400">{staff.length} profesionales</p>
        <button onClick={openCreate} className="btn-primary"><Plus size={15} /> Agregar</button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {staff.map((m, i) => {
          const memberServices = services.filter(s => m.services.includes(s.id));
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="card p-5"
            >
              <div className="flex items-start gap-3 mb-4">
                <Avatar name={m.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">{m.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{m.role}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={11} className="text-amber-400 fill-amber-400" />
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{m.rating}</span>
                    <span className="text-xs text-slate-400">· {m.appointments} turnos</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 mb-1">Horario</p>
                  <p>{m.workHours.start} – {m.workHours.end}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 mb-1">Días disponibles</p>
                  <div className="flex gap-1">
                    {DAYS_ES.map((d, idx) => (
                      <span key={d} className={`w-6 h-6 flex items-center justify-center rounded-md text-[10px] font-medium ${m.daysOff.includes(idx) ? 'bg-slate-100 dark:bg-slate-800 text-slate-400' : 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400'}`}>{d[0]}</span>
                    ))}
                  </div>
                </div>
                {memberServices.length > 0 && (
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 mb-1">Servicios</p>
                    <div className="flex flex-wrap gap-1">
                      {memberServices.map(s => (
                        <span key={s.id} className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium text-white" style={{ background: s.color }}>
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button onClick={() => openEdit(m)} className="btn-ghost text-xs py-1.5 flex-1"><Pencil size={12} /> Editar</button>
                <button onClick={() => deleteStaff(m.id)} className="btn-ghost text-xs py-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"><Trash2 size={12} /></button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <Modal open={modal === 'form'} onClose={() => setModal(null)} title={editing ? 'Editar profesional' : 'Nuevo profesional'} size="md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nombre *</label>
            <input className="input-base" value={form.name} onChange={e => set('name', e.target.value)} required />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Rol</label>
            <select className="input-base" value={form.role} onChange={e => set('role', e.target.value)}>
              {ROLES.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Hora inicio</label>
              <input type="time" className="input-base" value={form.workHours.start} onChange={e => set('workHours', { ...form.workHours, start: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Hora fin</label>
              <input type="time" className="input-base" value={form.workHours.end} onChange={e => set('workHours', { ...form.workHours, end: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Días libres</label>
            <div className="flex gap-2">
              {DAYS_ES.map((d, idx) => (
                <button key={d} type="button" onClick={() => toggleDay(idx)} className={`w-9 h-9 rounded-xl text-xs font-medium transition-colors ${form.daysOff.includes(idx) ? 'bg-red-100 dark:bg-red-900/20 text-red-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>{d}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Servicios asignados</label>
            <div className="flex flex-wrap gap-2">
              {services.filter(s => s.active).map(s => (
                <button key={s.id} type="button" onClick={() => toggleSvc(s.id)} className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${form.services.includes(s.id) ? 'text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`} style={form.services.includes(s.id) ? { background: s.color } : {}}>
                  {s.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModal(null)} className="btn-secondary flex-1">Cancelar</button>
            <button type="submit" className="btn-primary flex-1">{editing ? 'Guardar' : 'Agregar'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
