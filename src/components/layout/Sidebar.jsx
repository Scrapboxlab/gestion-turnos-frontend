import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Calendar, Users, Scissors, UserCheck,
  CreditCard, Settings, Bell, BarChart3, Globe, X, Zap
} from 'lucide-react';

const links = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/calendar', icon: Calendar, label: 'Turnos' },
  { to: '/clients', icon: Users, label: 'Clientes' },
  { to: '/services', icon: Scissors, label: 'Servicios' },
  { to: '/staff', icon: UserCheck, label: 'Personal' },
  { to: '/payments', icon: CreditCard, label: 'Pagos' },
  { to: '/analytics', icon: BarChart3, label: 'Reportes' },
  { to: '/notifications', icon: Bell, label: 'Notificaciones' },
  { to: '/settings', icon: Settings, label: 'Configuración' },
];

function SidebarContent({ onClose }) {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-teal-500 flex items-center justify-center shadow-[0_2px_8px_rgb(20_184_166_/_0.4)]">
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-none">Scrapbox</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 leading-none mt-0.5">Turnos Pro</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="btn-ghost p-1.5 rounded-lg lg:hidden">
            <X size={16} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-3 mb-2 text-[10px] font-semibold text-slate-400 dark:text-slate-600 uppercase tracking-widest">Gestión</p>
        {links.slice(0, 6).map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
        <p className="px-3 pt-4 mb-2 text-[10px] font-semibold text-slate-400 dark:text-slate-600 uppercase tracking-widest">Análisis</p>
        {links.slice(6, 8).map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
        <p className="px-3 pt-4 mb-2 text-[10px] font-semibold text-slate-400 dark:text-slate-600 uppercase tracking-widest">Sistema</p>
        {links.slice(8).map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
        <NavLink
          to="/booking"
          onClick={onClose}
          className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}
        >
          <Globe size={16} />
          Reserva Online
        </NavLink>
      </nav>

      {/* Business info */}
      <div className="px-4 py-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
            B
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">Beauty Studio</p>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">Plan Pro</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 h-screen sticky top-0">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -256 }}
              animate={{ x: 0 }}
              exit={{ x: -256 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 z-50 lg:hidden"
            >
              <SidebarContent onClose={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
