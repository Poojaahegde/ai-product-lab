// Small, in-browser multinomial Naive Bayes model. All examples are synthetic.
const examples = {
  leading: [
    "Don't you think the layout is better?", "Isn't this frustrating?", "Do you agree this would help?",
    "How annoying was the delay?", "Wouldn't that save time?", "You like reminders, right?",
    "How much easier is our new form?", "Why is setup so difficult?", "Was the report confusing?",
    "Surely this makes billing faster?", "How frustrating is this process?", "Wouldn't it be helpful if we automated this?",
    "Don't you love the new dashboard?", "This was too slow, wasn't it?", "Isn't the new tool easier to use?"
  ],
  forecast: [
    "Would you buy this?", "How much would you pay for that?", "Would you use a mobile version?",
    "If we built a calendar would you switch?", "Will you recommend us?", "Would your team want this?",
    "Could you imagine using a chatbot?", "What would you do if the tool went away?",
    "Would you consider upgrading?", "Imagine you had a new assistant. What would you ask?",
    "Do you think you will use this?", "How often would you use it?", "If you could change anything what would it be?"
  ],
  story: [
    "Walk me through the last time you sent a report.", "What did you do next?", "When did that happen?",
    "Tell me about a recent trip.", "What happened after you clicked?", "Who else was involved?",
    "What did you try first?", "Can you show me how you did it?", "What got in the way last week?",
    "How did you decide?", "What was that like?", "Tell me about the most recent example.",
    "How long did it take yesterday?", "What led you to that decision?", "Where were you when it happened?"
  ]
};
const tokens = s => s.toLowerCase().replace(/’/g,"'").match(/[a-z]+(?:'[a-z]+)?/g)||[];
function features(s) {
  const w=tokens(s);
  return [...w,...w.slice(1).map((v,i)=>w[i]+' '+v)];
}
const vocab=new Set(Object.values(examples).flat().flatMap(features));
const models=Object.entries(examples).map(([label,rows])=>{
  const counts=new Map(), all=rows.flatMap(features);
  for(const f of all) counts.set(f,(counts.get(f)||0)+1);
  return {label,weight:f=>Math.log((.5+(counts.get(f)||0))/(all.length+.5*vocab.size))};
});
function review(question){
  const s=question.trim().replace(/’/g,"'");
  const known=features(s).filter(f=>vocab.has(f));
  const ranking=models.map(m=>({label:m.label,score:known.reduce((a,f)=>a+m.weight(f),0)})).sort((a,b)=>b.score-a.score);
  const best=ranking[0];
  const stacked=(s.match(/\?/g)||[]).length>1||/\b(?:and|also) (?:who|what|how|when|why|where|did|would|do|was|is)\b/i.test(s);
  const cue=s.match(/\b(?:wouldn't|don't you think|isn't|don't you agree|how (?:much easier|frustrating|annoying)|do you agree|surely)\b|,\s*(?:right|correct|wasn't it)\?/i);
  if(stacked) return 'stacked';
  if(cue) return 'leading';
  if(known.length<3||best.score-ranking[1].score<1.6) return 'review';
  return best.label;
}
if(typeof module!=='undefined') module.exports={review,examples};
