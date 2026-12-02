import { Outlet } from 'react-router-dom';
import { LayoutDashboard, RotateCcw, ShieldCheck } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';

export default function AdminLayout() {
  const navItems = [
    {
      section: 'Moderasi & Sistem Demo',
      items: [
        { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
        { to: '/admin/venues', label: 'Verifikasi Venue', icon: ShieldCheck },
        { to: '/admin/reset', label: 'Reset Data Demo', icon: RotateCcw },
      ],
    },
  ];

  return (
    <DashboardLayout
      navItems={navItems}
      title="Dashboard Administrator"
      subtitle="Moderasi Venue & Pengelolaan Data Demo"
    >
      <Outlet />
    </DashboardLayout>
  );
}
