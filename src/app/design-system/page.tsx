import { DesignSystemPreview } from "@/components/brand/DesignSystemPreview";
import { formatNepalDateTime } from "@/lib/utils";

export default function DesignSystemPage() {
  const formattedDate = `${formatNepalDateTime(new Date(), "en")} · Kathmandu (NST)`;
  return <DesignSystemPreview formattedDate={formattedDate} />;
}
