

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
