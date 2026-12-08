import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/gallery", "mr");

export default function Page() {
  return <SimpleRoute path="/gallery" lang="mr" />;
}
