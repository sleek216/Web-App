import { Button } from '@/components/ui/button';
import { Languages, Sun, Moon } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

export default function Header() {
  const { language, setLanguage, theme, setTheme, translate } = useApp();

  return (
    <header className="flex items-center justify-between p-4 border-b bg-card">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-sm">VP</span>
        </div>
        <h1 className="text-xl font-semibold">Vehicle Parking Management</h1>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
          data-testid="button-language-toggle"
        >
          <Languages className="h-5 w-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          data-testid="button-theme-toggle"
        >
          {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </Button>
      </div>
    </header>
  );
}