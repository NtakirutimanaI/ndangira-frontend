// To add a theme: add its colours in palettes.js, list it here, and allow its id in the backend Setting model.
export const DEFAULT_THEME = 'forest';
export const THEMES = [
  { id: 'forest', name: 'Forest', description: 'Deep green and gold with a photo hero.', image: '/themes/forest.jpg' },
  { id: 'skyline', name: 'Skyline', description: 'Night blue and lime with an illustrated building hero.', image: '/themes/skyline.jpg' },
];
export const isTheme = (id) => THEMES.some((t) => t.id === id);
