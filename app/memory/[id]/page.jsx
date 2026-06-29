import { notFound } from "next/navigation";
import MemoryPage from "../../../src/components/MemoryPage";
import { constellationOf, starMap } from "../../../src/data/memories";

export function generateStaticParams() {
  return Object.keys(starMap).map((id) => ({ id }));
}

export default async function MemoryRoute({ params }) {
  const { id } = await params;
  const star = starMap[id];
  const constellation = constellationOf[id];

  if (!star || !constellation) {
    notFound();
  }

  return <MemoryPage star={star} constellationName={constellation.name} />;
}
