import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, Download, Share2, Printer } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

// Mock data - todo: remove mock functionality  
const mockShops = [
  'Fari No 1 - Ahmed Textiles',
  'Fari No 2 - Khan Electronics',
  'Fari No 3 - Malik Fabrics',
];

const mockCities = [
  'Lahore', 'Karachi', 'Gujranwala', 'Faisalabad', 'Multan'
];

export default function BiltyGenerator() {
  const { translate } = useApp();
  const [biltyData, setBiltyData] = useState({
    shopName: '',
    driverName: '',
    driverPhone: '',
    fromCity: 'Gujranwala', // Default tunnel location
    toCity: '',
    goodsDescription: '',
    quantity: '',
    vehicleNumber: ''
  });

  const [generatedBilty, setGeneratedBilty] = useState<{
    id: string;
    date: string;
    time: string;
  } | null>(null);

  const generateBiltyId = () => {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 9000) + 1000;
    return `BL-${year}-${random}`;
  };

  const handleInputChange = (field: string, value: string) => {
    setBiltyData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    setGeneratedBilty({
      id: generateBiltyId(),
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString()
    });
    console.log('Bilty generated:', { biltyData, generatedBilty });
  };

  const handleDownloadPDF = () => {
    console.log('Downloading PDF bilty...');
    // In real app: generate and download PDF using jsPDF
  };

  const handleShare = () => {
    if (generatedBilty) {
      const message = `🚛 Bilty #${generatedBilty.id}\nDriver: ${biltyData.driverName}\nFrom: ${biltyData.fromCity} To: ${biltyData.toCity}\nGoods: ${biltyData.goodsDescription}\nDate: ${generatedBilty.date}`;
      console.log('Sharing bilty:', message);
      
      // In real app: use Web Share API or WhatsApp
      if (navigator.share) {
        navigator.share({ text: message });
      }
    }
  };

  const handlePrint = () => {
    console.log('Printing bilty via Bluetooth...');
    // In real app: connect to Bluetooth printer
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <FileText className="h-6 w-6" />
            Online Bilty / E-Bill Generator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Shop Name *</Label>
                <Select value={biltyData.shopName} onValueChange={(value) => handleInputChange('shopName', value)}>
                  <SelectTrigger data-testid="select-bilty-shop">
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
                <Label>Driver Name *</Label>
                <Input
                  value={biltyData.driverName}
                  onChange={(e) => handleInputChange('driverName', e.target.value)}
                  placeholder="Enter driver name"
                  data-testid="input-bilty-driver"
                />
              </div>

              <div className="space-y-2">
                <Label>Driver Phone *</Label>
                <Input
                  value={biltyData.driverPhone}
                  onChange={(e) => handleInputChange('driverPhone', e.target.value)}
                  placeholder="03XX-XXXXXXX"
                  data-testid="input-bilty-phone"
                />
              </div>

              <div className="space-y-2">
                <Label>Vehicle Number</Label>
                <Input
                  value={biltyData.vehicleNumber}
                  onChange={(e) => handleInputChange('vehicleNumber', e.target.value)}
                  placeholder="ABC-123"
                  data-testid="input-bilty-vehicle"
                />
              </div>

              <div className="space-y-2">
                <Label>From City</Label>
                <Input
                  value={biltyData.fromCity}
                  onChange={(e) => handleInputChange('fromCity', e.target.value)}
                  data-testid="input-bilty-from"
                />
              </div>

              <div className="space-y-2">
                <Label>To City *</Label>
                <Select value={biltyData.toCity} onValueChange={(value) => handleInputChange('toCity', value)}>
                  <SelectTrigger data-testid="select-bilty-to-city">
                    <SelectValue placeholder="Select destination..." />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCities.map((city) => (
                      <SelectItem key={city} value={city}>{city}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Goods Description *</Label>
                <Input
                  value={biltyData.goodsDescription}
                  onChange={(e) => handleInputChange('goodsDescription', e.target.value)}
                  placeholder="e.g., Fabric, Electronics"
                  data-testid="input-bilty-goods"
                />
              </div>

              <div className="space-y-2">
                <Label>Quantity *</Label>
                <Input
                  value={biltyData.quantity}
                  onChange={(e) => handleInputChange('quantity', e.target.value)}
                  placeholder="e.g., 50 Boxes, 2 Tons"
                  data-testid="input-bilty-quantity"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full text-lg min-h-12"
              disabled={!biltyData.shopName || !biltyData.driverName || !biltyData.driverPhone || !biltyData.toCity || !biltyData.goodsDescription || !biltyData.quantity}
              data-testid="button-generate-bilty"
            >
              Generate Bilty
            </Button>
          </form>
        </CardContent>
      </Card>

      {generatedBilty && (
        <Card className="border-primary">
          <CardHeader className="bg-primary/10">
            <CardTitle className="text-xl">Generated Bilty</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="text-center border-b pb-4">
                <h2 className="text-2xl font-bold">BILTY / TRANSPORT RECEIPT</h2>
                <p className="text-lg font-semibold text-primary">#{generatedBilty.id}</p>
                <p className="text-sm text-muted-foreground">
                  Date: {generatedBilty.date} | Time: {generatedBilty.time}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div><strong>Shop:</strong> {biltyData.shopName}</div>
                <div><strong>Driver:</strong> {biltyData.driverName}</div>
                <div><strong>Phone:</strong> {biltyData.driverPhone}</div>
                <div><strong>Vehicle:</strong> {biltyData.vehicleNumber || 'Not specified'}</div>
                <div><strong>From:</strong> {biltyData.fromCity}</div>
                <div><strong>To:</strong> {biltyData.toCity}</div>
                <div className="md:col-span-2"><strong>Goods:</strong> {biltyData.goodsDescription}</div>
                <div className="md:col-span-2"><strong>Quantity:</strong> {biltyData.quantity}</div>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t">
                <Button
                  onClick={handleDownloadPDF}
                  variant="default"
                  data-testid="button-download-pdf"
                >
                  <Download className="h-4 w-4 mr-2" />
                  {translate('common.download')} PDF
                </Button>

                <Button
                  onClick={handleShare}
                  variant="outline"
                  data-testid="button-share-bilty"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  {translate('common.share')} WhatsApp
                </Button>

                <Button
                  onClick={handlePrint}
                  variant="outline"
                  data-testid="button-print-bilty"
                >
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}