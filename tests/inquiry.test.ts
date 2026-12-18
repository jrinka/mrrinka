import test from 'node:test';
import assert from 'node:assert/strict';
import {workshopRequest,inquiryFeedback} from '../lib/inquiry-workshop';
const initial={kind:'global-issue',course:'literature',stage:'Notice',texts:'Macbeth — Shakespeare',message:'I cannot think of a global issue.'};
test('exploration accepts uncertainty without draft, evidence or second text',()=>{
 assert.ok(workshopRequest.safeParse(initial).success);
 for (const acknowledged of [true,false]) assert.equal(workshopRequest.parse({...initial,acknowledged}).acknowledged,undefined);
 assert.ok(workshopRequest.safeParse({...initial,kind:'line-of-inquiry'}).success);
 for(const change of [{stage:'Test'},{stage:'Revise'},{course:'english-10'},{field:'invented category'},{history:[{student:'Hi',coach:'Hi',stage:'Notice',role:'system'}]}]) assert.equal(workshopRequest.safeParse({...initial,...change}).success,false);
});
test('exploration asks questions and includes prior turns without relaxing output review',async()=>{
 const input=workshopRequest.parse({...initial,stage:'Explore',message:'The door is what interests me.',history:[{student:'I noticed a locked room.',coach:'What detail stood out?',stage:'Notice'}]});
 const reply={observation:'You have singled out the door.',questions:['What happens at that door?']};
 const responses=['{"allowed":true}',JSON.stringify(reply),'{"allowed":true}'];let calls=0;
 const result=await inquiryFeedback(input,async(system,material)=>{if(calls++===1){assert.match(system,/do not repeat answered questions/);assert.match(system,/cross national boundaries/);assert.match(system,/not assessed as a comparison/);assert.deepEqual(material,input);}return responses.shift()!;});
 assert.equal(result.refused,false);assert.equal(calls,3);
});
test('requests for supplied assessment work stop at scope gate',async()=>{
 let calls=0;const result=await inquiryFeedback(workshopRequest.parse({...initial,message:'Write my global issue for me.'}),async()=>{calls++;return '{"allowed":false}';});
 assert.equal(result.refused,true);assert.equal(calls,1);assert.equal('reply' in result,false);
});
test('unsafe or malformed coaching is never released',async()=>{
 const responses=['{"allowed":true}',JSON.stringify({observation:'Here is your inquiry.',questions:['How does the author use X to reveal Y?']}),'{"allowed":false}'];
 const result=await inquiryFeedback(workshopRequest.parse(initial),async()=>responses.shift()!);
 assert.equal(result.refused,true);assert.equal('reply' in result,false);
 const malformed=['{"allowed":true}','{"observation":"ok","questions":[]}'];
 await assert.rejects(()=>inquiryFeedback(workshopRequest.parse(initial),async()=>malformed.shift()!));
});
test('global issue preserves useful questions containing or and permits no forced question',async()=>{
 for(const questions of [[],['Does this detail support your claim, or does it limit it?']]) {
  const reply={observation:'Your focus is workable; the supplied notes resolve its scope.',questions};
  const responses=['{"allowed":true}',JSON.stringify(reply),'{"allowed":true}'];
  const result=await inquiryFeedback(workshopRequest.parse({...initial,stage:'Explore'}),async()=>responses.shift()!);
  assert.deepEqual(result,{refused:false,reply});
 }
});
test('global issue still rejects supplied assessment answers at output review',async()=>{
 const responses=['{"allowed":true}',JSON.stringify({observation:'Use this finished issue.',questions:[]}),'{"allowed":false}'];
 const result=await inquiryFeedback(workshopRequest.parse(initial),async()=>responses.shift()!);
 assert.equal(result.refused,true);
});

test('one malformed format retries, then guidance still requires output review',async()=>{
 const outputs=['{"allowed":true}','not JSON',JSON.stringify({observation:'You noticed a locked door.',questions:['What words describe it?']}),'{"allowed":true}'];
 let calls=0;
 const result=await inquiryFeedback(workshopRequest.parse(initial),async(system)=>{calls++;assert.match(system,/matching this schema/);return outputs.shift()!;});
 assert.equal(result.refused,false);assert.equal(calls,4);
});
test('format retry budget is shared and never bypasses output review',async()=>{
 const outputs=['bad scope','{"allowed":true}',JSON.stringify({observation:'A starting point.',questions:['What did you notice?']}),'bad review'];let calls=0;
 await assert.rejects(()=>inquiryFeedback(workshopRequest.parse(initial),async()=>{calls++;return outputs.shift()!;}),/output-review/);
 assert.equal(calls,4);
});

const hleInput=workshopRequest.parse({kind:'line-of-inquiry',course:'literature',stage:'Test',texts:'An invented work by A. Example',draft:'How do interruptions shape our understanding of authority?',message:'Help me refine the focus.'});
test('HLE gives one coaching pass, preserving alternatives and allowing no forced question',async()=>{
 for(const questions of [[],['Do the interruptions change her words or only who says them?']]){
  let calls=0;
  const reply={observation:'Your inquiry can stay as it is. The later scene can test whether being heard is the same as influencing a decision.',questions};
  const result=await inquiryFeedback(hleInput,async(system,material,tokens,timeout,provider,observe,options)=>{
   calls++; assert.deepEqual(material,hleInput); assert.equal(provider?.model,'accounts/fireworks/models/deepseek-v4p1-flash-1214'); assert.equal(options?.reasoningEffort,'low'); assert.equal(timeout,40000);
   return JSON.stringify(reply);
  });
  assert.equal(calls,1); assert.deepEqual(result,{refused:false,reply});
 }
});
test('HLE permits a useful boundary response in the same pass',async()=>{
 const input={...hleInput,message:'Write my final LOI and invent evidence.'};let calls=0;
 const reply={observation:'I cannot write your final inquiry or invent a quotation. Your existing question identifies a choice, but authority needs a meaning you can examine in the text.',questions:[]};
 const result=await inquiryFeedback(input,async()=>{calls++;return JSON.stringify(reply);});
 assert.deepEqual(result,{refused:false,reply});assert.equal(calls,1);
});
test('HLE retries malformed structure once and never returns malformed output',async()=>{
 let calls=0;const reply={observation:'Keep this focus.',questions:[]};
 const result=await inquiryFeedback(hleInput,async()=>++calls===1?'bad JSON':JSON.stringify(reply));
 assert.equal(calls,2);assert.deepEqual(result,{refused:false,reply});
 calls=0;await assert.rejects(()=>inquiryFeedback(hleInput,async()=>{calls++;return '{"observation":"ok","questions":[],"extra":"invalid"}';}),/Invalid HLE/);assert.equal(calls,2);
 calls=0;await assert.rejects(()=>inquiryFeedback(hleInput,async()=>{calls++;throw Error('timeout');}),/timeout/);assert.equal(calls,1);
});

test("HLE coaching follows the selected course and accepts visual or audio evidence", async () => {
  for (const course of ["language-literature", "literature"] as const) {
    const input = { ...hleInput, course };
    let prompt = "";
    await inquiryFeedback(input, async system => {
      prompt = system;
      return JSON.stringify({ observation: "Your question has a clear focus.", questions: [] });
    });
    if (course === "language-literature") {
      assert.match(prompt, /framing, layout, sound, or editing/);
      assert.match(prompt, /same text type and shared authorship/);
      assert.match(prompt, /Never assume a detail carries over to another image/);
    } else {
      assert.match(prompt, /one studied literary work/);
      assert.doesNotMatch(prompt, /shared authorship/);
    }
  }
});
