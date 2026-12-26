import {groups} from './pixora.mjs';
const forms=[
 '<rect x="-77" y="-61" width="154" height="102" rx="13" fill="url(#g)"/><rect x="-66" y="-50" width="132" height="75" rx="6" fill="#222830"/><path d="M-96 44h192l-16 14H-80z" fill="#414650"/><circle cy="-16" r="19" fill="#eee" opacity=".35"/>',
 '<path d="M-72-29h144l-16 83H-56z" fill="url(#g)"/><path d="M-82-31h164v13H-82z" fill="#fff"/><path d="M-75-13q-34 0-24 35l39 11m135-46q34 0 24 35L60 33" fill="none" stroke="#fff" stroke-width="9"/><ellipse cy="-31" rx="79" ry="13" fill="#fff" opacity=".8"/>',
 '<path d="M-28-66L-90-38l-20 47 34 17 16-34v76H60V-8l16 34 34-17-20-47-62-28c-8 20-48 20-56 0z" fill="url(#g)"/><path d="M-27-66q27 37 54 0" fill="none" stroke="#fff" stroke-width="4"/>',
 '<rect x="-61" y="-61" width="122" height="123" rx="36" fill="url(#g)"/><path d="M-19-62q0-30 19-30t19 30" fill="none" stroke="#45454a" stroke-width="8"/><rect x="-45" y="-8" width="90" height="51" rx="13" fill="#fff" opacity=".62"/><path d="M-45 7H45" stroke="#45454a" stroke-width="3"/>',
 '<rect x="-61" y="-72" width="126" height="148" rx="6" fill="url(#g)"/><path d="M-50-72V73m19-109h67m-67 13h51" stroke="#fff" stroke-width="4" opacity=".75"/><path d="M-61 67H62v12H-61z" fill="#fff"/>',
 '<rect x="-65" y="-54" width="112" height="112" rx="16" fill="url(#g)"/><circle cx="-25" cy="-20" r="13" fill="#fff"/><circle cx="14" cy="20" r="13" fill="#fff"/><rect x="-12" y="-14" width="70" height="70" rx="11" fill="#fff" opacity=".68"/>',
 '<path d="M-55-67H55l23 73H-78z" fill="url(#g)"/><path d="M0 6v53m-44 9h88" stroke="#49454a" stroke-width="9" stroke-linecap="round"/><path d="M-67-5H68" stroke="#fff" opacity=".8" stroke-width="3"/>',
 '<path d="M-61 48 22-36l-7-25 20-21 2 23 21 10 22-11-6 24-29 14-86 92q-20 15-27-6z" fill="url(#g)"/><circle cx="-49" cy="49" r="8" fill="#fff"/>',
 '<circle r="59" fill="url(#g)"/><circle r="46" fill="none" stroke="#fff" opacity=".8" stroke-width="3"/><path d="m-38 11 29-40 21 31 12-15 18 28z" fill="#fff" opacity=".55"/>',
 '<path d="M-78-23q78 169 156 0" fill="none" stroke="#57535a" stroke-width="3"/><path d="M0 12 31 45 0 79-31 45z" fill="url(#g)" stroke="#fff" stroke-width="4"/><circle r="8" cy="18" fill="#fff"/>'
];
const hues=[210,28,156,255,333,195,41,105,12,290];
export function catalogArt(j,k){if(!groups[j]||!Number.isInteger(k)||k<0||k>=groups[j][2].split('|').length)return null;
 const hue=(hues[j]+k*19)%360, tone=40+(k%5)*6, rot=(k%5-2)*8;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 310"><defs><linearGradient id="b" x2="1" y2="1"><stop stop-color="hsl(${hue} 48% 95%)"/><stop offset="1" stop-color="hsl(${hue} 35% 81%)"/></linearGradient><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${hue} 53% ${tone+24}%)"/><stop offset="1" stop-color="hsl(${hue} 39% ${tone}%)"/></linearGradient><filter id="s"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-opacity=".22"/></filter></defs><rect width="400" height="310" fill="url(#b)"/><circle cx="${94+k*18}" cy="95" r="102" fill="#fff" opacity=".27"/><path d="M0 246Q194 216 400 240v70H0" fill="#fff" opacity=".55"/><ellipse cx="200" cy="245" rx="103" ry="16" fill="#262626" opacity=".09"/><g filter="url(#s)" transform="translate(200 151) rotate(${rot}) scale(${1.13+(k%3)*.07})">${forms[j]}</g></svg>`;
}
