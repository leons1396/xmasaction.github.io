import type { ActionCardAssetName } from '../../data/cards';

export interface CardBackTone {
  readonly isDarkBody: boolean;
  readonly headingColor: string;
  readonly textColor: string;
  readonly mutedColor: string;
  readonly confirmBg: string;
  readonly confirmBorder: string;
  readonly confirmAccent: string;
  readonly confirmTitleColor: string;
  readonly primaryBtnBg: string;
  readonly primaryBtnHover: string;
  readonly primaryBtnColor?: string;
  readonly primaryBtnShadow: string;
  readonly secondaryBtnBorder: string;
  readonly secondaryBtnColor: string;
  readonly redeemedBg: string;
  readonly redeemedBorder: string;
  readonly redeemedText: string;
}

export const CARD_BACK_TONES: Record<ActionCardAssetName, CardBackTone> = {
  'a380.jpg': {
    isDarkBody: false,
    headingColor: '#05164D',
    textColor: '#1F2D52',
    mutedColor: '#4E5B7D',
    confirmBg: 'rgba(5, 22, 77, 0.04)',
    confirmBorder: 'rgba(5, 22, 77, 0.22)',
    confirmAccent: '#05164D',
    confirmTitleColor: '#05164D',
    primaryBtnBg: 'linear-gradient(135deg, #FFAD00 0%, #F09C00 100%)',
    primaryBtnHover: 'linear-gradient(135deg, #FFBE33 0%, #FFAD00 100%)',
    primaryBtnColor: '#05164D',
    primaryBtnShadow: '0 8px 20px rgba(255, 173, 0, 0.34)',
    secondaryBtnBorder: 'rgba(5, 22, 77, 0.28)',
    secondaryBtnColor: '#05164D',
    redeemedBg: 'rgba(5, 22, 77, 0.07)',
    redeemedBorder: 'rgba(5, 22, 77, 0.26)',
    redeemedText: '#05164D',
  },
  'dobs.JPG': {
    isDarkBody: false,
    headingColor: '#4e161d',
    textColor: '#3f282a',
    mutedColor: '#6e4c4f',
    confirmBg: 'rgba(158, 35, 52, 0.07)',
    confirmBorder: 'rgba(158, 35, 52, 0.28)',
    confirmAccent: '#9e2334',
    confirmTitleColor: '#6e1420',
    primaryBtnBg: 'linear-gradient(135deg, #a82436 0%, #7b1624 100%)',
    primaryBtnHover: 'linear-gradient(135deg, #be2d41 0%, #8e1a2a 100%)',
    primaryBtnShadow: '0 8px 20px rgba(158, 35, 52, 0.35)',
    secondaryBtnBorder: 'rgba(78, 22, 29, 0.28)',
    secondaryBtnColor: '#4e161d',
    redeemedBg: 'rgba(45, 112, 74, 0.12)',
    redeemedBorder: 'rgba(45, 112, 74, 0.35)',
    redeemedText: '#1b4a30',
  },
  'pinguine.jpg': {
    isDarkBody: false,
    headingColor: '#0e2d3d',
    textColor: '#214557',
    mutedColor: '#486b7d',
    confirmBg: 'rgba(18, 72, 97, 0.07)',
    confirmBorder: 'rgba(34, 114, 145, 0.34)',
    confirmAccent: '#9e2334',
    confirmTitleColor: '#0e2d3d',
    primaryBtnBg: 'linear-gradient(135deg, #1b5c78 0%, #103a4d 100%)',
    primaryBtnHover: 'linear-gradient(135deg, #226f90 0%, #164b63 100%)',
    primaryBtnShadow: '0 8px 20px rgba(16, 58, 77, 0.34)',
    secondaryBtnBorder: 'rgba(14, 45, 61, 0.28)',
    secondaryBtnColor: '#0e2d3d',
    redeemedBg: 'rgba(33, 128, 108, 0.12)',
    redeemedBorder: 'rgba(33, 128, 108, 0.36)',
    redeemedText: '#124e41',
  },
  'polarlicht.jpg': {
    isDarkBody: true,
    headingColor: '#f7e1a0',
    textColor: '#e7efe9',
    mutedColor: 'rgba(231, 239, 233, 0.72)',
    confirmBg: 'rgba(217, 181, 99, 0.09)',
    confirmBorder: 'rgba(217, 181, 99, 0.42)',
    confirmAccent: '#e6c36c',
    confirmTitleColor: '#f7e1a0',
    primaryBtnBg: 'linear-gradient(135deg, #d9b563 0%, #a9812e 100%)',
    primaryBtnHover: 'linear-gradient(135deg, #ebd089 0%, #be943b 100%)',
    primaryBtnShadow: '0 8px 22px rgba(217, 181, 99, 0.32)',
    secondaryBtnBorder: 'rgba(247, 225, 160, 0.34)',
    secondaryBtnColor: '#f7e1a0',
    redeemedBg: 'rgba(89, 169, 123, 0.16)',
    redeemedBorder: 'rgba(122, 214, 162, 0.42)',
    redeemedText: '#b9f0cf',
  },
  'rochen.jpg': {
    isDarkBody: false,
    headingColor: '#133528',
    textColor: '#273b31',
    mutedColor: '#56645a',
    confirmBg: 'rgba(19, 53, 40, 0.07)',
    confirmBorder: 'rgba(181, 138, 56, 0.48)',
    confirmAccent: '#8e1b2c',
    confirmTitleColor: '#133528',
    primaryBtnBg: 'linear-gradient(135deg, #1b4d39 0%, #103224 100%)',
    primaryBtnHover: 'linear-gradient(135deg, #24634a 0%, #154230 100%)',
    primaryBtnShadow: '0 8px 20px rgba(16, 50, 36, 0.35)',
    secondaryBtnBorder: 'rgba(19, 53, 40, 0.28)',
    secondaryBtnColor: '#133528',
    redeemedBg: 'rgba(46, 125, 82, 0.13)',
    redeemedBorder: 'rgba(46, 125, 82, 0.38)',
    redeemedText: '#14442a',
  },
};
