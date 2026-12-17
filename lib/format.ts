import { siteConfig } from "@/config/site";

/** Formats a price using the currency settings in config/site.ts */
export function formatPrice(value: number): string {
  const { symbol, position, decimals } = siteConfig.currency;
  const amount = value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return position === "before" ? `${symbol}${amount}` : `${amount} ${symbol}`;
}

/** "13:30" -> "1:30 pm" */
export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function formatHours(opens: string, closes: string): string {
  if (!opens || !closes) return "Closed";
  return `${formatTime(opens)} – ${formatTime(closes)}`;
}

export function fullAddress(): string {
  const a = siteConfig.address;
  return [a.street, a.city, [a.region, a.postalCode].filter(Boolean).join(" ")].filter(Boolean).join(", ");
}

export function mapEmbedUrl(): string {
  return (
    siteConfig.address.mapEmbedUrl ||
    `https://www.google.com/maps?q=${encodeURIComponent(`${siteConfig.name}, ${fullAddress()}`)}&output=embed`
  );
}

export function mapLink(): string {
  return (
    siteConfig.address.mapLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${siteConfig.name}, ${fullAddress()}`)}`
  );
}

export function whatsappLink(): string | null {
  const { whatsapp, whatsappMessage } = siteConfig.contact;
  if (!whatsapp) return null;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
}
