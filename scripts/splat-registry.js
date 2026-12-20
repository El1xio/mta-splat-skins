export const MODULE_ID = "mta-splat-skins";

/**
 * Registry of supported MtA character splat skins.
 * Keys must match `actor.system.characterType` values defined by `CONFIG.MTA.characterConfig.character`.
 * `mortal` is intentionally excluded so humans remain on the default vanilla sheet.
 */
export const SPLAT_SKINS = Object.freeze({
  vampire: Object.freeze({
    id: "vampire",
    cssClass: "mta-splat-vampire",
    variants: Object.freeze(["vampire", "ghoul"])
  }),
  mage: Object.freeze({
    id: "mage",
    cssClass: "mta-splat-mage",
    variants: Object.freeze(["mage", "scelesti", "proximi", "archmaster"])
  }),
  werewolf: Object.freeze({
    id: "werewolf",
    cssClass: "mta-splat-werewolf",
    variants: Object.freeze(["werewolf"])
  }),
  changeling: Object.freeze({
    id: "changeling",
    cssClass: "mta-splat-changeling",
    variants: Object.freeze(["changeling", "fetch", "huntsman", "hobgoblin", "trueFae"])
  }),
  demon: Object.freeze({
    id: "demon",
    cssClass: "mta-splat-demon",
    variants: Object.freeze(["demon"])
  }),
  hunter: Object.freeze({
    id: "hunter",
    cssClass: "mta-splat-hunter",
    variants: Object.freeze(["hunter"])
  }),
  sinEater: Object.freeze({
    id: "sin-eater",
    cssClass: "mta-splat-sin-eater",
    variants: Object.freeze(["sinEater"])
  }),
  mummy: Object.freeze({
    id: "mummy",
    cssClass: "mta-splat-mummy",
    variants: Object.freeze(["mummy"])
  }),
  deviant: Object.freeze({
    id: "deviant",
    cssClass: "mta-splat-deviant",
    variants: Object.freeze(["deviant"])
  }),
  promethean: Object.freeze({
    id: "promethean",
    cssClass: "mta-splat-promethean",
    variants: Object.freeze(["promethean", "pandoran"])
  }),
  horror: Object.freeze({
    id: "horror",
    cssClass: "mta-splat-horror",
    variants: Object.freeze(["horror", "humanHorror", "vampireHorror", "werewolfHorror"])
  })
});

export const ALL_SPLAT_CLASSES = Object.freeze(
  Object.values(SPLAT_SKINS).map((skin) => skin.cssClass)
);

/**
 * Resolve the skin configuration for an actor, or `null` if none applies.
 * Respects limited-permission spoiler protection (`isTypeKnown`).
 *
 * @param {Actor} actor
 * @returns {{ skin: Readonly<{id: string, cssClass: string, variants: readonly string[]}>, splat: string, variant: string } | null}
 */
export function getSkinForActor(actor) {
  if (!actor || actor.type !== "character") return null;

  if (!game.user.isGM && actor.limited && !actor.system?.isTypeKnown) {
    return null;
  }

  const characterType = actor.system?.characterType;
  if (!characterType || !Object.hasOwn(SPLAT_SKINS, characterType)) {
    return null;
  }

  const skin = SPLAT_SKINS[characterType];
  const variant = actor.system?.characterVariant || characterType;

  return {
    skin,
    splat: skin.id,
    variant
  };
}
