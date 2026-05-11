export const clients = [
  { id: 1, name: 'Valentina Torres', email: 'valentina@email.com', phone: '+54 9 11 2345-6789', tags: ['VIP', 'Regular'], totalSpent: 24800, visits: 18, lastVisit: '2026-05-08', notes: 'Prefiere turno por la mañana', avatar: null },
  { id: 2, name: 'Rodrigo Méndez', email: 'rodrigo@email.com', phone: '+54 9 11 3456-7890', tags: ['Nuevo'], totalSpent: 3200, visits: 2, lastVisit: '2026-05-10', notes: '', avatar: null },
  { id: 3, name: 'Camila Sánchez', email: 'camila@email.com', phone: '+54 9 11 4567-8901', tags: ['Regular'], totalSpent: 11500, visits: 9, lastVisit: '2026-05-05', notes: 'Alergia a ciertos productos', avatar: null },
  { id: 4, name: 'Lucas Fernández', email: 'lucas@email.com', phone: '+54 9 11 5678-9012', tags: ['VIP'], totalSpent: 38600, visits: 31, lastVisit: '2026-05-09', notes: 'Cliente desde 2023', avatar: null },
  { id: 5, name: 'Sofía Ramírez', email: 'sofia@email.com', phone: '+54 9 11 6789-0123', tags: ['Regular'], totalSpent: 8900, visits: 6, lastVisit: '2026-04-28', notes: '', avatar: null },
  { id: 6, name: 'Matías González', email: 'matias@email.com', phone: '+54 9 11 7890-1234', tags: ['Nuevo'], totalSpent: 1800, visits: 1, lastVisit: '2026-05-11', notes: 'Primera vez', avatar: null },
  { id: 7, name: 'Isabella López', email: 'isabella@email.com', phone: '+54 9 11 8901-2345', tags: ['VIP', 'Regular'], totalSpent: 52100, visits: 44, lastVisit: '2026-05-07', notes: 'Trato preferencial', avatar: null },
  { id: 8, name: 'Tomás Martínez', email: 'tomas@email.com', phone: '+54 9 11 9012-3456', tags: ['Regular'], totalSpent: 6700, visits: 5, lastVisit: '2026-04-20', notes: '', avatar: null },
];

export const services = [
  { id: 1, name: 'Corte de cabello', duration: 30, price: 3500, category: 'Cortes', color: '#14B8A6', active: true },
  { id: 2, name: 'Coloración completa', duration: 120, price: 12000, category: 'Color', color: '#8B5CF6', active: true },
  { id: 3, name: 'Mechas/Balayage', duration: 150, price: 18000, category: 'Color', color: '#F59E0B', active: true },
  { id: 4, name: 'Tratamiento capilar', duration: 60, price: 5500, category: 'Tratamientos', color: '#22C55E', active: true },
  { id: 5, name: 'Manicura', duration: 45, price: 2800, category: 'Uñas', color: '#EC4899', active: true },
  { id: 6, name: 'Pedicura', duration: 60, price: 3200, category: 'Uñas', color: '#EF4444', active: true },
  { id: 7, name: 'Facial básico', duration: 60, price: 6500, category: 'Faciales', color: '#6366F1', active: false },
  { id: 8, name: 'Extensión de pestañas', duration: 90, price: 9000, category: 'Estética', color: '#0EA5E9', active: true },
];

export const staff = [
  { id: 1, name: 'Andrea Pérez', role: 'Estilista Senior', avatar: null, services: [1, 2, 3, 4], workHours: { start: '09:00', end: '18:00' }, daysOff: [0], rating: 4.9, appointments: 142 },
  { id: 2, name: 'Diego Castro', role: 'Barbero', avatar: null, services: [1], workHours: { start: '10:00', end: '19:00' }, daysOff: [0, 1], rating: 4.7, appointments: 98 },
  { id: 3, name: 'María Vega', role: 'Esteticista', avatar: null, services: [5, 6, 7, 8], workHours: { start: '09:00', end: '17:00' }, daysOff: [0], rating: 4.8, appointments: 76 },
  { id: 4, name: 'Carlos Ruiz', role: 'Colorista', avatar: null, services: [2, 3, 4], workHours: { start: '11:00', end: '20:00' }, daysOff: [0, 3], rating: 4.6, appointments: 89 },
];

export const appointments = [
  { id: 1, clientId: 1, clientName: 'Valentina Torres', staffId: 1, staffName: 'Andrea Pérez', serviceId: 2, serviceName: 'Coloración completa', date: '2026-05-11', time: '09:00', duration: 120, price: 12000, status: 'confirmed', notes: 'Raíces grises', color: '#8B5CF6' },
  { id: 2, clientId: 3, clientName: 'Camila Sánchez', staffId: 2, staffName: 'Diego Castro', serviceId: 1, serviceName: 'Corte de cabello', date: '2026-05-11', time: '10:30', duration: 30, price: 3500, status: 'pending', notes: '', color: '#14B8A6' },
  { id: 3, clientId: 4, clientName: 'Lucas Fernández', staffId: 3, staffName: 'María Vega', serviceId: 5, serviceName: 'Manicura', date: '2026-05-11', time: '11:00', duration: 45, price: 2800, status: 'confirmed', notes: 'Color nude', color: '#EC4899' },
  { id: 4, clientId: 7, clientName: 'Isabella López', staffId: 4, staffName: 'Carlos Ruiz', serviceId: 3, serviceName: 'Mechas/Balayage', date: '2026-05-11', time: '11:30', duration: 150, price: 18000, status: 'confirmed', notes: 'Tonos cálidos', color: '#F59E0B' },
  { id: 5, clientId: 2, clientName: 'Rodrigo Méndez', staffId: 2, staffName: 'Diego Castro', serviceId: 1, serviceName: 'Corte de cabello', date: '2026-05-11', time: '14:00', duration: 30, price: 3500, status: 'completed', notes: '', color: '#14B8A6' },
  { id: 6, clientId: 5, clientName: 'Sofía Ramírez', staffId: 1, staffName: 'Andrea Pérez', serviceId: 4, serviceName: 'Tratamiento capilar', date: '2026-05-11', time: '15:00', duration: 60, price: 5500, status: 'cancelled', notes: 'Canceló por enfermedad', color: '#22C55E' },
  { id: 7, clientId: 8, clientName: 'Tomás Martínez', staffId: 3, staffName: 'María Vega', serviceId: 8, serviceName: 'Extensión de pestañas', date: '2026-05-12', time: '10:00', duration: 90, price: 9000, status: 'pending', notes: '', color: '#0EA5E9' },
  { id: 8, clientId: 1, clientName: 'Valentina Torres', staffId: 1, staffName: 'Andrea Pérez', serviceId: 1, serviceName: 'Corte de cabello', date: '2026-05-13', time: '09:30', duration: 30, price: 3500, status: 'confirmed', notes: '', color: '#14B8A6' },
  { id: 9, clientId: 6, clientName: 'Matías González', staffId: 2, staffName: 'Diego Castro', serviceId: 1, serviceName: 'Corte de cabello', date: '2026-05-14', time: '11:00', duration: 30, price: 3500, status: 'pending', notes: 'Primera vez', color: '#14B8A6' },
  { id: 10, clientId: 4, clientName: 'Lucas Fernández', staffId: 4, staffName: 'Carlos Ruiz', serviceId: 2, serviceName: 'Coloración completa', date: '2026-05-15', time: '13:00', duration: 120, price: 12000, status: 'confirmed', notes: '', color: '#8B5CF6' },
];

export const revenueData = [
  { month: 'Ene', revenue: 148000, appointments: 62 },
  { month: 'Feb', revenue: 162000, appointments: 71 },
  { month: 'Mar', revenue: 154000, appointments: 67 },
  { month: 'Abr', revenue: 189000, appointments: 84 },
  { month: 'May', revenue: 201000, appointments: 91 },
  { month: 'Jun', revenue: 178000, appointments: 79 },
  { month: 'Jul', revenue: 215000, appointments: 96 },
  { month: 'Ago', revenue: 232000, appointments: 103 },
  { month: 'Sep', revenue: 198000, appointments: 88 },
  { month: 'Oct', revenue: 241000, appointments: 109 },
  { month: 'Nov', revenue: 268000, appointments: 121 },
  { month: 'Dic', revenue: 295000, appointments: 134 },
];

export const serviceStats = [
  { name: 'Corte de cabello', count: 134, revenue: 469000, color: '#14B8A6' },
  { name: 'Coloración', count: 89, revenue: 1068000, color: '#8B5CF6' },
  { name: 'Mechas', count: 67, revenue: 1206000, color: '#F59E0B' },
  { name: 'Manicura', count: 112, revenue: 313600, color: '#EC4899' },
  { name: 'Tratamientos', count: 78, revenue: 429000, color: '#22C55E' },
];

export const weeklyData = [
  { day: 'Lun', count: 18 },
  { day: 'Mar', count: 22 },
  { day: 'Mié', count: 15 },
  { day: 'Jue', count: 24 },
  { day: 'Vie', count: 31 },
  { day: 'Sáb', count: 28 },
];

export const notifications = [
  { id: 1, type: 'booking', title: 'Nuevo turno', message: 'Valentina Torres reservó Coloración completa para hoy 09:00', time: '2 min', read: false },
  { id: 2, type: 'cancellation', title: 'Turno cancelado', message: 'Sofía Ramírez canceló su turno de las 15:00', time: '1 hora', read: false },
  { id: 3, type: 'reminder', title: 'Recordatorio', message: 'Lucas Fernández tiene turno en 30 minutos', time: '30 min', read: true },
  { id: 4, type: 'booking', title: 'Nuevo turno', message: 'Matías González reservó Corte de cabello', time: '3 horas', read: true },
  { id: 5, type: 'payment', title: 'Pago recibido', message: 'Rodrigo Méndez pagó $3.500 por Corte de cabello', time: '4 horas', read: true },
];

export const payments = [
  { id: 1, clientName: 'Valentina Torres', service: 'Coloración completa', amount: 12000, date: '2026-05-11', status: 'paid', method: 'Efectivo' },
  { id: 2, clientName: 'Lucas Fernández', service: 'Manicura', amount: 2800, date: '2026-05-11', status: 'paid', method: 'Transferencia' },
  { id: 3, clientName: 'Rodrigo Méndez', service: 'Corte de cabello', amount: 3500, date: '2026-05-11', status: 'paid', method: 'Tarjeta' },
  { id: 4, clientName: 'Isabella López', service: 'Mechas/Balayage', amount: 18000, date: '2026-05-11', status: 'pending', method: '-' },
  { id: 5, clientName: 'Camila Sánchez', service: 'Corte de cabello', amount: 3500, date: '2026-05-10', status: 'paid', method: 'Efectivo' },
  { id: 6, clientName: 'Tomás Martínez', service: 'Extensión de pestañas', amount: 9000, date: '2026-05-12', status: 'pending', method: '-' },
];

export const statusConfig = {
  confirmed: { label: 'Confirmado', bg: 'bg-teal-100 dark:bg-teal-900/30', text: 'text-teal-700 dark:text-teal-400' },
  pending: { label: 'Pendiente', bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-400' },
  cancelled: { label: 'Cancelado', bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400' },
  completed: { label: 'Completado', bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-600 dark:text-slate-400' },
  noshow: { label: 'No asistió', bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400' },
};
