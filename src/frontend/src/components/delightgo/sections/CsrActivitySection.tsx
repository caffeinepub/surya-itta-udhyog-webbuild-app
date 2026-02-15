import { Heart, GraduationCap, TreePine, Users } from 'lucide-react';

const activities = [
  {
    icon: Heart,
    title: 'Community Support',
    description: 'Supporting local communities through various welfare programs and initiatives.',
  },
  {
    icon: GraduationCap,
    title: 'Education Programs',
    description: 'Providing educational support and scholarships to deserving students in the region.',
  },
  {
    icon: TreePine,
    title: 'Environmental Care',
    description: 'Committed to sustainable manufacturing practices and environmental conservation.',
  },
  {
    icon: Users,
    title: 'Employee Welfare',
    description: 'Ensuring the well-being and development of our workforce and their families.',
  },
];

export function CsrActivitySection() {
  return (
    <section id="csr" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              CSR Activities
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Committed to giving back to society and making a positive impact in our community.
            </p>
          </div>

          {/* Activities Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {activities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-border text-center"
                >
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {activity.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Additional Content */}
          <div className="mt-12 bg-card rounded-xl p-8 shadow-lg border border-border">
            <p className="text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
              At SURYA ITTA UDHYOG, we believe in responsible business practices that benefit
              not just our company, but the entire community. Our CSR initiatives focus on
              education, environmental sustainability, and social welfare, ensuring that our
              success contributes to the betterment of society.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
