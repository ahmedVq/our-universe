export const PHOTO_SLOT_IDS = ["heroPhoto", "detailPhoto", "symbolPhoto"];

const DB_NAME = "our-universe-memory-images";
const DB_VERSION = 1;
const STORE_NAME = "images";
let dbPromise;

function getSlotKey(memoryId, slotId) {
  return `${memoryId}:${slotId}`;
}

function canUseIndexedDb() {
  return typeof window !== "undefined" && "indexedDB" in window;
}

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function openDb() {
  if (!canUseIndexedDb()) {
    return Promise.reject(new Error("Image uploads need a modern browser."));
  }

  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "key" });
        }
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  return dbPromise;
}

function readBlobAsDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function optimizeImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      const maxEdge = 1800;
      const scale = Math.min(1, maxEdge / Math.max(image.width, image.height));
      const width = Math.max(1, Math.round(image.width * scale));
      const height = Math.max(1, Math.round(image.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(image, 0, 0, width, height);
      URL.revokeObjectURL(objectUrl);

      canvas.toBlob(
        async (blob) => {
          try {
            if (!blob) {
              resolve(await readBlobAsDataUrl(file));
              return;
            }
            resolve(await readBlobAsDataUrl(blob));
          } catch (error) {
            reject(error);
          }
        },
        "image/jpeg",
        0.86,
      );
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("I could not read that image. Try a JPG, PNG, or WebP."));
    };

    image.src = objectUrl;
  });
}

function notifyImageChange(memoryId) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("memory-images-changed", { detail: { memoryId } }));
}

export async function getMemoryImages(memoryId) {
  const db = await openDb();
  const transaction = db.transaction(STORE_NAME, "readonly");
  const store = transaction.objectStore(STORE_NAME);
  const entries = await Promise.all(
    PHOTO_SLOT_IDS.map((slotId) => requestToPromise(store.get(getSlotKey(memoryId, slotId)))),
  );

  return Object.fromEntries(
    PHOTO_SLOT_IDS.map((slotId, index) => [slotId, entries[index] || null]),
  );
}

export async function saveMemoryImage(memoryId, slotId, file) {
  if (!file?.type?.startsWith("image/")) {
    throw new Error("Please choose an image file.");
  }

  const db = await openDb();
  const dataUrl = await optimizeImage(file);
  const image = {
    key: getSlotKey(memoryId, slotId),
    memoryId,
    slotId,
    dataUrl,
    name: file.name,
    type: "image/jpeg",
    originalType: file.type,
    originalSize: file.size,
    updatedAt: Date.now(),
  };

  const transaction = db.transaction(STORE_NAME, "readwrite");
  await requestToPromise(transaction.objectStore(STORE_NAME).put(image));
  notifyImageChange(memoryId);
  return image;
}

export async function deleteMemoryImage(memoryId, slotId) {
  const db = await openDb();
  const transaction = db.transaction(STORE_NAME, "readwrite");
  await requestToPromise(transaction.objectStore(STORE_NAME).delete(getSlotKey(memoryId, slotId)));
  notifyImageChange(memoryId);
}

export async function clearMemoryImages(memoryId) {
  const db = await openDb();
  const transaction = db.transaction(STORE_NAME, "readwrite");
  const store = transaction.objectStore(STORE_NAME);
  await Promise.all(
    PHOTO_SLOT_IDS.map((slotId) => requestToPromise(store.delete(getSlotKey(memoryId, slotId)))),
  );
  notifyImageChange(memoryId);
}
