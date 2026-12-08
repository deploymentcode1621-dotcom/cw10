import { HomeRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/", "en");

export default function Page() {
  return <HomeRoute lang="en" />;
}
