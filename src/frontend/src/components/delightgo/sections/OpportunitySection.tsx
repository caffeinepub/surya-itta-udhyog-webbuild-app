import { Handshake, TrendingUp, Building2 } from 'lucide-react';

const opportunities = [
  {
    icon: Handshake,
    title: 'Dealership Opportunities',
    description: 'Join our network of authorized dealers and grow your business with our premium brick products. Competitive margins and dedicated support.',
  },
  {
    icon: Building2,
    title: 'Contractor Partnerships',
    description: 'Special pricing and priority delivery for contractors and builders. Build lasting relationships with reliable supply and consistent quality.',
  },
  {
    icon: TrendingUp,
    title: 'Bulk Supply Contracts',
    description: 'Large-scale projects require dependable suppliers. We offer customized solutions for bulk orders with flexible payment terms.',
  },
];

export function OpportunitySection() {
  return (
    <section id="opportunity" className="py-20 md:py-32 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Business Opportunities
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Partner with us and unlock new growth opportunities in the construction materials industry.
            </p>
          </div>

          {/* Opportunities Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {opportunities.map((opportunity, index) => {
              const Icon = opportunity.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border"
                >
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {opportunity.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {opportunity.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-lg text-muted-foreground mb-4">
              Interested in partnering with us?
            </p>
            <a
              href="tel:9855027581"
              className="inline-flex items-center gap-2 text-primary hover:underline font-semibold text-lg"
            >
              Contact us at 9855027581
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
