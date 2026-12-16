export const SITE_NAME='Mental Health Administrator';
export const DOMAIN='mentalhealthadministrator.com';
export const ORIGIN=`https://${DOMAIN}`;
export const EMAIL='hello@mentalhealthadministrator.com';
export const EDITORIAL_TEAM='Mental Health Administrator Editorial Team';

export type Service={
  slug:string;
  title:string;
  summary:string;
  audience:string;
  problem:string;
  tasks:string[];
  deliverables:string[];
  process:{title:string;detail:string}[];
  scenario:string;
  diagram:[string,string,string,string];
  boundaries:string[];
  image:string;
  imageAlt:string;
  inputs:string[];
  qualityControls:string[];
  faqs:{question:string;answer:string}[];
};

type ServiceCore=Omit<Service,'image'|'imageAlt'|'inputs'|'qualityControls'|'faqs'>;

const serviceCore:ServiceCore[]=[
  {
    slug:'mental-health-intake-and-referral-coordination',
    title:'Mental Health Intake and Referral Coordination',
    summary:'Nonclinical administration for receiving inquiries, collecting client-approved demographic details, and routing referral records to qualified practice staff.',
    audience:'Independent clinicians, group practices, and behavioral health organizations with referral inquiries spread across phone, email, portal, and partner channels.',
    problem:'Referral inquiries can stall when contact details, consent status, requested service, source records, and ownership are incomplete or stored in separate places. Qualified staff then spend time locating administrative facts instead of reviewing cases and making clinical decisions.',
    tasks:['Log new inquiries in the client-approved system','Collect only the approved demographic and contact fields','Send client-approved forms and administrative instructions','Record receipt status for consent and referral documents','Check directories for client-specified nonclinical matching fields such as location, hours, and accepted plan','Route complete records to the named licensed or authorized reviewer','Send approved status updates without interpreting symptoms or urgency'],
    deliverables:['Intake administration checklist','Referral inquiry queue','Missing-document follow-up log','Reviewer handoff record','Administrative status message history'],
    process:[{title:'Define the intake fields',detail:'The practice names approved channels, required administrative fields, forms, owners, and routing rules.'},{title:'Collect and organize',detail:'The assistant records supplied information and tracks forms without conducting a clinical interview or screening.'},{title:'Route for qualified review',detail:'The organized record goes to the practice professional responsible for suitability, urgency, and care decisions.'},{title:'Close the administrative loop',detail:'Approved status messages, ownership, and unresolved document requests are recorded.'}],
    scenario:'A group practice receives a referral from a primary care office with a client name and phone number but no signed release or insurance image. The assistant logs the inquiry, sends the practice-approved paperwork, records what arrives, and routes the completed administrative packet to the intake clinician. The clinician, not the assistant, decides whether the practice is appropriate and what happens next.',
    diagram:['Inquiry received','Fields organized','Qualified review','Status recorded'],
    boundaries:['No crisis response, triage, diagnosis, treatment, or clinical screening','No determination of clinical fit, urgency, level of care, or provider appropriateness','No promise of acceptance, appointment availability, benefits, or payment','Any symptom, safety, or urgent concern is transferred to the client-designated qualified professional or emergency pathway without assessment by the assistant']
  },
  {
    slug:'mental-health-appointment-scheduling',
    title:'Mental Health Appointment Scheduling',
    summary:'Administrative calendar support based on provider-approved availability, appointment types, booking rules, and communication templates.',
    audience:'Mental health practices that need consistent scheduling, rescheduling, waitlist, and reminder administration across multiple clinicians or locations.',
    problem:'Calendars become unreliable when appointment lengths, locations, provider availability, cancellation rules, and waitlist ownership are handled inconsistently. Administrative scheduling can reduce the back-and-forth while clinical placement decisions remain with qualified practice staff.',
    tasks:['Maintain provider-approved availability blocks','Book only approved appointment types and durations','Send confirmation, reminder, and preparation templates','Process routine reschedule and cancellation requests','Maintain a waitlist using client-defined administrative criteria','Record no-shows and late cancellations without making fee decisions','Route requests that fall outside scheduling rules to the named practice owner'],
    deliverables:['Current appointment calendar','Scheduling exception queue','Waitlist activity log','Confirmation and reminder history','Daily schedule handoff'],
    process:[{title:'Document booking rules',detail:'The practice supplies availability, appointment labels, durations, locations, restrictions, and exception owners.'},{title:'Process routine requests',detail:'The assistant books, moves, or cancels visits only where the approved rules clearly allow it.'},{title:'Route exceptions',detail:'Clinical questions, unusual placement requests, and rule conflicts go to qualified practice staff.'},{title:'Confirm and reconcile',detail:'The calendar, messages, unresolved requests, and next-day schedule are checked and handed off.'}],
    scenario:'A returning client asks to move a standard follow-up visit because of a work conflict. The assistant offers openings already approved for that provider and visit type, updates the selected time, and sends the standard confirmation. When the client also asks whether the longer gap is clinically safe, the assistant does not answer and routes that question to the clinician.',
    diagram:['Approved calendar','Routine request','Exception routing','Confirmed schedule'],
    boundaries:['No triage, symptom assessment, clinical prioritization, or advice about how long a client can wait','No conversion of appointment type, level of care, or provider assignment without authorized approval','No crisis response or emergency scheduling decisions','No guarantee that a requested time, clinician, benefit, or service will be available']
  },
  {
    slug:'mental-health-client-communication',
    title:'Mental Health Client Communication',
    summary:'Nonclinical inbox, phone, reminder, and follow-up administration using practice-approved messages and routing instructions.',
    audience:'Clinicians and behavioral health office teams whose routine administrative messages compete with documentation, sessions, and practice management work.',
    problem:'Clients need clear answers about forms, office hours, directions, scheduling steps, records requests, and payment processes. When routine communication shares channels with clinical concerns, every message needs a documented owner and a firm boundary between administrative response and professional judgment.',
    tasks:['Monitor assigned administrative inboxes and voicemail queues','Categorize messages using client-defined nonclinical labels','Respond with approved office and process information','Send forms, directions, portal instructions, and reminder templates','Record contact attempts and confirmed receipt','Route clinical, safety, medication, and complaint messages to named staff','Maintain an unresolved-message queue with ownership and timestamps'],
    deliverables:['Administrative communication log','Template response library','Routed-message register','Unresolved contact queue','Daily communication handoff'],
    process:[{title:'Set channels and categories',detail:'The client identifies monitored channels, approved templates, response limits, owners, and emergency notices.'},{title:'Handle routine administration',detail:'The assistant answers only process questions covered by current approved information.'},{title:'Transfer protected topics',detail:'Clinical content, safety concerns, medication questions, and disputes are passed to the designated practice professional.'},{title:'Document the outcome',detail:'Attempts, transfers, responses, acknowledgment, and open ownership are recorded in the approved system.'}],
    scenario:'A client leaves a voicemail asking for the office address, a copy of the telehealth login instructions, and advice about a new medication effect. The assistant sends the approved location and login information, records the contact, and immediately routes the medication portion to the designated clinical team member without interpreting it or suggesting an action.',
    diagram:['Message captured','Admin reply','Protected topic routed','Outcome logged'],
    boundaries:['No counseling, diagnosis, treatment guidance, medication advice, clinical screening, or interpretation of symptoms','No crisis counseling, risk assessment, or determination that a person is safe','No rewriting of clinical messages in a way that changes their meaning','Client-approved emergency language and transfer instructions are followed, but the assistant does not act as an emergency service']
  },
  {
    slug:'behavioral-health-insurance-administration',
    title:'Behavioral Health Insurance Administration',
    summary:'Administrative eligibility, authorization, and payer follow-up based on payer responses and practice-approved procedures, without coverage guarantees.',
    audience:'Behavioral health practices that need organized insurance checks, authorization status tracking, and payer correspondence before and during administrative billing workflows.',
    problem:'Insurance information changes, portal responses can be incomplete, and authorization dates or visit counts can be missed. Staff need the source response captured accurately while benefit interpretation, service selection, and financial decisions remain with authorized practice personnel.',
    tasks:['Collect insurance details through approved channels','Submit eligibility inquiries using payer tools','Record payer-reported benefit information with date and source','Track authorization requests prepared or approved by authorized staff','Monitor authorization dates and payer-reported unit or visit status','Request missing administrative documents','Route inconsistent responses and coverage questions to the practice owner'],
    deliverables:['Eligibility response record','Authorization status tracker','Payer contact log','Missing-information queue','Coverage exception handoff'],
    process:[{title:'Confirm required inputs',detail:'The practice defines required member fields, payer channels, approved services, responsible reviewers, and documentation rules.'},{title:'Retrieve source responses',detail:'The assistant submits administrative inquiries and records the payer response without converting it into a guarantee.'},{title:'Track and follow up',detail:'Open requests, stated dates, document needs, and contact attempts remain visible in a controlled queue.'},{title:'Hand off exceptions',detail:'Conflicts, denials, clinical criteria, and financial decisions go to authorized practice staff.'}],
    scenario:'Before a scheduled series of visits, the assistant checks the payer portal and records that the response lists a deductible, a stated copayment, and an authorization requirement. The assistant captures the response date and reference number and sends the requirement to the practice owner. The assistant does not tell the client that treatment is covered or decide which clinical information supports authorization.',
    diagram:['Member data','Payer response','Status tracking','Owner review'],
    boundaries:['No guarantee of eligibility, coverage, authorization, reimbursement, or client responsibility','No interpretation of plan language as legal, financial, or clinical advice','No selection of diagnosis, procedure, modifier, or medical-necessity rationale','No submission of clinical facts unless supplied and approved by an authorized practice professional']
  },
  {
    slug:'mental-health-billing-and-claims-follow-up',
    title:'Mental Health Billing and Claims Follow-Up',
    summary:'Administrative claim status, payment posting support, and follow-up from approved source records, without coding or billing judgment.',
    audience:'Mental health practices with outstanding claims, payer requests, remittance records, and client account questions that need consistent administrative follow-through.',
    problem:'Claims can remain unresolved because status responses, remittance details, requests for records, and next owners are scattered. A structured queue can keep administrative follow-up moving without allowing an assistant to choose codes, alter clinical documentation, or determine what anyone owes.',
    tasks:['Reconcile encounters to charges supplied by authorized staff and document missing or duplicate lines.', 'Assemble draft superbills from approved session and billing records and maintain an issuance log.', 'Record codes or modifier references cited in denial notices and assign the case to the qualified billing reviewer.', 'Track approved billing reminders and send payment-status questions to the practice’s financial owner.','Submit claim files already approved by authorized practice staff','Check payer acceptance and claim status','Record payer messages, reference numbers, and stated reasons','Post payments and adjustments from approved remittance instructions','Prepare administrative correction queues without changing codes','Track record requests and appeal deadlines for authorized owners','Send approved account-status messages that avoid collection pressure'],
    deliverables:['Claim status work queue','Payer follow-up log','Remittance posting record','Correction and documentation request list','Authorized-owner deadline report'],
    process:[{title:'Receive approved billing inputs',detail:'The practice provides finalized charges, codes, claim data, posting rules, and authorized decision owners.'},{title:'Submit and monitor',detail:'The assistant transmits approved records and captures acceptance, rejection, pending, or processed status.'},{title:'Organize response work',detail:'Payer statements and requests are logged without changing clinical or coding content.'},{title:'Route for decision and close',detail:'Authorized staff resolve coding, appeal, refund, balance, and write-off questions before administrative completion.'}],
    scenario:'A payer marks a submitted claim as rejected because a subscriber identifier does not match its file. The assistant records the exact payer message and reference number, checks the client-supplied registration record, and places the discrepancy in the authorized correction queue. The assistant does not replace the identifier, change a code, bill the client, or characterize the rejection as a denial.',
    diagram:['Approved claim','Status check','Exception queue','Authorized closure'],
    boundaries:['No diagnosis or procedure code selection, coding validation, modifier choice, or medical-necessity judgment','No alteration of clinical notes, dates, charges, or claim facts without authorized direction','No decision on appeals, refunds, write-offs, collections, client balances, or financial hardship','No promise of payer reimbursement or statement that a claim is payable']
  },
  {
    slug:'mental-health-ehr-and-records-administration',
    title:'Mental Health EHR and Records Administration',
    summary:'Controlled nonclinical support for document indexing, record request tracking, demographic updates, and authorized file maintenance.',
    audience:'Mental health organizations that need orderly electronic records, request logs, document naming, and access handoffs without delegating clinical authorship or release decisions.',
    problem:'Misfiled forms, duplicate profiles, incomplete indexes, and untracked record requests make authorized work harder to find. Administrative maintenance can improve order, but clinical notes, amendment decisions, disclosure authority, and retention policy require qualified ownership.',
    tasks:['Record the requested documents, evidence of authorization, and delivery status for each records request. Prepare the approved inventory for the records owner.', 'Use the approved portal-access checklist and route staff or clinician messages under the practice’s written triage protocol.','Index received documents using client-approved categories','Update approved demographic and contact fields from source records','Identify possible duplicate profiles for authorized review','Track consent, release, and records-request status','Prepare document inventories for designated reviewers','Apply approved naming and filing conventions','Record access changes and unresolved data-quality exceptions'],
    deliverables:['Document index','Records-request tracker','Possible-duplicate review queue','Missing or misfiled document report','Access and change log'],
    process:[{title:'Define record controls',detail:'The client specifies systems, document types, naming rules, permitted fields, access roles, and authorized reviewers.'},{title:'Organize approved content',detail:'The assistant files and indexes received material without creating or interpreting clinical documentation.'},{title:'Flag exceptions',detail:'Possible duplicates, conflicting data, release questions, and amendment requests go to an authorized owner.'},{title:'Reconcile and document',detail:'Approved changes, request status, access updates, and remaining exceptions are logged.'}],
    scenario:'A practice receives a signed external assessment, a release form, and a request for records on the same day. The assistant indexes the incoming documents under approved labels and logs the request, but notices two profiles with similar names. The assistant pauses filing to the uncertain profile and asks the records owner to resolve identity and release authority before any disclosure occurs.',
    diagram:['Controlled receipt','Approved indexing','Exception review','Logged resolution'],
    boundaries:['No creation, completion, interpretation, or amendment of clinical notes','No independent decision to merge profiles, release records, approve access, or change retention periods','No clinical screening, diagnosis, treatment, or abstraction that requires professional judgment','No claim of HIPAA compliance, certification, or availability of a business associate agreement']
  },
  {
    slug:'mental-health-provider-credentialing-support',
    title:'Mental Health Provider Credentialing Support',
    summary:'Administrative collection, roster maintenance, portal entry, and status follow-up for provider applications under authorized review.',
    audience:'Solo clinicians, group practices, and behavioral health organizations managing payer enrollment, recredentialing, directory, and roster administration.',
    problem:'Credentialing files depend on dates, source documents, portal entries, attestations, and payer follow-up. Missing items can delay processing, but only providers and authorized organization leaders can attest to accuracy, resolve professional disclosures, or determine enrollment eligibility.',
    tasks:['Maintain provider document and expiration checklists','Request current copies of client-specified source documents','Enter approved information into payer or roster forms','Track application, revalidation, and directory status','Log payer requests and reference numbers','Prepare discrepancy lists for provider review','Schedule reminders for provider-controlled attestations and renewals'],
    deliverables:['Credentialing document checklist','Application status dashboard','Expiration and revalidation calendar','Payer correspondence log','Provider attestation queue'],
    process:[{title:'Build the source checklist',detail:'The organization defines required documents, systems, dates, providers, and authorized signers.'},{title:'Prepare administrative entries',detail:'The assistant organizes source facts and enters only information supported by approved records.'},{title:'Obtain authorized review',detail:'The provider or authorized leader checks disclosures, professional facts, and attestations before submission.'},{title:'Track payer status',detail:'Requests, responses, directory updates, deadlines, and unresolved discrepancies are recorded.'}],
    scenario:'A payer requests an updated license copy and a fresh provider attestation for recredentialing. The assistant adds the request to the tracker, obtains the current public-source document through the approved process, and prepares the portal record. The clinician reviews the professional details and personally completes the attestation before the assistant records the payer confirmation number.',
    diagram:['Source checklist','Admin preparation','Provider attestation','Payer tracking'],
    boundaries:['No signature, attestation, or representation on behalf of a provider or authorized official','No determination of licensure, credentialing eligibility, network acceptance, or regulatory compliance','No alteration or concealment of sanctions, work history, disclosures, or professional facts','No legal advice, compliance certification, or guarantee of enrollment or directory accuracy']
  },
  {
    slug:'mental-health-practice-reporting-and-workflows',
    title:'Mental Health Practice Reporting and Workflows',
    summary:'Administrative dashboards, queue definitions, process documentation, and handoff routines built from client-approved operational data.',
    audience:'Mental health practice owners and operations leaders who need visibility into scheduling, intake, claims, records, and administrative workload without clinical performance scoring.',
    problem:'Operational work is difficult to improve when teams use inconsistent statuses, reports mix unlike measures, and no one owns aging items. Clear definitions and handoffs can show where administrative work is waiting while avoiding conclusions about care quality or clinical outcomes.',
    tasks:['Document administrative workflow stages and owners','Define data fields from client-approved source systems','Build routine counts for inquiries, appointments, claims, and open requests','Maintain aging and exception queues','Reconcile dashboard totals to named source reports','Draft standard operating steps for authorized review','Record approved workflow changes and effective dates'],
    deliverables:['Administrative operations dashboard','Workflow and ownership map','Aging and exception report','Metric definition register','Versioned procedure record'],
    process:[{title:'Choose operational questions',detail:'The practice identifies decisions, source systems, measures, exclusions, owners, and access limits.'},{title:'Define and reconcile',detail:'The assistant documents each measure and checks output against the named administrative source.'},{title:'Publish controlled views',detail:'Approved dashboards and queues are shared only with designated users and include reporting dates and limitations.'},{title:'Review workflow changes',detail:'Practice leaders interpret results, approve process changes, and own any clinical or management conclusion.'}],
    scenario:'A practice owner wants to understand why new-client scheduling is slowing down. The assistant maps timestamps for inquiry receipt, missing forms, clinician review, and first offered appointment, then prepares a weekly administrative aging report. The owner discovers that unsigned forms are the largest queue and changes the reminder process. The report does not score clinicians or infer treatment quality.',
    diagram:['Defined sources','Reconciled measures','Controlled dashboard','Owner decision'],
    boundaries:['No clinical outcome analysis, quality-of-care judgment, diagnosis, treatment recommendation, or provider ranking','No use of a proxy metric to make decisions about an individual client or clinician','No legal, financial, privacy, or compliance certification based on a dashboard','No access expansion or new data collection without client authorization and a documented operational need']
  },
  {
    slug: 'mental-health-virtual-receptionist-services',
    title: 'Mental Health Virtual Receptionist',
    summary: 'Answer calls within agreed coverage, capture new-client inquiries, and send a usable message or confirmed appointment to the responsible practice owner.',
    audience: 'Counseling and behavioral health practices with a defined front-desk queue, approved calendar rules, and staff available for clinical or urgent handoffs.',
    problem: 'When calls interrupt the front desk, the booking or callback can end up in a different place from the original message. Use one call log tied to the approved calendar and routing map so each request reaches someone who can complete it.',
    tasks: ['Answer the assigned number during agreed coverage and use current client-approved greetings and identity checks.', 'Capture approved inquiry information and book or reschedule only appointments that fit the practice’s written rules.', 'Use the practice’s message categories and record the call outcome, callback instructions, and receiving owner.', 'Follow the published after-hours or overflow route and its fallback instructions.'],
    deliverables: ['A call log with disposition, callback route and next owner', 'Confirmed appointments with calendar reference and booking status', 'An open-message and urgent-handoff list for front-desk review'],
    process: [{ title: 'Review the coverage and routing map', detail: 'Agree who answers which queue, when overflow applies, and which contacts accept urgent messages.' }, { title: 'Identify the administrative request', detail: 'Capture only permitted information after the relevant verification step. Use the current booking and message rules.' }, { title: 'Confirm the appointment or the next owner', detail: 'Write the outcome in the approved system. Mark messages with the designated destination and callback expectation.' }, { title: 'Reconcile calls and open messages', detail: 'At the agreed handoff, review unresolved callbacks and confirm required transfers reached the receiving team.' }],
    scenario: 'A new caller asks for an appointment and then asks whether a particular treatment is appropriate. The receptionist captures the permitted intake details and follows the practice’s routing rule for the clinical question. The intake owner sees the original question, the caller’s callback preference, and whether a booking was made.',
    diagram: ['Incoming call', 'Approved action', 'Call record', 'Practice owner'],
    boundaries: ['Clinical staff handle assessment, triage, crisis response, and care recommendations.', 'Your practice sets allowable booking types, escalation routes, and coverage windows.', 'Protected information stays within approved systems and communication channels.'],
  },
  {
    slug: 'mental-health-telehealth-billing',
    title: 'Behavioral Health Telehealth Billing Support',
    summary: 'Prepare telehealth billing records using your approved payer instructions, and route visit details or billing exceptions to the practice’s qualified owner.',
    audience: 'Behavioral health billing teams with recurring remote visits, varying payer instructions, and an established coding or billing reviewer.',
    problem: 'A remote visit can be complete on the calendar and still be missing a detail the billing reviewer needs. Put the encounter reference, modality, date, approved payer instructions, and open question on the same worklist. Keep the visit pending while the responsible owner answers.',
    tasks: ['Compare the completed remote-visit worklist to charge records prepared by authorized practice staff.', 'Check that modality, required administrative fields, and approved documentation references appear on the record.', 'Track missing information or a conflict between the clinic’s approved instructions and the record, including audio-only cases requiring review.', 'Record payer rejection or request details verbatim, and route the item to the person authorized to update the claim.'],
    deliverables: ['A telehealth encounter-to-charge worklist with source references', 'An exception queue showing missing detail, payer question, or conflicting instruction', 'An approved-claim handoff with status and receiving owner'],
    process: [{ title: 'Set the approved billing checklist', detail: 'The billing lead provides payer-specific instructions, effective dates, required fields, and a route for unresolved visit facts.' }, { title: 'Check the encounter against the supplied record', detail: 'Compare dates, modality and administrative fields with the approved source. Record any gap without inferring from the calendar or from an earlier visit.' }, { title: 'Return unclear items to the practice', detail: 'Give the billing or clinical owner the source and exact missing detail, then record who owns it and when the queue should be reviewed.' }, { title: 'Record the authorized disposition', detail: 'Record the approved action and claim status. Keep rejected items visible until the owner resolves or transfers them under the practice’s rules.' }],
    scenario: 'A video appointment was switched to phone. The schedule still displays a video visit, and the completed encounter record lacks the updated modality. The assistant puts it on the exception worklist and asks the authorized practice owner for the confirmed facts. The billing lead uses those facts and the applicable payer instructions to decide the billing treatment.',
    diagram: ['Completed encounter', 'Source check', 'Exception routing', 'Billing owner review'],
    boundaries: ['Your billing or coding owner determines place of service, modifiers, and coding.', 'Authorized clinical staff confirm encounter facts and approve any record amendment.', 'Your practice handles payer interpretation, appeal decisions, and communications about reimbursement.'],
  },
  {
    slug:'psychiatric-medication-refill-coordination',
    title:'Psychiatric Refill Request Coordination',
    summary:'Log refill requests, route them to the prescribing team, and track pharmacy follow-up under your practice’s instructions.',
    audience:'Psychiatric practices with patient and pharmacy messages coming through multiple approved channels and a prescribing team that owns every refill decision.',
    problem:'A patient and a pharmacy can contact the practice about the same refill before either sees a reply. Each message may then look like a separate task, and the next owner may have no record of who is waiting. A dedicated queue keeps the source messages, assigned reviewer, and most recent confirmed status together until the practice records the next step.',
    tasks:[
      'Capture requests received through the practice’s approved channels, using only the fields permitted for that channel. Attach or link the original message in the designated system.',
      'Check administrative details such as the request source, callback information, named pharmacy, and assigned prescribing team. Hold conflicting details for the authorized reviewer rather than overwriting the record.',
      'Link apparent duplicate contacts for the same request. Preserve each source and its timestamp so staff can tell when the patient and pharmacy last contacted the practice.',
      'Route the case to the assigned prescribing team. Track receipt, items awaiting review, and practice-approved follow-up dates.',
      'Give the backup reviewer the last contact and next follow-up for open requests when coverage changes.',
      'Record approved administrative status updates and pharmacy acknowledgments where the practice authorizes them. Document the outcome and next owner from the approved system.',
    ],
    deliverables:[
      'Refill request queue with source, receiving owner, status, and next administrative action',
      'Exception list for missing details, duplicate contacts, and pharmacy discrepancies',
      'Dated log of prescriber handoffs and approved patient or pharmacy status contacts',
      'Open-item handoff showing the last confirmed action and accountable owner',
    ],
    process:[
      {title:'Record the original request',detail:'Use the approved channel and identity steps before accessing the record. Log when it arrived and who submitted it. Follow the practice’s designated routing instructions for any message that raises a clinical or safety concern.'},
      {title:'Prepare the administrative handoff',detail:'Check the required routing fields and link repeated messages to the case. Flag a missing or conflicting pharmacy or owner for review. Keep the source message intact so clinical staff can see what was reported.'},
      {title:'Track review and follow-up',detail:'Send the case to the authorized prescribing team and record the handoff. If the pharmacy asks for status, use the practice’s approved response or handoff route. Leave the case pending when no official decision is recorded.'},
      {title:'Close from the approved record',detail:'Use the clinic’s completion rule and record the supporting status, such as an accepted handoff or a confirmed administrative response. Give the backup owner a list of anything still open at shift change.'},
    ],
    scenario:'A patient submits a portal request and the pharmacy follows up by phone. The coordinator links both contacts to one queue item, records the time and requester of each, and sends it to the prescribing team. The pharmacy sees only the status the practice has authorized for that channel. The authorized team records the decision in its clinical system.',
    diagram:['Refill request','Administrative queue','Prescriber review','Status logged'],
    boundaries:[
      'Prescribers decide whether a refill is appropriate and own the prescription, dose, quantity, and timing.',
      'The support role handles administrative routing and status tracking. Authorized practice staff send, change, or transfer prescriptions and reconcile medication records.',
      'Safety concerns, medication questions, and any request that calls for clinical judgment follow the practice’s designated clinical or urgent pathway.',
      'Use only approved records, channels, and permissions. The practice decides what can be disclosed to a patient or pharmacy.',
    ],
  },
];

const serviceImages:Record<string,string>={
 'psychiatric-medication-refill-coordination':'/images/services/psychiatric-medication-refill-coordination.webp',
 'mental-health-telehealth-billing':'/images/services/mental-health-telehealth-billing.webp',
 'mental-health-virtual-receptionist-services':'/images/services/mental-health-virtual-receptionist-services.webp',
 'mental-health-intake-and-referral-coordination':'/images/services/mental-health-intake-and-referral-coordination.webp',
 'mental-health-appointment-scheduling':'/images/services/mental-health-appointment-scheduling.webp',
 'mental-health-client-communication':'/images/services/mental-health-client-communication.webp',
 'behavioral-health-insurance-administration':'/images/services/behavioral-health-insurance-administration.webp',
 'mental-health-billing-and-claims-follow-up':'/images/services/mental-health-billing-and-claims-follow-up.webp',
 'mental-health-ehr-and-records-administration':'/images/services/mental-health-ehr-and-records-administration.webp',
 'mental-health-provider-credentialing-support':'/images/services/mental-health-provider-credentialing-support.webp',
 'mental-health-practice-reporting-and-workflows':'/images/services/mental-health-practice-reporting-and-workflows.webp'
};

type ServiceDepth=Pick<Service,'imageAlt'|'inputs'|'qualityControls'|'faqs'>;
const serviceDepth:Record<string,ServiceDepth>={
 'psychiatric-medication-refill-coordination':{
  imageAlt:'Clinic administrator comparing a printed record with an on-screen worklist',
  inputs:[
   'Approved patient and pharmacy intake channels, identity checks, and permitted fields',
   'Named prescribing team, backup reviewer, and administrative and urgent routing instructions',
   'Queue statuses, approved message templates, and the evidence required to close an administrative item',
  ],
  qualityControls:[
   'Check requests against the original source and preserve timestamps when linking repeat contacts.',
   'Keep each open item assigned to a named owner. Confirm which handoffs were accepted before the next shift takes over.',
   'Verify any outward status message against the recorded practice decision and channel-specific permissions.',
  ],
  faqs:[
   {question:'Can the coordinator approve or submit a refill?',answer:'The coordinator logs the request and routes it for review. The authorized prescribing team makes the decision and issues any prescription through the practice’s process.'},
   {question:'What happens if the patient and pharmacy both call?',answer:'Link both contacts to the same item under the practice’s duplicate rules. The prescribing team receives one case with the source and timestamp of each message.'},
   {question:'What if a patient wants to change pharmacies?',answer:'Record the requested administrative details using the approved intake process and route the change to the authorized team. The coordinator tracks its status and uses only the approved follow-up message.'},
  ],
 },
 'mental-health-telehealth-billing':{
  imageAlt: 'Clinic administrator comparing encounter and billing worklists at a desk',
  inputs: ['Completed encounter queue and authorized charge records', 'Practice-approved payer and modality checklist with effective dates', 'Named billing and clinical owners and access limited to the assigned queue'],
  qualityControls: ['Check encounter, source reference, and billing period together', 'Hold missing modality or conflicting payer instructions for review', 'Reconcile the exception queue to its named owner before clearing items'],
  faqs: [{ question: 'Who decides which modifier or place of service to use?', answer: 'Your qualified billing or coding owner applies the current instructions to the confirmed visit. The assistant captures the source and routes the missing or conflicting details.' }, { question: 'What happens when a visit switches from video to phone?', answer: 'Flag the modality difference against the approved encounter record. The practice confirms what occurred and the billing owner determines the next action.' }, { question: 'Can the support team monitor rejected claims?', answer: 'Yes. It can record the exact reason, source, claim status and follow-up date. Your authorized reviewer approves changes and any resubmission.' }],
 },
 'mental-health-virtual-receptionist-services':{
  imageAlt: 'Practice staff member handling a call at an office workstation',
  inputs: ['Authorized call queue and agreed coverage window', 'Approved greeting, identity steps, scheduling rules and transfer directory', 'Urgent message and after-hours routing instructions'],
  qualityControls: ['Sample messages against permitted fields and urgency rules', 'Confirm calendar changes agree with booking instructions', 'Review unresolved transfers and callbacks at the agreed handoff'],
  faqs: [{ question: 'Can the receptionist schedule and reschedule by phone?', answer: 'Yes, when the practice releases the slots, appointment types and administrative decision rules. Send clinical questions and exceptions to the named owner.' }, { question: 'How does overflow or after-hours handling work?', answer: 'Agree the specific hours, switch-over rule, approved message and fallback before launch. The practice retains responsibility for its urgent and clinical response arrangements.' }, { question: 'What happens when a caller asks for clinical advice?', answer: 'Follow the practice’s approved routing procedure and document the handoff. Qualified practice staff handle clinical questions and urgent assessment.' }],
 },
 'mental-health-intake-and-referral-coordination':{
  imageAlt:'Mental health intake coordinator reviewing a referral form before a documented handoff',
  inputs:['Approved inquiry channels','Required contact and demographic fields','Current forms and consent steps','Named intake reviewer and exception rules'],
  qualityControls:['Required-field check before handoff','Consent status recorded from source','Every inquiry assigned to an owner','Protected concerns routed without interpretation'],
  faqs:[{question:'Can the assistant decide whether a referral is appropriate?',answer:'No. The assistant organizes approved administrative facts, then a licensed or authorized practice professional decides fit, urgency, and next steps.'},{question:'What happens when a referral packet is incomplete?',answer:'Missing items are recorded, approved requests are sent, and the inquiry remains visible until the material arrives or an owner takes over.'},{question:'Can this include phone, email, and portal inquiries?',answer:'Yes, when the practice approves each channel, defines required fields, supplies access, and names owners for exceptions and protected questions.'}]
 },
 'mental-health-appointment-scheduling':{
  imageAlt:'Practice administrator updating an approved appointment schedule at a shared workspace',
  inputs:['Provider-approved availability','Appointment types and durations','Reminder, cancellation, and waitlist rules','Named owner for scheduling exceptions'],
  qualityControls:['Booking checked against visit rules','Confirmation reconciled to the calendar','Exceptions held for authorized review','Daily unresolved schedule handoff'],
  faqs:[{question:'Can the assistant choose a visit type or clinician?',answer:'Only when an explicit administrative rule applies. Clinical fit, priority, and changes in care remain with qualified practice staff.'},{question:'How are waitlist requests handled by the assistant?',answer:'The assistant follows defined nonclinical criteria, records contact attempts, and offers only openings approved for that provider and visit type.'},{question:'Can reminders vary by appointment location?',answer:'Yes. Approved templates can reflect office or telehealth instructions while protected and clinical questions go to the designated owner.'}]
 },
 'mental-health-client-communication':{
  imageAlt:'Support professional listening carefully during a private client conversation',
  inputs:['Assigned inboxes and phone queues','Approved response templates','Message categories and routing rules','Recipients for clinical and safety messages'],
  qualityControls:['Sender and channel recorded','Replies limited to approved information','Protected topics transferred accurately','Unresolved messages retain owner and timestamp'],
  faqs:[{question:'Which client messages can an assistant answer?',answer:'The role can answer approved administrative questions about forms, office details, scheduling steps, directions, and portal instructions.'},{question:'How are clinical or medication questions handled?',answer:'The assistant does not answer them. The original concern is documented and routed promptly to the named qualified team member.'},{question:'Can this cover voicemail and an online inbox?',answer:'Yes. Each channel needs approved access, coverage expectations, templates, categories, and a destination for nonroutine messages.'}]
 },
 'behavioral-health-insurance-administration':{
  imageAlt:'Administrator reviewing insurance eligibility documents and source records',
  inputs:['Client-supplied member details','Approved payer inquiry procedures','Authorized service and authorization records','Owner for coverage conflicts'],
  qualityControls:['Response captured with date and source','Reported values separated from guarantees','Authorization status checked','Conflicts routed without interpretation'],
  faqs:[{question:'Does an eligibility response guarantee coverage?',answer:'No. The assistant records what the payer source reports at that time without promising coverage, reimbursement, or client responsibility.'},{question:'Can the assistant prepare authorization administration?',answer:'Administrative fields and status may be supported, but clinical criteria, diagnosis facts, and service decisions stay with authorized professionals.'},{question:'How are conflicting payer responses handled?',answer:'Each response and reference is preserved, then the conflict is sent to the designated owner rather than resolved by unsupported interpretation.'}]
 },
 'mental-health-billing-and-claims-follow-up':{
  imageAlt:'Billing administrator reconciling claim status and payer records at a desk',
  inputs:['Approved final claim files','Payer status procedures','Approved remittance instructions','Owners for coding and appeal decisions'],
  qualityControls:['Payer references retained','Posting reconciled to instructions','No code or clinical record changed','Deadlines assigned to owners'],
  faqs:[{ question: 'What happens when a session has no approved charge?', answer: 'Compare the completed encounter to the approved charge worklist and flag the missing record. The qualified billing owner reviews the encounter, selects any codes or modifiers, and approves the charge.' }, { question: 'Can you prepare superbills for practice review?', answer: 'Yes. Use the practice’s template and approved encounter and billing details. The authorized owner checks the draft, approves issuance, and chooses the delivery route. Log the approved issue date and any replacement version.' }, { question: 'How do you track recurring coding denials?', answer: 'Link the denial message to the original submission, reason, and action history. Keep similar cases grouped for the billing lead to review. The lead authorizes any correction, appeal or resubmission.' }, { question: 'Can the assistant follow up on a patient balance?', answer: 'Use approved wording and identity checks to send routine reminders and record status, payment reports or disputes. The practice’s financial owner determines the balance and handles repayment terms, disputes, refunds and collection decisions.' },{question:'Can an assistant correct a rejected claim independently?',answer:'No. The payer message is organized while authorized staff approve any change to identifiers, codes, charges, or clinical facts.'},{question:'What does claims follow-up produce?',answer:'The practice receives a current queue, payer references, posting records, document requests, deadlines, and ownership for unresolved decisions.'},{question:'Can the assistant tell a client what they owe?',answer:'Only an approved status message may be sent. Balances, hardship, refunds, collections, and interpretation remain with authorized staff.'}]
 },
 'mental-health-ehr-and-records-administration':{
  imageAlt:'Records administrator indexing approved documents in a controlled digital workspace',
  inputs:['Approved systems and access roles','Document categories and naming rules','Records-request procedures','Authorized disclosure and retention owners'],
  qualityControls:['Identity checked before indexing','Possible duplicates paused','Release status verified','Changes recorded in approved systems'],
  faqs:[{ question: 'Who approves what is released and how it is sent?', answer: 'The records owner verifies authority, chooses the permitted documents and channel, and approves delivery. The assistant logs the request, approved delivery instructions, receipt or delivery confirmation, and any exception.' }, { question: 'Can the assistant help with portal access or route messages?', answer: 'Yes, for documented administrative steps. Use the practice’s identity procedure, record status and escalation, and send protected or clinical matters to the designated owner. Authorized staff approve access exceptions and determine the response.' },{question:'Can an assistant amend clinical documentation?',answer:'No. Work is limited to administrative indexing, status tracking, and approved fields. Clinical authorship and amendments stay with authorized professionals.'},{question:'What happens with possible duplicate profiles?',answer:'Both records are flagged and uncertain filing or disclosure pauses until the authorized records owner resolves identity.'},{question:'Can records requests be tracked without release authority?',answer:'Yes. Receipt, paperwork, dates, and ownership can be tracked while the practice retains all disclosure decisions.'}]
 },
 'mental-health-provider-credentialing-support':{
  imageAlt:'Credentialing coordinator checking provider source documents and renewal details',
  inputs:['Provider roster and checklist','Current approved source documents','Payer forms and portal procedures','Authorized provider or organization signer'],
  qualityControls:['Entries traced to source','Renewal dates checked','Discrepancies held for review','Attestations left to signers'],
  faqs:[{question:'Can an assistant attest for a clinician?',answer:'No. Providers or authorized leaders review professional facts and personally complete required signatures, attestations, and disclosures.'},{question:'Which credentialing tasks are administrative?',answer:'Checklists, approved data entry, roster maintenance, reminders, correspondence logs, and status follow-up can follow written procedures.'},{question:'Does tracking guarantee payer enrollment?',answer:'No. Tracking reports items, requests, statuses, and owners without guaranteeing enrollment, acceptance, timing, or directory accuracy.'}]
 },
 'mental-health-practice-reporting-and-workflows':{
  imageAlt:'Operations administrator reviewing practice workflow reports and aging queues',
  inputs:['Approved source systems','Metric definitions and exclusions','Workflow stages and owners','Practice leader for interpretation'],
  qualityControls:['Measures tied to named source','Totals reconciled','Dates and limitations shown','Changes versioned after approval'],
  faqs:[{question:'Can reporting evaluate clinical quality?',answer:'No. This scope covers administrative workload, status, and aging. Clinical outcomes and provider judgments are outside the assignment.'},{question:'What can an administrative dashboard show?',answer:'It can show defined counts and queues for inquiries, appointments, requests, claims statuses, aging items, and handoff ownership.'},{question:'Who decides what changes after a report?',answer:'Practice leaders interpret the information and approve changes. The assistant documents the workflow but makes no clinical or management conclusion.'}]
 }
};

export const services:Service[]=serviceCore.map((service)=>({
 ...service,
 image:serviceImages[service.slug],
 ...serviceDepth[service.slug]
}));

export const serviceGroups={
  access:['mental-health-intake-and-referral-coordination','mental-health-appointment-scheduling','mental-health-client-communication','mental-health-virtual-receptionist-services','psychiatric-medication-refill-coordination'],
  revenue:['behavioral-health-insurance-administration','mental-health-billing-and-claims-follow-up','mental-health-telehealth-billing'],
  operations:['mental-health-ehr-and-records-administration','mental-health-provider-credentialing-support','mental-health-practice-reporting-and-workflows']
} as const;

export function serviceGroupFor(slug:string){
  if((serviceGroups.access as readonly string[]).includes(slug))return 'access';
  if((serviceGroups.revenue as readonly string[]).includes(slug))return 'revenue';
  return 'operations';
}

export function serviceTitleSuffix(slug:string){
  const group=serviceGroupFor(slug);
  if(group==='access')return 'for Mental Health Practices';
  if(group==='revenue')return 'for Behavioral Health Administration';
  return 'for Mental Health Practice Operations';
}

export const basePaths=['/','/about','/services','/contact-us','/blog','/research','/alternatives','/resources','/privacy','/terms'];
export const sitemapPaths=[...basePaths,...services.map(service=>`/services/${service.slug}`)];
