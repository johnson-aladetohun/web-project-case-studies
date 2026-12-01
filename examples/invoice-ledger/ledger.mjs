export function parseMoney(value) {
  const s=String(value).trim();
  if(!/^\d{1,7}(?:\.\d{1,2})?$/.test(s)) throw Error("Enter an amount with at most two decimal places");
  const [whole,fraction=""]=s.split(".");
  return Number(whole)*100+Number(fraction.padEnd(2,"0"));
}

export function invoiceSummary(invoice){
  if(!Array.isArray(invoice.items)||!invoice.items.length||!Array.isArray(invoice.payments))throw Error("Invalid invoice");
  const sum=invoice.items.reduce((total,item)=>{
    if(!Number.isSafeInteger(item.quantity)||item.quantity<1||item.quantity>10000||!Number.isSafeInteger(item.unitCents)||item.unitCents<1||item.unitCents>999999999)throw Error("Invalid line item");
    const next=total+item.quantity*item.unitCents;
    if(!Number.isSafeInteger(next))throw Error("Invoice total too large");
    return next;
  },0);
  const seen=new Set();
  const paid=invoice.payments.reduce((total,p)=>{
    if(typeof p.reference!=="string"||!p.reference.trim()||seen.has(p.reference)||!Number.isSafeInteger(p.cents)||p.cents<1)throw Error("Invalid payment");
    seen.add(p.reference);
    const next=total+p.cents;
    if(!Number.isSafeInteger(next)||next>sum)throw Error("Payment exceeds balance");
    return next;
  },0);
  return {total:sum,paid,balance:sum-paid,status:paid===sum?"paid":paid?"part-paid":"unpaid"};
}

export function recordPayment(invoice,reference,cents){
  const before=invoiceSummary(invoice);
  if(typeof reference!=="string"||!reference.trim()||reference.length>100||!Number.isSafeInteger(cents)||cents<1)throw Error("Invalid payment");
  reference=reference.trim();
  const existing=invoice.payments.find(p=>p.reference===reference);
  if(existing){if(existing.cents!==cents)throw Error("Reference already used with another amount");return invoice;}
  if(cents>before.balance)throw Error("Payment exceeds balance");
  return {...invoice,payments:[...invoice.payments,{reference,cents}]};
}
