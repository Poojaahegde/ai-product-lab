const {review,examples}=require('./model.js');
const tests={
 leading:["Isn't checkout too complicated?","The map was useful, right?","How frustrating was signing up?","Did you love the design?","Wouldn't a reminder fix that?","Do you agree our search is faster?"],
 forecast:["Would you pay for priority delivery?","Would you use automatic refunds?","What would you do if prices rose?","Will you try a premium plan?","How much would you spend on a seat?","Could you imagine buying this online?"],
 story:["Tell me about the last order you returned.","What did you do when the print failed?","How did you choose a school?","Walk me through your last grocery run.","Who did you ask for help?","What happened next?"],
 stacked:["What did you try and how did it go?","Was it quick? Was it accurate?","Who ordered it and who paid?","How did you find it and what did it cost?"],
 review:["Pricing?","Hmm","What about refunds?","Anything else?"]
};
let n=0,correct=0,baseline=0,accepted=0,wrongAccept=0;
for(const [label,items] of Object.entries(tests))for(const item of items){
 if(Object.values(examples).flat().includes(item))throw Error("Duplicate training item");
 const guess=review(item);
 const simple=/^would/i.test(item)?'forecast':/^isn't/i.test(item)?'leading':'story';
 n++;correct+=guess===label;baseline+=simple===label;
 if(guess==='story'){accepted++;wrongAccept+=label!=='story'}
 if(guess!==label)console.log(item,label,'->',guess);
}
console.log({n,correct,baseline,accepted,wrongAccept});
