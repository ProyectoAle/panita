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

export const HERO_IMAGES = [
  'https://i.pinimg.com/736x/b2/3e/c6/b23ec60f3a0fa9e15997c4967e54172a.jpg',
  'https://i.pinimg.com/1200x/60/3b/c4/603bc4a0e7d59a65b2bd884116495191.jpg',
  'https://i.pinimg.com/736x/e8/44/65/e844653139482f328ca64a6aadde421b.jpg',
  'https://i.pinimg.com/1200x/b0/16/40/b016407e99debf0bdc0136d339751f44.jpg',
  'https://i.pinimg.com/1200x/24/52/c0/2452c09a3c9a824f58c7219beda8206a.jpg',
  'https://i.pinimg.com/1200x/c7/00/ca/c700cac684c4ab948226abcbc21e5189.jpg',
  'https://i.pinimg.com/736x/0c/2f/2c/0c2f2c1edeb11135a67a51546198bc0b.jpg',
  'https://i.pinimg.com/736x/c4/45/79/c44579398c11986a98303bc64540a42b.jpg',
  'https://i.pinimg.com/1200x/10/2d/de/102dde1845d50d82d6bdcc569d33edb6.jpg',
  'https://i.pinimg.com/1200x/57/06/7b/57067b2e0fff5d82e264883096bbc66b.jpg',
  'https://i.pinimg.com/736x/13/75/4c/13754ce57b9bcf0c4bbe754194dbb7c1.jpg',
  'https://i.pinimg.com/736x/ae/d6/7a/aed67ac45065a850af86064f034140e6.jpg'
]

export function getBrandImage(marca: string): string {
  const query = encodeURIComponent(
    `${marca} perfume brand luxury editorial`
  )
  return `https://source.unsplash.com/1200x800/?${query}`
}
