import {parseMoney,invoiceSummary,recordPayment} from "./ledger.mjs";
function checks(parseMoney,invoiceSummary,recordPayment){
 const base={items:[{quantity:3,unitCents:1999},{quantity:1,unitCents:3}],payments:[]};
 const part=recordPayment(base,"p1",2000);
 const full=recordPayment(part,"p2",4000);
 const throws=fn=>{try{fn();return false}catch{return true}};
 const tests=[
 ["decimal conversion",()=>parseMoney("0.29")===29],
 ["invalid precision",()=>throws(()=>parseMoney("1.234"))],
 ["negative amount",()=>throws(()=>parseMoney("-1"))],
 ["integer line total",()=>invoiceSummary(base).total===6000],
 ["partial payment",()=>invoiceSummary(part).balance===4000&&invoiceSummary(part).status==="part-paid"],
 ["settled invoice",()=>invoiceSummary(full).status==="paid"&&invoiceSummary(full).balance===0],
 ["idempotent retry",()=>recordPayment(part,"p1",2000)===part],
 ["conflicting reference",()=>throws(()=>recordPayment(part,"p1",1999))],
 ["overpayment",()=>throws(()=>recordPayment(part,"p3",4001))],
 ["zero payment",()=>throws(()=>recordPayment(base,"p",0))],
 ["invalid quantity",()=>throws(()=>invoiceSummary({items:[{quantity:0,unitCents:100}],payments:[]}))],
 ["original not mutated",()=>base.payments.length===0],
 ["invalid stored duplicate",()=>throws(()=>invoiceSummary({...base,payments:[{reference:"r",cents:100},{reference:"r",cents:100}]}))],
 ["invalid stored overpayment",()=>throws(()=>invoiceSummary({...base,payments:[{reference:"r",cents:6001}]}))]
 ];for(const [name,fn] of tests){if(!fn())throw Error("FAILED "+name)}return tests.map(x=>x[0]);
}
for(const name of checks(parseMoney,invoiceSummary,recordPayment))console.log("PASS",name);
