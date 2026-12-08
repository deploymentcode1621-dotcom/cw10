import { DoctorsRoute, staticMeta } from "@/routes";

export const metadata = staticMeta("/doctors", "mr");

export default function Page() {
  return <DoctorsRoute lang="mr" />;
}
