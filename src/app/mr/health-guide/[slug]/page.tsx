import type { Metadata } from "next";
import { GuideRoute, guideMeta, guideParams } from "@/routes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = guideParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return guideMeta((await params).slug, "mr");
}

export default async function Page({ params }: Props) {
  return <GuideRoute slug={(await params).slug} lang="mr" />;
}
