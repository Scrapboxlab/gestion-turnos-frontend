import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCircle2, XCircle, Clock, DollarSign, MessageSquare, Mail, Phone, Check, Trash2 } from 'lucide-react';
import Toggle from '../../components/ui/Toggle';
import { api } from '../../services/api';
import toast from 'react-hot-toast';

const TYPE_CONFIG = {
  booking:      { icon: CheckCircle2, color: 'text-teal-500',   bg: 'bg-teal-100 dark:bg-teal-900/30' },
  cancellation: { icon: XCircle,      color: 'text-red-500',    bg: 'bg-red-100 dark:bg-red-900/30' },
  reminder:     { icon: Clock,        color: 'text-amber-500',  bg: 'bg-amber-100 dark:bg-amber-900/30' },
  payment:      { icon: DollarSign,   color: 'text-green-500',  bg: 'bg-green-100 dark:bg-green-900/30' },
};

const channelSettings = [
  { id: 'email',    label: 'Email',    icon: Mail,           desc: 'Confirmaciones y recordatorios por email', enabled: true },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare,  desc: 'Notificaciones por WhatsApp Business',    enabled: true },
  { id: 'sms',      label: 'SMS',      icon: Phone,          desc: 'Mensajes de texto para recordatorios',    enabled: false },
];

const notifTypes = [
  { id: 'new_booking',   label: 'Nuevos turnos',     desc: 'Cuando un cliente reserva',              enabled: true },
  { id: 'cancellation',  label: 'Cancelaciones',     desc: 'Cuando un cliente cancela',              enabled: true },
  { id: 'reminder_24h',  label: 'Recordatorio 24h',  desc: 'Un día antes del turno',                 enabled: true },
  { id: 'reminder_1h',   label: 'Recordatorio 1h',   desc: 'Una hora antes del turno',               enabled: false },
  { id: 'payment',       label: 'Pagos',             desc: 'Confirmación de pagos recibidos',        enabled: true },
  { id: 'noshow',        label: 'No asistencias',    desc: 'Cuando el cliente no se presenta',       enabled: false },
];

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState([]);
  const [channels, setChannels] = useState(channelSettings);
  const [types, setTypes] = useState(notifTypes);
  const [tab, setTab] = useState('inbox');

  useEffect(() => {
    api.get('/notifications').then(d => setNotifs(d.notifications || [])).catch(() => {});
  }, []);

  const markAll = async () => {
    await api.put('/notifications/read-all').catch(() => {});
    setNotifs(n => n.map(x => ({ ...x, read: true })));
  };

  const deleteAll = async () => {
    await api.delete('/notifications').catch(() => {});
    setNotifs([]);
  };

  const markOne = async (id) => {
    await api.put(`/notifications/${id}/read`).catch(() => {});
    setNotifs(n => n.map(x => x.id === id ? { ...x, read: true } : x));
  };

  const unread = notifs.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1 w-fit">
        {[{ id: 'inbox', label: 'Bandeja de entrada' }, { id: 'settings', label: 'Configuración' }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${tab === t.id ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}>
            {t.label}
            {t.id === 'inbox' && unread > 0 && (
              <span className="ml-2 bg-teal-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{unread}</span>
            )}
          </button>
        ))}
      </div>

      {tab === 'inbox' ? (
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Notificaciones</h3>
              <p className="text-xs text-slate-400 mt-0.5">{unread} sin leer</p>
            </div>
            <div className="flex gap-2">
              {unread > 0 && <button onClick={markAll} className="btn-ghost text-xs py-1.5"><Check size={13} /> Marcar leídas</button>}
              {notifs.length > 0 && <button onClick={deleteAll} className="btn-ghost text-xs py-1.5 text-red-500"><Trash2 size={13} /></button>}
            </div>
          </div>
          {notifs.length === 0 ? (
            <div className="py-16 text-center">
              <Bell size={32} className="mx-auto text-slate-300 dark:text-slate-700 mb-3" />
              <p className="text-sm text-slate-400">No hay notificaciones</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {notifs.map((n, i) => {
                const cfg = TYPE_CONFIG[n.type] || TYPE_CONFIG.reminder;
                const Icon = cfg.icon;
                return (
                  <motion.div key={n.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                    className={`flex items-start gap-3 px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer ${!n.read ? 'bg-teal-50/40 dark:bg-teal-900/5' : ''}`}
                    onClick={() => markOne(n.id)}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${cfg.bg}`}>
                      <Icon size={15} className={cfg.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className={`text-sm font-semibold ${!n.read ? 'text-slate-900 dark:text-slate-100' : 'text-slate-700 dark:text-slate-300'}`}>{n.title}</p>
                        <span className="text-[11px] text-slate-400 shrink-0">
                          {new Date(n.time).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{n.message}</p>
                    </div>
                    {!n.read && <div className="w-2 h-2 bg-teal-500 rounded-full shrink-0 mt-1.5" />}
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Canales de notificación</h3>
              <p className="text-xs text-slate-400 mt-0.5">Configurá por dónde reciben notificaciones tus clientes</p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {channels.map(ch => {
                const Icon = ch.icon;
                return (
                  <div key={ch.id} className="flex items-center gap-4 px-5 py-4">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                      <Icon size={16} className="text-slate-600 dark:text-slate-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{ch.label}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{ch.desc}</p>
                    </div>
                    <Toggle checked={ch.enabled} onChange={v => setChannels(prev => prev.map(c => c.id === ch.id ? { ...c, enabled: v } : c))} />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Tipos de notificación</h3>
              <p className="text-xs text-slate-400 mt-0.5">Elegí qué eventos generan notificaciones</p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {types.map(t => (
                <div key={t.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{t.label}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{t.desc}</p>
                  </div>
                  <Toggle checked={t.enabled} onChange={v => setTypes(prev => prev.map(x => x.id === t.id ? { ...x, enabled: v } : x))} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
