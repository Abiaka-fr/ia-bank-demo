# Suivi du Projet — IA Bank Regulatory AI Copilot

> Toute session doit lire ce fichier en premier et le mettre à jour avant de terminer.

## Mise à jour 2026-09-14 — réponse de Thư, nouvelle convention de contrat d'API

Thư a répondu au point complet des besoins remonté par Giang (voir `docs/api-requests.md`, nouveau
fichier). Décisions actées :
- **Nouvelle source de vérité** : `backend/API.md` (ce qui existe réellement, tenu par Thư) +
  `docs/api-requests.md` (ce qui manque, en anglais, tenu par le frontend). `docs/api-contract.md`
  est **gelé** (historique v1.1→v1.8 uniquement) — voir bandeau en tête de ce fichier et
  `CLAUDE.md` § 0.3/§2.
- Confirmé réel : `GET /api/documents?document_type=PROCEDURE`, `GET /api/documents/{id}`,
  `GET /api/documents/content/{version_id}` → à utiliser pour les procédures à la place des routes
  inventées `/api/procedures/*` (`lib/api/procedures.ts` à corriger).
- Confirmé réel : `GET /api/mappings/all` renvoie déjà `explanation`/`recommended_action` — pas
  besoin d'un nouveau champ pour le "pourquoi obligatoire".
- **⚠️ Gap découvert (pas encore signalé à Thư avant ce round) : aucun endpoint réel pour déclencher
  une analyse** (`POST /api/procedures/:id/analyze`, contrat v1.7/v1.8) — recherche exhaustive dans
  `backend/API.md`, zéro résultat. Reste sur MSW/mock. Question ouverte posée à Thư dans
  `docs/api-requests.md` #2.
- Thư va ajouter : 3 dates distinctes, date de publication réelle, résumé — pas encore livré,
  `AwaitingBackendBadge` reste en place.
- **Question ouverte pour Giang/Francis** (pas pour Thư) : sur quel critère classer les documents ?
  Aucune taxonomie n'a jamais été donnée (`docs/api-requests.md` #3).
- Docs mis à jour en conséquence : `docs/api-contract.md` (bandeau gel), `docs/api-requests.md`
  (nouveau), `CLAUDE.md` (§0.3, §2, §3 règle 2, §4), `docs/phases/phase-6-francis-feedback.md` §2,
  `docs/phases/phase-7-european-search.md` (nouvelle section après Jour 0).

## Mise à jour 2026-09-14 (2) — Thư a livré dates + résumé, bug de code périmé trouvé

Pull du travail de Thư (+ une session de code FE qui avait déjà anticipé le contrat v1.10) :
- **Livré et vérifié réel** : `Document.created_at`/`updated_at`/`published_at`/`summary`,
  `Procedure.created_at`/`updated_at`, `RegulatoryRequirement.created_at`/`updated_at` — tout
  existe maintenant dans `backend/app/models/*.py` et `backend/API.md`. Frontend déjà adapté
  (commit `1a88b12`, contrat v1.10) : résumé affiché sur le Dashboard et `/regulations`, dates
  mappées dans `adapt.ts`. `docs/api-requests.md` #4/#5/#6 marqués livrés.
- **Bug de code périmé trouvé (pas un sujet Thư)** : `regulation-detail-view.tsx` (en-tête de la
  vue détail régulation) n'a pas été mis à jour en même temps que les cartes de liste — il
  étiquette `published_at` comme « Created date » et affiche un badge « en attente » fixe pour
  « Last updated » au lieu de lire `regulation.updated_at`, qui répond pourtant déjà. Détail et
  prompt de correction dans `docs/phases/phase-6-francis-feedback.md` §4 (note du 2026-09-14).
- Classification (`docs/api-requests.md` #3) et l'endpoint d'analyse (#2) restent ouverts, sans
  changement de ce côté.

## Mise à jour 2026-09-16 — identité visuelle « Institutional Navy » validée par Francis

Francis (2026-09-16) : l'app doit se reconnaître comme un outil de conformité au premier coup
d'œil, pas comme un SaaS neutre générique. Deux directions maquettées (artefact partagé) —
**Direction A « Institutional Navy » retenue** : sidebar/chrome navy foncé, accent brass (au lieu
du gris neutre actuel), headings en serif (Source Serif 4), corps en IBM Plex Sans, codes de
référence (`document_id`/`procedure_id`) en IBM Plex Mono. **Les 5 couleurs de statut et la
palette catégorielle des graphiques ne changent pas** — gelées par la validation CVD/contraste
existante. Détail des tokens dans `docs/ui-guidelines.md` (nouvelle section « Identité visuelle »).

## Phase actuelle

**Phase 1 — Fondations** : terminée le 2026-09-04.

**Phase 2 — Dashboard & Analyse Réglementaire** (`docs/phases/phase-2-core-ui.md`) : **portée
frontend terminée le 2026-09-07.** Tout ce que le frontend pouvait faire seul est fait : recherche/
filtre des exigences, branchement du backend réel de Thư endpoint par endpoint (auth, documents,
exigences, et depuis le 2026-09-07 après-midi les constats via `GET /api/mappings/*`), backend
exécutable en local sans PostgreSQL. Il ne reste que des points qui ne dépendent pas d'une session
de code frontend : le **déploiement Vercel** et des **décisions à prendre avec Thư en revue commune**
(voir « Reste à faire » dans le fichier de phase). Détail complet en bas de ce fichier.

**Phase 5 — Client Readiness, points 1/3/5(doc) traités le 2026-09-09** (`docs/phases/phase-5-client-readiness.md`), pas Phase 3.
Les Phases 3 (Impact Analysis) et 4 (Evidence & validation humaine) ont leur portée frontend déjà
couverte — construites en avance dès la Phase 1 puis complétées le 2026-09-07. Un seul point mineur
reste ouvert pour ces deux phases : la persistance des filtres/tri dans l'URL sur l'onglet Analyse
d'impact. **Déploiement Vercel fait par Giang le 2026-09-09.** Relecture bilingue complète faite
(rien trouvé à corriger), `error.tsx`/`not-found.tsx`/`global-error.tsx` ajoutés (trou réel trouvé
en testant : une route inexistante plantait avec « Missing <html> and <body> tags »),
`docs/known-limitations.md` créé. Reste de la Phase 5 : rejouer le script de démo sur
l'environnement Vercel déployé (pas seulement en local).

**Côté backend, 4 nouveaux commits de Thư lus le 2026-09-09** (`GET /api/users`,
`PUT /api/mappings/:id/human-status`+`/assignee`, `POST /api/documents/{id}/update`,
`current_version: str|float`) — deux bugs réels trouvés et corrigés côté frontend/outillage local
au passage (schéma Zod pas à jour, colonne backend sans migration cassant tout `/api/mappings/*`).
**`GET /api/users` et la validation humaine réelle (`PUT /api/mappings/:id/human-status`+
`/assignee`) branchés côté frontend le 2026-09-09 soir**, vérifiés en conditions réelles (Accepter
et Escalader+assignation persistent bien sur le backend local, un troisième bug réel trouvé et
corrigé au passage — voir l'entrée du soir plus bas). Détail complet dans
`docs/backend-integration.md`.

**Phase 6 — Retours Francis (Semaine 2)** : plan écrit le 2026-09-10 dans `docs/phases/phase-6-francis-feedback.md`, à partir du feedback de Francis en fin de Semaine 1 (session vocale + 2 emails, `Feedback week 1.docx`). Remplace l'ancienne Phase 6 (« contingence/polish », gardée pour l'historique). Cadrage retenu par Giang : le frontend avance sans attendre de décision backend, et les rôles/profils d'accès sont gérés 100 % côté frontend (aucune autorisation réelle côté serveur — `User.role` reste une chaîne libre non validée, contrat v1.5). Priorité n°1 de la phase : la palette catégorielle de domaine chevauche la palette de statut à 3 endroits sur 8 (diagnostic précis dans le fichier de phase) — c'est ce que Francis a signalé en réunion (rouge/orange lus comme "important" même sur un domaine).

**Phase 7 — Extended European Regulatory Search (Semaine 2, suite)** : plan écrit le 2026-09-11 dans `docs/phases/phase-7-european-search.md`, à partir de la réponse détaillée de Francis du 2026-09-11 (plan 10 jours Dev-A/Dev-B, ruling couleur, tableau UC01–UC10). Portée frontend uniquement (colonne "Developer A / App" du plan de Francis) — la colonne backend (CELLAR/SPARQL, dédoublonnage) reste à la main de Thư et n'est notée que comme dépendance jour par jour. Cadrage retenu par Giang : ignorer pour l'instant les liens de téléchargement manquants (corpus V2, base SQLite mise à jour, sources ACPR/EBA/EUR-Lex) — non bloquant pour le frontend. **Constat bloquant découvert avant d'écrire le plan : aucun écran/route Procédure n'existe côté frontend** (seule la direction Régulation → Exigences → Procédures existe via `analyzeRegulation()`), alors que tout le plan de Francis part de l'analyse Procédure → Bank KB → Europe. Un « Jour 0 » a donc été ajouté avant le D1 de Francis pour construire ce minimum (route `/procedures/[id]`, bouton d'analyse, endpoint `POST /api/procedures/:id/analyze`). Contrat `docs/api-contract.md` étendu en v1.7 (RegulatorySource, Applicability, eu_provenance, endpoints procédures) — proposition frontend, pas encore alignée avec Thư. Le tableau de cas d'usage UC01–UC10 de Francis (remplace l'ancien lien « 6 user journeys » illisible) est capturé dans `docs/use-cases.md`, avec le golden scenario CASE-09 (PROC-ICT-017 / DORA) comme test de bout en bout de cette phase.

**Phase 6 — CLOSE le 2026-09-11 pour son périmètre propre (§0 à §6).** Couleurs (§0), rôles/profils
d'accès (§1), dashboard exécutif + filtre autorité (§2), écran Knowledge Base (§3), dates + tri
(§4, partiellement bloqué côté backend — voir détail plus bas), onglet séparé + impression (§5)
tous faits et vérifiés en conditions réelles. §6 sans objet côté frontend. Seul le §7 (Extended
European Search) n'a pas été traité dans cette phase : remplacé par
`docs/phases/phase-7-european-search.md`, décision actée le 2026-09-11. Détail complet de chaque
point dans `docs/phases/phase-6-francis-feedback.md` et les notes de session ci-dessous.

**Phase 6 §0 (couleurs) — FAIT le 2026-09-11** : slots 2 (orange) et 8 (rouge) de la palette catégorielle 8 couleurs remplacés (clair + sombre), suite à la décision finale de Francis (seulement rouge/orange à bannir des graphiques multi-couleurs, la barre Force de la preuve rouge/jaune/vert reste inchangée). Nouvelles teintes cherchées et vérifiées avec `scripts/validate_palette.js` du skill `dataviz` (pas de hex improvisé) — voir `docs/phases/phase-6-francis-feedback.md` §0 pour le détail et `docs/ui-guidelines.md` pour la table à jour. **Découverte annexe** : la palette catégorielle sombre (les 6 autres slots, non touchés ici) ne passe pas la validation de bande de luminosité du script — limitation préexistante, documentée séparément dans `docs/known-limitations.md` (point 13), non bloquante pour la démo (mode clair par défaut). Vérification visuelle faite le 2026-09-11 (voir notes de session).

**Phase 6 — relecture du transcript brut (`Feedback week 1.docx`) le 2026-09-11**, 3 corrections/ajouts dans `docs/phases/phase-6-francis-feedback.md` après vérification du texte exact de Francis (les notes précédentes reposaient sur un résumé, pas la citation) : (1) §2 Dashboard — Francis ne demande PAS un dashboard « façon ticket », il reproche l'inverse (le dashboard actuel ressemble à un suivi de tickets, pas à un outil d'analyse) ; le layout `portfolio-dashboard-view.tsx` (commentaire `v1.1` dans le code) n'a en réalité pas changé depuis avant son retour — nouveaux items : résumé court par document, filtre par classification. (2) §4 Dates — Francis veut 3 dates distinctes (Created / Uploaded / Updated), pas une seule ; `uploaded_at` n'est PAS un substitut de `created_at`, l'écart entre les deux est la donnée qu'il veut suivre (délai création → enregistrement). (3) §5/nouveau §10 — fil d'Ariane (breadcrumb) : constat de Giang, aucun composant breadcrumb n'existe dans l'app (vérifié dans le code), ajouté comme nouvel item avec écrans concernés et action.

**Convention « en attente backend », 2026-09-11 (décision Giang)** : Giang a déjà signalé à Thư les champs/endpoints manquants (résumé document, classification, dates création/mise à jour, endpoints Procédure/European Search). Plutôt que d'attendre ses réponses pour coder, règle retenue pour toute la suite : construire l'écran maintenant avec les données réelles disponibles, et marquer l'emplacement d'une donnée manquante avec le nouveau composant `AwaitingBackendBadge` (badge gris, bordure en tirets, tooltip citant le champ exact) — voir `docs/ui-guidelines.md` § « donnée en attente côté backend ». Ce n'est pas une exception à la règle anti-fabrication de données (`docs/ui-guardrails.md`), c'est son application honnête : montrer clairement qu'il manque une donnée plutôt que de la cacher ou de l'inventer. Thư verra les badges directement dans l'app et complétera à son rythme. Appliqué dans `docs/phases/phase-6-francis-feedback.md` (§2 résumé/filtre, §4 dates) et `docs/phases/phase-7-european-search.md` (compteurs/provenance European Search).

**2 nouvelles trouvailles le 2026-09-11 en relisant le transcript, suite à une question de Giang sur une capture d'écran du dashboard réel** (§2.1 et §2.2 de `docs/phases/phase-6-francis-feedback.md`) : (1) Carte des impacts (mindmap) — le nœud Exigence a déjà le texte humain disponible côté API (`normalized_requirement`) mais ne l'affiche pas (oubli pur, pas de backend requis, correction rapide) ; le nœud Procédure lui n'a vraiment aucun titre dans le contrat (`RegulationMapProcedure`) — vrai ajout de contrat, badge `AwaitingBackendBadge` en attendant. (2) Francis a dit vouloir « 5 ou 6 dashboards » différents selon le rôle, pas juste un dashboard ajusté — plus gros qu'un simple redesign, et lui-même a dit vouloir renvoyer sa propre liste après coup : **pas encore une spec exploitable**, à redemander directement plutôt que deviner la découpe.

**§2.2 RÉSOLU le 2026-09-11** : Francis a envoyé sa réponse sur la structure de navigation — 5 écrans, pas 6 (Compliance Dashboard, Regulatory/Procedure Analysis, Impact Analysis, Evidence & Explainability, Compliance Copilot/Actions), l'extension Europe modifie les 4 premiers écrans + le Copilot (nouveau : filtre Bank/EU sur les questions), **pas de 6e écran**. Priorité de Francis lui-même pour la 1ère démo : Analyze / Impact Analysis / Evidence & Validation sont essentiels, Dashboard et Copilot sont du polish. **Écart concret trouvé en comparant au code** : il manque un vrai écran « Analyze » unifié (aujourd'hui : upload régulation = simple modale sans scope, aucun équivalent pour une procédure) — à fusionner avec l'écran `/procedures` déjà prévu (demande de Giang) + le sélecteur de scope de la Phase 7 (D1). Detail complet dans `docs/phases/phase-6-francis-feedback.md` §2.2. `docs/known-limitations.md` #11 (Copilot) et `docs/phases/phase-7-european-search.md` (nouveau D9bis) mis à jour en conséquence.

**Phase 6 — Ordre d'exécution et Definition of Done réécrits le 2026-09-11** (`docs/phases/phase-6-francis-feedback.md`) : la clôture précédente de la phase était prématurée (posée avant la réponse de Francis sur les 5 écrans et avant les trouvailles mindmap/breadcrumb) — document repris comme actif. **Nouvelle priorité n°1 : l'écran « Analyze »** (upload régulation existant + nouvel upload/liste procédure + sélecteur de scope Bank/Bank+EU), qui fusionne ce qui était noté séparément (demande de Giang pour un écran procédure, et le Jour 0 de `docs/phases/phase-7-european-search.md`) — Francis a confirmé que cet écran + Impact Analysis + Evidence & Validation sont les 3 seuls essentiels pour la 1ère démo, Dashboard et Copilot passent en polish. `docs/phases/phase-7-european-search.md` mis à jour pour pointer vers phase-6 plutôt que dupliquer le Jour 0. Prêt pour reprise du code côté frontend.

Phase 0 — Initialisation : terminée le 2026-09-04.

## Résumé d'avancement

- [x] Corpus de démo généré : 12 procédures internes (FR) + 2 réglementations (ACPR-FR, EBA-EN)
- [x] Scaffolding projet créé (CLAUDE.md, phases, contrat d'API, guidelines)
- [x] Frontend Next.js bootstrappé (Next 16 App Router, TS strict, Tailwind v4, shadcn/ui)
- [x] Bilingue FR/EN opérationnel (next-intl, routing `/[locale]`, toggle en top bar, clés FR/EN
      synchronisées et vérifiées par un test)
- [x] 5 routes en place (Dashboard, Analyse réglementaire, Analyse d'impact, Preuves, Copilot)
- [x] Client API typé + validation Zod à l'exécution contre `docs/api-contract.md`
- [x] Couche de mock MSW couvrant **tous** les endpoints du contrat
- [x] Slice verticale de bout en bout (1 régulation → 9 exigences → 12 procédures → constats
      couvrant les 5 statuts → preuves côte à côte → Accepter/Rejeter/Escalader) fonctionnelle en
      mock, vérifiée dans le navigateur
- [x] Authentification de démonstration (écran de connexion, session, utilisateurs assignables)
- [x] Upload de régulation (.docx uniquement) avec assignation, modifiable sur la carte
- [x] Dashboard consolidé sur toutes les régulations + détail par régulation
- [ ] Contrat d'API **v1.1** validé avec Thư (backend) — **à faire en réunion, voir ci-dessous**
- [x] Backend bootstrappé par Thư — FastAPI + PostgreSQL + SQLAlchemy/Alembic, 9 endpoints
      (auth JWT, documents, exigences). Voir `backend/API.md`.
- [x] Backend : constats (`Finding`) — routés par Thư le 2026-09-07
      (`GET /api/mappings/*`), voir plus bas
- [x] Backend : validation humaine — routée par Thư le 2026-09-07 après-midi
      (`PUT /api/mappings/:id/human-status`+`/assignee`), **branchée côté frontend le
      2026-09-09 soir**. Liste des utilisateurs (`GET /api/users`) branchée le même soir.
- [ ] Backend : agrégats de tableau de bord (`/dashboard/overview`, `/summary`, `/map`)
      et journalisation des décisions (`actor_id`) — **toujours non commencés côté
      backend**, restent sur MSW dans les deux modes du frontend
- [x] Frontend branché sur le backend réel pour ce qu'il couvre — connexion, régulations,
      procédures, exigences (couche d'adaptation `frontend/src/lib/api/backend/`, bascule
      par `NEXT_PUBLIC_BACKEND_URL`). Constats, tableau de bord, upload, validation humaine
      restent sur MSW, le backend ne les expose pas encore.
- [x] Backend exécutable en local sans PostgreSQL (`scripts/local-dev/`, voir README dédié) —
      utile tant que Thư n'a pas encore déployé le sien sur un serveur accessible.
- [x] Constats (`Finding`) branchés sur le backend réel — Thư a routé
      `GET /api/mappings/*` le 2026-09-07 ; adaptés côté frontend
      (`frontend/src/lib/api/backend/finding-adapt.ts`), limite assumée documentée sur
      la précision de la preuve interne (extrait non ciblé, faute de lien vers un
      passage précis côté backend — voir `docs/backend-integration.md` § 4)
- [x] Tableau de bord (portefeuille + par régulation) ne compte plus que le travail
      **restant** (constats encore en attente), régulations/carte des impacts filtrées
      sur le non-100 %, paginées — voir notes du 2026-09-07
- [x] Onglet **Historique** des décisions humaines (qui, quoi, quand) — contrat v1.3,
      `GET /api/regulations/:id/history`, MSW uniquement (comme la validation dont il
      découle)
- [ ] Contrat d'API v1.3 validé avec Thư (`actor_id` sur `validate`, endpoint
      `/history`) — **à faire en réunion**
- [x] Déploiement Vercel (frontend) — fait par Giang le 2026-09-09
- [x] Phase 5 : filets de sécurité Next.js (`error.tsx`, `not-found.tsx`, `global-error.tsx`)
      pour ne plus jamais montrer un écran blanc/une erreur runtime brute en démo
- [x] `docs/known-limitations.md` — limitations connues reformulées pour un public client
- [ ] Phase 5 : rejouer le script de démo (7 min) sur l'environnement Vercel déployé

## Journal des décisions

- **2026-09-04** — Architecture confirmée : hybride, Frontend (Giang) = Next.js 15 (App Router) +
  TypeScript + Tailwind + shadcn/ui ; Backend + pipeline IA (Thư) = stack libre, à documenter par
  elle dans `backend/README.md` une fois choisie. Déploiement : Vercel (frontend) +
  Railway/Render (backend). Frontière stricte : `frontend/` et `backend/` ne se parlent que via
  `docs/api-contract.md`.
- **2026-09-04** — Corpus de démo : procédures internes en français, 2 réglementations construites
  (ACPR-FR, EBA-EN) avec 9 scénarios d'écart volontairement conçus (voir table de mapping dans la
  conversation Cowork du 2026-09-04, à reporter dans `docs/glossary.md`/`docs/api-contract.md` si
  utile aux golden test cases).

- **2026-09-04** — Bilingue FR/EN élevé de "P2 optionnel" (statut dans la brief originale) à
  **exigence obligatoire dès la Phase 1** : next-intl configuré dès le bootstrap, toggle FR/EN dans
  la top bar, `messages/fr.json`/`messages/en.json` toujours synchronisés. Décision de Giang.
- **2026-09-04** — Outillage UI ajouté : serveur MCP shadcn/ui (accès direct au registre de
  composants réel) + boucle obligatoire "coder → capturer une capture d'écran → comparer à
  `docs/ui-guidelines.md` → corriger" avant de considérer une tâche UI terminée. Palette de couleurs
  validée (statuts + graphiques) figée dans `docs/ui-guidelines.md`.

## Blocages / Questions ouvertes

- **2026-10-07 — pour Thư : lenteur du backend hébergé, mesurée (détail et pistes dans
  `docs/api-requests.md` #16).** Toute requête qui touche la base prend au moins 0,75 s
  (`/health` 0,73–0,85 s contre 0,22 s sans base ; exigences et mappings 1,3–2,2 s), et seules
  5 requêtes sont servies vite en même temps (au-delà : +0,9 s, cohérent avec `pool_size=5`).
  Conséquence mesurée sur `ia-bank-demo-one.vercel.app` : tableau de bord affiché après
  5,5 à 6,5 s (7 régulations, 16 requêtes), page d'une régulation après 4,7 à 5,0 s.
  **PR #8 fusionnée par Hoang et déployée le 2026-10-07 (branche `production`), sans relecture
  de Thư** : `pool_size=20` et `GET /api/dashboard/portfolio` (documents, exigences, mappings
  imbriqués et assignés des escalades en une réponse ; `backend/API.md` § 5.5). Mesuré après
  déploiement, donc contre Neon : 12 `/health` en parallèle répondent tous en 0,83 à 0,96 s
  (avant : 5 rapides, 7 à ~1,7 s) ; la route d'agrégats répond en 1,8 à 4,0 s (médiane ~2,5 s,
  502 Ko de JSON avant compression) ; tableau de bord affiché après 2,1 à 4,5 s (médiane ~3,1 s)
  au lieu de 5,5 à 6,5 s. **À faire par Thư : relire la PR #8 après coup**, notamment
  `pool_size=20` face à la limite de connexions de Neon. Pistes qui restent : même région pour
  Neon et Railway, `pool_recycle` à la place de `pool_pre_ping`, alléger la réponse d'agrégats
  (elle porte le texte entier de chaque exigence, que le tableau de bord n'affiche pas).
- **2026-10-02 — pour Thư : correctifs proposés sur la branche `fix/be-review` (PR à relire).**
  À la demande de Hoang, les points ci-dessous ont été corrigés dans `backend/` sur une branche
  séparée — **rien n'entre dans `main` sans la relecture de Thư**. `backend/API.md` est à jour sur
  la branche ; 28 tests (17 nouveaux, `tests/test_review_fixes.py`), `ruff check app/` propre,
  essai HTTP de bout en bout sur une base SQLite temporaire. **Jamais exécuté contre Neon.**
  À savoir avant de fusionner ou déployer :
  - **`SECRET_KEY`** : si la clé est absente ou vaut la valeur par défaut (publique), l'application
    démarre quand même et écrit un avertissement au démarrage — le refus de démarrer hors
    `development` a été retiré provisoirement à la demande de Hoang (le code à rétablir est en
    commentaire dans `app/config.py`). `debug` passe à `False` par défaut.
  - **Rôles côté serveur** : changer un rôle exige `COMPLIANCE_ADMIN` / `Admin Base de
    Connaissances` ; un auditeur (`AUDITOR` / `Auditeur Interne`) reçoit 403 sur toute écriture ;
    `signup` ignore `role`.
  - **Analyse d'impact** : un mapping est enregistré même sans modification (l'évaluation
    `COVERED` n'est plus perdue) et un couple déjà analysé n'est pas réanalysé — décision de
    conception à confirmer par Thư, elle change le nombre de mappings créés.
  - **Extraction** : `POST /api/requirements/extract` est idempotent et renvoie les jobs restant
    à traiter (répond en partie à `docs/api-requests.md` #14).
  - **Données existantes non migrées** : les procédures déjà importées gardent
    `origin_name = "European Union"` ; les nouvelles reçoivent `BANK` / `Demo Bank`.
  - **Non traité** : `app/models/procedure.py` (relations cassées, importé seulement par le script
    de migration ponctuel) ; les migrations Alembic toujours absentes du dépôt.

  Constats d'origine :
  1. **Sécurité** — `POST /api/auth/signup` accepte `role` dans le corps (`auth.py:29`) : n'importe
     qui peut créer un compte `COMPLIANCE_ADMIN` ; aucune route d'écriture ne vérifie le rôle.
     `secret_key` a une valeur par défaut publique et `.env.example` ne liste pas `SECRET_KEY`
     (`config.py:44`). `created_by` vient du corps de la requête, pas de l'utilisateur authentifié.
  2. **Analyse d'impact** — un mapping sans modification « groundée » est abandonné
     (`requirement_procedure_mapping.py:349`) : `COVERED` n'est jamais enregistré, l'exigence
     apparaît « aucune procédure pertinente » et reste analysable sans fin. Aucune garde
     d'idempotence sur `analyze` ni sur `extract` (doublons).
  3. **Extraction** — `process_extraction_job` libère le verrou du job avant d'écrire `COMPLETED`
     (`requirements.py:356`) : deux appels concurrents dupliquent les exigences.
  4. **Données** — supprimer une procédure laisse ses mappings orphelins (`documents.py:374`) ;
     `origin_name = "European Union"` codé en dur pour toute régulation et toute procédure interne ;
     identifiants générés de 33–37 caractères pour des colonnes `String(26)` ; listes paginées
     sans `ORDER BY` ; N+1 dans `requirements-to-procedures` ; mot de passe > 72 octets → 500
     (bcrypt 5) ; `ruff check app/` échoue (F601, `llm_client.py:93`).

- **2026-09-30 — pour Thư :** `new_text` des modifications suggérées généré en anglais sur une
  procédure française (réécrit en anglais dans la procédure à l'ACCEPT). Cause et correctif proposé
  (une ligne de prompt) : `docs/api-requests.md` #12. Non corrigé depuis le FE (`backend/` en
  lecture seule).

- Stack backend de Thư pas encore choisie → le frontend doit démarrer avec des données mockées
  respectant `docs/api-contract.md` en attendant.
- **⚠️ Le backend de Thư diverge du contrat — analyse complète dans `docs/backend-integration.md`.**
  Le backend existe et fonctionne, mais il expose un modèle de données différent et ne couvre pas
  encore le cœur du produit (aucun `Finding`, aucun agrégat, pas d'upload, pas de validation
  humaine). Quatre points bloquants à trancher en revue commune :
  1. **Comment obtenir le `version_id` courant d'un document** — `/api/documents/content/{version_id}`
     en a besoin, aucun endpoint ne le renvoie. Bloque l'onglet « Texte source ».
  2. **Qui produit les `Finding`** et sous quelle forme. Les modèles `mapping.py` / `control.py` /
     `audit.py` existent côté backend mais ne sont exposés par aucune route.
  3. **Quel corpus fait foi** : les `.docx` du projet (9 écarts KYC/AML construits à la main, ce qui
     fait la démo) ou les 32 documents `SYNTHETIC_DEMO` de la base backend.
  4. **Conventions** : format d'erreur, enveloppe de pagination, `domain` liste ou chaîne.

  Sur l'authentification, **c'est le backend qui a raison** : il fait du vrai JWT là où le frontend
  simule. Le frontend s'alignera (`signin` et non `login`, en-tête `Authorization` partout).

- **Contrat d'API v1.1 puis v1.2 — proposition écrite, non validée. Revue avec Thư à programmer.** Le
  contrat porte désormais un bandeau « v1.1 » et les blocs modifiés sont marqués `// v1.1`. Le
  frontend et la couche de mock sont déjà alignés dessus ; le backend ne doit s'y aligner qu'après
  la revue commune. Changements demandés par Giang le 2026-09-04 :
  1. **`Finding` devient un couple (exigence × procédure)** — `procedure_id: string | null` remplace
     `matched_procedure_ids: string[]`. Une exigence touchant deux procédures produit deux constats,
     chacun avec son action recommandée et sa propre validation humaine. C'était la question
     ouverte : que faire quand une exigence impacte deux procédures et demande deux actions.
  2. **`custom_action`** — le relecteur peut retenir une action différente de celle proposée.
     Champ vide = l'action recommandée s'applique.
  3. **Utilisateurs et assignation** — type `User`, endpoints `/api/auth/*` et `/api/users`,
     `assignee_id` sur `DocumentMeta` (qui traite la régulation) et sur `Finding` (à qui un constat
     est confié lors d'une escalade).
  4. **`GET /api/dashboard/overview`** — agrégats sur toutes les régulations (`PortfolioSummary`),
     qui alimentent aussi les cartes de la liste pour éviter un appel par carte.
  5. **`POST /api/regulations`** prend `file` (.docx), `file_name`, `assignee_id`, `uploaded_by_id` ;
     ajout de `PATCH /api/regulations/:id` pour changer l'assignation.
  6. **v1.2 — `by_human_status`** sur `RegulationSummary` et `DashboardSummary` : répartition des
     constats par décision humaine. `DocumentMeta.status` ne décrit que l'avancement de l'analyse
     automatique ; il ne disait rien de l'avancement de la revue humaine, ce qui rendait les
     chiffres du tableau de bord difficiles à interpréter (question soulevée par Giang).
  7. **v1.2 — `GET /api/dashboard/map`** (`RegulationMapNode[]`) : arborescence
     Régulation → Exigence → Procédure alimentant la carte mentale du tableau de bord.
- **Points du contrat encore ouverts (à trancher avec Thư) :**
  1. **`Finding.explanation` / `recommended_action` / `Requirement.normalized_requirement` ne sont
     pas localisables.** Ces textes viennent du backend et s'affichent tels quels : en interface EN,
     l'utilisateur voit du français. À trancher : le backend génère-t-il dans la langue demandée
     (paramètre `?language=`), ou renvoie-t-il un objet `{ FR, EN }` ? (Ne concerne pas
     `EvidenceRef.excerpt`, qui reste par principe dans sa langue source.)
  2. **`POST /api/regulations/:id/analyze` est asynchrone mais aucun moyen de suivre l'avancement
     n'est documenté.** Le frontend ne sait pas quand repasser `status` de `ANALYZING` à `ANALYZED`.
     À définir : polling sur `GET /api/regulations/:id`, ou endpoint de statut dédié. Devient
     bloquant maintenant que l'upload existe : une régulation importée reste en `NOT_ANALYZED`.
  3. **Authentification réelle.** L'écran de connexion actuel est une simulation frontend (mot de
     passe unique de démo, session en `sessionStorage`). Aucun contrôle d'accès réel. À décider si
     le POC en a besoin, ou si cela reste hors périmètre.
- **Déploiement Vercel (Phase 1, point 8) — non fait.** `frontend/vercel.json` est prêt, mais le
  déploiement demande un accès au compte Vercel. Point d'attention : le dépôt contenant aussi
  `backend/`, il faut régler **Root Directory = `frontend`** dans le projet Vercel.
- **Version de Node.** La machine de développement tourne sur Node 20.20.2 ; Vitest 5 et jsdom 30
  déclarent `engines: node >= 22`. `jsdom` a été épinglé en v26 pour que `pnpm test` passe sur
  Node 20. Un `.nvmrc` (22) a été ajouté : passer la machine en Node 22 permettra de dépingler.
- **Backend hébergé sur Neon — en attente de Thư (2026-09-23).** Le frontend Vercel n'a aucun
  backend public à appeler (Neon n'est que la base de données). Demande détaillée :
  `docs/api-requests.md` item 12 (hébergement Render/Railway, `CORS_ORIGINS` avec le domaine
  Vercel, dépendances `requests`/`tiktoken`). Côté frontend, une fois l'URL reçue : définir
  `NEXT_PUBLIC_BACKEND_URL` (et garder `NEXT_PUBLIC_API_MOCKING=enabled`) dans les variables
  d'environnement du projet Vercel, puis redéployer — les fichiers `.env*` sont gitignorés et
  n'arrivent jamais sur Vercel.

## Notes de fin de session

### 2026-10-07 (4) — VPS de démo : déploiement automatique à chaque push sur `main` (non committé, cron pas encore installé)

- **`.local/deploy-vps.sh`** (nouveau) : lancé par cron toutes les 2 minutes sur le VPS, il
  compare la copie du serveur à `origin/main` ; si `main` a bougé, `git reset --hard`, puis
  `pnpm install` + `pnpm build` + `pm2 restart ia-frontend` seulement si `frontend/` a changé,
  `pm2 restart ia-backend` seulement si `backend/` a changé. Un push de documentation ne
  relance rien. `bash .local/deploy-vps.sh force` redéploie tout.
- **Choix** : le serveur interroge GitHub (dépôt public, aucun secret) plutôt qu'un workflow
  GitHub Actions qui se connecterait en SSH — cela évite de déposer une clé SSH du VPS dans
  GitHub. Contrepartie : jusqu'à 2 minutes de délai, et un échec de build ne se voit que dans
  `~/ia-deploy.log` sur le serveur.
- **Limites connues** (commentaires `ponytail:` dans le script) : build sur place, donc site
  dégradé pendant `next build` et cassé si le build échoue, sans nouvel essai avant le push
  suivant ; aucune installation de dépendance backend.
- **Vérifié** en local sur un dépôt d'origine factice (pnpm et pm2 simulés) : rien de neuf,
  push docs, push backend, push frontend, `force`, modification manuelle écrasée, build en
  échec. **Pas vérifié sur le VPS.**
- **Hors git, choix de Hoang** : le script vit dans `.local/` (ignoré), il n'arrive donc pas sur
  le VPS par `git pull` et n'existe que sur les machines où on l'a copié.
- **Reste à faire (Hoang)** : copier le script dans `.local/` sur le VPS, puis exécuter une fois
  l'installation de `docs/demo-server.md` § 7 (le dossier du VPS doit devenir un clone git).
  Le `.docx` du runbook n'a pas été régénéré.

### 2026-10-07 (3) — Lenteur mesurée sur l'instance hébergée ; tableau de bord en une requête (PR backend #8 déployée)

- **Mesure** (`ia-bank-demo-one.vercel.app`, backend Railway) : tableau de bord affiché après
  5,5 à 6,5 s, page d'une régulation après 4,7 à 5,0 s. Le temps est celui du backend : 0,75 s
  au minimum par requête qui touche la base, et 5 requêtes servies vite à la fois. Détail dans
  « Blocages » ci-dessus et `docs/api-requests.md` #16.
- **Frontend, deux essais mesurés sur l'instance hébergée (7 régulations, 213 exigences)** :
  - `b4d68ca`, tout en une requête d'exigences puis de constats : **plus lent**, 6,3 à 8,3 s.
    Au-delà de 200 exigences les pages se suivent, et un lot de 100 exigences répond en ~2 s
    contre ~1,3 s pour un petit. Resté en ligne une dizaine de minutes.
  - `15510ba`, régulations en 4 groupes parallèles au plus (`MAX_PARALLEL_GROUPS`,
    `lib/api/dashboard.ts`) : **5,1 à 5,3 s**, 10 requêtes au lieu de 16. Gain réel faible
    (appels API : 4,6 à 4,9 s contre 5,0 à 5,1 s). Le frontend ne peut guère faire mieux tant
    que chaque requête coûte plus d'une seconde.
  - `fetchRequirements` accepte plusieurs documents ; `fetchFindingsOfRequirements` remplace
    l'option `requirements` de `fetchFindings`.
- **Déploiement, constaté** : Vercel (production) et Railway déploient la branche `production`,
  pas `main`. Chaque push sur `production` redémarre le backend : les premiers chargements qui
  suivent prennent 10 à 14 s.
- **Backend** : PR #8 (`perf/be-dashboard-load`) fusionnée dans `main` par Hoang, puis amenée
  sur `develop` et `production` (commit de fusion `266ffe3`) et déployée — voir « Blocages ».
- **Frontend, troisième version (`5b33db3`), en ligne** : le tableau de bord appelle
  `GET /api/dashboard/portfolio` (`fetchPortfolio`). **Mesuré : affiché après 2,1 à 4,5 s,
  médiane ~3,1 s sur 7 chargements**, contre 5,5 à 6,5 s le matin. Si la route échoue pour une
  autre raison qu'une session expirée, repli sur les 4 groupes (`loadByRequests`) — à retirer
  quand tous les environnements auront la route (le VPS de démo doit redémarrer `ia-backend`
  après mise à jour, sinon il reste sur le repli).
- **Inchangé** : la page d'une régulation, 4,3 à 5,1 s (6 requêtes en deux vagues).
- **Branches** : `develop`, `main` et `production` sur le même commit, à cette note près.
- `pnpm lint`, `pnpm typecheck` propres, 155 tests verts ; backend : 30 tests verts.

### 2026-10-07 (2) — Tests du mode mock périmés : suite de nouveau verte (branche `develop`, non poussé)

- **Cause** : `4f56230` a retiré le corpus et les handlers MSW (`lib/mocks/handlers.ts`,
  `store.ts`, `data/`) ; 19 tests interrogeaient encore ce faux serveur.
- **Supprimés, leur sujet n'existe plus** : `auth.test.ts` et `users.test.ts` en entier, les
  tests « validation d'un constat » et « cloisonnement » de `client.test.ts`, le test « mode
  mock » de `regulations.test.ts`.
- **Réécrits contre le backend réel** (handlers déclarés par test, comme `resources.test.ts`) :
  `apiFetch` (3 tests, `client.test.ts`) ; validation humaine dans `resources.test.ts`
  (`validateMapping` : verbe `ESCALATE`, personne en charge, commentaire ; message du backend
  sur un 404) ; import dans `upload.test.ts` (métadonnées de la modale, date en `T00:00:00`,
  second appel d'assignation).
- `pnpm test` : 154 tests dans 27 fichiers, tous verts ; `pnpm lint` et `pnpm typecheck` propres.
- **Code mort constaté, laissé en place — à trancher avec Thư et Giang** :
  - toutes les branches « mode mock » de `lib/api/*.ts` (`if (isBackendLive) … ; return
    apiFetch(…)`) : sans handler, un `NEXT_PUBLIC_API_BASE_URL` vide ne donne que des écrans en
    erreur ; `apiFetch` (`client.ts`) n'a plus d'appelant utile en mode réel ;
  - `fetchFindingsByRequirement` et `analyzeRegulation` n'ont aucun appelant ;
    `MOCK_UPLOAD_ID_PREFIX` ne correspond plus à aucun identifiant créable ;
  - `MockProvider` démarre un worker MSW sans aucun handler ;
  - `lib/mocks/summary.ts` est du code du mode réel malgré son dossier, et son test
    (`summary.test.ts`, 243 lignes) a été supprimé par `4f56230` : ses agrégats ne sont plus
    couverts qu'indirectement, par `dashboard.test.ts`.
- **Docs à réaligner** : `frontend/CLAUDE.md` (pile MSW, dossier `lib/mocks/`),
  `scripts/local-dev/README.md` (`NEXT_PUBLIC_BACKEND_URL`, « mode mock par défaut »).

### 2026-10-07 — Retour de démo : carte des impacts repliée sur le tableau de bord, chargement plus court (branche `develop`)

- **Carte des impacts, tableau de bord** : seules les régulations sont affichées ; un clic sur
  l'une d'elles déplie ses exigences et procédures, un second clic la replie (plusieurs peuvent
  rester ouvertes). Le nœud régulation n'y est donc plus un lien : on rejoint la régulation par
  ses exigences ou par le tableau « Détail par régulation » juste au-dessus. Une régulation sans
  exigence garde son lien. **L'onglet « Vue d'ensemble » d'une régulation est inchangé** (tout
  affiché). Même composant `RegulationMindmap`, aucun nouveau texte.
- **Chargement, mode backend réel** :
  - `backendFetch` partage les GET identiques lancés en même temps. Chrome les met en file
    (verrou du cache HTTP) : chaque doublon coûtait un aller-retour entier. Aucun cache dans le
    temps, et toute écriture vide la table.
  - Page d'une régulation : agrégats et carte préchargés dès l'ouverture
    (`regulation-detail-view.tsx`) au lieu d'attendre le montage de l'onglet, et
    `loadPortfolio(regulationId)` ne fait plus attendre les exigences derrière la liste des
    documents.
  - Mesuré contre un faux backend local répondant en 400 ms : « Vue d'ensemble » affichée en
    1,0 à 1,4 s au lieu de 2,3 s, 6 requêtes au lieu de 10. **Tableau de bord inchangé**
    (environ 1,5 s) : trois allers-retours qui se suivent (documents → exigences → mappings),
    incompressibles sans endpoint d'agrégats côté backend. **Rien n'a été mesuré sur l'instance
    hébergée.**
- **Vérifications** : `pnpm lint`, `pnpm typecheck` et `pnpm check:i18n` propres, 149 tests verts
  (`regulation-mindmap.test.tsx` ajouté, `resources.test.ts` et `dashboard.test.ts` complétés).
  Les deux écrans vus dans le navigateur contre le faux backend.
- **⚠️ 19 tests échouaient déjà sur `develop` avant cette session** (`auth.test.ts`,
  `client.test.ts`, `regulations.test.ts`, `users.test.ts`) : ils testent le mode mock, dont les
  handlers MSW ont été retirés par `4f56230`. À supprimer ou réécrire. `dashboard.test.ts`
  échouait aussi (son mock exportait encore `BACKEND_URL` au lieu d'`API_BASE_URL`) : corrigé.

### 2026-10-06 — Hôte de démo public sur le VPS Ubuntu + runbook (non committé)

- **Démo en ligne** sur le VPS `51.255.193.113` : frontend `https://51-255-193-113.sslip.io`,
  backend sur le port `8443`. Caddy (HTTPS) + pm2 (`ia-frontend`, `ia-backend`), sans Tailscale ni
  nom de domaine. Le VPS exécute une copie de `main`.
- **`docs/demo-server.md`** (nouveau, en anglais, demandé par la direction) : démarrer, arrêter,
  relancer, reconstruire. Aucun mot de passe dedans. `docs/demo-server.docx` en est la version
  Word, générée depuis le `.md` (le `.md` reste la source : toute correction s'y fait d'abord).
- **Pièges rencontrés, à corriger dans `scripts/local-dev/`** (zone frontend) :
  - `setup-backend.sh` n'installe ni `requests` ni `tiktoken` alors que `routers/copilot.py`
    importe `requests` au démarrage → `ModuleNotFoundError` sur une machine neuve ;
  - `run-public.sh` est lié à Tailscale Funnel : inutilisable tel quel sur ce VPS, d'où les
    commandes manuelles du runbook.
- **Nom de variable** : sur `main`, l'URL du backend se lit dans `NEXT_PUBLIC_API_BASE_URL` ;
  `fix/be-review` lit encore `NEXT_PUBLIC_BACKEND_URL`. Un build avec le mauvais nom démarre mais
  reste en mode mock, sans erreur.

### 2026-10-02 (6) — Suites de la revue : requêtes, validation mock, onglets (branche `chore/fe-review-followups`)

- **État** : les notes (2) à (5) ci-dessous sont sur `main` (PR #5, commit `ccb632b`).
  **L'instance hébergée (`debian-01`) tourne encore sur l'ancien code** : la branche
  `origin/production` part de `1ab113d` et ne contient pas la fusion — à déployer, puis à
  revérifier contre le backend réel (aucune de ces corrections ne l'a encore été).
- **Moins de requêtes en mode backend réel** :
  - `fetchFindings` ne charge plus le texte des procédures (deux requêtes par procédure) ni le
    titre de la régulation : la liste n'affiche que le nom de la procédure, lu dans la réponse des
    mappings (`Finding.procedure_title`). `includeEvidence` et `buildUntargetedInternalEvidence`
    supprimés — avec la dernière chaîne française en dur.
  - `dashboard.ts` : agrégats et carte mentale partagent un seul chargement (`loadPortfolio`,
    préchargement de la carte lancé avec les agrégats) ; la carte d'une régulation ne charge plus
    tout le portefeuille (`fetchRegulationMap(regulationId)`).
  - Mesuré contre le faux backend local (3 régulations, 1 procédure) : tableau de bord 15 → 9
    requêtes, onglet « Vue d'ensemble » 17 → 13.
- **`apiFetch` redevient strict** : une réponse non conforme lève `ApiContractError` au lieu
  d'être renvoyée non validée. Revient sur le choix de `1a88b12` (Thư, 2026-09-13), justifié
  quand ce client parlait au backend réel ; il ne sert plus que MSW et les routes Next. Tous les
  écrans du mode mock vérifiés dans le navigateur, aucun en erreur.
- **Synchronisation entre onglets étendue** : import, suppression, assignation, extraction et
  analyse préviennent aussi les autres onglets ; ces actions invalident tous les agrégats
  (`queryKeys.dashboard()`), carte mentale comprise.
- `pnpm lint` 0 avertissement, `pnpm typecheck` propre, 183 tests verts (`dashboard.test.ts` ajouté).
- **Laissés en l'état (décision de Hoang)** : `evidence-strength.tsx`, plus affiché nulle part —
  décision produit à prendre avec Francis/Giang ; composants de la carte « Analyze » de la page
  procédure, conservés pour réactivation.
- **Reste** : relance des jobs d'extraction en échec après rechargement (attend
  `docs/api-requests.md` #14) ; l'onglet Exigences charge encore deux fois les exigences
  (requête de l'onglet + `fetchFindings`).

### 2026-10-02 (5) — Fin des constats frontend de la revue (PR #5)

- **Synchronisation entre onglets** (`lib/api/cross-tab.ts`, `query-provider.tsx`,
  `use-validate-finding.ts`) : une décision sur un constat prévient les autres onglets par
  `BroadcastChannel`, qui invalident leur cache. Vérifié : le badge de la liste passe de
  « En attente » à « Rejeté » sans rechargement.
- **Rendu Markdown** (`simple-markdown.ts`, `markdown-line.tsx`) : le numéro d'un alinéa
  (« 3. ») reste affiché ; `_` n'est de l'italique qu'en bord de mot (`PARTIALLY_COVERED` intact).
- **Dates** (`format-date.ts`) : `formatLocalDateTime` / `formatLocalDate` pour les instants
  (création, modification, version, historique) — horodatage backend lu comme de l'UTC et affiché
  en heure locale. Les dates de calendrier (publication, entrée en vigueur) ne changent pas.
- **Pagination** (`backend/resources.ts`) : `fetchAllPages` enchaîne les pages de 200 ;
  `requirement_ids` envoyés par lots de 100.
- **Chaînes en dur** : clé `regulations.common.loading` corrigée, « Unknown error » retiré, titre
  de la page d'un constat traduit. Reste la référence de section en français de
  `finding-adapt.ts:138`, qu'aucun écran n'affiche.
- **Mode mock** (`lib/mocks/handlers.ts`) : `POST /api/requirements/extract` à la forme actuelle
  (jobs), handlers ajoutés pour `…/jobs/:id/process` et `POST /api/mappings/analyze` — les boutons
  « Analyser » et « Analyser l'impact » ne tombent plus en erreur en démonstration.
- **`xlsx` 0.18.5 → 0.20.3** (CVE-2023-30533, CVE-2024-22363), installé depuis
  `cdn.sheetjs.com` comme le recommande SheetJS (décision de Hoang) : `package.json` et
  `pnpm-lock.yaml` pointent vers cette archive, plus vers le registre npm.
- Tests ajoutés : `format-date.test.ts`, cas dans `simple-markdown.test.ts`, `resources.test.ts`,
  `regulations.test.ts`. `pnpm lint` 0 avertissement, `pnpm typecheck` propre, 184 tests verts.
  Vérifié dans le navigateur (faux backend local + mode mock).
- **Piste traitée en (6)** : `fetchFindings` chargeait le texte complet de chaque procédure
  (`includeEvidence`) alors que l'écran n'en utilise que le titre.
- **Reste côté frontend** : rien d'ouvert dans la revue. Côté backend : voir « Blocages » et
  `docs/api-requests.md` #14, #15.

### 2026-10-02 (4) — Lot 3 de la revue : code mort et avertissements lint (commit `11ed14a`)

- Supprimés : `finding-detail-dialog.tsx` (remplacé par la page du constat, plus importé nulle
  part), `DocumentViewerWithHighlights` (ne servait qu'à lui ; `HighlightedText` reste),
  `lib/api/documents.ts` et la clé `documentContent`, les schémas backend inutilisés
  `backendExtractRequirementsSchema` / `backendMappingListSchema` et quatre types exportés jamais
  importés, plus les imports et variables inutilisés.
- `procedure-page-view.tsx` : bloc commenté de la carte « Analyze » (masquée par Thư le 2026-09-20,
  commit `2191d67`) retiré avec son état et ses imports — décision de Hoang : **les composants sont
  conservés** (`FindingsActionsTable`, `FindingActionRow`, `RegulatoryScopeSelector`,
  `analyzeProcedure`, handler MSW) pour réactivation ; le bloc JSX se reprend dans git.
- `pnpm lint` : **0 erreur, 0 avertissement** (18 avant) ; `pnpm typecheck` propre ; 178 tests verts.
  Page procédure vérifiée dans le navigateur (mode mock).
- Volontairement conservés bien qu'inutilisés : `analyzeRegulation`, `fetchFindingsByRequirement`
  (décision antérieure, voir plus bas), `evidence-strength.tsx` (plus affiché nulle part depuis la
  suppression du dialogue — à réintégrer sur la page du constat ou à supprimer : décision produit).
- **Reste** : rafraîchissement entre onglets ; rendu Markdown (numérotation, `_`) ; troncature à
  200 ; heures UTC ; `xlsx@0.18.5` ; chaînes en dur ; handlers MSW d'extraction obsolètes.

### 2026-10-02 (3) — Corrections du lot 2 de la revue (branche `fix/fe-review-lot-1`, commit `356c1fb`)

- **Mauvais mot de passe en mode backend réel** (`backend/client.ts`) : un 401 sur une requête
  sans jeton (`signin`) devient `INVALID_CREDENTIALS` et ne purge plus la session en cours.
- **Tri par date et « Dernière mise à jour »** (`regulations-view.tsx`, `knowledge-base-view.tsx`) :
  repli sur `created_at` / `updated_at`, seules dates connues du backend réel.
- **Page d'un constat** (`finding-page-view.tsx`) : explication et action recommandée affichées une
  seule fois, y compris sans modification suggérée.
- **Assigné d'une escalade** (`resources.ts::fetchEscalationAssignees`, `finding-adapt.ts`,
  `findings.ts`) : relu dans `GET /api/mappings/history` (dernière ligne `ESCALATE`), une requête
  de plus seulement s'il existe une escalade ; la page du constat présélectionne cet assigné.
- **Analyse sans correspondance** (`requirements-tab.tsx`) : `mappings_created: 0` affiche un
  avertissement (clé `analyzeNoMapping`, FR + EN) avec les `warnings` du backend, plus un succès.
  Cause côté backend : `docs/api-requests.md` #15.
- Vérifié dans le navigateur contre un faux backend local (fixtures) : les cinq points ci-dessus.
  Test ajouté : `backend/resources.test.ts`. `pnpm lint` 0 erreur, `pnpm typecheck` propre, 178 tests.
- **Reste après le lot 2** : code mort et 18 avertissements lint (faits au lot 3) ; rafraîchissement entre
  onglets (`refetchOnWindowFocus`) ; rendu Markdown (numérotation, `_`) ; troncature à 200 ; heures
  UTC ; `xlsx@0.18.5` ; chaînes en dur ; handlers MSW d'extraction obsolètes.

### 2026-10-02 (2) — Corrections du lot 1 de la revue (branche `fix/fe-review-lot-1`, commit `3c49790`)

- **Garde de session** (`session-provider.tsx`, `auth-guard.tsx`) : le contexte expose `isReady`
  (faux au rendu serveur et à l'hydratation) et la garde ne redirige plus avant. Vérifié dans le
  navigateur, MSW désactivé : `/fr/procedures` et `/fr/copilot` restent en place avec une session,
  `/fr/login` sans session.
- **Course d'extraction de fichier** (`use-file-extraction.ts`) : un résultat d'extraction arrivé
  après un nouveau choix de fichier ou un reset est ignoré. Vérifié : aperçu = dernier fichier choisi.
- **Extraction des exigences** (`regulation-detail-view.tsx`, `processExtractionJobs` dans
  `lib/api/regulations.ts`) : la création des jobs fait partie de la mutation (bouton désactivé
  dès le clic), un job rejeté ou `FAILED` n'est plus compté comme réussi (toast d'erreur + bandeau
  « Relancer les sections en échec », qui ne relance que ces jobs). Clés `extractionIncomplete` /
  `retryFailedExtraction` (FR + EN). Vérifié dans le navigateur avec des réponses simulées.
  **Limite** : les jobs en échec ne sont gardés qu'en mémoire — `docs/api-requests.md` #14.
- **Analyse d'impact** (`requirements-tab.tsx`) : la mutation attend le rechargement des constats
  avant de se terminer. Non vérifiable hors backend réel (pas de handler MSW).
- Tests ajoutés : `session-provider.test.tsx`, `use-file-extraction.test.ts`, `regulations.test.ts`.
  `pnpm lint` 0 erreur (18 avertissements inchangés, lot 3), `pnpm typecheck` propre, 175 tests verts.
- **Trouvé au passage, non corrigé** : en mode mock, « Analyser » (extraction) échoue toujours —
  le handler MSW de `POST /api/requirements/extract` renvoie l'ancienne forme (sans `jobs`) et
  `POST /api/requirements/jobs/:id/process` n'a pas de handler (`lib/mocks/handlers.ts:277`).
- **Vérification sur l'instance déployée** (`debian-01…ts.net`, backend réel, code sans le lot 1) :
  - reproduits : tri par date sans effet (même ordre en « plus récent » et « plus ancien ») ;
    « Last updated : Not provided » sur la base de connaissances ; explication et action
    recommandée absentes de la page d'un constat sans modification (mapping `…9N1PM6`, pourtant
    renseignées côté backend) ; constat escaladé affiché « Unassigned » (l'assigné n'existe que
    dans `mapping_history`) ; historique en heure UTC (06:03 affiché pour 13:03 heure locale) ;
    bouton « Analyze impact » réactivé ~3 s avant la fin du rechargement des constats ; aucun
    rechargement au retour sur l'onglet malgré des données périmées.
  - **confirmé côté backend (pour Thư)** : « Analyze impact » sur `…BRFN51` renvoie
    `mappings_created: 0` avec les avertissements « no valid modifications » / « Original text not
    found » pour les deux procédures — l'analyse est perdue, le frontend affiche « ✓ 0 mapping(s)
    created successfully » et n'affiche pas `warnings`. Deux appels LLM, aucune donnée créée.
  - **à corriger dans la revue** : la clé manquante `regulations.common.loading` n'est jamais
    affichée en pratique (le texte de la régulation est déjà en cache quand le dialogue s'ouvre).
  - non testés : message de mauvais mot de passe (saisie de mot de passe hors localhost), décision
    Reject/Accept (aucun constat réel modifié).
- **Reste** : lots 2 et 3 (points 5 à 8 de la note ci-dessous).

### 2026-10-02 — Revue de code complète (frontend puis backend), aucun code modifié

- `main` et `feat/copilot-chat` avancés sur `origin/main` (`1ab113d`). État vérifié : frontend
  `pnpm lint` 0 erreur / 18 avertissements (imports inutilisés), `pnpm typecheck` propre, 172 tests
  verts ; backend 11 tests verts, `ruff` 1 erreur.
- **Frontend — à corriger en priorité** (rien n'est corrigé) :
  1. `regulation-detail-view.tsx:88` — un job d'extraction en échec est compté comme réussi (toast
     de succès), et les chunks manquants ne peuvent plus être relancés ; double-clic = deux séries
     de jobs (`:270`).
  2. `auth-guard.tsx:51` — avec `NEXT_PUBLIC_API_MOCKING=disabled`, tout rechargement ou lien
     direct est renvoyé vers la page d'atterrissage (effet lancé avant la resynchronisation de la
     session à l'hydratation). Invisible tant que MSW reste activé.
  3. `use-file-extraction.ts:32` — course entre deux extractions : le contenu d'un fichier peut
     être importé sous le titre d'un autre.
  4. `requirements-tab.tsx:99` — le bouton « Analyser » se réactive avant le rechargement des
     constats (mappings en double) ; `:397` — clé `regulations.common.loading` inexistante.
  5. `query-provider.tsx:14` — une décision prise dans le nouvel onglet ne met jamais à jour
     l'onglet d'origine (`refetchOnWindowFocus: false`).
  6. Mode backend réel : mauvais mot de passe → message générique (`backend/client.ts:52`) ; tri
     par date inopérant (`regulations-view.tsx:130`, `uploaded_at` jamais renseigné) ; assigné
     d'une escalade jamais relu (`finding-adapt.ts:180`) ; troncature silencieuse à 200.
  7. `finding-page-view.tsx:299` — explication et action recommandée absentes quand il n'y a
     aucune modification suggérée.
  8. Divers : numérotation et `_` perdus au rendu Markdown (`simple-markdown.ts:32`), heures UTC
     affichées telles quelles, `xlsx@0.18.5` (CVE connues), ~700 lignes de code mort
     (`findings-actions-table`, `finding-action-row`, `finding-detail-dialog`, bloc commenté de
     `procedure-page-view.tsx`).
- **Backend** : constats notés dans « Blocages » ci-dessus (zone de Thư, non modifiée).
- **Vérification navigateur (même jour)** — reproduits : (2) `auth-guard` : MSW désactivé + session
  présente, `/fr/procedures` et `/fr/copilot` aboutissent à `/fr/dashboard` (témoin MSW activé :
  reste sur `/fr/procedures`) ; (3) course d'extraction : fichier sélectionné `small-B.xlsx`,
  titre « small-B », aperçu = contenu de `big-A.xlsx`. Non testables ici : bouton « Analyser »
  (pas de handler MSW pour `/api/mappings/analyze`) et rafraîchissement entre onglets (page de
  constat réservée au backend réel) — ils restent des constats de lecture de code.
  Config de test : `frontend-nomock` ajoutée à `.claude/launch.json` (fichier non versionné).

### 2026-09-30 — Session partagée entre onglets + historique Copilot en colonne

- **Reconnexion à chaque nouvel onglet** : jeton et utilisateur étaient en `sessionStorage`
  (propre à chaque onglet — choix d'origine, `open-in-new-tab.ts` contournait le cas pour les liens
  internes seulement). Passés en `localStorage` (`lib/api/token.ts`, `session-provider.tsx`) :
  un nouvel onglet reste connecté, la déconnexion se propage aux autres onglets, et la session dure
  jusqu'à l'expiration du JWT (24 h). Conséquence : fermer le navigateur ne déconnecte plus —
  se déconnecter explicitement sur un poste partagé. Chacun doit se reconnecter une fois après ce
  déploiement.
- Bug corrigé au passage : un 401 purgeait le jeton mais gardait l'utilisateur, la garde restait
  sur un écran en erreur au lieu de la connexion. `clearToken` purge les deux et prévient
  `SessionProvider` (test `token.test.ts`).
- Historique Copilot : liste des conversations en colonne à gauche (au-dessus sur mobile) au lieu
  du menu déroulant, conversation active surlignée.
- Puis : historique dans un cadre séparé, « Nouvelle conversation » en icône dans son en-tête
  (le bouton masquer/afficher a été retiré à la demande). Page Copilot à hauteur fixe
  (`copilot/page.tsx`, écran − ~135 px) : la page ne défile plus, seuls l'historique et les
  messages défilent ; la saisie reste en bas sans `sticky`.
- Puis (visuel uniquement, aucune fonction ajoutée) : colonne de lecture centrée `max-w-3xl`
  (messages + saisie), zone de saisie en carte avec bouton d'envoi intégré, mentions « aucune
  preuve » / avertissement IA regroupées en pied de réponse sous un filet.

### 2026-09-30 — Copilot : nouvelles conversations + historique conservé

- `copilot-chat.tsx` : plusieurs conversations, bouton « Nouvelle conversation », liste
  « Conversations précédentes » (titre = 1re question). Stockage `localStorage`, clé
  `ia-bank.copilot.<user_id>` (plus de fuite entre comptes), 20 conversations max ; reprend la
  plus récente au rechargement et au changement FR↔EN. Test : `copilot-chat.test.tsx`.
- Limite (`ponytail:` dans le code) : propre au navigateur. Un historique qui suit l'utilisateur
  d'un poste à l'autre demanderait un endpoint backend (non demandé à Thư pour l'instant).

### 2026-09-30 — FR/EN des exigences et constats + titres longs

- Question de Thư (« l'API ne renvoie pas le FR ou le FE ne bascule pas ? ») : **c'était le FE**.
  L'API renvoie bien `title_lang_fr`/`requirement_text_lang_fr` et `explanation_lang_fr`/
  `recommended_action_lang_fr` (vérifié en live : 9/9 mappings remplis), et les adapters les
  mappaient ; mais `finding-page-view.tsx` (titre exigence, explication, action — plus un
  « Explanation » codé en dur) et `regulation-mindmap.tsx` (libellé d'exigence) affichaient le
  texte anglais sans passer par `pickLocalizedText`. Corrigé.
- `suggested_modifications` n'a **pas** de variante FR (ni en base ni dans `SuggestedModification`) :
  c'est normal, `original_text`/`new_text` sont un remplacement verbatim dans la procédure, donc
  dans la langue de la procédure. Les traduire casserait l'application à l'ACCEPT.
- Titres de cartes Procédures/Régulations (noms de fichier sans espace) : `wrap-anywhere`.

### 2026-09-30 — Copilot : UI en forme de messagerie

- `copilot-chat.tsx` : bulles (question à droite, réponse à gauche avec avatar), zone de saisie
  collée en bas de l'écran, suggestions en état vide, question affichée pendant l'attente,
  défilement auto vers le dernier message. Aucune nouvelle clé i18n, preuves/avertissement inchangés.
- Hauteur minimale `calc(100svh-12rem)` approximée (commentaire `ponytail:`) — à revoir si l'en-tête
  de page change.
- Vérifié en capture (desktop + mobile) sur un `next dev` MSW à part : le `next start` du port 3000
  sert la démo et n'a pas été reconstruit — il faut un `pnpm build` + redémarrage pour y voir la
  nouvelle UI. Backend : 401 OpenRouter constaté puis résolu dans la journée (clé changée).

### 2026-09-30 — surlignage « Source document evidence » intermittent + dialog d'upload élargi

- **Cause du surlignage aléatoire (FE, pas le LLM)** : `requirements-tab.tsx` surlignait avec
  `source_text` (= `requirement_text`, reformulé par le LLM) ou `source_text_fr` (traduction) au
  lieu du champ `evidence` (citation verbatim). Mesuré sur `.local/backend-dev.sqlite` (39 exigences) :
  FR 0/39, EN 20/39, `evidence` 24/39 en correspondance exacte.
- **Correctif** : on utilise `evidence` (helper existant `adaptRequirementEvidenceToEvidenceRef`,
  jusqu'ici inutilisé) et `highlightSegments` cherche phrase par phrase + tolère les tirets
  U+2011 — ~34/39 exigences surlignées au moins en partie.
- **Correctif backend (⚠️ fait depuis une session FE, à la demande explicite de l'utilisateur —
  Thư, merci de relire)** : `requirement_extraction.py` → `ground_evidence()` recale chaque
  `evidence` du LLM sur le texte exact du chunk (alignement difflib par mots, sans appel LLM en
  plus). Le LLM sautait des mots, coupait par « ... » ou remplaçait `-` par `‑`. Rejoué sur les 39
  evidences de la base de dev : 24 → 39/39 retrouvées verbatim. Test : `tests/test_ground_evidence.py`
  (lancer avec `DATABASE_URL=sqlite://`). **Ne s'applique qu'aux nouvelles extractions** — relancer
  l'extraction des documents existants pour en profiter.
- Dialog d'upload : `sm:max-w-sm` → `sm:max-w-3xl` (×2).

### 2026-09-30 (2) — audit des profils d'accès FE, trous bouchés

Auditeur pouvait encore : lancer « Analyser » par exigence (`requirements-tab`) et l'extraction
(`regulation-detail-view`), supprimer régulations/procédures, changer l'assignataire. Masqué via
`canAnalyzeProcedures`/`canUploadRegulations`. `/users` et `/knowledge-base` tapés à la main
redirigent désormais vers l'écran d'atterrissage (`auth-guard.tsx`). Libellé du rôle backend
par défaut `COMPLIANCE_OFFICER` traduit. Toujours 100 % FE — aucun contrôle côté backend.

### 2026-09-30 (3) — rôle rafraîchi sans reconnexion + codes de rôle backend

- `GET /api/auth/me` existait déjà côté backend (rien à ajouter). `AuthGuard` l'appelle à chaque
  changement de page et met à jour la session (`updateUser`) si le rôle a changé → un rôle
  modifié dans « Utilisateurs » s'applique à la navigation suivante, sans logout. Mode mock : no-op.
- **Bug trouvé** : la base Neon stocke des codes (`COMPLIANCE_ADMIN` ×3, `COMPLIANCE_OFFICER` ×3),
  pas les libellés FR de `KNOWN_ROLES` → tous résolus en Officer (les admins ne voyaient pas
  « Utilisateurs »). `resolveAccessProfile`/`roleLabel` acceptent maintenant aussi les codes.
- Sélecteur de `/users` : un compte à code (ex. `COMPLIANCE_ADMIN`) présélectionne le premier
  libellé FR de ce profil (`user-role-row.tsx`).
- Commit + push `main` + `pm2 restart ia-demo` (rebuild).

> Ajouter une entrée ici à la fin de chaque session : date, ce qui a été fait, ce qui reste, tout
> point de blocage. Ne pas écraser les entrées précédentes.

- **2026-09-04 (Cowork — initialisation)** : création du scaffolding complet du dépôt (CLAUDE.md,
  README, PROGRESS, docs/api-contract.md, docs/glossary.md, docs/ui-guardrails.md,
  docs/ui-guidelines.md, docs/phases/phase-1 à phase-6, frontend/CLAUDE.md, backend/README.md,
  commande `/pre-code-check`). Rien codé encore. Prochaine étape : ouvrir une session Claude Code
  dans `frontend/` et suivre `docs/phases/phase-1-foundation.md`.

- **2026-09-04 (Claude Code — Phase 1, frontend)** : implémentation de la portée frontend de la
  Phase 1 dans `frontend/`.

  **Fait :**
  - Bootstrap Next.js 16 (App Router) + TypeScript strict + Tailwind v4 + shadcn/ui (base Radix,
    preset nova). `pnpm` via corepack.
  - Bilingue FR/EN dès le départ : next-intl, routing `/[locale]/…`, middleware dans `src/proxy.ts`
    (Next 16 a renommé `middleware.ts` en `proxy.ts`), toggle FR/EN dans la top bar,
    `src/messages/fr.json` et `en.json` à 139 clés strictement identiques — un test Vitest échoue si
    une clé n'existe que d'un côté ou si une traduction est vide.
  - 5 routes : `/dashboard`, `/regulations` (+ `/regulations/[id]`), `/impact-analysis`,
    `/evidence` (+ `/evidence/[findingId]`), `/copilot` (placeholder assumé, P2).
  - `src/types/api.ts` : miroir de `docs/api-contract.md`. Schémas Zod ET types TypeScript inférés
    des schémas — une seule définition par entité, pas de duplication type/validateur.
  - `src/lib/api/` : un fichier par ressource. Chaque réponse est validée par Zod ; une réponse hors
    contrat lève une `ApiContractError` affichée comme erreur explicite au lieu de casser l'écran.
  - `src/lib/mocks/` : handlers MSW couvrant **tous** les endpoints du contrat (y compris
    `/api/copilot/ask`, qui répond explicitement qu'aucune preuve n'a été trouvée plutôt que
    d'inventer une réponse sans citation). Corpus de démo tiré des `.docx` réels : 2 régulations,
    12 procédures internes, 9 exigences (articles 1 à 9 de l'instruction ACPR), 9 constats couvrant
    les 5 valeurs d'`assessment`. Les écarts sont ceux réellement construits dans le corpus
    (KYC-004 : 2/8/10 ans contre 1/5/10 ans exigés ; article 4 sans procédure correspondante ;
    SAN-001 limité aux PPE étrangères ; CORR-001 sans périodicité de réévaluation…).
  - Slice verticale démontrable : régulation → exigences → constat → preuves côte à côte →
    Accepter / Rejeter / Escalader avec commentaire. La décision remonte dans la table d'analyse
    d'impact et dans les KPI du dashboard. Elle est persistée en `sessionStorage` pour survivre à un
    rechargement pendant une démo (un nouvel onglet repart du corpus d'origine).
  - Palette de `docs/ui-guidelines.md` figée en variables CSS dans `globals.css` et exposée via un
    seul module `src/lib/assessment.ts` — aucune couleur de statut codée en dur ailleurs. Chaque
    statut est rendu avec icône + libellé, jamais la couleur seule.
  - Tests Vitest : 21 tests / 5 fichiers (parité des dictionnaires, agrégation du dashboard,
    validation du contrat d'API et round-trip de validation humaine contre les mêmes handlers MSW,
    accessibilité des badges de statut, traçabilité et non-traduction des extraits de preuve).
  - `src/scripts/screenshot.ts` : boucle de vérification visuelle Playwright (10 écrans FR + EN),
    échoue si une erreur console apparaît. Captures dans `frontend/screenshots/` (gitignoré).

  **Vérifié :** `pnpm lint`, `pnpm typecheck`, `pnpm test` (21/21), `pnpm build` passent tous. Flux
  complet rejoué dans un navigateur piloté (sélection de régulation → détail → constat → validation
  → propagation à la table → bascule FR/EN) sans erreur console. Écrans comparés à
  `docs/ui-guidelines.md`.

  **Corrigé en cours de route grâce à la boucle visuelle :** `worker.start()` de MSW appelé deux
  fois (double montage des effets en dev) ; `TableCell` de shadcn en `whitespace-nowrap` faisant
  déborder la table hero ; titres de procédures répétant leur identifiant ; validations perdues au
  rechargement ; libellé « Analyser cette régulation » sur un bouton qui ne fait que sélectionner.

  **Reste à faire pour clore la Phase 1 :** les deux points « Blocages » ci-dessus (revue du contrat
  d'API avec Thư — 3 questions listées ; premier déploiement Vercel avec Root Directory = `frontend`).

- **2026-09-04 (Claude Code — revue Giang, refonte v1.1)** : sept demandes de correction après la
  revue visuelle de la Phase 1. Toutes traitées.

  1. **Police à empattements corrigée.** `globals.css` (preset shadcn) lit `--font-sans`, alors que
     `next/font` déclarait la variable `--font-geist-sans` : `font-sans` était vide et le navigateur
     retombait sur une police à empattements. Une seule ligne, mais invisible à la lecture du code.
  2. **Écran de connexion** (`/[locale]/login`) : formulaire e-mail + mot de passe, 4 utilisateurs
     de démonstration, mot de passe unique affiché sous le formulaire. Session en `sessionStorage`,
     garde de route sur tout le groupe `(app)`. **Ce n'est pas de la sécurité** — voir le point
     ouvert dans « Blocages ».
  3. **Dashboard consolidé** : l'écran d'accueil agrège désormais toutes les régulations (KPI global
     + tableau détaillé par régulation). L'ancien dashboard par régulation est devenu l'onglet
     « Vue d'ensemble » de la page de détail.
  4. **Upload de régulation** : bouton dans la liste, `.docx` uniquement (filtré côté client ET
     refusé côté serveur), champ « personne en charge » au moment de l'import. Conformément à la
     décision de Giang, **aucune exigence n'est fabriquée** : la régulation importée reste en
     `NOT_ANALYZED` en attendant l'extraction par le backend.
  5. **Cartes de régulation enrichies** : statut d'analyse, personne ayant importé, personne en
     charge modifiable directement sur la carte, progression « constats traités », et bloc
     « Confié par escalade à » listant les personnes désignées lors d'une escalade lorsqu'elles
     diffèrent du responsable de la régulation.
  6. **Après l'upload**, redirection automatique vers la page de détail de la régulation créée ;
     accessible aussi par « Détail de la régulation » sur chaque carte.
  7. **Écran Preuves refondu en tableau d'actions** (la demande la plus structurante) :
     `Finding` devient un couple (exigence × procédure). Une exigence touchant deux procédures
     produit deux lignes, chacune avec son action recommandée, son champ « action retenue » et ses
     boutons Accepter / Rejeter / Escalader. Champ « action retenue » vide = l'action recommandée
     s'applique. L'escalade exige de choisir la personne à qui le constat est confié. Chaque ligne
     se déplie pour afficher les preuves source côte à côte — un constat n'est jamais affiché sans
     sa traçabilité (`docs/ui-guardrails.md`).

  **Navigation revue** (décision de Giang) : la sidebar passe de 5 à 3 entrées — Tableau de bord,
  Analyse réglementaire, Copilot. « Analyse d'impact » et « Preuves » sont devenus des onglets de la
  page de détail d'une régulation : on ne consulte des constats qu'après avoir choisi la régulation.

  **Corpus de démo** : 9 exigences → 11 constats (REQ-001 et REQ-005 touchent chacune deux
  procédures), couvrant toujours les 5 valeurs d'`assessment`.

  **Vérifié :** `pnpm lint`, `pnpm typecheck`, `pnpm test` (29 tests / 6 fichiers), `pnpm build`
  passent. Parcours complet rejoué dans un navigateur piloté, sans erreur console : connexion,
  mot de passe erroné, escalade avec assignation, remontée de l'assigné sur la carte, refus d'un
  fichier `.txt`, import d'un `.docx` puis redirection vers le détail, bascule FR/EN.

  **Bug réel trouvé par les tests :** la validation « .docx uniquement » s'appuyait sur le nom porté
  par la partie multipart, que certains runtimes ne conservent pas — le contrôle laissait alors
  passer n'importe quel format. Le client envoie désormais `file_name` explicitement et le serveur
  valide dessus (ajouté au contrat).

  **Reste à faire :** revue du contrat v1.1 avec Thư (voir « Blocages »), et premier déploiement
  Vercel (Root Directory = `frontend`).

- **2026-09-04 (Claude Code — preuves cliquables + corpus complété)** :

  - **Preuve interne cliquable.** Dans l'onglet « Analyse d'impact », déplier une ligne puis cliquer
    sur la carte de preuve interne ouvre la **procédure complète** dans une fenêtre, avec le passage
    cité surligné et la vue positionnée dessus. Seules les preuves internes sont cliquables : ce sont
    les seules dont le corpus indexé contient le texte intégral.
  - Le repérage du passage vit dans `src/lib/evidence-match.ts` (fonction pure, 5 tests) : il
    compare dans les deux sens et gère les extraits agrégeant plusieurs passages séparés par
    « […] » — vérifié sur KYC-004 §1 (un passage) et CTRL-001 §1 et §4 (deux passages).
    Surlignage en teinte neutre, les 5 couleurs de statut restant réservées à `assessment`.
  - **Corpus de démo complété.** Les textes de procédure étaient tronqués (points de numérotation
    manquants : KYC-004 affichait 1, 2, 4). Acceptable tant qu'on ne montrait que la citation,
    gênant maintenant que la fenêtre affiche le texte intégral. Les 12 procédures sont désormais
    reprises intégralement du `.docx` source ; un contrôle vérifie qu'aucun trou de numérotation
    ne subsiste.
  - **Corrigé au passage :** deux balises `<main>` imbriquées (`SidebarInset` de shadcn en rend déjà
    une) — HTML invalide et navigation par points de repère cassée pour les lecteurs d'écran.

  **Vérifié :** `pnpm lint`, `pnpm typecheck`, `pnpm test` (34 tests / 7 fichiers) passent. Fenêtre
  de procédure rejouée dans un navigateur (ouverture, surlignage, défilement), sans erreur console,
  et ajoutée à la boucle de capture `pnpm screenshot`.

  **Page blanche signalée par Giang : non reproduite.** Sur son propre serveur (port 3000), la
  navigation `/` → `/fr/login` → connexion → `/fr/dashboard` rend correctement, sans erreur console.
  Cause la plus probable : navigateur ouvert pendant la refonte des routes (le groupe `(app)` a été
  créé et deux routes supprimées), ou service worker MSW en cache. Un rechargement forcé
  (Cmd+Shift+R) suffit ; à re-signaler si cela se reproduit sur un onglet neuf.

- **2026-09-04 (Claude Code — carte des impacts, progression de revue, navigation)** : quatre
  demandes de Giang, toutes traitées.

  1. **Carte des impacts sur le tableau de bord.** Arborescence Régulation → Exigence → Procédure,
     chaque nœud cliquable : la régulation ouvre son détail, l'exigence et la procédure ouvrent
     l'onglet « Analyse d'impact » positionné sur la ou les lignes correspondantes. Rendue en listes
     imbriquées plutôt qu'en graphe dessiné, pour rester navigable au clavier et par un lecteur
     d'écran. Nouvel endpoint `GET /api/dashboard/map` (v1.2 du contrat).
  2. **Progression de la revue à la place du statut d'analyse.** Le badge « Analysée » ne disait
     rien de l'avancement du traitement : il est remplacé, dès qu'il existe des constats, par une
     barre segmentée (En attente / Accepté / Rejeté / Escaladé) avec pourcentage. Visible sur les
     cartes, dans le tableau du dashboard, en tête de la page de détail, et par exigence dans
     l'onglet « Exigences ». Le badge d'analyse ne subsiste que là où il n'y a encore rien à
     traiter. Nouveau champ `by_human_status` (v1.2 du contrat).
  3. **Navigation par lien profond.** L'onglet et l'élément mis en avant vivent dans l'URL
     (`?tab=…&focus=…`, `src/lib/use-regulation-tab.ts`) : chaque vue est partageable, et une
     exigence touchant deux procédures met bien ses deux lignes en avant. Depuis l'onglet
     « Exigences », un bouton « Traiter » mène directement aux lignes de l'exigence.
  4. **Zone de texte source à hauteur variable** (`h-[calc(100svh-22rem)]`) : elle occupait une
     hauteur fixe et laissait la moitié de l'écran vide sur un grand moniteur — 648 px au lieu de
     512 px sur une fenêtre de 1000 px.
  5. **Cartes de régulation entièrement cliquables** : le lien du titre couvre la carte via
     `::after`, les commandes internes (sélecteur d'assignation) repassent au-dessus. Un seul lien
     vers le détail, donc pas de doublon pour un lecteur d'écran.

  **Vérifié :** `pnpm lint`, `pnpm typecheck`, `pnpm test` (38 tests / 7 fichiers) passent. Parcours
  rejoué dans un navigateur, sans erreur console : carte mentale (9 nœuds exigence, 11 nœuds
  procédure), clic exigence → 2 lignes mises en avant, clic procédure → 1 ligne, clic sur une carte
  → détail, onglet Exigences (9 boutons « Traiter »), hauteur du texte source. Les captures
  `fr-focus-requirement` et `fr-regulation-source` rejoignent la boucle `pnpm screenshot`.

  **Corrigé au passage :** dans la carte mentale, « Aucune procédure pertinente » s'affichait deux
  fois (libellé + badge d'évaluation).

- **2026-09-04 (Claude Code — vraie carte mentale + revue générale avant Phase 2)** :

  - **Carte des impacts redessinée.** La première version était un arbre en listes imbriquées :
    Giang a signalé à juste titre que ce n'était pas une carte mentale. Elle est maintenant
    **dessinée** — arbre couché, liaisons en courbes de Bézier tracées en SVG, nœuds arrondis
    colorés par branche. Les nœuds restent des liens HTML posés au-dessus du SVG : navigation au
    clavier et texte sélectionnable conservés, ce que du texte tracé en SVG aurait perdu.
    Le calcul de disposition est une fonction pure testée (`src/lib/mindmap-layout.ts`, 6 tests) :
    une ligne par feuille, chaque parent centré sur ses enfants.
  - **Carte déplacée sous les graphiques**, comme demandé.
  - **Légende ajoutée** : la pastille d'un nœud porte le statut d'évaluation, le sous-titre porte la
    décision humaine.

  **Revue générale avant Phase 2 — trouvé et corrigé :**
  - **La « force de la preuve » avait disparu de l'interface.** Elle était affichée dans l'ancien
    tableau et l'ancien écran Preuves, tous deux remplacés ; le champ existe au contrat et les
    garde-fous encadrent son libellé, mais plus rien ne l'affichait. Réintégrée dans la zone dépliée
    d'une ligne, à côté de l'explication.
  - Code mort supprimé : `findUserById`, `EBA_REGULATION_ID`, et quatre exports rendus internes
    (`reviewProgress`, `REGULATION_TABS`, `categoricalColorVars`, `API_BASE_URL`).
  - `fetchProcedures`, `fetchFindingsByRequirement` et `analyzeRegulation` sont **volontairement
    conservés bien qu'inutilisés par l'UI** : le client API reflète le contrat endpoint par endpoint,
    et `analyzeRegulation` servira dès que le backend suivra l'avancement de l'analyse.

  **Documentation mise à jour pour la Phase 2 :**
  - `frontend/CLAUDE.md` — arborescence réelle (groupe `(app)`, écran de connexion hors coquille,
    onglets du détail), Next 16 et sa convention `proxy.ts`, épinglage de `jsdom`, et mention que
    `pnpm test` échoue tout seul si une clé de traduction manque d'un côté.
  - `docs/ui-guidelines.md` — tableau « où la couleur a le droit d'apparaître » (les trois familles
    ne se recouvrent pas ; tout ce qui n'est ni `assessment` ni série de graphique reste en niveaux
    de gris), et distinction explicite entre progression de revue et statut d'analyse.
  - `docs/phases/phase-2-core-ui.md` — état réel : les points 1 et 2 de la portée sont déjà faits,
    la Definition of Done est cochée en conséquence, et une section « Reste à faire » liste les cinq
    chantiers réels de la Phase 2.
  - `docs/api-contract.md` — v1.2 (`by_human_status`, `GET /api/dashboard/map`).

  **Vérifié :** `pnpm lint`, `pnpm typecheck`, `pnpm test` (44 tests / 8 fichiers), `pnpm build`
  passent. Parité FR/EN : 165 clés identiques. Captures régénérées.

- **2026-09-04 (Claude Code — lecture du backend de Thư, préparation Phase 2)** :

  - **`backend/` passe explicitement en lecture seule** pour toute session frontend
    (`CLAUDE.md` § 2, rappelé dans `frontend/CLAUDE.md`) : lecture encouragée — et même exigée avant
    de parler d'intégration — mais aucune modification, création, suppression ni renommage, y
    compris `backend/.gitignore`. Un problème constaté se note dans `PROGRESS.md`, il ne se corrige
    pas depuis une session frontend.
  - **`backend/env` ajouté au `.gitignore` racine.** Ce fichier contient des identifiants (7
    variables). Il passait entre les mailles des deux `.gitignore` : celui de `backend/` vise `.env`
    (avec point) et `env/` (dossier), alors que le fichier s'appelle `env` — donc ni l'un ni
    l'autre. Il apparaissait dans `git status` depuis le début de la session. **Vérifié : il n'a
    jamais été committé**, aucun secret n'est dans l'historique, rien à révoquer. La règle est
    posée dans le `.gitignore` racine, pour ne pas toucher à celui de Thư.
  - **`docs/backend-integration.md` créé** : comparaison ligne à ligne entre `docs/api-contract.md`
    et l'API réelle (9 endpoints lus dans `backend/API.md` et vérifiés dans
    `backend/app/routers/`), avec les écarts de champs, les conventions divergentes et quatre
    questions ouvertes classées par urgence.
  - **`docs/phases/phase-2-core-ui.md` réécrit** autour de l'existant : section A (bloquants à
    trancher avec Thư), section B (réalisable dès maintenant côté frontend), section C (souhaitable).

  **Ce que la lecture du backend change pour la Phase 2 :** le plan « brancher le backend » ne tient
  plus tel quel. `/api/documents` et `/api/requirements/by-documents` sont branchables via une
  couche d'adaptation ; tout le reste — constats, tableau de bord, upload, validation humaine —
  n'existe pas côté serveur et **reste sur MSW**. Les deux cohabiteront pendant la phase.


- **2026-09-07 (Claude Code — backend en local sans PostgreSQL, intégration réelle, recherche des
  exigences)** : demande de Giang — pouvoir faire tourner le backend de Thư sur sa propre machine
  (elle ne l'a pas encore poussé sur un serveur accessible) et brancher réellement le frontend
  dessus pour ce qu'il couvre déjà, sans toucher à `backend/`.

  **Constat de départ, en lisant `backend/` (lecture seule, rien modifié) :**
  - les modèles SQLAlchemy de Thư (`backend/app/models/`) n'utilisent **aucun type spécifique à
    PostgreSQL** — le backend tourne sans changement sur SQLite ;
  - `backend/reference_database/reference/abiaka_regulatory_demo.sqlite` **est committé** et
    contient déjà les 1 262 lignes de démo (32 documents, 44 exigences, 54 couples
    exigence × procédure…) ;
  - en revanche, suivre `backend/QUICKSTART.md` tel quel échoue sur un clone : PostgreSQL 18 n'est
    pas installé sur cette machine, et `alembic/versions/*.py` est gitignoré côté backend — jamais
    committé, donc `alembic upgrade head` est impossible sans base déjà migrée ;
  - la machine tournait sur Python 3.9 (celui livré par macOS) ; le backend déclare
    `requires-python >= 3.10`. `brew install python@3.12` a été nécessaire ;
  - aucune table `users` dans la base de référence, alors que toutes les routes `/api/**` exigent
    un JWT : impossible de se connecter sans en créer.

  **Fait — `scripts/local-dev/` (hors `backend/`, ne modifie rien sous cette arborescence) :**
  - `setup-backend.sh` : détecte un Python >= 3.10, crée `.venv-backend/` à la racine, installe les
    dépendances de `backend/pyproject.toml` (sans `psycopg`, inutile sur SQLite ; sans installer le
    paquet backend en editable, ce qui aurait écrit un `.egg-info/` sous une zone en lecture seule),
    copie la base de référence vers `.local/backend-dev.sqlite` (copie de travail, l'original
    committé n'est jamais touché), puis lance `seed_dev_db.py` qui crée la table `users` (absente)
    et 4 comptes de démonstration alignés sur ceux du corpus MSW du frontend
    (`marie.lefevre@iabank.fr` / `demo1234`, etc.) ;
  - `run-backend.sh` : démarre `uvicorn` avec `PYTHONPATH=backend` (le paquet n'est pas installé),
    `DATABASE_URL` pointé sur la copie SQLite, CORS ouvert sur `localhost:3000` ;
  - `scripts/local-dev/README.md` : guide complet, tableau de ce qui bascule en réel vs reste sur
    MSW, section « ce qui reste un contournement, à trancher avec Thư ».
  - **Vérifié en conditions réelles** (pas seulement lu) : backend démarré, `/health` répond
    `connected`, connexion JWT réussie, `/api/documents`, `/api/requirements/by-documents` et
    `/api/documents/content/{version_id}` répondent avec les vraies données `SYNTHETIC_DEMO`.

  **Fait — intégration frontend réelle, `frontend/src/lib/api/backend/` (nouveau) :**
  - `config.ts` : bascule par variable d'environnement `NEXT_PUBLIC_BACKEND_URL` — vide (défaut) =
    100 % MSW ; renseigné = les endpoints couverts par le backend partent en absolu vers lui, le
    reste continue en relatif vers MSW. Les deux cohabitent sans conflit (MSW n'intercepte que le
    relatif).
  - `schemas.ts` : miroir Zod des réponses **réelles** du backend (distinct de `src/types/api.ts`,
    qui reste le miroir du contrat) — ne jamais mélanger les deux, ne jamais assouplir un schéma du
    contrat pour faire passer une réponse.
  - `adapt.ts` (fonctions pures, 13 tests) : traduit backend → contrat — `domain` chaîne → tableau,
    `origin_code`/`origin_name` → `authority_or_owner`, `requirement_text` → `source_text`,
    `title` → `normalized_requirement`, chunks recollés → `extracted_text`. Le statut d'un document
    est **toujours** rendu `NOT_ANALYZED` en mode réel (le backend ne dit rien de l'avancement de
    l'analyse) — l'affirmer autrement violerait `docs/ui-guardrails.md`.
  - `client.ts` : pose `Authorization: Bearer`, traduit `{detail}` → `ApiError`, purge le jeton sur
    401 (`lib/api/token.ts`, extrait du `SessionProvider` pour que la couche API le lise sans
    dépendre de React).
  - `current-version-id.ts` (5 tests) : **contournement isolé et documenté** — aucun endpoint ne
    renvoie le `version_id` courant d'un document (question ouverte n°1 de
    `docs/backend-integration.md`), bloquant pour l'onglet « Texte source ». Reconstruit à partir
    d'une convention vérifiée sur les 88 lignes de `document_versions` de la base de référence ;
    échoue bruyamment (`BackendGapError`) si elle ne tient plus, plutôt que d'afficher un texte vide.
  - `resources.ts` : implémentations réelles pour signIn, régulations, procédures, exigences.
  - `src/lib/api/regulations.ts`, `procedures.ts`, `auth.ts` : chaque fonction choisit sa source
    (`isBackendLive`), les écrans n'ont pas changé.

  **Fait — dernier point de la Definition of Done Phase 2 : recherche/filtre des exigences.**
  `RequirementsTab` : recherche plein texte (identifiant, référence, texte normalisé, texte
  source) et filtre par domaine, calculés en local sur les exigences déjà chargées par l'écran.
  Mêmes primitives shadcn (`Input`, `Select`) et même style que le filtre déjà existant sur
  l'onglet « Analyse d'impact ». 2 nouvelles clés dans `messages/fr.json`/`en.json`.

  **Vérifié en conditions réelles, pas seulement en mock :** backend lancé en local, frontend
  pointé dessus (`NEXT_PUBLIC_BACKEND_URL=http://localhost:8000`), parcours rejoué dans un
  navigateur piloté : connexion avec un vrai JWT, liste des 8 régulations `SYNTHETIC_DEMO` réelles
  (adaptées, affichées avec le même design que le mock), détail d'une régulation avec son texte
  source reconstruit à partir des chunks, ses 6 exigences réelles avec recherche/filtre — **zéro
  erreur console**. `pnpm lint`, `pnpm typecheck`, `pnpm test` (60 tests / 10 fichiers, +16 par
  rapport à la session précédente), `pnpm build` passent tous. `backend/` vérifié intact
  (`git status --short backend/` vide).

  **Reste à faire :** revue commune avec Thư sur les points encore bloquants (voir
  `docs/phases/phase-2-core-ui.md` § A) — en particulier faire converger le contournement
  `current-version-id.ts` vers un vrai champ `current_version_id` côté backend, et décider qui
  route les `Finding` (la table `requirement_procedure_map` de la base de référence a déjà la forme
  couple exigence × procédure choisie en v1.1 du contrat — la matière semble prête). Déploiement
  Vercel toujours pas fait. Écran Procédures internes toujours pas construit (le client API sait
  déjà les lister en mode réel).

- **2026-09-07 (Claude Code — mapping exigence × procédure, Vue d'ensemble et Analyse
  d'impact en réel)** : Thư a poussé le commit `db41421` (« Api get map of requirement
  and procedure ») pendant la session — 3 nouveaux endpoints `GET /api/mappings/*`
  routant enfin `RequirementProcedureMap`, jusque-là non exposé. C'est exactement la
  matière que la note de la session précédente signalait comme « prête côté données,
  pas encore routée ».

  **Lu avant de coder** (lecture seule, `backend/` non modifié) : `backend/API.md`,
  `backend/app/routers/mappings.py`, `backend/app/schemas/mapping.py`, confirmés contre
  la base de référence (`requirement_procedure_map`, 54 lignes, toutes avec au moins
  une procédure — aucun cas « exigence sans procédure » dans le corpus actuel, géré
  quand même par prudence côté frontend).

  **Fait — `frontend/src/lib/api/backend/`** :
  - `schemas.ts` : miroir Zod des 3 nouvelles formes de réponse
    (`backendMappingSchema`, réponses imbriquées `requirements-to-procedures`).
  - `finding-adapt.ts` (nouveau fichier, 13 tests) : traduit un couple mapping vers
    `Finding` du contrat. `assessment` (COVERED/PARTIALLY_COVERED/POTENTIAL_GAP/
    HUMAN_REVIEW) → les 5 valeurs du contrat, repli sur `EXPERT_REVIEW` (jamais
    `COVERED`) si une valeur est inconnue ; `human_status` → repli sur `PENDING` ;
    `risk_level` de l'exigence réutilisé tel quel comme `priority` (mêmes valeurs
    LOW/MEDIUM/HIGH — répond à la question ouverte n°2 de `docs/backend-integration.md`
    dans un sens qui n'engage que le frontend, à confirmer avec Thư).
  - **Limite assumée et documentée, pas contournée en silence** : le backend ne relie
    pas un couple exigence × procédure à un passage précis du document interne (pas de
    `chunk_id` sur le mapping). `regulatory_evidence` reste une citation exacte (le
    texte même de l'exigence, déjà chargé). `internal_evidence` ne peut être qu'un
    **extrait non ciblé** pris en tête du document de la procédure — jamais un texte
    inventé, seulement moins précis — avec un libellé de section qui le dit
    explicitement (« Début du document (passage non ciblé par le mapping) ») plutôt que
    de prétendre à une précision absente. Choix dicté par la règle produit non
    négociable de `docs/ui-guardrails.md` : jamais un constat affiché sans sa preuve.
    Une exigence sans aucune procédure mappée (aucun cas aujourd'hui) donne un constat
    `NO_RELEVANT_PROCEDURE` avec preuve réglementaire seule, comme le fait déjà le
    corpus mock.
  - `resources.ts` : `fetchFindings(regulationId)` — récupère les exigences, le titre
    de la régulation, appelle `requirements-to-procedures`, puis charge (une fois par
    document distinct, en parallèle) le texte de chaque procédure pour construire la
    preuve interne. Un échec isolé (procédure sans version exploitable) dégrade cette
    seule ligne — `console.error` + preuve interne vide — sans casser tout l'onglet.
  - `src/lib/api/findings.ts` : `fetchFindingsByRegulation` bascule vers le backend
    réel en mode `NEXT_PUBLIC_BACKEND_URL`.
  - `src/lib/api/dashboard.ts` : `fetchDashboardSummary` n'a pas d'équivalent backend
    (`/api/dashboard/summary` n'existe pas) — recalculé **côté client** avec
    `buildDashboardSummary`, la même fonction pure déjà utilisée par MSW
    (`src/lib/mocks/summary.ts`), à partir des exigences et constats réels. Un seul
    calcul d'agrégation dans le projet, pas une deuxième implémentation à maintenir.

  **Vérifié en conditions réelles** (backend local + frontend pointé dessus, navigateur
  piloté, contexte neuf pour éviter un token périmé) : régulation `EXT-EU-AML-001`
  ouverte — onglet « Vue d'ensemble » affiche désormais de vrais KPI (8 constats, 0 %
  traité), onglet « Analyse d'impact » liste les 8 vrais couples exigence × procédure
  (REQ-0001 apparaît deux fois pour ses deux procédures, comme en base), avec les
  vraies actions recommandées et le vrai `explanation` du backend (en anglais — pas
  encore localisable, point déjà ouvert). Une ligne dépliée montre la preuve
  réglementaire (citation exacte) et la preuve interne (extrait non ciblé, honnêtement
  étiqueté) ; cliquer dessus ouvre la fenêtre de lecture de la procédure et surligne
  correctement le passage — puisque l'extrait est un vrai préfixe du document, il est
  retrouvé sans anomalie. **Zéro erreur console.** `pnpm lint`, `pnpm typecheck`,
  `pnpm test` (73 tests / 11 fichiers, +13 par rapport à la session précédente),
  `pnpm build` passent tous.

  **Reste ouvert avec Thư** : faire converger l'approximation `internal_evidence` vers
  un vrai lien mapping → passage (idéalement un `chunk_id` sur
  `RequirementProcedureMap`) ; confirmer que `risk_level` fait bien office de
  `priority` ; la validation humaine (Accepter/Rejeter/Escalader) reste sur MSW, aucune
  route de validation n'existe encore sous `/api/mappings`.

- **2026-09-07 (Claude Code — Vue d'ensemble réelle, portefeuille réel, rendu Markdown,
  fenêtre de preuve agrandie)** : quatre demandes de Giang après la session précédente.

  1. **Onglet « Vue d'ensemble » resté vide malgré des constats réels.** Pas un manque
     d'API : `RegulationDetailView` gatait l'onglet sur `regulation.status === "ANALYZED"`,
     un champ que le backend réel ne renvoie jamais (voir session du 2026-09-07 matin,
     `adaptDocumentStatus()` renvoie toujours `NOT_ANALYZED`, à dessein). Remplacé par
     un signal réel : présence d'exigences chargées (`hasAnalysisData`), qui pilote
     aussi bien l'onglet par défaut à l'ouverture que le badge de statut d'analyse dans
     l'en-tête (`findings.length === 0`, même condition que la barre de progression
     juste en dessous — les deux ne s'affichent jamais en même temps).
  2. **Tableau de bord (portefeuille, toutes régulations) toujours mock.**
     `/api/dashboard/overview` et `/api/dashboard/map` n'existent pas côté backend :
     recalculés côté client avec `buildPortfolioSummary`/`buildRegulationMap`, les
     mêmes fonctions pures que MSW utilise déjà. Nouveau `loadPortfolioData()` dans
     `dashboard.ts` : charge exigences + constats de **8 régulations en parallèle**,
     avec `fetchFindings(id, { includeEvidence: false })` — un nouveau paramètre sur
     `fetchFindings` qui saute le chargement du texte des procédures, inutile pour de
     simples compteurs agrégés. Sans cette option, charger le texte intégral de chaque
     procédure impactée pour les 8 régulations aurait multiplié les requêtes pour rien.
     `fetchFindings` accepte aussi des `requirements` déjà chargés, pour éviter un
     second appel redondant à `fetchRequirements` par régulation.
  3. **Rendu Markdown minimal** pour le texte source et les preuves internes : le
     corpus backend est écrit en Markdown (`# Titre`, `**gras**`, `> citation`) et
     s'affichait avec les caractères bruts. Nouveau `src/lib/simple-markdown.ts`
     (fonctions pures, 10 tests : titres, gras, italique, code, listes, citations) et
     `src/components/features/markdown-line.tsx` (rendu, une ligne = un bloc — pour ne
     pas casser le surlignage par index de ligne de `procedure-evidence-dialog.tsx`).
     Volontairement minimal : pas de dépendance markdown externe, le besoin d'affichage
     ne le justifie pas. Branché dans l'onglet « Texte source extrait », la carte de
     preuve (`EvidenceCard`) et la fenêtre de lecture de procédure.
  4. **Fenêtre de preuve agrandie** à ~60 % de l'écran en largeur et hauteur (demande
     explicite ; elle était figée à `max-w-3xl` / `h-[26rem]`). **Bug réel trouvé et
     corrigé en vérifiant visuellement** (pas seulement en lisant le code) : passer le
     `ScrollArea` d'une hauteur fixe (`h-[26rem]`) à `flex-1` dans un conteneur flexible
     a fait déborder son contenu sous sa propre bordure au lieu d'être coupé et
     défilable — le viewport interne de Radix ScrollArea ne se limitait pas strictement
     à la hauteur donnée par flexbox dans ce contexte imbriqué. Corrigé en ajoutant
     `overflow-hidden` explicitement sur le `ScrollArea` lui-même (en plus de
     `DialogContent`, qui en avait aussi besoin pour ne pas déborder de la carte au-delà
     de `max-h-[90vh]`).

  **Vérifié en conditions réelles** (backend local + frontend pointé dessus, navigateur
  piloté) : Vue d'ensemble d'une régulation réelle affiche KPI + graphiques (barres
  visibles avec les vrais comptages, vérifié en zoomant après un doute initial sur une
  capture compressée) ; tableau de bord d'accueil affiche 8 régulations réelles, 44
  exigences, 16 écarts potentiels, 12 revues expert, 54 validations en attente, et la
  carte des impacts complète (8 arbres, tous les couples exigence × procédure réels) ;
  texte source et preuve interne rendus en Markdown lisible ; fenêtre de preuve agrandie
  sans débordement, passage cité toujours surligné correctement. **Zéro erreur console.**
  `pnpm lint`, `pnpm typecheck`, `pnpm test` (83 tests / 12 fichiers, +10 par rapport à
  la session précédente), `pnpm build` passent tous.

  **Reste ouvert** : le graphique en barres d'un domaine unique (régulation n'ayant
  qu'un seul domaine) affiche une barre disproportionnellement épaisse — comportement
  préexistant de `DomainChart` avec une seule catégorie, non lié aux correctifs du jour,
  non traité (hors périmètre de la demande).

- **2026-09-07 (Claude Code — 9 demandes sur le tableau de bord et le détail d'une
  régulation : filtrage sur le travail restant, navigation, historique)** :

  1. **Tableau de bord — seules les régulations non entièrement traitées** dans
     « Détail par régulation », section déplacée **sous** les graphiques, paginée
     (5/page). Nouvelle fonction pure `isRegulationFullyHandled` (`lib/mocks/summary.ts`,
     testée) : vraie quand il existe au moins un constat et qu'aucun n'est plus
     `PENDING`. Une régulation sans aucun constat (pas encore analysée) reste affichée —
     rien à masquer, juste rien à traiter pour l'instant.
  2. **Cartes KPI et graphiques ne comptent plus que le travail restant.**
     `buildPortfolioSummary` recalculé : `potential_gaps`, `expert_reviews_required`,
     `by_assessment` ne portent que sur les constats encore `PENDING` ; `by_domain`
     exclut une exigence dès que tous ses constats sont tranchés (mais la garde si elle
     n'a encore aucun constat). `requirements_identified` et `regulations_total`
     restent des compteurs de périmètre, volontairement non affectés — la question
     réelle du prompt utilisait indifféremment « req » pour exigence et constat ;
     seuls les compteurs qui ont un sens de « décision humaine » ont été filtrés,
     documenté dans le commentaire du code pour trancher si mauvaise lecture.
  3. **Ligne de tableau entièrement cliquable** (dashboard, plus seulement la flèche) :
     `role="link"`, clic et clavier (Entrée/Espace), navigation via `useRouter().push`.
  4. Couvert par le point 2 (mêmes graphiques, même recalcul).
  5. **Carte des impacts filtrée et paginée** en mode portefeuille (5 régulations/page,
     nouvelle fonction pure `isMapNodeFullyHandled` dans `mindmap-layout.ts`, testée) —
     mais **pas** en mode « une seule régulation » (voir point 6) : sa propre carte doit
     rester visible même entièrement traitée.
  6. **`RegulationMindmap` réutilisé** (pas dupliqué) dans l'onglet « Vue d'ensemble »
     d'une régulation via une prop `regulationId` optionnelle : filtre sur cette seule
     régulation, sans pagination. Règle explicitée dans `frontend/CLAUDE.md` §
     anti-duplication (point 3 ajouté) pour que ce réflexe soit écrit, pas seulement
     pratiqué.
  7. **Carte d'exigence entièrement cliquable** (onglet « Exigences ») via le même motif
     `::after` que les cartes de régulation (`regulations-view.tsx`) — vérifié en
     cliquant sur le corps de la carte (pas un lien) : navigation confirmée.
  8. **Ligne de l'onglet « Analyse d'impact » : trois cellules sans contrôle interactif**
     (Exigence, Procédure impactée, Action recommandée) ouvrent/ferment le détail au
     clic, sans perdre l'activation clavier du bouton chevron (`stopPropagation` pour
     éviter un double bascule). **Force de la preuve colorée** rouge/jaune/vert (seuils
     40 %/75 %), en réutilisant les variables `--gap`/`--partial`/`--covered` déjà
     validées plutôt qu'une palette ad hoc — exception documentée dans
     `docs/ui-guidelines.md` (jusqu'ici cette barre était en niveaux de gris comme tout
     le "reste").
  9. **Nouvel onglet « Historique »** : qui a pris quelle décision, sur quel constat,
     quand. Contrat v1.3 : `actor_id` devient requis sur `POST /api/findings/:id/validate`
     (lu depuis la session courante), nouvel endpoint
     `GET /api/regulations/:id/history` → `AuditHistoryEntry[]`. Non couvert par le
     backend (comme la validation dont il découle) — reste sur MSW dans les deux modes.
     Store mock étendu (`appendHistoryEntry`/`listHistory`, persistant en
     `sessionStorage` comme le reste).

  **Bug trouvé et corrigé en testant, pas en lisant le code** : le nouvel onglet
  « Historique » ne s'ouvrait pas via `?tab=history` — `useRegulationTab` avait une
  liste blanche d'onglets valides qui ne connaissait pas encore `"history"`, donc l'URL
  était silencieusement ignorée et retombait sur « Vue d'ensemble ». Une seule ligne
  oubliée ; jamais vue avant de cliquer réellement sur l'onglet.

  **Vérifié en conditions réelles** : mode backend réel pour les points 1/2/4/5/6
  (pagination confirmée — « Page 1 sur 2 » sur 8 régulations et sur la carte des
  impacts — clic sur une ligne de tableau navigue, mindmap propre à une régulation
  affichée dans son onglet Vue d'ensemble) ; mode mock pour les points 7/8/9 (validation
  humaine nécessaire, non branchée côté backend) — clic sur le corps d'une carte
  d'exigence navigue, clic sur une cellule non interactive déplie le détail, force de
  la preuve affichée en vert à 94 %, et une décision « Accepter » apparaît immédiatement
  dans l'onglet Historique avec le bon auteur, la bonne exigence et la bonne procédure.
  **Zéro erreur console** dans les deux modes. `pnpm lint`, `pnpm typecheck`, `pnpm test`
  (92 tests / 12 fichiers, +9 par rapport à la session précédente), `pnpm build`
  passent tous. `backend/` vérifié intact.

  **Reste ouvert** : la question de fond derrière le point 2 (est-ce que
  « Requirements identified » doit aussi baisser à mesure que la revue avance, ou
  rester un compteur de périmètre) mérite d'être confirmée avec Giang — l'implémentation
  actuelle a tranché pour « compteur de périmètre inchangé », documenté en commentaire
  dans `lib/mocks/summary.ts` pour être facile à inverser si la lecture est différente.

- **2026-09-09 (Claude Code — 4 commits de Thư, 2 bugs réels trouvés et corrigés côté
  frontend/outillage, Vercel déployé par Giang)** :

  **Vercel déployé par Giang** — le point resté ouvert depuis la Phase 1 est clos.

  **4 nouveaux commits backend depuis la dernière lecture (`db41421`)** :

  1. `624db76` — **`GET /api/users`** (+ `/{user_id}`) : liste paginée, filtres `role`/`is_active`.
     Répond à une question ouverte depuis la v1 du contrat. **Pas encore branché côté frontend**
     (`fetchUsers` reste sur MSW) — forme à vérifier contre `userSchema` avant de basculer.
  2. `2e747d9` — **`PUT /api/mappings/:id/human-status` et `/assignee`** : la validation humaine
     peut enfin être persistée côté backend. **Pas encore branchée côté frontend.** Écarts à
     absorber avant de le faire : énumération différente
     (`PENDING_REVIEW`/`ACCEPT`/`REJECT`/`ESCALATE` contre
     `PENDING`/`ACCEPTED`/`REJECTED`/`ESCALATED` du contrat), deux appels séparés au lieu d'un, et
     surtout **aucun champ `actor_id`/`custom_action`/`reviewer_comment`** — l'onglet Historique
     resterait vide pour toute décision prise via cette route.
  3. `c3c0e51` — `POST /api/documents/{id}/update` : nouvelle version d'un document existant
     (incrémente `current_version`, marque l'ancienne version `SUPERSEDED`). Confirme au passage la
     convention `VER-{document_id}-{version_no}` déjà déduite dans
     `current-version-id.ts`. Pas branché, aucun écran ne le déclenche.
  4. `d34d746` — `DocumentRead.current_version` élargi à `str | float` (un bug qu'elle a rencontré
     : certains documents ont cette valeur en nombre, pas en chaîne).

  **Bug réel n°1, trouvé en lisant le commit 4 et vérifié en le cherchant chez nous** :
  `backendDocumentSchema.current_version` (`frontend/src/lib/api/backend/schemas.ts`) n'acceptait
  que `string` — exactement le bug que Thư venait de corriger côté backend, jamais reporté côté
  frontend. Un document avec cette valeur en nombre aurait fait échouer `fetchRegulations()` en
  entier (`ApiContractError` sur tout le tableau, pas seulement la ligne fautive). Corrigé :
  `z.union([z.string(), z.number()])`, propagé à `deriveCurrentVersionId` et `adaptDocument`
  (`String(...)` avant usage). Aucun document de la base de référence n'est actuellement concerné
  (vérifié), mais le prochain corpus importé par Thư pourrait l'être. Test ajouté.

  **Bug réel n°2, trouvé en testant les nouveaux endpoints avant de les documenter** : le commit 2
  ajoute une colonne `assignee` à `RequirementProcedureMap` **sans migration** (`alembic/versions/`
  gitignoré côté backend — Thư ne peut pas en committer). Conséquence : SQLAlchemy sélectionne
  cette colonne dans **toute** requête sur la table, y compris `GET /api/mappings/*` — donc
  **l'ensemble de l'intégration des constats, construite et vérifiée le 2026-09-07, était cassée**
  sur notre base locale (`no such column: requirement_procedure_map.assignee`, HTTP 500 partout).
  Corrigé dans l'outillage local (`scripts/local-dev/seed_dev_db.py::sync_missing_columns`,
  nouveau) : compare chaque table déclarée dans les modèles à la base réelle et ajoute les colonnes
  manquantes (`ALTER TABLE ... ADD COLUMN`, toujours nullable). Généralise le contournement déjà en
  place pour la table `users` à *tout* futur ajout de colonne côté Thư — le prochain écart de ce
  genre se corrigera tout seul au lieu de re-casser silencieusement l'intégration. Vérifié après
  correction : `/api/mappings/requirements-to-procedures`, `/human-status` et `/assignee`
  répondent 200 ; état de test remis à zéro (`PENDING_REVIEW`, `assignee: null`) après vérification.

  **Vérifié** : `pnpm lint`, `pnpm typecheck`, `pnpm test` (93 tests / 12 fichiers, +1) passent.
  `backend/` non modifié (`git status --short backend/` vide).

  **Reste à faire (prochaine session)** : brancher `GET /api/users`, et brancher la validation
  humaine (`PUT /api/mappings/:id/human-status`+`/assignee`) avec sa couche d'adaptation
  d'énumération — l'historique restera sur MSW tant que le backend n'a pas d'`actor_id`. Voir
  `docs/backend-integration.md` points 6-9 pour le détail.

- **2026-09-09 (Claude Code — Phase 5, points 1/3/5(doc))** : implémentation de la portée Phase 5
  restante (polish bilingue, états vides/erreurs, `docs/known-limitations.md`).

  **Lu avant de coder** (lecture seule) : `backend/API.md`, `backend/app/routers/`, `git log --
  backend/` — confirmé qu'aucun commit backend n'est arrivé depuis la lecture du 2026-09-09 matin
  (toujours `d34d746` en tête). Rien de nouveau à absorber côté intégration pour cette session.

  1. **Polish bilingue (point 1).** Relecture systématique : parité `fr.json`/`en.json` déjà
     garantie par le test existant (184 clés de chaque côté, aucune vide) ; grep ciblé sur les
     tournures interdites de `docs/ui-guardrails.md` (« non-compliant », « l'IA a validé »,
     « viole »…) dans les messages ET dans le JSX — rien trouvé ; grep sur les attributs
     (`placeholder`/`title`/`alt`/`aria-label`) et le texte JSX littéral pour un texte codé en dur
     qui aurait échappé à `next-intl` — rien trouvé non plus. La discipline bilingue des sessions
     précédentes tenait déjà ; rien à corriger.
  2. **États vides et erreurs (point 3).** Les écrans métier avaient déjà `LoadingState`/
     `ErrorState`/`EmptyState` (`components/features/query-state.tsx`) sur toutes les vues de
     données. **Trou réel trouvé en testant dans un navigateur, pas en lisant le code** : aucun
     fichier de convention Next.js `error.tsx`/`not-found.tsx`/`global-error.tsx` n'existait nulle
     part dans `src/app/`. Naviguer vers une route inexistante (`/fr/does-not-exist`) tombait sur
     le `_not-found` généré automatiquement par Next, qui ne rend que `app/layout.tsx` (sans
     `<html>/<body>`, portés par `[locale]/layout.tsx`) → `Runtime Error: Missing <html> and <body>
     tags in the root layout` affiché en plein écran. Un vrai écran cassé, exactement ce que le
     point 3 de la phase interdit.
     - `src/app/[locale]/error.tsx` : boundary React (obligatoire côté Next), bilingue via
       next-intl (disponible ici car rendu à l'intérieur de `[locale]/layout.tsx`), bouton
       Réessayer + lien retour tableau de bord.
     - `src/app/[locale]/not-found.tsx` : même traitement pour un `notFound()` explicite ou une
       route manquante *à l'intérieur* de l'arbre `[locale]`.
     - `src/app/not-found.tsx` et `src/app/global-error.tsx` : filets de secours racine, pour le
       cas où même `[locale]/layout.tsx` n'a pas pu se monter — hors de portée de
       `NextIntlClientProvider`, donc texte bilingue écrit en dur, choix documenté en commentaire
       comme exception assumée (cas limite qui ne devrait jamais s'afficher en usage sain).
     - Nouvelles clés `errors.pageTitle`/`pageBody`/`backToDashboard`/`notFoundPageTitle`/
       `notFoundPageBody` ajoutées dans les deux dictionnaires.
  3. **`docs/known-limitations.md` créé** (point 5 du DoD) : neuf limitations réécrites pour un
     public client (validation humaine et historique non persistés côté backend réel, preuve
     interne non ciblée, tableau de bord recalculé côté client, upload simulé, textes backend non
     traduits, `priority` déduit de `risk_level`, authentification de démo, Copilot en placeholder)
     à partir de ce qui était déjà noté au fil de l'eau dans `docs/backend-integration.md` et
     `PROGRESS.md`, sans rien inventer de nouveau.

  **Vérifié dans un navigateur piloté** (pas seulement lu) : `/fr/does-not-exist` affiche
  maintenant l'écran de secours bilingue au lieu de l'erreur runtime, zéro erreur console ;
  `/fr/regulations/DOES-NOT-EXIST` (régulation inexistante, à l'intérieur de l'app, connecté en
  tant que Marie Lefèvre) affiche l'`ErrorState` « Ressource introuvable » existant avec bouton
  Réessayer ; écran Copilot revérifié en anglais, toujours honnêtement étiqueté « écran prévu pour
  une phase ultérieure ». `pnpm lint`, `pnpm tsc --noEmit`, `pnpm test` (93/93, inchangé — aucun
  test n'était attendu sur ces fichiers de convention Next.js, purement structurels), `pnpm build`
  passent tous. `backend/` vérifié intact.

  **Reste à faire pour clore la Phase 5** : point 5 du DoD — rejouer le script de démo de 7 minutes
  sur l'environnement Vercel déployé (pas seulement en local), ce qui demande l'URL de déploiement
  et un passage en direct, non fait depuis cette session. Le point 4 (Copilot UI, P2 optionnel)
  reste volontairement hors périmètre : le P0 ci-dessus est solide mais le point 5 n'est pas encore
  vérifié en conditions réelles, et la phase précise de ne construire le Copilot que si tout le P0
  est solide **et** vérifié.

- **2026-09-09 (soir, Claude Code — GET /api/users et validation humaine réelle branchés)** :
  Giang a signalé que les deux endpoints de Thư lus le matin même n'étaient en réalité pas encore
  branchés côté frontend (la session précédente s'était concentrée sur le polish bilingue et les
  états d'erreur). Fait cette session, dans `frontend/src/lib/api/backend/` sauf indication
  contraire :

  1. **`GET /api/users`** : `backendUserListSchema` (nouveau, `schemas.ts`), `fetchUsers()`
     (`resources.ts`, réutilise `adaptUser` déjà écrit le 2026-09-07), branché dans
     `src/lib/api/auth.ts::fetchUsers` (`isBackendLive ? backend.fetchUsers() : MSW`). Les
     sélecteurs d'assignation (`AssigneeSelect`, écran de connexion) n'ont pas changé : ils
     consomment `useUsers()` sans savoir laquelle des deux sources a répondu.
  2. **Validation humaine réelle** (`PUT /api/mappings/:id/human-status` et `/assignee`,
     commit `2e747d9`) : nouvelle fonction `validateMapping()` dans `resources.ts`, branchée dans
     `src/lib/api/findings.ts::validateFinding`. Enchaîne les deux appels PUT (le backend n'a pas de
     route combinée comme le contrat) ; le second n'a lieu que si `assignee_id` est fourni (évite un
     appel inutile sur un simple Accepter/Rejeter).
     - **Bug réel trouvé en écrivant l'adaptateur d'énumération, pas en le lisant après coup** :
       `finding-adapt.ts::adaptHumanStatus` (écrit le 2026-09-07) ne reconnaissait que le participe
       passé (`ACCEPTED`/`REJECTED`/`ESCALATED`), en s'appuyant sur le filtre documenté de
       `GET /api/mappings/all`. Mais l'exemple de réponse de `PUT .../human-status` dans
       `backend/API.md` montre `"human_status": "ACCEPT"` (verbe court) — c'est cette valeur qui est
       réellement stockée. Sans correction, une exigence tout juste acceptée via le backend réel
       serait retombée en « En attente » au chargement suivant. `adaptHumanStatus` accepte
       maintenant les deux formes ; nouvelle fonction symétrique `adaptHumanStatusToBackend` pour le
       sens aller (contrat → backend), les deux couvertes par 5 tests.
     - Une exigence sans procédure associée (préfixe `NO-MAPPING-`, aucun cas dans le corpus actuel)
       n'a pas de ligne `RequirementProcedureMap` : `validateMapping` lève une `BackendGapError`
       explicite plutôt que d'appeler une route inexistante.
     - **Accepté explicitement, documenté dans `docs/known-limitations.md`** : `custom_action` et
       `reviewer_comment` ne sont pas transmis au backend (pas de colonnes côté serveur) ; l'onglet
       Historique reste sur MSW dans les deux modes, le backend ne journalisant toujours pas
       `actor_id`.

  **Vérifié en conditions réelles** (backend de Thư lancé en local via
  `scripts/local-dev/run-backend.sh`, frontend pointé dessus, navigateur piloté, connecté en tant
  que Marie Lefèvre) : Accepter sur `MAP-0001` (REQ-0001 × PRC-AML-007) — l'interface affiche
  aussitôt « Accepté » et la barre de progression passe à 13 % (1/8) ; confirmé indépendamment par
  `curl GET /api/mappings/all` sur le backend, qui renvoie bien `"human_status": "ACCEPT"`. Escalader
  `MAP-0003` (REQ-0002 × PRC-AML-008) avec Thomas Rousseau assigné — l'interface affiche « Escaladé »
  avec le bon nom, confirmé par `curl` : `"human_status": "ESCALATE", "assignee": "USR-002"`. Liste
  des 4 utilisateurs réels du backend correctement proposée dans le sélecteur d'assignation. **Zéro
  erreur console** liée à ce changement. Base de développement locale remise à
  `PENDING_REVIEW`/`assignee: null` sur les deux mappings après vérification (`sqlite3` direct,
  backend arrêté), pour ne pas laisser de résidu de test à la prochaine session. `pnpm lint`,
  `pnpm tsc --noEmit`, `pnpm test` (96/96, +3 tests sur l'adaptateur d'énumération) passent tous.
  `backend/` vérifié intact (`git status --short backend/` vide).

  **Reste ouvert** : point 5 de la Phase 5 (rejouer le script de démo sur Vercel) toujours pas fait ;
  point mineur de la Phase 3 (filtres non persistés dans l'URL sur l'onglet Analyse d'impact)
  toujours ouvert, signalé de nouveau par Giang — à traiter à la prochaine session si le temps le
  permet, non bloquant.

- **2026-09-09 (soir, suite — Claude Code — écran de création de compte, pull backend vérifié)** :
  trois demandes de Giang après relecture des changements ci-dessus.

  1. **Pull backend de Thư (`b811678`) vérifié avant de coder** : un seul fichier changé
     (`backend/app/schemas/document.py`), un `field_validator` qui force `current_version` à
     toujours être une chaîne (le bug inverse de celui contourné le 2026-09-09 matin, maintenant
     réglé à la source). **Aucun changement lié à `actor_id` ou à l'historique** — confirmé en
     relisant `backend/app/models/mapping.py`, `backend/app/schemas/mapping.py` et
     `backend/app/routers/users.py` : toujours pas de colonne `actor_id`, toujours pas de route
     d'audit. La réponse de la session précédente (Historique reste MSW) tient donc toujours.
  2. **Écran de création de compte (v1.4 du contrat)** : `POST /api/auth/signup` — déjà exposé par
     le backend de Thư (`backend/API.md` § 6), mais absent du contrat frontend et jamais branché.
     Ajouté :
     - `docs/api-contract.md` v1.4 (`POST /api/auth/signup`), `types/api.ts::signupBodySchema`.
     - `frontend/src/lib/api/backend/resources.ts::signUp` (backend réel) et
       `frontend/src/lib/api/auth.ts::signUp` (bascule mock/réel, même motif que `login`).
     - Mock : `src/lib/mocks/store.ts` gagne un état utilisateurs mutable
       (`listUsers`/`findUserByEmail`/`addUser`/`getPassword`/`setPassword`, persistant en
       `sessionStorage` comme le reste) — avant, `data/users.ts` exportait une liste figée non
       modifiable ; un compte créé en mock rejoint maintenant la liste des utilisateurs assignables
       pour le reste de la session, avec son propre mot de passe (les 4 comptes de démo continuent
       de partager `DEMO_PASSWORD`).
     - `src/app/[locale]/signup/` + `signup-form.tsx` (même structure que l'écran de connexion,
       hors coquille applicative). `login-form.tsx` : **retrait des identifiants pré-remplis et de
       l'indice de démo**, ajout d'un lien vers la création de compte (demande explicite de Giang,
       « bỏ mấy người mặc định đi »).
     - **Rôle non assignable, décision explicite de Giang après clarification** : le backend fixe
       `role` à `COMPLIANCE_OFFICER` pour tout nouveau compte (`backend/app/models/user.py`) et
       n'expose aucune route pour le changer ensuite (`backend/app/routers/users.py` n'a que des
       `GET`). Un écran d'assignation de poste a donc été **volontairement pas construit** cette
       session — Giang a choisi de ne pas le faire en mock uniquement (ce qui aurait donné une
       fonctionnalité qui semble marcher mais ne persiste nulle part en mode réel) et d'attendre que
       Thư expose une route `PATCH /api/users/:id` (ou équivalent). Suivi dans
       `docs/backend-integration.md` point 10.

  **Vérifié en conditions réelles** (backend local + frontend, navigateur piloté, deux contextes
  isolés) : création de compte en mode backend réel → `GET /api/users` sur le vrai backend confirme
  la ligne créée (`role: "COMPLIANCE_OFFICER"`) ; tentative avec un e-mail déjà utilisé
  (`marie.lefevre@iabank.fr`) → message « Cette adresse e-mail est déjà utilisée » (409 réel du
  backend) ; création de compte en mode mock (`NEXT_PUBLIC_BACKEND_URL` vidé temporairement) →
  connexion automatique, dashboard mock affiché. **Zéro erreur console** dans les deux modes.
  `pnpm lint`, `pnpm tsc --noEmit`, `pnpm test` (100/100, +4 tests) et `pnpm build` (nouvelles routes
  `/fr/signup`, `/en/signup`) passent tous. Compte de test créé sur le backend local et
  `.env.local` remis à son état d'origine (`NEXT_PUBLIC_BACKEND_URL=http://localhost:8000`) après
  vérification, backend arrêté proprement.

- **2026-09-09 (soir, suite — Claude Code — écran d'assignation de rôle, débloqué par un
  nouveau commit de Thư arrivé pendant la session)** : Giang a signalé que le
  signup échouait à nouveau — même cause que le matin (backend local arrêté en fin de
  session précédente, `.env.local` toujours pointé dessus). Backend relancé. Giang a
  aussi demandé de revérifier si Thư avait poussé une route de changement de rôle.

  **Pull vérifié avant de coder** : Thư a poussé `fabd0cf` (« Create API to update role
  of user ») quelques minutes après la session précédente — exactement le blocage noté
  dans `docs/backend-integration.md` point 10/11. `PUT /api/users/:id/role`, body
  `{role: string}` → `User`. `role` reste une chaîne libre (pas d'énumération), et la
  route n'a **aucun contrôle d'autorisation propre** (n'importe quel compte authentifié
  peut changer le rôle de n'importe quel autre) — limite assumée, affichée directement
  dans l'écran plutôt que cachée.

  **Fait :**
  - `docs/api-contract.md` v1.5, `types/api.ts::updateUserRoleBodySchema`.
  - `backend/resources.ts::updateUserRole` (backend réel) et
    `frontend/src/lib/api/users.ts` (nouveau fichier — `fetchUsers` en est extrait
    d'`auth.ts`, `updateUserRole` ajouté ; un fichier par ressource, comme demandé par
    `frontend/CLAUDE.md`). Mock : `store.ts::updateUserRole`, route
    `PUT /api/users/:id/role` dans `handlers.ts`.
  - Écran `/users` (« Utilisateurs ») : nouvelle entrée de sidebar « Administration »,
    table éditable (nom, e-mail, rôle en texte libre + bouton Enregistrer par ligne,
    `user-role-row.tsx`), bandeau d'avertissement sur l'absence de contrôle d'accès.
  - `client.ts` (contrat) élargi à la méthode `PUT`, comme le client backend l'était déjà.

  **Vérifié en conditions réelles** (backend local relancé, frontend, navigateur piloté,
  connecté en Marie Lefèvre) : rôle de Karim Benali changé « Juriste Réglementaire » →
  « Analyste Senior », confirmé par `GET /api/users` sur le vrai backend, remis à sa
  valeur d'origine après vérification. **Zéro erreur console** (un avertissement
  d'accessibilité mineur — champ sans `id`/`name` — trouvé et corrigé au passage).
  `pnpm lint`, `pnpm tsc --noEmit`, `pnpm test` (102/102, +2 tests) et `pnpm build`
  (nouvelles routes `/fr/users`, `/en/users`) passent tous. `backend/` vérifié intact.
  **Backend local laissé démarré à la fin de cette session** (contrairement aux fois
  précédentes) pour que Giang puisse continuer à tester sans retomber sur le même
  blocage — à arrêter manuellement si besoin (`pkill -f uvicorn`).

- **2026-09-09 (nuit, Claude Code — deux bugs réels trouvés en testant, pas en lisant le
  code)** : Giang a signalé, après usage normal de l'écran : assignation d'une
  régulation impossible (« ça dit que ça ne peut pas sauvegarder »), même chose à
  l'escalade, et l'historique qui ne se remplit toujours pas (déjà su et accepté plus
  tôt dans la session — pas un bug, juste re-signalé en le vivant en conditions
  réelles).

  **Reproduit dans un navigateur piloté avant de corriger quoi que ce soit** (backend
  local relancé, resté démarré depuis la session précédente) :

  1. **Bug réel n°1 — assignation d'une régulation, 404 systématique en mode backend
     réel.** Cliquer sur « Personne en charge » d'une carte régulation
     (`EXT-EU-AML-001`, un vrai document du backend) et choisir un nom renvoyait bien un
     404 dans la console, le sélecteur revenait à « Non assigné ». Cause : le code
     appelait toujours `PATCH /api/regulations/:id`, routé vers le handler MSW —
     lequel cherche la régulation dans le corpus mocké d'origine (2 régulations),
     jamais dans le corpus réel de Thư (8 régulations). Corrigé par un nouveau fichier
     `frontend/src/lib/api/regulation-assignee-overrides.ts` : un overlay purement
     local au navigateur (`sessionStorage`), indépendant du backend (qui n'a pas ce
     champ) et du corpus MSW — `fetchRegulations`/`fetchRegulation` l'appliquent en
     mode backend réel, `updateRegulationAssignee` l'écrit au lieu d'appeler MSW.
  2. **Bug réel n°2 — l'assigné d'une escalade ne « tenait » pas après rechargement.**
     La décision (Escaladé) restait bien affichée, mais « Personne en charge » revenait
     systématiquement à « Non assigné » après un `reload`, alors que
     `GET /api/mappings/all` sur le vrai backend confirmait `assignee: "USR-002"` —
     donc bien persisté, seulement jamais relu. Cause : `assembleMappedFinding`
     (`finding-adapt.ts`) ne mappait pas le champ `assignee` de la réponse backend vers
     `Finding.assignee_id` — une ligne oubliée en branchant `validateMapping` plus tôt
     dans la soirée. Corrigée en une ligne, deux tests ajoutés.
  3. **Historique — pas un bug, confirmation du comportement déjà documenté** : le
     backend ne journalise toujours pas qui a pris une décision (`actor_id`), donc
     l'onglet Historique reste sur MSW dans les deux modes (`docs/known-limitations.md`
     point 2) — déjà expliqué et accepté par Giang plus tôt dans la session, resignalé
     ici en le constatant à l'usage plutôt qu'en s'en souvenant.

  **Vérifié en conditions réelles après correction** (backend local, navigateur
  piloté, connecté en Marie Lefèvre) : assigner Marie Lefèvre à `EXT-EU-AML-001` →
  succès immédiat, aucune erreur console, persiste après `reload` de la page ;
  escalade avec Claire Dubois assignée sur REQ-0001×PRC-AML-008 → « Escaladé » +
  « Claire Dubois » toujours affichés après `reload`. En bonus, la carte
  « Confié par escalade à » (déjà existante) affiche maintenant correctement les noms,
  ce qui était cassé par le même bug n°2. `pnpm lint`, `pnpm tsc --noEmit`, `pnpm test`
  (107/107, +5 tests) et `pnpm build` passent tous. `backend/` vérifié intact. Backend
  local laissé démarré à la fin de cette session, comme la précédente.

- **2026-09-09 (nuit, suite — Claude Code — traduction française des constats, refonte
  de l'onglet Analyse d'impact)** : Giang a signalé que Thư avait ajouté
  `explanation_lang_fr`/`recommended_action_lang_fr` dans `backend/API.md`, que la
  colonne « Explication » manquait dans le tableau Analyse d'impact, et a demandé un
  brainstorm avant toute modification sur la structure des onglets (largeur du
  tableau, relation entre « Exigences extraites » et « Analyse d'impact »).

  **Brainstorm mené avant de coder** (`AskUserQuestion`, deux décisions validées par
  Giang) :
  1. Détail d'un constat (preuves, explication, éléments manquants) : converti en
     fenêtre dédiée (`FindingDetailDialog`) plutôt que colonne supplémentaire ou
     panneau qui pousse les lignes suivantes — le tableau reste compact quel que soit
     le nombre de constats consultés.
  2. Les deux onglets restent séparés (lecture vs décision), mais liés plus
     étroitement : une exigence à un seul constat ouvre directement son détail depuis
     « Exigences extraites » ; à plusieurs constats, bascule toujours vers « Analyse
     d'impact » (un seul dialogue ne peut pas représenter plusieurs couples à la fois).

  **Fait :**
  - **Traduction française (v1.6)** : `Finding.explanation_fr`/`recommended_action_fr`
    (contrat), mappés depuis `mapping.explanation_lang_fr`/`recommended_action_lang_fr`
    (`finding-adapt.ts`). Nouveau `lib/localized-text.ts::pickLocalizedText` (pure,
    testée) choisit la variante selon la langue de l'interface — les deux variantes
    étant déjà chargées, changer FR/EN n'a pas besoin de recharger les données.
  - **`FindingDetailDialog`** (nouveau composant) : preuves côte à côte, explication,
    force de la preuve, éléments manquants, action recommandée complète — extrait de
    l'ancien panneau qui s'ouvrait dans `finding-action-row.tsx`. Les boutons de
    décision restent dans la ligne du tableau (rester rapide pour trancher plusieurs
    constats à la suite).
  - **`requirements-tab.tsx`** : exigence à un seul constat → bouton « Traiter » et
    carte cliquable ouvrent `FindingDetailDialog` directement ; à plusieurs constats →
    comportement inchangé (bascule vers Analyse d'impact, lignes mises en avant).

  **Deux bugs réels trouvés en vérifiant en conditions réelles, un dans mon propre
  code du soir, un côté backend :**
  1. **`ScrollArea` (Radix) ne défilait pas dans `FindingDetailDialog`** — le contenu
     débordait silencieusement sous la fenêtre sans scrollbar ni erreur. Diagnostiqué
     en comparant les hauteurs calculées (`scrollHeight`/`clientHeight`) du viewport
     interne de Radix par script : `height:100%` refusait de se résoudre dans ce
     contexte flexbox imbriqué, cause non identifiée avec certitude malgré plusieurs
     essais (wrapper intermédiaire compris, comme dans `ProcedureEvidenceDialog`).
     Contourné en remplaçant `ScrollArea` par un simple `div` à défilement natif
     (`overflow-y-auto`), qui n'a pas ce problème.
  2. **`GET /api/mappings/*` cassé (HTTP 500) sur la base locale** : Thư a ajouté les
     deux colonnes `explanation_lang_fr`/`recommended_action_lang_fr` au modèle sans
     migration (même défaut que le bug `assignee` du 2026-09-09 matin —
     `alembic/versions/` reste gitignoré côté backend). Corrigé en relançant
     l'outillage local déjà écrit pour ce problème
     (`scripts/local-dev/seed_dev_db.py::sync_missing_columns`) — aucun code frontend
     à changer.

  **Bug réel repéré mais non corrigé, hors périmètre de la demande** : un jeton JWT
  expiré (session ouverte depuis plusieurs heures) laisse l'écran croire l'utilisateur
  connecté tout en affichant une erreur générique sur chaque donnée, sans jamais
  proposer de se reconnecter — noté dans `docs/backend-integration.md` point 15 et
  `docs/known-limitations.md` point 12 comme piste pour une session future
  (`AuthGuard`/`SessionProvider` devraient réagir à `ApiError.code ===
  "UNAUTHENTICATED"` en forçant une déconnexion).

  **Vérifié en conditions réelles** (backend local, navigateur piloté, connecté en
  Marie Lefèvre, variantes françaises posées manuellement en base sur `MAP-0001` pour
  le test) : tableau Analyse d'impact affiche le texte français dans la colonne
  « Action recommandée » ; `FindingDetailDialog` affiche « Explication »/« Action
  recommandée » en français, défile correctement (scrollbar visible, contenu complet
  atteignable) ; depuis « Exigences extraites », REQ-0002 (un seul constat) ouvre le
  dialogue directement au clic sur « Traiter » ou sur la carte. **Zéro erreur console**
  liée à ces changements. Base de test remise à son état d'origine après vérification.
  `pnpm lint`, `pnpm tsc --noEmit`, `pnpm test` (112/112, +7 tests) et `pnpm build`
  passent tous. `backend/` vérifié intact. Backend local laissé démarré à la fin de
  cette session.

- **2026-09-09 (nuit, encore — Claude Code — même bug de scroll trouvé dans une
  fenêtre plus ancienne, badge Next.js Dev Tools retiré)** : Giang a signalé, capture
  DevTools à l'appui, ne pas réussir à lire un document interne au-delà de sa première
  section alors que la réponse réseau (visible dans l'onglet Network) contenait bien
  tous les chunks (`chunk_no` 1 à 4+) — et que la fenêtre de lecture ne défilait pas
  non plus. A aussi signalé un badge « N » (Next.js Dev Tools) gênant en bas à gauche.

  **Vérifié avant de conclure** : le backend ne pagine pas `GET /api/documents/content/
  {version_id}` (`total_chunks=len(chunks)`, tous les chunks toujours renvoyés) — la
  donnée complète était bien reçue, comme le montrait la capture. Le problème n'était
  donc pas côté backend ni côté assemblage du texte (`adaptExtractedText` recolle déjà
  tous les chunks) : c'était le même bug de `ScrollArea` (Radix) que celui corrigé plus
  tôt dans la soirée dans `FindingDetailDialog`, présent depuis le début dans
  `ProcedureEvidenceDialog` (la fenêtre de lecture d'une procédure complète) — resté
  invisible jusqu'ici faute d'avoir testé un document assez long pour déborder.

  **Fait :**
  - `ProcedureEvidenceDialog` : même correctif que `FindingDetailDialog` — `ScrollArea`
    remplacé par un `div` à défilement natif (`overflow-y-auto`). Un document plus long
    que la fenêtre est maintenant entièrement atteignable en défilant.
  - `next.config.ts` : `devIndicators: false` — retire le badge « N » (visible
    seulement en `pnpm dev`, jamais sur Vercel, mais gênant pendant une démo lancée en
    local).

  **Vérifié en conditions réelles** (backend local, navigateur piloté) : ouverture de
  PROC-AML-007 depuis un constat, mesure directe du conteneur de défilement
  (`scrollHeight` 762 vs `clientHeight` 551, `scrollTop` réglable jusqu'à 210,5) —
  confirme que le document déborde bien et que le défilement fonctionne
  mécaniquement, avec la scrollbar visible dans la fenêtre. Badge Next.js Dev Tools
  absent après redémarrage du serveur de dev. `pnpm lint`, `pnpm tsc --noEmit`,
  `pnpm test` (112/112, inchangé — correctif de layout, rien à tester côté logique) et
  `pnpm build` passent tous. `backend/` vérifié intact. Backend local laissé démarré à
  la fin de cette session.

- **2026-09-11 (Claude Code — faux négatif « backend cassé », en réalité un conflit de
  port avec un autre projet)** : Giang a signalé que `pnpm dev` faisait à nouveau
  échouer la connexion. Contrairement aux deux fois précédentes (backend local
  simplement arrêté), **le backend de Thư n'était même pas la cause** cette fois :

  - `curl localhost:8000/health` répondait `200` — mais `POST /api/auth/signin`
    renvoyait `404 Not Found`. `lsof -i :8000` a montré qu'un tout autre projet sur
    cette machine (`abiaka-weekly-report`, lancé via `concurrently -n next,python`)
    fait aussi tourner un service Python sur le port 8000, avec sa propre route
    `/health` — d'où le faux positif : le port répondait, mais pas au bon service.
  - Le vrai backend de Thư n'était pas démarré du tout (aucun processus
    `app.main:app` trouvé).

  **Fait** : backend relancé sur le port **8010** (`PORT=8010
  ./scripts/local-dev/run-backend.sh`) plutôt que d'arrêter le service de l'autre
  projet, qui n'est pas à nous ; `frontend/.env.local` mis à jour
  (`NEXT_PUBLIC_BACKEND_URL=http://localhost:8010`) ; le serveur `pnpm dev` déjà lancé
  a dû être redémarré (Next.js ne relit `.env.local` qu'au démarrage). Piège documenté
  dans `scripts/local-dev/README.md` pour la prochaine fois (vérifier
  `lsof`/`openapi.json` avant de conclure que le backend est cassé).

  **Vérifié en conditions réelles** : connexion réussie dans un navigateur piloté,
  tableau de bord affiché avec les vraies données (8 régulations, 44 exigences), zéro
  erreur console.

- **2026-09-11 (suite — Claude Code — vérification visuelle § 0, puis Phase 6 § 1 : rôles
  et profils d'accès)** : reprise de `docs/phases/phase-6-francis-feedback.md` dans
  l'ordre recommandé par Giang.

  **§ 0 (couleurs) — vérifié visuellement, rien à corriger.** Le tableau de bord réel
  (backend local, connecté en Marie Lefèvre) confirme que le slot 2 (« AI_GOVERNANCE »)
  s'affiche bien en prune/magenta (`#93126b`), plus en orange — le remplacement fait
  plus tôt dans la journée est correct en usage réel, pas seulement en CSS isolé. Point
  « reste à faire » du § 0 clos.

  **§ 1 (rôles/profils) — fait.**
  - `frontend/src/lib/access-profile.ts` (nouveau, 13 tests) : table `role string →
    AccessProfile` (`HEAD_OF_COMPLIANCE`/`COMPLIANCE_OFFICER`/`AUDITOR`/
    `COMPLIANCE_ADMIN`), défaut `COMPLIANCE_OFFICER` pour un rôle non reconnu,
    `landingRouteForUser`, `canValidateFindings`, `canUploadRegulations`, `canPrint`,
    `canSeeKnowledgeBase`, `canSeeUserAdmin` — aucune requête réseau, uniquement un
    `switch` sur le `role` déjà en session (garde-fou d'expérience, pas une sécurité).
  - **Note de conception** : `COMPLIANCE_ADMIN` devrait atterrir sur `/knowledge-base`
    (§ 3 de la phase), mais cet écran n'existe pas encore — pointé temporairement vers
    `/regulations` pour ne pas rediriger vers une route absente ; à corriger dès que
    l'écran Knowledge Base sera livré.
  - `app-sidebar.tsx` : la section « Administration » (« Utilisateurs ») est **masquée**,
    pas grisée, pour tout profil autre que `COMPLIANCE_ADMIN` — avant ce changement,
    n'importe quel compte connecté la voyait.
  - `login-form.tsx`/`signup-form.tsx` : redirection post-connexion vers
    `landingRouteForUser(user)` au lieu de `/dashboard` en dur.
  - `finding-action-row.tsx` : les boutons Accepter/Rejeter/Escalader, le champ
    « Action retenue » et le sélecteur d'assigné sont remplacés par un message
    « Lecture seule… » pour le profil `AUDITOR` (nouvelle clé `actions.readOnlyNotice`,
    fr + en).
  - `upload-regulation-dialog.tsx` : le bouton « Importer une régulation » ne se rend
    plus du tout pour `AUDITOR` (composant retourne `null`).
  - **5ᵉ compte démo** « Sophie Nguyen » / `sophie.nguyen@iabank.fr` / rôle
    « Admin Base de Connaissances » ajouté à la fois dans
    `scripts/local-dev/seed_dev_db.py` (hors `backend/`, autorisé) et dans
    `frontend/src/lib/mocks/data/users.ts` (corpus MSW), mêmes identifiants dans les
    deux modes comme les 4 comptes existants.
  - `docs/known-limitations.md` : nouveau point 14 sur le caractère purement frontend
    du système de profils.

  **Vérifié en conditions réelles** (backend local relancé sur le port 8010, base
  re-seedée pour ajouter Sophie Nguyen sans toucher aux comptes existants, navigateur
  piloté, trois profils testés à la suite) :
  - Marie Lefèvre (`HEAD_OF_COMPLIANCE`) : sidebar sans section Administration
    (régression du comportement précédent, corrigée par ce changement).
  - Claire Dubois (`AUDITOR`) : onglet Analyse d'impact affiche « Lecture seule… » à la
    place des boutons de décision ; écran Régulations sans bouton d'import.
  - Sophie Nguyen (`COMPLIANCE_ADMIN`, nouveau compte) : connexion réussie, atterrit sur
    Régulations (en attendant l'écran Knowledge Base), sidebar avec « Administration »
    visible.
  - **Zéro erreur console** dans les trois cas. `pnpm lint`, `pnpm typecheck`, `pnpm test`
    (124/124, +12 tests) passent tous.

  **Reste à faire pour clore le § 1** : rien — DoD de la phase entièrement cochée pour
  cette section. **Prochaine étape** : § 2 (dashboard exécutif + filtre autorité), § 3
  (écran Knowledge Base, qui débloquera aussi la vraie destination de
  `COMPLIANCE_ADMIN`), puis § 4/§ 5, puis bascule vers
  `docs/phases/phase-7-european-search.md` à la place de l'ancien § 7 (décision déjà
  actée le 2026-09-11 après-midi, voir plus haut dans ce fichier).

  **Fix immédiat demandé par Giang après relecture** : l'écran « Utilisateurs »
  proposait le rôle en champ texte libre (pré-existant, avant la Phase 6) — source
  d'erreurs de frappe (un « COMPLIANCE_OFFICER » tapé à la main sur le compte de Karim
  Benali ne correspondait à aucun profil reconnu). `KNOWN_ROLES` exporté depuis
  `lib/access-profile.ts` (même source que la résolution de profil, pas de liste
  dupliquée) et `user-role-row.tsx` converti en liste déroulante (`Select` shadcn) sur
  ces 5 libellés ; enregistrement immédiat au choix, plus de bouton « Enregistrer ».
  Un rôle existant non reconnu (cas de Karim) reste proposé comme option supplémentaire
  en tête de liste, pour ne pas le faire disparaître silencieusement. Vérifié en
  conditions réelles (backend local, connecté en Sophie Nguyen) : rôle de Karim Benali
  corrigé de « COMPLIANCE_OFFICER » vers « Juriste Réglementaire » via la liste, zéro
  erreur console. `pnpm lint`, `pnpm typecheck`, `pnpm test` (124/124, inchangé —
  refactor sans nouvelle logique testable séparément) passent tous.

- **2026-09-11 (suite — Claude Code — bilingue des rôles + fin de la Phase 6, §2 à §5)** :
  Giang a demandé de finir toute la Phase 6 et de corriger l'affichage du rôle, resté en
  français même en interface anglaise.

  **Bilingue des rôles.** `lib/access-profile.ts::KNOWN_ROLES` porte désormais un
  `labelKey` par rôle, `roleLabel(role, t)` traduit vers `messages.roles.*` (nouveau
  namespace, fr + en) sans changer la valeur stockée côté serveur (toujours en
  français, chaîne libre). Branché dans `user-menu.tsx`, `assignee-select.tsx` et
  `user-role-row.tsx` (la liste déroulante elle-même : la valeur soumise à l'API reste
  le libellé français canonique, seul l'affichage change selon la langue).

  **§ 2 — Dashboard exécutif.** CTA « Lancer une nouvelle analyse d'impact » en haut du
  dashboard (mène à `/regulations`, pas d'écran « Analyse d'impact » global depuis la
  revue v1.1). Filtre par autorité ajouté — mais sur l'écran « Analyse réglementaire »
  (liste des régulations), pas sur l'onglet Exigences comme le texte de la phase le
  suggérait : `authority_or_owner` est un champ de la régulation, pas de l'exigence, et
  toutes les exigences d'une régulation déjà ouverte partagent la même autorité — un
  filtre à cet endroit aurait été un no-op. Décision de conception documentée dans
  `docs/phases/phase-6-francis-feedback.md` § 2.

  **§ 3 — Écran Knowledge Base.** Nouvelle route `/knowledge-base`
  (`knowledge-base-view.tsx`), visible pour `COMPLIANCE_ADMIN` et `HEAD_OF_COMPLIANCE`
  (nav filtrée comme la section Administration). Bloc « Bank Compliance Knowledge
  Base » : compteurs régulations/procédures/exigences et sources (autorités uniques)
  calculés côté client à partir des endpoints déjà consommés ailleurs
  (`fetchRegulations`, `fetchProcedures`, `fetchPortfolioSummary` — aucun nouvel
  endpoint). Bloc « European Regulatory Sources » : statut honnête « Non connecté »
  (`docs/ui-guardrails.md`), renvoie vers `docs/phases/phase-7-european-search.md`.
  `COMPLIANCE_ADMIN` atterrit maintenant réellement sur `/knowledge-base` (provisoire
  vers `/regulations` levé, l'écran existe).

  **§ 4 — Dates + tri.** Date d'import (`uploaded_at`) ajoutée à l'en-tête de la vue
  détail d'une régulation (déjà présente sur les cartes de liste, absente du détail).
  Tri (Plus récent / Plus ancien / Titre) ajouté sur l'écran « Analyse réglementaire »,
  combiné au nouveau filtre autorité. Le blocage backend (aucune colonne de date sur
  `RegulatoryRequirement`/`Procedure`) reste entier et documenté — rien contourné.

  **§ 5 — Onglet séparé + impression.** `ProcedureBody` extrait de
  `procedure-evidence-dialog.tsx` vers son propre fichier pour être réutilisé par la
  nouvelle route `/procedures/[id]` (`procedure-page-view.tsx`). Bouton Imprimer
  (`window.print()`) sur cette page, cohérent avec `canPrint` (masqué pour `AUDITOR`).
  Sidebar et barre du haut passées en `print:hidden` (Tailwind), donc masquées à
  l'impression sur tout l'écran, pas seulement cette page.

  **Bug réel trouvé et corrigé en testant, pas en lisant le code** : le bouton
  « Ouvrir dans un nouvel onglet » atterrissait systématiquement sur l'écran de
  connexion. Cause : un `<a target="_blank">` classique — même sans
  `rel="noopener"`, contrairement à l'hypothèse initiale — n'hérite pas de la
  `sessionStorage` de l'onglet d'origine dans les navigateurs actuels, or c'est là que
  vit la session (`session-provider.tsx`). Corrigé par `lib/open-in-new-tab.ts` :
  ouvrir une fenêtre vide (`window.open("", "_blank")`), y copier `sessionStorage` par
  script pendant qu'elle est encore de même origine accessible, puis seulement ensuite
  la naviguer vers l'URL réelle. Documenté comme limite résiduelle dans
  `docs/known-limitations.md` (point 15) : silencieux si le navigateur bloque le
  popup — non reproduit en usage normal (le clic est un vrai geste utilisateur).

  **Vérifié en conditions réelles** (backend local, navigateur piloté, trois comptes) :
  Sophie Nguyen (`COMPLIANCE_ADMIN`) — Knowledge Base en anglais avec les vrais
  compteurs (8/18/44), rôle affiché « Knowledge Base Admin » dans le menu utilisateur ;
  Analyse réglementaire avec filtre autorité + tri fonctionnels ; procédure ouverte
  dans un nouvel onglet en conservant la session, bouton Imprimer visible. Claire
  Dubois (`AUDITOR`) — même page procédure sans bouton Imprimer. **Zéro erreur
  console** dans tous les cas testés. `pnpm lint`, `pnpm typecheck`, `pnpm test`
  (126/126, +2 tests `roleLabel`), `pnpm build` (nouvelles routes `/knowledge-base` et
  `/procedures/[id]`) passent tous.

  **Phase 6 close pour son périmètre propre (§0–§6).** Seul le § 7 (Extended European
  Search) n'est pas traité ici — remplacé par `docs/phases/phase-7-european-search.md`,
  décision déjà actée par Giang le 2026-09-11 avant cette session. Reste ouvert, hors
  périmètre frontend : ajouter `created_at`/`updated_at` sur `RegulatoryRequirement`/
  `Procedure` côté backend (point à soulever avec Thư, pas urgent).

- **2026-09-11 (suite — Claude Code — recherche régulations par nom + rattrapage des
  ajouts de Francis dans `phase-6-francis-feedback.md`)** : Giang a demandé une barre de
  recherche sur l'écran Régulations, et de vérifier/traiter ce qu'une autre session
  Claude avait ajouté entre-temps au fichier de phase (relecture du transcript brut,
  points §2/§4 précisés, nouveau §10 « fil d'Ariane »).

  **Recherche par titre/identifiant** sur l'écran « Analyse réglementaire »
  (`regulations-view.tsx`) — même pattern que la recherche déjà existante dans
  `requirements-tab.tsx`, combinée au filtre autorité et au tri déjà en place.

  **§ 10 — Fil d'Ariane (nouveau, remonté par Giang dans le fichier de phase).**
  `components/layout/breadcrumb-trail.tsx` (composant shadcn `breadcrumb` installé via
  `pnpm dlx shadcn@latest add breadcrumb`, une seule implémentation réutilisée) : ajouté
  en haut de la vue détail régulation (`Analyse réglementaire / <titre>`). Sur
  `/procedures/[id]` (nouvel onglet, pas d'historique de navigation), lien contextuel
  « Retour au constat REQ-XXX » vers la ligne d'origine — construit à partir de deux
  nouveaux paramètres d'URL (`regulationId`/`requirementId`) transmis en props
  optionnelles à travers `FindingDetailDialog` → `EvidenceCard` →
  `ProcedureEvidenceDialog` (aucune régression sur la preuve réglementaire, qui n'a pas
  ce contexte et n'est pas cliquable).

  **Bug réel trouvé et corrigé en vérifiant visuellement** (pas en lisant le code) :
  console affichait une erreur d'hydratation React sur la vue détail régulation
  (`<li> cannot be a descendant of <li>`). Cause : `BreadcrumbTrail` imbriquait
  `BreadcrumbSeparator` (un `<li>`) à l'intérieur de `BreadcrumbItem` (un autre `<li>`)
  au lieu de le poser comme élément frère entre deux items — écart à la convention
  shadcn. Corrigé, zéro erreur console après correction.

  **§ 2 / § 4 (ajouts de l'autre session, vérifiés, non implémentés à raison)** :
  « résumé court par document » et « filtre par classification de document » (§2) —
  aucun champ de ce type n'existe dans `DocumentMeta` ni le corpus, backend ou mock ; les
  inventer aurait fabriqué une donnée (`docs/ui-guardrails.md`). Les « 3 dates
  distinctes » (§4, created/uploaded/updated) restent explicitement bloquées côté
  backend selon le fichier de phase lui-même — rien codé, pas de contournement.
  Documenté comme tel dans `docs/phases/phase-6-francis-feedback.md` plutôt que laissé
  sans réponse.

  **Vérifié en conditions réelles** (backend local, connecté en Thomas Rousseau,
  navigateur piloté) : recherche « DORA » réduit la liste à la bonne régulation ;
  breadcrumb sur la vue détail ; ouverture d'une preuve interne dans un nouvel onglet
  affichant bien « Back to finding REQ-0019 › <titre procédure> », clic dessus ramène
  à la bonne ligne (`?tab=actions&focus=REQ-0019`) sur la régulation d'origine. **Zéro
  erreur console** après le correctif du breadcrumb. `pnpm lint`, `pnpm typecheck`,
  `pnpm test` (126/126, inchangé — pas de nouvelle logique pure isolée à tester
  séparément, tout est du rendu) et `pnpm build` passent tous. `backend/` vérifié
  intact.

- **2026-09-11 (suite — Claude Code — convention « Awaiting backend », §2/§4 de la
  phase)** : Giang a mis à jour `phase-6-francis-feedback.md` et `docs/ui-guidelines.md`
  entre-temps (relecture du transcript brut avec un autre outil) : décision de
  construire dès maintenant les emplacements « résumé », « classification » et
  « 3 dates » plutôt que de les laisser invisibles en attendant Thư, avec un badge
  visuel « Backend requis » à l'endroit exact qui manque.

  **`AwaitingBackendBadge`** (`components/features/awaiting-backend-badge.tsx`, nouveau)
  : badge gris pointillé + icône `Wrench` + `Tooltip` citant le champ exact
  (`field` en prop) — conforme à la spec écrite dans `docs/ui-guidelines.md` §
  « donnée en attente côté backend ». `Tooltip`/`TooltipProvider` shadcn déjà
  installés, réutilisés tels quels.

  **§ 2** : sur chaque carte de `regulations-view.tsx`, ligne « Summary » avec le
  badge (`field="DocumentMeta.summary"`) ; filtre « Classification » ajouté dans la
  barre de filtres, `Select` désactivé + badge (`field="DocumentMeta.classification"`)
  — aucun des deux champs n'existe dans le corpus (backend ni mock), inventer le
  contenu aurait été fabriquer une donnée.

  **§ 4** : deux nouveaux slots « Created date » et « Last updated » ajoutés à côté de
  « Uploaded on », sur les cartes et sur l'en-tête de détail
  (`regulation-detail-view.tsx`). « Created » affiche la vraie valeur
  (`regulation.publication_date`) quand elle répond — déjà le cas en mode mock,
  contrairement au mode backend réel où elle est toujours absente aujourd'hui — sinon
  le badge (`field="DocumentMeta.publication_date"`). « Last updated » reste
  systématiquement en badge (`field="DocumentMeta.updated_at"`, aucun champ de ce type
  nulle part encore).

  **Vérifié en conditions réelles** (backend local, connecté en Thomas Rousseau) :
  les 8 régulations affichent bien les badges « Backend pending » aux bons
  emplacements (Summary, Classification, Created, Last updated), rien d'inventé,
  `Uploaded on` reste la vraie date partout. **Incident sans rapport avec le code**
  rencontré en testant : `/regulations` affichait un « Loading failed » générique —
  diagnostiqué comme le jeton JWT expiré après plus d'une heure de session (limitation
  déjà connue, `docs/known-limitations.md` point 12), pas un bug introduit ici ;
  reconnexion et tout redevient normal. **Zéro erreur console** après reconnexion.
  `pnpm lint`, `pnpm typecheck`, `pnpm test` (126/126) et `pnpm build` passent tous.
  `backend/` vérifié intact.

- **2026-09-11 (Claude Code — Phase 6 § 10 + Phase 6 § 2.2 / Phase 7 Jour 0, reprise sur
  « Ordre d'exécution » réécrit)** : session ouverte pour suivre le nouvel ordre de priorité de
  `docs/phases/phase-6-francis-feedback.md` (« Ordre d'exécution recommandé — réécrit le
  2026-09-11 »). Vérifié en code (pas seulement dans les docs) : le breadcrumb (§10) était déjà en
  place (`breadcrumb-trail.tsx`, posé sur `regulation-detail-view.tsx` et
  `procedure-page-view.tsx`) — rien à refaire. Tout l'effort de cette session a donc porté sur la
  nouvelle priorité n°1 : **l'écran « Analyze »** (fusion `/procedures` liste+upload + sélecteur de
  scope, Phase 6 § 2.2 = Jour 0 de `docs/phases/phase-7-european-search.md`).

  **Fait :**
  - `docs/api-contract.md` v1.8 (proposition, comme les précédentes de Giang) : `POST
    /api/procedures` (upload, miroir de `POST /api/regulations`) et `requirements:
    Requirement[]` ajouté à `AnalyzeProcedureResponse` (v1.7) pour réutiliser
    `FindingsActionsTable` sans requête par exigence.
  - `types/api.ts` : `regulatoryScopeSchema`, `analyzeProcedureBodySchema`,
    `analyzeProcedureResponseSchema` (+ types inférés).
  - `lib/api/procedures.ts` : `uploadProcedure()`, `analyzeProcedure(id, scope)` — toujours servis
    par MSW (aucune route réelle côté backend), même en mode backend réel pour `fetchProcedures`.
  - `lib/mocks/store.ts` + `handlers.ts` : store `procedures` mutable (comme `regulations`),
    `POST /api/procedures`, `POST /api/procedures/:id/analyze` (filtre les constats déjà rattachés
    à la procédure dans le corpus de démo — jamais un constat inventé).
  - Nouveaux composants : `RegulatoryScopeSelector` (Select à 2 options, pas de nouvelle primitive
    shadcn installée), `UploadProcedureDialog` (copie de `UploadRegulationDialog`),
    `ProceduresView` (liste + recherche + tri, même pattern que `RegulationsView`).
  - Nouvelle route `/procedures` (liste + upload) + entrée de nav (icône `ClipboardList`, même
    visibilité que `/regulations`).
  - `ProcedurePageView` (`/procedures/[id]`) enrichi : carte « Analyser contre la base de
    conformité » (sélecteur de scope + bouton + résultats via `FindingsActionsTable` réutilisé
    tel quel), masquée à l'impression et pour `AUDITOR` (`canAnalyzeProcedures`, nouvelle fonction
    dans `access-profile.ts`, testée). Conteneur élargi (`max-w-3xl` → `max-w-5xl`) pour accueillir
    la table de résultats sans casser le défilement interne de `ProcedureBody`.
  - Compteurs Europe (`eu_candidate_requirements`, `additional_eu_candidates`) : jamais renvoyés
    par le mock, affichés avec `AwaitingBackendBadge` côté écran — convention Phase 7 respectée à
    la lettre (pas de chiffre inventé même en scope `BANK_PLUS_EU`).
  - 44 nouvelles clés `fr.json`/`en.json` (namespaces `procedures`, `uploadProcedure`,
    `regulatoryScope`, `procedureAnalysis`, + `nav.procedures`) — testé synchronisé par
    `messages.test.ts`.
  - **Bug réel trouvé et corrigé en testant visuellement** (backend local connecté, Thomas
    Rousseau) : le handler mock `POST /api/procedures/:id/analyze` renvoyait 404 pour toute
    procédure venant du backend réel (jamais présente dans le corpus mock) — le bouton « Analyser »
    échouait systématiquement en mode backend réel. Corrigé : plus de `notFound`, le mock répond
    honnêtement `bank_requirements_identified: 0` plutôt qu'une erreur. Revérifié après correction :
    fonctionne en mode backend réel (0 constat, message honnête) et en scope `BANK_PLUS_EU`
    (badges « Backend requis » sur les 2 compteurs Europe).
  - `pnpm tsc --noEmit`, `pnpm lint`, `pnpm test` (126/126) tous verts. `backend/` non touché.

  **Reste à faire** (pas dans le périmètre de cette session, ordre de phase-6 à respecter) :
  - Impact Analysis (§2.1) : nœud Exigence de la mindmap → `normalized_requirement`, badge sur le
    nœud Procédure.
  - Dashboard/Copilot (polish, §2/§4/D9bis) : résumé document + filtre classification, 3 dates,
    filtre Bank/EU sur Copilot.
  - Phase 7 D2–D10 (au-delà du Jour 0 maintenant fait) : reste à la main de Giang dans une session
    suivante, dépend en partie de décisions à trancher avec Thư (§7 de phase-6).

- **2026-09-11 (Claude Code — suite immédiate, §2/§2.1 de phase-6)** : reprise sur la même session
  de travail pour les deux points suivants dans l'ordre d'exécution (Impact Analysis §2.1, puis
  Dashboard §2), plus un bug UX remonté par Giang en testant l'écran Procédure livré juste avant.

  **Bug corrigé (remonté par Giang, capture d'écran à l'appui)** : `/procedures/[id]` accédé
  directement depuis la liste `/procedures` (même onglet, pas un lien de constat) n'affichait
  aucun fil d'Ariane — le breadcrumb de `procedure-page-view.tsx` ne couvrait que le cas « ouvert
  depuis un constat » (`regulationId`/`requirementId` dans l'URL). Corrigé : un second breadcrumb
  « Procédures / <titre> » couvre maintenant le cas par défaut, réutilisant la clé `nav.procedures`
  déjà traduite plutôt que d'en ajouter une nouvelle.

  **Fait :**
  - **Impact Analysis (§2.1)** : `lib/mindmap-layout.ts` gagne deux champs optionnels
    (`tooltip`, `awaitingBackendField`) sur `MindmapInput`/`MindmapNode`, purement additifs. Dans
    `regulation-mindmap.tsx` : le nœud Exigence affiche désormais `normalized_requirement` en
    sous-libellé (au lieu de `source_reference`, qui passe en tooltip natif — pas de 3e ligne
    disponible dans la largeur d'un nœud) ; le nœud Procédure porte une version compacte
    d'`AwaitingBackendBadge` (icône clé à molette + tooltip natif citant
    `RegulationMapProcedure.procedure_title`, uniquement quand une procédure existe réellement —
    le badge complet, avec son `Tooltip` Radix, aurait débordé la largeur étroite d'un nœud).
  - **Dashboard (§2)** : chaque ligne de « Détail par régulation »
    (`portfolio-dashboard-view.tsx`) affiche désormais un résumé court avec
    `AwaitingBackendBadge field="DocumentMeta.summary"`, même libellé que sur
    `regulations-view.tsx` (réutilisé via `useTranslations("regulations")`, pas dupliqué).
    Vérifié : le filtre Classification demandé était déjà en place sur `regulations-view.tsx`
    (fait dans une session antérieure) — le Dashboard n'a pas de barre de filtre équivalente
    (table d'agrégats par régulation, pas une liste filtrable), donc rien à y ajouter.
  - Vérification visuelle faite (backend local, Thomas Rousseau) : breadcrumb « Procedures /
    <titre> » visible en accès direct, résumé + badge sur chaque ligne du Dashboard, mindmap
    affichant le texte humain des exigences et l'icône « en attente » sur les procédures. Zéro
    erreur console.
  - `pnpm tsc --noEmit`, `pnpm lint`, `pnpm test` (126/126) tous verts. `backend/` non touché.

  **Reste à faire** : Dates création/mise à jour (§4, 3 dates distinctes — clarification Thư
  d'abord), Copilot filtre Bank/EU (D9bis), Phase 7 D2–D10.

- **2026-09-11 (Claude Code — pull backend, mapping des nouveautés de Thư)** : Giang a pull le
  dépôt, 2 nouveaux commits côté `backend/` depuis la dernière revue (`ea02f49`) :
  - `be74658` (« Add requirement and title in French ») : `RegulatoryRequirement.title_lang_fr` /
    `.requirement_text_lang_fr`, même famille que `explanation_lang_fr`/`recommended_action_lang_fr`
    (v1.6) déjà branché, appliqué cette fois à l'exigence plutôt qu'au constat.
  - `462fd58` (« extend signin time ») : durée du jeton JWT 60 → 1440 minutes — atténue (sans
    corriger) le point 12 de `docs/known-limitations.md`.

  **Fait** (lecture seule sur `backend/`, comme toujours) :
  - `docs/api-contract.md` v1.9 : nouveau changelog confirmant `title_lang_fr`/
    `requirement_text_lang_fr` (capacité réelle déjà livrée par Thư, pas une proposition).
  - `types/api.ts` : `Requirement.normalized_requirement_fr` / `.source_text_fr` (optionnels).
  - `lib/api/backend/schemas.ts` + `adapt.ts::adaptRequirement` : mapping des deux nouveaux champs,
    testé (`adapt.test.ts`, nouveau cas « reprend les variantes françaises »).
  - Affichage : `requirements-tab.tsx`, `finding-action-row.tsx`, `finding-detail-dialog.tsx`
    utilisent maintenant `pickLocalizedText` pour le texte d'exigence (même mécanique que pour
    `explanation`/`recommended_action`, réutilisé tel quel) — recherche plein texte de l'onglet
    Exigences étendue aux deux variantes.
  - `docs/backend-integration.md` (point 16) et `docs/known-limitations.md` (point 12) mis à jour.
  - `pnpm tsc --noEmit`, `pnpm lint`, `pnpm test` (127/127, +1 nouveau test) tous verts.

  **⚠️ Action requise côté Giang, pas faite ici (script hors `backend/`, mais touche sa base SQLite
  locale — je ne le lance pas sans confirmation)** : comme pour `explanation_lang_fr` en v1.6, ces
  2 colonnes n'ont **aucune migration** (`alembic/versions/` gitignoré côté backend) — sur une base
  locale antérieure au 2026-09-10, `GET /api/requirements/*` répondra `no such column:
  regulatory_requirement.title_lang_fr` (HTTP 500) tant que `./scripts/local-dev/setup-backend.sh`
  n'a pas été relancé (il rappelle `seed_dev_db.py::sync_missing_columns`, générique, idempotent —
  sans risque de perte de données, mais à lancer par Giang lui-même).

  **Suite (même session, sur confirmation de Giang) : `./scripts/local-dev/setup-backend.sh`
  relancé** — colonnes ajoutées (`regulatory_requirements.title_lang_fr`/
  `.requirement_text_lang_fr`). Vérifié en conditions réelles (backend local, Thomas Rousseau,
  onglet Exigences) : plus de 500, EN↔FR bascule proprement (retombe sur l'anglais tant que Thư n'a
  pas rempli les valeurs `_lang_fr`, comportement attendu, pas un bug).

- **2026-09-14 (Claude Code — rattrapage `regulation-detail-view.tsx`, § 4 phase-6)** : suite au
  bug de code périmé noté dans `docs/phases/phase-6-francis-feedback.md` § 4 (« Created date »
  encore basé sur `published_at`, « Last updated » en badge inconditionnel malgré `updated_at`
  livré par Thư en v1.10/`1a88b12`).

  **Fait :**
  - `regulation-detail-view.tsx` : « Created date » lit `regulation.created_at` (formaté
    `formatDateDDMMYYYY`, `AwaitingBackendBadge` seulement si absent) ; « Last updated » lit
    `regulation.updated_at ?? <AwaitingBackendBadge .../>` au lieu du badge fixe ; nouvelle ligne
    « Publication date » séparée pour `published_at` (conservé, pas fusionné avec Created).
  - `docs/phases/phase-6-francis-feedback.md` § 4 mis à jour (bug marqué corrigé, item de la
    Definition of Done coché).
  - `backend/` non touché.

  **2 bugs réels trouvés en vérifiant visuellement (backend local), sans rapport avec l'édit
  ci-dessus** :
  1. **Colonnes manquantes côté DB locale** (même famille que le point 14/16 de
     `docs/backend-integration.md`) : `documents.summary`/`.updated_at`/`.published_at` et
     `procedures`/`regulatory_requirements` `.created_at`/`.updated_at` absentes de
     `.local/backend-dev.sqlite` — `GET /api/documents/:id` cassait en `net::ERR_FAILED` côté
     navigateur (exception SQLAlchemy non catchée avant le middleware CORS). Corrigé en relançant
     `./scripts/local-dev/setup-backend.sh` (7 colonnes ajoutées, générique, sans perte de
     données).
  2. **Test obsolète** (`lib/api/client.test.ts`) : attendait encore que `apiFetch` lève
     `ApiContractError` sur une réponse non conforme, alors que le commit `1a88b12` (déjà dans
     l'historique, pas de cette session) a changé le comportement en dégradation gracieuse
     (`console.warn` + retour des champs disponibles, pour ne pas casser tout un écran sur un
     champ manquant). Sur confirmation explicite de Giang (question posée), le test a été
     réécrit pour refléter le nouveau comportement (assertion sur le warning + les données
     renvoyées) plutôt que de revenir sur le comportement produit. Docstring de `apiFetch`
     (`client.ts`) mise à jour en cohérence (devenue fausse depuis `1a88b12`).
  - `pnpm tsc --noEmit`, `pnpm lint`, `pnpm test` (127/127) tous verts. Vérifié visuellement
    (Thomas Rousseau, régulation `EXT-EU-AML-001`) : Created/Uploaded/Last updated/Publication
    affichent les bonnes valeurs, zéro erreur console.

- **2026-09-14 (Claude Code — extraction de contenu côté client, demande de Thư)** : Thư a demandé
  que le frontend extraie le contenu d'un fichier (Word ou Excel) **côté client**, avant tout appel
  réseau — aucune route de création de document n'existe encore côté backend (`docs/api-requests.md`
  #2/#8), donc uniquement la partie extraction pour l'instant.

  **Fait :**
  - `lib/file-extract.ts` (nouveau) : extraction pure, sans appel réseau, via `mammoth` (.docx) et
    `xlsx`/SheetJS (.xlsx) — deux bibliothèques éprouvées, pas de parseur maison. Résultat en
    `chunks[]` (`{ chunk_no, section_title, content }`), volontairement alignée sur la forme déjà
    utilisée par le seul endpoint réel qui manipule du contenu aujourd'hui
    (`POST /api/documents/{id}/update`, `backend/API.md`) — brancher la future route de création
    ne demandera pas de repenser la forme des données.
  - `lib/use-file-extraction.ts` (nouveau hook) + `components/features/extracted-content-preview.tsx`
    (nouveau) : état partagé et aperçu visuel, réutilisés par `UploadRegulationDialog` et
    `UploadProcedureDialog` plutôt que dupliqués (règle anti-duplication).
  - Upload accepte maintenant `.docx` **et** `.xlsx` (avant : `.docx` uniquement) — validation,
    `accept` du `<input type="file">`, textes `fileHelp`/`wrongFormat` (FR/EN) tous mis à jour.
    Bouton Upload désactivé tant que l'extraction n'a pas réussi.
  - `uploadRegulation()`/`uploadProcedure()` (`lib/api/*.ts`) envoient les chunks extraits en JSON
    dans le multipart (`extracted_chunks`) ; `lib/mocks/handlers.ts` les lit pour peupler
    `extracted_text` du document créé (au lieu d'une chaîne vide) — seul le mock les lit, aucune
    route réelle n'existe pour l'instant (documenté dans `docs/api-requests.md` #9, nouveau).
  - Nouveau namespace i18n `fileExtraction` (fr/en) : état d'extraction, aperçu, erreur + retry.
  - `pnpm tsc --noEmit`, `pnpm lint`, `pnpm test` (137/137, +10 nouveaux tests
    `lib/file-extract.test.ts`) tous verts.

  **Vérifié en conditions réelles** (upload sur `/procedures`, backend local connecté) :
  - Un vrai `.docx` du corpus (`IABank_Internal_Procedures_KYC_AML_FR_v1.docx`, hors dépôt) donne
    « 38 sections extracted (15531 characters) », contenu français affiché correctement dans
    l'aperçu.
  - Un `.xlsx` de test (registre de contrôles, 1 feuille) donne « 1 section extracted (89
    characters) », contenu CSV correct.
  - **Limite pré-existante retrouvée en testant, pas une régression de cette session** : en mode
    backend réel, après upload (toujours simulé par MSW, aucune route de création réelle),
    `router.push` vers le document créé échoue en « Resource not found » — `fetchProcedure`/
    `fetchRegulation` interrogent le vrai backend dès qu'il est branché, qui ne connaît
    évidemment pas un identifiant `PROC-UP-*`/`REG-UP-*` créé côté mock. Même famille de
    limite que `uploadRegulation` avant cette session (déjà `docs/api-requests.md` #8 : « uploads
    stay simulated in MSW until Thư builds one ») — pas corrigé ici, hors du périmètre demandé
    (extraction uniquement).
  - `docs/api-requests.md` (#6 follow-up marqué corrigé, nouveau #9) mis à jour. `backend/`
    non touché.

- **2026-09-15 (Claude Code — 2 bugs remontés par Giang sur l'écran d'upload)** : capture d'écran à
  l'appui, deux problèmes trouvés en testant le flux d'upload livré la veille.

  1. **Layout cassé** : `DialogContent` (les deux dialogues d'upload) n'a aucune limite de hauteur —
     l'aperçu d'extraction ajouté la veille poussait le contenu au-delà du viewport, rendant les
     boutons Annuler/Importer inatteignables sur un document avec beaucoup de sections. Corrigé :
     `className="flex max-h-[90vh] flex-col overflow-y-auto"` sur les deux `DialogContent`, même
     convention que `FindingDetailDialog`/`ProcedureEvidenceDialog`.
  2. **« Resource not found » après clic sur Importer, confirmé être l'absence de vraie route de
     création** (comme suspecté par Giang) : l'upload est toujours simulé par MSW
     (`docs/api-requests.md` #2/#8/#9), mais `fetchRegulation`/`fetchProcedure` interrogent le vrai
     backend dès qu'il est branché — qui ne connaît évidemment pas l'identifiant `REG-UP-*`/
     `PROC-UP-*` créé côté mock. Corrigé en frontend, sans attendre Thư : nouvel export
     `MOCK_UPLOAD_ID_PREFIX` (`lib/api/regulations.ts`/`procedures.ts`, repris par
     `lib/mocks/handlers.ts` pour générer les identifiants — une seule source de vérité) ; les deux
     fonctions de lecture détectent ce préfixe et passent toujours par MSW pour un document ainsi
     créé, même en mode backend réel.

  **Vérifié en conditions réelles** (backend local connecté, Thomas Rousseau) : upload d'un vrai
  `.docx` du corpus → dialogue reste dans le viewport, boutons accessibles → clic Importer →
  redirection immédiate vers `/regulations/REG-UP-...`, onglet « Extracted source text » affiche le
  contenu réellement extrait, zéro erreur console. `pnpm tsc --noEmit`, `pnpm lint`, `pnpm test`
  (137/137) tous verts. `backend/` non touché.

- **2026-09-15 (Claude Code — pull backend, mapping des nouveautés de Thư)** : Giang a pull le
  dépôt, 7 nouveaux commits côté `backend/` (`48ab727` à `4ea5611`). Trois changements réels
  identifiés et traités, en lecture seule sur `backend/` comme toujours :

  1. **`Document.assignee` + `PUT /api/documents/:id/assignee` — ✅ shippé et branché.** Remplace
     le correctif local `regulation-assignee-overrides.ts` (fichier + test supprimés) : « Assigned
     to » sur une régulation persiste désormais vraiment côté serveur. Modifié :
     `lib/api/backend/schemas.ts` (champ `assignee`), `adapt.ts` (`assignee_id`, testé),
     `resources.ts` (nouveau `updateDocumentAssignee`), `regulations.ts`
     (`updateRegulationAssignee` appelle la vraie route en mode backend réel).
  2. **⚠️ Régression trouvée en lisant le diff, corrigée avant qu'elle ne casse une démo** :
     `PUT /api/mappings/:id/assignee` a été supprimé (`3f3f05b`, colonne `assignee` retirée de
     `requirement_procedure_map` — l'assignation vit maintenant seulement au niveau document).
     `resources.ts::validateMapping` appelait encore cette route : chaque escalade avec assigné
     aurait échoué (404) en mode backend réel. Corrigé : l'appel supprimé, l'assigné choisi reste
     affiché en optimiste mais n'est plus persisté pour un constat (seulement pour une régulation
     entière, désormais réel — voir point 1). Documenté dans `docs/known-limitations.md` #1 et
     `docs/api-requests.md` #11 (question ouverte pour Thư : intentionnel ou à remplacer ?).
  3. **`GET /api/procedures`/`{id}` et `GET /api/requirements` (liste globale) existent
     maintenant** (`c27f56c`) — **pas branchés** : `/api/procedures` renvoie une vraie entité
     `Procedure` (`procedure_id` distinct de `document_id`, `name`/`owner` propres, `document`
     imbriqué), différente du modèle actuel de l'écran `/procedures` (un document = une
     procédure). Basculer dessus serait un changement de modèle d'identité, pas un simple
     branchement — flagué dans `docs/api-requests.md` #12 comme décision à prendre avec Giang,
     pas fait dans cette session.

  **Vérifié en conditions réelles** (backend local, `./scripts/local-dev/setup-backend.sh`
  relancé pour ajouter la colonne `documents.assignee`) : assignation d'une régulation via
  `AssigneeSelect` → survit à un rechargement (persistée pour de vrai) ; escalade d'un constat
  avec assigné → fonctionne sans erreur (plus de 404), statut « Escalated » affiché correctement.
  Zéro erreur console. `pnpm tsc --noEmit`, `pnpm lint`, `pnpm test` (135/135, +1 test
  `adaptDocument`) tous verts. `docs/known-limitations.md` (#1, #6) et `docs/api-requests.md`
  (#10, #11, #12) mis à jour. `backend/` non touché.

- **2026-09-15 (Claude Code — recherche CELLAR dans la Knowledge Base, branche `feat/eu-search`)** :
  recherche de textes européens livrée côté frontend, sans rien toucher sous `backend/`. Route Next
  `GET /api/eu-search` → endpoint SPARQL CELLAR public (pas de CORS, donc côté serveur), filtres
  mot-clé/type/thème EuroVoc/en vigueur/années/tri, 20 résultats par page, cache 1 h, erreurs
  400/502. Panneau `EuSearchPanel` à la place du badge « Non connecté » ; Knowledge Base ouverte au
  `COMPLIANCE_OFFICER` (auditeur toujours exclu). Vérifié avant design : aucune limite de débit
  officielle (rafale de 30 requêtes OK), ~1–1,3 s par requête, SOAP EUR-Lex/data dump écartés
  (inscription / EU Login). Docs : spec + plan dans `docs/superpowers/`, `docs/api-requests.md` #1
  scindé (recherche = fait frontend ; analyse UE = toujours Thư), `docs/known-limitations.md` #16,
  renvoi dans `docs/phases/phase-7-european-search.md`. Vérification visuelle faite le 2026-09-16 (Marie Lefèvre, FR et EN) ; intégration via la PR #1 ; latence depuis Vercel (`iad1`) à observer après déploiement.

- **2026-09-16 (Claude Code — recherche UE : CELEX + filtre Type, branche `feat/eu-search`)** :
  le champ de recherche accepte aussi un numéro CELEX exact (`32022R2554`, `CELEX:32022r2554`,
  rectificatif `…R(07)`) ; les filtres restent appliqués (choix de Giang), et la recherche par
  préfixe de CELEX est écartée (~8,6 s et surtout des rectificatifs, contre ~1 s en exact). Le
  filtre Type devient une liste à cocher (`types=REG,DIR`) : l'option gigogne « Règlements et
  directives » recouvrait « Règlement » et « Directive », doublon signalé par Giang. Les libellés
  des filtres passent à gauche des contrôles (`Label` + `htmlFor`), les items ne répètent plus
  « Type : ». Vérifié : 151 tests, lint/typecheck/check:i18n verts ; via la route réelle — CELEX
  exact 1 résultat, CELEX abrogé 0 en « En vigueur » et 1 en « Tous », `types=DEC` uniquement des
  décisions, `types=FOO` → 400. Vérification visuelle faite le 2026-09-16 (Marie Lefèvre) : CELEX exact → 1 ligne, dropdown Type à
  4 cases avec la dernière verrouillée, libellés à gauche, FR et EN ; responsive vérifié à 375, 768
  et 1440 px (aucun débordement horizontal de la page, seule la table défile dans son cadre).
- **2026-09-17 (Claude Code — lecture intégrale + .docx des textes UE, branche `feat/eu-search-viewer`)** :
  `main` tiré (PR #1 + « Institutional Navy »). Dans la recherche UE, le titre d'un résultat ouvre
  le texte intégral dans une fenêtre (`EuDocumentDialog`, iframe `sandbox` + CSP), avec
  « Télécharger (.docx) » et « Voir sur EUR-Lex ». Route Next `GET /api/eu-document?celex&lang&format`
  → CELLAR par négociation de contenu (`/resource/celex/{CELEX}`, XHTML sinon HTML, langue de
  l'interface puis l'autre en repli). Vérifié avant de coder : EUR-Lex refuse l'intégration
  (`X-Frame-Options: SAMEORIGIN`) et CELLAR ne publie aucun .docx → `format=docx` emballe le HTML
  officiel dans un .docx `altChunk` (zip via le CFB de `xlsx`, aucune dépendance ajoutée).
  **Piège trouvé** : Word déclare le fichier corrompu si le HTML garde son prologue `<?xml ?>` —
  retiré. Vérifié : 163 tests (+4), lint/typecheck/check:i18n verts ; 5 .docx réels (DORA FR/EN,
  AMLD4, CRR 491 pages, directive 1991) ouverts dans Word par COM, accents corrects, un aussi dans
  LibreOffice ; parcours Playwright en mode mock (recherche CELEX → fenêtre → texte chargé →
  téléchargement `32022R2554_FR.docx`) à 1440 px, 375 px et en EN. Seules erreurs console : les
  blocages CSP voulus (CSS/images relatives d'EUR-Lex). Limites : `docs/known-limitations.md` #16.
  Non fait : pas de commit (non demandé) ; latence et gros actes depuis Vercel à observer.
- **2026-09-17 (Claude Code — style du lecteur de textes UE, `main`)** : `main` tiré (PR #2
  mergée). `EuDocumentDialog` : la CSS injectée dans l'iframe met le texte CELLAR en « page »
  blanche sur le fond de l'app (palette Institutional Navy en hex, les variables CSS n'entrent pas
  dans l'iframe) — police serif à chiffres alignés (Charter/Cambria), en-tête du JO en ligne
  flexible, drapeau cassé masqué (image relative bloquée par la CSP), listes « (1) … » alignées,
  appels de note en exposant, tableaux bordés avec ligne d'en-tête, notes et mentions ELI/ISSN
  atténuées, bandeau EUR-Lex des anciens textes masqué. En-tête de la fenêtre : CELEX en `Badge`
  mono, titre `text-lg`, avertissement en `text-xs`. Vérifié : lint/typecheck verts, 12 tests
  des zones touchées ; captures Playwright du HTML réel injecté (32026R1867 EN, 32023R1113 FR avec
  chapitres/annexes/tableaux, 31991L0308 ancien format). Non vérifié : capture de la fenêtre dans
  l'app (écran derrière connexion). Non fait : pas de commit (non demandé).
  Ajout demandé ensuite : boutons `outline` `xs` « Voir sur EUR-Lex » + « Télécharger (.docx) »
  côte à côte dans la colonne Source de la table de résultats (même route `format=docx`, 200 vérifié sur 32026R1867 ; 17 tests
  verts). Contrairement à la fenêtre, le lien s'affiche sans avoir chargé le texte : un acte absent
  de CELLAR donne un téléchargement en échec (404) côté navigateur. Puis : bouton de la table
  libellé « Télécharger » (nouvelle clé `euSearch.download`, la fenêtre garde « (.docx) ») ; titre
  sur une ligne avec « … » (titre complet au survol), colonne Title à 68 % — 32rem fixe jugé trop
  étroit, puis 55 % laissait un blanc visible après les boutons de Source (la place en trop va aux
  colonnes auto) ; `max-w-0` sur la cellule : la colonne se réduit sur écran étroit sans
  défilement horizontal (mesuré en Playwright à 1960, 1100 et 800 px). 163 tests, check:i18n verts.
- **2026-09-18 (Claude Code — revue du flux d'upload Word/Excel, `main`)** : `main` tiré (PR #3).
  Parcours rejoué en mode mock sur `/procedures` et `/regulations` avec des fichiers de test fictifs
  (docx valide, vide, corrompu, gros docx, faux .pdf). 3 bugs corrigés :
  1. **Titres de section perdus** : `chunksToText` ne gardait que `content` — les intitulés
     d'articles disparaissaient du « Texte source » après upload (l'aperçu, lui, les montrait).
     Désormais émis en `## titre` (format Markdown du corpus), sauf l'en-tête technique
     « Document Header ». Test mis à jour.
  2. **Faux avertissement** « Le passage cité n'a pas pu être localisé… » sur toute procédure
     ouverte directement (`/procedures/[id]` sans `excerpt`, donc aussi juste après un upload) :
     `ProcedureBody` ne l'affiche plus que s'il y a un extrait à chercher.
  3. **Upload d'un .docx sans texte** possible (« Aucun contenu extrait (0 caractères) » mais
     bouton Importer actif) : les deux dialogues désactivent Importer tant qu'aucun chunk n'est extrait.
  Vérifié : typecheck, lint, 163 tests verts ; navigateur (docx vide/corrompu → Importer grisé,
  titre rendu dans le texte source, avertissement absent sans extrait et présent avec un extrait
  introuvable). **PDF : non pris en charge** (seulement .docx/.xlsx, refusé proprement avec toast) —
  l'ajouter demanderait une dépendance (`pdfjs-dist`), pas fait. Non corrigés (mineurs) : Annuler ne
  vide pas le dialogue (le fichier précédent réapparaît à la réouverture), fenêtre fermable pendant
  l'envoi. Upload toujours simulé par MSW (`docs/api-requests.md` #2/#8/#9). Pas de commit.
  **Suite (même jour) — upload d'un .docx exporté par la recherche UE : « 0 caractère extrait »**
  (capture de Giang, `32026R1867_FR.docx`). Cause : ce .docx (`eu-search/docx.ts`) ne contient qu'un
  `w:altChunk` pointant vers le HTML CELLAR, que Word convertit à l'ouverture — mammoth l'ignore.
  Corrigé dans `lib/file-extract.ts` : si mammoth ne trouve rien, lecture des parties HTML du zip
  (CFB de `xlsx`, déjà installé) ; `splitHtmlIntoChunks` parcourt désormais tous les blocs de texte
  (p/li/td/h*) au lieu des seuls enfants directs de `<body>` — le HTML EUR-Lex, tout en `div`/`table`,
  sortait sinon en un bloc — et reconnaît les titres du JO (`<p class="oj-ti-*">`). Bonus pour les
  .docx Word ordinaires : listes et tableaux ne sont plus collés en une seule ligne. Vérifié : le
  fichier réel donne 4 sections / 5 142 caractères, accents corrects, « Article premier »/« Article 2 »
  en titres dans le texte source ; docx ordinaire inchangé ; 165 tests, typecheck, lint verts.
  Limite : dans les listes EUR-Lex en tableau, le numéro « (4) »/« a) » reste sur sa propre ligne.

- **2026-09-21 (Claude Code — upload branché sur les routes d'ingestion réelles de Thư)** : demande
  de Thư (Slack) : brancher l'upload sur `POST /api/documents/regulation-ingest` et
  `POST /api/procedures/ingest` (`backend/API.md` § 3) et ajouter à la modale les métadonnées que
  ces routes exigent.
  **Fait :** les deux modales quasi identiques (`upload-regulation-dialog.tsx`,
  `upload-procedure-dialog.tsx`) remplacées par une seule, `upload-document-dialog.tsx`
  (`kind="regulation" | "procedure"`). Nouveaux champs : Titre (pré-rempli depuis le nom du
  fichier), Domaine (liste des 9 valeurs de `API.md`), Langue (FR/EN), Résumé et Date de
  publication (facultatifs). `lib/api/upload.ts::uploadDocument` remplace
  `uploadRegulation`/`uploadProcedure` : en mode backend, `text` = chunks extraits aplatis
  (`chunksToText`), `created_by` = `user_id` connecté ; si une autre personne en charge est choisie,
  `PUT /api/documents/{id}/assignee` juste après (le backend pose `assignee = created_by`). Mode
  MSW conservé, les handlers lisent maintenant ces métadonnées. Corrigé au passage : Annuler vide
  désormais la modale (point « non corrigé » de l'entrée précédente). `docs/api-requests.md` #11.
  **Vérifié :** typecheck, lint (0 erreur ; 17 avertissements préexistants dans d'autres fichiers),
  165 tests (test d'upload mis à jour : titre/domaine/langue/date issus du formulaire). En mode mock
  dans le navigateur : les deux modales, extraction, bouton bloqué tant que le domaine manque, import
  puis redirection vers le détail avec domaine et date de publication affichés.
  **Testé contre le vrai backend (même jour, base Neon de Thư) :** backend lancé depuis
  `.venv-backend/` avec `uvicorn --env-file backend/.env` (config `backend` de
  `.claude/launch.json`, local, non committé) ; `psycopg2-binary` ajouté à ce venv local car le
  `DATABASE_URL` reste en `postgresql://` (driver par défaut de SQLAlchemy = psycopg2 ; le backend ne
  déclare que psycopg v3). Régulation `EXT-EU-002` et procédure `INT-EU-002` créées par la modale :
  201 sur les deux routes d'ingestion, domaine/langue/résumé/date de publication bien en base, texte
  source relu via `VER-{id}-01`, `PUT /api/documents/INT-EU-002/assignee` enchaîné quand une autre
  personne en charge est choisie. **Ces deux documents `[TEST FE]` sont à supprimer par Thư** (aucune
  route de suppression). Corrigé après ce test : la modale restait 5 à 9 s sur « Import en cours… »
  après le succès (attente du rechargement du portefeuille) — invalidation désormais non attendue.
  **Reste :** trois questions non bloquantes pour Thư dans `docs/api-requests.md` #11 (assignee dans
  le corps d'ingestion ?, extraction des exigences automatique après upload ?, contradiction
  « heuristique » / « fourni par le client » dans `API.md`). Limite préexistante vue en test, hors
  périmètre : sur un document du backend, « Importé par » affiche « Non assigné » (le backend
  n'expose pas `created_by` sur `DocumentRead`). Pas de commit.
- **2026-09-23 (exposition Internet de la démo)** : ajout de `scripts/local-dev/run-public.sh`
  — backend (SQLite `.local/`, jamais la base Neon partagée) + frontend en build de production,
  publiés via Tailscale Funnel : frontend `https://debian-01.taila5effd.ts.net`, backend
  `https://debian-01.taila5effd.ts.net:8443`. CORS passé par variable d'environnement, secret JWT
  aléatoire dans `.local/public-secret-key`. Node 22 + pnpm installés dans `~/.local/opt/node`.
  Vérifié en local : build OK, `/health` OK, connexion OK, en-tête CORS OK.
  Funnel activé sur le tailnet et opérateur `debuser` configuré (une fois pour toutes). Script lancé
  et vérifié via les URL publiques : frontend 200, `/health` 200, CORS OK, `POST /api/auth/signin`
  + `GET /api/auth/me` OK. Attention : ne lancer qu'une instance du script — une seconde échoue
  (port 3000 pris) et son nettoyage coupe la config Funnel de la première. Après (ré)activation de
  Funnel, le DNS public du nom `*.ts.net` met quelques minutes à apparaître : les tests depuis
  cette machine passent par le tailnet et ne le détectent pas — vérifier avec
  `dig +short @8.8.8.8 debian-01.taila5effd.ts.net`. Accès externe vérifié via l'IP publique Funnel.
  **Base locale = copie de Neon (2026-09-23).** Nouveau script
  `scripts/local-dev/clone_neon_to_sqlite.py` (lecture seule côté Neon, URL passée par
  `NEON_DATABASE_URL`, jamais écrite sur disque ; schéma créé depuis les modèles du backend).
  `.local/backend-dev.sqlite` contient désormais les données Neon (5 documents, 39 exigences,
  10 correspondances, 3 utilisateurs dont `marie.lefevre@iabank.fr` / `demo1234`) ; l'ancienne base
  de démo (32 documents) est gardée dans `.local/backend-dev.demo-backup.sqlite`. Vérifié : connexion
  + documents/exigences/correspondances/utilisateurs en 200. `run-public.sh` accepte
  `EXTRA_CORS_ORIGINS` pour autoriser le domaine Vercel. **Reste :** le projet Vercel IA Bank
  n'est pas dans le compte Vercel connecté (déployé par Giang ailleurs ?) — y définir
  `NEXT_PUBLIC_BACKEND_URL=https://debian-01.taila5effd.ts.net:8443` puis redéployer.
  ⚠️ Le mot de passe Neon a été collé en clair dans une conversation : à changer (Neon → Roles).
  **Blocage backend (pour Thư, non corrigé) :** `app/services/llm_client.py` importe `requests` et
  `tiktoken`, absents de `backend/pyproject.toml` → le serveur ne démarre pas sans eux ; installés
  à la main dans `.venv-backend/` (le script `setup-backend.sh` ne les installe pas non plus).
- **2026-09-23 (choix de la base du backend local)** : variable `DB_TARGET` (`cloud` par défaut /
  `local`) pour `run-backend.sh` et `run-public.sh`, logique commune dans
  `scripts/local-dev/db-env.sh`. `cloud` lit `DATABASE_URL` dans `backend/.env` (lecture seule ;
  nécessaire car uvicorn tourne depuis la racine, où `env_file=".env"` ne trouve pas ce fichier) et
  force le driver psycopg 3 ; `local` = `.local/backend-dev.sqlite` (comportement précédent).
  `setup-backend.sh` installe désormais `psycopg[binary]`. Vérifié : `SELECT 1` OK sur les deux
  bases (Neon : 3 utilisateurs, SQLite : 4), valeur invalide refusée. ⚠️ Changement de défaut :
  `run-public.sh` expose désormais la base Neon partagée de Thư (comptes `demo1234` publics) —
  utiliser `DB_TARGET=local` pour une démo publique. Instance en cours (PID 891563) toujours sur
  SQLite jusqu'à son redémarrage. Pas de commit.
  Complément : `POST /api/requirements/extract` répondait 400 (`OPENROUTER_API_KEY not configured`)
  — même cause que `DATABASE_URL` (uvicorn lancé depuis la racine, `backend/.env` non chargé).
  `db-env.sh` charge désormais aussi `OPENROUTER_API_KEY` depuis `backend/.env` (les deux modes).
  **Bug FE corrigé :** `analyzeMappings` (`POST /api/mappings/analyze`) et `deleteDocument`
  (`DELETE /api/documents/{id}`) appelaient `apiFetch` en relatif même backend branché → requête
  envoyée au serveur Next (aucun handler MSW) au lieu du backend. Ajout de
  `analyzeMappingsInBackend` / `deleteDocumentFromBackend` (+ schémas, `DELETE` autorisé dans
  `backendFetch`), bascule `isBackendLive` comme `extractRequirements`. Typecheck OK, 165 tests OK,
  lint inchangé (17 avertissements préexistants). **Reste :** rebuild local (`run-public.sh` sans
  `SKIP_BUILD`) et redéploiement Vercel pour que le correctif soit en ligne. Non committé.

- **2026-09-23 (Claude Code — perf connexion Neon, modification `backend/` autorisée en session)** :
  la lenteur de la démo publique venait de la base, pas de Tailscale Funnel (`/health` ~0,5 s en
  local comme via Funnel, ~1 ms sur SQLite). Cause : `poolclass=NullPool` dans
  `backend/app/db/session.py` → nouvelle connexion TLS vers Neon (Singapour, RTT ~170 ms) à chaque
  requête.

  **Fait :** `NullPool` retiré (pool SQLAlchemy par défaut, `pool_pre_ping=True` conservé pour les
  connexions fermées par Neon au repos/suspension). **Exception à la règle `backend/` en lecture
  seule, accordée explicitement en session pour ce changement — ⚠️ Thư à prévenir.** Mesures (Neon) :
  `/health` 0,50 s → 0,13 s ; `/api/documents` ~0,23 s, `/api/mappings/all` ~0,32 s,
  `/api/requirements` ~0,28 s (signin + ces routes vérifiés 200). Ruff non installé dans
  `.venv-backend`, lint non lancé ; import `event` déjà inutilisé avant ce changement, laissé tel quel.

  **Reste :** chaque requête SQL coûte encore ~1 RTT vers Singapour ; pour une démo plus rapide,
  `DB_TARGET=local` (SQLite). Alternatives à Funnel étudiées (ngrok, Cloudflare Tunnel) : pas
  utiles tant que la base est le goulot.

- **2026-09-23 (Claude Code — démo publique persistante via pm2)** : pour garder `run-public.sh`
  en ligne après déconnexion SSH, pm2 installé globalement (`npm i -g pm2`, Node utilisateur, sans
  sudo) ; commandes documentées en tête de `scripts/local-dev/run-public.sh`
  (`pm2 start … --interpreter bash --kill-timeout 10000`). Vérifié sur un script factice : `pm2 stop`
  laisse le trap de nettoyage s'exécuter (retrait Funnel). Démo réelle non lancée. **Reste
  (optionnel) :** `pm2 save && pm2 startup` (sudo) pour relancer au reboot. Non committé.

- **2026-09-24 (Claude Code — demandes du Google Doc de Thư, modification `backend/` autorisée en session)** :
  2e liste du doc (dates procédures, version picker, carte régulation, historique des mappings) déjà
  faite (`59e89e0`/`00398f5`). 1re liste traitée :
  1. **Bug surlignage de la preuve (REQ-0002)** : le texte source en base est en `\r\n` (fichier
     Windows), l'extrait en `\n` → `indexOf` exact échouait. `highlightSegments`
     (`lib/evidence-match.ts`, partagé par la modale d'exigence et `document-viewer-with-highlights`)
     compare désormais tout blanc à tout blanc (regex `\s+`). Test ajouté.
  2. **Filtres Domaine + Personne en charge** sur `/regulations` et `/procedures` : composant partagé
     `document-filters.tsx` (+ test). Le filtre « Classification » désactivé (badge en attente) est
     retiré, clés i18n associées supprimées.
  3. **Historique des changements de personne en charge d'une régulation** : `PUT
     /api/documents/{id}/assignee` écrit une ligne `audit_history` (table existante, inutilisée
     jusque-là ; `event_type=ASSIGNEE_CHANGED`, `details` JSON from/to) ; nouvelle route
     `GET /api/documents/{id}/history` (`API.md`, `DATABASE_DESC.md`, test). L'onglet Historique
     fusionne ces lignes avec les décisions. MSW : non journalisé (mode mock seulement).
     Corrigé au passage : `test_each_decision_is_recorded_in_history` cassé par `9e4db8b`
     (paramètre `mapping_id` ajouté en positionnel).
  **Vérifié :** 7 tests backend, 167 tests frontend, typecheck, lint (0 erreur), check:i18n ;
  captures Playwright (backend local SQLite) : filtres, historique, surlignage REQ-0002.
  ⚠️ **Reste bloquant :** la table `audit_history` **n'existe pas sur Neon** → tant qu'elle n'est pas
  créée, changer la personne en charge renvoie 500 en `DB_TARGET=cloud`. À lancer une fois :
  `.venv-backend/bin/python .local/create_audit_history.py` (table **sans FK** : sur Neon,
  `documents.document_id` n'a ni PK ni contrainte unique, Postgres refuse la FK du modèle ;
  `DELETE /api/documents/{id}` supprime donc lui-même ces lignes).
  Base locale : EXT-EU-001 réassignée à Thu Vo pendant le test. Non committé.

- **2026-09-30 (Claude Code — mise à jour de la démo pm2)** : `git pull` (f4d639f : jobs d'extraction
  async, IDs ULID, table `extraction_jobs` — déjà présente sur Neon, aucune migration à lancer ici :
  `alembic/versions` n'est pas versionné). Nouvelle dépendance `python-ulid` ajoutée à la liste de
  `scripts/local-dev/setup-backend.sh` et installée dans `.venv-backend`. `pm2 stop ia-demo` puis
  `pm2 start ia-demo` (rebuild frontend) : front/back OK. Typecheck OK, lint 0 erreur (18 warnings).
  Non committé.
  Puis : en-tête collant (`top-bar.tsx`) passé de `z-10` à `z-20` — les boutons `relative z-10` des
  cartes (« Analyser l'impact », suppression) passaient au-dessus au défilement. Rebuild pm2 OK.
- **2026-09-30 (Hoang — Copilot, branche `feat/copilot-chat`)** : le Copilot n'est plus un
  placeholder. Portée = message du PM (pas de spec) : questions sur les procédures internes, les
  régulations, le nombre d'exigences restant à traiter, et comment traiter une exigence.
  **Backend fait côté frontend à la demande explicite de Hoang** (exception à la règle `backend/`
  en lecture seule) :
  - `POST /api/copilot/ask` (`backend/app/routers/copilot.py`, `schemas/copilot.py`, `API.md` §8) :
    tout le corpus (documents, exigences, correspondances, texte des procédures actives, ~29k tokens)
    + statistiques précalculées dans le prompt, modèle `qwen/qwen3.7-plus`, clé `CHAT_BOT_KEY`
    (`backend/.env`, exportée par `scripts/local-dev/db-env.sh`). Les preuves sont reconstruites
    côté serveur à partir des ids cités (texte source verbatim), les ids inventés sont écartés.
  - `LLMClient.call` accepte `model`/`api_key` optionnels (défauts inchangés pour le pipeline).
  - Frontend : `copilot-chat.tsx` (questions-exemples, réponse, preuves via `EvidenceCard`),
    `lib/api/copilot.ts`, clés i18n FR/EN.
  **Vérifié :** 7 tests backend, 167 tests frontend, typecheck, lint (0 erreur) ; un seul appel réel
  au modèle (réponse correcte, ~25 s). **Complété le même jour** après lecture du chatbot du projet DA
  (`D:\abiaka\DA`, même modèle qwen) : reasoning coupé pour le Copilot (`LLMClient.call(reasoning=...)`,
  défaut inchangé pour le pipeline) → ~7 s au lieu de ~25 s ; les 4 derniers échanges sont renvoyés
  comme contexte (`history`) + bouton « Nouvelle conversation » ; test `tests/test_copilot.py`.
  Rien d'autre repris de DA (SSE, stockage des conversations, vérification des chiffres par claims) :
  trop lourd pour un écran P2. **Bilingue dans une même session** : réponse dans la langue de la
  dernière question (FR↔EN à tout moment) ; `locale` de l'interface seulement si la question est
  ambiguë (« REQ-0001 ? »), consigne placée juste avant la question (en fin de prompt, l'historique
  l'emportait — mesuré) ; la conversation survit au changement FR/EN de l'interface (elle était
  perdue au remontage de `[locale]`). 3 cas vérifiés sur le vrai modèle. **Reste :** `CHAT_BOT_KEY` à définir sur l'environnement déployé.
  Écran vérifié en mode MSW (texte de page + console, capture impossible : fenêtre non dessinée).
  **Besoins du PM revérifiés** (combien d'exigences/procédures à traiter, analysées ou non, par
  domaine, par statut, conseil de résolution) : stats par exigence ET par procédure (comptage distinct),
  `suggested_changes` dans le prompt, réponses comparées aux chiffres de la base (identiques). Corrigé :
  `suggested_modifications` est une chaîne JSON sur Neon (plantait) ; une question EN avec l'interface
  FR recevait une réponse FR ; un croisement non précalculé est signalé, pas deviné ; risque × restant (non analysées +
  en attente de revue) ajouté aux stats (57 élevé / 43 moyen, identique à la base).

### 2026-12-17 — email de Francis (« Compliance application », 16/12) avant la démo client
- **Erreur LLM sur « Analyze impact »** : les logs Railway du 16/12 montrent `401 Unauthorized` d'OpenRouter
  (clé invalide/révoquée, pas un manque de crédit = 402). Clé remplacée par Hoang sur Railway.
- **marie.lefevre@iabank.fr affichait « Hoang Pham »** : donnée, pas code — `users.full_name` corrigé
  en « Marie Lefèvre » directement sur Neon (aucune route API ne modifie `full_name`).
- **Compte ADMIN pour francis.laune@abiaka.fr** : créé via `/signup` sur Vercel (mot de passe saisi par
  Hoang), rôle passé à `COMPLIANCE_ADMIN` sur Neon le 2026-12-17.
- **Re-test hébergé (2026-12-17, compte Francis)** : « Analyser l'impact » OK (3 correspondances créées,
  aucune 401 dans les logs), Copilot OK, écran Utilisateurs OK. Les 3 régulations importées par Francis le
  16/12 (extraction échouée en 401) ont été **relancées** (jobs FAILED retraités, sans suppression) :
  `32026R2446_FR` ×2 → 4 exigences chacune, `32026R2796_FR` → 25 exigences, mais **son chunk 2 échoue
  toujours** (JSON LLM tronqué vers ~37 000 caractères, 3 essais — probablement `max_tokens: 10000`
  dans `llm_client.py` trop bas pour un chunk dense). **PR #9** (`max_tokens` 10000 → 32000)
  mergée, `production` avancé à `55bcd73`, déployé sur Railway ; chunk 2 relancé : 41 exigences en 46 s,
  `32026R2796_FR` passe à 66 exigences, plus aucune erreur dans les logs.
- **`error_message` périmé sur les jobs relancés avec succès** : **PR #10** mergée dans `main`
  (`a42d460`, test inclus) ; 5 lignes `COMPLETED` nettoyées sur Neon. **Pas encore sur `production`**
  (sans effet sur la démo : ne sert qu'aux prochaines relances). Doublon `32026R2446_FR` supprimé (`01M9Z6442V2444T10642THF13J`, gardé
  `01M9Z6KQ22Z8B4EGEX7C2SZ6HQ`). Texte d'avertissement de l'écran Utilisateurs (« toute personne connectée
  peut changer le rôle ») périmé : le backend exige déjà un admin.
- **Revue complète avant démo (2026-12-17, `production` = `a42d460`)** : code au vert (FE lint + tsc +
  155 tests, BE ruff + 30 tests). Hébergé : tableau de bord ~3 s (9 régulations, 283 exigences),
  détail régulation, analyse d'impact, Copilot, FR/EN, Utilisateurs OK. **Problèmes de données
  à régler avant la démo** : (1) les « procédures » ne sont pas des procédures internes —
  `32026R2593_FR` (règlement créosote, importé le 16/12 ; **supprimé le 17/12** avec son constat) et
  `IABank_Regulation1_ACPR_…` (une régulation, toujours là) ; la vraie procédure fictive `IABank_Internal_Procedures_KYC_AML_FR_v1` n'est pas
  chargée → constats absurdes (« la procédure créosote ne couvre pas l'AML ») ; (2) régulations en
  double (`2018/1673` ×3) et titres bruts (`32024R1624_EN`, résumé « Document: … ») ; (3) régulations
  de pêche/créosote classées AML/CFT ; (4) comptes de test visibles (`map.test`, `abc@mmmm.com`).
  **Garde-fous** : une explication LLM dit « peut être interprétée comme conforme »
  (`01MA0XF3NYV6GS4VEMJFJAQNM5`) — le prompt de mapping n'interdit pas ce vocabulaire (Thư).
  Mineurs : avertissement périmé de l'écran Utilisateurs ; inscription `/signup` ouverte à tous.
- **« Copilot » → « Chatbot » (demande de Francis, connotation Microsoft)** : libellés visibles seulement,
  dans `frontend/src/messages/{fr,en}.json` (menu, titre de page, message d'erreur, nom du produit
  « Regulatory AI Chatbot » / « Regulatory Chatbot » en sidebar, barre du haut, login/signup). Inchangés
  exprès : la route `/copilot`, la route backend `/api/copilot/ask`, les noms de code/fichiers. Lint + tsc
  + 155 tests OK. **Non committé, pas encore sur `production`** (Vercel ne le verra qu'après merge).

### 2026-12-17 (2) — réponse de Francis (« RE: Compliance application », 17/12)
- **Carte des impacts « par procédure »** (demande : « sur cette procédure, que dois-je valider ? », en
  gardant la carte par régulation) : bascule « Par régulation / Par procédure » sur la carte du tableau
  de bord. Frontend seul — même réponse inversée dans `RegulationMindmap` (prop `by`), Procédure →
  Régulation → Exigence, racine = `procedure_id` + nombre de constats en attente ; procédures sans
  constat en attente masquées (même règle que les régulations entièrement traitées). Limite connue :
  la racine n'affiche que l'id de procédure (pas de `procedure_title` dans la carte, déjà le cas).
  Lint + tsc + 156 tests OK ; vérifié à l'écran sur un backend local (copie de
  `.local/backend-dev.sqlite` dans le scratchpad, schéma complété — l'original n'est pas modifié).
  **Non committé, pas encore sur `production`.**
- **« OVH API key » — corrigé le 2026-12-17** : c'était `OPENROUTER_API_KEY` dans `backend/.env` du VPS
  OVH (`51.255.193.113`, chargé par `uvicorn --env-file backend/.env` sous pm2) — l'ancienne clé (401).
  Clé de Railway (`france-bank / production`) recopiée par la CLI `railway` → ssh, sans passer en clair
  (vérifiée 200 chez OpenRouter avant écriture), sauvegarde `backend/.env.bak-20261217-135955`,
  `pm2 restart ia-backend` (env pm2 conservé : SECRET_KEY, CORS, DATABASE_URL). `CHAT_BOT_KEY` du VPS
  était déjà valide. Accès SSH par clé ajouté par Hoang (`id_ed25519_vps`).
  **Le VPS utilise déjà la même base Neon que Railway** (vérifié : 9 régulations, 283 exigences, compte
  admin de Francis, nom de Marie corrigé) et tourne sur `a42d460` comme `production` — un cron toutes les
  3 min y lance `.local/deploy-vps.sh` (mise à jour depuis `main`, à confirmer). La SQLite du VPS n'est
  plus utilisée depuis le 06/10.

### 2026-12-21 — email de Francis : vérification complète + sélecteur par procédure
- **Vérifié sans connexion** : Vercel, Railway (`/health`, base connectée) et VPS répondent ; recherche UE et
  téléchargement .docx EUR-Lex OK ; DORA (64 articles) et AMLR 2024/1624 (90 articles) extraits
  correctement par `file-extract`. Logs Railway depuis le 17/12 08:00 UTC : aucune réponse 4xx/5xx,
  aucune erreur LLM. Lint, tsc, 159 tests FE, 30 tests BE, `next build` OK.
- **Pas encore testé en ligne** : tout ce qui demande une connexion (import → extraction → analyse
  d'impact). Personne ne s'est connecté depuis le déploiement du 17/12 14:01 UTC. Existence du compte de
  démo cité par Francis à confirmer ; l'email de connexion est sensible à la casse
  (`backend/app/routers/auth.py`, comparaison exacte — à signaler à Thư).
- **Sélecteur par procédure** (demande de Francis), frontend seul : filtre « Procédure » sur
  `/regulations` (`?procedure=ID`) → régulations du même domaine (critère du backend dans
  `POST /api/mappings/analyze`) → onglet Exigences limité à cette procédure, filtre « À analyser » par
  défaut. Le filtre Analyse (Toutes / À analyser / Déjà analysées) existe aussi sans procédure. Parcours
  vérifié à l'écran sur un backend factice.
- **À savoir pour l'import** : seulement .docx/.xlsx (pas de PDF ni HTML EUR-Lex) → passer par Base de
  connaissances > télécharger en .docx. Le domaine choisi à l'import doit être celui d'une procédure
  chargée, sinon l'analyse d'impact ne trouve aucune procédure.
- **Changement de langue qui plante (signalé par Hoang, reproduit en ligne)** : Google Traduction de
  Chrome traduisait la page FR (230 balises `<font>`), React échouait ensuite sur `removeChild` → écran
  « Un problème est survenu ». Page non traduite : aucun problème. Corrigé par `translate="no"` sur
  `<html>` (`app/[locale]/layout.tsx`). Contournement avant déploiement :
  désactiver la traduction Chrome pour le site.
