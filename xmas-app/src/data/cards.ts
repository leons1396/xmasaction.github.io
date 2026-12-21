import a380Img from "../assets/a380.jpg";
import dobsImg from "../assets/dobs.JPG";
import pinguineImg from "../assets/pinguine.jpg";
import polarlichtImg from "../assets/polarlicht.jpg";
import rochenImg from "../assets/rochen.jpg";

export type ActionCardAssetName =
  | "a380.jpg"
  | "dobs.JPG"
  | "pinguine.jpg"
  | "polarlicht.jpg"
  | "rochen.jpg";

export interface ActionCard {
  readonly id: string;
  readonly order: number;
  readonly imageName: ActionCardAssetName;
  readonly imageSrc: string;
  readonly imagePosition?: string;
  readonly imageFit?: "cover" | "contain";
  readonly frontTitle: string;
  readonly frontHint: string;
  readonly backTitle: string;
  readonly description: string;
  readonly motifLabel: string;
  readonly backHeader?: string;
  readonly backCaption?: string;
}

/**
 * Zentrale Pflege aller 5 Aktionskarten.
 * Jede Karte ist eindeutig über `imageName` mit der Datei in `src/assets/` verknüpft,
 * sodass Texte jederzeit gezielt pro Bild angepasst werden können.
 */
export const ACTION_CARDS: readonly ActionCard[] = [
  {
    id: "card-a380",
    order: 1,
    imageName: "a380.jpg",
    imageSrc: a380Img,
    imagePosition: "center center",
    frontTitle: "Card I",
    frontHint: "Ausflug",
    backTitle: "Einen Ausflug zu zweit",
    description:
      "Wir zwei machen einen Ausflug, wo immer du auch hin möchtest. Ob an den Chiemsee, in die Berge oder eine andere Stadt besuchen. Sag mir einfach wohin du möchtest und ich kümmere mich um den Rest.",
    motifLabel: "Einfach Raus",
  },
  {
    id: "card-dobs",
    order: 2,
    imageName: "dobs.JPG",
    imageSrc: dobsImg,
    imagePosition: "center center",
    imageFit: "contain",
    frontTitle: "Card II",
    frontHint: "Herunterkommen",
    backTitle: "Disney Filmeabend",
    description:
      "Wir machen einen gemütlichen Disney Filmeabend. Mit allem was dazu gehört. Snacks, Tee und mit einem Film deiner Wahl. Ich besorge die Snacks und You name the date!",
    motifLabel: "Herunterkommen",
  },
  {
    id: "card-pinguine",
    order: 3,
    imageName: "pinguine.jpg",
    imageSrc: pinguineImg,
    imagePosition: "center 20%",
    frontTitle: "Card III",
    frontHint: "Genießen",
    backTitle: "Luigiii LaLalalaa",
    description:
      "Wir sind schon einmal vor der Pizzeria gewesen haben aber leider keinen Platz bekommen. Dieses mal werde ich uns rechzeitig einen Tisch reservieren. Sag mir nur wann:\nhttps://rosso-millemiglia.de/\nP.S: Fabienne und Jens können gerne mit, wenn du möchtest.",
    motifLabel: "Genießen",
  },
  {
    id: "card-polarlicht",
    order: 4,
    imageName: "polarlicht.jpg",
    imageSrc: polarlichtImg,
    imagePosition: "center center",
    frontTitle: "Card IV",
    frontHint: "Unendlichkeit",
    backTitle: "ESO Supernova Planetarium",
    description:
      "Wir waren zwar schon ein paar mal dort, aber den Nachthimmel zu beobachten ist immer wieder faszinierend. Hier geht es direkt zum Programm:\nhttps://supernova.eso.org/germany/programme/calendar/?nolang",
    motifLabel: "Unendlichkeit",
  },
  {
    id: "card-rochen",
    order: 5,
    imageName: "rochen.jpg",
    imageSrc: rochenImg,
    imagePosition: "center center",
    frontTitle: "Card V",
    frontHint: "Untertauchen",
    backTitle: "Sea Life München",
    description:
      "Wir besuchen das Sea Life in München und bringen die Unterwasserwelt zu uns. Lass uns direkt einen Termin buchen:\nhttps://www.tiqets.com/de/tickets-sea-life-munchen-l167293/?utm_source=google&utm_medium=cpc&utm_campaign=22476596044&utm_content=178793272775&gad_source=1&gad_campaignid=22476596044&gbraid=0AAAAADevz7U4WtNxX94Y_aewfA0-SafuR&gclid=CjwKCAiAuaPZBhBXEiwAYNuvurlYVKU_kaVnRv5mwwYzCZDQ_t5-hQt85_fM2oI8veKLU7AS4PrYpxoCH3cQAvD_BwE&selected_date=2027-01-08",
    motifLabel: "Flipper der Fisch",
  },
] as const;
