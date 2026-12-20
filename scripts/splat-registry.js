export const MODULE_ID = "mta-splat-skins";

/**
 * Registry of supported MtA character splat skins.
 * Keys must match `actor.system.characterType` values defined by the `mta` system.
 *
 * Add future splats here (mage, werewolf, changeling, demon, hunter,
 * sinEater, mummy, deviant, promethean, horror, mortal) along with their
 * stylesheet in `styles/splats/<id>.css` and registration in `module.json`.
 */
export const SPLAT_SKINS = Object.freeze({
  vampire: Object.freeze({
    id: "vampire",
    cssClass: "mta-splat-vampire",
    variants: Object.freeze(["vampire", "ghoul"])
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
