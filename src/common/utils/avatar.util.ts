/**
 * Utility untuk menghasilkan avatar fallback / preset tanpa memerlukan object storage (S3/R2/GCS).
 * Menggunakan layanan gratis seperti DiceBear API dan UI-Avatars.
 */
export function generateDefaultAvatar(seed: string, _fullName?: string): string {
  const safeSeed = encodeURIComponent(seed.trim().toLowerCase());
  // DiceBear bottts style sebagai avatar karakter edukatif yang modern
  return `https://api.dicebear.com/9.x/bottts/svg?seed=${safeSeed}&backgroundColor=b6e3f4,c0aede,d1d4f9`;
}

export function generateInitialsAvatar(name: string): string {
  const safeName = encodeURIComponent(name.trim());
  return `https://ui-avatars.com/api/?name=${safeName}&background=random&color=fff&size=256`;
}

export const PRESET_AVATAR_STYLES = [
  'bottts',
  'adventurer',
  'lorelei',
  'thumbs',
  'notionists',
  'pixel-art',
] as const;

export type PresetAvatarStyle = (typeof PRESET_AVATAR_STYLES)[number];

export function generatePresetAvatar(style: PresetAvatarStyle, seed: string): string {
  const safeSeed = encodeURIComponent(seed.trim());
  return `https://api.dicebear.com/9.x/${style}/svg?seed=${safeSeed}`;
}
