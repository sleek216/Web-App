import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/contexts/AppContext';

// Mock data - todo: remove mock functionality
const mockShops = [
  'Fari No 1 - Ahmed Textiles',
  'Fari No 2 - Khan Electronics', 
  'Fari No 3 - Malik Fabrics',
  'Fari No 4 - Hassan Trading',
  'Fari No 5 - Ali Brothers',
];

const mockCities = [
  'Lahore', 'Karachi', 'Gujranwala', 'Faisalabad', 'Multan', 'Rawalpindi', 'Sialkot'
];

const mockGoodsTypes = [
  'Fabric', 'Electronics', 'Food Items', 'Machinery', 'General Goods'
];

export default function VehicleEntryForm() {
  const { translate } = useApp();
  const [formData, setFormData] = useState({
    shopName: '',
    driverName: '',
    driverPhone: '',
    destination: '',
    vehicleNumber: '',
    goodsType: '',
    quantity: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Vehicle entry submitted:', formData);
    // Reset form
    setFormData({
      shopName: '',
      driverName: '',
      driverPhone: '',
      destination: '',
      vehicleNumber: '',
      goodsType: '',
      quantity: ''
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">{translate('entry.title')}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="shopName">{translate('entry.shopName')} *</Label>
            <Select
              value={formData.shopName}
              onValueChange={(value) => handleInputChange('shopName', value)}
            >
              <SelectTrigger data-testid="select-shop-name">
                <SelectValue placeholder="Select shop..." />
              </SelectTrigger>
              <SelectContent>
                {mockShops.map((shop) => (
                  <SelectItem key={shop} value={shop}>{shop}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="driverName">{translate('entry.driverName')} *</Label>
            <Input
              id="driverName"
              value={formData.driverName}
              onChange={(e) => handleInputChange('driverName', e.target.value)}
              placeholder="Enter driver name"
              className="text-base min-h-12"
              data-testid="input-driver-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="driverPhone">{translate('entry.driverPhone')} *</Label>
            <Input
              id="driverPhone"
              type="tel"
              value={formData.driverPhone}
              onChange={(e) => handleInputChange('driverPhone', e.target.value)}
              placeholder="03XX-XXXXXXX"
              className="text-base min-h-12"
              data-testid="input-driver-phone"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="destination">{translate('entry.destination')} *</Label>
            <Select
              value={formData.destination}
              onValueChange={(value) => handleInputChange('destination', value)}
            >
              <SelectTrigger data-testid="select-destination">
                <SelectValue placeholder="Select destination city..." />
              </SelectTrigger>
              <SelectContent>
                {mockCities.map((city) => (
                  <SelectItem key={city} value={city}>{city}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="vehicleNumber">{translate('entry.vehicleNumber')}</Label>
            <Input
              id="vehicleNumber"
              value={formData.vehicleNumber}
              onChange={(e) => handleInputChange('vehicleNumber', e.target.value)}
              placeholder="ABC-123 (Optional)"
              className="text-base min-h-12"
              data-testid="input-vehicle-number"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="goodsType">{translate('entry.goodsType')}</Label>
            <Select
              value={formData.goodsType}
              onValueChange={(value) => handleInputChange('goodsType', value)}
            >
              <SelectTrigger data-testid="select-goods-type">
                <SelectValue placeholder="Select goods type..." />
              </SelectTrigger>
              <SelectContent>
                {mockGoodsTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">{translate('entry.quantity')}</Label>
            <Input
              id="quantity"
              value={formData.quantity}
              onChange={(e) => handleInputChange('quantity', e.target.value)}
              placeholder="e.g., 50 Boxes, 2 Tons"
              className="text-base min-h-12"
              data-testid="input-quantity"
            />
          </div>

          <Button
            type="submit"
            className="w-full text-lg min-h-12"
            disabled={!formData.shopName || !formData.driverName || !formData.driverPhone || !formData.destination}
            data-testid="button-submit-entry"
          >
            {translate('entry.submit')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}