export type Artwork = {
  title: string;
  medium: string;
  year: string;
  note: string;
  src: string;
  width: number;
  height: number;
  color: string;
};

export const artworks: Artwork[] = [
  {
    title: "Bug-eyed colour portrait",
    medium: "Crayon, marker and pencil",
    year: "",
    note: "A bright portrait surrounded by insects and loose colour.",
    src: "/art/colorful-bug-portrait.png",
    width: 496,
    height: 696,
    color: "#ed6d8e",
  },
  {
    title: "Graphite portrait study",
    medium: "Pencil on paper",
    year: "",
    note: "A shaded portrait study, built up with soft graphite.",
    src: "/art/pencil-portrait.png",
    width: 1280,
    height: 1560,
    color: "#827d74",
  },
  {
    title: "Frog character doodles",
    medium: "Character illustration",
    year: "",
    note: "A playful little frog design carried around on a phone case.",
    src: "/art/character-sketches.png",
    width: 910,
    height: 642,
    color: "#85a95e",
  },
  {
    title: "A wall full of sketches",
    medium: "Sketchbook studies",
    year: "",
    note: "Portraits, characters and small experiments gathered together.",
    src: "/art/sketch-wall.png",
    width: 684,
    height: 496,
    color: "#b99166",
  },
  {
    title: "Ballpoint portraits",
    medium: "Pen on paper",
    year: "",
    note: "A page of expressive faces drawn in pen and coloured ink.",
    src: "/art/pen-portraits.png",
    width: 1610,
    height: 1614,
    color: "#435c9e",
  },
  {
    title: "Painting a mural",
    medium: "Wall mural",
    year: "",
    note: "A large-scale painting in progress, made brushstroke by brushstroke.",
    src: "/art/mural-painting.png",
    width: 1530,
    height: 1560,
    color: "#4b89a4",
  },
  {
    title: "Wildlife mural",
    medium: "Wall mural",
    year: "",
    note: "Colourful birds and wildlife painted across a neighbourhood wall.",
    src: "/art/wildlife-mural.png",
    width: 1536,
    height: 1180,
    color: "#db8157",
  },
];
