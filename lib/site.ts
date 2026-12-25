/** Store details shown across the site. Change them here only. */
export const site = {
  name: "Creator Store",
  /** International format, digits only. TODO: replace the placeholder number. */
  whatsapp: "9779800000000",
  phoneDisplay: "+977 9800000000",
  email: "creatorstore@gmail.com",
  address: "Kathmandu, Nepal",
  /** Flat delivery charge in NPR. */
  shipping: 100,
  /**
   * Product images are stock photos and illustrations, so product pages say so.
   * Set to false once every image shows the item you actually sell.
   */
  exampleImages: true,
};

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
