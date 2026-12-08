import type { Metadata } from "next";
import { ServiceRoute, serviceMeta, serviceParams } from "@/routes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = serviceParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return serviceMeta((await params).slug, "mr");
}

export default async function Page({ params }: Props) {
  return <ServiceRoute slug={(await params).slug} lang="mr" />;
}
