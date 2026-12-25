import Image from "next/image";

const photos = [
  { src: "/img/ainight-coding.webp", alt: "Ahmed coding at the AI Night Challenge", tilt: "-rotate-6 left-0 top-6" },
  { src: "/img/codeitup-team.webp", alt: "Ahmed and two teammates holding the CodeItUp 6.0 first winner prize board", tilt: "rotate-5 right-0 top-10" },
  // Last in the list, so it sits on top and is never covered.
  { src: "/img/orange-pair.webp", alt: "Ahmed and a teammate at their table at the Orange AI Hackathon", tilt: "left-1/2 top-0 -translate-x-1/2 rotate-1" },
];

// Phones only: the photos of the desktop intro, fanned out under the hero text.
export function PhotoFan() {
  return (
    <div className="relative mt-12 h-[300px] md:hidden">
      {photos.map((p) => (
        <div key={p.src} className={`absolute aspect-[3/4] w-[54%] overflow-hidden border border-line bg-surface shadow-2xl ${p.tilt}`}>
          <Image src={p.src} alt={p.alt} fill sizes="55vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}
