import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';

export function FooterSection() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'surya-itta-udhyog'
  );

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/generated/surya-itta-logo.dim_512x512.png"
                  alt="SURYA ITTA UDHYOG logo"
                  className="h-12 w-12 object-contain"
                />
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-primary">SURYA ITTA UDHYOG</span>
                  <span className="text-xs text-muted-foreground">Quality Brick Manufacturing</span>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Building the foundation of your dreams with No. 1 quality bricks.
                Trusted by contractors and builders across the region.
              </p>
              <div className="space-y-2 text-sm">
                <p className="text-muted-foreground">
                  <a href="tel:9855027581" className="text-primary hover:underline font-semibold">
                    9855027581
                  </a>
                </p>
                <p className="text-muted-foreground">
                  <a href="mailto:SURYAITTA@GMAIL.COM" className="text-primary hover:underline">
                    SURYAITTA@GMAIL.COM
                  </a>
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {['About', 'Products', 'Orders', 'Payments', 'Contact'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => {
                        const element = document.querySelector(`#${item.toLowerCase()}`);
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
                      className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Info */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company Info</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <strong className="text-foreground">VAT:</strong> 301579449
                </li>
                <li>
                  <strong className="text-foreground">Owner:</strong> SINGHASAN SHAH TELI
                </li>
                <li>
                  <strong className="text-foreground">Location:</strong> Vageshwari TitraunaParsagadhi
                </li>
              </ul>
              <div className="mt-6">
                <h4 className="font-semibold text-foreground mb-3 text-sm">Follow Us</h4>
                <div className="flex gap-3">
                  <a
                    href="#"
                    aria-label="Facebook"
                    className="bg-accent hover:bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <SiFacebook className="h-5 w-5 text-primary" />
                  </a>
                  <a
                    href="#"
                    aria-label="Instagram"
                    className="bg-accent hover:bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <SiInstagram className="h-5 w-5 text-primary" />
                  </a>
                  <a
                    href="#"
                    aria-label="X (Twitter)"
                    className="bg-accent hover:bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <SiX className="h-5 w-5 text-primary" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} SURYA ITTA UDHYOG. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with{' '}
              <span className="text-primary" aria-label="love">
                ❤️
              </span>{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
