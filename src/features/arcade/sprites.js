/**
 * Pixel art of the arcade skin, drawn as text: one character per pixel, "." is empty.
 * Apo is the Apropia mascot (apo-mascota/) redrawn in 8-bit: the magnet arch, the lime band and the face.
 */

export const PALETTE = {
  W: '#EAEEF1', // Apo arch
  w: '#9AA3B5', // arch shade
  L: '#C8F31D', // Apo band
  l: '#8FB30F', // band shade
  K: '#0E1014', // ink
  H: '#5B3A1E', // hair
  S: '#F2C29B', // skin
  s: '#D89A6E', // skin shade
  B: '#2F80FF', // shirt
  b: '#1F5BC0', // shirt shade
  P: '#2A2E35', // trousers
  Y: '#F0A000', // star
  y: '#FFE07A', // star light
  R: '#FF5A5A', // red
}

const APO_BODY = [
  '....WWWWWWWW....',
  '..WWWWWWWWWWWW..',
  '.WWWWwwwwwwWWWW.',
  'LLLLLLLLLLLLLLLL',
  'LLLLLLLLLLLLLLLL',
  'LLLLLLLLLLLLLLLL',
  'lLLLLLLLLLLLLLLl',
  '.WWWW......WWWW.',
  '.WWWW......WWWW.',
  '.WWWW......WWWW.',
  '.WWWW......WWWW.',
  '.WWWW......WWWW.',
  '.WWWW......WWWW.',
  '.wwww......wwww.',
  '.KKKK......KKKK.',
]

/** Rows 4-5 are the eyes, rows 9-10 the mouth (between the legs). */
const FACES = {
  picaro: { 4: 'LLLLLKLLLLKKLLLL', 5: 'LLLLLKLLLLLLLLLL', 9: '.WWWW.....LWWWW.', 10: '.WWWW.LLLL.WWWW.' },
  celebra: { 4: 'LLLLLKLLLLKLLLLL', 5: 'LLLLKLKLLKLKLLLL', 9: '.WWWWL....LWWWW.', 10: '.WWWW.LLLL.WWWW.' },
  ups: { 4: 'LLLLKLKLLKLKLLLL', 5: 'LLLLLKLLLLKLLLLL', 9: '.WWWW..LL..WWWW.', 10: '.WWWW.L..L.WWWW.' },
  piensa: { 4: 'LLLLLKLLLLKLLLLL', 5: 'LLLLLLLLLLLLLLLL', 10: '.WWWW..LLL.WWWW.' },
  guino: { 4: 'LLLLLKLLLLLLLLLL', 5: 'LLLLLKLLLKKKLLLL', 9: '.WWWWL....LWWWW.', 10: '.WWWW.LLLL.WWWW.' },
}

export const APO_POSES = Object.keys(FACES)

export function apoSprite(pose = 'picaro') {
  const face = FACES[pose] ?? FACES.picaro
  return APO_BODY.map((row, index) => face[index] ?? row)
}

export const CUSTOMER = [
  '....HHHH....',
  '...HHHHHH...',
  '..HHSSSSHH..',
  '..HSSSSSSH..',
  '..SSKSSKSS..',
  '..SSSSSSSS..',
  '...SSssSS...',
  '....SSSS....',
  '..BBBBBBBB..',
  '.BBBBBBBBBB.',
  '.BbBBBBBBbB.',
  '.SbBBBBBBbS.',
  '.SBBBBBBBBS.',
  '..PPPPPPPP..',
  '..PP....PP..',
  '..KK....KK..',
]

export const STAR = [
  '....YY....',
  '....YY....',
  '...YyyY...',
  'YYYYyyYYYY',
  '.YYyyyyYY.',
  '..YYyyYY..',
  '..YYYYYY..',
  '.YYY..YYY.',
  '.YY....YY.',
]

export const CROSS = [
  'RR....RR',
  'RRR..RRR',
  '.RRRRRR.',
  '..RRRR..',
  '..RRRR..',
  '.RRRRRR.',
  'RRR..RRR',
  'RR....RR',
]
