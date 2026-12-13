import { createOgImage, ogSize } from "../lib/og-image";

export const alt = "Munk Tech | Digital Platforms & SaaS Solutions";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage("en");
}
