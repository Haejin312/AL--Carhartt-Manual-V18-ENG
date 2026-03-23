// ================================================================
// STANDARD TERMS AND CONDITIONS OF PURCHASE — CARHARTT, INC.
// Source: Standard Terms and Conditions of Purchase (Finished Goods)
// Doc No.: 070314v1 / Effective: 2014-07-03
// ================================================================
const TNC_CATS = [
  'All','Contract & Supply','Shipping & Payment','Quality & Inspection','IP & Confidentiality','Legal & Safety','General'
];

const TNC_DATA = [
  // ── Contract & Supply ──
  { id:'01', num:'1', title:'Vendor Agreement', cat:'Contract & Supply',
    pts:[
      'These T&C apply to all POs issued by Carhartt, Inc. to Vendor, and together with the PO constitute a single agreement ("Agreement")',
      'Vendor acceptance of a PO occurs at whichever comes first: ① signed return of PO or ② commencement of work (start of production or provision of goods)',
      'Carhartt expressly rejects Vendor\'s sales confirmation or any additional/different terms',
      'Any proposal of additional or different terms by Vendor is not treated as a rejection of the PO; the PO is deemed accepted without such terms'
    ]
  },
  { id:'02', num:'2', title:'Supplies', cat:'Contract & Supply',
    pts:[
      'Vendor: responsible for procuring all labor, processes, and materials required to fulfill the PO',
      'If Carhartt designates a "Nominated Supplier" → Vendor must use that supplier',
      '⭐ Even for Nominated materials, the finished goods Vendor bears full responsibility for managing supplier relationships, quality monitoring, regulatory compliance, and invoice payment',
      'Local sourcing is not permitted without written approval from Carhartt'
    ]
  },
  { id:'03', num:'3', title:'Term', cat:'Contract & Supply',
    pts:[
      'Agreement starts: when Vendor accepts (signs PO or commences work)',
      'Agreement ends: whichever comes first — the delivery date specified on the PO or termination under Article 11'
    ]
  },
  { id:'33', num:'33', title:'General Terms', cat:'Contract & Supply',
    pts:[
      'This agreement does not establish a partnership, agency, or joint venture relationship',
      'Carhartt has no exclusive purchase obligation (may purchase from other suppliers concurrently)',
      'Article headings are inserted for convenience only — they are not part of the agreement content',
      'If any provision is found invalid, the remaining provisions remain in effect (severability)',
      'Governing language: English'
    ]
  },

  // ── Shipping & Payment ──
  { id:'04', num:'4', title:'Shipping', cat:'Shipping & Payment',
    pts:[
      'Vendor: packing, marking, and storage must meet Carhartt Product Specification Package and DC Vendor Compliance Manual standards',
      'All goods and containers must display Country of Origin (COO) + information required by regulations and Carhartt',
      'Must use Carhartt-designated carriers, brokers, and routing as specified on the PO',
      'Packing Slip at shipment must include: Vendor name, order number, and quantities',
      '⚠️ All damage and costs arising from improper packing, marking, or storage: fully borne by Vendor',
      'If delivery deadline is missed, Carhartt may instruct air express shipment — cost borne by Vendor'
    ]
  },
  { id:'05', num:'5', title:'Invoices and Payment', cat:'Shipping & Payment',
    pts:[
      'Submit 2 copies of invoice (in Carhartt-accepted format) — domestic US shipments: enclose with goods or mail by next business day',
      'International shipments: enclose original commercial invoice with goods + send fax/email copy at time of shipment',
      'Required invoice fields: order number, plant, and other identifying information / BOL or express receipt (with signature)',
      '⭐ Payment terms: Net 60 days from invoice receipt date',
      '⚠️ No additional charges (taxes, VAT, etc.) may be invoiced — PO price is final',
      'Carhartt may withhold payment until accurate and complete invoice is received',
      'Carhartt may offset debts and credits against invoices (without additional notice)'
    ]
  },
  { id:'06', num:'6', title:'Time and Quantity', cat:'Shipping & Payment',
    pts:[
      'Meeting delivery deadlines is of the essence of this contract (Time is of the Essence)',
      '⭐ Quantity tolerance per SKU (1st quality): (+)5% or (-)2% of the ordered quantity — only shipments within this range are considered complete',
      'Shipment outside the specified delivery date or incomplete shipment → Carhartt may cancel the entire PO',
      'Changes to quantity or delivery date require written approval from Carhartt'
    ]
  },
  { id:'07', num:'7', title:'Late Deliveries', cat:'Shipping & Payment',
    pts:[
      'If the agreed delivery date on the PO is missed, Carhartt\'s options are:',
      '① Reject all or part of the late shipment',
      '② Instruct air express shipment (incremental cost borne by Vendor)',
      '③ Conditionally accept at a discounted price',
      'Any of these choices is at Carhartt\'s sole discretion'
    ]
  },

  // ── Quality & Inspection ──
  { id:'08', num:'8', title:'Inspecting Goods; Auditing Vendor; Other Information', cat:'Quality & Inspection',
    pts:[
      '[ Inspection Right ] Carhartt has the right to visit Vendor facilities and inspect goods — during transit or within a reasonable time after delivery',
      'Failure to inspect or a failed inspection does not constitute acceptance of finished goods',
      '[ Audit Right ] Carhartt has the right to audit records related to imports/exports, customs, COO, and preferential origin (NAFTA, DR-CAFTA, etc.)',
      '⭐ Vendor: must provide records upon Carhartt\'s request',
      '[ No Unauthorized Subcontracting ] Subcontracting is not permitted without written approval from Carhartt\'s VP of Supply Chain or Director of Sourcing',
      'Unauthorized subcontracting = Vendor Default → all open POs immediately cancelled and unpaid',
      '[ Financial Information ] Upon Carhartt\'s request, Vendor must submit financial statements, audit reports, and insurance documents',
      '[ Record Retention ] Vendor must retain records related to PO fulfillment for 7 years after contract end'
    ]
  },
  { id:'09', num:'9', title:'Changes', cat:'Quality & Inspection',
    pts:[
      'Vendor may not change design, fabric, trims, chemical finishes, or components without Carhartt\'s written approval and an approved Product Specification Package',
      'The change approval process applies to all production elements, including locally sourced components',
      'Carhartt may change design, specs, packaging, or delivery method via written notice — Vendor must comply immediately',
      'If changes affect cost or delivery timeline → both parties will negotiate price and delivery adjustments'
    ]
  },
  { id:'10', num:'10', title:'Warranties; Recalls', cat:'Quality & Inspection',
    pts:[
      'Vendor warranties: ① Conformance to Carhartt specs, samples, and Product Specification Package ② Highest quality and workmanship ③ Free of defects ④ Merchantability ⑤ Fit for Carhartt\'s intended purpose ⑥ Full compliance with all applicable laws',
      'Vendor acknowledges awareness of Carhartt\'s intended use and warrants fitness for that use',
      'Vendor must immediately notify Carhartt upon discovering errors in Carhartt\'s specs or drawings',
      '⭐ In the event of a recall: Vendor bears all costs — reimbursement of Carhartt expenses, product recall costs, and all other costs — payable within 30 days of request'
    ]
  },
  { id:'11', num:'11', title:'Cancellation and Termination', cat:'Quality & Inspection',
    pts:[
      '[ Convenience Termination ] Carhartt may cancel a PO without cause with 30 days prior written notice',
      '[ Immediate Termination Grounds (Vendor Default) ]',
      '① Failure to deliver / quality non-conformance / ② Uncured material breach within 10 days / ③ Bankruptcy, insolvency, or liquidation',
      '④ Force Majeure exceeding 30 days / ⑤ Any other grounds permitted by applicable law / ⑥ Code of Conduct violation / ⑦ Unauthorized subcontracting',
      '[ Vendor Actions upon Termination ] ① Deliver completed goods ② Stop further purchasing and production ③ Return Carhartt property ④ Cooperate in orderly wind-down',
      '[ Carhartt Compensation Limit ] ① Price of completed conforming goods ② Actual WIP and raw material costs ③ Cost to protect and return Carhartt property',
      '⚠️ No compensation from Carhartt for standard stock items or raw materials available in the open market',
      'Upon Vendor Default, Carhartt may also: reduce quantities, cancel entire PO, claim damages, and pursue other legal remedies'
    ]
  },
  { id:'12', num:'12', title:'Quality; Nonconforming Goods', cat:'Quality & Inspection',
    pts:[
      'Top priority: maintaining and enhancing Carhartt brand quality and image',
      'For non-conforming goods, Carhartt may: ① reject all or part ② apply chargebacks / cost offsets ③ conditionally accept as "Irregular"',
      '⭐ Non-conforming goods bearing Carhartt\'s trademark that Carhartt does not accept → Vendor must destroy all such goods',
      'Destruction: notify Carhartt 10 days in advance + provide proof of destruction / allow Carhartt to witness',
      '2nd Quality goods may not be sold or disposed of externally without Carhartt\'s approval'
    ]
  },

  // ── IP & Confidentiality ──
  { id:'13', num:'13', title:'Proprietary Rights', cat:'IP & Confidentiality',
    pts:[
      'Vendor acknowledges that the CARHARTT trademark, C logo, and all other intellectual property (patents, copyrights, design rights, etc.) are the exclusive property of Carhartt',
      'All specs, designs, and intellectual property developed or created in the course of fulfilling a PO: owned by Carhartt',
      '⭐ Vendor must immediately notify Carhartt upon discovering third-party infringement of Carhartt trademarks — may not take unilateral legal action (Carhartt\'s prior approval required)',
      'Vendor may not use Carhartt IP for any purpose other than fulfilling the PO',
      'Carhartt confidential information: may only be shared internally on a need-to-know basis (including shareholders, affiliates, and employees)',
      '⚠️ Absolute prohibition on selling or disposing of PO-covered goods and any defective or overproduced units to anyone other than Carhartt'
    ]
  },
  { id:'27', num:'27', title:'Advertising; Publicity', cat:'IP & Confidentiality',
    pts:[
      'Vendor may not use Carhartt trademarks in advertising or promotional materials without Carhartt\'s prior written consent',
      'Vendor may not publicly disclose the existence of its contract with Carhartt without prior consent',
      'Vendor acknowledges that this agreement does not constitute a license grant for Carhartt trademarks'
    ]
  },

  // ── Legal & Safety ──
  { id:'14', num:'14', title:'Indemnification', cat:'Legal & Safety',
    pts:[
      'Vendor must indemnify Carhartt and its directors, officers, shareholders, and customers against all damages, claims, and costs (including attorney fees) arising from:',
      '① Vendor\'s breach of contract / ② Vendor\'s negligence or omission / ③ Defective goods / ④ Design defects / ⑤ Regulatory violations / ⑥ IP infringement',
      'Carhartt retains control of the defense — Vendor bears all defense costs (using Carhartt-approved counsel)',
      'Vendor may not settle without Carhartt\'s written consent (no settlement adverse to Carhartt\'s interests)'
    ]
  },
  { id:'15', num:'15', title:'Insurance', cat:'Legal & Safety',
    pts:[
      'Vendor must maintain the following insurance:',
      '① Workers\' compensation & occupational disease insurance (Statutory Limit)',
      '② Employer\'s liability $2,000,000 per person',
      '③ Commercial general liability $3,000,000 per occurrence (including Products, Completed Operations, and Contractor)',
      '④ Automobile liability $2,000,000 (bodily injury and property damage combined)',
      '⑤ E&O / Professional liability $3,000,000 if applicable',
      'All policies: name "Carhartt, Inc., affiliates and assignees" as additional insured + waiver of subrogation',
      'Certificate of insurance: submit to Carhartt 7 days before work commencement (with 10-day cancellation notice condition)',
      'Send certificate to: Peter Paluzi, Carhartt, Inc., 5750 Mercury Drive, Dearborn, MI 48126'
    ]
  },
  { id:'21', num:'21', title:'Apparel Industry Guidelines', cat:'Legal & Safety',
    pts:[
      'Vendor must fully comply with Carhartt\'s Code of Conduct (COC, Exhibit B)',
      'COC is based on ILO Core Conventions and the Universal Declaration of Human Rights — updated at Carhartt\'s discretion',
      'Vendor must submit compliance documentation upon Carhartt\'s request'
    ]
  },
  { id:'22', num:'22', title:'Consumer Product Safety', cat:'Legal & Safety',
    pts:[
      'Vendor warrants that all goods fully comply with applicable consumer product safety laws (at national, state, and local levels)',
      'Upon Carhartt\'s request, submit General Conformity Certification and test results',
      '⭐ All compliance testing costs: fully borne by Vendor',
      'Applicable laws include: CPSIA (2008), CPSC regulations, and equivalent laws in Canada, EU, and other global markets',
      'Testing must be conducted at Carhartt-designated or appropriately accredited facilities'
    ]
  },
  { id:'23', num:'23', title:'Compliance With Laws', cat:'Legal & Safety',
    pts:[
      'Vendor must comply with all applicable laws and administrative requirements related to PO fulfillment',
      'Scope includes: environmental, labor, wages, working hours, subcontractor selection, discrimination, occupational health & safety, and automotive safety',
      'Includes all laws relating to the country of delivery and all regulations governing manufacturing, labeling, transportation, import/export, and licensing'
    ]
  },
  { id:'24', num:'24', title:'Special Warnings', cat:'Legal & Safety',
    pts:[
      'Before shipping goods containing hazardous materials: provide appropriate warning labels (on goods, containers, and packaging) + written special handling instructions',
      'Purpose: prevent bodily injury and property damage to carriers and Carhartt personnel during handling, transportation, processing, and disposal'
    ]
  },
  { id:'25', num:'25', title:'Customs Matters', cat:'Legal & Safety',
    pts:[
      'Vendor must fully comply with all import/export and customs laws related to the PO and assist Carhartt',
      '⭐ All benefits, credits, and duty drawbacks from trade preferences (NAFTA, DR-CAFTA, etc.): accrue to Carhartt',
      'Upon Carhartt\'s request: submit all documents needed to verify COO, value-added content, and tariff classification',
      'Origin verification and customs record audits: Carhartt\'s right (linked to audit rights under Article 8)'
    ]
  },
  { id:'26', num:'26', title:'Bailed Property', cat:'Legal & Safety',
    pts:[
      'All property provided by Carhartt to Vendor (fabric, trims, patterns, screens, artwork, etc.): remains Carhartt\'s property',
      'Vendor may only use such property for fulfilling the PO; transfer is not permitted without Carhartt\'s prior written consent',
      'Vendor bears the risk of loss or damage — must exercise reasonable care and maintain insurance',
      'Return or deliver to Carhartt-designated location immediately upon Carhartt\'s request (transportation costs borne by Carhartt)'
    ]
  },

  // ── General ──
  { id:'16', num:'16', title:'Entire Agreement; Modifications', cat:'General',
    pts:[
      'PO + these T&C + Exhibits = the entire single agreement (supersedes all prior oral and written discussions)',
      'Amendments or supplements to the PO: only possible via a written document signed by both parties',
      'Carhartt\'s receipt of goods or payment does not constitute acceptance of any changes proposed by Vendor'
    ]
  },
  { id:'17', num:'17', title:'Governing Law; Dispute Resolution', cat:'General',
    pts:[
      'Governing law: Michigan state law (excluding conflict-of-law principles) — UN CISG is excluded',
      'US-based Vendors: exclusive jurisdiction of Michigan state courts and US federal courts',
      'Non-US Vendors: unresolvable disputes → AAA international arbitration (Detroit, Michigan; English; sole arbitrator)',
      'Arbitration costs: borne by each party / Carhartt\'s right to seek injunctive or other interim relief is preserved separately'
    ]
  },
  { id:'18', num:'18', title:'Limitation of Liability', cat:'General',
    pts:[
      'Carhartt is not liable for indirect, incidental, consequential, or punitive damages (including lost profits, business loss, or loss of goodwill)',
      'Carhartt\'s total cumulative liability related to a PO shall not exceed the amount paid under that PO',
      'Vendor\'s remedies: limited exclusively to what is specified in these T&C (exclusive remedy)'
    ]
  },
  { id:'19', num:'19', title:'No Implied Waiver', cat:'General',
    pts:[
      'A party\'s failure to demand performance of a provision does not constitute a waiver of the right to demand performance in the future',
      'Waiver of a specific breach does not constitute waiver of any subsequent breach of the same or any other provision'
    ]
  },
  { id:'20', num:'20', title:'Force Majeure', cat:'General',
    pts:[
      'Non-performance excused only for events beyond reasonable control: war, riots, strikes, fire, flood, acts of God, government orders, etc.',
      '⚠️ Economic recession and financial or operational constraints are not recognized as Force Majeure events',
      'Upon Force Majeure: ① immediately notify the other party ② discuss appropriate temporary alternatives ③ resume performance immediately upon removal of the cause',
      'If Vendor\'s Force Majeure exceeds 30 days → Carhartt may terminate the PO'
    ]
  },
  { id:'28', num:'28', title:'Assignment', cat:'General',
    pts:[
      'Vendor may not assign, pledge, or subcontract rights or obligations without Carhartt\'s prior written approval',
      'A change of more than 50% of Vendor\'s voting control (in a single transaction or series of transactions) is deemed an assignment',
      'Carhartt may assign the PO to a third party without Vendor\'s consent'
    ]
  },
  { id:'29', num:'29', title:'Survival', cat:'General',
    pts:[
      'The following articles survive cancellation or termination of the PO:',
      'Article 5 (Invoices & Payment), Article 8 (Inspection & Audit), Article 10 (Warranties & Recalls),',
      'Article 11 (Cancellation & Termination), Article 12 (Quality & Nonconforming Goods), Article 13 (Proprietary Rights),',
      'Article 14 (Indemnification), Article 15 (Insurance), Article 17 (Governing Law & Dispute Resolution),',
      'Article 18 (Limitation of Liability), Article 32 (Prevailing Language), and this Article 29'
    ]
  },
  { id:'30', num:'30', title:'Notices', cat:'General',
    pts:[
      'All notices: in English, in writing, delivered by ① hand delivery ② mail ③ commercial courier ④ electronic facsimile',
      'Carhartt notice address: 5750 Mercury Drive, Dearborn, Michigan 48126 USA',
      'Attn: President (copy to: Director of Legal Affairs)'
    ]
  },
  { id:'31', num:'31', title:'Equal Employment Opportunity', cat:'General',
    pts:[
      'EEO provisions based on 41 CFR Chapter 60 are incorporated into the PO',
      'Acceptance of the PO = certification of compliance with non-discriminatory employment practices'
    ]
  },
  { id:'32', num:'32', title:'Prevailing Language', cat:'General',
    pts:[
      'These T&C are written in English — the English version is the governing language'
    ]
  },

  // ── Exhibits ──
  { id:'A', num:'Exhibit A', title:'Minimum Insurance Requirements', cat:'Legal & Safety',
    pts:[
      'Send certificate of insurance to: Peter Paluzi, Carhartt, Inc., 5750 Mercury Drive, Dearborn, MI 48126',
      '① Workers\' compensation and occupational disease insurance: Statutory Limit',
      '② Employer\'s liability: $2,000,000 per person',
      '③ Commercial general liability: $3,000,000 per occurrence (including Products, Completed Operations, and subcontractors)',
      '④ Automobile liability: bodily injury $2,000,000/person, property damage $2,000,000/occurrence, or combined single limit $2,000,000',
      '⑤ E&O / Professional liability if applicable: $3,000,000',
      'Certificate of insurance: submit to Carhartt at least 7 days before work commencement / 10 days notice required upon cancellation',
      'Umbrella / excess liability insurance: required if individual policies do not meet minimum limits',
      'All policies must name Carhartt Inc. and its affiliates/assignees as additional insured (ISO CG2026) + waiver of subrogation'
    ]
  }
];
