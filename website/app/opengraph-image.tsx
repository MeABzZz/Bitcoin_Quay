import {
  ogContentType,
  ogSize,
  renderLocalizedOgImage,
} from "@/lib/og-image";

export const alt =
  "Bitcoin Quay — Open-source compliance controls for sovereign Bitcoin behind institutional walls";
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderLocalizedOgImage("en");
}