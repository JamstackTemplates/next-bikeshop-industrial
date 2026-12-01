// Map links and embed helpers. None require an API key or account.

export function mapEmbedUrl(query: string, zoom = 16): string {
  // `!` separates fields in the pb parameter, so it must be escaped inside the query.
  const place = encodeURIComponent(query).replace(/%20/g, '+').replace(/!/g, '%21');
  return `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${place}!6i${zoom}`;
}

export function mapSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function mapDirectionsUrl(query: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

export function osmSearchUrl(query: string): string {
  return `https://www.openstreetmap.org/search?query=${encodeURIComponent(query)}`;
}
