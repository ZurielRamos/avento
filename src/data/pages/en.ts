// Draft English translation. Pending review by a native speaker.
import { img } from '../media';
import { path } from '../../i18n';
import type { Pages } from './index';

const to = (id: Parameters<typeof path>[0]) => path(id, 'en');
const contact = { label: 'Write to us', href: to('form') };

const pages: Pages = {
  // ——— About Us ———
  about: {
    hero: { image: img.glassTower, alt: 'Glass facade of a corporate building at sunset' },
    blocks: [
      { kind: 'split', eyebrow: 'Who we are', title: 'A business group', accent: 'designed to endure.', text: 'Grupo Avento brings together industrial companies that share the same way of thinking and executing. We align purpose, strategy and operations to grow with stability.', points: ['Headquartered in Medellín, Colombia', 'Three strategic business units', 'OEM, B2B and B2B2C markets'], image: img.factoryFloor, alt: 'Inside a metalworking plant' },
      { kind: 'stats', image: img.weldingSparks, alt: 'Welding sparks in a plant', title: 'An operation measured by results', items: [['98%', 'OTIF'], ['20', 'Years of experience'], ['3', 'Business units'], ['6', 'Model dimensions']] },
    ],
  },
  history: {
    hero: { image: img.factoryFloor, alt: 'Inside a metalworking plant' },
    blocks: [
      { kind: 'split', eyebrow: 'Our origins', title: 'We know the industry', accent: 'from the inside.', text: 'We were born on the plant floor, solving real manufacturing problems. That hands-on experience is still the foundation of how we decide and execute today.', image: img.welder, alt: 'Welder working in a metalworking plant' },
      { kind: 'steps', eyebrow: 'Our journey', title: 'How we got', accent: 'here.', items: [['Stage 01', 'The beginnings', 'A metalworking shop focused on custom parts for industrial clients.'], ['Stage 02', 'Specialization', 'Key welding, tube bending and stamping processes to OEM standards.'], ['Stage 03', 'Diversification', 'Polyurethane and seats for light vehicles join the group.'], ['Stage 04', 'Grupo Avento', 'Three business units under one strategic model.']] },
      { kind: 'quote', image: img.welder, alt: 'Welder working in a plant', text: 'Organizations that endure are not improvised; they are designed.', by: 'Avento Model' },
    ],
  },
  milestones: {
    hero: { image: img.orangeLine, alt: 'Production line with metal structures' },
    blocks: [
      { kind: 'steps', eyebrow: 'Timeline', title: 'Moments that mark', accent: 'our growth.', text: 'Each milestone reflects a timely decision, executed with discipline.', items: [['Milestone 01', 'First quality certification', 'Processes documented and audited under international standards.'], ['Milestone 02', 'First OEM client', 'Entry into the supply chain of an original equipment manufacturer.'], ['Milestone 03', 'Thermoliner Seats is born', 'Polyurethane innovation for motorcycles, UTVs and ATVs.'], ['Milestone 04', 'NUBO launches', 'Entry into the wellness and sleep market with a B2B2C model.'], ['Milestone 05', 'OTIF above 98%', 'Complete, on-time deliveries as the group standard.']] },
      { kind: 'gallery', eyebrow: 'Gallery', title: 'Our evolution', accent: 'in pictures.', images: [[img.assemblyRail, 'Assembly line', 'Assembly'], [img.upholsterySewing, 'Seat upholstery sewing', 'Seats'], [img.pillows, 'Polyurethane pillows', 'Wellness']] },
    ],
  },
  location: {
    hero: { image: img.medellin, alt: 'View of Medellín, Colombia, with mountains in the background' },
    blocks: [
      { kind: 'split', eyebrow: 'Where we are', title: 'We operate from', accent: 'Medellín, Colombia.', text: 'Our headquarters and plants are located in the Aburrá Valley metropolitan area, with access to the country’s main logistics corridors.', points: ['Head office', 'Manufacturing plants', 'Distribution center'], image: img.medellin, alt: 'Panoramic view of Medellín', cta: { label: 'How to get here', href: to('contact') } },
      { kind: 'cards', eyebrow: 'Sites', title: 'Our', accent: 'facilities.', items: [['Corporate headquarters', 'Temporary layout address, Medellín.'], ['UMO plant', 'Temporary layout address, Itagüí.'], ['SEKI / NUBO plant', 'Temporary layout address, Envigado.']] },
    ],
  },
  // ——— Corporate Governance ———
  governance: {
    hero: { image: img.businessmen, alt: 'Two executives talking in an office' },
    blocks: [
      { kind: 'split', eyebrow: 'Transparency and ethics', title: 'A structure that enables', accent: 'execution.', text: 'Our corporate governance organizes decisions, defines clear responsibilities and aligns incentives across the whole system.', points: ['Decisions with clear owners', 'Controls proportional to risk', 'Regular accountability'], image: img.glassTower, alt: 'Glass corporate building' },
      { kind: 'cards', eyebrow: 'Principles', title: 'What guides', accent: 'our decisions.', items: [['Integrity', 'We act the same way when no one is watching.'], ['Transparency', 'Information flows clearly to those who need it.'], ['Accountability', 'Every decision has an owner and a purpose.']] },
    ],
  },
  org: {
    hero: { image: img.glassTower, alt: 'Glass facade of a corporate building' },
    blocks: [
      { kind: 'steps', eyebrow: 'Structure', title: 'How decisions', accent: 'are organized.', text: 'Temporary layout structure.', items: [['Level 01', 'Shareholders’ meeting', 'Sets the direction and approves the group’s strategy.'], ['Level 02', 'Board of directors', 'Oversees execution and safeguards corporate governance.'], ['Level 03', 'Presidency', 'Leads the system and aligns the business units.'], ['Level 04', 'Business unit management', 'Executes the strategy in each market.']] },
      { kind: 'split', title: 'A structure that serves', accent: 'the operation.', text: 'It exists not to command, but to enable execution. Each level has clear responsibilities and the autonomy to decide.', image: img.businessmen, alt: 'Executives talking', reverse: true },
    ],
  },
  code: {
    hero: { image: img.businessmen, alt: 'Executives talking in an office' },
    blocks: [
      { kind: 'cards', eyebrow: 'Our commitments', title: 'Principles that guide', accent: 'how we act.', items: [['Respect', 'We treat every person with dignity and fairness.'], ['Compliance', 'We follow the law and our internal policies.'], ['Conflicts of interest', 'We disclose and manage any conflict.'], ['Confidentiality', 'We protect the information of clients and partners.'], ['Anti-corruption', 'Zero tolerance for bribery and fraud.'], ['Safety', 'We protect people’s well-being in every process.']] },
      { kind: 'docs', title: 'Download', accent: 'the code.', items: [['Code of Conduct', 'PDF · Temporary document'], ['Anti-corruption policy', 'PDF · Temporary document']] },
    ],
  },
  ethics: {
    hero: { image: img.glassTower, alt: 'Glass corporate building' },
    blocks: [
      { kind: 'steps', eyebrow: 'How it works', title: 'A safe', accent: 'and confidential channel.', text: 'Anyone can report, in good faith, conduct that goes against our principles.', items: [['Step 01', 'Report', 'Describe your case anonymously or with your name.'], ['Step 02', 'We receive it', 'An independent committee logs the report.'], ['Step 03', 'We investigate', 'We review the facts confidentially.'], ['Step 04', 'We respond', 'We share the outcome and the actions taken.']] },
      { kind: 'split', title: 'No retaliation.', accent: 'Full confidentiality.', text: 'We protect the identity of those who report and prohibit any retaliation. Temporary layout channel.', image: img.businessmen, alt: 'Executives talking', cta: contact },
    ],
  },
  // ——— Business units ———
  umo: {
    hero: { image: img.welder, alt: 'Welder working in a metalworking plant' },
    blocks: [
      { kind: 'split', eyebrow: 'Capabilities', title: 'Metalworking', accent: 'to OEM standards.', text: 'We manufacture metal parts for original equipment manufacturers, with controlled processes and on-time deliveries.', points: ['MIG / TIG welding', 'Tube bending', 'Stamping', 'Powder coating'], image: img.orangeLine, alt: 'Worker welding a metal structure', reverse: true },
      { kind: 'gallery', eyebrow: 'Plant', title: 'How we work', accent: 'at UMO.', images: [[img.factoryFloor, 'Metalworking plant', 'Plant'], [img.assemblyRail, 'Assembly line', 'Assembly'], [img.medellin, 'View of Medellín, Colombia', 'Medellín']] },
    ],
  },
  seki: {
    hero: { image: img.upholsterySewing, alt: 'Seat upholstery sewing' },
    blocks: [
      { kind: 'split', eyebrow: 'Capabilities', title: 'Polyurethane seats', accent: 'for light vehicles.', text: 'We design and manufacture seats for motorcycles, UTVs and ATVs, with low-cost molds and a two-month time to market.', points: ['Polyurethane foaming', 'Upholstery and sewing', 'Low-cost molds', 'Short runs'], image: img.assemblyRail, alt: 'Rail system on an assembly line', reverse: true },
      { kind: 'gallery', eyebrow: 'Product', title: 'From design', accent: 'to seat.', images: [[img.upholsterySewing, 'Upholstery sewing', 'Upholstery'], [img.orangeLine, 'Worker on a metal structure', 'Structures'], [img.factoryFloor, 'Production plant', 'Plant']] },
    ],
  },
  nubo: {
    hero: { image: img.pillows, alt: 'Bed with knitted pillows in neutral tones' },
    blocks: [
      { kind: 'split', eyebrow: 'Capabilities', title: 'Wellness trends', accent: 'within the market’s reach.', text: 'We develop polyurethane sleep products for our own and third-party brands, with make-to-stock inventory.', points: ['Pillows and mattress toppers', 'Own or third-party brands', 'Low volume', 'B2B2C model'], image: img.pillows, alt: 'Polyurethane pillows', reverse: true },
      { kind: 'quote', image: img.pillows, alt: 'Pillows in neutral tones', text: 'We connect market trends with our clients’ profitability.', by: 'NUBO' },
    ],
  },
  // ——— Talent and Partnerships ———
  talent: {
    hero: { image: img.factoryFloor, alt: 'Workers in a production plant' },
    blocks: [
      { kind: 'split', eyebrow: 'People and suppliers', title: 'An ecosystem that raises', accent: 'the standard.', text: 'We look for people with inspiring leadership and partners who share our operational discipline.', image: img.businessmen, alt: 'Executives talking', cta: contact },
    ],
  },
  work: {
    hero: { image: img.upholsterySewing, alt: 'Upholsterer working at his station' },
    blocks: [
      { kind: 'cards', eyebrow: 'Why Avento', title: 'Grow in an ecosystem', accent: 'that values execution.', items: [['Real learning', 'You work on the plant floor and with clients from day one.'], ['Autonomy', 'Decisions with clear owners and room to propose.'], ['Development', 'Training plans and competency-based growth.']] },
      { kind: 'split', eyebrow: 'Openings', title: 'Apply', accent: 'to our openings.', text: 'Send us your résumé and tell us where you want to contribute. Temporary layout process.', points: ['Production and quality', 'Engineering and design', 'Administration and finance'], image: img.welder, alt: 'Welder working in a plant', cta: contact },
    ],
  },
  supplier: {
    hero: { image: img.assemblyRail, alt: 'Rail system on an assembly line' },
    blocks: [
      { kind: 'steps', eyebrow: 'Process', title: 'Become a', accent: 'strategic partner.', items: [['Step 01', 'Registration', 'Send us your company information.'], ['Step 02', 'Evaluation', 'We review capabilities, quality and compliance.'], ['Step 03', 'Approval', 'We validate samples and documentation.'], ['Step 04', 'Partnership', 'We bring your company into our supply chain.']] },
      { kind: 'split', title: 'What we look for', accent: 'in a supplier.', text: 'Partners who share our standard of quality, compliance and execution.', points: ['Certified quality', 'On-time deliveries', 'Legal compliance'], image: img.orangeLine, alt: 'Production line', reverse: true, cta: contact },
    ],
  },
  // ——— Compliance ———
  compliance: {
    hero: { image: img.glassTower, alt: 'Glass corporate building' },
    blocks: [
      { kind: 'split', eyebrow: 'Legal documentation', title: 'Trust is earned', accent: 'through actions.', text: 'Here you will find the policies and documents that back our compliance.', image: img.businessmen, alt: 'Executives talking' },
    ],
  },
  legal: {
    hero: { image: img.glassTower, alt: 'Glass corporate building' },
    blocks: [
      { kind: 'docs', eyebrow: 'Documents', title: 'Policies', accent: 'and legal documents.', text: 'Temporary layout documents.', items: [['Personal data processing policy', 'PDF · Temporary document'], ['Terms and conditions', 'PDF · Temporary document'], ['SAGRILAFT policy (anti-money laundering)', 'PDF · Temporary document'], ['Business ethics program', 'PDF · Temporary document'], ['Quality policy', 'PDF · Temporary document']] },
    ],
  },
};
export default pages;
