import type { LiteraryReading } from "./literary-reading";

export const northangerAbbeyExample: LiteraryReading = {
  "title": "Northanger Abbey",
  "author": "Jane Austen",
  "question": "How does Austen present the character of Catherine Morland in this extract?",
  "questionCredit": "Classroom Paper 1 guiding question",
  "context": "Austen introduces Catherine Morland as a child in one long paragraph. In the walkthrough, choose “Follow the reading” to see the sentences for each step.",
  "wholeLabel": "Whole extract",
  "singleParagraph": true,
  "sources": [
    {
      "label": "Classroom passage (PDF)",
      "url": "/examples/northanger-abbey-passage.pdf"
    }
  ],
  "credit": "Jane Austen, Northanger Abbey (1818), Chapter 1. The passage and glossary come from the classroom exam. ChatGPT helped draft the commentary and model paragraph using the passage and the teacher’s marking notes.",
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
      "label": "Catherine’s parents",
      "phase": "Analyse",
      "passage": 0
    },
    "compare-cricket-with-caring-for-a-rosebush": {
      "label": "Cricket and flowers",
      "phase": "Analyse",
      "passage": 1
    },
    "test-the-verdict-on-catherine-s-lessons": {
      "label": "What Catherine learns",
      "phase": "Analyse",
      "passage": 2
    },
    "read-the-last-judgment-against-the-last-image": {
      "label": "Catherine and the younger children",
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
    "prompt": "Look at the last sentence. Which words does the narrator use to describe Catherine? What word would you choose for the girl rolling down the hill?",
    "model": "I’d call Catherine lively. The narrator calls her “noisy and wild,” but when I picture her rolling down the hill, I wonder why a heroine shouldn’t have that much fun.",
    "complication": "Catherine also “hated confinement and cleanliness.” Does that detail change your view of her, or does it tell you more about what the narrator expects?"
  },
  "fields": [
    {
      "key": "contrast",
      "label": "Your claim about Catherine",
      "hint": "How do you see Catherine after reading the last few sentences?"
    },
    {
      "key": "evidence",
      "label": "Two details to compare",
      "hint": "Choose a word the narrator uses to judge Catherine and something she does near the end."
    },
    {
      "key": "analysis",
      "label": "Your paragraph",
      "hint": "Explain why the narrator’s word seems fair or too harsh when you look at Catherine’s behavior."
    }
  ],
  "checks": [
    "Have I shown what Catherine does and how the narrator describes it?",
    "Have I explained why one word sounds exaggerated here?",
    "Have I considered a detail that might make someone judge Catherine differently?",
    "Does my last sentence explain how Austen presents Catherine?"
  ],
  "filename": "northanger-abbey-analysis-notes"
};
