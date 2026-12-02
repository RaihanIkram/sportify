import { Outlet } from 'react-router-dom';
import {
  Activity,
  Award,
  CalendarDays,
  LayoutDashboard,
  MapPin,
  Sparkles,
  TrendingUp,
  Trophy,
  User,
  Utensils,
  ClipboardList,
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';

export default function MemberLayout() {
  const { user } = useAuth();
  const isPremium = user?.tier === 'premium';

  const navItems = [
    {
      section: 'Asisten Pribadi',
      items: [
        { to: '/member', label: 'Overview', icon: LayoutDashboard, end: true },
        { to: '/member/profile', label: 'Profil Saya & BMI', icon: User },
        {
          to: '/member/recommendations',
          label: 'Rekomendasi AI',
          icon: Sparkles,
          badge: isPremium ? 'Full' : 'Demo',
        },
        { to: '/member/planner', label: 'Jadwal & Target', icon: CalendarDays },
        { to: '/member/activities', label: 'Aktivitas Saya', icon: Activity },
        { to: '/member/progress', label: 'Progress', icon: TrendingUp },
        { to: '/member/nutrition', label: 'Nutrition Assistant', icon: Utensils },
      ],
    },
    {
      section: 'Komunitas & Pendukung',
      items: [
        { to: '/member/events', label: 'Event Olahraga', icon: Trophy },
        { to: '/member/venues', label: 'Cari Lapangan', icon: MapPin },
        { to: '/member/bookings', label: 'Booking Saya', icon: ClipboardList },
      ],
    },
    {
      section: 'Paket Demo',
      items: [{ to: '/member/membership', label: 'Membership', icon: Award }],
    },
  ];

  return (
    <DashboardLayout
      navItems={navItems}
      title="Dashboard Member"
      subtitle="Asisten Olahraga Personal • My Sportify"
    >
      <Outlet />
    </DashboardLayout>
  );
}
