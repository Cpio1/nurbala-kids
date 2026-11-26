import media from "@/generated/media.json";

/** Файлы из public/ — список создаётся автоматически скриптом scripts/media-manifest.mjs. */
export type Photo = { name: string; src: string; width: number; height: number };
export type Video = { name: string; src: string; type: string };
export type DocFile = { name: string; src: string; size: number };
type Logo = { name: string; src: string };

type Manifest = {
  hero: Photo | null;
  hero2Photo: Photo | null;
  heroVideo: Video | null;
  about: Photo | null;
  logo: Logo | null;
  gallery: Photo[];
  documents: DocFile[];
};
const data = media as Manifest;

/** Добавляет basePath (подпапку GitHub Pages) к пути файла из public/. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const heroPhoto = data.hero;
export const hero2Photo = data.hero2Photo;
export const heroVideo = data.heroVideo;
export const aboutPhoto = data.about;
export const logo = data.logo;
export const galleryPhotos = data.gallery;
export const documentFiles = data.documents;

/** Фото из public/images/gallery по имени файла без расширения (например, "image3"). */
export function galleryPhoto(name: string): Photo | null {
  return data.gallery.find((p) => p.name.replace(/\.[^.]+$/, "").toLowerCase() === name.toLowerCase()) ?? null;
}

const pickAll = (names: string[]) => names.map(galleryPhoto).filter((p): p is Photo => p !== null);

/**
 * Распределение реальных фотографий по разделам (по содержанию снимков):
 * • «О нас»   — национальный уголок, холл с казахским ковром, просторный зал, медкабинет;
 * • «Группы»  — игровые комнаты групп;
 * • «Кружки»  — зал айкидо, музыкальный класс, сенсорная комната психолога (индекс — номер кружка в dict.ts).
 * Все фото по-прежнему доступны в «Галерее».
 */
export const aboutPhotos = pickAll(["image9", "image7", "image10", "image8"]);
export const groupPhotos = pickAll(["image2", "image1", "image6"]);
export const clubPhotos: Partial<Record<number, Photo>> = {};
for (const [i, name] of [
  [2, "image5"], // Айкидо — татами и спортивный зал
  [3, "image3"], // Музыка — класс с синтезатором
  [5, "image4"], // Психология — сенсорная комната
] as const) {
  const p = galleryPhoto(name);
  if (p) clubPhotos[i] = p;
}
/** Фотографии первого экрана (main-page и main-page2) — для полноэкранного просмотра. */
export const heroPhotos = [data.hero, data.hero2Photo].filter((p): p is Photo => p !== null);
