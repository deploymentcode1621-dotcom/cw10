import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/services", "en");

export default function Page() {
  return <SimpleRoute path="/services" lang="en" />;
}
