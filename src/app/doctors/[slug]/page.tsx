import type { Metadata } from "next";
import { DoctorRoute, doctorMeta, doctorParams } from "@/routes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = doctorParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return doctorMeta((await params).slug, "en");
}

export default async function Page({ params }: Props) {
  return <DoctorRoute slug={(await params).slug} lang="en" />;
}
