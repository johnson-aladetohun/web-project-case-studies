export function summarize(tickets,now){
  if(!Number.isFinite(now)) throw new TypeError("Invalid clock");
  const limits={urgent:60,high:240,normal:480,low:1440};
  const seen=new Set();
  const result=tickets.map(t=>{
    if(typeof t.id!=="string"||!t.id.trim()||seen.has(t.id))throw new Error("Invalid or duplicate ID");
    seen.add(t.id);
    if(!Object.hasOwn(limits,t.priority)||!["open","in_progress","resolved"].includes(t.status))throw new Error("Invalid ticket state");
    if(!Number.isFinite(t.createdAt)||t.createdAt>now)throw new Error("Invalid creation time");
    const deadline=t.createdAt+limits[t.priority]*60000;
    const remaining=Math.ceil((deadline-now)/60000);
    return {...t,deadline,remaining,breached:t.status!=="resolved"&&now>=deadline};
  });
  const active=result.filter(t=>t.status!=="resolved").sort((a,b)=>a.deadline-b.deadline||a.id.localeCompare(b.id));
  return {active,resolved:result.length-active.length,breached:active.filter(t=>t.breached).length};
}
