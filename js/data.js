/* ==========================================================================
   PORTFOLIO DATA — ARELLNOX (GAMEPLAY AI PROGRAMMER)
   ========================================================================== */

const PORTFOLIO_DATA = {
  profile: {
    alias: "ARELLNOX",
    role: "Gameplay AI Programmer",
    stack: "C++ / C# — Unreal Engine & Unity",
    email: "arellnox.dev@proton.me",
    github: "https://github.com/Arellnox",
    itch: "https://itch.io"
  },

  filters: [
    { id: "all", label: { en: "[ALL_FILES (05)]", fr: "[TOUS_DOSSIERS (05)]" } },
    { id: "ai", label: { en: "[AI_SYSTEMS]", fr: "[SYSTEMES_IA]" } },
    { id: "horror", label: { en: "[HORROR_GAMEPLAY]", fr: "[HORREUR_GAMEPLAY]" } },
    { id: "shaders", label: { en: "[SHADERS_TECH]", fr: "[SHADERS_TECH]" } }
  ],

  projects: [
    {
      key: "arithmophobia",
      code: "CASE_#01 // ARITHMOPHOBIA",
      tagLabel: "HORROR / AI",
      engineBadge: "UNITY / C#",
      categories: ["horror", "ai"],
      canvasId: "card-canvas-1",
      canvasTag: "[DEBUG: FRUSTUM_CULLING]",
      repoUrl: "https://github.com/Arellnox/Arithmophobia",
      title: {
        en: "Arithmophobia — Reverse Stalker Horror AI",
        fr: "Arithmophobia — IA Horreur Traque Inversée"
      },
      summary: {
        en: "Atmospheric horror project built around visual tension, line-of-sight / camera frustum rules, and reactive stalker behavior.",
        fr: "Projet d'horreur centré sur la tension visuelle, les règles de ligne de vue / frustum caméra et un comportement de traque réactif."
      },
      tech: ["C#", "Unity", "Line of Sight", "Gameplay AI"],
      reportEngine: "UNITY / C# — HORROR GAMEPLAY",
      problem: {
        en: "Maintain psychological tension and avoid cheap or predictable stalker movement when the player looks around or breaks line of sight.",
        fr: "Maintenir une tension constante et éviter les déplacements prévisibles ou injustes lorsque le joueur tourne la caméra ou coupe la ligne de vue."
      },
      architecture: {
        en: "State-driven behavior split between observation checks, visibility validation, and movement/tension reactions so tuning feel stays clean.",
        fr: "Logique d'états séparant vérification de visibilité, évaluation de la situation et réactions de mouvement/tension pour itérer facilement sur le game feel."
      },
      optimization: {
        en: "Controlled visibility check cadence and clean state transitions to keep frame pacing steady without redundant per-frame overhead.",
        fr: "Cadencement maîtrisé des tests de visibilité et transitions d'états claires pour garder un frame time stable."
      },
      codeExcerpt: `// Visibility & stalk state evaluation (C#)\nif (HasLineOfSight && IsInCameraFrustum) {\n  UpdateStalkBehavior(Time.deltaTime);\n} else {\n  HoldPositionOrIdle();\n}`
    },
    {
      key: "hero-quest",
      code: "CASE_#02 // HERO_QUEST",
      tagLabel: "GAMEPLAY AI",
      engineBadge: "GAMEPLAY / AI",
      categories: ["ai"],
      canvasId: "card-canvas-2",
      canvasTag: "[DEBUG: STATE_DECISION]",
      repoUrl: "https://github.com/Morgane-Prevost/Hero-Quest-Project",
      title: {
        en: "Hero Quest Project — Gameplay & AI Systems",
        fr: "Hero Quest Project — Systèmes Gameplay & IA"
      },
      summary: {
        en: "Collaborative gameplay project focusing on structured entity behaviors, interaction flow, and maintainable team code.",
        fr: "Projet collaboratif axé sur des comportements d'entités structurés, la réactivité gameplay et un code maintenable en équipe."
      },
      tech: ["Gameplay AI", "State Logic", "Team Workflow", "Git"],
      reportEngine: "GAMEPLAY SYSTEMS & AI ARCHITECTURE",
      problem: {
        en: "Keep entity behaviors and gameplay interactions readable and extensible while collaborating with teammates on evolving features.",
        fr: "Garder les comportements d'entités et interactions lisibles et évolutifs tout en avançant en équipe sur de nouvelles features."
      },
      architecture: {
        en: "Modular separation between gameplay states, action triggers, and entity data so new behaviors can plug in without breaking existing loops.",
        fr: "Découplage modulaire entre états de jeu, déclencheurs d'actions et données d'entités pour ajouter des comportements sans casser l'existant."
      },
      optimization: {
        en: "Clear responsibilities across classes and predictable state transitions to simplify debugging during playtests.",
        fr: "Répartition claire des responsabilités et transitions prévisibles pour accélérer le debug en playtest."
      },
      codeExcerpt: `// Modular gameplay state transition\nvoid EvaluateState(float deltaTime) {\n  AIState nextState = ResolveNextState();\n  if (nextState != currentState) {\n    TransitionTo(nextState);\n  }\n}`
    },
    {
      key: "gstudio",
      code: "CASE_#03 // GSTUDIO",
      tagLabel: "SHADERS / ENV",
      engineBadge: "TECH / SHADERS",
      categories: ["shaders", "ai"],
      canvasId: "card-canvas-3",
      canvasTag: "[DEBUG: ENV_FOG_PASS]",
      repoUrl: "https://github.com/Gportet/GStudio",
      title: {
        en: "GStudio — Terrain, Fog & Environment Pipeline",
        fr: "GStudio — Pipeline Terrain, Brouillard & Environnement"
      },
      summary: {
        en: "Environment and shader work combining procedural terrain, altitude fog, and atmospheric depth for stronger visual readability.",
        fr: "Travail environnement et shaders combinant terrain procédural, brouillard d'altitude et profondeur atmosphérique pour la lisibilité."
      },
      tech: ["HLSL / Shaders", "Procedural Env", "Altitude Fog", "Git"],
      reportEngine: "ENVIRONMENT & SHADER PIPELINE",
      problem: {
        en: "Shape atmosphere, elevation cues, and depth across a procedural environment without heavy rendering costs.",
        fr: "Sculpter l'ambiance, le relief et la profondeur sur un environnement procédural sans alourdir le rendu."
      },
      architecture: {
        en: "Layered environment pass pairing terrain generation with height/distance fog parameters exposed for fast art and level tuning.",
        fr: "Passe environnementale couplant génération de terrain et paramètres de brouillard d'altitude/distance exposés pour un réglage rapide."
      },
      optimization: {
        en: "Shader math grouped cleanly with adjustable parameters to iterate on mood and visibility without heavy scene rebuilds.",
        fr: "Calculs shader regroupés et paramètres exposés pour itérer vite sur l'ambiance et la visibilité."
      },
      codeExcerpt: `// Altitude & depth attenuation helper\nfloat factor = saturate((maxHeight - worldPos.y) / falloff);\nfloat fogAmount = saturate((1.0 - exp(-dist * density)) * factor);`
    },
    {
      key: "runner-sfml",
      code: "CASE_#04 // RUNNER_SFML",
      tagLabel: "C++ / SFML",
      engineBadge: "C++ / SFML",
      categories: ["ai", "shaders"],
      canvasId: "card-canvas-1",
      canvasTag: "[DEBUG: LOOP_TIMING]",
      repoUrl: "https://github.com/Arellnox/Runner_Sfml",
      title: {
        en: "Runner SFML — Low-Level Game Loop & Obstacles",
        fr: "Runner SFML — Boucle de Jeu Bas Niveau & Obstacles"
      },
      summary: {
        en: "C++ / SFML runner built from scratch to master delta-time movement, collision checks, spawners, and escalading pace.",
        fr: "Runner en C++ / SFML codé de zéro pour maîtriser le delta-time, les collisions, le spawn d'obstacles et la montée de rythme."
      },
      tech: ["C++", "SFML", "Game Loop", "Collision & Spawn"],
      reportEngine: "C++ / SFML — CORE SYSTEMS",
      problem: {
        en: "Keep obstacle spawning, movement physics, and difficulty scaling consistent regardless of frame variations.",
        fr: "Garder le spawn d'obstacles, la physique de déplacement et la montée de difficulté régulières malgré les variations de framerate."
      },
      architecture: {
        en: "Clean separation between fixed/delta update logic, entity pooling/spawning rules, and SFML rendering.",
        fr: "Séparation claire entre logique d'update, règles de spawn/collisions et rendu SFML."
      },
      optimization: {
        en: "Lightweight C++ structures and early bounds culling for off-screen entities to keep memory and update loops tight.",
        fr: "Structures C++ légères et suppression/culled des entités hors champ pour garder une boucle légère."
      },
      codeExcerpt: `// Frame-rate independent step in C++ / SFML\nvoid Update(float dt) {\n  speed += acceleration * dt;\n  UpdateObstacles(dt, speed);\n}`
    },
    {
      key: "zenirox-shmup",
      code: "CASE_#05 // ZENIROX_SHMUP",
      tagLabel: "C++ / SFML",
      engineBadge: "C++ / SFML",
      categories: ["ai"],
      canvasId: "card-canvas-2",
      canvasTag: "[DEBUG: ENEMY_PATTERNS]",
      repoUrl: "https://github.com/Arellnox/ZENIROX_SHOOT_THEM_UP_sfml",
      title: {
        en: "ZENIROX — Shoot 'Em Up Patterns & Wave Logic",
        fr: "ZENIROX — Patterns Ennemis & Logique de Vagues"
      },
      summary: {
        en: "Shoot 'em up in C++ / SFML focused on enemy wave choreography, movement patterns, projectiles, and combat responsiveness.",
        fr: "Shoot 'em up en C++ / SFML axé sur la chorégraphie des vagues ennemies, les patterns de déplacement, les tirs et la réactivité."
      },
      tech: ["C++", "SFML", "Enemy Patterns", "Combat Systems"],
      reportEngine: "C++ / SFML — ENEMY & COMBAT LOGIC",
      problem: {
        en: "Coordinate multiple enemy behaviors, projectile paths, and wave pacing cleanly in a custom C++ framework.",
        fr: "Coordonner plusieurs comportements ennemis, trajectoires de projectiles et vagues dans une base C++ maison."
      },
      architecture: {
        en: "Data-driven wave/pattern steps paired with reusable enemy movement and firing behaviors.",
        fr: "Séquences de vagues/patterns découpées avec des comportements de déplacement et de tir réutilisables."
      },
      optimization: {
        en: "Centralized entity lifetime management and clean collision checks to avoid leaks or stray projectiles.",
        fr: "Gestion centralisée du cycle de vie des entités et collisions propres pour éviter tout résidu en boucle."
      },
      codeExcerpt: `// Pattern step execution (C++ / SFML)\nvoid Enemy::UpdatePattern(float dt) {\n  patternTimer += dt;\n  ApplyTrajectory(patternTimer);\n}`
    }
  ],

  stackColumns: [
    {
      tone: "slate",
      kicker: "[01 // ENGINES_&_CORE]",
      kickerColor: "var(--accent-eucalyptus)",
      badge: "RUNTIME",
      items: [
        { name: "Unreal Engine 5.7 / 5.8", meta: "C++ / BP", metaColor: "var(--accent-eucalyptus)" },
        { name: "Unity Engine (URP)", meta: "C# / HLSL", metaColor: "var(--accent-eucalyptus)" },
        { name: "C++ / C#", meta: "Memory & OOP", metaColor: "var(--text-cool)" },
        { name: "Python & HLSL", meta: "Tools / Shaders", metaColor: "var(--text-cool)" }
      ]
    },
    {
      tone: "purple",
      kicker: "[02 // AI_ARCHITECTURES]",
      kickerColor: "var(--accent-mauve)",
      badge: "BEHAVIOR",
      items: [
        { name: "Behavior Trees & FSM", meta: "Decision", metaColor: "var(--accent-mauve)" },
        { name: "EQS & Spatial Queries", meta: "Tactical", metaColor: "var(--accent-mauve)" },
        { name: "Perception & LOS", meta: "Sensory", metaColor: "var(--accent-mauve)" },
        { name: "NavMesh & Pathfinding", meta: "Navigation", metaColor: "var(--accent-mauve)" }
      ]
    },
    {
      tone: "slate",
      kicker: "[03 // DEV_PIPELINE]",
      kickerColor: "var(--accent-eucalyptus)",
      badge: "WORKFLOW",
      items: [
        { name: "JetBrains Rider", meta: "Primary IDE", metaColor: "var(--text-cool)" },
        { name: "Visual Studio 2022", meta: "C++ Debugging", metaColor: "var(--text-cool)" },
        { name: "Git / Git LFS", meta: "Version Control", metaColor: "var(--accent-eucalyptus)" },
        { name: "Perforce (Helix Core)", meta: "Unreal Pipeline", metaColor: "var(--accent-eucalyptus)" }
      ]
    }
  ]
};