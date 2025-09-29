import { AppProvider } from '../../contexts/AppContext';
import Header from '../layout/Header';

export default function HeaderExample() {
  return (
    <AppProvider>
      <Header />
    </AppProvider>
  );
}