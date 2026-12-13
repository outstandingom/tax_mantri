import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
export default function ConsultForm() {
 const [sent,setSent]=useState(false);
 const [form,setForm]=useState({name:'',phone:'',service:'GST registration',city:'',question:''});
 const update=(key:keyof typeof form,value:string)=>setForm(current=>({...current,[key]:value}));
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setSent(true);}
 return <div className="consult-card" id="consult">
  {!sent?<><div className="consult-head"><span className="consult-kicker">START WITH A CONVERSATION</span><h3>Let’s understand your requirement.</h3><p>Share your details. Our team can get back to discuss the next step.</p></div>
  <form onSubmit={submit} className="consult-form">
   <label>Your name<input required value={form.name} onChange={e=>update('name',e.target.value)} placeholder="Enter your full name"/></label>
   <div className="form-row"><label>Mobile number<input required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} value={form.phone} onChange={e=>update('phone',e.target.value.replace(/\D/g,'').slice(0,10))} placeholder="10-digit mobile"/></label><label>City<input required value={form.city} onChange={e=>update('city',e.target.value)} placeholder="Your city"/></label></div>
   <label>What do you need help with?<select value={form.service} onChange={e=>update('service',e.target.value)}>{['GST registration','GST returns','Income tax return','TDS returns','Project report / CMA','Business registration','Accounting','Other'].map(x=><option key={x}>{x}</option>)}</select></label>
   <label>Anything else? <span className="optional">(optional)</span><textarea rows={2} value={form.question} onChange={e=>update('question',e.target.value)} placeholder="Briefly describe your requirement"/></label>
   <button className="button button-primary submit-button" type="submit">Request a callback <ArrowRight size={17}/></button>
   <p className="privacy-note"><ShieldCheck size={14}/> Your details are used only to respond to this enquiry.</p>
  </form></>:<div className="form-success"><CheckCircle2 size={38}/><h3>Thank you, {form.name}.</h3><p>This is a front-end demo. Your request has not been sent to a server yet.</p><button className="button button-outline" onClick={()=>setSent(false)}>Edit details</button></div>}
 </div>;
}