import { AppProvider } from '../../contexts/AppContext';

export default function AppContextExample() {
  return (
    <AppProvider>
      <div className="p-4 text-center">
        <p>App Context Provider - Provides language and theme switching functionality</p>
      </div>
    </AppProvider>
  );
}