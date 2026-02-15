import { Building2, Smartphone } from 'lucide-react';

export function PaymentsSection() {
  return (
    <section id="payments" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Payment Options
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We offer flexible payment options for your convenience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Bank Details */}
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Building2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Bank Transfer
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Account Name</p>
                  <p className="text-lg font-semibold text-foreground">SURYA ITTA UDHYOG</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">VAT Number</p>
                  <p className="text-lg font-semibold text-foreground">301579449</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    For bank account details and transfer instructions, please contact us
                    directly at <a href="tel:9855027581" className="text-primary hover:underline font-semibold">9855027581</a> or
                    email <a href="mailto:SURYAITTA@GMAIL.COM" className="text-primary hover:underline font-semibold">SURYAITTA@GMAIL.COM</a>.
                  </p>
                </div>
              </div>
            </div>

            {/* eSewa Payment */}
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Smartphone className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                eSewa Payment
              </h3>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  We accept payments through eSewa for your convenience. Quick, secure, and easy digital payments.
                </p>
                <div className="bg-accent/30 rounded-lg p-4 flex items-center justify-center">
                  <img
                    src="/assets/generated/esewa-payment-visual.dim_900x900.png"
                    alt="eSewa payment option"
                    className="max-w-full h-auto max-h-48 object-contain"
                  />
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    For eSewa payment details and instructions, please contact us at{' '}
                    <a href="tel:9855027581" className="text-primary hover:underline font-semibold">9855027581</a>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 bg-accent/30 rounded-xl p-6 text-center">
            <p className="text-muted-foreground">
              <strong className="text-foreground">Note:</strong> Payment terms and conditions
              will be discussed and confirmed when you place your order. We offer flexible
              payment options for bulk orders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
