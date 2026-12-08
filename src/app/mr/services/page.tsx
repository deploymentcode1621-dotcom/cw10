import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/services", "mr");

export default function Page() {
  return <SimpleRoute path="/services" lang="mr" />;
}
