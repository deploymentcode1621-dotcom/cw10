import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/gallery", "en");

export default function Page() {
  return <SimpleRoute path="/gallery" lang="en" />;
}
