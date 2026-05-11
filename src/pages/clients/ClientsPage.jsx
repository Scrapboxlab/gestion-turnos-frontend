import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Filter, MoreVertical, Phone, Mail, Calendar, DollarSign, Tag, Trash2, Edit2, StickyNote } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import EmptyState from '../../components/ui/EmptyState';

const TAG_COLORS = { VIP: 'violet', Regular: 'blue', Nuevo: 'green' };

function ClientCard({ client, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(client)}
      className="card p-4 cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <Avatar name={client.name} size="md" />
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{client.name}</p>
            <div className="flex gap-1 mt-0.5">
              {client.tags.map(t => <Badge key={t} variant={TAG_COLORS[t] || 'default'}>{t}</Badge>)}
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5"><Phone size={11} />{client.phone}</div>
        <div className="flex items-center gap-1.5"><Mail size={11} />{client.email}</div>
      </div>
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="text-center">
          <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{client.visits}</p>
          <p className="text-[10px] text-slate-400">visitas</p>
        </div>
        <div className="text-center">
          <p className="text-xs font-bold text-teal-600 dark:text-teal-400">${client.totalSpent.toLocaleString('es-AR')}</p>
          <p className="text-[10px] text-slate-400">total</p>
        </div>
        <div className="text-center">
          <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{client.lastVisit}</p>
          <p className="text-[10px] text-slate-400">última visita</p>
        </div>
      </div>
    </motion.div>
  );
}

const emptyForm = { name: '', email: '', phone: '', tags: [], notes: '' };

export default function ClientsPage() {
  const { clients, addClient, updateClient, deleteClient } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('todos');
  const [selected, setSelected] = useState(null);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [view, setView] = useState('grid');

  const filtered = clients.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'todos' || c.tags.includes(filter);
    return matchSearch && matchFilter;
  });

  const openDetail = (client) => { setSelected(client); setModal('detail'); };
  const openCreate = () => { setForm(emptyForm); setModal('create'); };
  const openEdit = () => { setForm({ name: selected.name, email: selected.email, phone: selected.phone, tags: selected.tags, notes: selected.notes }); setModal('edit'); };

  const handleCreate = (e) => {
    e.preventDefault();
    addClient({ ...form, totalSpent: 0, visits: 0, lastVisit: '-' });
    setModal(null);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    updateClient(selected.id, form);
    setModal(null);
    setSelected({ ...selected, ...form });
  };

  const handleDelete = () => { deleteClient(selected.id); setModal(null); setSelected(null); };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input className="input-base pl-8 w-56" placeholder="Buscar clientes..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="input-base w-auto" value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="todos">Todos</option>
            <option value="VIP">VIP</option>
            <option value="Regular">Regular</option>
            <option value="Nuevo">Nuevo</option>
          </select>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={15} /> Nuevo cliente</button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total clientes', value: clients.length, color: 'text-teal-600 dark:text-teal-400' },
          { label: 'VIP', value: clients.filter(c => c.tags.includes('VIP')).length, color: 'text-violet-600 dark:text-violet-400' },
          { label: 'Nuevos este mes', value: clients.filter(c => c.tags.includes('Nuevo')).length, color: 'text-green-600 dark:text-green-400' },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState icon={Search} title="Sin resultados" description="No encontramos clientes con esa búsqueda" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(c => <ClientCard key={c.id} client={c} onClick={openDetail} />)}
        </div>
      )}

      {/* Detail modal */}
      <Modal open={modal === 'detail'} onClose={() => setModal(null)} title="Perfil del cliente" size="md">
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar name={selected.name} size="xl" />
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{selected.name}</h3>
                <div className="flex gap-1 mt-1">
                  {selected.tags.map(t => <Badge key={t} variant={TAG_COLORS[t] || 'default'}>{t}</Badge>)}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Phone, label: 'Teléfono', value: selected.phone },
                { icon: Mail, label: 'Email', value: selected.email },
                { icon: Calendar, label: 'Última visita', value: selected.lastVisit },
                { icon: DollarSign, label: 'Total gastado', value: `$${selected.totalSpent.toLocaleString('es-AR')}` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1"><Icon size={11} />{label}</div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{value}</p>
                </div>
              ))}
            </div>
            {selected.notes && (
              <div className="flex items-start gap-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800/30 rounded-xl p-3">
                <StickyNote size={14} className="text-amber-500 mt-0.5 shrink-0" />
                <p className="text-sm text-slate-700 dark:text-slate-300">{selected.notes}</p>
              </div>
            )}
            <div className="flex gap-2 pt-2">
              <button onClick={handleDelete} className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 text-sm font-medium hover:bg-red-100 transition-colors">
                <Trash2 size={14} />
              </button>
              <button onClick={openEdit} className="btn-secondary flex-1"><Edit2 size={14} /> Editar</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Create/Edit modal */}
      <Modal open={modal === 'create' || modal === 'edit'} onClose={() => setModal(null)} title={modal === 'create' ? 'Nuevo cliente' : 'Editar cliente'}>
        <form onSubmit={modal === 'create' ? handleCreate : handleEdit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nombre completo *</label>
            <input className="input-base" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email *</label>
            <input type="email" className="input-base" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Teléfono</label>
            <input className="input-base" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Etiquetas</label>
            <div className="flex gap-2">
              {['VIP', 'Regular', 'Nuevo'].map(tag => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, tags: f.tags.includes(tag) ? f.tags.filter(t => t !== tag) : [...f.tags, tag] }))}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${form.tags.includes(tag) ? 'bg-teal-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Notas</label>
            <textarea className="input-base resize-none h-20" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModal(null)} className="btn-secondary flex-1">Cancelar</button>
            <button type="submit" className="btn-primary flex-1">{modal === 'create' ? 'Crear cliente' : 'Guardar cambios'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
