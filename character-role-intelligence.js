/* =========================================
   MR SAYCO AI VIDEO ENGINE
   CHARACTER ROLE INTELLIGENCE V1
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

    const roles = [
      {
        role: "hero",
        name: "हीरो",
        keywords: ["hero", "protagonist", "नायक", "हीरो"]
      },
      {
        role: "villain",
        name: "विलेन",
        keywords: ["villain", "antagonist", "खलनायक", "विलेन", "दुश्मन"]
      },
      {
        role: "friend",
        name: "हीरो का दोस्त",
        keywords: ["friend", "दोस्त", "मित्र", "साथी"]
      },
      {
        role: "master",
        name: "गुरु",
        keywords: ["master", "teacher", "गुरु", "आचार्य"]
      },
      {
        role: "family",
        name: "परिवार",
        keywords: ["father", "mother", "पिता", "माता", "भाई", "बहन"]
      }
    ];

    const results = characters.map(character => {

      const name = character.name || character.characterName || "";

      const foundRoles = roles.filter(item =>
        item.keywords.some(keyword =>
          text.includes(keyword) &&
          text.includes(name.toLowerCase())
        )
      );

      return {
        characterName: name,
        detectedRoles: foundRoles.map(item => ({
          role: item.role,
          label: item.name
        })),
        needsReview: foundRoles.length === 0
      };

    });

    return {
      success: true,
      engine: "MR SAYCO Character Role Intelligence V1",
      totalCharacters: results.length,
      characters: results,
      requiresUserApproval: true,
      automaticChangesMade: false
    };
  }

};

window.CharacterRoleIntelligence = CharacterRoleIntelligence;
