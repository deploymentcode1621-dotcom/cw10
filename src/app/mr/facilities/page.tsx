import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/facilities", "mr");

export default function Page() {
  return <SimpleRoute path="/facilities" lang="mr" />;
}
