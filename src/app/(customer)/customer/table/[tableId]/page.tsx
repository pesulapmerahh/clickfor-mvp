import { CustomerOrderDemo } from "@/features/customer/components";

export default async function CustomerTablePage({
  params,
}: {
  params: Promise<{ tableId: string }>;
}) {
  const { tableId } = await params;

  return <CustomerOrderDemo tableId={tableId} />;
}
