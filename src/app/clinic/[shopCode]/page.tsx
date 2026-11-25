import { Suspense } from "react";
import { notFound } from "next/navigation";
import ClinicLanding from "@/components/clinic/ClinicLanding";
import { shops } from "@/lib/data/shops";

interface PageProps {
  params: Promise<{ shopCode: string }>;
}

async function ClinicContent({ params }: PageProps) {
  const { shopCode } = await params;

  const shop = shops.find(
    (item) => item.shopCode === shopCode
  );

  if (!shop || !shop.isActive) {
    notFound();
  }

  return <ClinicLanding shop={shop} />;
}
// d

export default function ClinicPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="p-8">Loading clinic...</div>}>
      <ClinicContent params={params} />
    </Suspense>
  );
}