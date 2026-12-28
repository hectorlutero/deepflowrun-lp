/** Fotos de banco com licença comercial, só de ambiente. Origem de cada uma: FOTOS.md, nesta pasta. */
const files = {
  abertura: { widths: [800, 1200, 1800], ratio: [1800, 1081] },
  piso: { widths: [480, 800], ratio: [800, 643] },
  pintura: { widths: [480, 800], ratio: [800, 804] },
  armarios: { widths: [480, 800], ratio: [800, 521] },
  revestimento: { widths: [480, 800], ratio: [800, 549] },
  dia: { widths: [800, 1400], ratio: [800, 889] },
  pronto: { widths: [800, 1400, 2000], ratio: [2000, 1173] },
} as const;

export type PhotoName = keyof typeof files;

export function Photo({ name, alt, sizes, first = false }: { name: PhotoName; alt: string; sizes: string; first?: boolean }) {
  const { widths, ratio } = files[name];
  const url = (width: number) => `/lead-engine/${name}-${width}.webp`;
  return (
    <img
      src={url(widths[widths.length - 1])}
      srcSet={widths.map((width) => `${url(width)} ${width}w`).join(", ")}
      sizes={sizes}
      width={ratio[0] * 100}
      height={ratio[1] * 100}
      alt={alt}
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : "auto"}
      decoding={first ? "sync" : "async"}
    />
  );
}
