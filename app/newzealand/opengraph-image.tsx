import { createCountdownPreview, previewSize } from "../countdown-preview";
import { newZealandCountdownConfig } from "./countdown-config";

export const alt = `${newZealandCountdownConfig.title} — countdown`;
export const size = previewSize;
export const contentType = "image/png";
export const dynamic = "force-dynamic";

export default function OpenGraphImage() {
  return createCountdownPreview(newZealandCountdownConfig);
}
