import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/about", "en");

export default function Page() {
  return <SimpleRoute path="/about" lang="en" />;
}
