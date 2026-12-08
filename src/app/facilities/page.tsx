import { SimpleRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/facilities", "en");

export default function Page() {
  return <SimpleRoute path="/facilities" lang="en" />;
}
