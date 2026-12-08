/* noel-deco : guirlandes et traîneau du père Noël par-dessus un tableau de bord Home Assistant.
   Les clics passent au travers. Guirlandes du 1er décembre au 6 janvier, traîneau jusqu'au 25 décembre. */
// Les images sont lues à côté de ce fichier
const BASE = new URL('./', import.meta.url).href;

class NoelDeco extends HTMLElement {
  setConfig(config) { this._config = config || {}; }

  getCardSize() { return 0; }

  connectedCallback() {
    this.style.display = 'none';
    const config = this._config || {};
    const d = new Date(), mois = d.getMonth(), jour = d.getDate();
    const toujours = config.toujours === true;
    if (!(toujours || mois === 11 || (mois === 0 && jour <= 6)) || this._fond) return;
    const f = this._fond = document.createElement('div');
    f.style.cssText = 'position:fixed;pointer-events:none;z-index:5;overflow:hidden';
    this._haut = document.createElement('div');
    this._gauche = new Image();
    this._droite = new Image();
    this._gauche.src = this._droite.src = BASE + 'guirlande_cote.webp';
    f.append(this._haut, this._gauche, this._droite);
    document.body.appendChild(f);
    this._placer = () => this._redim();
    window.addEventListener('resize', this._placer);
    this._suivi = setInterval(this._placer, 1000);
    this._redim();
    if (toujours || (mois === 11 && jour <= 25)) {
      const t = new Image();
      t.onload = () => {
        if (!this._fond) return;
        this._depart = setTimeout(() => this._passer(t.src), 10000);
        const minutes = Math.max(1, Number(config.minutes) || 5);
        this._boucle = setInterval(() => this._passer(t.src), minutes * 60 * 1000);
      };
      t.src = BASE + 'traineau.webp';
    }
  }

  disconnectedCallback() {
    window.removeEventListener('resize', this._placer);
    clearInterval(this._suivi);
    clearTimeout(this._depart);
    clearInterval(this._boucle);
    this._fond?.remove();
    this._fond = null;
  }

  _redim() {
    if (!this._fond) return;
    // On suit la zone du tableau (sans recouvrir la barre latérale ni l'en-tête de HA)
    let zone = this;
    while (zone && !['hui-view-container', 'hui-view'].includes(zone.localName)) zone = zone.parentNode || zone.host;
    const hote = (zone || this.parentElement)?.getBoundingClientRect();
    const x = Math.max(0, hote?.left || 0), y = Math.max(0, hote?.top || 0);
    const l = window.innerWidth - x, h = window.innerHeight - y;
    const g = Math.round(Math.min(h * 0.09, l * 0.056));
    this._fond.style.cssText += `;left:${x}px;top:${y}px;width:${l}px;height:${h}px`;
    this._haut.style.cssText = `position:absolute;left:0;top:${-Math.round(g * 0.18)}px;width:100%;height:${g}px;` +
      `background:url(${BASE}guirlande_haut.webp) center top/auto ${g}px repeat-x`;
    const hc = Math.round(g * 5), lc = hc / 5;
    const cote = `position:absolute;top:0;height:${hc}px;width:${lc}px;`;
    this._gauche.style.cssText = cote + `left:${-Math.round(lc * 0.22)}px`;
    this._droite.style.cssText = cote + `right:${-Math.round(lc * 0.22)}px;transform:scaleX(-1)`;
  }

  _passer(src) {
    if (!this._fond || document.hidden) return;
    const l = this._fond.clientWidth, h = this._fond.clientHeight;
    const large = Math.round(l * 0.34), duree = 11000;
    const t = new Image();
    t.src = src;
    t.style.cssText = `position:absolute;left:0;top:${Math.round(h * 0.16)}px;width:${large}px`;
    this._fond.appendChild(t);
    t.animate([
      { transform: `translate(${-large}px, 40px) rotate(-3deg)` },
      { transform: `translate(${l / 2 - large / 2}px, -20px) rotate(0deg)`, offset: 0.5 },
      { transform: `translate(${l}px, 20px) rotate(3deg)` },
    ], { duration: duree, easing: 'linear', fill: 'both' }).onfinish = () => { clearInterval(etoiles); t.remove(); };
    const etoiles = setInterval(() => {
      if (!this._fond) return clearInterval(etoiles);
      const r = t.getBoundingClientRect(), o = this._fond.getBoundingClientRect();
      const e = document.createElement('i');
      const s = 3 + Math.random() * 5;
      e.style.cssText = `position:absolute;width:${s}px;height:${s}px;border-radius:50%;background:#ffe7a8;box-shadow:0 0 ${s * 2}px #ffc55c;` +
        `left:${r.left - o.left + Math.random() * 20}px;top:${r.top - o.top + r.height * (0.45 + Math.random() * 0.4)}px`;
      this._fond.appendChild(e);
      e.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(30px) scale(.3)' }], { duration: 1400 }).onfinish = () => e.remove();
    }, 80);
  }
}
if (!customElements.get('noel-deco')) {
  customElements.define('noel-deco', NoelDeco);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'noel-deco', name: 'Décor de Noël', description: 'Guirlandes et traîneau du père Noël' });
}
