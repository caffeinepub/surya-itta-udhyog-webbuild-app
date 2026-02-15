import { Target, Eye } from 'lucide-react';

export function VisionMissionSection() {
  return (
    <section id="vision-mission" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Vision & Mission
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Eye className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading brick manufacturer in the region, recognized for our
                unwavering commitment to quality, innovation, and sustainability. We envision
                a future where every construction project is built on the foundation of our
                superior products, contributing to stronger and more durable structures
                across communities.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To manufacture and deliver No. 1 quality bricks that exceed industry standards
                while maintaining competitive pricing. We are committed to serving our customers
                with integrity, ensuring timely delivery, and continuously improving our
                manufacturing processes to meet the evolving needs of the construction industry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
