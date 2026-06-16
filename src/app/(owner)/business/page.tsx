import { BusinessShell } from "@/features/business/components";
import { BusinessHomePage } from "@/features/business/components";

export default function BusinessPage() {
  return (
    <BusinessShell>
      <BusinessHomePage />
    </BusinessShell>
  );
}
