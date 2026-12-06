import type { LiteraryReading } from "./literary-reading";

export const northangerAbbeyExample: LiteraryReading = {
  "title": "Northanger Abbey",
  "author": "Jane Austen",
  "question": "How does Austen present the character of Catherine Morland in this extract?",
  "questionCredit": "Classroom Paper 1 guiding question",
  "context": "The opening of Chapter 1 introduces Catherine as a child. Austen writes this extract as one continuous paragraph. In the walkthrough, Follow the reading shows the sentences discussed in each step.",
  "wholeLabel": "Whole extract",
  "singleParagraph": true,
  "sources": [
    {
      "label": "Classroom passage (PDF)",
      "url": "/examples/northanger-abbey-passage.pdf"
    }
  ],
  "credit": "Jane Austen, Northanger Abbey (1818), Chapter 1. The transcript and glossary follow the classroom passage. ChatGPT helped draft the commentary and model paragraph from the passage and the teacher’s marking notes.",
  "footnotes": "“livings” means paid positions held by clergymen. A “spinnet” is a small keyboard instrument similar to a harpsichord. “Profligacy” means immoral or reckless behavior.",
  "passages": [
    {
      "title": "Family and the idea of a heroine",
      "paragraphs": [
        "No one who had ever seen Catherine Morland in her infancy would have supposed her born to be an heroine. Her situation in life, the character of her father and mother, her own person and disposition, were all equally against her. Her father was a clergyman, without being neglected or poor, and a very respectable man, though his name was Richard—and he had never been handsome. He had a considerable independence besides two good livings, and he was not in the least addicted to locking up his daughters. Her mother was a woman of useful plain sense, with a good temper, and, what is more remarkable, with a good constitution. She had three sons before Catherine was born; and instead of dying in bringing the latter into the world, as anybody might expect, she still lived on—lived to have six children more—to see them growing up around her, and to enjoy excellent health herself. A family of ten children will be always called a fine family, where there are heads, and arms, and legs enough for the number; but the Morlands had little other right to the word, for they were in general very plain, and Catherine, for many years of her life, as plain as any."
      ]
    },
    {
      "title": "Appearance, cricket, and flowers",
      "paragraphs": [
        "She had a thin awkward figure, a sallow skin without colour, dark lank hair, and strong features; so much for her person, and not less unpropitious for heroism seemed her mind. She was fond of all boys’ play, and greatly preferred cricket not merely to dolls, but to the more heroic enjoyments of infancy, nursing a dormouse, feeding a canary-bird, or watering a rose-bush. Indeed she had no taste for a garden; and if she gathered flowers at all, it was chiefly for the pleasure of mischief, at least so it was conjectured from her always preferring those which she was forbidden to take."
      ]
    },
    {
      "title": "Schoolwork and the music-master",
      "paragraphs": [
        "Such were her propensities; her abilities were quite as extraordinary. She never could learn or understand anything before she was taught; and sometimes not even then, for she was often inattentive, and occasionally stupid. Her mother was three months in teaching her only to repeat the “Beggar’s Petition,” and after all, her next sister Sally could say it better than she did. Not that Catherine was always stupid; by no means; she learnt the fable of “The Hare and many Friends,” as quickly as any girl in England. Her mother wished her to learn music; and Catherine was sure she should like it, for she was very fond of tinkling the keys of the old forlorn spinnet, so at eight years old she began. She learnt a year and could not bear it; and Mrs. Morland, who did not insist on her daughters being accomplished in spite of incapacity or distaste, allowed her to leave off. The day which dismissed the music-master was one of the happiest of Catherine’s life."
      ]
    },
    {
      "title": "Drawings, judgments, and the green slope",
      "paragraphs": [
        "Her taste for drawing was not superior; though whenever she could obtain the outside of a letter from her mother, or seize upon any other odd piece of paper, she did what she could in that way, by drawing houses and trees, hens and chickens, all very much like one another. Writing and accounts she was taught by her father; French by her mother. Her proficiency in either was not remarkable, and she shirked her lessons in both whenever she could. What a strange unaccountable character! for with all these symptoms of profligacy at ten years old, she had neither a bad heart nor a bad temper, was seldom stubborn, scarcely ever quarrelsome, and very kind to the little ones, with few interruptions of tyranny. She was, moreover, noisy and wild, hated confinement and cleanliness, and loved nothing so well in the world as rolling down the green slope at the back of the house."
      ]
    }
  ],
  "sections": {
    "meet-catherine-morland": {
      "label": "Meet Catherine Morland",
      "phase": "Orient",
      "passage": null
    },
    "what-is-wrong-with-having-healthy-parents": {
      "label": "A heroine’s family",
      "phase": "Analyse",
      "passage": 0
    },
    "compare-cricket-with-caring-for-a-rosebush": {
      "label": "Cricket and flowers",
      "phase": "Analyse",
      "passage": 1
    },
    "test-the-verdict-on-catherine-s-lessons": {
      "label": "Catherine’s lessons",
      "phase": "Analyse",
      "passage": 2
    },
    "read-the-last-judgment-against-the-last-image": {
      "label": "The final judgment and the green slope",
      "phase": "Analyse",
      "passage": 3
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
    "prompt": "Which detail first made you question the narrator’s verdict on Catherine? What would you have called the same behavior?",
    "model": "I started to doubt the narrator when watering a rosebush counted as heroic. If I just saw a girl playing cricket, I’d probably call her energetic. The word “heroic” made me wonder who decided which games a heroine ought to play.",
    "complication": "Catherine picks the flowers she’s been told to leave alone. Does that make you like her more, like her less, or understand the narrator’s amusement a little better?"
  },
  "fields": [
    {
      "key": "contrast",
      "label": "Your claim about Catherine",
      "hint": "What does the last image help you see that the narrator’s opening verdict leaves out?"
    },
    {
      "key": "evidence",
      "label": "Two details to compare",
      "hint": "Pair a word the narrator uses to judge Catherine with something Catherine actually does."
    },
    {
      "key": "analysis",
      "label": "Your analytical paragraph",
      "hint": "Explain what the gap between the judgment and the action suggests about Catherine."
    }
  ],
  "checks": [
    "Have I distinguished what Catherine does from what the narrator calls it?",
    "Have I explained why a particular word sounds exaggerated in this situation?",
    "Does my reading leave room for both Catherine’s faults and the narrator’s affection?",
    "Does my final sentence answer the question about Catherine’s character?"
  ],
  "filename": "northanger-abbey-analysis-notes"
};
