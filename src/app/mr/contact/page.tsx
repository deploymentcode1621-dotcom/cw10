import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/contact", "mr");

export default function Page() {
  return <SimpleRoute path="/contact" lang="mr" />;
}
