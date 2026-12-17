import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Storefront } from "@/components/storefront";
import { STORES } from "@/data/stores";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return STORES.map(({ slug }) => ({ slug }));
}

async function find({ params }: Props) {
  const { slug } = await params;
  return STORES.find((store) => store.slug === slug);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const store = await find(props);
  return {
    title: `${store?.name} | Huddle Merch demo store`,
    description: "A demo of an online merch store made with Huddle Merch.",
    robots: { index: false },
  };
}

export default async function StorePage(props: Props) {
  const store = await find(props);
  if (!store) notFound();
  return <Storefront store={store} />;
}
