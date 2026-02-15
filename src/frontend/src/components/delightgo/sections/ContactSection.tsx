import { MapPin, Phone, Mail, User, Calendar, FileText } from 'lucide-react';

const companyDetails = [
  {
    icon: FileText,
    title: 'VAT Number',
    content: '301579449',
  },
  {
    icon: MapPin,
    title: 'Address',
    content: 'Vageshwari TitraunaParsagadhi',
  },
  {
    icon: Calendar,
    title: 'Effective Registration Date',
    content: '2060.09.09',
  },
  {
    icon: User,
    title: 'Owner',
    content: 'SINGHASAN SHAH TELI',
  },
  {
    icon: Phone,
    title: 'Phone',
    content: '9855027581',
    link: 'tel:9855027581',
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'SURYAITTA@GMAIL.COM',
    link: 'mailto:SURYAITTA@GMAIL.COM',
  },
  {
    icon: User,
    title: 'Accountant',
    content: 'Shyam Mandal',
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Contact & Company Details
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Get in touch with us for orders, inquiries, or any assistance you need.
            </p>
          </div>

          {/* Company Details Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {companyDetails.map((detail, index) => {
              const Icon = detail.icon;
              const content = detail.link ? (
                <a
                  href={detail.link}
                  className="text-lg font-semibold text-primary hover:underline"
                >
                  {detail.content}
                </a>
              ) : (
                <p className="text-lg font-semibold text-foreground">{detail.content}</p>
              );

              return (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 shadow-lg border border-border"
                >
                  <div className="flex gap-4">
                    <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground mb-1 text-sm">
                        {detail.title}
                      </h4>
                      {content}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Map Placeholder */}
          <div className="bg-card rounded-xl overflow-hidden shadow-lg border border-border">
            <div className="aspect-video flex items-center justify-center bg-muted">
              <div className="text-center p-8">
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Visit us at Vageshwari TitraunaParsagadhi
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
