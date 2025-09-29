import { AppProvider } from '../../contexts/AppContext';
import ShopOwnerDashboard from '../ShopOwnerDashboard';

export default function ShopOwnerDashboardExample() {
  return (
    <AppProvider>
      <div className="p-4">
        <ShopOwnerDashboard />
      </div>
    </AppProvider>
  );
}