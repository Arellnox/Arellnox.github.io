/* ==========================================================================
   PORTFOLIO DATA — ARELLNOX (GAMEPLAY AI PROGRAMMER)
   ========================================================================== */

const PORTFOLIO_DATA = {
  profile: {
    alias: "JANELLE GRUMIAUX-KAPAHOU KENMOE",
    role: "Gameplay AI Programmer",
    stackSummary: "C++ / C# — Unreal Engine & Unity",
    status: "OPEN TO INTERNSHIP / ALTERNANCE",
    location: "Paris, FR",
    email: "janelleroxane@proton.me",
    links: {
      github: "https://github.com/Arellnox",
      itch: "https://arellnox.itch.io",
      linkedin: "https://www.linkedin.com/in/janelle-grumiaux-kapahou-kenmoe-33910829b/"
    }
  },

  filters: [
    { id: "all", label: "ALL_LOGS" },
    { id: "ai", label: "GAMEPLAY_AI" },
    { id: "horror", label: "HORROR_JAM" },
    { id: "shaders", label: "SHADERS_ENV" }
  ],

  projects: [
    {
      id: "asylum-mannequin-ai",
      code: "INCIDENT_01 // UNITY_JAM",
      title: "Asylum Stalker — Reverse Weeping Angel AI",
      category: "horror",
      year: "2026",
      engine: "Unity (C#)",
      summary:
        "Game jam d'horreur en milieu asilaire : un mannequin traqueur qui fige sous le regard du joueur et progresse dès que la ligne de vue ou le cône caméra est rompu.",
      preview: {
        type: "placeholder", // Remplace par "video" ou "image" quand tu as tes assets
        src: "assets/previews/asylum-ai.webm",
        caption: "[DEBUG_CAM] LOS / FRUSTUM CHECK ACTIVE"
      },
      tech: ["C#", "Unity", "AI State Machine", "Line of Sight", "Git"],
      links: {
        itch: "https://arellnox.itch.io/arithmophobia",
        repo: "https://github.com/Arellnox/Arithmophobia"
      },
      details: {
        problem:
          "Éviter que le mannequin ne triche quand le joueur regarde à travers une ouverture ou tourne la caméra trop vite, tout en gardant des déplacements crédibles dans des couloirs étroits.",
        architecture:
          "Machine d'états dédiée (Frozen, Stalking, Repositioning) combinant tests de visibilité caméra/frustum, raycasts d'occlusion et gestion de proximité pour maintenir la tension sans frustration.",
        optimization:
          "Fréquence de vérification de ligne de vue cadencée et réutilisation des requêtes de navigation pour garder un framerate stable même avec plusieurs entités actives."
      }
    },
    {
      id: "tactical-gameplay-ai",
      code: "SYS_02 // AI_ARCHITECTURE",
      title: "Modular Gameplay AI & Decision Framework",
      category: "ai",
      year: "2026",
      engine: "Unreal Engine 5.7/5.8 (C++) & Unity (C#)",
      summary:
        "Architecture d'IA orientée gameplay : évaluation de contexte, transitions d'états lisibles, détection sensorielle et comportements modulaires réutilisables.",
      preview: {
        type: "placeholder",
        src: "assets/previews/ai-framework.webm",
        caption: "[AI_BRAIN] UTILITY / STATE TRANSITIONS"
      },
      tech: ["C++", "Unreal Engine", "C#", "Unity", "Behavior / State Logic", "Perforce"],
      links: {
        repo: "https://github.com/Arellnox"
      },
      details: {
        problem:
          "Les comportements codés en dur dans les classes d'entités deviennent vite rigides et difficiles à débugger dès qu'on ajoute de nouveaux stimuli ou conditions.",
        architecture:
          "Découplage entre capteurs (vision, bruit, menace), couche de décision et exécution d'actions, avec un affichage de debug clair pour inspecter la décision courante en direct.",
        optimization:
          "Séparation des évaluations coûteuses et des ticks de mouvement, avec des structures de données simples et prévisibles."
      }
    },
    {
      id: "procedural-terrain-fog-hlsl",
      code: "ENV_03 // URP_HLSL",
      title: "Procedural Terrain, Cloud Ceiling & Altitude Fog",
      category: "shaders",
      year: "2026",
      engine: "Unity URP (HLSL)",
      summary:
        "Pipeline environnemental en Unity URP avec terrain procédural, plafond nuageux et brouillard d'altitude custom en HLSL pour ancrer la profondeur et l'ambiance.",
      preview: {
        type: "placeholder",
        src: "assets/previews/terrain-fog.webm",
        caption: "[SHADER_PASS] ALTITUDE FOG + CLOUD LAYER"
      },
      tech: ["HLSL", "Unity URP", "Shader Graph", "Procedural Gen", "Git LFS"],
      links: {
        repo: "https://github.com/Arellnox"
      },
      details: {
        problem:
          "Donner de la lisibilité spatiale et une atmosphère marquée à un terrain procédural sans alourdir le rendu par des volumes lourds.",
        architecture:
          "Combinaison de génération procédurale de relief et de shaders HLSL gérant l'atténuation selon l'altitude et la couche nuageuse.",
        optimization:
          "Calculs groupés côté shader et paramètres exposés proprement pour itérer vite sur l'ambiance sans recompiler toute la scène."
      }
    }
  ],

  stackGroups: [
    {
      title: "ENGINES & LANGUAGES",
      items: ["Unreal Engine 5.7 / 5.8 (C++)", "Unity (C#, URP, HLSL)", "Python", "C / C++"]
    },
    {
      title: "GAMEPLAY AI & SYSTEMS",
      items: ["State & Decision Logic", "Perception & Line of Sight", "Navigation & Spatial Queries", "Gameplay Debugging"]
    },
    {
      title: "TOOLS & VERSION CONTROL",
      items: ["JetBrains Rider", "Visual Studio", "VS Code", "Git / Git LFS & Perforce"]
    }
  ]
};