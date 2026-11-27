/**
 * Jeu d'icônes dessiné pour BL Bâtiment (même principe que rp-armor).
 * Aucun emoji, aucune librairie : vocabulaire du métier.
 * Règles : grille 24×24, trait seul, épaisseur 1.5, extrémités arrondies, marge ≥ 2.
 * Usage : <i data-ico="truelle" data-size="28"></i>
 */
window.BL_ICONES = {
  /* Couverture */
  toit:`<path d="M2.4 13.3 12 5l9.6 8.3"/><path d="M4.8 11.2V20h14.4v-8.8"/><path d="M4.8 15.6h14.4"/><path d="M9.4 20v-4.4"/><path d="M14.6 20v-4.4"/>`,
  ardoise:`<path d="M3.2 5.8h5.1v5.1H3.2z"/><path d="M9.4 5.8h5.1v5.1H9.4z"/><path d="M15.7 5.8h5.1v5.1h-5.1z"/><path d="M6.3 12.4h5.1v5.1H6.3z"/><path d="M12.6 12.4h5.1v5.1h-5.1z"/>`,
  gouttiere:`<path d="M2.6 6.2v4a2.2 2.2 0 0 0 2.2 2.2h11.4a2.2 2.2 0 0 0 2.2-2.2v-4"/><path d="M1.8 6.2h17.4"/><path d="M16.4 12.4v5.2"/><path d="M16.4 17.6a2.6 2.6 0 0 0 2.6 2.6h2"/>`,
  cheminee:`<path d="M2.4 14 12 5.8l9.6 8.2"/><path d="M15.6 9V4.4h3.6v7.5"/><path d="M14.9 4.4h5"/><path d="M4.8 12.1V20h14.4v-4.3"/>`,
  /* Maçonnerie */
  brique:`<path d="M3 5h18v14H3z"/><path d="M3 9.7h18"/><path d="M3 14.3h18"/><path d="M9 5v4.7"/><path d="M15 5v4.7"/><path d="M6 9.7v4.6"/><path d="M12 9.7v4.6"/><path d="M18 9.7v4.6"/><path d="M9 14.3V19"/><path d="M15 14.3V19"/>`,
  truelle:`<path d="M13.2 10.8 20.6 3.4"/><path d="M4 20l1.6-7.2 5.6 5.6z"/><path d="M5.6 12.8l3.5-3.5 5.6 5.6-3.5 3.5"/>`,
  niveau:`<path d="M2.6 9.4h18.8v5.2H2.6z"/><path d="M9.6 11h4.8v2H9.6z"/><path d="M5.6 9.4v2"/><path d="M18.4 9.4v2"/>`,
  extension:`<path d="M2.6 12.4 9 7l6.4 5.4"/><path d="M4.4 11v9h9.2v-9"/><path d="M13.6 14h7.8v6h-7.8"/><path d="M17.4 14v-2.6"/>`,
  /* Peinture */
  rouleau:`<path d="M4 3.6h13v4.8H4z"/><path d="M17 6h2.6v4.6H11v3"/><path d="M10 13.6h2v6.8h-2z"/>`,
  pinceau:`<path d="M14.4 3.4 20.6 9.6"/><path d="M13 4.8l6.2 6.2-4.4 4.4-6.2-6.2z"/><path d="M8.6 9.2 4.2 18.6a1 1 0 0 0 1.2 1.2l9.4-4.4"/>`,
  nuancier:`<path d="M4 4.4h5.4v15.2H4z"/><path d="M9.4 7.6l4.2-2.4 6 10.4-6.4 3.8"/><path d="M4 9.4h5.4"/><path d="M4 14.4h5.4"/>`,
  facade:`<path d="M3.4 20.4V7.4L12 3.6l8.6 3.8v13"/><path d="M2.4 20.4h19.2"/><path d="M7 10h3v3H7z"/><path d="M14 10h3v3h-3z"/><path d="M10.2 20.4v-4.4h3.6v4.4"/>`,
  maison:`<path d="M2.8 10.7 12 3.4l9.2 7.3"/><path d="M5.3 9V20.6h13.4V9"/><path d="M9.6 20.6v-6.3h4.8v6.3"/>`,
  /* Confiance / interface */
  bouclier:`<path d="M12 3 4.6 6v6.1c0 4.3 3 7.5 7.4 8.9 4.4-1.4 7.4-4.6 7.4-8.9V6z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>`,
  devis:`<path d="M6 2.8h8.4l3.6 3.6v14.8H6z"/><path d="M14.4 2.8v3.6H18"/><path d="M8.8 11h6.4"/><path d="M8.8 14.4h6.4"/><path d="M8.8 17.8h3.6"/>`,
  calendrier:`<path d="M3.6 5.4h16.8v15H3.6z"/><path d="M3.6 9.8h16.8"/><path d="M8 3v4.6"/><path d="M16 3v4.6"/>`,
  equipe:`<circle cx="8.4" cy="8.4" r="3"/><circle cx="16.4" cy="9.4" r="2.4"/><path d="M3 19.6c0-3.2 2.4-5.4 5.4-5.4s5.4 2.2 5.4 5.4"/><path d="M14.4 14.6c3.4-.6 6.6 1.2 6.6 5"/>`,
  telephone:`<path d="M5 3.6h3.4l1.8 4.4-2.2 1.4a11 11 0 0 0 6.6 6.6l1.4-2.2 4.4 1.8V19a1.6 1.6 0 0 1-1.6 1.6A15.6 15.6 0 0 1 3.4 5.2 1.6 1.6 0 0 1 5 3.6z"/>`,
  coche:`<path d="M4.4 12.6l4.8 4.8L19.6 7"/>`,
  fleche:`<path d="M4 12h16"/><path d="M14 6l6 6-6 6"/>`,
  etoile:`<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.2 6L12 16.8l-5.5 3 1.2-6L3.2 9.6l6.1-.8z"/>`,
  repere:`<path d="M12 21s-6.6-6-6.6-11.2a6.6 6.6 0 0 1 13.2 0C18.6 15 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/>`
};
window.blIco = (nom, taille = 24, remplie = false) =>
  `<svg viewBox="0 0 24 24" width="${taille}" height="${taille}" fill="${remplie ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${BL_ICONES[nom] || ''}</svg>`;
window.blIcoHydrate = (racine = document) =>
  racine.querySelectorAll('[data-ico]').forEach(el => { el.outerHTML = blIco(el.dataset.ico, +el.dataset.size || 24, el.hasAttribute('data-fill')); });
document.addEventListener('DOMContentLoaded', () => blIcoHydrate());
