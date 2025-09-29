import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Activity, Phone, Clock, Car, RefreshCw } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

// Mock data - todo: remove mock functionality
const mockShopData = [
  {
    id: '1',
    driverName: 'Muhammad Ali',
    driverPhone: '0300-1234567',
    vehicleNumber: 'LHR-123',
    destination: 'Karachi',
    enteredAt: '2:30 PM',
    status: 'inParking',
    goodsType: 'Fabric',
    quantity: '50 Boxes'
  },
  {
    id: '2',
    driverName: 'Ahmed Khan', 
    driverPhone: '0301-9876543',
    vehicleNumber: 'GJR-456',
    destination: 'Lahore',
    enteredAt: '1:45 PM',
    status: 'onWay',
    goodsType: 'Electronics',
    quantity: '20 Pieces'
  },
  {
    id: '3',
    driverName: 'Hassan Ali',
    driverPhone: '0302-5555555',
    vehicleNumber: '',
    destination: 'Faisalabad', 
    enteredAt: '12:30 PM',
    status: 'exited',
    goodsType: 'General Goods',
    quantity: '2 Tons'
  }
];

const statusConfig = {
  inParking: { color: '🟢', labelKey: 'status.inParking', variant: 'default' as const },
  onWay: { color: '🟡', labelKey: 'status.onWay', variant: 'secondary' as const },
  exited: { color: '🔴', labelKey: 'status.exited', variant: 'outline' as const }
};

export default function ShopOwnerDashboard() {
  const { translate } = useApp();
  const [shopId, setShopId] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [drivers, setDrivers] = useState(mockShopData);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Auto-refresh every 10 seconds
  useEffect(() => {
    if (!isLoggedIn) return;
    
    const interval = setInterval(() => {
      setLastRefresh(new Date());
      console.log('Auto-refreshing dashboard data...');
      // In real app: fetch latest data from API
    }, 10000);

    return () => clearInterval(interval);
  }, [isLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (shopId.trim()) {
      setIsLoggedIn(true);
      console.log('Shop owner logged in:', shopId);
    }
  };

  const handleCall = (phone: string) => {
    console.log('Calling driver:', phone);
    // In real app: window.location.href = `tel:${phone}`;
  };

  const handleRefresh = () => {
    setLastRefresh(new Date());
    console.log('Manual refresh triggered');
    // In real app: fetch latest data from API
  };

  if (!isLoggedIn) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Activity className="h-6 w-6" />
            Shop Owner Login
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="shopId" className="text-sm font-medium">
                Enter your Shop ID or Phone Number
              </label>
              <Input
                id="shopId"
                value={shopId}
                onChange={(e) => setShopId(e.target.value)}
                placeholder="Fari No 1 or 0300-XXXXXXX"
                className="text-base min-h-12"
                data-testid="input-shop-id"
              />
            </div>
            <Button
              type="submit"
              className="w-full text-lg min-h-12"
              disabled={!shopId.trim()}
              data-testid="button-shop-login"
            >
              Access Dashboard
            </Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl flex items-center gap-2">
            <Activity className="h-6 w-6" />
            Live Drivers Dashboard
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              Last updated: {lastRefresh.toLocaleTimeString()}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              data-testid="button-refresh-dashboard"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Shop ID: {shopId} | Auto-refreshes every 10 seconds
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {drivers.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Car className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No drivers assigned to your shop today</p>
            </div>
          ) : (
            drivers.map((driver) => {
              const status = statusConfig[driver.status as keyof typeof statusConfig];
              return (
                <Card key={driver.id} className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge variant={status.variant} className="text-sm">
                          {status.color} {translate(status.labelKey)}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          Entered: {driver.enteredAt}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div>
                          <strong>Driver:</strong> {driver.driverName}
                        </div>
                        <div>
                          <strong>Phone:</strong> {driver.driverPhone}
                        </div>
                        <div>
                          <strong>Destination:</strong> {driver.destination}
                        </div>
                        <div>
                          <strong>Vehicle:</strong> {driver.vehicleNumber || 'Not specified'}
                        </div>
                        {driver.goodsType && (
                          <div>
                            <strong>Goods:</strong> {driver.goodsType}
                          </div>
                        )}
                        {driver.quantity && (
                          <div>
                            <strong>Quantity:</strong> {driver.quantity}
                          </div>
                        )}
                      </div>
                    </div>

                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => handleCall(driver.driverPhone)}
                      data-testid={`button-call-driver-${driver.id}`}
                    >
                      <Phone className="h-4 w-4 mr-1" />
                      {translate('common.call')}
                    </Button>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}