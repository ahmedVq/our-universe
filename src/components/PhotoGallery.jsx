"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Starfield from "./Starfield";

export default function PhotoGallery({ photos }) {
  const router = useRouter();
  const [selectedConstellation, setSelectedConstellation] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);

  const constellations = useMemo(() => {
    return ["All", ...Array.from(new Set(photos.map((photo) => photo.constellation)))];
  }, [photos]);

  const visiblePhotos = useMemo(() => {
    if (selectedConstellation === "All") return photos;
    return photos.filter((photo) => photo.constellation === selectedConstellation);
  }, [photos, selectedConstellation]);

  const activePhoto = activeIndex === null ? null : visiblePhotos[activeIndex];

  useEffect(() => {
    setActiveIndex(null);
  }, [selectedConstellation]);

  useEffect(() => {
    if (!activePhoto) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") moveActive(1);
      if (event.key === "ArrowLeft") moveActive(-1);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhoto, visiblePhotos.length]);

  function backToSky() {
    sessionStorage.setItem("sky_entered", "1");
    router.push("/");
  }

  function moveActive(direction) {
    if (!visiblePhotos.length) return;
    setActiveIndex((current) => {
      const safeCurrent = current === null ? 0 : current;
      return (safeCurrent + direction + visiblePhotos.length) % visiblePhotos.length;
    });
  }

  return (
    <div className="galleryWrap">
      <Starfield dim />
      <div className="galleryGlow galleryGlowOne" />
      <div className="galleryGlow galleryGlowTwo" />

      <main className="galleryScroll">
        <div className="galleryContent">
          <button type="button" className="galleryBack" onClick={backToSky}>Back to our sky</button>

          <header className="galleryHero">
            <p>every little proof</p>
            <h1>Photo Observatory</h1>
            <span>all the pieces of us, gathered in one quiet room</span>
          </header>

          <div className="galleryControls" aria-label="Photo filters">
            {constellations.map((constellation) => (
              <button
                type="button"
                key={constellation}
                className={selectedConstellation === constellation ? "active" : ""}
                onClick={() => setSelectedConstellation(constellation)}
              >
                {constellation}
              </button>
            ))}
          </div>

          {visiblePhotos.length > 0 ? (
            <section className="galleryWall" aria-label="All photos">
              {visiblePhotos.map((photo, index) => (
                <button
                  type="button"
                  key={photo.id}
                  className={`galleryTile tileTone${index % 5}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open ${photo.title} photo`}
                >
                  <img src={photo.src} alt="" />
                  <span className="galleryTileCaption">
                    <strong>{photo.title}</strong>
                    <em>{photo.constellation}</em>
                  </span>
                </button>
              ))}
            </section>
          ) : (
            <section className="galleryEmpty">
              <h2>No photos here yet</h2>
              <p>Drop images into public/photos and they will appear in this room.</p>
            </section>
          )}
        </div>
      </main>

      {activePhoto && (
        <div className="galleryViewer" role="dialog" aria-modal="true" aria-label={`${activePhoto.title} photo`} onClick={() => setActiveIndex(null)}>
          <button type="button" className="galleryViewerClose" onClick={(event) => { event.stopPropagation(); setActiveIndex(null); }} aria-label="Close photo">
            <span aria-hidden="true">&times;</span>
          </button>
          {visiblePhotos.length > 1 && (
            <button type="button" className="galleryViewerNav previous" onClick={(event) => { event.stopPropagation(); moveActive(-1); }} aria-label="Previous photo">
              <span aria-hidden="true">&lsaquo;</span>
            </button>
          )}
          <div className="galleryViewerFrame" onClick={(event) => event.stopPropagation()}>
            <img src={activePhoto.src} alt="" />
            <div className="galleryViewerText">
              <strong>{activePhoto.title}</strong>
              <span>{activePhoto.constellation}</span>
              <small>{activeIndex + 1} / {visiblePhotos.length}</small>
            </div>
          </div>
          {visiblePhotos.length > 1 && (
            <button type="button" className="galleryViewerNav next" onClick={(event) => { event.stopPropagation(); moveActive(1); }} aria-label="Next photo">
              <span aria-hidden="true">&rsaquo;</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
