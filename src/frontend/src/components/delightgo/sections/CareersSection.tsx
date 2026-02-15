import { Briefcase, Users, TrendingUp } from 'lucide-react';

export function CareersSection() {
  return (
    <section id="careers" className="py-20 md:py-32 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Careers
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Join our team and be part of a growing organization committed to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-card rounded-xl p-6 shadow-lg border border-border text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Briefcase className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                Growth Opportunities
              </h3>
              <p className="text-muted-foreground text-sm">
                Advance your career with training and development programs.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-lg border border-border text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                Team Environment
              </h3>
              <p className="text-muted-foreground text-sm">
                Work with dedicated professionals in a supportive atmosphere.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-lg border border-border text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                Competitive Benefits
              </h3>
              <p className="text-muted-foreground text-sm">
                Enjoy fair compensation and employee welfare programs.
              </p>
            </div>
          </div>

          {/* Career Interest */}
          <div className="bg-card rounded-xl p-8 shadow-lg border border-border max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4 text-center">
              Interested in Joining Us?
            </h3>
            <p className="text-muted-foreground text-center mb-6">
              We're always looking for talented individuals to join our team. Whether you're
              experienced in manufacturing, sales, or administration, we'd love to hear from you.
            </p>
            <div className="text-center space-y-2">
              <p className="text-foreground font-semibold">Contact us:</p>
              <a
                href="tel:9855027581"
                className="inline-block text-primary hover:underline font-semibold text-lg"
              >
                9855027581
              </a>
              <span className="block text-muted-foreground">or</span>
              <a
                href="mailto:SURYAITTA@GMAIL.COM"
                className="inline-block text-primary hover:underline font-semibold"
              >
                SURYAITTA@GMAIL.COM
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
