import React from 'react';
import {
  UsersRound,
  Target,
  ClipboardList,
  UserCheck,
  Presentation,
  Gauge,
  GraduationCap,
  Eye,
  Award,
  Database,
  BookOpen,
  BarChart3,
} from 'lucide-react';
import { IconKey } from '../types/portal';

interface PortalIconProps {
  iconKey: IconKey;
  className?: string;
  color?: string;
  filled?: boolean;
}

export const PortalCardIcon: React.FC<PortalIconProps> = ({
  iconKey,
  className = 'w-10 h-10',
  color = '#FFFFFF',
  filled = false,
}) => {
  const props = {
    className,
    style: { color },
    strokeWidth: 2,
    fill: filled ? 'currentColor' : 'none',
    fillOpacity: filled ? 0.18 : 0,
  };

  switch (iconKey) {
    case 'users-round':
      return <UsersRound {...props} />;
    case 'target':
      return <Target {...props} />;
    case 'clipboard-list':
      return <ClipboardList {...props} />;
    case 'user-check':
      return <UserCheck {...props} />;
    case 'image':
      return <Presentation {...props} />;
    case 'trending-up':
      return <Gauge {...props} />;
    case 'graduation-cap':
      return <GraduationCap {...props} />;
    case 'eye':
      return <Eye {...props} />;
    case 'sparkles':
      return <Award {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'book-open':
      return <BookOpen {...props} />;
    case 'bar-chart':
      return <BarChart3 {...props} />;
    default:
      return <BookOpen {...props} />;
  }
};
