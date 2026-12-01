import {summarize} from "./queue.mjs";
function verify(summarize){
 const now=1000000000, ticket={id:"A",priority:"urgent",status:"open",createdAt:now-3600000};
 const tests=[
 ["deadline boundary",()=>summarize([ticket],now).breached===1],
 ["before deadline",()=>summarize([{...ticket,createdAt:ticket.createdAt+1}],now).breached===0],
 ["resolved excluded",()=>summarize([{...ticket,status:"resolved"}],now).active.length===0],
 ["sort by deadline",()=>summarize([{...ticket,id:"B",priority:"low"},ticket],now).active[0].id==="A"],
 ["empty input",()=>summarize([],now).resolved===0],
 ["duplicate rejected",()=>{try{summarize([ticket,ticket],now);return false}catch{return true}}],
 ["unknown priority rejected",()=>{try{summarize([{...ticket,priority:"fake"}],now);return false}catch{return true}}],
 ["future time rejected",()=>{try{summarize([{...ticket,createdAt:now+1}],now);return false}catch{return true}}]
 ];
 for(const [name,check] of tests){if(!check())throw new Error("Failed: "+name)}
 return tests.map(t=>t[0]);
}
for(const name of verify(summarize)) console.log("PASS",name);
