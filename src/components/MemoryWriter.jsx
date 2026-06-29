"use client";

import { useEffect, useMemo, useState } from "react";
import { getMemoryImages } from "../data/memoryImages";
import { constellations } from "../data/memories";
import {
  fallbackQuestionSet,
  getMemoryAnswerStorageKey,
  memoryQuestionSets,
} from "../data/memoryPrompts";
import MemoryQuestionnaire from "./MemoryQuestionnaire";
import Starfield from "./Starfield";

function getEntries() {
  return constellations.flatMap((constellation) =>
    constellation.stars.map((star) => ({ constellation, star })),
  );
}

function readSavedAnswers(memoryId) {
  try {
    const saved = localStorage.getItem(getMemoryAnswerStorageKey(memoryId));
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

async function formatMemoryAnswers(entry) {
  const questionSet = memoryQuestionSets[entry.star.id] || fallbackQuestionSet;
  const answers = readSavedAnswers(entry.star.id);
  const images = await getMemoryImages(entry.star.id);
  const story = questionSet.storyQuestions
    .map((question) => `${question.label}: ${answers[question.id] || ""}`)
    .join("\n\n");
  const photos = questionSet.photoQuestions
    .map((question) => `${question.label}: ${images[question.id]?.name || "No image uploaded yet"}`)
    .join("\n\n");

  return [
    `# ${entry.star.title}`,
    `Constellation: ${entry.constellation.name}`,
    `Date note: ${entry.star.date}`,
    "",
    "Story answers:",
    story,
    "",
    "Uploaded pictures:",
    photos,
  ].join("\n");
}

async function copyText(text) {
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

export default function MemoryWriter() {
  const entries = useMemo(() => getEntries(), []);
  const [activeId, setActiveId] = useState(entries[0]?.star.id);
  const [allCopyState, setAllCopyState] = useState("idle");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("memory");
    if (requested && entries.some((entry) => entry.star.id === requested)) {
      setActiveId(requested);
    }
  }, [entries]);

  const activeEntry =
    entries.find((entry) => entry.star.id === activeId) || entries[0];
  const activeIndex = entries.findIndex((entry) => entry.star.id === activeEntry.star.id);

  function selectMemory(memoryId) {
    setActiveId(memoryId);
    setAllCopyState("idle");
    const url = new URL(window.location.href);
    url.searchParams.set("memory", memoryId);
    window.history.replaceState(null, "", url);
  }

  async function copyAllAnswers() {
    const blocks = await Promise.all(entries.map(formatMemoryAnswers));
    const text = blocks.join("\n\n---\n\n");
    await copyText(text);
    setAllCopyState("copied");
  }

  function goToOffset(offset) {
    const next = entries[activeIndex + offset];
    if (next) selectMemory(next.star.id);
  }

  return (
    <div className="writerWrap">
      <Starfield dim />
      <div className="writerGlow writerGlowOne" />
      <div className="writerGlow writerGlowTwo" />

      <aside className="writerSidebar">
        <a className="writerBack" href="/">Back to sky</a>
        <div className="writerBrand">
          <span>Our Universe</span>
          <h1>Memory workshop</h1>
          <p>Answer in scraps. The pretty paragraphs come after the truth is on the page.</p>
        </div>

        <nav className="writerNav" aria-label="Memories">
          {constellations.map((constellation) => (
            <div className="writerNavGroup" key={constellation.id}>
              <p>{constellation.name}</p>
              {constellation.stars.map((star) => (
                <button
                  type="button"
                  className={star.id === activeEntry.star.id ? "active" : ""}
                  key={star.id}
                  onClick={() => selectMemory(star.id)}
                >
                  <span>{star.title}</span>
                </button>
              ))}
            </div>
          ))}
        </nav>

        <button type="button" className="writerCopyAll" onClick={copyAllAnswers}>
          {allCopyState === "copied" ? "All answers copied" : "Copy all answers"}
        </button>
      </aside>

      <main className="writerMain">
        <div className="writerPager">
          <button type="button" onClick={() => goToOffset(-1)} disabled={activeIndex <= 0}>
            Previous
          </button>
          <span>{activeIndex + 1} of {entries.length}</span>
          <button
            type="button"
            onClick={() => goToOffset(1)}
            disabled={activeIndex >= entries.length - 1}
          >
            Next
          </button>
        </div>

        <MemoryQuestionnaire
          key={activeEntry.star.id}
          star={activeEntry.star}
          constellationName={activeEntry.constellation.name}
        />
      </main>
    </div>
  );
}
