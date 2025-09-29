import { AppProvider } from '../../contexts/AppContext';
import BiltyGenerator from '../BiltyGenerator';

export default function BiltyGeneratorExample() {
  return (
    <AppProvider>
      <div className="p-4">
        <BiltyGenerator />
      </div>
    </AppProvider>
  );
}