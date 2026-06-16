import { BusinessShell } from "@/features/business/components";
import { BusinessPosPage } from "@/features/business/components";

export default function PosPage() {
  return (
    <BusinessShell contentClassName="p-0">
      <BusinessPosPage />
    </BusinessShell>
  );
}
