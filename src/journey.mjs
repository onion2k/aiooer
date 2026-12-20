// Original cut-paper illustrations. Decorative shapes never carry instructions.
const trees = (x, y, size) =>
  `<g transform="translate(${x} ${y}) scale(${size})"><path fill="#123e48" d="M-5 0v-20h-19l12-23h-7L0-88l19 45h-7l12 23H5V0Z"/><path fill="#287568" d="M0-88l19 45h-7l12 23H0Z"/></g>`;
const boat = `<path fill="#104755" d="M-83 26q59 14 139-4l46 3-35 5H-90Z"/><path fill="#ff893a" d="M-80-23L-5-2l83-21-31 45h-97Z"/><path d="M-80-23L47 22h-97Z" fill="#ef502d"/><path fill="#ffd684" d="M-45-13L-5-70l44 57L-5 3Z"/><path fill="#fff4cc" d="M-45-13L-5-70V3Z"/><path fill="#bf3824" d="M-45-13L-5 3l44-16L-5 12Z"/>`;
export function coast() {
  return `<svg class="coast" aria-hidden="true" viewBox="0 0 600 400">
<path fill="#cde8e5" d="M24 233Q6 56 189 61C293 64 324-20 466 30Q602 79 570 250L200 280Z"/>
<circle fill="#ffc75b" cx="361" cy="126" r="73"/>
<path fill="#fffdf3" d="M65 125q11-22 29-19 24-42 60 0 35-12 59 19Zm310-48q31-23 49-13 22-32 50 0 35-6 43 13Z"/>
<path fill="#74ac9a" d="M21 216Q127 109 195 158L330 226 535 164 566 249H26Z"/>
<path fill="#408777" d="M20 208Q91 171 164 180L292 233 349 215Q451 147 570 187L558 244H18Z"/>
<path fill="#265967" d="M23 205L70 190 141 204 211 244H15ZM330 230L409 193 475 182 563 173 583 227 506 258Z"/>
${trees(70, 196, 1.2)}${trees(113, 203, 0.85)}${trees(147, 216, 0.48)}${trees(525, 198, 0.97)}${trees(553, 192, 0.66)}
<g transform="translate(453 194)"><path fill="#fff7de" d="M-24 0l9-94h30L26 0Z"/><path fill="#f36239" d="M-19-51l38-13 3 25-44 13Z"/><path d="M-23-94h46v-7h-46Zm6-8v-24h34v24Zm-7-24L0-146l24 20ZM-5 0v-15a5 5 0 0 1 10 0V0Z" fill="#153f4d"/><path fill="#ffcd56" d="M-10-121h20v15h-20Z"/></g>
<path fill="#164955" d="M330 231L399 201 457 178 500 190 568 185 578 242Z"/>
<path fill="#58b9b5" d="M21 224Q126 236 318 226T579 224L546 306 134 345 27 287Z"/>
<path fill="#21838b" d="M12 261Q116 226 327 260T588 248Q575 355 385 374L104 359Q64 353 12 261Z"/>
<path fill="#175d70" d="M49 320Q168 277 323 328T548 309Q507 385 282 390T49 320Z"/>
<path fill="none" stroke="#b0e7db" stroke-width="4" stroke-linecap="round" d="M62 252h96m-35 12h61m183 28h77m-55 14h85m-184 39h47m-201-16h64m-37 13h18m213-103h42m-15 10h98"/>
<path fill="none" stroke="#183b49" stroke-width="5" stroke-linecap="round" d="M181 83q15-1 20 12 10-16 22-14m10-25q8 0 14 8 6-9 14-9m-40 62q10-1 16 8 8-9 17-9"/>
<g transform="translate(269 269) scale(1.28)">${boat}</g></svg>`;
}

const objects = {
  chat: '<path fill="#fffbee" d="M15 12h81v48H49L29 77V60H15Z"/><path d="M29 28h49M29 40h26"/><path fill="#ffac58" d="M66 43h58v38h-9v12L98 81H66Z"/><path d="M79 61h2m12 0h2m12 0h2"/>',
  book: '<path fill="#fff9de" d="M10 18q31-7 60 9 26-17 60-9v62q-30-6-60 7-33-12-60-7Z"/><path d="M70 27v60m-47-54 33 5M23 46l33 5M23 59l19 3"/><path fill="#ff7648" d="M97 15v39l8-7 9 6V14Z"/>',
  pencil:
    '<path fill="#ffbd46" d="M22 83l8-28 61-46 20 24-62 46Z"/><path fill="#fff6de" d="M22 83l8-28 19 24Z"/><path d="M30 75l-5 6m17-16 56-46M78 79h48M96 65h30"/>',
  apple:
    '<path fill="#ff7756" d="M69 33C8 4 21 100 69 85c47 18 65-81 0-52Z"/><path fill="#61b296" d="M70 27Q79 2 105 10 95 33 70 27Z"/><path d="M69 33Q67 19 57 13M43 52q0-7 9-10"/>',
  basket:
    '<path fill="#f7bd61" d="M19 42h102l-11 44H30Z"/><path d="M38 42C40-4 99-4 102 42M15 42h110M28 56h87M30 70h82M45 43l4 40m45-40-5 40M69 43v40"/>',
  check:
    '<path fill="#fffdf4" d="M25 10h69v78H25Z"/><path d="M38 29h38M38 43h23M38 57h10"/><circle fill="#72caac" cx="91" cy="62" r="29"/><path d="M77 62l11 10 19-22"/>',
  compass:
    '<circle fill="#fff8dd" cx="70" cy="50" r="41"/><path fill="#ff7756" d="M97 22 79 59 42 78 61 41Z"/><path fill="#77b4cd" d="M42 78 61 41 79 59Z"/><circle cx="70" cy="50" r="4" fill="#fff"/>',
  lens: '<path stroke-width="13" d="M80 66l31 23"/><circle fill="#c4e8f0" cx="55" cy="41" r="34"/><path d="M38 39q2-14 17-16" stroke="#fff" stroke-width="7"/>',
  hills:
    '<circle cx="92" cy="27" r="19" fill="#ffbf54" stroke="none"/><path fill="#80c8ad" d="M5 82 44 20 91 82Z"/><path fill="#fffdf2" d="M29 44 44 20 62 44 45 38Z"/><path fill="#468e92" d="M56 82 97 40 135 82Z"/>',
};
export function sketch(key) {
  return `<svg aria-hidden="true" class="sketch" viewBox="0 0 140 100" fill="none" stroke="#173a43" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><ellipse cx="70" cy="53" rx="69" ry="45" stroke="none" fill="#e5efe7"/>${objects[key]}</svg>`;
}
export function crossing(step) {
  return `<svg class="crossing" aria-hidden="true" viewBox="0 0 600 94"><path fill="#b4e5df" d="M0 61Q48 42 158 56T358 54T600 58L550 78 176 91 70 81Z"/><path fill="#3b9094" d="M22 72Q141 51 303 71T574 69Q341 107 22 72Z"/>${trees(35, 55, 0.6)}${trees(57, 57, 0.4)}<circle fill="#ffc154" cx="533" cy="29" r="25"/><path fill="#235e61" d="M487 57l51-21 25 12 18-7 19 21Z"/><g transform="translate(${120 + step * 173} 49) scale(.62)">${boat}</g></svg>`;
}
