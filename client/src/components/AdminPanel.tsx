import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Shield, 
  Car, 
  Activity, 
  TrendingUp, 
  Download,
  Plus,
  Edit,
  Trash2,
  BarChart3
} from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

// Mock data - todo: remove mock functionality
const mockStats = {
  totalEntries: 127,
  totalExits: 118,
  activeVehicles: 9,
  topShops: [
    { name: 'Fari No 1 - Ahmed Textiles', count: 23 },
    { name: 'Fari No 3 - Malik Fabrics', count: 18 },
    { name: 'Fari No 5 - Ali Brothers', count: 15 },
  ]
};

const mockShops = [
  { id: '1', name: 'Fari No 1 - Ahmed Textiles', phone: '0300-1111111', active: true },
  { id: '2', name: 'Fari No 2 - Khan Electronics', phone: '0300-2222222', active: true },
  { id: '3', name: 'Fari No 3 - Malik Fabrics', phone: '0300-3333333', active: false },
  { id: '4', name: 'Fari No 4 - Hassan Trading', phone: '0300-4444444', active: true },
];

export default function AdminPanel() {
  const { translate } = useApp();
  const [activeTab, setActiveTab] = useState<'stats' | 'shops'>('stats');
  const [shops, setShops] = useState(mockShops);
  const [showAddShop, setShowAddShop] = useState(false);
  const [editingShop, setEditingShop] = useState<string | null>(null);
  const [newShop, setNewShop] = useState({ name: '', phone: '' });

  const handleAddShop = (e: React.FormEvent) => {
    e.preventDefault();
    const shop = {
      id: String(Date.now()),
      name: newShop.name,
      phone: newShop.phone,
      active: true
    };
    setShops(prev => [...prev, shop]);
    setNewShop({ name: '', phone: '' });
    setShowAddShop(false);
    console.log('Shop added:', shop);
  };

  const handleDeleteShop = (shopId: string) => {
    setShops(prev => prev.filter(shop => shop.id !== shopId));
    console.log('Shop deleted:', shopId);
  };

  const toggleShopStatus = (shopId: string) => {
    setShops(prev => prev.map(shop => 
      shop.id === shopId ? { ...shop, active: !shop.active } : shop
    ));
    console.log('Shop status toggled:', shopId);
  };

  const handleDownloadReport = (type: string) => {
    console.log('Downloading report:', type);
    // In real app: generate and download Excel/PDF report
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Shield className="h-6 w-6" />
            Admin Panel - Market Manager Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-6">
            <Button
              variant={activeTab === 'stats' ? 'default' : 'outline'}
              onClick={() => setActiveTab('stats')}
              data-testid="tab-stats"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Live Stats & Reports
            </Button>
            <Button
              variant={activeTab === 'shops' ? 'default' : 'outline'}
              onClick={() => setActiveTab('shops')}
              data-testid="tab-shops"
            >
              <Activity className="h-4 w-4 mr-2" />
              Manage Shops
            </Button>
          </div>

          {activeTab === 'stats' && (
            <div className="space-y-6">
              {/* Live Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-chart-1 mb-2">
                    <Car className="h-5 w-5" />
                    <span className="font-medium">Total Entries Today</span>
                  </div>
                  <div className="text-3xl font-bold text-chart-1" data-testid="stat-total-entries">
                    {mockStats.totalEntries}
                  </div>
                </Card>

                <Card className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-chart-2 mb-2">
                    <TrendingUp className="h-5 w-5" />
                    <span className="font-medium">Total Exits Today</span>
                  </div>
                  <div className="text-3xl font-bold text-chart-2" data-testid="stat-total-exits">
                    {mockStats.totalExits}
                  </div>
                </Card>

                <Card className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-primary mb-2">
                    <Activity className="h-5 w-5" />
                    <span className="font-medium">Active in Parking</span>
                  </div>
                  <div className="text-3xl font-bold text-primary" data-testid="stat-active-vehicles">
                    {mockStats.activeVehicles}
                  </div>
                </Card>
              </div>

              {/* Top Active Shops */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Top Active Shops Today</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockStats.topShops.map((shop, index) => (
                      <div key={shop.name} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline">#{index + 1}</Badge>
                          <span className="font-medium">{shop.name}</span>
                        </div>
                        <Badge variant="secondary">{shop.count} vehicles</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Download Reports */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Download Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      onClick={() => handleDownloadReport('daily')}
                      data-testid="button-download-daily"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Daily Report (Excel)
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleDownloadReport('bilty')}
                      data-testid="button-download-bilty"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Bilty Report (PDF)
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleDownloadReport('monthly')}
                      data-testid="button-download-monthly"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Monthly Summary
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'shops' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Shop Management</h3>
                <Button
                  onClick={() => setShowAddShop(true)}
                  data-testid="button-add-shop"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Shop
                </Button>
              </div>

              {showAddShop && (
                <Card className="border-primary">
                  <CardHeader>
                    <CardTitle className="text-lg">Add New Shop</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleAddShop} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Shop Name *</Label>
                          <Input
                            value={newShop.name}
                            onChange={(e) => setNewShop(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="Fari No X - Shop Name"
                            data-testid="input-new-shop-name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Phone Number *</Label>
                          <Input
                            value={newShop.phone}
                            onChange={(e) => setNewShop(prev => ({ ...prev, phone: e.target.value }))}
                            placeholder="03XX-XXXXXXX"
                            data-testid="input-new-shop-phone"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          type="submit"
                          disabled={!newShop.name || !newShop.phone}
                          data-testid="button-save-shop"
                        >
                          {translate('common.save')}
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            setShowAddShop(false);
                            setNewShop({ name: '', phone: '' });
                          }}
                          data-testid="button-cancel-shop"
                        >
                          {translate('common.cancel')}
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardContent className="p-0">
                  <div className="space-y-1">
                    {shops.map((shop) => (
                      <div key={shop.id} className="flex items-center justify-between p-4 border-b last:border-b-0">
                        <div className="flex items-center gap-3">
                          <Badge variant={shop.active ? "default" : "secondary"}>
                            {shop.active ? 'Active' : 'Inactive'}
                          </Badge>
                          <div>
                            <div className="font-medium">{shop.name}</div>
                            <div className="text-sm text-muted-foreground">{shop.phone}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleShopStatus(shop.id)}
                            data-testid={`button-toggle-${shop.id}`}
                          >
                            {shop.active ? 'Deactivate' : 'Activate'}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setEditingShop(shop.id)}
                            data-testid={`button-edit-${shop.id}`}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteShop(shop.id)}
                            data-testid={`button-delete-${shop.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}