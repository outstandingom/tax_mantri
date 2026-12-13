import { useState } from 'react';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
const links = [{label:'Services',href:'#services',drop:true},{label:'GST',href:'#gst'},{label:'Income tax',href:'#income-tax'},{label:'For business',href:'#business'},{label:'Report verification',href:'#verify'},{label:'Pricing',href:'#pricing'},{label:'About',href:'#about'}];
export default function Header() {
 const [open,setOpen] = useState(false);
 return <header className="site-header"><div className="container nav-wrap">
  <a className="brand" href="#" aria-label="Tax Mantri home"><span className="brand-mark">T<span>.</span></span><span>tax<span className="brand-light">mantri</span><small>CLARITY IN EVERY RETURN</small></span></a>
  <nav className={open?'nav-links is-open':'nav-links'} aria-label="Main navigation">
   {links.map(l=><a key={l.label} href={l.href} onClick={()=>setOpen(false)}>{l.label}{l.drop&&<ChevronDown size={13}/>}</a>)}
   <a className="mobile-cta" href="#consult" onClick={()=>setOpen(false)}>Talk to an expert <ArrowUpRight size={15}/></a>
  </nav>
  <a className="button button-dark nav-cta" href="#consult">Talk to an expert <ArrowUpRight size={15}/></a>
  <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
 </div></header>;
}