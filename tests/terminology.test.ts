import test from 'node:test';
import assert from 'node:assert/strict';
import banks from '../lib/analysis-reference.json';
import {terms,termsForCategory,matchesTerm} from '../lib/terminology';
import {flashcardTerms} from '../lib/term-flashcards';
import {changeExercises} from '../lib/what-changes';
test('unified reference retains every source reading without duplicate canonical IDs',()=>{
 assert.equal(new Set(terms.map(t=>t.id)).size,terms.length);
 assert.equal(terms.reduce((n,t)=>n+t.readings.length,0),banks.reduce((n,b)=>n+b.groups.reduce((s,g)=>s+g.entries.length,0),0));
 assert.equal(terms.find(t=>t.id==='juxtaposition')?.readings.length,2);
 assert.equal(terms.find(t=>t.id==='juxtaposition')?.aliases.length,2);
});
test('search supports descriptions, not only term names',()=>{
 assert.ok(matchesTerm(terms.find(t=>t.id==='anchorage')!,'text explaining an image'));
 assert.ok(!matchesTerm(terms.find(t=>t.id==='anchorage')!,'alliteration'));
});
test('every exercise vocabulary link resolves to a canonical entry',()=>{
 for(const e of changeExercises)for(const id of e.terms)assert.ok(terms.some(t=>t.id===id),`${e.id}: ${id}`);
});

test('structure and image filters prioritize the relevant meaning without removing the other', () => {
  for (const id of ['contrast', 'pattern-repetition']) {
    const literary = termsForCategory('structure').find(term => term.id === id)!;
    const visual = termsForCategory('images').find(term => term.id === id)!;
    assert.deepEqual(literary.readings.map(r => r.context), ['Language & literature', 'Visual texts']);
    assert.deepEqual(visual.readings, [...literary.readings].reverse());
    assert.deepEqual(termsForCategory('all').find(term => term.id === id)?.readings, literary.readings);
    for (const course of ['literature', 'language-literature'] as const) {
      for (const focus of ['structure', 'images'] as const) {
        const deck = flashcardTerms(course, focus);
        const cards = deck.filter(term => term.id === id);
        assert.equal(cards.length, 1);
        assert.equal(cards[0].readings[0].category, focus);
        assert.equal(cards[0].readings.length, 2);
      }
    }
  }
});

test('stereotype and archetype are separate terms and old bookmarks still resolve', () => {
  const stereotype = terms.find(t => t.id === 'stereotype')!;
  const archetype = terms.find(t => t.id === 'archetype')!;
  assert.match(stereotype.readings[0].definition, /group/);
  assert.match(archetype.readings[0].definition, /across different works/);
  for (const hash of ['stereotype-archetype', 'bank-1-stereotype-archetype']) {
    assert.deepEqual(terms.filter(t => t.aliases.includes(hash)), [stereotype]);
  }
  for (const course of ['literature', 'language-literature'] as const) {
    const deck = flashcardTerms(course);
    assert.ok(deck.includes(archetype) && deck.includes(stereotype));
  }
});

test('search can retrieve the examples used in lessons', () => {
  for (const [id, query] of [['contrast', 'fallen angel'], ['pattern-repetition', 'frost'], ['imagery', 'hissed']]) {
    assert.ok(matchesTerm(terms.find(t => t.id === id)!, query));
  }
});
