import { AppProvider } from '../../contexts/AppContext';
import Navigation from '../layout/Navigation';
import { useState } from 'react';

export default function NavigationExample() {
  const [activeSection, setActiveSection] = useState('entry');

  return (
    <AppProvider>
      <div className="p-4 max-w-sm">
        <Navigation 
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
      </div>
    </AppProvider>
  );
}