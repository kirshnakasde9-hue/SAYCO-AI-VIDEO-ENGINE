

/* =========================================
   MR SAYCO AI VIDEO ENGINE
   CHARACTER ROLE INTELLIGENCE V2
========================================= */

const CharacterRoleIntelligence = {

  analyze(story, characters = []) {

    if (!story || !story.trim()) {
      return {
        success: false,
        error: "कहानी उपलब्ध नहीं है।"
      };
    }

    const text = story.toLowerCase();

    const sentences = text
      .split(/[।.!?\n]+/)
      .map(sentence => sentence.trim())
      .filter(Boolean);

    const roles = [
      {
        role: "hero",
        name: "हीरो",
        keywords: [
          "hero", "protagonist", "नायक",
          "हीरो", "मुख्य किरदार", "मुख्य पात्र"
        ]
      },
      {
        role: "villain",
        name: "विलेन",
        keywords: [
          "villain", "antagonist", "खलनायक",
          "विलेन", "दुश्मन", "शत्रु"
        ]
      },
      {
        role: "friend",
        name: "हीरो का दोस्त",
        keywords: [
          "friend", "दोस्त", "मित्र",
          "साथी", "सहयोगी"
        ]
      },
      {
        role: "master",
        name: "गुरु",
        keywords: [
          "master", "teacher", "गुरु",
          "आचार्य", "शिक्षक", "उस्ताद"
        ]
      },
      {
        role: "family",
        name: "परिवार",
        keywords: [
          "father", "mother", "पिता",
          "माता", "मां", "भाई", "बहन",
          "परिवार", "बेटा", "बेटी"
        ]
      }
    ];

    const results = characters.map(character => {

      const name = (
        character.name ||
        character.characterName ||
        ""
      ).trim();

      if (!name) {
        return {
          characterName: "",
          detectedRoles: [],
          needsReview: true,
          reason: "पात्र का नाम उपलब्ध नहीं है।"
        };
      }

      const matchingSentences = sentences.filter(
        sentence => sentence.includes(name.toLowerCase())
      );

      const foundRoles = roles.filter(item =>
        matchingSentences.some(sentence =>
          item.keywords.some(keyword =>
            sentence.includes(keyword)
          )
        )
      );

      return {
        characterName: name,

        detectedRoles: foundRoles.map(item => ({
          role: item.role,
          label: item.name
        })),

        needsReview: foundRoles.length === 0,

        reason: foundRoles.length === 0
          ? "भूमिका स्पष्ट नहीं मिली। समीक्षा आवश्यक है।"
          : "कहानी के वाक्यों से भूमिका के संकेत मिले हैं।"
      };

    });

    return {
      success: true,
      engine: "MR SAYCO Character Role Intelligence V2",
      totalCharacters: results.length,
      characters: results,
      requiresUserApproval: true,
      automaticChangesMade: false
    };

  }

};

window.CharacterRoleIntelligence = CharacterRoleIntelligence;
