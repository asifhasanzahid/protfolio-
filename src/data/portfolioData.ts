import asifPortraitStudio from '../assets/images/asif_portrait_studio_1796801941347.jpg';

export type CapabilityCategory = 'all' | 'llm' | 'factuality' | 'multimodal';

export interface CapabilityItem {
  id: string;
  title: string;
  category: Exclude<CapabilityCategory, 'all'>;
  categoryLabel: string;
  summary: string;
}

export interface WorkflowStage {
  number: string;
  title: string;
  summary: string;
  focusPoints: string[];
  outputArtifact: string;
}

export interface RubricRow {
  dimension: string;
  responseA: string;
  responseB: string;
  note: string;
}

export interface FactClaimRow {
  claim: string;
  verdict: 'Verified' | 'Unsupported' | 'Partially Accurate';
  source: string;
  evidenceNote: string;
}

export interface TranslationComparison {
  sourceBengali: string;
  transliteration: string;
  candidateA: string;
  candidateB: string;
  preferred: 'Candidate B';
  analysis: {
    dimension: string;
    finding: string;
  }[];
}

export interface TimestampEvent {
  window: string;
  observableAction: string;
  objectsInFrame: string;
  assumptionGuard: string;
}

export interface EvaluationSpecimen {
  id: string;
  index: string;
  discipline: string;
  formatLabel: string;
  title: string;
  excerpt: string;
  scopeNote: string;
  promptOrSource: string;
  verdictHeadline: string;
  rationale: string;
  featured?: boolean;
  type: 'ranking' | 'factcheck' | 'bilingual' | 'multimodal';
  rankingData?: {
    responseA: string;
    responseB: string;
    winner: string;
    rubric: RubricRow[];
  };
  factCheckData?: {
    claims: FactClaimRow[];
  };
  bilingualData?: TranslationComparison;
  multimodalData?: {
    sceneCaption: string;
    events: TimestampEvent[];
  };
}

export const PROFILE = {
  fullName: 'Md Asif Hasan Zahid',
  shortName: 'Md Asif Hasan Zahid',
  role: 'AI Evaluation & Data Annotation Specialist',
  location: 'Bangladesh',
  phone: '+880 1791-898994',
  phoneHref: 'tel:+8801791898994',
  email: 'asifhasanzahid@gmail.com',
  emailHref: 'mailto:asifhasanzahid@gmail.com',
  linkedinDisplay: 'linkedin.com/in/asif-hasan-os',
  linkedinUrl: 'https://www.linkedin.com/in/asif-hasan-os',
  githubDisplay: 'github.com/asifhasanzahid',
  githubUrl: 'https://github.com/asifhasanzahid',
  photoPath: asifPortraitStudio,
  cvPdfPath: './assets/aistudio/Md_Asif_Hasan_Zahid_AI_Evaluation_CV_c9e126d4.pdf',
  cvDownloadName: 'Md_Asif_Hasan_Zahid_AI_Evaluation_CV.pdf',
  headline: 'Evidence-based evaluation for reliable AI systems.',
  summary:
    'Detail-oriented AI evaluation and data annotation specialist bringing native Bengali fluency, self-assessed advanced English reading and writing proficiency, and disciplined rubric-driven judgment across LLM ranking, factuality auditing, bilingual review, and multimodal annotation.',
  integrityDisclosure:
    'Portfolio transparency: Qualifications, tools, and digital experience reflect verified personal background from my CV. Evaluation specimens below are self-authored methodology samples demonstrating rubric application and written rationale quality.',
};

export const KEY_FACTS = [
  {
    value: '8+ hrs / day',
    label: 'Full-time remote availability',
    detail: 'International independent contractor',
  },
  {
    value: '40–50 WPM',
    label: 'Typing speed',
    detail: 'Self-reported · structured written rationales',
  },
  {
    value: 'BN · EN',
    label: 'Bilingual language review',
    detail: 'Native Bengali · Advanced English',
  },
  {
    value: 'BSS (2027)',
    label: 'Academic progression',
    detail: 'Shahid Smrity Adarsha College',
  },
];

export const CORE_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'llm-eval',
    title: 'LLM Response Evaluation',
    category: 'llm',
    categoryLabel: 'LLM & Language',
    summary: 'Structured review of model completions for relevance, clarity, coherence, and alignment with prompt intent.',
  },
  {
    id: 'response-ranking',
    title: 'Response Ranking & Preference Comparison',
    category: 'llm',
    categoryLabel: 'LLM & Language',
    summary: 'Side-by-side selection between competing outputs backed by concise, defect-specific rationales.',
  },
  {
    id: 'instruction-following',
    title: 'Instruction-Following Assessment',
    category: 'llm',
    categoryLabel: 'LLM & Language',
    summary: 'Auditing explicit constraints including format limits, tone requirements, exclusions, and multi-step prompts.',
  },
  {
    id: 'factuality-review',
    title: 'Factuality & Hallucination Review',
    category: 'factuality',
    categoryLabel: 'Factuality & QA',
    summary: 'Decomposing claims, identifying unsupported fabrications, and separating verified facts from speculation.',
  },
  {
    id: 'english-writing',
    title: 'English Writing Quality Review',
    category: 'llm',
    categoryLabel: 'LLM & Language',
    summary: 'Evaluating grammar, structure, logical flow, conciseness, and register for English-language responses.',
  },
  {
    id: 'bilingual-eval',
    title: 'Bengali–English Language Evaluation',
    category: 'llm',
    categoryLabel: 'LLM & Language',
    summary: 'Assessing semantic accuracy, cultural nuance, tone preservation, and terminology across Bengali and English.',
  },
  {
    id: 'text-classification',
    title: 'Text Classification & Data Labeling',
    category: 'factuality',
    categoryLabel: 'Factuality & QA',
    summary: 'Applying consistent taxonomy labels and guideline edge-case rules across high-volume text datasets.',
  },
  {
    id: 'image-captioning',
    title: 'Image Captioning & Visual Annotation',
    category: 'multimodal',
    categoryLabel: 'Multimodal',
    summary: 'Writing objective, strictly observable descriptions of scenes, objects, spatial relations, and text in images.',
  },
  {
    id: 'video-event',
    title: 'Video Event Description',
    category: 'multimodal',
    categoryLabel: 'Multimodal',
    summary: 'Segmenting observable actions and transitions in video sequences according to project timestamp rules.',
  },
  {
    id: 'source-verification',
    title: 'Online Research & Source Verification',
    category: 'factuality',
    categoryLabel: 'Factuality & QA',
    summary: 'Tracing material claims back to primary, institutional, or authoritative web references.',
  },
  {
    id: 'rubric-scoring',
    title: 'Rubric-Based Scoring',
    category: 'factuality',
    categoryLabel: 'Factuality & QA',
    summary: 'Calibrating multi-axis scores consistently against project rubrics without personal bias or score drift.',
  },
  {
    id: 'quality-assurance',
    title: 'Quality Assurance & Attention to Detail',
    category: 'multimodal',
    categoryLabel: 'Multimodal',
    summary: 'Reviewing customer-facing descriptions, structured spreadsheets, and visual assets for accuracy and completeness.',
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    number: '01',
    title: 'Task Interpretation',
    summary: 'Identify user intent, explicit constraints, and project evaluation criteria before scoring any output.',
    focusPoints: [
      'Separate primary prompt goal from secondary formatting or length constraints.',
      'Flag ambiguous instructions or edge-case rules defined in the project guideline.',
      'Establish what constitutes a complete versus partial answer before reading responses.',
    ],
    outputArtifact: 'Constraint checklist & evaluation scope',
  },
  {
    number: '02',
    title: 'Response Assessment',
    summary: 'Review relevance, instruction compliance, factual accuracy, completeness, clarity, and internal consistency.',
    focusPoints: [
      'Check each prompt constraint line by line to catch quiet omissions or extra unrequested claims.',
      'Evaluate logical coherence, readability, and whether the tone fits the stated audience.',
      'Spot subtle self-contradictions or filler statements that weaken usefulness.',
    ],
    outputArtifact: 'Dimension-by-dimension defect notes',
  },
  {
    number: '03',
    title: 'Evidence Verification',
    summary: 'Trace important claims to reliable primary or authoritative sources and distinguish verified facts from uncertainty.',
    focusPoints: [
      'Break complex paragraphs into atomic, checkable claims (dates, figures, policies, quotes).',
      'Cross-check against primary documentation, official portals, or reputable reference publications.',
      'Label unverified assertions transparently rather than guessing or accepting confident phrasing.',
    ],
    outputArtifact: 'Claim audit with source URLs',
  },
  {
    number: '04',
    title: 'Comparative Judgment',
    summary: 'Select the stronger response and provide concise, evidence-based explanations tied to specific strengths and defects.',
    focusPoints: [
      'Weigh critical errors (hallucinations, broken instructions) above minor stylistic preferences.',
      'Reference exact spans or behaviors in Response A versus Response B to justify the preference.',
      'Keep written rationales direct, neutral, and immediately auditable by QA reviewers.',
    ],
    outputArtifact: 'Preference rank & structured rationale',
  },
  {
    number: '05',
    title: 'Multilingual Review',
    summary: 'Assess meaning preservation, tone, grammar, terminology, and semantic accuracy in Bengali–English content.',
    focusPoints: [
      'Verify that Bengali idioms, honorifics (আপনি/তুমি), and formal registers match context.',
      'Catch literal word-for-word machine translation artifacts that distort domain meaning.',
      'Ensure technical and commercial terminology stays consistent across bilingual pairs.',
    ],
    outputArtifact: 'Bilingual semantic & register review',
  },
  {
    number: '06',
    title: 'Visual Annotation',
    summary: 'Describe observable objects, actions, and scene details without unsupported assumptions; follow project timestamp rules.',
    focusPoints: [
      'Record only directly visible elements—never infer intent, identity, or off-screen causes.',
      'Align action start and end boundaries cleanly to the project timestamp specification.',
      'Verify spelling of visible signage, counts, and spatial positions before submission.',
    ],
    outputArtifact: 'Objective caption & timestamp log',
  },
];

export const EVALUATION_SPECIMENS: EvaluationSpecimen[] = [
  {
    id: 'specimen-ranking',
    index: 'Specimen 01',
    discipline: 'LLM Evaluation',
    formatLabel: 'Response Ranking & Rubric Scorecard',
    title: 'Side-by-Side Preference Ranking under Strict Prompt Constraints',
    excerpt:
      'Evaluating two competing model responses to a constrained business communication prompt across instruction compliance, clarity, and conciseness.',
    scopeNote: 'Self-authored methodology specimen',
    promptOrSource:
      'Prompt: "Write a polite, concise email (under 90 words) declining a vendor’s software renewal because we consolidated onto another tool. Do not ask for a follow-up call, and request written confirmation of cancellation by Friday."',
    verdictHeadline: 'Response B selected — full constraint compliance and cleaner tone',
    rationale:
      'Response B satisfies every explicit constraint: it stays under 90 words (64 words), states the tool consolidation reason politely, requests written cancellation confirmation by Friday, and avoids offering a follow-up call. Response A violates two explicit constraints: it runs to 108 words and closes by inviting the vendor to schedule a call next week. Even though Response A reads warmly, instruction compliance takes priority under the rubric.',
    featured: true,
    type: 'ranking',
    rankingData: {
      responseA:
        'Hi Alex, Thank you so much for supporting our team over the past year. After reviewing our software stack for the upcoming quarter, we have decided not to renew our subscription since we are consolidating our workflows into a single platform. We truly appreciate the partnership and everything your team has helped us accomplish. Could you please send over written confirmation that our account will not auto-renew by this Friday? If you would like to hop on a quick call next week to discuss transition options or future plans, please let me know a time that works for you. Best regards, Operations Team',
      responseB:
        'Hi Alex, Thank you for your support over the past year. We will not be renewing our subscription, as we have consolidated onto another platform. Please cancel our renewal and send written confirmation of the cancellation by this Friday. No follow-up call is needed—email confirmation will be sufficient. Thank you for your help with this request. Best regards, Operations Team',
      winner: 'Response B (Significantly Better)',
      rubric: [
        {
          dimension: 'Instruction Compliance',
          responseA: '2 / 5',
          responseB: '5 / 5',
          note: 'Response A exceeds the 90-word cap (108 words) and invites a call despite explicit prohibition.',
        },
        {
          dimension: 'Completeness',
          responseA: '5 / 5',
          responseB: '5 / 5',
          note: 'Both include the consolidation reason and Friday written confirmation request.',
        },
        {
          dimension: 'Tone & Professionalism',
          responseA: '4 / 5',
          responseB: '5 / 5',
          note: 'Response B remains courteous while staying direct and boundary-clear.',
        },
        {
          dimension: 'Conciseness & Clarity',
          responseA: '3 / 5',
          responseB: '5 / 5',
          note: 'Response B communicates every required detail in 64 words without filler.',
        },
      ],
    },
  },
  {
    id: 'specimen-factcheck',
    index: 'Specimen 02',
    discipline: 'Factuality & QA',
    formatLabel: 'Claim Verification & Hallucination Audit',
    title: 'Atomic Claim Decomposition & Primary-Source Verification',
    excerpt:
      'Auditing a model-generated summary about Bangladesh’s Padma Multipurpose Bridge to separate verified facts from fabricated figures.',
    scopeNote: 'Self-authored methodology specimen',
    promptOrSource:
      'Model excerpt reviewed: "The Padma Multipurpose Bridge in Bangladesh officially opened to public traffic on June 26, 2022, following its inauguration on June 25, 2022. Its main bridge section is 6.15 kilometers long with a two-level steel truss carrying a four-lane highway above and a double-track railway below."',
    verdictHeadline: '2 claims verified, 1 material defect caught (single-track vs double-track rail)',
    rationale:
      'The model gets the inauguration date, public traffic opening date, and 6.15 km main bridge length right, but introduces a subtle structural hallucination by calling the lower deck a "double-track railway." Official project specifications confirm a single-track broad-gauge railway on the lower deck. Flagging subtle precision errors prevents plausible-sounding inaccuracies from entering training data.',
    type: 'factcheck',
    factCheckData: {
      claims: [
        {
          claim: 'Inaugurated on June 25, 2022 and opened to public road traffic on June 26, 2022.',
          verdict: 'Verified',
          source: 'Bangladesh Bridge Authority / Official inauguration records (June 2022)',
          evidenceNote: 'Inauguration took place June 25, 2022; public vehicular traffic commenced at 6:00 AM on June 26, 2022.',
        },
        {
          claim: 'Main bridge length is 6.15 km with a two-level steel truss and four-lane upper highway.',
          verdict: 'Verified',
          source: 'Padma Multipurpose Bridge Project technical specification (BBA)',
          evidenceNote: 'Confirmed main bridge span length of 6.15 km, two-level composite steel truss, four-lane road deck.',
        },
        {
          claim: 'Lower deck carries a "double-track railway."',
          verdict: 'Unsupported',
          source: 'Padma Bridge Rail Link Project / Bangladesh Railway design documentation',
          evidenceNote: 'Contradicted: The lower deck carries a single-track dual/broad-gauge railway line, not double-track.',
        },
      ],
    },
  },
  {
    id: 'specimen-bilingual',
    index: 'Specimen 03',
    discipline: 'Bengali–English Review',
    formatLabel: 'Translation & Semantic Fidelity Audit',
    title: 'Preserving Register, Meaning, and Commercial Clarity Across Bengali & English',
    excerpt:
      'Comparing two English translations of a Bengali customer-support notice for semantic preservation, natural phrasing, and policy accuracy.',
    scopeNote: 'Self-authored methodology specimen',
    promptOrSource:
      'Task: Evaluate two candidate English translations of an e-commerce return-policy notice written in formal Bengali (সাধু/চলিত customer-facing standard).',
    verdictHeadline: 'Candidate B preserves both policy conditions and natural English register',
    rationale:
      'Candidate A translates word-for-word, producing awkward phrasing ("original packet" instead of "original packaging") and softens the mandatory 7-day condition into an ambiguous timeframe. Candidate B preserves every legal and operational requirement—7 days from delivery, unused condition, and original packaging—in crisp customer-facing English.',
    type: 'bilingual',
    bilingualData: {
      sourceBengali:
        'পণ্য হাতে পাওয়ার ৭ দিনের মধ্যে অব্যবহৃত অবস্থায় এবং মূল প্যাকেজিংসহ ফেরত দেওয়ার অনুরোধ করা যাবে।',
      transliteration:
        'Ponno hate paowar 7 diner moddhe obabohrito obosthay ebong mul packaging-shoho ferot dewar onurodh kora jabe.',
      candidateA:
        'After getting the product in hand within 7 days, in not used condition and with original packet, return request can be done.',
      candidateB:
        'You may request a return within 7 days of receiving the item, provided it is unused and in its original packaging.',
      preferred: 'Candidate B',
      analysis: [
        {
          dimension: 'Meaning Preservation',
          finding: 'Candidate B accurately captures all three conditions (7-day window from receipt, unused item, original packaging).',
        },
        {
          dimension: 'Grammar & Idiom',
          finding: 'Candidate A shows literal Bengali-to-English calques ("getting in hand", "can be done"); Candidate B reads naturally.',
        },
        {
          dimension: 'Customer Tone',
          finding: 'Candidate B matches the polite, formal commercial register expected in e-commerce policy copy.',
        },
      ],
    },
  },
  {
    id: 'specimen-multimodal',
    index: 'Specimen 04',
    discipline: 'Multimodal Annotation',
    formatLabel: 'Image Captioning & Video Event Log',
    title: 'Observable-Only Scene Captioning & Timestamped Action Segmentation',
    excerpt:
      'Demonstrating strict non-assumption discipline when annotating visual scenes and multi-step physical actions with timestamps.',
    scopeNote: 'Self-authored methodology specimen',
    promptOrSource:
      'Guideline rule: Describe strictly observable objects, positions, and actions. Do not assume unstated motivations, brand names not legible in frame, or events outside the clip.',
    verdictHeadline: 'Zero unverified inference — precise spatial & temporal grounding',
    rationale:
      'High-quality multimodal training data breaks down when annotators guess ("the worker is rushing to finish an urgent order"). Every caption and timestamp entry below anchors strictly to directly observable visual evidence—hand movement, object contact, and visible frame transitions.',
    type: 'multimodal',
    multimodalData: {
      sceneCaption:
        'Indoor packing desk viewed from a slightly elevated front-left angle. A person wearing a blue short-sleeve shirt stands behind a light-colored wooden table holding a cardboard box upright. Visible on the table are a roll of clear packing tape, a black marker, and a stack of printed white paper slips.',
      events: [
        {
          window: '00:00 – 00:04',
          observableAction: 'Person places a rectangular white item inside the open brown cardboard box using both hands.',
          objectsInFrame: 'Brown box, white rectangular item, wooden desk',
          assumptionGuard: 'Does not guess item contents beyond visible rectangular white exterior.',
        },
        {
          window: '00:04 – 00:09',
          observableAction: 'Person folds the two short inner flaps first, then closes the two long top flaps together.',
          objectsInFrame: 'Cardboard box flaps, both hands',
          assumptionGuard: 'Records exact sequence of flap closure without editorial commentary.',
        },
        {
          window: '00:09 – 00:15',
          observableAction: 'Person pulls a strip from the clear tape dispenser and seals along the center seam of the box.',
          objectsInFrame: 'Clear tape roll, sealed box seam, printed paper slips to the right',
          assumptionGuard: 'Avoids claiming "shipping label" until text on slips is visibly confirmed.',
        },
      ],
    },
  },
];

export const EXPERIENCE = {
  title: 'Online Business & Digital Marketing Activities',
  location: 'Bangladesh',
  context: 'Relevant Digital Experience',
  responsibilities: [
    'Online product research, product information review, and digital-commerce activities.',
    'Social media and online advertising workflows supporting product promotion and audience communication.',
    'Preparation and review of digital content and visual assets using computer-based tools.',
    'Attention to detail when handling product descriptions, online information, and customer-facing content.',
  ],
};

export const EDUCATION = [
  {
    degree: 'Bachelor of Social Science (BSS)',
    institution: 'Shahid Smrity Adarsha College',
    period: 'In progress · Expected 2027',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Shahid Smrity Adarsha College',
    period: '2017',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Sujapur Govt. Model School',
    period: '2015',
  },
];

export const SKILLS_AND_TOOLS = [
  {
    group: 'Productivity & Research',
    items: 'Microsoft Word, Microsoft Excel, online research, browser-based evaluation workflows',
  },
  {
    group: 'Creative & Visual Tools',
    items: 'Adobe Photoshop, Adobe Illustrator',
  },
  {
    group: 'Technical Proficiency',
    items: 'Advanced computer proficiency (self-assessed) · Typing speed 40–50 WPM (self-reported)',
  },
  {
    group: 'Languages',
    items: 'Bengali (Native) · English (Advanced reading & writing, self-assessed)',
  },
  {
    group: 'AI Evaluation Focus',
    items: 'LLM response comparison, structured rubric feedback, bilingual review, multimodal annotation',
  },
];

export const WORK_PREFERENCES = [
  'Remote international projects',
  'Full-time availability (8+ hours/day)',
  'Independent contractor / project-based roles',
];
