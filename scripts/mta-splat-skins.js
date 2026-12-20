import { MODULE_ID, ALL_SPLAT_CLASSES, getSkinForActor } from "./splat-registry.js";

const BASE_CLASS = "mta-splat-skin";
const ORNAMENTS_CLASS = "mta-splat-ornaments";
const FONTS_CLASS = "mta-splat-fonts";

function resolveWindowElement(app, html) {
  const rawRoot = html instanceof HTMLElement ? html : html?.[0];
  const appEl = app?.element instanceof HTMLElement ? app.element : app?.element?.[0];

  return (
    rawRoot?.closest?.(".window-app.mta-sheet") ??
    appEl?.closest?.(".window-app.mta-sheet") ??
    (appEl?.classList?.contains("mta-sheet") ? appEl : null) ??
    (rawRoot?.classList?.contains("mta-sheet") ? rawRoot : null) ??
    appEl ??
    rawRoot ??
    null
  );
}

function clearSkinFromElement(el) {
  el.classList.remove(BASE_CLASS, ORNAMENTS_CLASS, FONTS_CLASS, ...ALL_SPLAT_CLASSES);
  delete el.dataset.mtaSplat;
  delete el.dataset.mtaVariant;
}

function applySkinToSheet(app, html) {
  const actor = app?.actor;
  const windowEl = resolveWindowElement(app, html);
  if (!actor || !windowEl) return;

  clearSkinFromElement(windowEl);

  if (!game.settings.get(MODULE_ID, "enableSkins")) return;

  const match = getSkinForActor(actor);
  if (!match) return;

  windowEl.classList.add(BASE_CLASS, match.skin.cssClass);

  if (game.settings.get(MODULE_ID, "enableOrnaments")) {
    windowEl.classList.add(ORNAMENTS_CLASS);
  }
  if (game.settings.get(MODULE_ID, "enableSplatFonts")) {
    windowEl.classList.add(FONTS_CLASS);
  }

  windowEl.dataset.mtaSplat = match.splat;
  windowEl.dataset.mtaVariant = match.variant;
}

function refreshAllOpenSheets() {
  if (game.system.id !== "mta") return;

  const apps = new Set();

  for (const app of Object.values(ui.windows ?? {})) {
    if (app) apps.add(app);
  }

  const v2Instances = foundry.applications?.instances;
  if (v2Instances && typeof v2Instances.values === "function") {
    for (const app of v2Instances.values()) {
      if (app) apps.add(app);
    }
  }

  for (const app of apps) {
    if (!app?.actor) continue;
    const windowEl = resolveWindowElement(app);
    if (!windowEl || !windowEl.classList.contains("mta-sheet")) continue;
    applySkinToSheet(app, windowEl);
  }
}

Hooks.once("init", () => {
  if (game.system.id !== "mta") return;

  game.settings.register(MODULE_ID, "enableSkins", {
    name: "MTA_SPLAT_SKINS.Settings.EnableSkins.Name",
    hint: "MTA_SPLAT_SKINS.Settings.EnableSkins.Hint",
    scope: "client",
    config: true,
    type: Boolean,
    default: true,
    onChange: refreshAllOpenSheets
  });

  game.settings.register(MODULE_ID, "enableOrnaments", {
    name: "MTA_SPLAT_SKINS.Settings.EnableOrnaments.Name",
    hint: "MTA_SPLAT_SKINS.Settings.EnableOrnaments.Hint",
    scope: "client",
    config: true,
    type: Boolean,
    default: true,
    onChange: refreshAllOpenSheets
  });

  game.settings.register(MODULE_ID, "enableSplatFonts", {
    name: "MTA_SPLAT_SKINS.Settings.EnableSplatFonts.Name",
    hint: "MTA_SPLAT_SKINS.Settings.EnableSplatFonts.Hint",
    scope: "client",
    config: true,
    type: Boolean,
    default: true,
    onChange: refreshAllOpenSheets
  });
});

Hooks.on("renderMtAActorSheet", (app, html) => {
  if (game.system.id !== "mta") return;
  applySkinToSheet(app, html);
});

Hooks.once("ready", () => {
  if (game.system.id !== "mta") return;
  refreshAllOpenSheets();
});
