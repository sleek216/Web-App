import { AppProvider } from '../../contexts/AppContext';
import DistanceCalculator from '../DistanceCalculator';

export default function DistanceCalculatorExample() {
  return (
    <AppProvider>
      <div className="p-4 max-w-2xl">
        <DistanceCalculator />
      </div>
    </AppProvider>
  );
}