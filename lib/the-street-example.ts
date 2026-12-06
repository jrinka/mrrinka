import type { LiteraryReading } from "./literary-reading";

export const theStreetExample: LiteraryReading = {
  "title": "The Street",
  "author": "Ann Petry",
  "question": "How does Petry use setting to convey Lutie’s experience in this extract?",
  "questionCredit": "Classroom Paper 1 guiding question",
  "context": "In the opening of the novel, Lutie Johnson stops on 116th Street to read a sign advertising rooms.",
  "wholeLabel": "Whole extract",
  "sources": [
    {
      "label": "Classroom passage (PDF)",
      "url": "/examples/the-street-passage.pdf"
    }
  ],
  "credit": "Ann Petry, The Street (1946), opening extract. The transcript follows the classroom passage and retains its six paragraphs. ChatGPT helped draft the commentary and model paragraph from the passage and the teacher’s marking notes.",
  "passages": [
    {
      "title": "The wind and the scraps along the curb",
      "paragraphs": [
        "There was a cold November wind blowing through 116th Street. It rattled the tops of garbage cans, sucked window shades out through the top of opened windows and set them flapping back against the windows; and it drove most of the people off the street in the block between Seventh and Eighth Avenues except for a few hurried pedestrians who bent double in an effort to offer the least possible exposed surface to its violent assault.",
        "It found every scrap of paper along the street—theater throwaways, announcements of dances and lodge meetings, the heavy waxed paper that loaves of bread had been wrapped in, the thinner waxed paper that had enclosed sandwiches, old envelopes, newspapers. Fingering its way along the curb, the wind set the bits of paper to dancing high in the air, so that a barrage of paper swirled into the faces of the people on the street. It even took time to rush into doorways and areaways and find chicken bones and pork-chop bones and pushed them along the curb."
      ]
    },
    {
      "title": "The walkers fight the wind",
      "paragraphs": [
        "It did everything it could to discourage the people walking along the street. It found all the dirt and dust and grime on the sidewalk and lifted it up so that the dirt got into their noses, making it difficult to breathe; the dust got into their eyes and blinded them; and the grit stung their skins. It wrapped newspaper around their feet entangling them until the people cursed deep in their throats, stamped their feet, kicked at the paper. The wind blew it back again and again until they were forced to stoop and dislodge the paper with their hands. And then the wind grabbed their hats, pried their scarves from around their necks, stuck its fingers inside their coat collars, blew their coats away from their bodies."
      ]
    },
    {
      "title": "Lutie feels the wind",
      "paragraphs": [
        "The wind lifted Lutie Johnson’s hair away from the back of her neck so that she felt suddenly naked and bald, for her hair had been resting softly and warmly against her skin. She shivered as the cold fingers of the wind touched the back of her neck, explored the sides of her head. It even blew her eyelashes away from her eyes so that her eyeballs were bathed in a rush of coldness and she had to blink in order to read the words on the sign swaying back and forth over her head."
      ]
    },
    {
      "title": "The size of the apartment and the condition of the sign",
      "paragraphs": [
        "Each time she thought she had the sign in focus, the wind pushed it away from her so that she wasn’t certain whether it said three rooms or two rooms. If it was three, why, she would go in and ask to see it, but if it said two—why, there wasn’t any point. Even with the wind twisting the sign away from her, she could see that it had been there for a long time because its original coat of white paint was streaked with rust where years of rain and snow had finally eaten the paint off down to the metal and the metal had slowly rusted, making a dark red stain like blood."
      ]
    },
    {
      "title": "What the sign says",
      "paragraphs": [
        "It was three rooms. The wind held it still for an instant in front of her and then swooped it away until it was standing at an impossible angle on the rod that suspended it from the building. She read it rapidly. Three rooms, steam heat, parquet floors, respectable tenants. Reasonable."
      ]
    }
  ],
  "sections": {
    "read-until-lutie-can-see-the-sign": {
      "label": "Read the opening",
      "phase": "Orient",
      "passage": null
    },
    "watch-what-the-wind-picks-up": {
      "label": "The scraps along the curb",
      "phase": "Analyse",
      "passage": 0
    },
    "compare-the-wind-s-actions-with-the-walkers-reactions": {
      "label": "How the walkers respond",
      "phase": "Analyse",
      "passage": 1
    },
    "follow-the-wind-from-lutie-s-neck-to-her-eyes": {
      "label": "What Lutie feels",
      "phase": "Analyse",
      "passage": 2
    },
    "why-does-the-number-of-rooms-matter": {
      "label": "Two rooms or three?",
      "phase": "Analyse",
      "passage": 3
    },
    "listen-to-the-sign-s-last-word": {
      "label": "The sign’s last word",
      "phase": "Analyse",
      "passage": 4
    },
    "build-an-analytical-response": {
      "label": "Plan a response",
      "phase": "Write",
      "passage": null
    },
    "practice-and-transfer": {
      "label": "Write and revise a paragraph",
      "phase": "Write",
      "passage": null
    }
  },
  "firstReading": {
    "prompt": "When did the wind first seem to interfere with a choice Lutie needed to make? Which words made that clear?",
    "model": "I noticed the wind at her neck, but I only understood why she stayed outside when she tried to read the number of rooms. Missing a word could change whether she even went inside to ask about the apartment.",
    "complication": "Lutie does get the information she needs. How does the sign’s blood-colored stain affect the relief of finding out there are three rooms?"
  },
  "fields": [
    {
      "key": "contrast",
      "label": "Your claim about the sign",
      "hint": "Does the last word sound reassuring, doubtful, or a bit of both to you? Why?"
    },
    {
      "key": "evidence",
      "label": "Evidence from two moments",
      "hint": "Pair a few words from the sign with an earlier detail about what Lutie feels or sees."
    },
    {
      "key": "analysis",
      "label": "Your analytical paragraph",
      "hint": "Explain how the earlier detail changes what the sign’s offer means to Lutie or to the reader."
    }
  ],
  "checks": [
    "Have I named something the weather makes Lutie do?",
    "Have I explained how a verb, sentence, or shift in viewpoint creates that effect?",
    "Have I connected a physical detail to the decision about the apartment?",
    "Does my ending distinguish reading the sign from getting the rooms?"
  ],
  "filename": "the-street-analysis-notes"
};
