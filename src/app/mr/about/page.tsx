import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/about", "mr");

export default function Page() {
  return <SimpleRoute path="/about" lang="mr" />;
}
