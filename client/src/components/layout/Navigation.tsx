import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Car, 
  LogOut, 
  Activity, 
  Calculator, 
  FileText, 
  Shield 
} from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { useState } from 'react';

type NavigationItem = {
  id: string;
  icon: React.ReactNode;
  labelKey: string;
};

const navigationItems: NavigationItem[] = [
  { id: 'entry', icon: <Car className="h-5 w-5" />, labelKey: 'nav.entry' },
  { id: 'exit', icon: <LogOut className="h-5 w-5" />, labelKey: 'nav.exit' },
  { id: 'dashboard', icon: <Activity className="h-5 w-5" />, labelKey: 'nav.dashboard' },
  { id: 'distance', icon: <Calculator className="h-5 w-5" />, labelKey: 'nav.distance' },
  { id: 'bilty', icon: <FileText className="h-5 w-5" />, labelKey: 'nav.bilty' },
  { id: 'admin', icon: <Shield className="h-5 w-5" />, labelKey: 'nav.admin' },
];

interface NavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export default function Navigation({ activeSection, onSectionChange }: NavigationProps) {
  const { translate } = useApp();

  return (
    <Card className="p-4">
      <nav className="space-y-2">
        {navigationItems.map((item) => (
          <Button
            key={item.id}
            variant={activeSection === item.id ? "default" : "ghost"}
            className="w-full justify-start gap-3 text-base min-h-12"
            onClick={() => onSectionChange(item.id)}
            data-testid={`nav-${item.id}`}
          >
            {item.icon}
            {translate(item.labelKey)}
          </Button>
        ))}
      </nav>
    </Card>
  );
}