// /lib/images.ts

export function getFragranceImage(
  nombre: string,
  marca: string,
  size: '600x600' | '800x800' | '1200x800' = '600x600'
): string {
  const query = encodeURIComponent(
    `${marca} ${nombre} perfume fragrance bottle luxury`
  )
  return `https://source.unsplash.com/${size}/?${query}`
}

export function getHeroBackground(tema: string): string {
  const query = encodeURIComponent(
    `perfume luxury editorial ${tema}`
  )
  return `https://source.unsplash.com/1920x1080/?${query}`
}

export function getBrandImage(marca: string): string {
  const query = encodeURIComponent(
    `${marca} perfume brand luxury editorial`
  )
  return `https://source.unsplash.com/1200x800/?${query}`
}
