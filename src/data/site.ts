export const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/simulations", label: "Simulations" },
  { to: "/contact", label: "Contact Us" },
  { to: "/facilitator", label: "Facilitator Portal" },
] as const;

/** Contact page deep links — each pre-selects the enquiry type. */
export const contactLinks = {
  trial: "/contact?type=trial", // UniSim Lite access request
  institutional: "/contact?type=institutional", // UniSim Enterprise
  general: "/contact?type=general",
} as const;

// Placeholder contact details — replace with the real ones.
export const contactInfo = {
  email: "hello@mastersustainability.com",
  phone: "+91 00000 00000",
  location: "India · sessions run online worldwide",
};
