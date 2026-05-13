import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { api } from '../services/api';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [appointments, setAppointments] = useState([]);
  const [clients, setClients] = useState([]);
  const [services, setServices] = useState([]);
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    if (!localStorage.getItem('token')) { setLoading(false); return; }
    setLoading(true);
    try {
      const [appts, cls, svcs, stf] = await Promise.all([
        api.get('/appointments'),
        api.get('/clients'),
        api.get('/services'),
        api.get('/staff'),
      ]);
      setAppointments(appts);
      setClients(cls);
      setServices(svcs);
      setStaff(stf);
    } catch {
      // 401 is handled by api.js redirect; ignore other errors silently here
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  // Appointments
  const addAppointment = async (data) => {
    try {
      const created = await api.post('/appointments', data);
      setAppointments(prev => [...prev, created]);
      toast.success('Turno creado');
      return created;
    } catch (err) {
      toast.error(err.message || 'Error al crear turno');
      throw err;
    }
  };

  const updateAppointment = async (id, data) => {
    try {
      const updated = await api.put(`/appointments/${id}`, data);
      setAppointments(prev => prev.map(a => a.id === id ? updated : a));
      return updated;
    } catch (err) {
      toast.error(err.message || 'Error al actualizar turno');
      throw err;
    }
  };

  const deleteAppointment = async (id) => {
    try {
      await api.delete(`/appointments/${id}`);
      setAppointments(prev => prev.filter(a => a.id !== id));
      toast.success('Turno eliminado');
    } catch (err) {
      toast.error(err.message || 'Error al eliminar turno');
      throw err;
    }
  };

  // Clients
  const addClient = async (data) => {
    try {
      const created = await api.post('/clients', data);
      setClients(prev => [...prev, created]);
      toast.success('Cliente creado');
      return created;
    } catch (err) {
      toast.error(err.message || 'Error al crear cliente');
      throw err;
    }
  };

  const updateClient = async (id, data) => {
    try {
      const updated = await api.put(`/clients/${id}`, data);
      setClients(prev => prev.map(c => c.id === id ? updated : c));
      return updated;
    } catch (err) {
      toast.error(err.message || 'Error al actualizar cliente');
      throw err;
    }
  };

  const deleteClient = async (id) => {
    try {
      await api.delete(`/clients/${id}`);
      setClients(prev => prev.filter(c => c.id !== id));
      toast.success('Cliente eliminado');
    } catch (err) {
      toast.error(err.message || 'Error al eliminar cliente');
      throw err;
    }
  };

  // Services
  const addService = async (data) => {
    try {
      const created = await api.post('/services', data);
      setServices(prev => [...prev, created]);
      toast.success('Servicio creado');
      return created;
    } catch (err) {
      toast.error(err.message || 'Error al crear servicio');
      throw err;
    }
  };

  const updateService = async (id, data) => {
    try {
      const updated = await api.put(`/services/${id}`, data);
      setServices(prev => prev.map(s => s.id === id ? updated : s));
      return updated;
    } catch (err) {
      toast.error(err.message || 'Error al actualizar servicio');
      throw err;
    }
  };

  const deleteService = async (id) => {
    try {
      await api.delete(`/services/${id}`);
      setServices(prev => prev.filter(s => s.id !== id));
      toast.success('Servicio eliminado');
    } catch (err) {
      toast.error(err.message || 'Error al eliminar servicio');
      throw err;
    }
  };

  // Staff
  const addStaff = async (data) => {
    try {
      const created = await api.post('/staff', data);
      setStaff(prev => [...prev, created]);
      toast.success('Profesional agregado');
      return created;
    } catch (err) {
      toast.error(err.message || 'Error al agregar profesional');
      throw err;
    }
  };

  const updateStaff = async (id, data) => {
    try {
      const updated = await api.put(`/staff/${id}`, data);
      setStaff(prev => prev.map(s => s.id === id ? updated : s));
      return updated;
    } catch (err) {
      toast.error(err.message || 'Error al actualizar profesional');
      throw err;
    }
  };

  const deleteStaff = async (id) => {
    try {
      await api.delete(`/staff/${id}`);
      setStaff(prev => prev.filter(s => s.id !== id));
      toast.success('Profesional eliminado');
    } catch (err) {
      toast.error(err.message || 'Error al eliminar profesional');
      throw err;
    }
  };

  return (
    <AppContext.Provider value={{
      loading,
      appointments, addAppointment, updateAppointment, deleteAppointment,
      clients, addClient, updateClient, deleteClient,
      services, addService, updateService, deleteService,
      staff, addStaff, updateStaff, deleteStaff,
      reload: loadAll,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
