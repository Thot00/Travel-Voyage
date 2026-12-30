# Destination de Rev' — Site Internet Interactif d'Agence de Voyage (Abidjan)

Expérience web interactive et plateforme de demande de devis pour **Destination de Rev'**, agence de voyage située à **Abidjan, Cocody Angré, 9e Tranche, rez-de-chaussée, Immeuble CGK**.

## Identité visuelle & Design interactif
- **Logotype officiel** : `assets/logo.svg`
- **Palette** : Dégradé chaleureux pêche/crème (`#f6dac6` → `#fdf3ec`) associé au **Bleu Nuit** (`#0e1e3a`) et **Or Satiné** (`#d8b565`) de l'agence.
- **Typographies** : *Gilda Display* & *Urbanist*
- **Animations & Interactions** :
  - Hero cinématique plein écran avec transitions *mask-wipe* + brume, effet Ken Burns, nuages animés en parallaxe et rail orbital interactif à miniatures circulaires.
  - Barre de recherche flottante avec sélecteur de destination illustré, calendrier interactif Aller/Retour et compteur de voyageurs reliés au WhatsApp officiel.
  - Transition *shared-element* (`#fly`) à l'ouverture plein écran de chaque destination (`#detail`) avec galerie photo interactive.
  - Curseur personnalisé réactif (`#cur`) et système de favoris.

## Contenus & Ressources Officielles (`destinationderev.net`)
- **Séjours Tout Compris (en F CFA)** : Dubaï (7 nuitées), Nice & Monaco (9 nuitées), Zanzibar (6 nuitées), Seychelles (7 nuitées), Île Maurice (7 nuitées).
- **Villes Phares du Monde** : Paris, New York, Istanbul, Londres, Barcelone, Rome, Tokyo.
- **Activités Touristiques & Excursions (en F CFA)** : 12 activités officielles filtrables par pays avec réservation directe sur WhatsApp.
- **Services, Visas, 17 Logos des Compagnies Partenaires, Équipe & FAQ**.

## Lancer en local
```bash
python3 -m http.server 8080
```
