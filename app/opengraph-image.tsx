import { countdownConfig } from "./countdown-config";
import { createCountdownPreview, previewSize } from "./countdown-preview";

export const alt = `${countdownConfig.title} — countdown`;
export const size = previewSize;
export const contentType = "image/png";
export const dynamic = "force-dynamic";

export default function OpenGraphImage() {
  return createCountdownPreview(countdownConfig);
}
