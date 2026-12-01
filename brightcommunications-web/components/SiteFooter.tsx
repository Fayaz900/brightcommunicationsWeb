import Link from "next/link";
import { FloatingContact } from "@/components/FloatingContact";
import { contactInfo, services } from "@/lib/site-content";
import { slugify } from "@/lib/slug";
import type { SiteSettingsData } from "@/lib/site-settings";

export type FooterServiceLink = {
  name: string;
  href: string;
};

const defaultServiceLinks: FooterServiceLink[] = services.map((service) => ({
  name: service.name,
  href: `/services/${slugify(service.name)}`,
}));

export function SiteFooter({
  settings,
  serviceLinks,
}: {
  settings?: SiteSettingsData;
  serviceLinks?: FooterServiceLink[];
}) {
  const activeServices = serviceLinks && serviceLinks.length > 0
    ? serviceLinks
    : defaultServiceLinks;
  const activeContact = {
    email: settings?.email || contactInfo.email,
    phone: settings?.phone || contactInfo.phone,
    location: settings?.location || contactInfo.location,
  };
  const socialLinks = [
    {
      label: "LinkedIn",
      url: settings?.linkedinUrl,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      url: settings?.instagramUrl,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      label: "Facebook",
      url: settings?.facebookUrl,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.63 13.76 6 15.09 6H16.78V3.14C16.49 3.1 15.48 3 14.31 3C11.87 3 10.2 4.49 10.2 7.22V9.6H7.45V12.8H10.2V21H13.5Z" />
        </svg>
      ),
    },
    {
      label: "YouTube",
      url: settings?.youtubeUrl,
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      ),
    },
  ].filter((social) => social.url && /^https?:\/\//i.test(social.url));

  return (
    <footer className="site-footer">
      <FloatingContact phone={settings?.phone} whatsapp={settings?.whatsapp} />
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href="/" className="footer-logo">
              Bright Communications
            </Link>
            <p className="footer-tagline">Good thinking. Bright ideas. Better connections.</p>
          </div>
          <Link href="/contact" className="btn-outline btn-outline--light magnetic-btn">
            Tell Us What You Have In Mind
          </Link>
        </div>

        <div className="footer-columns">
          <div className="footer-about">
            <p>
              An integrated communications agency in Kochi, Kerala, helping
              brands find their voice and make their mark since 1996.
            </p>
          </div>
          <div>
            <p className="footer-col-title">Explore</p>
            <ul className="footer-links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Our Services</Link></li>
              <li><Link href="/portfolio">Our Work</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/portfolio">Case Studies</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-col-title">Services</p>
            <ul className="footer-links">
              {activeServices.map((service) => (
                <li key={`${service.href}-${service.name}`}>
                  <Link href={service.href}>{service.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-col-title">Say hello.</p>
            <ul className="footer-links">
              <li>{activeContact.location}, India</li>
              <li>
                <a href={`mailto:${activeContact.email}`}>{activeContact.email}</a>
              </li>
              <li>
                <a href={`tel:${activeContact.phone.replace(/\s/g, "")}`}>
                  {activeContact.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} Bright Communications. All rights reserved.
          </p>
          {socialLinks.length > 0 && <div className="footer-social">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                className="social-icon"
                aria-label={social.label}
                title={social.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.icon}
              </a>
            ))}
          </div>}
        </div>
      </div>
    </footer>
  );
}
