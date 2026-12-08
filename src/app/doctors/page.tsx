import { DoctorsRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/doctors", "en");

export default function Page() {
  return <DoctorsRoute lang="en" />;
}
