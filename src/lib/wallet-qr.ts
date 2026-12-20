/**
 * Wallet apps often encode an address as a payment link, such as
 * "ethereum:0xabc...@1?value=1" or "tron:TXyz...?amount=5".
 * Returns only the address part.
 */
export function extractWalletAddress(raw: string): string {
  const withoutScheme = raw.trim().replace(/^[a-zA-Z][a-zA-Z0-9+.-]*:(?!\/\/)/, "");
  const end = withoutScheme.search(/[?@/]/);
  return (end === -1 ? withoutScheme : withoutScheme.slice(0, end)).trim();
}
