import { SiteNav } from "@/components/navigation/SiteNav";
import { ThankYouClient } from "@/components/checkout/ThankYouClient";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getOrder(id: string) {
  try {
    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) return null;
    return {
      id: order.id,
      name: order.name,
      whatsapp: order.whatsapp,
      total: order.total,
      status: order.status,
    };
  } catch (err) {
    console.error("[thank-you] fetch error:", err);
    return null;
  }
}

export default async function ThankYouPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const order = await getOrder(orderId);

  return (
    <>
      <SiteNav />
      <ThankYouClient order={order} />
    </>
  );
}