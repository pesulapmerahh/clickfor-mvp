import { BusinessShell } from "@/features/business/components";
import { BusinessTaxesPage } from "@/features/business/components";

export default function TaxesPage() {
  return (
    <BusinessShell>
      <BusinessTaxesPage />
    </BusinessShell>
  );
}
