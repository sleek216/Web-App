import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LogOut, Clock, Car, Phone } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

// Mock data - todo: remove mock functionality
const mockActiveVehicles = [
  {
    id: '1',
    shopName: 'Fari No 1 - Ahmed Textiles',
    driverName: 'Muhammad Ali',
    driverPhone: '0300-1234567',
    vehicleNumber: 'LHR-123',
    destination: 'Karachi',
    enteredAt: '2:30 PM',
    goodsType: 'Fabric',
    quantity: '50 Boxes'
  },
  {
    id: '2', 
    shopName: 'Fari No 3 - Malik Fabrics',
    driverName: 'Ahmed Khan',
    driverPhone: '0301-9876543',
    vehicleNumber: 'GJR-456',
    destination: 'Lahore',
    enteredAt: '1:45 PM',
    goodsType: 'Electronics',
    quantity: '20 Pieces'
  },
  {
    id: '3',
    shopName: 'Fari No 5 - Ali Brothers', 
    driverName: 'Hassan Ali',
    driverPhone: '0302-5555555',
    vehicleNumber: '',
    destination: 'Faisalabad',
    enteredAt: '3:15 PM',
    goodsType: 'General Goods',
    quantity: '2 Tons'
  }
];

export default function VehicleExitSystem() {
  const { translate } = useApp();
  const [activeVehicles, setActiveVehicles] = useState(mockActiveVehicles);

  const handleExit = (vehicleId: string) => {
    console.log('Vehicle exited:', vehicleId);
    setActiveVehicles(prev => prev.filter(v => v.id !== vehicleId));
  };

  const handleCall = (phone: string) => {
    console.log('Calling:', phone);
    // In real app: window.location.href = `tel:${phone}`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <LogOut className="h-6 w-6" />
          Active Vehicles in Parking
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activeVehicles.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Car className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No vehicles currently in parking</p>
            </div>
          ) : (
            activeVehicles.map((vehicle) => (
              <Card key={vehicle.id} className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-sm">
                        🟢 {translate('status.inParking')}
                      </Badge>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {vehicle.enteredAt}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <strong>Shop:</strong> {vehicle.shopName}
                      </div>
                      <div>
                        <strong>Driver:</strong> {vehicle.driverName}
                      </div>
                      <div>
                        <strong>Destination:</strong> {vehicle.destination}
                      </div>
                      <div>
                        <strong>Vehicle:</strong> {vehicle.vehicleNumber || 'Not specified'}
                      </div>
                      {vehicle.goodsType && (
                        <div>
                          <strong>Goods:</strong> {vehicle.goodsType}
                        </div>
                      )}
                      {vehicle.quantity && (
                        <div>
                          <strong>Quantity:</strong> {vehicle.quantity}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCall(vehicle.driverPhone)}
                      data-testid={`button-call-${vehicle.id}`}
                    >
                      <Phone className="h-4 w-4 mr-1" />
                      {translate('common.call')}
                    </Button>

                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleExit(vehicle.id)}
                      data-testid={`button-exit-${vehicle.id}`}
                    >
                      <LogOut className="h-4 w-4 mr-1" />
                      Exit Vehicle
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}