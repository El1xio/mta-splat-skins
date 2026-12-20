# MtA - Splat Sheet Skins

**URL du manifeste (Foundry VTT)** :
```text
https://github.com/El1xio/mta-splat-skins/releases/latest/download/module.json
```

Module **Foundry VTT v14** pour le système **Chronicles of Darkness 2e (`mta`)** qui applique une **touche visuelle subtile** dédiée à chaque *splat* surnaturel sur la fiche de personnage, tout en conservant la mise en page, les tableaux, les boutons, les champs et l'ergonomie d'origine du système.

> Les **humains / mortels** (`mortal`, `sleepwalker`, `alchemist`) conservent volontairement la fiche `mta` d'origine sans aucune modification.

## Fonctionnalités

- Détection automatique du splat (`system.characterType`) et de la variante (`system.characterVariant`) à chaque ouverture ou mise à jour de la fiche.
- Respect de la confidentialité : si un joueur n'a qu'un accès limité à un acteur dont le type n'est pas connu (`!actor.system.isTypeKnown`), aucun skin de splat n'est révélé.
- Nettoyage propre des classes CSS lorsqu'un personnage change de splat (par exemple de *Vampire* vers *Mortel*).
- Trois paramètres client configurables dans Foundry :
  - **Activer les skins de fiche par splat** (`enableSkins`)
  - **Activer les ornements décoratifs** (`enableOrnaments`)
  - **Activer la typographie par splat** (`enableSplatFonts`)

## Splats pris en charge

| Splat (`characterType`) | Style & motif | Variantes nuancées |
| :--- | :--- | :--- |
| `vampire` | Pourpre gothique, filigranes & rose épineuse (`Amiri`) | `ghoul` |
| `mage` | Saphir & géométrie sacrée / astrolabe (`Amiri`) | `scelesti`, `proximi`, `archmaster` |
| `werewolf` | Bronze & terre brute, griffures & croissant lunaire (`Modesto Condensed`) | — |
| `changeling` | Émeraude de la Haie Art Nouveau, ronces & feuilles (`Amiri italic`) | `fetch`, `trueFae` |
| `demon` | Acier-cyan cyber-occulte, angles biseautés & engrenages (`Bruno Ace`) | — |
| `hunter` | Vert pin tactique & acier argenté, rivets & réticule (`Signika Negative`) | — |
| `sinEater` | Sarcelle spectral & os pâle, fer forgé funéraire (`Amiri`) | — |
| `mummy` | Or bruni & lapis pharaonique, géométrie de temple (`Modesto Condensed`) | — |
| `deviant` | Ocre de danger & acier clinique, fissures & boulons (`Bruno Ace`) | — |
| `promethean` | Cuivre martelé & braise d'Azoth, coutures alchimiques (`Amiri`) | `pandoran` |
| `horror` | Prune occulte & améthyste sombre, vrilles d'ombre (`Modesto Condensed`) | `vampireHorror`, `werewolfHorror` |

## Compatibilité

- **Foundry VTT** : v14
- **Système** : `mta` (Chronicles of Darkness 2e)
