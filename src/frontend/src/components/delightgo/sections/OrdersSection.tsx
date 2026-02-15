import { useState } from 'react';
import { Phone, Package, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useCreateOrder } from '@/hooks/useQueries';

export function OrdersSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    quantity: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const createOrder = useCreateOrder();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Delivery address is required';
    }
    if (!formData.quantity.trim()) {
      newErrors.quantity = 'Quantity is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const orderDetails = `Name: ${formData.name}\nEmail: ${formData.email || 'N/A'}\nAddress: ${formData.address}\nQuantity: ${formData.quantity}\nNotes: ${formData.notes || 'N/A'}`;

      await createOrder.mutateAsync({
        polygons: 1,
        triangles: 1,
        volume: parseInt(formData.quantity) || 1,
        price: 1,
        phone: formData.phone,
        details: orderDetails,
      });

      setIsSuccess(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        quantity: '',
        notes: '',
      });

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Order submission error:', error);
      setErrors({ submit: 'Failed to submit order. Please try again.' });
    }
  };

  return (
    <section id="orders" className="py-20 md:py-32 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Place Your Order
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Order online or contact us directly for bulk orders and special requirements.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Offline Order Info */}
            <div className="space-y-6">
              <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Phone className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Order by Phone
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  For immediate assistance, bulk orders, or special requirements, call us directly.
                  Our team is ready to help you with your order.
                </p>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Contact Number</p>
                    <a
                      href="tel:9855027581"
                      className="text-2xl font-bold text-primary hover:underline"
                    >
                      9855027581
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <a
                      href="mailto:SURYAITTA@GMAIL.COM"
                      className="text-lg text-primary hover:underline"
                    >
                      SURYAITTA@GMAIL.COM
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Package className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">
                  What to Expect
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Quick response to your order inquiry</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Competitive pricing for all order sizes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Flexible delivery options</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Quality assurance on every order</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Online Order Form */}
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Online Order Form
              </h3>

              {isSuccess ? (
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 text-center">
                  <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-2">
                    Order Received!
                  </h4>
                  <p className="text-muted-foreground">
                    Thank you for your order. We'll contact you shortly to confirm the details.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-foreground">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`mt-2 ${errors.name ? 'border-destructive' : ''}`}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p className="text-destructive text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-foreground">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`mt-2 ${errors.phone ? 'border-destructive' : ''}`}
                      placeholder="Your contact number"
                    />
                    {errors.phone && (
                      <p className="text-destructive text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-foreground">
                      Email (Optional)
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="mt-2"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="address" className="text-foreground">
                      Delivery Address *
                    </Label>
                    <Textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className={`mt-2 min-h-[80px] ${errors.address ? 'border-destructive' : ''}`}
                      placeholder="Complete delivery address"
                    />
                    {errors.address && (
                      <p className="text-destructive text-sm mt-1">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="quantity" className="text-foreground">
                      Quantity Required *
                    </Label>
                    <Input
                      id="quantity"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      className={`mt-2 ${errors.quantity ? 'border-destructive' : ''}`}
                      placeholder="Number of bricks needed"
                    />
                    {errors.quantity && (
                      <p className="text-destructive text-sm mt-1">{errors.quantity}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="notes" className="text-foreground">
                      Additional Notes
                    </Label>
                    <Textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      className="mt-2 min-h-[80px]"
                      placeholder="Any special requirements or instructions..."
                    />
                  </div>

                  {errors.submit && (
                    <p className="text-destructive text-sm">{errors.submit}</p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={createOrder.isPending}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    {createOrder.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting Order...
                      </>
                    ) : (
                      'Submit Order'
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
