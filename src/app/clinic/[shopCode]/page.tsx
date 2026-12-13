import { Suspense } from "react";
import { notFound } from "next/navigation";

import ClinicLanding from "@/components/clinic/ClinicLanding";
import { getMedicalShopById } from "@/services/medical-shop.service";

interface PageProps {
  params: Promise<{ shopCode: string }>;
}

async function ClinicContent({ params }: PageProps) {
  const { shopCode } = await params;

  try {
    const result = await getMedicalShopById(shopCode);

    const shop = result.data;

    if (!shop || !shop.isActive) {
      notFound();
    }

    return <ClinicLanding shop={shop} />;
  } catch {
    notFound();
  }
}

export default function ClinicPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="p-8">Loading clinic...</div>}>
      <ClinicContent params={params} />
    </Suspense>
  );
}