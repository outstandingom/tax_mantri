import type { LucideIcon } from 'lucide-react';
import { ReceiptText, Calculator, FileCheck2, Landmark, FileSpreadsheet, BriefcaseBusiness, Building2, BadgeIndianRupee } from 'lucide-react';

export type Service = { title: string; description: string; detail: string; icon: LucideIcon; tag?: string };
export const services: Service[] = [
  { title: 'GST registration', description: 'Get registered with the right GST scheme for your business.', detail: 'Eligibility review, application preparation, query support and post-registration guidance.', icon: ReceiptText, tag: 'For new businesses' },
  { title: 'GST returns & compliance', description: 'Monthly and quarterly GST filing with organised records.', detail: 'GSTR-1, GSTR-3B, QRMP guidance, invoice checks and ITC reconciliation.', icon: FileSpreadsheet, tag: 'For businesses' },
  { title: 'Income tax returns', description: 'File the right ITR with a clear view of your income and deductions.', detail: 'Salary, capital gains, freelance and eligible business income filing.', icon: Calculator },
  { title: 'TDS returns & certificates', description: 'Quarterly TDS filing and support for Form 16 and 16A.', detail: 'Return preparation, challan checks, correction support and certificate coordination.', icon: FileCheck2 },
  { title: 'Project reports & CMA', description: 'Financial projections and documentation for loan applications.', detail: 'Project reports for eligible loan applications, CMA data and assumption notes.', icon: Landmark, tag: 'For loan applicants' },
  { title: 'Business registrations', description: 'Practical guidance for getting your business formalities in order.', detail: 'Udyam and other applicable registration assistance, subject to eligibility.', icon: Building2 },
  { title: 'Accounting & bookkeeping', description: 'Keep your business records organised and decision-ready.', detail: 'Transaction records, periodic summaries and accounting support.', icon: BriefcaseBusiness },
  { title: 'Financial reports & certificates', description: 'Documentation support for business, banking and other requirements.', detail: 'Turnover, net-worth and other reports or certificates through appropriately authorised professionals where required.', icon: BadgeIndianRupee }
];
export const steps = [
  { n: '01', title: 'Tell us what you need', text: 'Share a few details about your tax or business requirement.' },
  { n: '02', title: 'Get clear guidance', text: 'We review your case and explain the next steps and expected fees.' },
  { n: '03', title: 'Share documents securely', text: 'Provide only the documents needed to work on your request.' },
  { n: '04', title: 'Review and complete', text: 'Track the work, review the details and receive your deliverables.' }
];
export const faqs = [
  { q: 'Is GST registration compulsory for every business?', a: 'No. It depends on turnover, business activity, type of supply and applicable exceptions. Share your details for a case-specific assessment.' },
  { q: 'Can I file my income tax return myself?', a: 'Yes, eligible taxpayers can self-file through the Income Tax e-Filing portal. Professional assistance can help when income sources or disclosures are more complex.' },
  { q: 'Do you guarantee a tax refund or loan approval?', a: 'No. Refunds and loan decisions depend on the facts, applicable rules and the relevant authority or lender. We focus on accurate preparation and clear documentation.' },
  { q: 'How much does a service cost?', a: 'Fees depend on the service and complexity. We explain the scope and quote before starting any paid work.' }
];