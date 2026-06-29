"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Intro from "./Intro";
import Starfield from "./Starfield";
import Universe from "./Universe";

export default function SkyApp() {
  const router = useRouter();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("sky_entered")) {
      setEntered(true);
    }
  }, []);

  const enterSky = useCallback(() => {
    sessionStorage.setItem("sky_entered", "1");
    setEntered(true);
  }, []);

  const openMemory = useCallback(
    (id) => {
      sessionStorage.setItem("sky_entered", "1");
      router.push(`/memory/${id}`);
    },
    [router],
  );

  const openGallery = useCallback(() => {
    sessionStorage.setItem("sky_entered", "1");
    router.push("/gallery");
  }, [router]);

  return (
    <>
      <Starfield />
      <Intro hidden={entered} onEnter={enterSky} />
      <Universe visible={entered} onOpenMemory={openMemory} />
      <button type="button" className={`skyGalleryLink${entered ? " visible" : ""}`} onClick={openGallery}>
        photo observatory
      </button>
    </>
  );
}
