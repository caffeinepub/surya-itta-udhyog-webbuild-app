import { Factory, Award, Users } from 'lucide-react';

const features = [
  {
    icon: Factory,
    title: 'Modern Manufacturing',
    description: 'State-of-the-art facilities equipped with the latest technology to produce high-quality bricks consistently.',
  },
  {
    icon: Award,
    title: 'No. 1 Quality',
    description: 'Our bricks meet the highest industry standards, ensuring durability and strength for all construction needs.',
  },
  {
    icon: Users,
    title: 'Trusted Partner',
    description: 'Serving contractors, builders, and homeowners with reliable products and excellent customer service.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              About SURYA ITTA UDHYOG
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A leading brick manufacturing company committed to delivering excellence in every product.
            </p>
          </div>

          {/* Company Story */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Our Company
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  SURYA ITTA UDHYOG has been a cornerstone of quality brick manufacturing,
                  serving the construction industry with dedication and excellence. Located in
                  Vageshwari TitraunaParsagadhi, we have built a reputation for producing
                  the finest bricks in the region.
                </p>
                <p>
                  Under the leadership of owner Singhasan Shah Teli, our company has grown
                  to become a trusted name among contractors, builders, and construction
                  professionals. We combine traditional craftsmanship with modern manufacturing
                  techniques to deliver products that stand the test of time.
                </p>
                <p>
                  Our commitment to quality, reliability, and customer satisfaction has made
                  us the preferred choice for construction projects of all sizes. From residential
                  homes to large commercial developments, our bricks form the foundation of
                  countless structures.
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="/assets/uploads/Screenshot_20260213_202523_Maps.jpg"
                alt="SURYA ITTA UDHYOG manufacturing facility"
                className="w-full h-auto rounded-2xl shadow-2xl object-cover aspect-[4/3]"
                loading="lazy"
              />
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border"
                >
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
