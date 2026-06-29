"use client";

import { useEffect, useMemo, useState } from "react";
import {
  clearMemoryImages,
  deleteMemoryImage,
  getMemoryImages,
  saveMemoryImage,
} from "../data/memoryImages";
import {
  fallbackQuestionSet,
  getMemoryAnswerStorageKey,
  memoryQuestionSets,
} from "../data/memoryPrompts";

function flattenQuestions(questionSet) {
  return [...questionSet.storyQuestions, ...questionSet.photoQuestions];
}

function buildCopyText({ answers, constellationName, images, questionSet, star }) {
  const story = questionSet.storyQuestions
    .map((question) => `${question.label}: ${answers[question.id] || ""}`)
    .join("\n\n");
  const photos = questionSet.photoQuestions
    .map((question) => `${question.label}: ${images[question.id]?.name || "No image uploaded yet"}`)
    .join("\n\n");

  return [
    star.title,
    constellationName ? `Constellation: ${constellationName}` : "",
    star.date ? `Date note: ${star.date}` : "",
    "",
    "Writing target:",
    questionSet.writingNudge,
    "",
    "Story answers:",
    story,
    "",
    "Uploaded pictures:",
    photos,
  ]
    .filter((line, index, lines) => line || lines[index - 1] !== "")
    .join("\n");
}

async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

function ImageUploadSlot({ image, onRemove, onUpload, question, status }) {
  const isSaving = status === "saving";

  function handleChange(event) {
    const file = event.target.files?.[0];
    if (file) onUpload(question.id, file);
    event.target.value = "";
  }

  return (
    <div className={`mqUploadSlot${image ? " hasImage" : ""}`}>
      <label className="mqUploadBox">
        {image ? (
          <img src={image.dataUrl} alt="" className="mqUploadPreview" />
        ) : (
          <span className="mqUploadEmpty">Choose image</span>
        )}
        <input type="file" accept="image/*" disabled={isSaving} onChange={handleChange} />
      </label>

      <div className="mqUploadText">
        <span>{question.label}</span>
        <small>{question.prompt}</small>
        {image && <em>{image.name}</em>}
        {status && status !== "saving" && <strong>{status}</strong>}
      </div>

      <div className="mqUploadButtons">
        <label>
          {image ? "Replace" : isSaving ? "Saving" : "Upload"}
          <input type="file" accept="image/*" disabled={isSaving} onChange={handleChange} />
        </label>
        {image && (
          <button type="button" disabled={isSaving} onClick={() => onRemove(question.id)}>
            Remove
          </button>
        )}
      </div>
    </div>
  );
}

export default function MemoryQuestionnaire({ star, constellationName }) {
  const questionSet = memoryQuestionSets[star.id] || fallbackQuestionSet;
  const storageKey = getMemoryAnswerStorageKey(star.id);
  const questions = useMemo(() => flattenQuestions(questionSet), [questionSet]);
  const [answers, setAnswers] = useState({});
  const [uploadedImages, setUploadedImages] = useState({});
  const [isLoaded, setIsLoaded] = useState(false);
  const [copyState, setCopyState] = useState("idle");
  const [imageStatus, setImageStatus] = useState({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setAnswers(saved ? JSON.parse(saved) : {});
    } catch {
      setAnswers({});
    } finally {
      setIsLoaded(true);
    }
  }, [storageKey]);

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

    loadImages();

    return () => {
      cancelled = true;
    };
  }, [star.id]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(storageKey, JSON.stringify(answers));
  }, [answers, isLoaded, storageKey]);

  const uploadedCount = questionSet.photoQuestions.filter((question) =>
    uploadedImages[question.id]?.dataUrl,
  ).length;
  const storyCount = questionSet.storyQuestions.filter((question) =>
    answers[question.id]?.trim(),
  ).length;
  const answeredCount = storyCount + uploadedCount;
  const progress = Math.round((answeredCount / questions.length) * 100);

  function updateAnswer(questionId, value) {
    setAnswers((current) => ({ ...current, [questionId]: value }));
    setCopyState("idle");
  }

  async function handleImageUpload(slotId, file) {
    setImageStatus((current) => ({ ...current, [slotId]: "saving" }));
    setCopyState("idle");

    try {
      const image = await saveMemoryImage(star.id, slotId, file);
      setUploadedImages((current) => ({ ...current, [slotId]: image }));
      setImageStatus((current) => ({ ...current, [slotId]: "" }));
    } catch (error) {
      setImageStatus((current) => ({
        ...current,
        [slotId]: error.message || "Could not save this image.",
      }));
    }
  }

  async function handleImageRemove(slotId) {
    setImageStatus((current) => ({ ...current, [slotId]: "saving" }));
    await deleteMemoryImage(star.id, slotId);
    setUploadedImages((current) => ({ ...current, [slotId]: null }));
    setImageStatus((current) => ({ ...current, [slotId]: "" }));
    setCopyState("idle");
  }

  async function handleCopy() {
    const text = buildCopyText({
      answers,
      constellationName,
      images: uploadedImages,
      questionSet,
      star,
    });
    await copyToClipboard(text);
    setCopyState("copied");
  }

  async function handleClear() {
    const ok = window.confirm(`Clear your saved answers and images for "${star.title}"?`);
    if (!ok) return;
    setAnswers({});
    await clearMemoryImages(star.id);
    setUploadedImages({});
    setImageStatus({});
    setCopyState("idle");
  }

  return (
    <section className="mqSection" aria-labelledby={`mq-title-${star.id}`}>
      <div className="mqTopline">
        <span>{constellationName}</span>
        <span>{star.date}</span>
      </div>

      <div className="mqHeader">
        <p className="mqEyebrow">Memory maker</p>
        <h2 id={`mq-title-${star.id}`}>{star.title}</h2>
        <p>{questionSet.setup}</p>
      </div>

      <div className="mqProgressRow" aria-label={`${answeredCount} of ${questions.length} prompts answered`}>
        <div className="mqProgressTrack">
          <span style={{ width: `${progress}%` }} />
        </div>
        <span>{answeredCount}/{questions.length}</span>
      </div>

      <div className="mqNudge">
        <span>Writing target</span>
        <p>{questionSet.writingNudge}</p>
      </div>

      <div className="mqColumns">
        <div className="mqColumn">
          <h3>Story clues</h3>
          {questionSet.storyQuestions.map((question, index) => (
            <label className="mqField" key={question.id}>
              <span>{index + 1}. {question.label}</span>
              <small>{question.prompt}</small>
              <textarea
                value={answers[question.id] || ""}
                onChange={(event) => updateAnswer(question.id, event.target.value)}
                placeholder="Write messy. Future-you can make it poetic."
              />
            </label>
          ))}
        </div>

        <div className="mqColumn">
          <h3>Picture uploads</h3>
          {questionSet.photoQuestions.map((question, index) => (
            <ImageUploadSlot
              image={uploadedImages[question.id]}
              key={question.id}
              onRemove={handleImageRemove}
              onUpload={handleImageUpload}
              question={{ ...question, label: `${index + 1}. ${question.label}` }}
              status={imageStatus[question.id]}
            />
          ))}
        </div>
      </div>

      <div className="mqActions">
        <button type="button" className="mqPrimary" onClick={handleCopy}>
          {copyState === "copied" ? "Copied" : "Copy this memory"}
        </button>
        <button type="button" className="mqGhost" onClick={handleClear}>
          Clear
        </button>
        <p>Saved in this browser while you work.</p>
      </div>
    </section>
  );
}
