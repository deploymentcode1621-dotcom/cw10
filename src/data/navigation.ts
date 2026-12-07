import { bi, type Bi } from "./bi";
import { services } from "./services";
import { guides } from "./guides";

export interface NavItem {
  label: Bi;
  href: string;
  children?: { label: Bi; href: string; emergency?: boolean }[];
}

export const navItems: NavItem[] = [
  { label: bi("Home", "मुख्यपृष्ठ"), href: "/" },
  { label: bi("About", "आमच्याबद्दल"), href: "/about" },
  {
    label: bi("Services", "सेवा"),
    href: "/services",
    children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
  {
    label: bi("Health Guide", "आरोग्य मार्गदर्शन"),
    href: "/health-guide",
    children: guides.map((g) => ({ label: g.nav, href: `/health-guide/${g.slug}`, emergency: g.emergency })),
  },
  { label: bi("Doctors", "डॉक्टर"), href: "/doctors" },
  { label: bi("Facilities", "सुविधा"), href: "/facilities" },
  { label: bi("Gallery", "गॅलरी"), href: "/gallery" },
  { label: bi("Contact", "संपर्क"), href: "/contact" },
];
