import Image from "next/image";

export default function PageHero({ image, title, text }: { image: string; title: string; text?: string }) {
  return (
    <section className="relative h-[72svh] min-h-[520px] overflow-hidden bg-jungle">
      <Image src={image} alt={title} fill priority sizes="100vw" className="hero-drift object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-jungle/90 via-jungle/25 to-jungle/50" />
      <div className="absolute bottom-0 left-0 max-w-3xl px-6 pb-14 text-stone md:px-12 md:pb-20">
        <h1 className="font-display text-5xl leading-[1.05] md:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-lg text-stone/80">{text}</p>}
      </div>
    </section>
  );
}
