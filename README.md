# MtA - Splat Sheet Skins

Module **Foundry VTT v14** pour le système **Chronicles of Darkness 2e (`mta`)** qui applique un habillage visuel dédié à chaque *splat* sur la fiche de personnage, tout en conservant **strictement la mise en page et l'ergonomie d'origine** du système.

## Fonctionnalités

- Détection automatique du splat (`system.characterType`) et de la variante (`system.characterVariant`) à chaque ouverture ou mise à jour de la fiche.
- Respect de la confidentialité : si un joueur n'a qu'un accès limité à un acteur dont le type n'est pas connu (`!actor.system.isTypeKnown`), aucun skin de splat n'est révélé.
- Nettoyage propre des classes CSS lorsqu'un personnage change de splat (par exemple de *Vampire* vers *Mortel*).
- Trois paramètres client configurables dans Foundry :
  - **Activer les skins de fiche par splat** (`enableSkins`)
  - **Activer les ornements décoratifs** (`enableOrnaments`)
  - **Activer la typographie par splat** (`enableSplatFonts`)
- Compatibilité visuelle intégrée avec le module `mta-beast-type`.

## Splats disponibles

### Vampire (`vampire`)
- Palette pourpre gothique, obsidienne et or terni.
- Ornements vectoriels locaux (SVG) : coins filigranés, rosace centrale en filigrane discret, séparateurs gothiques pour les boîtes de statistiques, ornements de la barre de macros et équerres de portrait.
- Typographie gothique/sérif hors-ligne (`Amiri`, `Modesto Condensed`, `Georgia`) sur les titres et onglets.
- **Variante Goule (`ghoul`)** : teinte sang-séché plus sobre et lueurs atténuées pour distinguer subtilement les goules des vampires.

## Ajouter un nouveau splat

L'architecture est pensée pour accueillir facilement les autres splats (`mage`, `werewolf`, `changeling`, `demon`, `hunter`, `sinEater`, `mummy`, `deviant`, `promethean`, `horror`, `mortal`) :

1. Créer les éventuels ornements SVG dans `assets/<splat>/`.
2. Créer `styles/splats/<splat>.css` avec des sélecteurs strictement limités à `.mta-sheet.mta-splat-skin.mta-splat-<splat>`.
3. Enregistrer l'entrée correspondante dans `SPLAT_SKINS` dans `scripts/splat-registry.js`.
4. Ajouter `"styles/splats/<splat>.css"` dans le tableau `styles` de `module.json`.

## Compatibilité

- **Foundry VTT** : v14
- **Système** : `mta` (Chronicles of Darkness 2e)
