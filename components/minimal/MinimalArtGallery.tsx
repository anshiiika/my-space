import Image from "next/image";
import { artworks } from "@/data/artworks";

export default function MinimalArtGallery() {
  return (
    <section className="minimal-section minimal-art" id="art" aria-labelledby="art-title">
      <div className="minimal-section-heading">
        <p className="minimal-kicker">my side hobby</p>
        <h2 id="art-title">A little art, a lot of colour.</h2>
        <p>Sketchbook portraits, character doodles, and murals when I get the chance. I make these just for the joy of making them.</p>
      </div>
      <div className="minimal-art-grid">
        {artworks.map((artwork) => (
          <figure className="minimal-artwork" key={artwork.src}>
            <Image
              src={artwork.src}
              alt={`${artwork.title} — ${artwork.medium}`}
              width={artwork.width}
              height={artwork.height}
              sizes="(max-width: 700px) 90vw, (max-width: 1000px) 43vw, 300px"
              unoptimized
              loading="eager"
            />
            <figcaption>
              <span>{artwork.title}</span>
              <small>{artwork.medium}</small>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
