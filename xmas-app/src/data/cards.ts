import a380Img from '../assets/a380.jpg';
import dobsImg from '../assets/dobs.JPG';
import pinguineImg from '../assets/pinguine.jpg';
import polarlichtImg from '../assets/polarlicht.jpg';
import rochenImg from '../assets/rochen.jpg';

export type ActionCardAssetName =
  | 'a380.jpg'
  | 'dobs.JPG'
  | 'pinguine.jpg'
  | 'polarlicht.jpg'
  | 'rochen.jpg';

export interface ActionCard {
  readonly id: string;
  readonly order: number;
  readonly imageName: ActionCardAssetName;
  readonly imageSrc: string;
  readonly imagePosition?: string;
  readonly imageFit?: 'cover' | 'contain';
  readonly frontTitle: string;
  readonly frontHint: string;
  readonly backTitle: string;
  readonly description: string;
  readonly motifLabel: string;
}

/**
 * Zentrale Pflege aller 5 Aktionskarten.
 * Jede Karte ist eindeutig über `imageName` mit der Datei in `src/assets/` verknüpft,
 * sodass Texte jederzeit gezielt pro Bild angepasst werden können.
 */
export const ACTION_CARDS: readonly ActionCard[] = [
  {
    id: 'card-a380',
    order: 1,
    imageName: 'a380.jpg',
    imageSrc: a380Img,
    imagePosition: 'center center',
    frontTitle: 'Card I',
    frontHint: 'Platzhalter',
    backTitle: 'Platzhalter',
    description: 'Platzhalter',
    motifLabel: 'Card I',
  },
  {
    id: 'card-dobs',
    order: 2,
    imageName: 'dobs.JPG',
    imageSrc: dobsImg,
    imagePosition: 'center center',
    imageFit: 'contain',
    frontTitle: 'Card II',
    frontHint: 'Platzhalter',
    backTitle: 'Platzhalter',
    description: 'Platzhalter',
    motifLabel: 'Card II',
  },
  {
    id: 'card-pinguine',
    order: 3,
    imageName: 'pinguine.jpg',
    imageSrc: pinguineImg,
    imagePosition: 'center 20%',
    frontTitle: 'Card III',
    frontHint: 'Platzhalter',
    backTitle: 'Platzhalter',
    description: 'Platzhalter',
    motifLabel: 'Card III',
  },
  {
    id: 'card-polarlicht',
    order: 4,
    imageName: 'polarlicht.jpg',
    imageSrc: polarlichtImg,
    imagePosition: 'center center',
    frontTitle: 'Card IV',
    frontHint: 'Platzhalter',
    backTitle: 'Platzhalter',
    description: 'Platzhalter',
    motifLabel: 'Card IV',
  },
  {
    id: 'card-rochen',
    order: 5,
    imageName: 'rochen.jpg',
    imageSrc: rochenImg,
    imagePosition: 'center center',
    frontTitle: 'Card V',
    frontHint: 'Platzhalter',
    backTitle: 'Platzhalter',
    description: 'Platzhalter',
    motifLabel: 'Card V',
  },
] as const;
