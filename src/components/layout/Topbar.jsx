import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Bell, Sun, Moon, Search, Plus, LogOut } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import Avatar from '../ui/Avatar';
import { motion, AnimatePresence } from 'framer-motion';

export default function Topbar({ onMenuClick, title }) {
  const { dark, toggle } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotifs, setShowNotifs] = useState(false);
  const [notifs, setNotifs] = useState([]);

  useEffect(() => {
    api.get('/notifications').then(d => setNotifs(d.notifications || [])).catch(() => {});
  }, []);

  const unread = notifs.filter(n => !n.read).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-100 dark:border-slate-800">
      <div className="flex items-center gap-3 px-4 py-3">
        <button onClick={onMenuClick} className="btn-ghost p-2 rounded-xl lg:hidden">
          <Menu size={18} />
        </button>

        <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100 hidden sm:block">{title}</h1>

        <div className="flex-1 max-w-sm hidden md:block">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Buscar clientes, turnos..."
              className="input-base pl-8 py-2 text-sm bg-slate-50 dark:bg-slate-800/60 border-transparent focus:bg-white dark:focus:bg-slate-800"
            />
          </div>
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <Link to="/calendar" className="btn-primary py-2 px-3 hidden sm:inline-flex">
            <Plus size={14} />
            Nuevo turno
          </Link>

          <button onClick={toggle} className="btn-ghost p-2 rounded-xl">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <div className="relative">
            <button onClick={() => setShowNotifs(s => !s)} className="btn-ghost p-2 rounded-xl relative">
              <Bell size={16} />
              {unread > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />}
            </button>

            <AnimatePresence>
              {showNotifs && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Notificaciones</p>
                    {unread > 0 && <span className="text-xs text-teal-600 dark:text-teal-400 font-medium">{unread} nuevas</span>}
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto">
                    {notifs.slice(0, 8).map(n => (
                      <div key={n.id} className={`px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${!n.read ? 'bg-teal-50/50 dark:bg-teal-900/10' : ''}`}>
                        <div className="flex items-start gap-2.5">
                          {!n.read && <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-1.5 shrink-0" />}
                          <div className={!n.read ? '' : 'ml-4'}>
                            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{n.title}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{n.message}</p>
                            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                              {new Date(n.time).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {notifs.length === 0 && <p className="text-xs text-slate-400 text-center py-6">Sin notificaciones</p>}
                  </div>
                  <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-800">
                    <Link to="/notifications" onClick={() => setShowNotifs(false)} className="text-xs text-teal-600 dark:text-teal-400 font-medium hover:underline">
                      Ver todas
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative group ml-1">
            <button className="flex items-center gap-2">
              <Avatar name={user?.name || 'Admin'} size="sm" color="bg-teal-500" />
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">{user?.name}</p>
                <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
              </div>
              <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-4 py-3 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                <LogOut size={13} /> Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
