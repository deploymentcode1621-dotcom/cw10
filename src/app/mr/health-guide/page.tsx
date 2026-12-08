import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/health-guide", "mr");

export default function Page() {
  return <SimpleRoute path="/health-guide" lang="mr" />;
}
