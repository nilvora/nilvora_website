/* Single source of truth for landing-page photography.
   Remote originals are owned Nilvora media URLs supplied by the site owner.
   Local WebP files are the optimized supplied campaign assets. */
const scriptUrl = document.currentScript.src;
const inferredBasePath = new URL("../", scriptUrl).href;
const configuredBase = new URL(window.NILVORA_BASE_PATH || inferredBasePath, scriptUrl);
if (!configuredBase.pathname.endsWith("/")) configuredBase.pathname += "/";
const basePath = configuredBase.href;
const localImage = filename => new URL(`images/${filename}`, basePath).href;

window.NILVORA_IMAGES = Object.freeze({
  hero: { src: localImage("nilvora_boats_felucca_sailing.webp"), fallback: null },
  boats: { src: "https://media.nilvora.online/boat.jpeg", fallback: localImage("nilvora_boats_nile_cruise.webp") },
  stays: { src: "https://media.nilvora.online/bee2.jpeg", fallback: localImage("nilvora_stays_nile_view_bedroom.webp") },
  activities: { src: "https://media.nilvora.online/dayuse-activity.jpeg", fallback: localImage("nilvora_activities_nubian_day_use.webp") },
  panorama: { src: "https://media.nilvora.online/booat2.jpeg", fallback: localImage("nilvora_hero_nile_cruise_panorama.webp") },
  lounge: { src: "https://media.nilvora.online/beee.jpeg", fallback: localImage("nilvora_nile_view_lounge.webp") },
  dining: { placeholder: true, note: "Awaiting owner-supplied dining photography." },
  crafts: { placeholder: true, note: "Awaiting owner-supplied Nubian craft photography." },
  spices: { placeholder: true, note: "Awaiting owner-supplied spices and traditional food photography." },
  gifts: { placeholder: true, note: "Awaiting owner-supplied local gifts photography." },
  localOptimized: {
    boats: localImage("nilvora_boats_nile_cruise.webp"),
    felucca: localImage("nilvora_boats_felucca_sailing.webp"),
    stays: localImage("nilvora_stays_nile_view_bedroom.webp"),
    lounge: localImage("nilvora_nile_view_lounge.webp"),
    activities: localImage("nilvora_activities_nubian_day_use.webp"),
    panorama: localImage("nilvora_hero_nile_cruise_panorama.webp")
  }
});
