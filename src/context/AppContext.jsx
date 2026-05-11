import { createContext, useContext, useState } from 'react';
import { appointments as initialAppointments, clients as initialClients, services as initialServices, staff as initialStaff } from '../data/mock';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [clients, setClients] = useState(initialClients);
  const [services, setServices] = useState(initialServices);
  const [staff, setStaff] = useState(initialStaff);

  const addAppointment = (appt) => setAppointments(prev => [...prev, { ...appt, id: Date.now() }]);
  const updateAppointment = (id, data) => setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...data } : a));
  const deleteAppointment = (id) => setAppointments(prev => prev.filter(a => a.id !== id));

  const addClient = (client) => setClients(prev => [...prev, { ...client, id: Date.now() }]);
  const updateClient = (id, data) => setClients(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
  const deleteClient = (id) => setClients(prev => prev.filter(c => c.id !== id));

  const addService = (service) => setServices(prev => [...prev, { ...service, id: Date.now() }]);
  const updateService = (id, data) => setServices(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  const deleteService = (id) => setServices(prev => prev.filter(s => s.id !== id));

  const addStaff = (member) => setStaff(prev => [...prev, { ...member, id: Date.now() }]);
  const updateStaff = (id, data) => setStaff(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  const deleteStaff = (id) => setStaff(prev => prev.filter(s => s.id !== id));

  return (
    <AppContext.Provider value={{
      appointments, addAppointment, updateAppointment, deleteAppointment,
      clients, addClient, updateClient, deleteClient,
      services, addService, updateService, deleteService,
      staff, addStaff, updateStaff, deleteStaff,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
