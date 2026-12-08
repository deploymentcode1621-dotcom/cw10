import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/health-guide", "en");

export default function Page() {
  return <SimpleRoute path="/health-guide" lang="en" />;
}
