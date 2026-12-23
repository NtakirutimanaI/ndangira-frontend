// Each theme fills the same colour slots, so every page follows whichever theme is active.
// "green" is the primary colour, "gold" the accent, "gray" the neutrals.
const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const scale = (list) => Object.fromEntries(list.split(' ').map((hex, i) => [shades[i], `#${hex}`]));

export const palettes = {
  forest: {
    green: scale('EFF5F1 DCE9E1 B9D3C4 8DB5A0 5C9178 337257 1F5C45 174B38 123B2C 0D2B20 081C15'),
    gold: scale('FBF6EC F6EAD2 EDD7AB E3C283 DCB56E D6A85B A87A2E 80591B 5E4213 412E0E 2A1D08'),
    gray: scale('F5F6F3 ECEEE9 DFE3DC C8CEC5 8F9992 66726A 505B54 3A443E 2B342F 202824 131916'),
    ivory: '#F5F6F3', white: '#FFFFFF',
    sans: '"Inter Variable", Inter, system-ui, sans-serif',
    display: '"Josefin Sans Variable", "Josefin Sans", "Inter Variable", sans-serif',
  },
  skyline: {
    green: scale('EAF2F1 D3E4E4 A9C8CB 79A5AC 4A7F8A 2C6472 1D5060 153F4E 12303F 0D2430 07171F'),
    gold: scale('F5FBE3 E8F7C2 D3EF8F BCE75F ABE33F A0DF2E 58820E 41640A 324C0A 24370A 162405'),
    gray: scale('F6F8E8 ECF0D8 D8DFBD BCC7A3 84958A 586C72 435861 2F4751 1C3440 0F2530 081820'),
    ivory: '#DFE8B8', white: '#FEFEF0',
    sans: 'Poppins, "Inter Variable", system-ui, sans-serif',
    display: '"Outfit Variable", Outfit, Poppins, sans-serif',
  },
};

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');
export const cssVars = (p) => {
  const out = { '--ivory': rgb(p.ivory), '--white': rgb(p.white), '--font-sans': p.sans, '--font-display': p.display };
  for (const name of ['green', 'gold', 'gray']) for (const s of shades) out[`--${name}-${s}`] = rgb(p[name][s]);
  return out;
};
export const colorRefs = (name) => Object.fromEntries(shades.map((s) => [s, `rgb(var(--${name}-${s}) / <alpha-value>)`]));
