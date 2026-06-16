import { BusinessShell } from "@/features/business/components";
import { BusinessProductsPage } from "@/features/business/components";

export default function ProductsPage() {
  return (
    <BusinessShell>
      <BusinessProductsPage />
    </BusinessShell>
  );
}
