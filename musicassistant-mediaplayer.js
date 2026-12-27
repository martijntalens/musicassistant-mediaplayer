/**
 * Music Assistant Media Player cards for Home Assistant
 *  - custom:musicassistant-player-card    one player
 *  - custom:musicassistant-players-card   several players (featured / list / grid)
 * No dependencies, no build step.
 */
const VERSION = "1.0.0";
const SINGLE = "musicassistant-player-card";
const MULTI = "musicassistant-players-card";

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

// MediaPlayerEntityFeature bits
const F = {
  PAUSE: 1, SEEK: 2, VOLUME_SET: 4, VOLUME_MUTE: 8, PREV: 16, NEXT: 32,
  TURN_ON: 128, TURN_OFF: 256, PLAY_MEDIA: 512, VOLUME_STEP: 1024,
  SELECT_SOURCE: 2048, STOP: 4096, CLEAR: 8192, PLAY: 16384, SHUFFLE: 32768,
  SOUND_MODE: 65536, BROWSE: 131072, REPEAT: 262144, GROUPING: 524288,
  SEARCH: 4194304,
};

// Home Assistant media folders that never hold music
const NOT_MUSIC = /^media-source:\/\/(camera|image|image_upload|ai_task|tts)(\/|$)/;

// Every element that can be shown or hidden: [key, shown by default]
const SHOW_GROUPS = {
  info: [
    ["player_name", true], ["state", true], ["title", true], ["artist", true],
    ["album", true], ["active_source", false],
  ],
  playback: [
    ["play_pause", true], ["previous", true], ["next", true], ["stop", false],
    ["seek_backward", false], ["seek_forward", false], ["shuffle", true],
    ["repeat", true], ["progress", true], ["time", true], ["power", false],
  ],
  volume: [
    ["volume_slider", true], ["volume_buttons", false], ["mute", true],
    ["volume_percentage", true],
  ],
  ma: [["favorite", true], ["crossfade", false], ["autoplay", false]],
  panels: [
    ["queue", true], ["library", true], ["group", true], ["transfer", true],
    ["source", false], ["sound_mode", false], ["announce", false],
    ["clear_queue", false], ["more_info", false],
  ],
};
const SHOW_MULTI = [["header", true], ["pause_all", true]];
const SHOW_DEFAULTS = Object.fromEntries(
  [...Object.values(SHOW_GROUPS).flat(), ...SHOW_MULTI]
);

const STRINGS = {
  en: {
    playing: "Playing", paused: "Paused", idle: "Idle", off: "Off", on: "On", standby: "Standby",
    buffering: "Buffering", unavailable: "Unavailable", unknown: "Unknown",
    nothing: "Nothing playing", live: "LIVE", not_found: "Entity not found",
    no_players: "No players found. Choose players or a label in the card settings.",
    play_pause: "Play / pause", play: "Play", pause: "Pause", previous: "Previous", next: "Next",
    stop: "Stop", seek_backward: "Seek backward", seek_forward: "Seek forward",
    shuffle: "Shuffle", repeat: "Repeat", progress: "Progress bar", time: "Time", power: "Power",
    volume_slider: "Volume slider", volume_buttons: "Volume - / +", mute: "Mute",
    volume_percentage: "Volume percentage", volume_down: "Volume down", volume_up: "Volume up",
    favorite: "Favorite", crossfade: "Crossfade", autoplay: "Autoplay",
    queue: "Queue", library: "Library and search", group: "Group speakers", transfer: "Move music",
    source: "Source", sound_mode: "Sound mode", announce: "Announcement", clear_queue: "Clear queue",
    more_info: "More info", player_name: "Player name", state: "State", title: "Title",
    artist: "Artist", album: "Album", active_source: "Active source",
    header: "Header", pause_all: "Pause all",
    confirm_clear: "Tap again to clear", fav_added: "Added to favorites",
    loading: "Loading…", empty: "Nothing here", queue_empty: "The queue is empty", failed: "Could not load this",
    search: "Search music…", back: "Back", add: "Add to queue", no_others: "No other players available",
    transfer_to: "Continue listening on", fixed_group: "Speakers in this group",
    message: "What should be announced?", send: "Announce", announced: "Announcement sent",
    no_tts: "No text-to-speech engine found",
    expand: "More controls", now: "Now playing", players_active: "playing",
    ed_info: "Information", ed_playback: "Playback", ed_volume: "Volume", ed_ma: "Music Assistant",
    ed_panels: "Panels and extra buttons", ed_multi: "Card", ed_adv: "Advanced",
    ed_entity: "Player", ed_entities: "Players", ed_label: "Or: all players with this label",
    ed_exclude: "Exclude these players", ed_name: "Name", ed_card_title: "Card title",
    ed_layout: "Layout", ed_background: "Background", ed_accent: "Color from cover art",
    ed_hide_idle: "Hide players that are not playing", ed_hide_unavailable: "Hide unavailable players",
    ed_playing_first: "Playing players first", ed_seek_step: "Seek step (seconds)",
    ed_volume_step: "Volume step (%)", ed_tts: "Text-to-speech engine for announcements",
    ed_extra: "Extra buttons (scripts, scenes, switches…)", ed_language: "Language",
    ed_min_width: "Minimum tile width (px)",
    ed_unsupported: "Buttons a player does not support stay hidden, even when switched on here.",
    o_auto: "Automatic (by width)", o_cover: "Large cover", o_horizontal: "Cover on the left",
    o_compact: "Compact", o_featured: "Featured player", o_list: "List", o_grid: "Tiles",
    o_artwork: "Blurred cover art", o_theme: "Theme",
  },
  nl: {
    playing: "Speelt", paused: "Gepauzeerd", idle: "Inactief", off: "Uit", on: "Aan", standby: "Stand-by",
    buffering: "Bufferen", unavailable: "Niet beschikbaar", unknown: "Onbekend",
    nothing: "Er speelt niets", live: "LIVE", not_found: "Entiteit niet gevonden",
    no_players: "Geen spelers gevonden. Kies spelers of een label in de kaartinstellingen.",
    play_pause: "Afspelen / pauze", play: "Afspelen", pause: "Pauzeren", previous: "Vorige", next: "Volgende",
    stop: "Stoppen", seek_backward: "Terugspoelen", seek_forward: "Vooruitspoelen",
    shuffle: "Shuffle", repeat: "Herhalen", progress: "Voortgangsbalk", time: "Tijd", power: "Aan / uit",
    volume_slider: "Volumeschuif", volume_buttons: "Volume - / +", mute: "Dempen",
    volume_percentage: "Volumepercentage", volume_down: "Zachter", volume_up: "Harder",
    favorite: "Favoriet", crossfade: "Crossfade", autoplay: "Autoplay",
    queue: "Wachtrij", library: "Bibliotheek en zoeken", group: "Speakers groeperen", transfer: "Muziek verplaatsen",
    source: "Bron", sound_mode: "Geluidsmodus", announce: "Omroepen", clear_queue: "Wachtrij wissen",
    more_info: "Meer info", player_name: "Naam van de speler", state: "Status", title: "Titel",
    artist: "Artiest", album: "Album", active_source: "Actieve bron",
    header: "Kop", pause_all: "Alles pauzeren",
    confirm_clear: "Tik nogmaals om te wissen", fav_added: "Toegevoegd aan favorieten",
    loading: "Laden…", empty: "Niets gevonden", queue_empty: "De wachtrij is leeg", failed: "Dit kon niet worden geladen",
    search: "Zoek muziek…", back: "Terug", add: "Aan wachtrij toevoegen", no_others: "Geen andere spelers beschikbaar",
    transfer_to: "Verder luisteren op", fixed_group: "Speakers in deze groep",
    message: "Wat moet er omgeroepen worden?", send: "Omroepen", announced: "Omroepbericht verstuurd",
    no_tts: "Geen tekst-naar-spraak gevonden",
    expand: "Meer bediening", now: "Speelt nu", players_active: "actief",
    ed_info: "Informatie", ed_playback: "Afspelen", ed_volume: "Volume", ed_ma: "Music Assistant",
    ed_panels: "Panelen en extra knoppen", ed_multi: "Kaart", ed_adv: "Geavanceerd",
    ed_entity: "Speler", ed_entities: "Spelers", ed_label: "Of: alle spelers met dit label",
    ed_exclude: "Deze spelers overslaan", ed_name: "Naam", ed_card_title: "Titel van de kaart",
    ed_layout: "Indeling", ed_background: "Achtergrond", ed_accent: "Kleur uit de albumhoes",
    ed_hide_idle: "Verberg spelers die niet spelen", ed_hide_unavailable: "Verberg niet-beschikbare spelers",
    ed_playing_first: "Spelende spelers bovenaan", ed_seek_step: "Spoelstap (seconden)",
    ed_volume_step: "Volumestap (%)", ed_tts: "Tekst-naar-spraak voor omroepen",
    ed_extra: "Extra knoppen (scripts, scènes, schakelaars…)", ed_language: "Taal",
    ed_min_width: "Minimale tegelbreedte (px)",
    ed_unsupported: "Knoppen die een speler niet ondersteunt blijven verborgen, ook als ze hier aan staan.",
    o_auto: "Automatisch (op breedte)", o_cover: "Grote hoes", o_horizontal: "Hoes links",
    o_compact: "Compact", o_featured: "Uitgelichte speler", o_list: "Lijst", o_grid: "Tegels",
    o_artwork: "Vervaagde albumhoes", o_theme: "Thema",
  },
};
const translator = (lang) => {
  const table = STRINGS[String(lang || "en").slice(0, 2)] || STRINGS.en;
  return (key) => table[key] ?? STRINGS.en[key] ?? key;
};

/* ------------------------------------------------------------------ */
/* Tiny render helpers: escaped templates + DOM morphing               */
/* ------------------------------------------------------------------ */

class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const part = (v) => {
  if (v === null || v === undefined || v === false || v === true) return "";
  if (v instanceof Raw) return v.s;
  if (Array.isArray(v)) return v.map(part).join("");
  return esc(v);
};
/** Tagged template: every interpolation is escaped unless it is itself html``. */
const html = (strings, ...values) =>
  new Raw(strings.reduce((out, s, i) => out + s + (i < values.length ? part(values[i]) : ""), ""));

function patch(cur, next) {
  if (cur.nodeType !== 1) {
    if (cur.nodeValue !== next.nodeValue) cur.nodeValue = next.nodeValue;
    return;
  }
  for (const { name } of [...cur.attributes]) if (!next.hasAttribute(name)) cur.removeAttribute(name);
  for (const { name, value } of next.attributes) if (cur.getAttribute(name) !== value) cur.setAttribute(name, value);
  if (cur.nodeName === "INPUT") {
    // Text fields belong to the user while they type; sliders follow the state.
    if (cur.type === "range" && cur.value !== next.getAttribute("value")) cur.value = next.getAttribute("value");
  } else if (cur.nodeName !== "SELECT") morph(cur, next);
}
/** Make `from` look like `to` while keeping existing elements, their focus and scroll position. */
function morph(from, to) {
  const keyOf = (n) => (n.nodeType === 1 && n.getAttribute("data-key")) || "";
  const want = [...to.childNodes].filter((n) => n.nodeType === 1 || (n.nodeType === 3 && n.nodeValue.trim()));
  const have = [...from.childNodes];
  const match = want.map((next) => {
    const i = have.findIndex((n) => n.nodeName === next.nodeName && keyOf(n) === keyOf(next));
    return i < 0 ? null : have.splice(i, 1)[0];
  });
  have.forEach((n) => n.remove());
  let cursor = from.firstChild;
  want.forEach((next, i) => {
    const cur = match[i];
    if (cur) patch(cur, next);
    const node = cur || document.importNode(next, true);
    if (node === cursor) cursor = cursor.nextSibling;
    else from.insertBefore(node, cursor);
  });
}

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const fmtTime = (s) => {
  s = Math.max(0, Math.floor(s || 0));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return `${h ? `${h}:${String(m).padStart(2, "0")}` : m}:${String(s % 60).padStart(2, "0")}`;
};
const fire = (el, type, detail) =>
  el.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));

/* ------------------------------------------------------------------ */
/* Accent color from cover art                                         */
/* ------------------------------------------------------------------ */

const colorCache = new Map();   // url -> [h, s] | null while loading or impossible
const colorWaiters = new Map(); // url -> cards to redraw once the color is known
function coverHue(url, card) {
  if (colorCache.has(url)) {
    if (!colorCache.get(url)) colorWaiters.get(url)?.add(card);
    return colorCache.get(url);
  }
  if (colorCache.size > 200) colorCache.clear();
  colorCache.set(url, null);
  colorWaiters.set(url, new Set([card]));
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    try {
      const c = document.createElement("canvas");
      c.width = c.height = 28;
      const g = c.getContext("2d", { willReadFrequently: true });
      g.drawImage(img, 0, 0, 28, 28);
      const px = g.getImageData(0, 0, 28, 28).data;
      const bins = Array.from({ length: 24 }, () => ({ w: 0, s: 0, x: 0, y: 0 }));
      for (let i = 0; i < px.length; i += 4) {
        const r = px[i] / 255, gr = px[i + 1] / 255, b = px[i + 2] / 255;
        const max = Math.max(r, gr, b), min = Math.min(r, gr, b), d = max - min;
        if (d < 0.08) continue;
        const l = (max + min) / 2;
        const s = d / (1 - Math.abs(2 * l - 1) || 1);
        let h = max === r ? ((gr - b) / d) % 6 : max === gr ? (b - r) / d + 2 : (r - gr) / d + 4;
        h = (h * 60 + 360) % 360;
        const w = d * (1 - Math.abs(2 * l - 1) * 0.5);
        const bin = bins[Math.floor(h / 15) % 24];
        const rad = (h * Math.PI) / 180;
        bin.w += w; bin.s += s * w; bin.x += Math.cos(rad) * w; bin.y += Math.sin(rad) * w;
      }
      const best = bins.reduce((m, n) => (n.w > m.w ? n : m));
      colorCache.set(url, best.w > 4
        ? [Math.round((Math.atan2(best.y, best.x) * 180) / Math.PI + 360) % 360, Math.round(clamp(best.s / best.w, 0.35, 0.85) * 100)]
        : [0, 0]);
      colorWaiters.get(url)?.forEach((c) => c._schedule());
    } catch (_) { /* cross-origin image without CORS: keep the theme color */ }
    colorWaiters.delete(url);
  };
  img.onerror = () => colorWaiters.delete(url);
  img.src = url;
  return null;
}

/* ------------------------------------------------------------------ */
/* Player model                                                        */
/* ------------------------------------------------------------------ */

/** Buttons and switches Music Assistant adds to the same device. */
function companions(hass, entityId) {
  const out = {};
  const device = hass.entities?.[entityId]?.device_id;
  if (!device) return out;
  for (const [id, reg] of Object.entries(hass.entities)) {
    if (reg.device_id !== device || !hass.states[id]) continue;
    const key = reg.translation_key || "";
    if (id.startsWith("button.") && (/favorite/.test(key) || /favorite_current_song/.test(id))) out.favorite = id;
    else if (id.startsWith("switch.") && (/crossfade/.test(key) || /_crossfade(_\d+)?$/.test(id))) out.crossfade = id;
    else if (id.startsWith("switch.") && (/autoplay|dont_stop/.test(key) || /_autoplay(_\d+)?$/.test(id))) out.autoplay = id;
  }
  return out;
}

const isMA = (hass, id) =>
  hass.entities?.[id]?.platform === "music_assistant" || hass.states[id]?.attributes.app_id === "music_assistant";

function readPlayer(hass, id, opts) {
  const st = hass.states[id];
  if (!st) return { id, missing: true, name: opts.name || id, a: {}, state: "unavailable", has: () => false, comp: {} };
  const a = st.attributes;
  const feats = a.supported_features || 0;
  const url = (p) => (p ? (p.startsWith("/") && hass.hassUrl ? hass.hassUrl(p) : p) : "");
  // The local proxy also works on remote https connections and allows reading colors.
  const art = a.entity_picture_local || a.entity_picture;
  return {
    id, st, a, state: st.state,
    name: opts.name || (a.friendly_name || id).replace(/\s+Music Assistant$/i, "").trim(),
    playing: st.state === "playing" || st.state === "buffering",
    active: ["playing", "paused", "buffering"].includes(st.state),
    dead: st.state === "unavailable",
    art: url(art), artLocal: !!art && art.startsWith("/"),
    title: a.media_title || "", artist: a.media_artist || a.media_series_title || a.app_name || "",
    album: a.media_album_name || "",
    duration: a.media_duration || 0,
    volume: Math.round((a.volume_level ?? 0) * 100),
    muted: !!a.is_volume_muted,
    has: (f) => (feats & f) !== 0,
    ma: isMA(hass, id),
    fixedGroup: a.mass_player_type === "group",
    comp: companions(hass, id),
  };
}

function position(p) {
  let pos = p.a.media_position || 0;
  if (p.state === "playing" && p.a.media_position_updated_at) {
    pos += (Date.now() - new Date(p.a.media_position_updated_at).getTime()) / 1000;
  }
  return clamp(pos, 0, p.duration || Infinity);
}

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const CSS = `
:host { display:block; height:100%; }
* { box-sizing:border-box; }
ha-card { position:relative; overflow:hidden; height:100%; container-type:inline-size;
  --fg:var(--primary-text-color); --fg2:var(--secondary-text-color);
  --soft:color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  --soft2:color-mix(in srgb, var(--primary-text-color) 15%, transparent);
  --acc:var(--primary-color); --on-acc:var(--text-primary-color,#fff); color:var(--fg); }
.scope { position:relative; isolation:isolate; color:var(--fg); overflow:hidden; }
.scope.art { --fg:#fff; --fg2:rgba(255,255,255,.74); --soft:rgba(255,255,255,.13); --soft2:rgba(255,255,255,.22); --on-acc:#111; }
.fill { min-height:100%; }
.backdrop { position:absolute; inset:0; z-index:-1; background:#17181c; overflow:hidden; }
.backdrop img { position:absolute; inset:-15%; width:130%; height:130%; object-fit:cover; filter:blur(36px) saturate(1.5) brightness(.6); }
.backdrop::after { content:""; position:absolute; inset:0; background:linear-gradient(180deg,rgba(12,12,16,.28),rgba(12,12,16,.62)); }

button { font:inherit; color:inherit; background:none; border:0; padding:0; margin:0; cursor:pointer; -webkit-tap-highlight-color:transparent; }
button:focus-visible, input:focus-visible, select:focus-visible { outline:2px solid var(--acc); outline-offset:2px; }
.ib { width:40px; height:40px; flex:none; border-radius:50%; display:inline-grid; place-items:center; color:var(--fg); transition:background .15s, transform .1s, color .15s; --mdc-icon-size:22px; }
.ib:active { transform:scale(.92); }
@media (hover:hover) { .ib:hover { background:var(--soft); } .item:hover, .chip:hover { background:var(--soft2); } }
.ib.on { color:var(--acc); }
.ib.dim { color:var(--fg2); }
.ib.big { width:60px; height:60px; background:var(--acc); color:var(--on-acc); --mdc-icon-size:34px; box-shadow:0 6px 18px rgba(0,0,0,.25); }
.ib.big:hover { background:var(--acc); filter:brightness(1.07); }
.ib.mid { width:44px; height:44px; background:var(--acc); color:var(--on-acc); --mdc-icon-size:26px; }
.ib.mid:hover { background:var(--acc); }
.ib.skip { --mdc-icon-size:30px; }

.cover { position:relative; display:block; width:100%; aspect-ratio:1; border-radius:16px; overflow:hidden; background:var(--soft); flex:none; }
.cover img { width:100%; height:100%; object-fit:cover; display:block; }
.cover .ph { position:absolute; inset:0; display:grid; place-items:center; color:var(--fg2);
  background:linear-gradient(135deg, color-mix(in srgb, var(--acc) 32%, transparent), color-mix(in srgb, var(--acc) 7%, transparent)); --mdc-icon-size:38%; }
.cover .ph ha-icon { width:38%; height:38%; display:grid; place-items:center; --mdc-icon-size:min(96px,14cqw); }
.cover.s .ph ha-icon { --mdc-icon-size:24px; }
.quiet .cover img { opacity:.72; }

.trunc { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.title { font-weight:700; line-height:1.25; letter-spacing:-.01em; }
.sub { color:var(--fg2); line-height:1.35; }
.who { display:flex; align-items:center; gap:8px; min-width:0; font-size:13px; color:var(--fg2); }
.who b { font-weight:600; color:var(--fg); }
.live { flex:none; font-size:10px; font-weight:700; letter-spacing:.06em; padding:2px 6px; border-radius:5px; background:var(--acc); color:var(--on-acc); }
.eq { display:inline-flex; align-items:flex-end; gap:2px; width:14px; height:13px; flex:none; }
.eq i { flex:1; background:var(--acc); border-radius:1px; height:30%; animation:eq 1s ease-in-out infinite alternate; }
.eq i:nth-child(2) { animation-duration:.7s; animation-delay:-.4s; } .eq i:nth-child(3) { animation-duration:.85s; animation-delay:-.7s; }
@keyframes eq { to { height:100%; } }
@media (prefers-reduced-motion:reduce) { .eq i { animation:none; height:70%; } }

/* full player */
.player { display:flex; flex-direction:column; gap:14px; padding:16px; }
.player .main { display:flex; flex-direction:column; gap:14px; min-width:0; }
.player .cover { box-shadow:0 12px 32px rgba(0,0,0,.28); }
.player .body { display:flex; flex-direction:column; gap:10px; min-width:0; flex:1; }
.player .titles { display:flex; align-items:center; gap:8px; }
.player .titles > div { flex:1; min-width:0; }
.player .title { font-size:21px; } .player .sub { font-size:15px; }
.player.horizontal .main { flex-direction:row; align-items:center; gap:20px; }
.player.horizontal .cover { width:min(40%,280px); }
.transport { display:flex; align-items:center; justify-content:center; gap:4px 6px; flex-wrap:wrap; }
.row { display:flex; align-items:center; gap:8px; }

/* sliders */
input[type=range] { -webkit-appearance:none; appearance:none; flex:1; min-width:0; width:100%; height:24px; margin:0; background:none; cursor:pointer; touch-action:pan-y; border-radius:8px; }
input[type=range]::-webkit-slider-runnable-track { height:6px; border-radius:3px; background:linear-gradient(90deg,var(--acc) var(--p,0%),var(--soft2) var(--p,0%)); }
input[type=range]::-moz-range-track { height:6px; border-radius:3px; background:linear-gradient(90deg,var(--acc) var(--p,0%),var(--soft2) var(--p,0%)); }
input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:16px; height:16px; margin-top:-5px; border-radius:50%; background:var(--acc); border:0; box-shadow:0 1px 4px rgba(0,0,0,.35); }
input[type=range]::-moz-range-thumb { width:16px; height:16px; border-radius:50%; background:var(--acc); border:0; }
input[type=range]:disabled { cursor:default; } input[type=range]:disabled::-webkit-slider-thumb { opacity:0; } input[type=range]:disabled::-moz-range-thumb { opacity:0; }
.times { display:flex; justify-content:space-between; font-size:12px; color:var(--fg2); font-variant-numeric:tabular-nums; margin-top:-4px; }
.pct { min-width:38px; text-align:right; font-size:13px; color:var(--fg2); font-variant-numeric:tabular-nums; }

/* chips and panels */
.chips { display:flex; flex-wrap:wrap; justify-content:center; gap:8px; }
.chip { display:inline-flex; align-items:center; gap:6px; height:36px; min-width:44px; justify-content:center; padding:0 12px; border-radius:18px; background:var(--soft); font-size:13px; font-weight:500; --mdc-icon-size:19px; transition:background .15s; }
.chip.on { background:var(--acc); color:var(--on-acc); }
.chip.warn { background:var(--error-color,#db4437); color:#fff; }
.panel { border-radius:16px; background:var(--soft); padding:10px; display:flex; flex-direction:column; gap:4px; }
.panel h4 { margin:2px 6px 4px; font-size:13px; font-weight:600; color:var(--fg2); }
.scroll { max-height:320px; overflow-y:auto; overscroll-behavior:contain; display:flex; flex-direction:column; gap:2px; scrollbar-width:thin; }
.item { display:flex; align-items:center; gap:10px; width:100%; min-height:48px; padding:5px 8px; border-radius:11px; text-align:left; --mdc-icon-size:20px; }
.item > button.grow { display:flex; align-items:center; gap:10px; flex:1; min-width:0; text-align:left; }
.item .tx { flex:1; min-width:0; font-size:14px; } .item .tx .sub { font-size:12px; }
.item.on { background:var(--soft2); } .item.on .t { color:var(--acc); font-weight:600; }
.thumb { width:38px; height:38px; border-radius:8px; object-fit:cover; flex:none; background:var(--soft); display:grid; place-items:center; color:var(--fg2); }
.note { padding:14px 8px; text-align:center; color:var(--fg2); font-size:14px; }
.member { display:grid; grid-template-columns:auto 1fr; align-items:center; column-gap:6px; padding:2px 4px; }
.member .nm { font-size:14px; min-width:0; } .member .row { grid-column:2; }
.field { flex:1; min-width:0; height:42px; border-radius:12px; border:0; padding:0 14px; font:inherit; font-size:15px; color:var(--fg); background:var(--soft); }
.field::placeholder { color:var(--fg2); opacity:1; }
select.field option { color:#111; background:#fff; }

/* compact rows */
.compact { display:flex; flex-direction:column; gap:8px; padding:12px; }
.compact .top { display:flex; align-items:center; gap:12px; }
.compact .cover { width:60px; border-radius:12px; }
.compact .tx { flex:1; min-width:0; } .compact .title { font-size:16px; } .compact .sub { font-size:13px; }
.compact .btns { display:flex; align-items:center; flex:none; }
.compact .more { display:flex; flex-direction:column; gap:10px; padding-top:2px; }
@container (max-width:439px) { .compact .btns .opt { display:none; } }
@container (min-width:440px) { .compact .more .opt { display:none; } }

/* several players */
.multi { padding:14px; display:flex; flex-direction:column; gap:12px; }
.head { display:flex; align-items:center; gap:10px; min-height:40px; padding:0 4px; }
.head h2 { margin:0; font-size:19px; font-weight:700; flex:1; min-width:0; } .head .sub { font-size:13px; }
.list { display:flex; flex-direction:column; gap:10px; }
.list .scope { border-radius:18px; } .list .scope:not(.art) { background:var(--soft); }
.tiles { display:grid; gap:12px; grid-template-columns:repeat(auto-fill,minmax(min(var(--tile,160px),100%),1fr)); grid-auto-flow:dense; }
.tile { border-radius:18px; } .tile:not(.art) { background:var(--soft); }
.tile .cover { border-radius:0; } .tile .foot { padding:10px 12px 12px; display:flex; flex-direction:column; gap:4px; }
.tile .title { font-size:15px; } .tile .sub { font-size:13px; }
.tile .pp { position:absolute; right:10px; top:calc(100cqw - 54px); }
.tile { container-type:inline-size; }
.tile .tag { position:absolute; left:8px; top:8px; max-width:calc(100% - 16px); padding:4px 9px; border-radius:12px; font-size:12px; font-weight:600; color:#fff; background:rgba(10,10,14,.62); backdrop-filter:blur(8px); display:flex; gap:6px; align-items:center; }
.wide { grid-column:1/-1; border-radius:18px; } .wide:not(.art) { background:var(--soft); }
.strip { display:grid; gap:8px; grid-template-columns:repeat(auto-fill,minmax(min(190px,100%),1fr)); }
.pick { display:flex; align-items:center; gap:10px; padding:8px; border-radius:14px; background:var(--soft); text-align:left; min-width:0; }
.pick .cover { width:44px; border-radius:10px; } .pick .tx { flex:1; min-width:0; font-size:14px; } .pick .sub { font-size:12px; }
.pick.sel { box-shadow:inset 0 0 0 2px var(--acc); }
.off { opacity:.55; }
`;

/* ------------------------------------------------------------------ */
/* Base card                                                           */
/* ------------------------------------------------------------------ */

class BaseCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`;
    this._root = this.shadowRoot.querySelector("ha-card");
    this._ui = {};          // per player: { panel, open, lib, queue, ... }
    this._hold = {};        // slider values the user just set
    this._badImg = new Set();
    const r = this._root;
    r.addEventListener("click", (e) => this._onClick(e));
    r.addEventListener("input", (e) => this._onInput(e));
    r.addEventListener("change", (e) => this._onChange(e));
    r.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || !e.target.dataset?.enter) return;
      this._act(e.target.dataset.enter, e.target.dataset);
    });
    // error events do not bubble, so listen in the capture phase
    r.addEventListener("error", (e) => {
      if (e.target.nodeName !== "IMG") return;
      this._badImg.add(e.target.getAttribute("src"));
      this._schedule();
    }, true);
  }

  connectedCallback() {
    this._ro = new ResizeObserver(([en]) => {
      const wide = en.contentRect.width >= 460;
      if (wide !== this._wide) { this._wide = wide; this._schedule(); }
    });
    this._ro.observe(this);
    this._timer = setInterval(() => this._tick(), 1000);
    this._schedule();
  }
  disconnectedCallback() {
    this._ro?.disconnect();
    clearInterval(this._timer);
  }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!old || old.entities !== hass.entities || old.devices !== hass.devices ||
        old.language !== hass.language || old.themes !== hass.themes) {
      this._watchIds = null;
      return this._schedule();
    }
    if (old.states === hass.states) return;
    if (this._watch().some((id) => old.states[id] !== hass.states[id])) this._schedule();
  }
  get hass() { return this._hass; }

  /** All media players plus the buttons and switches this card shows. */
  _watch() {
    if (!this._watchIds) {
      const h = this._hass;
      this._watchIds = [
        ...Object.keys(h.states).filter((id) => id.startsWith("media_player.")),
        ...this._ids().flatMap((id) => Object.values(companions(h, id))),
        ...(this._config.extra_entities || []),
      ];
    }
    return this._watchIds;
  }

  _baseConfig(config) {
    if (config.show !== undefined && (typeof config.show !== "object" || Array.isArray(config.show))) {
      throw new Error("'show' must be a map, for example: show: { shuffle: false }");
    }
    this._config = { background: "artwork", accent_from_cover: true, seek_step: 10, volume_step: 5, ...config };
    this._watchIds = null;
    this._schedule();
  }

  get _t() {
    return translator(this._config.language || this._hass.locale?.language || this._hass.language);
  }
  _opts(id) {
    const own = (this._config.entities || []).find((e) => e?.entity === id) || {};
    return {
      name: own.name || (this._config.entity === id ? this._config.name : undefined),
      show: { ...SHOW_DEFAULTS, ...(this._config.show || {}), ...(own.show || {}) },
    };
  }
  _p(id) { return readPlayer(this._hass, id, this._opts(id)); }
  _u(id) { return (this._ui[id] ??= {}); }

  _schedule() {
    if (this._pending) return;
    this._pending = true;
    queueMicrotask(() => {
      this._pending = false;
      if (!this._hass || !this._config || !this.isConnected) return;
      const tpl = document.createElement("template");
      tpl.innerHTML = this._render().toString();
      morph(this._root, tpl.content);
      this._refreshQueues();
    });
  }

  _tick() {
    if (!this._hass || !this._config) return;
    for (const el of this._root.querySelectorAll("input[data-range=seek]")) {
      const p = this._p(el.dataset.e);
      if (!p.playing || this._hold[`seek:${p.id}`]) continue;
      this._paintSeek(el, position(p), p.duration);
    }
  }
  _paintSeek(el, pos, dur) {
    el.value = pos;
    el.style.setProperty("--p", `${dur ? (pos / dur) * 100 : 0}%`);
    const label = el.parentElement.querySelector("[data-pos]");
    if (label) label.textContent = fmtTime(pos);
  }

  /* ---------- services and events ---------- */

  _call(domain, service, data, entity) {
    return this._hass.callService(domain, service, data || {}, { entity_id: entity });
  }
  _toast(message) { fire(this, "hass-notification", { message }); }

  _onClick(e) {
    const el = e.target.closest("[data-act]");
    if (!el || el.disabled) return;
    e.stopPropagation();
    this._act(el.dataset.act, el.dataset);
  }

  _onInput(e) {
    const el = e.target;
    const { range, e: id } = el.dataset;
    if (!range) return;
    this._hold[`${range}:${id}`] = { v: Number(el.value), drag: true };
    if (range === "seek") return this._paintSeek(el, Number(el.value), Number(el.max));
    el.style.setProperty("--p", `${el.value}%`);
    const pct = el.parentElement.querySelector(".pct");
    if (pct) pct.textContent = `${el.value}%`;
  }

  _onChange(e) {
    const el = e.target;
    const { range, e: id } = el.dataset;
    if (!range) return;
    const v = Number(el.value);
    const key = `${range}:${id}`;
    // Keep the chosen value on screen until the player reports back.
    const hold = (this._hold[key] = { v });
    setTimeout(() => {
      if (this._hold[key] === hold) { delete this._hold[key]; this._schedule(); }
    }, 1500);
    const sent = range === "seek"
      ? this._call("media_player", "media_seek", { seek_position: v }, id)
      : this._call("media_player", "volume_set", { volume_level: v / 100 }, id);
    Promise.resolve(sent).catch(() => {});
  }

  async _act(act, d) {
    try {
      await this._perform(act, d);
    } catch (err) {
      // callService already shows its own error; this keeps the rest quiet.
      console.warn(`[${MULTI}] ${act} failed`, err);
    }
    this._schedule();
  }

  async _perform(act, d) {
    const id = d.e;
    const h = this._hass;
    const mp = (service, data) => this._call("media_player", service, data, id);
    const p = id && h.states[id] ? this._p(id) : null;
    const u = id ? this._u(id) : null;
    switch (act) {
      case "play_pause":
        if (p.playing) return mp(p.has(F.PAUSE) ? "media_pause" : "media_stop");
        return mp("media_play");
      case "stop": return mp("media_stop");
      case "previous": return mp("media_previous_track");
      case "next": return mp("media_next_track");
      case "seek": return mp("media_seek", { seek_position: clamp(position(p) + Number(d.v), 0, p.duration) });
      case "shuffle": return mp("shuffle_set", { shuffle: !p.a.shuffle });
      case "repeat": return mp("repeat_set", { repeat: { off: "all", all: "one", one: "off" }[p.a.repeat] || "all" });
      case "power": return mp(["off", "standby"].includes(p.state) ? "turn_on" : "turn_off");
      case "mute": return mp("volume_mute", { is_volume_muted: !p.muted });
      case "volume": {
        if (!p.has(F.VOLUME_SET)) return mp(Number(d.v) > 0 ? "volume_up" : "volume_down");
        const v = clamp(p.volume + Number(d.v) * this._config.volume_step, 0, 100);
        return mp("volume_set", { volume_level: v / 100 });
      }
      case "favorite":
        await this._call("button", "press", {}, p.comp.favorite);
        u.fav = p.title + p.artist;
        return this._toast(this._t("fav_added"));
      case "toggle": return this._call("switch", "toggle", {}, d.v);
      case "extra": {
        const dom = d.v.split(".")[0];
        const service = { button: "press", input_button: "press", scene: "turn_on", script: "turn_on" }[dom];
        return service ? this._call(dom, service, {}, d.v) : this._call("homeassistant", "toggle", {}, d.v);
      }
      case "more": return fire(this, "hass-more-info", { entityId: id });
      case "clear":
        if (!u.confirm) {
          u.confirm = true;
          setTimeout(() => { u.confirm = false; this._schedule(); }, 3000);
          return;
        }
        u.confirm = false;
        await mp("clear_playlist");
        u.queueKey = null;
        return;
      case "panel":
        u.panel = u.panel === d.v ? null : d.v;
        u.queueKey = null;
        if (u.panel === "library" && !u.lib) this._browse(id);
        return;
      case "source": return mp("select_source", { source: d.v });
      case "sound_mode": return mp("select_sound_mode", { sound_mode: d.v });
      case "join":
        return (p.a.group_members || []).includes(d.v)
          ? this._call("media_player", "unjoin", {}, d.v)
          : mp("join", { group_members: [d.v] });
      case "transfer":
        await this._call("music_assistant", "transfer_queue", { source_player: id, auto_play: true }, d.v);
        u.panel = null;
        if (this._selected === id) this._selected = d.v;
        return;
      case "queue_play":
        return this._call("music_assistant", "play_media", { media_id: d.v, enqueue: "play" }, id);
      case "browse": return this._browse(id, u.lib.items[Number(d.v)]);
      case "browse_back": {
        const stack = u.lib.stack;
        stack.pop();
        return this._browse(id, stack.pop() || null);
      }
      case "lib_play":
      case "lib_add": {
        const item = u.lib.items[Number(d.v)];
        return mp("play_media", {
          media_content_id: item.media_content_id, media_content_type: item.media_content_type,
          enqueue: act === "lib_add" ? "add" : "replace",
        });
      }
      case "search": {
        const q = this._root.querySelector(`input[data-enter=search][data-e="${id}"]`)?.value.trim();
        return q ? this._search(id, q) : this._browse(id);
      }
      case "announce": {
        const box = this._root.querySelector(`input[data-enter=announce][data-e="${id}"]`);
        const engine = this._root.querySelector(`select[data-tts="${id}"]`)?.value;
        const message = box?.value.trim();
        if (!message || !engine) return;
        await this._call("music_assistant", "play_announcement", { message, tts_entity_id: engine }, id);
        box.value = "";
        return this._toast(this._t("announced"));
      }
      case "expand": u.open = !u.open; return;
      case "select": this._selected = id; return;
      case "pause_all":
        return Promise.all(this._ids().map((i) => this._p(i)).filter((x) => x.playing)
          .map((x) => this._call("media_player", x.has(F.PAUSE) ? "media_pause" : "media_stop", {}, x.id)));
    }
  }

  /* ---------- library and queue ---------- */

  async _load(id, stack, request, pick) {
    const u = this._u(id);
    const lib = (u.lib = { stack, items: [], loading: true, title: u.lib?.title });
    this._schedule();
    try {
      const res = await this._hass.callWS(request);
      lib.items = pick(res) || [];
      lib.title = res.title;
    } catch (_) { lib.error = true; }
    lib.loading = false;
    this._schedule();
  }
  _browse(id, item) {
    const u = this._u(id);
    const stack = item ? [...(u.lib?.stack || []), item] : [];
    const where = item?.media_content_id !== undefined
      ? { media_content_id: item.media_content_id, media_content_type: item.media_content_type } : {};
    if (item?.search) return this._search(id, item.search);
    return this._load(id, stack, { type: "media_player/browse_media", entity_id: id, ...where },
      (r) => r.children?.filter((x) => !NOT_MUSIC.test(x.media_content_id)));
  }
  _search(id, q) {
    return this._load(id, [{ search: q, title: q }],
      { type: "media_player/search_media", entity_id: id, search_query: q }, (r) => r.result);
  }

  _refreshQueues() {
    for (const [id, u] of Object.entries(this._ui)) {
      if (u.panel !== "queue" || !this._hass.states[id]) continue;
      const a = this._hass.states[id].attributes;
      const key = [a.media_content_id, a.media_title, a.active_queue, a.shuffle].join("|");
      if (u.queueKey === key) continue;
      u.queueKey = key;
      this._loadQueue(id, u, key);
    }
  }
  async _loadQueue(id, u, key) {
    const get = async (data) => {
      const r = await this._hass.callService("music_assistant", "get_queue", data, { entity_id: id }, false, true);
      return r?.response?.[id];
    };
    let q;
    try {
      q = await get({ limit: 100 });
      if (q?.current_index > 80) q = { ...(await get({ limit: 100, offset: q.current_index })), first: 0 };
    } catch (_) {
      // Older Home Assistant versions have no limit field and only report current and next.
      try { q = await get({}); } catch (__) { q = null; }
    }
    if (u.queueKey !== key) return;
    if (!q) u.queue = { error: true };
    else if (Array.isArray(q.queue_items)) u.queue = { items: q.queue_items.slice(q.first ?? q.current_index ?? 0) };
    else u.queue = { items: [q.current_item, q.next_item].filter(Boolean) };
    this._schedule();
  }

  /* ---------- building blocks ---------- */

  _accent(p) {
    if (!this._config.accent_from_cover || !p.art || this._badImg.has(p.art)) return "";
    const c = coverHue(p.art, this);
    if (!c) return "";
    const onArt = this._config.background === "artwork";
    const dark = onArt || this._hass.themes?.darkMode;
    const l = dark ? 72 : 38;
    return `--acc:hsl(${c[0]} ${c[1]}% ${l}%);--on-acc:${dark ? "#111" : "#fff"}`;
  }
  _scope(p, cls, content, attrs = "") {
    const art = this._config.background === "artwork" && p.art && !p.dead && !this._badImg.has(p.art);
    return html`<div class="scope ${cls} ${art ? "art" : ""} ${p.active ? "" : "quiet"} ${p.dead ? "off" : ""}"
      data-key="${cls.split(" ")[0]}-${p.id}" style="${this._accent(p)}">
      <div class="backdrop" ${art ? "" : html`hidden`}>${art && html`<img src="${p.art}" alt="">`}</div>
      ${content}</div>`;
  }
  _btn(act, icon, label, p, o = {}) {
    return html`<button class="ib ${o.cls || ""} ${o.on ? "on" : ""}" data-act="${act}" data-e="${p.id}"
      data-v="${o.v ?? ""}" aria-label="${label}" title="${label}" data-key="${o.key || act}"
      ${o.on !== undefined && html`aria-pressed="${o.on ? "true" : "false"}"`}><ha-icon icon="${icon}"></ha-icon></button>`;
  }
  _cover(p, small, act = "more") {
    const ok = p.art && !this._badImg.has(p.art);
    const icon = p.a.icon || (p.fixedGroup ? "mdi:speaker-multiple" : "mdi:music");
    return html`<button class="cover ${small ? "s" : ""}" data-act="${act}" data-e="${p.id}" aria-label="${p.name}">
      ${ok ? html`<img src="${p.art}" alt="" data-key="i">` : html`<span class="ph" data-key="p"><ha-icon icon="${icon}"></ha-icon></span>`}
    </button>`;
  }
  _eq(p) { return p.state === "playing" && html`<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>`; }
  _who(p, s, brief) {
    const t = this._t;
    const bits = [s.state && !(brief && p.playing) && t(p.state), s.active_source && p.a.source].filter(Boolean);
    if (!s.player_name && !bits.length) return "";
    return html`<div class="who">${s.state && this._eq(p)}
      <span class="trunc">${s.player_name && html`<b>${p.name}</b>`}${s.player_name && bits.length ? " · " : ""}${bits.join(" · ")}</span>
      ${p.playing && !p.duration && p.title && html`<span class="live">${t("live")}</span>`}</div>`;
  }
  _titles(p, s) {
    const t = this._t;
    if (p.missing) return html`<div class="title trunc">${p.name}</div><div class="sub">${t("not_found")}</div>`;
    const sub = [s.artist && p.artist, s.album && p.album !== p.title && p.album].filter(Boolean).join(" · ");
    return html`${s.title && html`<div class="title trunc" title="${p.title}">${p.title || t(p.dead ? "unavailable" : "nothing")}</div>`}
      ${sub && html`<div class="sub trunc">${sub}</div>`}`;
  }
  _playBtn(p, cls) {
    const icon = p.playing ? (p.has(F.PAUSE) ? "mdi:pause" : "mdi:stop") : "mdi:play";
    return this._btn("play_pause", icon, this._t(p.playing ? "pause" : "play"), p, { cls });
  }
  _favorite(p, s) {
    if (!s.favorite || !p.comp.favorite || !p.active || !p.title) return "";
    const on = this._u(p.id).fav === p.title + p.artist;
    return this._btn("favorite", on ? "mdi:heart" : "mdi:heart-outline", this._t("favorite"), p, { on });
  }
  _transport(p, s, compact) {
    const t = this._t;
    const step = this._config.seek_step;
    const seekable = p.has(F.SEEK) && p.duration > 0;
    const rep = p.a.repeat || "off";
    const b = [
      s.shuffle && p.has(F.SHUFFLE) && this._btn("shuffle", "mdi:shuffle-variant", t("shuffle"), p, { on: !!p.a.shuffle, cls: "dim" }),
      s.seek_backward && seekable && this._btn("seek", "mdi:rewind", `${t("seek_backward")} ${step}s`, p, { v: -step, key: "sb" }),
      s.previous && p.has(F.PREV) && this._btn("previous", "mdi:skip-previous", t("previous"), p, { cls: compact ? "opt" : "skip" }),
      !compact && s.play_pause && (p.has(F.PLAY) || p.has(F.PAUSE)) && this._playBtn(p, "big"),
      s.stop && p.has(F.STOP) && this._btn("stop", "mdi:stop", t("stop"), p),
      s.next && p.has(F.NEXT) && this._btn("next", "mdi:skip-next", t("next"), p, { cls: compact ? "opt" : "skip" }),
      s.seek_forward && seekable && this._btn("seek", "mdi:fast-forward", `${t("seek_forward")} ${step}s`, p, { v: step, key: "sf" }),
      s.repeat && p.has(F.REPEAT) && this._btn("repeat", rep === "one" ? "mdi:repeat-once" : "mdi:repeat", t("repeat"), p, { on: rep !== "off", cls: "dim" }),
    ].filter(Boolean);
    return b.length ? html`<div class="transport" data-key="tr">${b}</div>` : "";
  }
  _progress(p, s) {
    if (!s.progress || !p.duration || !p.active) return "";
    const pos = this._hold[`seek:${p.id}`]?.v ?? position(p);
    return html`<div data-key="pg"><input type="range" data-range="seek" data-e="${p.id}" min="0" max="${p.duration}" step="1"
      value="${Math.floor(pos)}" style="--p:${(pos / p.duration) * 100}%" aria-label="${this._t("progress")}" ${!p.has(F.SEEK) && html`disabled`}>
      ${s.time && html`<div class="times"><span data-pos>${fmtTime(pos)}</span><span>${fmtTime(p.duration)}</span></div>`}</div>`;
  }
  _volume(p, s) {
    const t = this._t;
    const set = p.has(F.VOLUME_SET);
    const v = this._hold[`volume:${p.id}`]?.v ?? p.volume;
    const slider = s.volume_slider && set;
    const steps = s.volume_buttons && (set || p.has(F.VOLUME_STEP));
    const mute = s.mute && p.has(F.VOLUME_MUTE);
    if (!slider && !steps && !mute) return "";
    const icon = p.muted ? "mdi:volume-off" : v < 1 ? "mdi:volume-low" : v < 50 ? "mdi:volume-medium" : "mdi:volume-high";
    return html`<div class="row" data-key="vol" style="${slider ? "" : "justify-content:center"}">
      ${mute && this._btn("mute", icon, t("mute"), p, { on: p.muted })}
      ${steps && this._btn("volume", "mdi:minus", t("volume_down"), p, { v: -1, key: "vd" })}
      ${slider && html`<input type="range" data-range="volume" data-e="${p.id}" min="0" max="100" step="1" value="${v}"
        style="--p:${v}%;${p.muted ? "opacity:.45" : ""}" aria-label="Volume ${p.name}">`}
      ${steps && this._btn("volume", "mdi:plus", t("volume_up"), p, { v: 1, key: "vu" })}
      ${s.volume_percentage && set && html`<span class="pct">${v}%</span>`}</div>`;
  }

  _chips(p, s) {
    const t = this._t;
    const u = this._u(p.id);
    const chip = (act, v, icon, label, on, text) => html`<button class="chip ${on ? "on" : ""} ${act === "clear" && u.confirm ? "warn" : ""}"
      data-act="${act}" data-e="${p.id}" data-v="${v}" data-key="${act}-${v}" title="${label}" aria-label="${label}"
      aria-pressed="${on ? "true" : "false"}"><ha-icon icon="${icon}"></ha-icon>${text && html`<span>${text}</span>`}</button>`;
    const sw = (key, icon) => s[key] && p.comp[key] &&
      chip("toggle", p.comp[key], icon, t(key), this._hass.states[p.comp[key]].state === "on", t(key));
    const members = (p.a.group_members || []).length;
    const out = [
      ...this._panelKeys(p, s).map(([key, icon]) =>
        chip("panel", key, icon, t(key), u.panel === key, key === "group" && members > 1 ? String(members) : "")),
      sw("crossfade", "mdi:shuffle-disabled"),
      sw("autoplay", "mdi:infinity"),
      ...(this._config.extra_entities || []).filter((id) => this._hass.states[id]).map((id) => {
        const st = this._hass.states[id];
        const icons = { script: "mdi:script-text-play", scene: "mdi:palette", button: "mdi:gesture-tap-button", input_button: "mdi:gesture-tap-button" };
        return chip("extra", id, st.attributes.icon || icons[id.split(".")[0]] || "mdi:toggle-switch-outline",
          st.attributes.friendly_name || id, st.state === "on", st.attributes.friendly_name || id);
      }),
      s.clear_queue && p.has(F.CLEAR) && chip("clear", "", "mdi:playlist-remove", t("clear_queue"), false, u.confirm ? t("confirm_clear") : ""),
      s.power && (p.has(F.TURN_ON) || p.has(F.TURN_OFF)) && chip("power", "", "mdi:power", t("power"), !["off", "standby"].includes(p.state)),
      s.more_info && chip("more", "", "mdi:dots-horizontal", t("more_info"), false),
    ].filter(Boolean);
    return out.length ? html`<div class="chips" data-key="chips">${out}</div>` : "";
  }
  _panelKeys(p, s) {
    return [
      ["queue", "mdi:playlist-music", p.ma],
      ["library", "mdi:magnify", p.has(F.BROWSE)],
      ["group", "mdi:speaker-multiple", p.has(F.GROUPING) || p.fixedGroup],
      ["transfer", "mdi:cast-audio", p.ma],
      ["source", "mdi:import", p.has(F.SELECT_SOURCE) && p.a.source_list?.length],
      ["sound_mode", "mdi:tune-variant", p.has(F.SOUND_MODE) && p.a.sound_mode_list?.length],
      ["announce", "mdi:bullhorn-outline", p.ma],
    ].filter(([key, , possible]) => s[key] && possible);
  }

  _panel(p, s) {
    const u = this._u(p.id);
    if (!u.panel || !this._panelKeys(p, s).some(([k]) => k === u.panel)) return "";
    return html`<div class="panel" data-key="panel-${u.panel}">${this[`_panel_${u.panel}`](p, u)}</div>`;
  }
  _thumb(url, icon) {
    const src = url && (url.startsWith("/") && this._hass.hassUrl ? this._hass.hassUrl(url) : url);
    return src && !this._badImg.has(src)
      ? html`<img class="thumb" src="${src}" alt="" loading="lazy" data-key="ti">`
      : html`<span class="thumb" data-key="tp"><ha-icon icon="${icon}"></ha-icon></span>`;
  }
  _choices(p, act, list, current) {
    return html`<div class="scroll">${list.map((x) => html`<button class="item ${x === current ? "on" : ""}" data-act="${act}" data-e="${p.id}" data-v="${x}">
      <span class="tx t trunc">${x}</span>${x === current && html`<ha-icon icon="mdi:check"></ha-icon>`}</button>`)}</div>`;
  }
  _panel_source(p) { return this._choices(p, "source", p.a.source_list, p.a.source); }
  _panel_sound_mode(p) { return this._choices(p, "sound_mode", p.a.sound_mode_list, p.a.sound_mode); }

  _panel_queue(p, u) {
    const t = this._t;
    const q = u.queue;
    if (!q) return html`<div class="note">${t("loading")}</div>`;
    if (q.error) return html`<div class="note">${t("failed")}</div>`;
    if (!q.items.length) return html`<div class="note">${t("queue_empty")}</div>`;
    return html`<div class="scroll">${q.items.map((it, i) => {
      const m = it.media_item || {};
      const artists = (m.artists || []).map((a) => a.name).join(", ");
      return html`<button class="item ${i === 0 ? "on" : ""}" data-act="${i === 0 ? "none" : "queue_play"}" data-e="${p.id}" data-v="${m.uri || ""}">
        ${this._thumb(m.image || m.album?.image, "mdi:music-note")}
        <span class="tx"><div class="t trunc">${m.name || it.name}</div>
          <div class="sub trunc">${i === 0 ? [t("now"), it.stream_title || artists].filter(Boolean).join(" · ") : artists}</div></span>
        ${it.duration && html`<span class="pct">${fmtTime(it.duration)}</span>`}</button>`;
    })}</div>`;
  }

  _panel_library(p, u) {
    const t = this._t;
    const lib = u.lib || { items: [], stack: [], loading: true };
    const icons = { artist: "mdi:account-music", album: "mdi:album", playlist: "mdi:playlist-music", track: "mdi:music-note", directory: "mdi:folder-music", podcast: "mdi:podcast", genre: "mdi:tag" };
    return html`<div class="row">
        ${lib.stack.length ? this._btn("browse_back", "mdi:arrow-left", t("back"), p) : ""}
        ${p.has(F.SEARCH) ? html`<input class="field" data-key="q" type="search" data-enter="search" data-e="${p.id}" placeholder="${t("search")}" aria-label="${t("search")}">
          ${this._btn("search", "mdi:magnify", t("search"), p)}` : html`<span class="tx trunc">${lib.title || ""}</span>`}</div>
      ${lib.stack.length ? html`<h4 data-key="h">${lib.stack.map((x) => x.title).join(" › ")}</h4>` : ""}
      ${lib.loading ? html`<div class="note" data-key="n">${t("loading")}</div>`
        : lib.error ? html`<div class="note" data-key="n">${t("failed")}</div>`
        : !lib.items.length ? html`<div class="note" data-key="n">${t("empty")}</div>`
        : html`<div class="scroll" data-key="s-${lib.stack.map((x) => x.title).join("/")}">${lib.items.slice(0, 200).map((it, i) => html`<div class="item">
          <button class="grow" data-act="${it.can_expand ? "browse" : "lib_play"}" data-e="${p.id}" data-v="${i}">
            ${this._thumb(it.thumbnail, icons[it.media_class] || "mdi:music")}
            <span class="tx t trunc">${it.title}</span></button>
          ${it.can_play && it.can_expand ? this._btn("lib_play", "mdi:play", t("play"), p, { v: i }) : ""}
          ${it.can_play ? this._btn("lib_add", "mdi:playlist-plus", t("add"), p, { v: i }) : ""}
          ${it.can_expand ? html`<ha-icon icon="mdi:chevron-right" data-key="c"></ha-icon>` : ""}</div>`)}</div>`}`;
  }

  /** Available players of the same integration, for grouping and moving music. */
  _peers(p) {
    const plat = this._hass.entities?.[p.id]?.platform;
    return Object.keys(this._hass.states)
      .filter((id) => id.startsWith("media_player.") && id !== p.id && !this._hass.entities?.[id]?.hidden &&
        this._hass.entities?.[id]?.platform === plat)
      .map((id) => this._p(id)).filter((x) => !x.dead)
      .sort((a, b) => a.name.localeCompare(b.name));
  }
  _panel_group(p) {
    const t = this._t;
    const members = p.a.group_members || [];
    const vol = { volume_slider: true, volume_percentage: true };
    const row = (x, on, locked) => html`<div class="member" data-key="${x.id}">
      ${locked ? html`<span class="ib"><ha-icon icon="mdi:speaker"></ha-icon></span>`
        : this._btn("join", on ? "mdi:checkbox-marked-circle" : "mdi:checkbox-blank-circle-outline", x.name, p, { v: x.id, on })}
      <span class="nm trunc">${x.name}</span>${on && this._volume(x, vol)}</div>`;
    if (p.fixedGroup) {
      return html`<h4>${t("fixed_group")}</h4>${members.filter((id) => id !== p.id).map((id) => row(this._p(id), true, true))}`;
    }
    const others = this._peers(p).filter((x) => x.has(F.GROUPING) && !x.fixedGroup);
    if (!others.length) return html`<div class="note">${t("no_others")}</div>`;
    return html`<h4>${t("group")}</h4>${members.length > 1 && row(p, true, true)}
      ${others.map((x) => row(x, members.includes(x.id), false))}`;
  }
  _panel_transfer(p) {
    const t = this._t;
    const others = this._peers(p);
    if (!others.length) return html`<div class="note">${t("no_others")}</div>`;
    return html`<h4>${t("transfer_to")}</h4><div class="scroll">${others.map((x) => html`<button class="item" data-act="transfer" data-e="${p.id}" data-v="${x.id}">
      ${this._thumb(x.active ? x.art : "", x.fixedGroup ? "mdi:speaker-multiple" : "mdi:speaker")}
      <span class="tx"><div class="t trunc">${x.name}</div><div class="sub trunc">${t(x.state)}</div></span>
      <ha-icon icon="mdi:arrow-right"></ha-icon></button>`)}</div>`;
  }
  _panel_announce(p) {
    const t = this._t;
    const engines = Object.keys(this._hass.states).filter((id) => id.startsWith("tts."));
    if (!engines.length) return html`<div class="note">${t("no_tts")}</div>`;
    const chosen = this._config.tts_entity;
    return html`<div class="row"><input class="field" data-enter="announce" data-e="${p.id}" placeholder="${t("message")}" aria-label="${t("message")}">
      ${this._btn("announce", "mdi:send", t("send"), p)}</div>
      <select class="field" data-tts="${p.id}" aria-label="${t("ed_tts")}" style="flex:none;margin-top:6px">${engines.map((id) =>
        html`<option value="${id}" ${id === chosen && html`selected`}>${this._hass.states[id].attributes.friendly_name || id}</option>`)}</select>`;
  }

  /* ---------- player layouts ---------- */

  _full(p, layout, cls = "") {
    const s = this._opts(p.id).show;
    const wide = layout === "horizontal" || (layout === "auto" && this._wide);
    return this._scope(p, cls, html`<div class="player ${wide ? "horizontal" : ""}">
      <div class="main">${this._cover(p)}
        <div class="body">${this._who(p, s)}
          <div class="titles" data-key="ti"><div>${this._titles(p, s)}</div>${this._favorite(p, s)}</div>
          ${!p.dead && [this._progress(p, s), this._transport(p, s), this._volume(p, s), wide ? this._chips(p, s) : ""]}
        </div></div>
      ${!p.dead && [wide ? "" : this._chips(p, s), this._panel(p, s)]}</div>`);
  }
  _compact(p, { expandable, cls = "" } = {}) {
    const s = this._opts(p.id).show;
    const t = this._t;
    const open = !expandable || this._u(p.id).open;
    return this._scope(p, cls, html`<div class="compact">
      <div class="top">${this._cover(p, true, expandable ? "expand" : "more")}
        <div class="tx">${this._who(p, s, true)}${this._titles(p, s)}</div>
        ${!p.dead && html`<div class="btns">
          ${s.previous && p.has(F.PREV) && this._btn("previous", "mdi:skip-previous", t("previous"), p, { cls: "opt" })}
          ${s.play_pause && (p.has(F.PLAY) || p.has(F.PAUSE)) && this._playBtn(p, "mid")}
          ${s.next && p.has(F.NEXT) && this._btn("next", "mdi:skip-next", t("next"), p, { cls: "opt" })}
          ${expandable && this._btn("expand", open ? "mdi:chevron-up" : "mdi:chevron-down", t("expand"), p, { cls: "dim" })}</div>`}</div>
      ${!p.dead && (p.active || open) && this._volume(p, s)}
      ${!p.dead && open && html`<div class="more" data-key="more">${this._progress(p, s)}
        <div class="row" style="justify-content:center" data-key="tf">${this._transport(p, s, true)}${this._favorite(p, s)}</div>
        ${this._chips(p, s)}${this._panel(p, s)}</div>`}</div>`);
  }
}

/* ------------------------------------------------------------------ */
/* Card: one player                                                    */
/* ------------------------------------------------------------------ */

class PlayerCard extends BaseCard {
  setConfig(config) {
    if (!config.entity || !String(config.entity).startsWith("media_player.")) {
      throw new Error("Choose a media_player entity / Kies een media_player-entiteit");
    }
    this._baseConfig({ layout: "auto", ...config });
  }
  _ids() { return [this._config.entity]; }
  _render() {
    const p = this._p(this._config.entity);
    return this._config.layout === "compact" ? this._compact(p, { cls: "fill" }) : this._full(p, this._config.layout, "fill");
  }
  getCardSize() { return this._config?.layout === "compact" ? 3 : 8; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
  static getConfigElement() { return document.createElement(`${SINGLE}-editor`); }
  static getStubConfig(hass) {
    const all = Object.keys(hass.states).filter((id) => id.startsWith("media_player."));
    const ma = all.filter((id) => isMA(hass, id) && hass.states[id].state !== "unavailable");
    return { entity: ma.find((id) => hass.states[id].state === "playing") || ma[0] || all[0] || "" };
  }
}

/* ------------------------------------------------------------------ */
/* Card: several players                                               */
/* ------------------------------------------------------------------ */

class PlayersCard extends BaseCard {
  setConfig(config) {
    if (config.entities !== undefined && !Array.isArray(config.entities)) throw new Error("'entities' must be a list");
    this._baseConfig({ layout: "featured", playing_first: true, hide_unavailable: true, min_tile_width: 160, ...config });
  }
  /** Explicit players first, then everything with the label; without either: all Music Assistant players. */
  _ids() {
    const c = this._config, h = this._hass;
    const ids = (c.entities || []).map((e) => (typeof e === "string" ? e : e?.entity)).filter(Boolean);
    const all = () => Object.keys(h.states).filter((id) => id.startsWith("media_player.") && !h.entities?.[id]?.hidden);
    const byName = (a, b) => this._p(a).name.localeCompare(this._p(b).name);
    if (c.label) {
      ids.push(...all().filter((id) => {
        const reg = h.entities?.[id];
        return reg?.labels?.includes(c.label) || h.devices?.[reg?.device_id]?.labels?.includes(c.label);
      }).sort(byName));
    } else if (!ids.length) {
      ids.push(...all().filter((id) => isMA(h, id)).sort(byName));
    }
    const skip = new Set(c.exclude || []);
    return [...new Set(ids)].filter((id) => !skip.has(id));
  }
  _render() {
    const c = this._config, t = this._t;
    let players = this._ids().map((id) => this._p(id));
    if (c.hide_unavailable) players = players.filter((p) => !p.dead);
    if (c.hide_idle) players = players.filter((p) => p.active);
    const rank = (p) => (p.playing ? 0 : p.active ? 1 : p.dead ? 3 : 2);
    const sorted = c.playing_first ? [...players].sort((a, b) => rank(a) - rank(b)) : players;
    const show = { ...SHOW_DEFAULTS, ...(c.show || {}) };
    const busy = players.filter((p) => p.playing).length;
    const head = show.header && (c.title || (show.pause_all && busy > 0)) ? html`<div class="head" data-key="head">
      <h2 class="trunc">${c.title || ""}</h2>
      ${busy > 0 && html`<span class="sub">${busy} ${t("players_active")}</span>`}
      ${show.pause_all && busy > 0 && html`<button class="chip" data-act="pause_all" title="${t("pause_all")}" aria-label="${t("pause_all")}"><ha-icon icon="mdi:pause"></ha-icon></button>`}</div>` : "";
    if (!players.length) {
      return html`<div class="multi">${head}<div class="note">${t(c.hide_idle && this._ids().length ? "nothing" : "no_players")}</div></div>`;
    }
    if (c.layout === "list") {
      return html`<div class="multi">${head}<div class="list" data-key="list">${sorted.map((p) => this._compact(p, { expandable: true, cls: "li" }))}</div></div>`;
    }
    if (c.layout === "grid") {
      const open = sorted.find((p) => p.id === this._selected && this._u(p.id).open);
      return html`<div class="multi">${head}<div class="tiles" data-key="tiles" style="--tile:${Number(c.min_tile_width) || 160}px">
        ${sorted.map((p) => html`${this._tile(p)}${open === p && this._full(p, "auto", "wide")}`)}</div></div>`;
    }
    // Featured: the user's choice, otherwise whatever is playing. Tiles keep their order so they do not jump around.
    const main = players.find((p) => p.id === this._selected) || sorted[0];
    return html`${this._full(main, "auto", "main-player")}
      ${(head || players.length > 1) && html`<div class="multi" data-key="rest">${head}
        ${players.length > 1 && html`<div class="strip" data-key="strip">${players.map((p) => this._pick(p, p === main))}</div>`}</div>`}`;
  }
  _pick(p, sel) {
    const t = this._t;
    return html`<button class="pick ${sel ? "sel" : ""} ${p.dead ? "off" : ""}" data-act="select" data-e="${p.id}" data-key="${p.id}" aria-pressed="${sel ? "true" : "false"}" style="${this._config.background === "artwork" ? "" : this._accent(p)}">
      <span class="cover s">${p.art && !this._badImg.has(p.art) ? html`<img src="${p.art}" alt="" data-key="i">` : html`<span class="ph" data-key="p"><ha-icon icon="${p.fixedGroup ? "mdi:speaker-multiple" : "mdi:speaker"}"></ha-icon></span>`}</span>
      <span class="tx"><div class="trunc"><b>${p.name}</b></div><div class="sub trunc">${p.active && p.title ? p.title : t(p.state)}</div></span>${this._eq(p)}</button>`;
  }
  _tile(p) {
    const s = this._opts(p.id).show;
    return this._scope(p, "tile", html`${this._cover(p, false, "tile")}
      ${s.player_name && html`<span class="tag" data-key="tag"><span class="trunc">${p.name}</span>${s.state && this._eq(p)}</span>`}
      ${s.play_pause && !p.dead && (p.has(F.PLAY) || p.has(F.PAUSE)) && html`<span class="pp" data-key="pp">${this._playBtn(p, "mid")}</span>`}
      <div class="foot">${this._titles(p, s)}${!p.dead && this._volume(p, { ...s, volume_buttons: false, volume_percentage: false })}</div>`);
  }
  async _perform(act, d) {
    if (act !== "tile") return super._perform(act, d);
    const same = this._selected === d.e && this._u(d.e).open;
    this._selected = d.e;
    this._u(d.e).open = !same;
  }
  getCardSize() { return 10; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
  static getConfigElement() { return document.createElement(`${MULTI}-editor`); }
  static getStubConfig(hass) {
    const label = "music_assistant_player";
    const used = [...Object.values(hass.entities || {}), ...Object.values(hass.devices || {})].some((x) => x.labels?.includes(label));
    return { title: "Music", layout: "featured", ...(used ? { label } : {}) };
  }
}

/* ------------------------------------------------------------------ */
/* Visual editors                                                      */
/* ------------------------------------------------------------------ */

class BaseEditor extends HTMLElement {
  setConfig(config) { this._config = config; this._update(); }
  set hass(hass) { this._hass = hass; this._update(); }
  async connectedCallback() {
    // ha-form is loaded lazily by Home Assistant; asking a built-in card for its editor pulls it in.
    if (!customElements.get("ha-form")) {
      try {
        const helpers = await window.loadCardHelpers?.();
        const card = await helpers?.createCardElement({ type: "entities", entities: [] });
        await card?.constructor.getConfigElement?.();
      } catch (_) { /* the form appears as soon as ha-form is defined */ }
    }
    this._update();
  }
  _select(name, options) {
    const t = this._t;
    return { name, selector: { select: { mode: "dropdown", options: options.map((o) => ({ value: o, label: t(`o_${o}`) })) } } };
  }
  _toggles(title, icon, items) {
    return {
      type: "expandable", name: "", flatten: true, title: this._t(title), icon,
      schema: [{ type: "grid", name: "", schema: items.map(([key]) => ({ name: `show_${key}`, selector: { boolean: {} } })) }],
    };
  }
  _schema() {
    const mp = { domain: "media_player" };
    return [
      ...this._head(mp),
      this._toggles("ed_info", "mdi:text", SHOW_GROUPS.info),
      this._toggles("ed_playback", "mdi:play-pause", SHOW_GROUPS.playback),
      this._toggles("ed_volume", "mdi:volume-high", SHOW_GROUPS.volume),
      this._toggles("ed_ma", "mdi:music-circle", SHOW_GROUPS.ma),
      this._toggles("ed_panels", "mdi:view-carousel", SHOW_GROUPS.panels),
      {
        type: "expandable", name: "", flatten: true, title: this._t("ed_adv"), icon: "mdi:cog",
        schema: [
          { type: "grid", name: "", schema: [
            { name: "seek_step", selector: { number: { min: 5, max: 120, step: 5, mode: "box" } } },
            { name: "volume_step", selector: { number: { min: 1, max: 20, step: 1, mode: "box" } } },
          ] },
          { name: "tts_entity", selector: { entity: { filter: { domain: "tts" } } } },
          { name: "extra_entities", selector: { entity: { multiple: true, filter: { domain: ["script", "scene", "switch", "input_boolean", "button", "input_button", "light"] } } } },
          { name: "language", selector: { select: { mode: "dropdown", options: [{ value: "nl", label: "Nederlands" }, { value: "en", label: "English" }] } } },
        ],
      },
    ];
  }
  _update() {
    if (!this._hass || !this._config || !this.isConnected) return;
    const t = (this._t = translator(this._hass.locale?.language || this._hass.language));
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (s) => (s.name.startsWith("show_") ? this._t(s.name.slice(5)) : this._t(this._labels[s.name] || s.name));
      this._form.addEventListener("value-changed", (e) => { e.stopPropagation(); this._changed(e.detail.value); });
      this._hint = document.createElement("p");
      this._hint.style.cssText = "color:var(--secondary-text-color);font-size:13px;margin:12px 4px 0";
      this.append(this._form, this._hint);
    }
    this._hint.textContent = t("ed_unsupported");
    const data = { ...this._defaults, ...this._config };
    delete data.show;
    if (data.entities) data.entities = data.entities.map((e) => (typeof e === "string" ? e : e.entity));
    for (const [key, def] of Object.entries(SHOW_DEFAULTS)) data[`show_${key}`] = this._config.show?.[key] ?? def;
    this._form.hass = this._hass;
    this._form.schema = this._schema();
    this._form.data = data;
  }
  _changed(value) {
    const old = this._config;
    const config = {}, show = {};
    for (const [key, v] of Object.entries(value)) {
      if (key.startsWith("show_")) {
        // Only store what differs from the default, so the YAML stays short.
        if (v !== SHOW_DEFAULTS[key.slice(5)]) show[key.slice(5)] = v;
      } else if (v === undefined || v === "" || (Array.isArray(v) && !v.length)) continue;
      else if (key in this._defaults && v === this._defaults[key] && !(key in old)) continue;
      else config[key] = v;
    }
    if (config.entities) {
      config.entities = config.entities.map((id) => (old.entities || []).find((e) => e?.entity === id) || id);
    }
    if (Object.keys(show).length) config.show = show;
    this._config = config;
    fire(this, "config-changed", { config });
  }
  get _labels() {
    return {
      entity: "ed_entity", entities: "ed_entities", label: "ed_label", exclude: "ed_exclude", name: "ed_name",
      title: "ed_card_title", layout: "ed_layout", background: "ed_background", accent_from_cover: "ed_accent",
      hide_idle: "ed_hide_idle", hide_unavailable: "ed_hide_unavailable", playing_first: "ed_playing_first",
      min_tile_width: "ed_min_width", seek_step: "ed_seek_step", volume_step: "ed_volume_step", tts_entity: "ed_tts",
      extra_entities: "ed_extra", language: "ed_language",
    };
  }
}

class PlayerEditor extends BaseEditor {
  _defaults = { layout: "auto", background: "artwork", accent_from_cover: true, seek_step: 10, volume_step: 5 };
  _head(mp) {
    return [
      { name: "entity", required: true, selector: { entity: { filter: mp } } },
      { name: "name", selector: { text: {} } },
      { type: "grid", name: "", schema: [
        this._select("layout", ["auto", "cover", "horizontal", "compact"]),
        this._select("background", ["artwork", "theme"]),
      ] },
      { name: "accent_from_cover", selector: { boolean: {} } },
    ];
  }
}
class PlayersEditor extends BaseEditor {
  _defaults = {
    layout: "featured", background: "artwork", accent_from_cover: true, seek_step: 10, volume_step: 5,
    playing_first: true, hide_unavailable: true, hide_idle: false, min_tile_width: 160,
  };
  /** Own label list: the built-in label picker reports "Unknown item" when it opens before the labels are loaded. */
  _labelSelector() {
    if (!this._labelList) {
      this._labelList = [];
      this._hass.callWS({ type: "config/label_registry/list" }).then((list) => {
        this._labelList = list.map((l) => ({ value: l.label_id, label: l.name })).sort((a, b) => a.label.localeCompare(b.label));
        this._update();
      }).catch(() => {});
    }
    const current = this._config.label;
    const options = !current || this._labelList.some((o) => o.value === current)
      ? this._labelList : [...this._labelList, { value: current, label: current }];
    return { select: { mode: "dropdown", options } };
  }
  _head(mp) {
    return [
      { name: "title", selector: { text: {} } },
      { name: "label", selector: this._labelSelector() },
      { name: "entities", selector: { entity: { multiple: true, reorder: true, filter: mp } } },
      { name: "exclude", selector: { entity: { multiple: true, filter: mp } } },
      { type: "grid", name: "", schema: [
        this._select("layout", ["featured", "list", "grid"]),
        this._select("background", ["artwork", "theme"]),
      ] },
      { type: "expandable", name: "", flatten: true, title: this._t("ed_multi"), icon: "mdi:card-outline", schema: [
        { type: "grid", name: "", schema: [
          { name: "accent_from_cover", selector: { boolean: {} } },
          { name: "playing_first", selector: { boolean: {} } },
          { name: "hide_idle", selector: { boolean: {} } },
          { name: "hide_unavailable", selector: { boolean: {} } },
          ...SHOW_MULTI.map(([key]) => ({ name: `show_${key}`, selector: { boolean: {} } })),
        ] },
        { name: "min_tile_width", selector: { number: { min: 120, max: 400, step: 10, mode: "slider" } } },
      ] },
    ];
  }
}

/* ------------------------------------------------------------------ */
/* Registration                                                        */
/* ------------------------------------------------------------------ */

for (const [name, cls] of [[SINGLE, PlayerCard], [MULTI, PlayersCard], [`${SINGLE}-editor`, PlayerEditor], [`${MULTI}-editor`, PlayersEditor]]) {
  if (!customElements.get(name)) customElements.define(name, cls);
}
window.customCards = window.customCards || [];
const docs = "https://github.com/martijntalens/musicassistant-mediaplayer";
window.customCards.push(
  { type: SINGLE, name: "Music Assistant Player", description: "One player with cover art and every control you want", preview: true, documentationURL: docs },
  { type: MULTI, name: "Music Assistant Players", description: "Several players in one card: featured, list or tiles", preview: true, documentationURL: docs },
);
console.info(`%c MUSICASSISTANT-MEDIAPLAYER %c ${VERSION} `, "background:#7c4dff;color:#fff;border-radius:3px 0 0 3px", "background:#222;color:#fff;border-radius:0 3px 3px 0");
