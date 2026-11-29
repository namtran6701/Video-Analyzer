// Real Store Walk photos (live connector, 2026-11-16), saved under public/photos and public/thumbs.
export const MONTAGE = [
  { src: 'photos/1ylc3mS5bke25JTbAuFxjZAYh2xyAyZvE.jpg', label: "LOWE'S · GARNER, NC" },
  { src: 'photos/14PftR7I5y1fzYQOj2Vt0BIDl-wVMqFvP.jpg', label: "LOWE'S · MAR 28, 2026" },
  { src: 'photos/12Sg32-TBGXZzb7V75dp2vaN4H_uPVtNJ.jpg', label: "LOWE'S · GREENSBORO, NC" },
  { src: 'photos/1vTMEDjKmhP4alL_fLBtZvOINr-FIXEuY.jpg', label: "LOWE'S · MAR 20, 2026" },
];

export const CORNERS = [
  { src: 'thumbs/channel/1.jpg', label: "LOWE'S" },
  { src: 'thumbs/competitor/2.jpg', label: '67 HARDWARE' },
  { src: 'thumbs/price/2.jpg', label: 'RURAL KING' },
  { src: 'thumbs/competitor/6.jpg', label: 'TRACTOR SUPPLY' },
];

export const ORBIT = [
  ...[1, 2, 4, 6, 7, 9, 10].map((n) => `thumbs/${n}.jpg`),
  ...[1, 3, 5].map((n) => `thumbs/competitor/${n}.jpg`),
  ...[1, 3, 6].map((n) => `thumbs/price/${n}.jpg`),
  ...[2, 5, 7].map((n) => `thumbs/channel/${n}.jpg`),
];

export const PHOTO_COUNT = '1,915';
