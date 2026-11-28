export function pictureSources(path) {
  const base = path.replace(/\.webp$/, '')
  const sizes = [480, 900, 1200]
  return {
    avif: sizes.map((w) => `${base}-${w}.avif ${w}w`).join(', '),
    webp: sizes.map((w) => `${base}-${w}.webp ${w}w`).join(', '),
  }
}

export const imageSizes = '(max-width: 900px) 100vw, 45vw'
