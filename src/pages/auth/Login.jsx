import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, Zap, ArrowRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { dark, toggle } = useTheme();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: 'admin@beautystudio.com', password: '••••••••', remember: false });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate('/dashboard'); }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
      {/* Illustration panel */}
      <div className="hidden lg:flex flex-col flex-1 bg-gradient-to-br from-teal-500 via-teal-600 to-cyan-700 relative overflow-hidden p-12">
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.6 }}
              className="absolute rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
              style={{
                width: 80 + i * 30,
                height: 80 + i * 20,
                left: `${10 + i * 14}%`,
                top: `${20 + (i % 2) * 40}%`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2.5 mb-16">
            <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Zap size={18} className="text-white" fill="white" />
            </div>
            <span className="text-white font-bold text-xl">Scrapbox</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Gestiona tus turnos<br />de forma inteligente
            </h2>
            <p className="text-teal-100 text-lg">
              Todo tu negocio en un solo lugar. Clientes, agenda, pagos y más.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-12 grid gap-3"
          >
            {[
              { num: '2.400+', label: 'Turnos gestionados' },
              { num: '98%', label: 'Satisfacción del cliente' },
              { num: '$480K', label: 'Facturación mensual' },
            ].map(stat => (
              <div key={stat.label} className="flex items-center gap-4 bg-white/10 rounded-2xl px-5 py-3.5 backdrop-blur-sm border border-white/20">
                <p className="text-2xl font-bold text-white">{stat.num}</p>
                <p className="text-teal-100 text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 lg:max-w-[480px] flex flex-col justify-center px-6 py-12 relative">
        <button onClick={toggle} className="absolute top-5 right-5 btn-ghost p-2 rounded-xl">
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm mx-auto"
        >
          <div className="flex items-center gap-2.5 mb-10 lg:hidden">
            <div className="w-8 h-8 rounded-xl bg-teal-500 flex items-center justify-center shadow-[0_2px_8px_rgb(20_184_166_/_0.4)]">
              <Zap size={16} className="text-white" fill="white" />
            </div>
            <span className="font-bold text-lg text-slate-900 dark:text-slate-100">Scrapbox</span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">Bienvenido</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">Iniciá sesión en tu panel de control</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  className="input-base pl-9"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Contraseña</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={show ? 'text' : 'password'}
                  className="input-base pl-9 pr-10"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={e => setForm({ ...form, remember: e.target.checked })}
                  className="w-4 h-4 rounded accent-teal-500"
                />
                <span className="text-sm text-slate-600 dark:text-slate-400">Recordarme</span>
              </label>
              <button type="button" className="text-sm text-teal-600 dark:text-teal-400 font-medium hover:underline">
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 mt-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Iniciar sesión <ArrowRight size={15} /></>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
            ¿Sin cuenta?{' '}
            <Link to="/register" className="text-teal-600 dark:text-teal-400 font-medium hover:underline">
              Registrá tu negocio
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
