import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Clock, DollarSign, Tag, Pencil, Trash2, Scissors } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Toggle from '../../components/ui/Toggle';
import Modal from '../../components/ui/Modal';
import EmptyState from '../../components/ui/EmptyState';

const COLORS = ['#14B8A6', '#8B5CF6', '#F59E0B', '#22C55E', '#EC4899', '#EF4444', '#6366F1', '#0EA5E9', '#F97316'];
const CATEGORIES = ['Cortes', 'Color', 'Tratamientos', 'Uñas', 'Faciales', 'Estética', 'Masajes', 'Otro'];
const emptyForm = { name: '', duration: 30, price: 0, category: 'Cortes', color: '#14B8A6', active: true };

export default function ServicesPage() {
  const { services, addService, updateService, deleteService } = useApp();
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const openCreate = () => { setForm(emptyForm); setEditing(null); setModal('form'); };
  const openEdit = (svc) => { setForm({ name: svc.name, duration: svc.duration, price: svc.price, category: svc.category, color: svc.color, active: svc.active }); setEditing(svc); setModal('form'); };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) updateService(editing.id, form);
    else addService(form);
    setModal(null);
  };

  const grouped = CATEGORIES.reduce((acc, cat) => {
    const items = services.filter(s => s.category === cat);
    if (items.length) acc[cat] = items;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{services.filter(s => s.active).length} activos · {services.filter(s => !s.active).length} inactivos</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={15} /> Nuevo servicio</button>
      </div>

      {Object.entries(grouped).map(([cat, items]) => (
        <div key={cat}>
          <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">{cat}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {items.map((svc, i) => (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`card p-4 transition-opacity ${!svc.active ? 'opacity-50' : ''}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full shrink-0" style={{ background: svc.color }} />
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{svc.name}</p>
                  </div>
                  <Toggle checked={svc.active} onChange={v => updateService(svc.id, { active: v })} />
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                  <span className="flex items-center gap-1"><Clock size={11} />{svc.duration} min</span>
                  <span className="flex items-center gap-1"><DollarSign size={11} />${svc.price.toLocaleString('es-AR')}</span>
                  <span className="flex items-center gap-1"><Tag size={11} />{svc.category}</span>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button onClick={() => openEdit(svc)} className="btn-ghost py-1.5 px-3 text-xs flex-1"><Pencil size={12} /> Editar</button>
                  <button onClick={() => deleteService(svc.id)} className="btn-ghost py-1.5 px-3 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
                    <Trash2 size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}

      {services.length === 0 && (
        <EmptyState icon={Scissors} title="Sin servicios" description="Agregá los servicios que ofrece tu negocio" action={<button onClick={openCreate} className="btn-primary"><Plus size={14} /> Agregar servicio</button>} />
      )}

      <Modal open={modal === 'form'} onClose={() => setModal(null)} title={editing ? 'Editar servicio' : 'Nuevo servicio'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nombre *</label>
            <input className="input-base" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Corte de cabello" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Duración (min)</label>
              <input type="number" className="input-base" value={form.duration} onChange={e => set('duration', +e.target.value)} min={15} step={15} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Precio</label>
              <input type="number" className="input-base" value={form.price} onChange={e => set('price', +e.target.value)} min={0} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Categoría</label>
            <select className="input-base" value={form.category} onChange={e => set('category', e.target.value)}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Color</label>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map(c => (
                <button key={c} type="button" onClick={() => set('color', c)} className={`w-7 h-7 rounded-full border-2 transition-transform ${form.color === c ? 'scale-110 border-slate-900 dark:border-white' : 'border-transparent'}`} style={{ background: c }} />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Toggle checked={form.active} onChange={v => set('active', v)} />
            <span className="text-sm text-slate-700 dark:text-slate-300">Servicio activo</span>
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModal(null)} className="btn-secondary flex-1">Cancelar</button>
            <button type="submit" className="btn-primary flex-1">{editing ? 'Guardar cambios' : 'Crear servicio'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
