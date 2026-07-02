# AGENTS.md — Configuration globale OpenCode

Ce dossier contient la configuration **noyau commun** chargée dans tous les projets OpenCode.
Les projets peuvent surcharger ou étendre ces éléments via leur propre `.opencode/`.

Merge : OpenCode fusionne automatiquement global + local.

## Noyau commun disponible globalement

### Agents (`@`)

| Agent | Rôle | Température | Permissions |
|---|---|---|---|
| `@code-reviewer` | Revue de code (sécurité, perf, maintenabilité) | 0.2 | read: allow, edit: deny, bash: allow |
| `@docs-writer` | Génération et maintenance de documentation | 0.3 | read/edit/bash: allow |
| `@refactor-assistant` | Planification et exécution de refactoring | 0.2 | read/edit/bash: allow |
| `@release-prep` | Préparation de releases (changelog, version bump) | 0.3 | read: allow, edit: ask, bash: allow |
| `@test-scaffolder` | Génération de tests | 0.3 | read/edit/bash: allow |
| `@sdlc-orchestrator` | Navigation dans le cycle SDLC | 0.3 | read/edit/bash: allow |
| `@session-archive` | Archivage résumé de session | 0.2 | read/edit/bash: allow |

### Commandes (`/`)

| Commande | Rôle |
|---|---|
| `/commit` | Commit en conventional commits |
| `/docs` | Génère/met à jour la documentation |
| `/pr-review` | Revue de branche avant PR |
| `/refactor` | Plan de refactoring |
| `/release` | Prépare une release |
| `/review` | Revue de code |
| `/test` | Génère des tests |
| `/sdlc` | Diagnostique et navigue dans le SDLC |
| `/archive` | Archive la session |

### Skills (auto-découverts)

| Skill | Quand le charger |
|---|---|
| `code-reviewer` | Revue de code |
| `docs-writer` | Documentation technique |
| `git-hygiene` | Commits conventionnels, nettoyage git |
| `refactor-assistant` | Restructuration de code |
| `release-prep` | Préparation de release |
| `sdlc-orchestrator` | Orchestration SDLC |
| `session-archive` | Archivage structuré |
| `session-transcript` | Formatage de transcripts |
| `test-scaffolder` | Génération de tests |

### Modes TUI

| Mode | Keybind | Rôle |
|---|---|---|
| `debug` | `ctrl+d` | Investigation de bugs |
| `architect` | `ctrl+a` | Exploration architecture |
| `security-audit` | `ctrl+s` | Scan vulnérabilités |

### Outils custom

| Tool | Commande |
|---|---|
| `check-ci` | `npm run lint && npm run typecheck && npm run test` |
| `find-todos` | Scan TODO/FIXME/HACK/XXX |
| `diff-summary` | Résumé du git diff |

### Plugins

| Plugin | Rôle |
|---|---|
| `env-protection.js` | Bloque l'accès aux `.env` |
| `session-capture.js` | Capture temps réel des sessions |

### Thème

| Thème | Fichier |
|---|---|
| `midnight` | `~/.config/opencode/themes/midnight.json` |

## Notes

- Modifier un fichier ici l'applique à **tous les projets** sans duplication
- Les projets peuvent ajouter leurs propres agents/commands/skills dans leur `.opencode/` — le merge est automatique
- Pour voir la liste complète des agents : `opencode agent list`
- Provider modèle : Ollama avec `kimi-k2.5:cloud` (configuré dans `opencode.json`)
