import { Outlet } from 'react-router-dom';
import { Building2, CalendarClock, ClipboardCheck, LayoutDashboard } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';

export default function ManagerLayout() {
  const navItems = [
    {
      section: 'Pengelolaan Fasilitas',
      items: [
        { to: '/manager', label: 'Overview', icon: LayoutDashboard, end: true },
        { to: '/manager/venues', label: 'Kelola Venue', icon: Building2 },
        { to: '/manager/slots', label: 'Ketersediaan Slot', icon: CalendarClock },
        { to: '/manager/bookings', label: 'Permintaan Booking', icon: ClipboardCheck },
      ],
    },
  ];

  return (
    <DashboardLayout
      navItems={navItems}
      title="Dashboard Field Manager"
      subtitle="Kelola Venue, Jadwal Slot & Permintaan Booking"
    >
      <Outlet />
    </DashboardLayout>
  );
}
