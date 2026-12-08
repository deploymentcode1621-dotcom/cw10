import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/contact", "en");

export default function Page() {
  return <SimpleRoute path="/contact" lang="en" />;
}
