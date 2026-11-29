import { Instagram, Facebook, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '@/assets/logo-alanis.png';
import { EditableText } from '@/components/cms/EditableText';
import { EditableLink } from '@/components/cms/EditableLink';
import { useCMS } from '@/contexts/CMSContext';

const QUICK_LINKS = [
  { key: 'about', label: 'About Us', href: '/about' },
  { key: 'services', label: 'Services', href: '/services' },
  { key: 'extensions', label: 'Extensions', href: '/extensions' },
  { key: 'hairloss', label: 'Hair Loss Solutions', href: '/hair-loss' },
  { key: 'contact', label: 'Contact', href: '/contact' },
];

const LINK_CLASS = 'block font-body text-sm text-primary-foreground/50 hover:text-accent transition-colors';

export function SalonFooter() {
  const { content, isEditing } = useCMS();
  const phoneText = content.global?.phone ?? '713-524-2610';
  const phoneHref = `tel:${String(phoneText).replace(/[^\d+]/g, '')}`;

  return (
    <footer className="bg-charcoal py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <img src={logo} alt="Alanís Salon & Spa" className="h-24 mb-6 brightness-0 invert" />
            <EditableText
              section="footer"
              field="tagline"
              as="p"
              className="font-body text-sm text-primary-foreground/50 leading-relaxed max-w-xs"
              defaultText="Houston's premiere hair extension salon. 25+ years of artistry, innovation, and personalized care."
            />
          </div>

          {/* Quick Links */}
          <div>
            <EditableText section="footer" field="links_title" as="h4" className="font-display text-lg text-primary-foreground/90 mb-4" defaultText="Quick Links" />
            <div className="space-y-2">
              {QUICK_LINKS.map((link) =>
                isEditing ? (
                  <span key={link.key} className={LINK_CLASS}>
                    <EditableText section="footer" field={`link_${link.key}`} as="span" defaultText={link.label} />
                  </span>
                ) : (
                  <Link key={link.key} to={link.href} className={LINK_CLASS}>
                    {content.footer?.[`link_${link.key}`] ?? link.label}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <EditableText section="footer" field="contact_title" as="h4" className="font-display text-lg text-primary-foreground/90 mb-4" defaultText="Contact" />
            <div className="space-y-3">
              <a
                href={isEditing ? undefined : phoneHref}
                className="flex items-center gap-2 font-body text-sm text-primary-foreground/50 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                <EditableText section="global" field="phone" as="span" defaultText="713-524-2610" />
              </a>
              <div className="flex items-center gap-2 font-body text-sm text-primary-foreground/50">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <EditableText section="footer" field="address" as="span" defaultText="Houston, TX — Near Downtown, Montrose & River Oaks" />
              </div>
              <div className="flex gap-3 pt-2">
                <EditableLink
                  section="footer"
                  field="instagram_url"
                  defaultHref="https://www.instagram.com/alanissalon"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent/30 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-primary-foreground/70" />
                </EditableLink>
                <EditableLink
                  section="footer"
                  field="facebook_url"
                  defaultHref="https://www.facebook.com/alanissalondayspa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent/30 transition-colors"
                >
                  <Facebook className="w-4 h-4 text-primary-foreground/70" />
                </EditableLink>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <p className="font-body text-xs text-primary-foreground/30">
            © {new Date().getFullYear()}{' '}
            <EditableText section="footer" field="copyright" as="span" defaultText="Alanís Salon & Spa. All rights reserved." />
          </p>
        </div>
      </div>
    </footer>
  );
}
