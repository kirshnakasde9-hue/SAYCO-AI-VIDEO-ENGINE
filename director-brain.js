

/* =====================================
   MR SAYCO AI VIDEO ENGINE
   DIRECTOR BRAIN - CORE V1
===================================== */

(function (global) {
  "use strict";

  const DirectorBrain = {

    version: "1.0.0",

    analyzeStory(story) {
      if (typeof story !== "string" || !story.trim()) {
        return {
          success: false,
          error: "कहानी खाली है।"
        };
      }

      const cleanStory = story
        .replace(/\s+/g, " ")
        .trim();

      const sentences = cleanStory
        .split(/(?<=[.!?।])\s+/)
        .filter(Boolean);

      return {
        success: true,

        story: cleanStory,

        analysis: {
          totalCharacters: cleanStory.length,
          totalSentences: sentences.length,

          beginning: sentences[0] || "",

          middle: sentences.length > 2
            ? sentences.slice(1, -1)
            : [],

          ending: sentences.length > 1
            ? sentences[sentences.length - 1]
            : "",

          scenes: sentences.map((sentence, index) => ({
            sceneNumber: index + 1,
            storyPart: sentence,
            status: "pending"
          }))
        },

        qualityCheck: {
          storyPresent: true,
          scenesCreated: sentences.length > 0,
          needsDeepAnalysis: true
        }
      };
    }
  };

  global.MRSaycoDirectorBrain = DirectorBrain;

})(globalThis);

/* =====================================
   STORY UNDERSTANDING AI - V1
===================================== */

(function (global) {
  "use strict";

  const brain = global.MRSaycoDirectorBrain;

  if (!brain) {
    console.error("Director Brain नहीं मिला।");
    return;
  }

  brain.analyzeStructure = function (story) {

    const result = brain.analyzeStory(story);

    if (!result.success) {
      return result;
    }

    const scenes = result.analysis.scenes;

    return {
      success: true,

      storyStructure: {
        opening: scenes[0]?.storyPart || "",

        development: scenes.length > 2
          ? scenes.slice(1, -1).map(s => s.storyPart)
          : [],

        conclusion: scenes.length > 1
          ? scenes[scenes.length - 1].storyPart
          : "",

        totalEvents: scenes.length
      },

      checks: {
        hasOpening: scenes.length > 0,
        hasDevelopment: scenes.length > 2,
        hasConclusion: scenes.length > 1,
        requiresDirectorReview: true
      }
    };
  };

})(globalThis);

/* =====================================
   CHARACTER INTELLIGENCE - V1
===================================== */

(function (global) {
  "use strict";

  const brain = global.MRSaycoDirectorBrain;

  if (!brain) {
    console.error("Director Brain नहीं मिला।");
    return;
  }

  brain.analyzeCharacters = function (characters) {

    if (!Array.isArray(characters)) {
      return {
        success: false,
        error: "पात्रों की सूची सही नहीं है।"
      };
    }

    const results = characters.map((character, index) => {

      const name = String(character.name || "").trim();

      return {
        characterNumber: index + 1,
        name: name || "अज्ञात पात्र",

        identity: {
          age: character.age || "",
          hair: character.hair || "",
          outfit: character.outfit || "",
          role: character.role || "",
          power: character.power || "",
          voice: character.voice || ""
        },

        locks: {
          face: Boolean(character.lockFace),
          hair: Boolean(character.lockHair),
          outfit: Boolean(character.lockOutfit),
          identity: Boolean(character.lockIdentity)
        },

        checks: {
          hasName: Boolean(name),
          hasRole: Boolean(character.role),
          hasIdentityDetails: Boolean(
            character.hair || character.outfit
          )
        }
      };
    });

    return {
      success: true,

      totalCharacters: results.length,

      characters: results,

      qualityCheck: {
        missingNames: results.filter(
          c => !c.checks.hasName
        ).length,

        missingRoles: results.filter(
          c => !c.checks.hasRole
        ).length,

        requiresIdentityReview: true
      }
    };
  };

})(globalThis);

/* =====================================
   SCENE INTELLIGENCE - V1
===================================== */

(function (global) {
  "use strict";

  const brain = global.MRSaycoDirectorBrain;

  if (!brain) {
    console.error("Director Brain नहीं मिला।");
    return;
  }

  brain.analyzeScenes = function (scenes) {

    if (!Array.isArray(scenes)) {
      return {
        success: false,
        error: "सीन की सूची सही नहीं है।"
      };
    }

    const results = scenes.map((scene, index) => {

      const location = String(scene.location || "").trim();
      const action = String(scene.action || "").trim();

      return {
        sceneNumber: index + 1,

        location: location || "अज्ञात लोकेशन",

        action: action || "एक्शन उपलब्ध नहीं",

        characters: Array.isArray(scene.characters)
          ? scene.characters
          : [],

        camera: scene.camera || "निर्धारित नहीं",

        duration: scene.duration || null,

        checks: {
          hasLocation: Boolean(location),
          hasAction: Boolean(action),
          hasCharacters:
            Array.isArray(scene.characters) &&
            scene.characters.length > 0,
          hasCamera: Boolean(scene.camera),
          hasDuration: Boolean(scene.duration)
        }
      };
    });

    return {
      success: true,

      totalScenes: results.length,

      scenes: results,

      qualityCheck: {
        missingLocations: results.filter(
          s => !s.checks.hasLocation
        ).length,

        missingActions: results.filter(
          s => !s.checks.hasAction
        ).length,

        missingCharacters: results.filter(
          s => !s.checks.hasCharacters
        ).length,

        requiresContinuityReview: true
      }
    };
  };

})(globalThis);

