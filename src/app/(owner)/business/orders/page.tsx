import { BusinessShell } from "@/features/business/components";
import { BusinessOrdersPage } from "@/features/business/components";

export default function OrdersPage() {
  return (
    <BusinessShell>
      <BusinessOrdersPage />
    </BusinessShell>
  );
}
