import { AppProvider } from '../../contexts/AppContext';
import VehicleExitSystem from '../VehicleExitSystem';

export default function VehicleExitSystemExample() {
  return (
    <AppProvider>
      <div className="p-4">
        <VehicleExitSystem />
      </div>
    </AppProvider>
  );
}