const $=id=>document.getElementById(id);
const samples=[
 ['checking out online',"Wouldn’t saved cards make checkout easier?","How often would you use express checkout?","What did you try and how did it go?","What happened after you entered your address?"],
 ['finding an answer at work',"Don't you think AI results are more useful?","Would you pay for verified sources?","Tell me about the last time you checked a source.","How did you decide what to trust?"],
 ['finishing a difficult level',"How frustrating was the puzzle?","Would you use hints?","What did you try first?","Who helped you and what did they say?"]
];
const info={
 leading:["Leading","You’re suggesting the answer.","A customer can agree just to be polite. Ask what happened before introducing your solution."],
 forecast:["Hypothetical","A promise is easy to make.","Ask about a choice they already made. What did it cost them in time, money or effort?"],
 stacked:["Stacked","Two answers could get tangled.","Ask one thing at a time. Save the second question until you’ve heard the first answer."],
 story:["Story","There’s a real event to explore.","Give them time to reconstruct the moment. Listen for a decision or a workaround you can follow up on."],
 review:["Review","I’m unsure about this one.","Check whether the person can answer with a specific example. The model may miss subtle bias."]
};
let topic,questions,original,index,dirty;
function start([activity,...rows]){
 topic=activity;questions=rows;original=rows.slice();index=0;dirty=false;$('msg').textContent='';render();
}
function tag(label){
 const span=document.createElement('span');span.className='pill '+label;span.textContent=info[label][0];return span;
}
function render(editing=false){
 $('list').replaceChildren();
 let flagged=0;
 questions.forEach((q,i)=>{
  const label=review(q);if(label!=='story')flagged++;
  const b=document.createElement('button'),meta=document.createElement('span'),copy=document.createElement('span');
  meta.className='meta';meta.append(String(i+1).padStart(2,'0'),tag(label));copy.textContent=q||'Empty question';
  b.className='item';b.setAttribute('aria-current',String(i===index));b.append(meta,copy);
  b.onclick=()=>{index=i;render();$('question').focus({preventScroll:true})};$('list').append(b);
 });
 const list=$('list'),active=list.children[index];
 list.scrollLeft=active.offsetLeft-list.firstElementChild.offsetLeft;
 if(active.offsetTop-list.firstElementChild.offsetTop<list.scrollTop||active.offsetTop-list.firstElementChild.offsetTop+active.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=active.offsetTop-list.firstElementChild.offsetTop;
 $('count').textContent=questions.length+' question'+(questions.length===1?'':'s');
 $('meter').textContent=flagged+' to review';
 const q=questions[index],label=review(q);
 $('position').textContent='Question '+(index+1)+' / '+questions.length;
 if(!editing)$('question').value=q;
 $('tag').replaceChildren(tag(label));$('why').textContent=info[label][1];$('reason').textContent=info[label][2];
 $('idea').textContent=label==='story'?'Optional follow-up':'Try this instead';
 const ideas={leading:'Walk me through your most recent experience with '+topic+'.',forecast:'Tell me about the last time you considered a different way of '+topic+'.',review:'Tell me about a recent example of '+topic+'.',story:'What happened next?'};
 $('rewrite').textContent=label==='stacked'?q.split(/\?|\s+and\s+|\s+also\s+/i)[0].trim()+'?':ideas[label];
 $('undo').disabled=q===original[index];
 $('use').hidden=label==='story';
 $('next').textContent=index===questions.length-1?'Review guide →':'Next question →';
 $('export').disabled=questions.some(q=>!q.trim());
}
$('question').oninput=e=>{questions[index]=e.target.value;dirty=true;$('msg').textContent='';render(true)};
$('use').onclick=()=>{questions[index]=$('rewrite').textContent;dirty=true;render();$('question').focus();$('msg').textContent='Updated question '+(index+1)+'. Edit it to keep the details that matter.'};
$('undo').onclick=()=>{questions[index]=original[index];render();$('msg').textContent='Original question restored.'};
$('next').onclick=()=>{
 if(index===questions.length-1){$('summary').textContent=questions.map((q,i)=>(i+1)+'. '+q+' ['+info[review(q)][0]+']').join('\n\n');$('save').disabled=$('export').disabled;$('preview').showModal();return}
 index++;render();$('question').focus({preventScroll:true});$('msg').textContent='';
};
let selected='0';
$('sample').onchange=e=>{if(dirty&&!confirm('Replace your edits with a sample guide?')){e.target.value=selected;return}selected=e.target.value;start(samples[selected])};
$('paste').onclick=()=>{$('dialog').showModal()};
$('close').onclick=()=>$('dialog').close();
$('form').onsubmit=e=>{
 e.preventDefault();
 const rows=$('raw').value.split(/\n/).map(q=>q.trim()).filter(Boolean);
 if(!$('topic').value.trim()||!rows.length||rows.length>30||rows.some(x=>x.length>500)){$('err').textContent='Enter an activity and 1–30 questions, up to 500 characters each.';return}
 start([$('topic').value.trim(),...rows]);dirty=true;$('sample').value=selected='custom';$('dialog').close();$('err').textContent='';$('question').focus();
};
$('export').onclick=()=>{
 const text=['Interview guide — '+topic,'',...questions.map((q,i)=>(i+1)+'. '+q.trim())].join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download='interview-guide.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
};
$('back').onclick=()=>$('preview').close();
$('save').onclick=()=>$('export').click();
for(let i=0;i<37;i++){const bar=document.createElement('i');bar.style.height=8+Math.round(76*Math.abs(Math.sin(i*.49)*Math.sin(i*.095)))+'%';document.querySelector('.wave').append(bar)}
start(samples[0]);
