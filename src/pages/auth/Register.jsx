import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, User, Mail, Lock, Phone, ChevronDown, Zap, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const categories = ['Peluquería / Barbería', 'Clínica / Salud', 'Estética / Spa', 'Tatuajes', 'Consultorías', 'Mecánica', 'Odontología', 'Otro'];

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ business: '', owner: '', email: '', password: '', category: '', phone: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < 2) return setStep(2);
    setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message || 'Error al crear la cuenta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="w-full max-w-md">
        <div className="flex items-center gap-2.5 mb-8 justify-center">
          <div className="w-8 h-8 rounded-xl bg-teal-500 flex items-center justify-center shadow-[0_2px_8px_rgb(20_184_166_/_0.4)]">
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <span className="font-bold text-lg text-slate-900 dark:text-slate-100">Scrapbox</span>
        </div>
        <div className="flex items-center gap-2 mb-8">
          {[1, 2].map(s => (
            <div key={s} className={`flex-1 h-1 rounded-full transition-colors ${s <= step ? 'bg-teal-500' : 'bg-slate-200 dark:bg-slate-700'}`} />
          ))}
        </div>
        <div className="card p-8">
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-1">
            {step === 1 ? 'Tu negocio' : 'Tus datos'}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            {step === 1 ? 'Contanos sobre tu negocio' : 'Información personal de acceso'}
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nombre del negocio</label>
                  <div className="relative">
                    <Building2 size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input className="input-base pl-9" placeholder="Beauty Studio" value={form.business} onChange={e => set('business', e.target.value)} required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Categoría</label>
                  <div className="relative">
                    <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <select className="input-base pr-8 appearance-none" value={form.category} onChange={e => set('category', e.target.value)} required>
                      <option value="">Seleccioná una categoría</option>
                      {categories.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Teléfono</label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input className="input-base pl-9" placeholder="+54 9 11 0000-0000" value={form.phone} onChange={e => set('phone', e.target.value)} required />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nombre completo</label>
                  <div className="relative">
                    <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input className="input-base pl-9" placeholder="Tu nombre" value={form.owner} onChange={e => set('owner', e.target.value)} required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="email" className="input-base pl-9" placeholder="tu@email.com" value={form.email} onChange={e => set('email', e.target.value)} required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Contraseña</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="password" className="input-base pl-9" placeholder="Mínimo 8 caracteres" value={form.password} onChange={e => set('password', e.target.value)} required minLength={8} />
                  </div>
                </div>
              </>
            )}
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2">
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : step === 1 ? (
                <>Continuar <ArrowRight size={15} /></>
              ) : (
                <>Crear cuenta <ArrowRight size={15} /></>
              )}
            </button>
          </form>
          {step === 2 && (
            <button onClick={() => setStep(1)} className="btn-ghost w-full mt-2 text-slate-500">Volver</button>
          )}
        </div>
        <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-4">
          ¿Ya tenés cuenta?{' '}
          <Link to="/login" className="text-teal-600 dark:text-teal-400 font-medium hover:underline">Iniciá sesión</Link>
        </p>
      </motion.div>
    </div>
  );
}
