"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PHOTO_SLOT_IDS, getMemoryImages } from "../data/memoryImages";
import Starfield from "./Starfield";

function PhotoSlot({ src, label, kind, onOpen }) {
  if (src) {
    const Wrap = kind === "feature" ? "mpFeature" : "mpSlot";
    return (
      <button type="button" className={`${Wrap} mpPhotoButton`} onClick={onOpen} aria-label="Open this photo full screen">
        <img src={src} alt="" className="mpImg" />
      </button>
    );
  }
  const cls = kind === "feature" ? "mpFeature mpPlaceholder" : "mpSlot mpPlaceholder";
  return (
    <div className={cls}>
      <span>{label}</span>
    </div>
  );
}

function SongKeepsake() {
  const bars = [28, 46, 68, 38, 76, 54, 34, 62, 82, 44, 58, 30];

  return (
    <div className="songKeepsake" aria-label="Pyramids, ten minutes, parked near your house">
      <div className="songRecord" aria-hidden="true">
        <div className="songRecordLabel">
          <span>Pyramids</span>
          <small>10:00</small>
        </div>
      </div>
      <div className="songWaveWrap">
        <div className="songWave" aria-hidden="true">
          {bars.map((height, index) => (
            <span key={index} style={{ "--h": `${height}px`, "--d": `${index * 0.08}s` }} />
          ))}
        </div>
        <p>parked near your house / ten minutes / not once did I want it to end</p>
      </div>
    </div>
  );
}

function formatTimeLeft(ms) {
  const totalMinutes = Math.max(0, Math.ceil(ms / 60000));
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

function getUnlockTime(value) {
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? null : time;
}

function formatUnlockLabel(time) {
  if (time === null) return "the morning";

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(time);
}

function MorningUnlock({ note }) {
  const [now, setNow] = useState(null);
  const [previewUnlocked, setPreviewUnlocked] = useState(false);
  const [previewClueCount, setPreviewClueCount] = useState(null);
  const unlockTime = getUnlockTime(note.unlockAt);
  const hasStagedPreview = previewClueCount !== null;
  const isUnlocked = previewUnlocked || hasStagedPreview || (now !== null && unlockTime !== null && now >= unlockTime);
  const unlockLabel = formatUnlockLabel(unlockTime);
  const remainingLabel = now !== null && unlockTime !== null ? formatTimeLeft(unlockTime - now) : "...";
  const eyebrowLabel = previewUnlocked
    ? "private preview"
    : hasStagedPreview
      ? `private clue preview: ${previewClueCount} open`
      : "opened for the morning";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const clueParam = params.get("previewClue");
    const clueCount = Number.parseInt(clueParam || "", 10);
    const maxClues = note.hints?.length ?? 0;

    setNow(Date.now());
    setPreviewUnlocked(params.get("previewMorning") === "1");
    setPreviewClueCount(Number.isInteger(clueCount) ? Math.min(Math.max(clueCount, 0), maxClues) : null);
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, [note.hints?.length]);

  if (!isUnlocked) {
    return (
      <section className="morningLock locked" aria-label="Locked morning note">
        <div className="morningSeal" aria-hidden="true">✦</div>
        <p className="morningEyebrow">sealed until morning</p>
        <h2>{note.lockedTitle}</h2>
        <p>{note.lockedText}</p>
        <span>opens {unlockLabel} · {remainingLabel} left</span>
      </section>
    );
  }

  return (
      <section className="morningLock revealed" aria-label={note.title}>
        <div className="morningSeal" aria-hidden="true">✦</div>
      <p className="morningEyebrow">{eyebrowLabel}</p>
      <h2>{note.title}</h2>
      {note.paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      {note.hints?.length > 0 && (
        <div className="morningHints" aria-label="Four hints for the day">
          {note.hints.map((hint, index) => {
            const hintUnlockTime = getUnlockTime(hint.unlockAt);
            const isHintUnlocked = previewUnlocked || index < (previewClueCount ?? 0) || hintUnlockTime === null || (now !== null && now >= hintUnlockTime);
            const hintUnlockLabel = formatUnlockLabel(hintUnlockTime);
            const hintRemainingLabel = now !== null && hintUnlockTime !== null ? formatTimeLeft(hintUnlockTime - now) : "...";

            return (
              <article key={hint.label} className={`morningHintCard ${isHintUnlocked ? "hintOpen" : "hintLocked"}`}>
                <span>{hint.label}</span>
                {isHintUnlocked ? (
                  <p>{hint.text}</p>
                ) : (
                  <>
                    <p className="morningHintLockedText">Still sealed. This crumb wakes up at {hintUnlockLabel}.</p>
                    <small>{hintRemainingLabel} left</small>
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default function MemoryPage({ star, constellationName }) {
  const router = useRouter();
  const [revealed, setRevealed] = useState(false);
  const [uploadedImages, setUploadedImages] = useState({});
  const [viewerIndex, setViewerIndex] = useState(null);
  const isFinale = star.id === "s16";
  const isSong = star.id === "s8";
  const isDodo = star.id === "s14";
  const baseImages = star.images || [];
  const imgs = PHOTO_SLOT_IDS.map((slotId, index) => uploadedImages[slotId]?.dataUrl || baseImages[index]);
  const visibleImages = imgs.map((src, index) => ({ src, index })).filter((image) => Boolean(image.src));
  const activePhoto = visibleImages.find((image) => image.index === viewerIndex);
  const activePhotoPosition = activePhoto ? visibleImages.findIndex((image) => image.index === activePhoto.index) : -1;
  const hasUploadedImages = imgs.some(Boolean);
  const showGallery = !isFinale || hasUploadedImages;

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 80);
    window.scrollTo && window.scrollTo(0, 0);
    setViewerIndex(null);
    return () => clearTimeout(t);
  }, [star.id]);

  useEffect(() => {
    let cancelled = false;

    async function loadImages() {
      try {
        const images = await getMemoryImages(star.id);
        if (!cancelled) setUploadedImages(images);
      } catch {
        if (!cancelled) setUploadedImages({});
      }
    }

    function handleImageChange(event) {
      if (event.detail?.memoryId === star.id) loadImages();
    }

    loadImages();
    window.addEventListener("memory-images-changed", handleImageChange);

    return () => {
      cancelled = true;
      window.removeEventListener("memory-images-changed", handleImageChange);
    };
  }, [star.id]);

  useEffect(() => {
    if (viewerIndex === null) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") setViewerIndex(null);
      if (event.key === "ArrowRight") moveViewer(1);
      if (event.key === "ArrowLeft") moveViewer(-1);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewerIndex, visibleImages]);

  function moveViewer(direction) {
    if (visibleImages.length < 2) return;
    setViewerIndex((current) => {
      const currentPosition = visibleImages.findIndex((image) => image.index === current);
      const safePosition = currentPosition === -1 ? 0 : currentPosition;
      const nextPosition = (safePosition + direction + visibleImages.length) % visibleImages.length;
      return visibleImages[nextPosition].index;
    });
  }

  function backToSky() {
    sessionStorage.setItem("sky_entered", "1");
    router.push("/");
  }

  return (
    <div className={`mpWrap${isFinale ? " finale" : ""}${isSong ? " songMemory" : ""}${isDodo ? " dodoMemory" : ""}`}>
      <Starfield dim />
      <div className="mpNebula" style={{ width: 720, height: 520, background: "radial-gradient(circle, rgba(120,55,70,0.16), transparent 70%)", top: "2%", left: "52%" }} />
      <div className="mpNebula" style={{ width: 520, height: 400, background: "radial-gradient(circle, rgba(60,40,95,0.14), transparent 70%)", top: "52%", left: "0%" }} />
      <div className="mpNebula" style={{ width: 420, height: 320, background: "radial-gradient(circle, rgba(150,95,55,0.1), transparent 70%)", top: "72%", left: "66%" }} />

      <div className="mpFlash" style={{ opacity: revealed ? 0 : 1 }} />

      <div className="mpScroll">
        <div className="mpContent">
          <button className="mpBack" onClick={backToSky}>← Back to our sky</button>

          <div className="mpHero">
            <p className="mpConstellation">{constellationName}</p>
            <p className="mpDate">{star.date}</p>
            <h1 className="mpTitle">{star.title}</h1>
            <div className="mpDivider">
              <span className="mpDividerLine" />
              <span className="mpDividerStar">✦</span>
              <span className="mpDividerLine" />
            </div>
          </div>

          {showGallery && (
            <div className={`mpGallery${star.imageFit === "contain" ? " fitContain" : ""}`}>
              <PhotoSlot src={imgs[0]} kind="feature" label="upload the favourite photo in the memory workshop" onOpen={() => setViewerIndex(0)} />
              {(imgs.length > 1 || imgs.length === 0) && (
                <div className="mpRow">
                  <PhotoSlot src={imgs[1]} label="second photo" onOpen={() => setViewerIndex(1)} />
                  <PhotoSlot src={imgs[2]} label="third photo" onOpen={() => setViewerIndex(2)} />
                </div>
              )}
            </div>
          )}

          {isSong && <SongKeepsake />}
          {isDodo && <div className="dodoDetail" aria-hidden="true"><span>dodo</span></div>}

          <div className="mpBody">
            {star.paragraphs.map((para, i) => (
              <p key={i} className={`mpParagraph${i === 0 && !isFinale ? " lead" : ""}`}>{para}</p>
            ))}
          </div>

          {isFinale && star.morningUnlock && <MorningUnlock note={star.morningUnlock} />}
          {isFinale && <div className="mpSign">always, in every version of this,<br/>all my love &amp; all my stars — me</div>}

          <div className="mpFooter"><span>✦</span><span>✦</span><span>✦</span></div>
        </div>
      </div>

      {activePhoto && (
        <div className="photoViewer" role="dialog" aria-modal="true" aria-label={`${star.title} photo`} onClick={() => setViewerIndex(null)}>
          <button type="button" className="photoViewerClose" onClick={(event) => { event.stopPropagation(); setViewerIndex(null); }} aria-label="Close photo viewer">
            <span aria-hidden="true">&times;</span>
          </button>
          {visibleImages.length > 1 && (
            <button type="button" className="photoViewerNav previous" onClick={(event) => { event.stopPropagation(); moveViewer(-1); }} aria-label="Previous photo">
              <span aria-hidden="true">&lsaquo;</span>
            </button>
          )}
          <div className="photoViewerFrame" onClick={(event) => event.stopPropagation()}>
            <img src={activePhoto.src} alt="" className="photoViewerImg" />
          </div>
          {visibleImages.length > 1 && (
            <button type="button" className="photoViewerNav next" onClick={(event) => { event.stopPropagation(); moveViewer(1); }} aria-label="Next photo">
              <span aria-hidden="true">&rsaquo;</span>
            </button>
          )}
          {visibleImages.length > 1 && (
            <div className="photoViewerCount">{activePhotoPosition + 1} / {visibleImages.length}</div>
          )}
        </div>
      )}
    </div>
  );
}
