import { AppProvider } from '../../contexts/AppContext';
import AdminPanel from '../AdminPanel';

export default function AdminPanelExample() {
  return (
    <AppProvider>
      <div className="p-4">
        <AdminPanel />
      </div>
    </AppProvider>
  );
}