import { prisma } from "@/lib/prisma";
import { contactInfo } from "@/lib/site-content";

export interface SiteSettingsData {
  id: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  linkedinUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  showTestimonials: boolean;
}

export const defaultSiteSettings: SiteSettingsData = {
  id: "default",
  email: contactInfo.email,
  phone: contactInfo.phone,
  whatsapp: contactInfo.whatsapp,
  location: contactInfo.location,
  linkedinUrl: "",
  instagramUrl: "",
  facebookUrl: "",
  youtubeUrl: "",
  showTestimonials: true,
};

export async function getSiteSettings(): Promise<SiteSettingsData> {
  try {
    const settings = await prisma.siteSettings.findUnique({
      where: { id: "default" },
    });

    if (!settings) {
      return defaultSiteSettings;
    }

    return {
      id: settings.id,
      email: settings.email || defaultSiteSettings.email,
      phone: settings.phone || defaultSiteSettings.phone,
      whatsapp: settings.whatsapp || settings.phone || defaultSiteSettings.whatsapp,
      location: settings.location || defaultSiteSettings.location,
      linkedinUrl: settings.linkedinUrl || "",
      instagramUrl: settings.instagramUrl || "",
      facebookUrl: settings.facebookUrl || "",
      youtubeUrl: settings.youtubeUrl || "",
      showTestimonials: settings.showTestimonials ?? true,
    };
  } catch (error) {
    // This lookup is optional on the public site. Next.js shows console.error
    // calls as a dev overlay even though we handle the failure below.
    console.warn("Failed to fetch site settings, returning defaults:", error);
    return defaultSiteSettings;
  }
}
