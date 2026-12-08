import { HomeRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/", "mr");

export default function Page() {
  return <HomeRoute lang="mr" />;
}
