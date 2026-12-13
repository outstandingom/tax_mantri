import { ArrowUpRight } from 'lucide-react';
import type { Service } from '../data/services';
export default function ServiceCard({service,index}:{service:Service;index:number}) {
 const Icon=service.icon;
 return <a className="service-card" href="#consult" style={{animationDelay:`${index*45}ms`}}>
  <div className="service-card-top"><span className="service-icon"><Icon size={21}/></span><ArrowUpRight className="service-arrow" size={18}/></div>
  {service.tag&&<span className="service-tag">{service.tag}</span>}
  <h3>{service.title}</h3><p>{service.description}</p><span className="text-link">Explore service <span>→</span></span>
 </a>;
}