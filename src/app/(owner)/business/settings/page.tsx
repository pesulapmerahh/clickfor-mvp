import { BusinessShell } from "@/features/business/components";
import { BusinessSettingsPage } from "@/features/business/components";

export default function SettingsPage() {
  return (
    <BusinessShell>
      <BusinessSettingsPage />
    </BusinessShell>
  );
}
