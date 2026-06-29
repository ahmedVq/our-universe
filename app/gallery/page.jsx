import fs from "fs";
import path from "path";
import PhotoGallery from "../../src/components/PhotoGallery";
import { constellations } from "../../src/data/memories";

export const metadata = {
  title: "Photo Observatory",
  description: "A quiet place for every photo in our universe.",
};

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);

function getPhotoNotes() {
  const notes = new Map();

  constellations.forEach((constellation, constellationIndex) => {
    constellation.stars.forEach((star, memoryIndex) => {
      (star.images || []).forEach((src, imageIndex) => {
        notes.set(src, {
          title: star.title,
          constellation: constellation.name,
          memoryId: star.id,
          order: constellationIndex * 100 + memoryIndex * 10 + imageIndex,
        });
      });
    });
  });

  return notes;
}

function getPhotos() {
  const photosDir = path.join(process.cwd(), "public", "photos");
  const notes = getPhotoNotes();

  if (!fs.existsSync(photosDir)) {
    return [];
  }

  return fs.readdirSync(photosDir)
    .filter((name) => IMAGE_EXTENSIONS.has(path.extname(name).toLowerCase()))
    .map((name, index) => {
      const src = `/photos/${name}`;
      const note = notes.get(src);

      return {
        id: name,
        src,
        fileName: name,
        title: note?.title || "Loose star",
        constellation: note?.constellation || "The Photo Room",
        memoryId: note?.memoryId || null,
        order: note?.order ?? 9000 + index,
      };
    })
    .sort((a, b) => a.order - b.order || a.fileName.localeCompare(b.fileName));
}

export default function GalleryRoute() {
  return <PhotoGallery photos={getPhotos()} />;
}
