import { createOgImage, ogSize } from "../lib/og-image";

export const alt = "Munk Tech | Digitale platforme og SaaS-løsninger";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createOgImage("da");
}
