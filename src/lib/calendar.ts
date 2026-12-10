const query = (v: { mapsQuery?: string; name?: string; address: string }) =>
  v.mapsQuery ?? `${v.name ?? ''} ${v.address}`.trim();

export const mapsEmbedUrl = (v: Parameters<typeof query>[0]) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query(v))}&z=15&output=embed`;

export const mapsDirectionsUrl = (v: Parameters<typeof query>[0]) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query(v))}`;
