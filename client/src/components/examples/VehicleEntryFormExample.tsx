import { AppProvider } from '../../contexts/AppContext';
import VehicleEntryForm from '../VehicleEntryForm';

export default function VehicleEntryFormExample() {
  return (
    <AppProvider>
      <div className="p-4 max-w-2xl">
        <VehicleEntryForm />
      </div>
    </AppProvider>
  );
}