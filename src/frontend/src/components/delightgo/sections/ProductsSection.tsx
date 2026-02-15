import { CheckCircle2 } from 'lucide-react';

const productFeatures = [
  'Superior strength and durability',
  'Consistent size and shape',
  'Excellent thermal insulation',
  'Weather resistant',
  'Eco-friendly manufacturing',
  'Meets all industry standards',
];

export function ProductsSection() {
  return (
    <section id="products" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Products
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Premium quality bricks manufactured with precision and care.
            </p>
          </div>

          {/* Featured Product */}
          <div className="bg-card rounded-2xl shadow-2xl border border-border overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Product Image */}
              <div className="relative h-[400px] md:h-auto">
                <img
                  src="/assets/generated/surya-itta-product-bricks.dim_1400x900.png"
                  alt="No. 1 quality bricks from SURYA ITTA UDHYOG"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Details */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4 w-fit">
                  Featured Product
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  No. 1 Quality Brick
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our flagship product, renowned for exceptional quality and reliability.
                  These bricks are the preferred choice for residential, commercial, and
                  industrial construction projects across the region.
                </p>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  {productFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#orders"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector('#orders');
                      if (element) {
                        const offset = 80;
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - offset;
                        window.scrollTo({
                          top: offsetPosition,
                          behavior: 'smooth',
                        });
                      }
                    }}
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg transition-colors"
                  >
                    Order Now
                  </a>
                  <a
                    href="tel:9855027581"
                    className="inline-flex items-center justify-center px-6 py-3 border-2 border-border hover:bg-accent/50 text-foreground font-semibold rounded-lg transition-colors"
                  >
                    Call for Pricing
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
