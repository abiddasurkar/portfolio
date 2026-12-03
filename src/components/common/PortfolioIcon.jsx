import {
  Briefcase,
  GraduationCap,
  Award,
  Code,
  Settings,
  BarChart3,
  Smartphone,
  Cloud,
  BookOpen,
  DollarSign,
  Database,
  Monitor,
  MessageCircle,
  User,
} from 'lucide-react';

const ICON_MAP = {
  Briefcase,
  GraduationCap,
  Award,
  Code,
  Settings,
  BarChart3,
  Smartphone,
  Cloud,
  BookOpen,
  DollarSign,
  Database,
  Monitor,
  MessageCircle,
  User,
};

export function PortfolioIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Code;
  return <Icon className={className} aria-hidden="true" />;
}
