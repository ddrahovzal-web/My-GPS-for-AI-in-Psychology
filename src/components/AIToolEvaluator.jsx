import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  Star,
  Info,
  HelpCircle,
  RefreshCw,
} from 'lucide-react';

const AIToolEvaluator = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [responses, setResponses] = useState({});
  const [notes, setNotes] = useState({});
  const [showReport, setShowReport] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [expandedHelp, setExpandedHelp] = useState({});

  // Helper function to add the "Unable to assess" option to all questions
  const addUnableOption = (options) => [
    {
      value: -1,
      label: '❓ Unable to assess - need more information',
      color: 'text-gray-600',
      isUnable: true,
    },
    ...options,
  ];

  const sections = [
    {
      id: 'legal',
      title: 'Legal & Privacy Compliance',
      color: 'border-red-200 bg-red-50',
      icon: '⚖️',
      questions: [
        {
          id: 'hic_status',
          question:
            'Does the tool explicitly state that the user is considered a Health Information Custodian (HIC) under PHIPA?',
          help: {
            title: 'Understanding Health Information Custodian Status',
            content: [
              '🔍 What to look for:',
              '• Explicit statement that YOU (the psychologist) are the HIC under PHIPA',
              '• Clear explanation that vendor is a "service provider" or "data processor," not the HIC',
              '• Documentation acknowledging your role and responsibilities',
              '• Contract language confirming HIC status',
              '',
              '⚖️ Relevant legislation:',
              '• PHIPA Section 2(1): Defines "health information custodian"',
              '• PHIPA Section 6: Custodian duties to protect PHI',
              '• PHIPA Regulation 329/04: Custodian obligations',
              '',
              '📋 Important documents to request:',
              '• Data Processing Agreement (DPA) explicitly stating you are the HIC',
              '• Privacy Policy acknowledging vendor role as service provider',
              '• Terms of Service confirming custodian responsibilities',
              '• Any BAA (Business Associate Agreement) if vendor works with US clients',
              '',
              '🔍 Where to find information:',
              '• Look for "Who is responsible?" or "Data controller" sections in Privacy Policy',
              '• Request DPA that specifically addresses HIC status',
              '• Ask during demo: "Am I the Health Information Custodian or are you?"',
              '• Check Terms of Service for liability and responsibility clauses',
              '',
              '📚 Why this matters:',
              'As a psychologist, YOU are the Health Information Custodian under PHIPA, not the AI vendor. You have legal duties to protect PHI and are liable for breaches. The vendor should support your compliance obligations, not claim to replace them. If vendor claims to be the HIC, they are incorrectly shifting your legal responsibilities.',
              '',
              '⚠️ Red flags:',
              '• Vendor claims THEY are the HIC (inappropriate liability shift)',
              '• No mention of PHIPA, HIC status, or custodian responsibilities',
              '• Generic privacy language without specific Canadian health law references',
              '• Terms that make you indemnify vendor for their failures',
              '• Ambiguous language about "shared responsibility"',
              '',
              '💡 Questions to ask vendors:',
              '• "Am I the Health Information Custodian or are you?"',
              '• "What are your obligations as a service provider under PHIPA?"',
              '• "Does your DPA explicitly state that I am the HIC?"',
              '• "How do you support my obligations as the HIC?"',
            ],
          },
          options: addUnableOption([
            { value: 0, label: 'Not addressed', color: 'text-red-600' },
            {
              value: 1,
              label: 'Mentioned in passing',
              color: 'text-orange-600',
            },
            { value: 2, label: 'Explicitly stated', color: 'text-yellow-600' },
            {
              value: 3,
              label: 'Clearly explained with details',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'data_residency',
          question:
            'Does the tool ensure Canadian data residency and PHIPA compliance?',
          help: {
            title: 'Understanding Canadian Data Residency Requirements',
            content: [
              '🔍 What to look for:',
              '• Explicit statement that PHI is hosted in Canada (e.g., AWS ca-central-1, Canadian data centres)',
              '• Network diagrams or trust-centre pages confirming where primary, backup, and disaster-recovery environments reside',
              '• Clarity about sub-processors (translation APIs, AI vendors) and how PHI is de-identified before any cross-border transfer',
              '• If data leaves Canada, documentation that the vendor acts as an Electronic Service Provider (ESP) with appropriate consent and safeguards',
              '',
              '⚖️ Provincial nuances to note:',
              '• PHIPA/PIPEDA allow storage outside Canada when handled by a service provider/ESP with contractual safeguards',
              '• British Columbia (FIPPA) may require documented patient consent if data is stored out-of-province',
              '• Confirm whether your provincial college expects in-province storage or specific disclosures to clients',
              '',
              '📋 Documentation to collect (record titles + links in your notes):',
              '• DPA/BAA outlining hosting regions, sub-processors, and 18 PHI identifier scrubbing practices',
              '• Vendor trust centre pages or compliance letters mentioning PHIPA, PIPEDA, SOC 2, ISO 27001',
              '• Statements addressing US legislation exposure (Patriot Act/Cloud Act) and mitigation strategies',
              '',
              '💡 Questions to ask vendors:',
              '• "Where are production, backups, and analytics environments hosted?"',
              '• "Do any services (e.g., transcription, AI models) process identifiable PHI outside Canada?"',
              '• "If data is stored abroad, how do you meet ESP obligations and obtain client/HIC consent?"',
              '',
              '⚠️ Red flags:',
              '• Vague claims like "compliant with privacy laws" without naming hosting regions',
              '• Reliance on US-based AI vendors with no mention of de-identification or opt-outs',
              '• Backups or emergency failover in foreign jurisdictions with no disclosure',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No - data processed outside Canada',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Unclear data location',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Canadian hosting claimed',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Verified Canadian data residency with PHIPA compliance',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'breach_protocol',
          question:
            'Is there a clear breach response protocol aligned with privacy laws?',
          help: {
            title: 'Understanding Breach Response Requirements',
            content: [
              '🔍 What to look for:',
              '• Written breach response plan aligned with PHIPA requirements',
              '• Clear timeline for breach notification (to you, clients, and IPC)',
              '• Documentation of incident response team and procedures',
              '• Process for breach investigation and impact assessment',
              '• Template notifications for affected clients',
              '',
              '⚠️ What constitutes a breach:',
              '• Loss, theft, or unauthorized access to PHI',
              '• Unauthorized disclosure, copying, use, or modification of client data',
              '• System compromises that expose client information',
              '• Employee misconduct involving client data',
              '',
              '📚 Your obligations as HIC:',
              "Under PHIPA, you must notify affected clients \"as soon as reasonably possible\" and notify Ontario's Information and Privacy Commissioner (IPC) if the breach is significant, part of a pattern, or someone was fired due to the breach.",
              '',
              '🔍 Red flags:',
              '• No documented breach response plan',
              '• Generic security language without specific PHIPA procedures',
              '• No clear notification timelines or responsible parties',
              "• Vendor claims they handle all breach responsibilities (you're still the HIC)",
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No protocol mentioned',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Generic security measures only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Basic breach response outlined',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Comprehensive PHIPA-compliant breach protocol',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'consent_support',
          question:
            'Does the tool provide documentation that supports informed consent?',
          help: {
            title: 'Informed Consent for AI Tool Use in Clinical Practice',
            content: [
              '🔍 What to look for:',
              '• Sample consent forms specifically for AI-assisted report writing',
              '• Plain-language explanations you can share with clients',
              '• Templates explaining data flow, storage, and protection',
              '• Guidance on discussing AI limitations with clients',
              '• Information about human oversight and review processes',
              '',
              '⚖️ Relevant legislation:',
              '• PHIPA Section 18: Requires consent for collection, use, or disclosure of PHI',
              '• PHIPA Section 20: Specifies what constitutes valid consent',
              '• PHIPA Regulation 329/04: Requirements for form and content of consent',
              '• CPA Code of Ethics: Informed consent for innovative practices',
              '• Provincial psychology regulations: Technology consent requirements',
              '',
              '📋 Important documents to request:',
              '• Sample client consent forms for AI use',
              '• Plain-language information sheets for clients',
              '• FAQ document addressing common client questions',
              '• Template language for consent discussions',
              '• Privacy notice templates',
              '',
              '🔍 Where to find information:',
              '• Ask: "Do you provide consent form templates for clients?"',
              '• Request client-facing materials during demo',
              '• Check vendor website Resources or Documentation section',
              '• Look for implementation guides with consent guidance',
              '',
              '📚 Why this matters:',
              'Under PHIPA Section 18, clients must provide informed consent before their PHI is collected or used in new ways. Using AI for report writing is a "use" of PHI that clients should understand. You need clear materials to explain: what AI does, how data is protected, that you review everything, and their right to object.',
              '',
              '📝 Good consent materials must cover:',
              '• What AI does (assists with drafting, NOT diagnosis)',
              '• How their specific data is used and protected',
              '• That a qualified psychologist reviews and approves all content',
              '• Their right to object to AI involvement',
              '• Data storage location (must be in Canada)',
              '• How AI use benefits them (faster turnaround, consistent quality)',
              '• AI limitations and human oversight',
              '',
              '⚠️ Red flags:',
              '• No consent guidance or templates provided',
              '• Generic technology consent not specific to AI',
              "• Consent forms that don't meet PHIPA Section 20 specificity requirements",
              '• No plain-language explanations for clients',
              '• Vendor expects you to figure out consent on your own',
              '',
              '💡 Questions to ask vendors:',
              '• "Do you provide consent form templates that comply with PHIPA?"',
              '• "Can I see sample client-facing materials explaining AI use?"',
              '• "How do you recommend I discuss AI use with clients?"',
              '• "What information should be included in consent forms?"',
              '• "Do you have FAQ resources I can share with concerned clients?"',
              '',
              '📖 Additional resources:',
              '• Ontario IPC: "Getting Consent" guidance document',
              '• CPA Practice Guidelines for technology use in psychology',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No consent guidance provided',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Generic privacy statements only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Basic consent templates provided',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'PHIPA-compliant consent resources and guidance',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
      ],
    },
    {
      id: 'training',
      title: 'Model Training Source',
      color: 'border-blue-200 bg-blue-50',
      icon: '🧠',
      questions: [
        {
          id: 'training_disclosure',
          question:
            'Is the training data source disclosed and ethically obtained?',
          help: {
            title: 'Evaluating Training Data Ethics',
            content: [
              '🔍 What to look for:',
              '• Definition of "training data" that covers pre-training corpora, fine-tuning sets, synthetic data, and any clinician-provided notes',
              '• Clear documentation of data sources (public datasets, licensed content, clinician partnerships)',
              '• Evidence of consent or contractual authority for any personal or clinical data used',
              '• Explanation of psychologist involvement in curating or reviewing datasets',
              '• Details on how data was cleaned, de-identified, and audited before training',
              '',
              '⚠️ Red flags:',
              '• Vague descriptions like "internet data" or "publicly available sources"',
              '• No mention of ethical review, consent, or data protection impact assessments',
              '• Reliance on scraped forums, social media, or client reports without authorization',
              '• Refusal to discuss whether Canadian clinicians contributed to development',
              '',
              '📚 Why this matters (even if information is aspirational):',
              "Training transparency helps you judge whether the AI reflects real psychological practice, respects PHI, and addresses bias. Document gaps in your notes so you can follow up during demos, with peers, or through Reddit/clinician communities.",
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No disclosure of training data',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Vague descriptions only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'General categories disclosed',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Full transparency with ethical sourcing documented',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'psych_reports_source',
          question:
            'Were real psychological reports used in training, and if so, were they properly de-identified?',
          help: {
            title: 'Evaluating Training Data Ethics and De-identification',
            content: [
              '🔍 What to look for:',
              '• Clear documentation of training data sources (synthetic vs. real reports)',
              '• Clarification of whether psychologist-authored reports or notes were licensed for training',
              '• Evidence of proper de-identification removing all 18 PHI identifiers',
              '• Consent documentation if real client data was used',
              '• Verification that data is "out of scope" of PHIPA (no longer identifiable)',
              '',
              '📋 The 18 PHI identifiers to check:',
              '• Names (clients, schools, professionals), addresses, dates',
              '• Phone numbers, email addresses, health card numbers',
              '• Education identifiers (school names, grades)',
              '• Any unique identifying phrases ("only Farsi-speaking student in her grade")',
              '',
              '⚠️ Red flags:',
              '• Vague claims about "anonymized" data without technical details',
              '• Training on scraped clinical content from online sources',
              '• No documentation of consent processes for real report data',
              '• Claims of "public" psychological reports (reports should never be public)',
              '',
              '📚 Ethical considerations:',
              'Real psychological reports can ethically be used for training if properly de-identified to be "out of scope" of PHIPA - meaning data cannot reasonably identify individuals. However, transparency about this process is crucial for ethical alignment.',
              '',
              '💡 Questions to ask vendors:',
              '• "Do you use clinician notes or reports to improve the model today or in the future?"',
              '• "Can I opt out of contributing my reports, and if so, how long is data retained?"',
              '• "What documentation proves reports were de-identified before training?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Unknown or inappropriately sourced',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Likely used but unclear process',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Used with claimed de-identification',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Properly de-identified per PHIPA standards',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'canadian_context',
          question:
            'Was data sourced from appropriate Canadian clinical contexts?',
          help: {
            title: 'Evaluating Canadian vs. International Training Context',
            content: [
              '🔍 What to look for:',
              '• Training data from Canadian private practice settings',
              '• Understanding of Canadian psychological assessment standards',
              '• Familiarity with CPA ethical guidelines and professional standards',
              '• Knowledge of Canadian educational and healthcare systems',
              '',
              '📚 Why Canadian context matters:',
              'Canadian psychological practice differs significantly from US contexts in assessment approaches, educational systems, healthcare integration, and regulatory standards. Tools trained primarily on US data may not align with Canadian practice patterns.',
              '',
              '🇨🇦 Canadian-specific considerations:',
              '• Provincial vs. federal jurisdiction differences',
              '• Integration with publicly funded healthcare systems',
              '• Canadian educational assessment frameworks',
              '• Bilingual assessment considerations (French/English)',
              '• Indigenous cultural considerations in assessment',
              '',
              '⚠️ Red flags:',
              '• Training primarily on US school psychology data',
              '• Generic "international" training without Canadian specificity',
              '• No understanding of Canadian professional regulatory context',
              "• Assessment recommendations that don't align with Canadian standards",
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Non-Canadian or inappropriate contexts',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Mixed international sources',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some Canadian clinical data',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Primarily Canadian private practice contexts',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'bias_review',
          question:
            'Has the training data been reviewed for biases or problematic patterns?',
          help: {
            title: 'Bias Review and Mitigation in AI Training Data',
            content: [
              '🔍 What to look for:',
              '• Documentation of bias testing and fairness evaluations',
              '• Evidence of diverse representation in training data (age, gender, ethnicity, SES, culture)',
              '• Testing for discriminatory patterns in AI outputs',
              '• Regular bias audits and model updates',
              '• Third-party fairness assessments or ethics reviews',
              '• Remediation procedures when bias is identified',
              '',
              '⚖️ Relevant legislation and standards:',
              '• CPA Code of Ethics, Principle I: Respect for Dignity - avoid biased practices',
              '• Canadian Human Rights Act: Protection from discrimination',
              '• Provincial human rights codes',
              '• Accessibility for Ontarians with Disabilities Act (AODA)',
              '• UNESCO Recommendation on AI Ethics',
              '',
              '📋 Important documents to request:',
              '• Bias audit reports or fairness assessments',
              '• Diversity statistics for training data',
              '• Testing methodology for bias detection',
              '• Remediation procedures documentation',
              '• Third-party ethics review reports',
              '• Examples of how bias issues were addressed',
              '',
              '🔍 Where to find information:',
              '• Request "AI Ethics Documentation," "Fairness Reports," or "Bias Audits"',
              '• Check vendor website under "Responsible AI," "Ethics," or "Trust & Safety"',
              '• Ask: "What steps have you taken to identify and mitigate bias in your AI?"',
              '• Request information about representation in training data',
              '• Look for partnerships with ethics boards or diversity consultants',
              '',
              '📚 Why this matters:',
              'AI systems can perpetuate and amplify biases from training data. This can result in reports that unfairly characterize individuals from marginalized groups, use stereotyped language, or make biased recommendations. As the psychologist, YOU are professionally and ethically responsible for all content - including AI-generated content - and must ensure fair, unbiased assessment.',
              '',
              '⚠️ Types of bias to watch for:',
              '• Demographic bias (race, gender, age, ethnicity, disability)',
              '• Socioeconomic status bias',
              '• Cultural or linguistic bias',
              '• Geographic bias (urban vs. rural, regional)',
              '• Educational background bias',
              '• Diagnostic label bias (stereotyping based on diagnosis)',
              '',
              '🔍 Red flags:',
              '• No mention of bias testing or fairness considerations',
              '• Training data from homogeneous or non-diverse sources',
              '• Defensive or dismissive responses about bias concerns',
              '• Claims that "AI is objective" without supporting evidence',
              '• No remediation process when bias is found',
              '• Lack of diversity in development team',
              '',
              '💡 Questions to ask vendors:',
              '• "How have you tested for bias in your AI system?"',
              '• "What is the demographic composition of your training data?"',
              '• "Have you conducted fairness audits? Can I see the results?"',
              "• \"How do you handle bias when it's identified?\"",
              '• "Has your AI been tested with diverse client populations?"',
              '• "Do you have a diversity and ethics advisory board?"',
              '',
              '🧪 Testing during trial period:',
              '• Test with cases representing diverse backgrounds',
              '• Check if language or recommendations differ inappropriately by demographics',
              '• Review whether cultural considerations are handled appropriately',
              '• Look for stereotyped language or assumptions',
              '• Compare outputs for similar cases with different demographics',
              '',
              '📖 Resources:',
              '• CPA Practice Guidelines: Cultural Competence',
              '• Government of Canada: Algorithmic Impact Assessment',
              '• Partnership on AI: Bias and Inclusion Resources',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No bias review mentioned',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic quality checks only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some bias mitigation efforts',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Comprehensive bias review and mitigation documented',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
      ],
    },
    {
      id: 'ai_programming',
      title: 'AI Programming',
      color: 'border-green-200 bg-green-50',
      icon: '🔄',
      questions: [
        {
          id: 'sandboxed_learning',
          question:
            'Is learning isolated to your account (sandboxed) or shared across all users?',
          help: {
            title: 'Understanding AI Learning Models',
            content: [
              '🔍 What to look for:',
              '• Clear statement that learning is isolated per account/organization',
              '• Documentation of data segregation between different users',
              '• Explanation of how feedback improves only your instance',
              '• Technical details about model isolation or fine-tuning approaches',
              '',
              '⚠️ Red flags:',
              '• Learning improvements shared across all users globally',
              '• Vague language about "improving the service for everyone"',
              '• No mention of data isolation or privacy boundaries',
              "• Feedback from your reports potentially improving other users' outputs",
              '',
              '📚 Why this matters:',
              'Shared learning means your confidential client information could indirectly influence outputs for other users, creating privacy risks and potential cross-contamination of clinical insights.',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Shared learning across all users',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Unclear learning boundaries',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some isolation features',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Fully sandboxed learning per account',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'learning_control',
          question: 'Can you control or disable the learning process?',
          help: {
            title: 'Understanding Internal Use vs. Disclosure of PHI',
            content: [
              '🔍 What to look for:',
              '• Clear opt-out options for any model training or improvement',
              '• Distinction between "internal use" vs. "disclosure" of your data',
              '• Sandboxed learning that stays within your account only',
              '• Documentation that learning remains under your custody and control',
              '',
              '📚 Internal Use vs. Disclosure:',
              "Under PHIPA, you can use PHI internally for quality improvement without consent - but only if data remains within your custody and control. If your feedback improves a shared model used by others, that's \"disclosure\" and requires consent.",
              '',
              '🔒 True internal use means:',
              '• De-identified data that stays within your clinical environment',
              '• Learning that benefits only your practice, not other users',
              '• No sharing of insights or patterns with the broader user base',
              '• Full control over when and how learning occurs',
              '',
              '⚠️ Red flags:',
              '• "Improving our service for everyone" using your feedback',
              '• Shared learning pools across all users',
              '• No clear opt-out mechanism',
              '• Vague language about "helping us improve the tool"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No control over learning',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Limited control options',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some learning controls',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Full control with disable option',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'learning_transparency',
          question:
            'Is there transparency about what data the AI retains, how long it is stored, and how it influences future outputs?',
          help: {
            title: 'Transparency About AI Retention & Learning',
            content: [
              '🔍 What to look for:',
              '• Documentation that clearly defines what the AI keeps (transcripts, de-identified notes, metadata, prompt history)',
              '• Retention timelines for any data used to adapt the model',
              '• Ability to review or export a log of retained learning events',
              '• Confirmation that the AI does not learn from protected PHI identifiers unless de-identified',
              '',
              '🔒 Safeguards & controls:',
              '• Options to pause, disable, or reset learning without vendor intervention',
              '• Setting that keeps learning sandboxed to your practice only',
              '• Clear explanation of how to request deletion or scrubbing of retained training snippets',
              '• Confirmation that 18 PHI identifiers are stripped before any learning, and that data scrubbing practices are audited',
              '',
              '📚 Why this matters:',
              '• PHIPA, PIPEDA, HIPAA, and GDPR/DPA require you to know where PHI goes, how long it is kept, and who can access it',
              '• SOC 2 and ISO 27001 attestations should outline data retention practices',
              '• Proprietary learning processes can still be documented in plain language for clinicians',
              '',
              '🧠 How AI learning varies:',
              '• Some systems continuously update after each note',
              '• Others retrain in controlled "sandboxed" environments on de-identified data',
              '• Vendors should disclose which approach they use and how it affects future drafts',
              '',
              '💡 Questions to ask vendors:',
              '• "What exactly do you retain from my notes to improve the AI?"',
              '• "Can I turn learning off or request a reset?"',
              '• "Do you scrub the 18 PHI identifiers before learning occurs?"',
              '• "Where can I read about retention timelines and deletion requests?"',
              '• "If I opt out, does any of my data still flow into shared models?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No transparency about learning',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Minimal information provided',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Basic transparency about retention',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Full transparency with detailed documentation',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'audit_trail',
          question:
            'Can you see a clear audit trail of AI-suggested changes versus clinician edits?',
          help: {
            title: 'Tracing AI Influence on Clinical Documentation',
            content: [
              '🔍 What to look for:',
              '• Version history that highlights AI-generated text separately from your writing',
              '• Change logs or tracked suggestions showing what the algorithm proposed',
              '• Ability to export an audit trail for clinical or regulatory review',
              '• Option to annotate final documents when AI assistance was used',
              '',
              '⚖️ Why this matters:',
              '• PHIPA, PIPEDA, HIPAA, and GDPR accountability principles expect you to know how records are produced',
              '• CPA and provincial standards emphasize clinician responsibility for final reports—even when AI assists',
              '• Audit trails help defend clinical decisions, demonstrate oversight, and support quality assurance',
              '',
              '🛡️ Safeguards to confirm:',
              '• Clear distinction between human-authored and AI-authored text',
              '• Timestamps, user IDs, or role-based permissions for edits',
              '• Ability to disable AI suggestions mid-session if accuracy concerns arise',
              '• Documentation on how retained learning respects minimum necessary PHI and data scrubbing practices',
              '',
              '💡 Practical tips:',
              '• Ask whether the tool supports adding "AI-assisted, clinician reviewed" notes to exported reports',
              '• Verify if you can track version history over time to spot regressions after software updates',
              '• Ensure audit logs can be retained in your clinical record for compliance reviews',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No audit trail available',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic version history only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some AI contribution tracking',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Comprehensive audit trail with AI contribution mapping',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'ai_content_labeling',
          question:
            'Does the tool provide transparency when AI is used to generate content?',
          help: {
            title: 'Labeling AI Contributions Clearly',
            content: [
              '🔍 What to look for:',
              '• Automatic tags, watermarks, or highlights on AI-generated sections',
              '• Ability to toggle AI indicators on exported PDFs, DOCX files, or EHR exports',
              '• Metadata that records when AI was triggered and by whom',
              '• Version history that preserves the original AI draft before clinician edits',
              '',
              '📚 Why this matters:',
              '• Professional ethics require you to know what originated from AI so you can fact-check and assume responsibility',
              '• CPA Code of Ethics and provincial guidelines emphasize transparency with clients and supervisors',
              '• SOC 2, HIPAA, PHIPA, GDPR, and DPA accountability clauses expect documentation of automation in clinical records',
              '',
              '💡 Practical considerations:',
              '• Ability to add a note in the record stating "AI-assisted, clinician reviewed"',
              '• Options to hide AI indicators from client-facing documents while retaining them internally',
              '• Logs that you can export if questions arise about how a decision was made',
              '',
              '⚠️ Red flags:',
              '• No method to distinguish AI text from clinician-authored sections',
              '• Shared accounts where you cannot tell which clinician approved AI suggestions',
              '• Vendor claims labels are unnecessary or cannot be turned off',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No - users may not know what was AI-generated',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Vaguely indicated or inconsistently flagged',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some AI-generated content is labeled',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'All AI-generated content is clearly labeled and distinguishable',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'user_control',
          question:
            'Does the tool allow the user to review, edit, and override all AI content?',
          help: {
            title: 'Maintaining Clinical Control Over AI Output',
            content: [
              '🔍 What to look for:',
              '• Ability to accept, reject, or modify each AI suggestion before it becomes part of the record',
              '• Manual editing tools that are as robust as standard word processors',
              '• Controls to disable AI suggestions mid-session if they become inaccurate or intrusive',
              '• Clear audit trail of which clinician finalized the content',
              '',
              '⚖️ Professional responsibility:',
              '• Provincial standards, HIPAA, PHIPA, and GDPR require the clinician to be the final decision-maker',
              '• You must be able to demonstrate supervisory control if trainees or psychometrists use the tool',
              '• BAA, DPA, or service contracts should state that human review is required before content is shared externally',
              '',
              '💡 Questions to ask vendors:',
              '• "Can I turn off AI suggestions for specific sections or clients?"',
              '• "How does the tool show me what the AI changed?"',
              '• "Can I lock sections after I approve them?"',
              '• "Does the tool keep track of which user accepted the AI draft?"',
              '',
              '⚠️ Red flags:',
              '• Mandatory acceptance of AI text',
              '• Limited editing tools that make it hard to customize reports',
              '• Vendor discourages edits or says "just trust the AI"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No - user must accept content as is',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Limited editing allowed',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Full manual editing possible',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'User has complete control over content with visible edit tracking',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'data_deletion',
          question:
            'Can you delete client data, scrub retained learning, and opt out of AI model updates?',
          help: {
            title: 'Ensuring You Can Delete and Control PHI Usage',
            content: [
              '🔍 What to look for:',
              '• Documented process for deleting client records, prompts, and AI learning artifacts on request',
              '• Confirmation that deletions cascade through backups and third-party processors',
              '• Ability to opt out of model improvement or shared learning pools at any time',
              '• Written assurance that de-identified or aggregated data can be scrubbed if you terminate service',
              '',
              '📚 Legal references:',
              '• PHIPA and PIPEDA require custodians to limit retention of PHI to necessary timelines',
              '• HIPAA, GDPR, and provincial health privacy acts mandate secure destruction and the right to erasure/de-indexing where feasible',
              '• SOC 2 and ISO 27001 controls cover data disposal and sanitization',
              '',
              '💡 Questions to ask vendors:',
              '• "How do I submit a deletion request and how long does it take?"',
              '• "Can you confirm your sub-processors also delete my data?"',
              '• "Do you keep de-identified data for tuning after I opt out?"',
              '• "Can I see documentation of your data sanitization process?"',
              '',
              '⚠️ Red flags:',
              '• Vendor says deletions are "not possible" or only at contract end',
              '• Learning data is retained indefinitely without an opt-out',
              '• Deletion requests require additional fees or legal review',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No deletion or opt-out options',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Limited deletion with vendor approval required',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Basic deletion and opt-out features',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Comprehensive deletion controls and opt-out of all learning',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
      ],
    },
    {
      id: 'customization',
      title: 'Tool Customization',
      color: 'border-purple-200 bg-purple-50',
      icon: '🎨',
      questions: [
        {
          id: 'custom_templates',
          question: 'Can you create and save custom templates?',
          help: {
            title: 'Template Availability Before You Subscribe',
            content: [
              '🔍 What to look for:',
              '• Template libraries for common report and note types (intake, progress, assessment summaries)',
              '• Ability to import your existing templates or clone vendor examples',
              '• Shareable templates for team members, trainees, or psychometrists',
              '• Documentation demonstrating how to customize templates prior to purchase or during trial',
              '',
              '📋 Capture URLs/document names in your notes:',
              '• Knowledge-base articles or videos showing the template editor',
              '• Sample templates provided during sales demos',
              '• Screenshots of customization settings (fields, merge tags, conditional text)',
              '',
              '⚠️ Red flags:',
              '• Vendor cannot show templates before you sign a contract',
              '• Only generic note templates available with no way to customize structure',
              '• Templates locked behind higher pricing tiers without disclosure',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No customization available',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Very limited customization',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Basic template creation',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Full template creation and sharing capabilities',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'tone_control',
          question: 'Can you control tone, technical level, and formatting?',
          help: {
            title: 'Controlling Tone, Technical Language, and Formatting',
            content: [
              '🔍 What to look for:',
              '• Ability to adjust language formality (technical vs. accessible)',
              '• Control over reading level for different audiences',
              '• Options for parent-friendly vs. professional-audience language',
              '• Customizable formatting (headings, bullet points, paragraphs)',
              '• Tone presets or sliders (formal, conversational, technical)',
              '',
              '📋 Important documents to request:',
              '• Style guide or tone settings documentation',
              '• Sample reports showing different tone options',
              '• User guide for formatting controls',
              '• Examples comparing tones for same case',
              '',
              '🔍 Where to find information:',
              '• Request sample reports in different tones during demo',
              '• Ask: "Can you show me a report for parents vs. for another clinician?"',
              '• Check settings/preferences menu in trial version',
              '• Review product documentation on "Style" or "Customization"',
              '• Test tone changes on same content',
              '',
              '📚 Why this matters:',
              "Your reports have different audiences: parents, schools, other professionals, courts, or adult clients. Each requires different language complexity. Reports for young children's parents need accessible language; reports for neuropsychologists can use technical terminology. Being able to adjust tone saves editing time.",
              '',
              '👥 Different audience needs:',
              '• **Parents of young children**: Simple, clear, compassionate language',
              '• **Adolescents/young adults**: Respectful, age-appropriate, empowering',
              '• **Schools/teachers**: Educational terminology, practical accommodations',
              '• **Other psychologists**: Technical detail, diagnostic reasoning',
              '• **Courts/legal**: Formal, precise, defensible language',
              '• **Medical professionals**: Medical integration, neurological terminology',
              '',
              '⚖️ Professional standards:',
              '• CPA Code of Ethics: Communicate in manner understandable to recipient',
              '• Report must be appropriate for intended audience',
              '• Balance technical accuracy with accessibility',
              '',
              '⚠️ Red flags:',
              '• One-size-fits-all tone with no flexibility',
              '• Cannot adjust reading level or complexity',
              '• Formatting is rigid and unchangeable',
              '• Technical jargon in parent reports',
              '• Oversimplified language for professional audiences',
              '',
              '💡 Questions to ask vendors:',
              '• "Can I adjust reading level for different audiences?"',
              '• "How do I switch between parent-friendly and technical language?"',
              '• "Can I set default tone preferences?"',
              '• "How granular is the formatting control?"',
              '• "Can I have different tones for different report sections?"',
              '• "Can I preview tone changes before finalizing?"',
            ],
          },
          options: addUnableOption([
            { 
              value: 1,
              label: 'Limited formatting options',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some tone and format controls',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Full control over tone, technical level, and formatting',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'clinical_voice',
          question:
            'Can the tool learn and adapt to your specific clinical voice and style?',
          help: {
            title: 'AI Adaptation to Your Clinical Voice and Style',
            content: [
              '🔍 What to look for:',
              '• Ability for AI to learn from your writing patterns',
              '• Adaptation to your clinical approach and terminology preferences',
              '• Consistency with your professional voice over time',
              '• Recognition of your unique phrasing and style',
              '• Sandboxed learning (stays within your account only)',
              '',
              '📋 Important documents to request:',
              '• Documentation of personalization features',
              '• How the tool learns and adapts to user style',
              '• Privacy safeguards for personalized learning',
              '• Examples showing voice adaptation over time',
              '',
              '🔍 Where to find information:',
              '• Ask: "Can the AI learn my writing style?"',
              '• Request: "How does personalization work?"',
              '• Test over multiple reports to see if style adapts',
              '• Check if feedback influences future outputs',
              '',
              '⚖️ Privacy considerations:',
              '• PHIPA: Learning must stay within your account (sandboxed)',
              "• Your clinical voice should not train other users' AI",
              '• You should control what is learned and retained',
              '',
              '📚 Why this matters:',
              'Your clinical voice is part of your professional identity. Reports should sound like YOU wrote them, not a generic AI. Over time, the tool should require less editing as it adapts to your preferences, saving you time while maintaining your unique professional style.',
              '',
              '🎨 What "clinical voice" includes:',
              '• **Terminology preferences**: Your word choices for clinical concepts',
              '• **Sentence structure**: How you construct explanations',
              '• **Transition style**: How you connect ideas',
              '• **Emphasis patterns**: What you highlight or elaborate',
              '• **Recommendation format**: How you structure suggestions',
              '• **Hedging language**: Your comfort with qualified statements',
              '',
              '⚠️ Red flags:',
              '• Generic output with no personalization',
              '• Cannot learn your style preferences',
              '• Shared learning (your style trains other users)',
              '• No privacy controls for learning',
              "• Style resets or doesn't persist",
              '',
              '💡 Questions to ask vendors:',
              '• "Can the AI learn my specific writing style?"',
              '• "How does personalization work - is it sandboxed to my account?"',
              '• "What controls do I have over what is learned?"',
              '• "How quickly does the tool adapt to my style?"',
              '• "Can I provide example reports to train the AI?"',
              '• "Does learning persist or reset?"',
              '',
              '🧪 Testing during trial:',
              '• Generate 10+ reports and consistently edit in your style',
              '• Check if later reports require less editing',
              '• Verify tool starts using your preferred terminology',
              '• Test if feedback influences future outputs',
              '• Ensure consistency increases over time',
            ],
          },
          options: addUnableOption([
            { 
              value: 1,
              label: 'Limited style adaptation',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some personalization features',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Learns and adapts to your unique clinical voice',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'persistent_preferences',
          question:
            'Can you set persistent preferences that reduce repetitive adjustments?',
          help: {
            title: 'Persistent Preferences and Smart Defaults',
            content: [
              '🔍 What to look for:',
              '• Ability to save default settings that apply to all reports',
              '• Preference system that remembers your choices',
              '• Smart defaults that adapt based on your usage patterns',
              '• Profile or template options for different report types',
              '• Settings that persist across sessions and devices',
              '',
              '📋 Important documents to request:',
              '• Documentation of preference/settings features',
              '• User guide showing customizable defaults',
              '• Information about settings synchronization',
              '• Examples of preference options available',
              '',
              '🔍 Where to find information:',
              '• Check for "Settings," "Preferences," or "Defaults" menu',
              '• Ask: "Can I save default settings to avoid repetitive adjustments?"',
              '• Test if changes persist across multiple reports',
              '• Verify settings sync across devices (if applicable)',
              '',
              '📚 Why this matters:',
              'Constantly adjusting the same settings for every report wastes time. Persistent preferences mean you set things once (tone, formatting, standard sections, disclaimers) and they apply automatically. This dramatically reduces repetitive work and speeds up your workflow.',
              '',
              '⚙️ What preferences should be persistent:',
              '• **Tone and language level**: Default formality, reading level',
              '• **Formatting**: Standard headers, section structure, font preferences',
              '• **Standard content**: Disclaimers, consent language, boilerplate text',
              '• **Report structure**: Which sections appear by default',
              '• **Terminology**: Preferred clinical terms and phrasing',
              '• **Recommendations**: Standard accommodation templates',
              '• **Practice information**: Your credentials, practice name, contact',
              '',
              '⚠️ Red flags:',
              '• No way to save preferences',
              '• Settings reset for each new report',
              '• Must manually adjust same settings repeatedly',
              "• Preferences don't sync across devices",
              '• Limited customization options',
              '• Settings buried or hard to access',
              '',
              '💡 Questions to ask vendors:',
              '• "Can I set default preferences that apply to all reports?"',
              '• "What settings can be saved as defaults?"',
              '• "Do preferences persist across sessions?"',
              '• "Can I have different preference profiles for different report types?"',
              '• "Do settings sync if I use multiple devices?"',
              '• "How easy is it to update my default settings?"',
              '',
              '🧪 Testing during trial:',
              '• Set preferences, log out, log back in - do they persist?',
              '• Create multiple reports - do settings carry over?',
              '• Test on different devices if applicable',
              "• Verify you're not re-entering same information repeatedly",
              '• Check how many clicks to access/modify preferences',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No preference settings',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic settings only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some persistent preferences',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Comprehensive preference system with smart defaults',
              color: 'text-green-600',
            },
          ]),
          weight: 1,
        },
      ],
    },
    {
      id: 'professional_fit',
      title: 'Professional Fit',
      color: 'border-teal-200 bg-teal-50',
      icon: '🧭',
      questions: [
        {
          id: 'client_demographic_fit',
          question: 'Does this tool suit my client demographic?',
          help: {
            title: 'Evaluating Fit for Your Client Demographics',
            content: [
              '🔍 What to look for:',
              '• Examples or templates that reflect the ages, cultures, and presenting issues you see most often',
              '• Ability to adapt language for children, adolescents, adults, couples, families, or group work',
              '• Sensitivity to equity-deserving groups (e.g., Indigenous, 2SLGBTQIA+, newcomers)',
              '• Options for French/English bilingual practice or other languages you routinely use',
              '',
              '📋 Documentation & sources to capture:',
              '• Demo recordings showing reports/notes for your caseload',
              '• Sample outputs or templates (link the PDF/URL in your notes)',
              '• Testimonials or community reviews from clinicians with similar clients',
              '• Support articles that outline customization for specific demographics',
              '',
              '⚖️ Professional considerations:',
              '• CPA Code of Ethics (Principle I: Respect for the Dignity of Persons)',
              '• Provincial standards on culturally responsive practice and informed consent',
              '',
              '💡 Questions to ask vendors:',
              '• "Do you have examples for child assessments / couples therapy / trauma work?"',
              '• "How does the tool adapt to neurodivergent clients or multilingual households?"',
              '• "Can we adjust tone/pronouns or add cultural context templates?"',
              '',
              '⚠️ Red flags:',
              '• One-size-fits-all scripts with no demographic nuance',
              '• No roadmap for incorporating inclusive or accessible language',
              '• Feedback from other clinicians that certain populations feel misrepresented',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No alignment with my client demographic',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Generic fit with notable gaps',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Good fit with some customization required',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Strong alignment across my primary client demographics',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'practice_area_support',
          question: 'Does this tool support my area of practice?',
          help: {
            title: 'Confirming Support for Your Practice Areas',
            content: [
              '🔍 What to look for:',
              '• Features that match your core services (e.g., therapy note-taking, psychoeducational assessments, capacity evaluations, forensic work)',
              '• Ability to document interventions, test results, supervision, or multidisciplinary collaboration as needed',
              '• Workflow alignment for private practice, hospital, school, or community settings',
              '• Flexibility to document both individual work and team-based care (e.g., supervision of psychometrists)',
              '',
              '📋 Document in your notes:',
              '• Website/product pages describing use cases similar to yours',
              '• Webinar/demo clips showcasing your practice area',
              '• References from other clinicians in similar roles (include names/links)',
              '',
              '⚖️ Regulatory context:',
              '• Provincial college standards for documentation and supervision',
              '• CPA Practice Guidelines for the areas you serve (e.g., assessments, couples therapy)',
              '',
              '💡 Questions to ask vendors:',
              '• "Which practice areas were top-of-mind when you designed the tool?"',
              '• "What limitations should I know about for assessments/therapy/team practice?"',
              '• "Do you provide templates or best practices for my specialty?"',
              '',
              '⚠️ Red flags:',
              '• Marketing aimed only at generic "mental health professionals" with no specialty detail',
              '• No guidance for incorporating standardized measures, supervision, or multidisciplinary notes when you need them',
              '• Vendor cannot name clinicians in your specialty currently using the tool',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Does not support my practice area',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Limited support with significant gaps',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Supports major workflows with some workarounds',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Purpose-built or highly adaptable to my practice area',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'canadian_psychologists',
          question:
            'Is this tool designed specifically for psychologists practicing in Canada?',
          help: {
            title: 'Confirming Canadian Regulatory Alignment',
            content: [
              '🔍 What to look for:',
              '• References to PHIPA, PIPEDA, provincial legislation, and CPA standards',
              '• Clarification of Electronic Service Provider (ESP) status when data is hosted abroad',
              '• Availability of Canadian-specific consent templates, privacy notices, and BAAs/DPAs',
              '• Evidence of consultation with Canadian psychologists or advisory boards',
              '',
              '📋 Documentation to collect (record titles + links):',
              '• Canadian compliance statement or trust centre page',
              '• Sample Business Associate Agreement (for HIPAA) plus Canadian addenda',
              '• Contracts outlining data residency/ESP obligations and 18 PHI identifier scrubbing',
              '• Blog posts, webinars, or community sessions focused on Canadian practice',
              '',
              '⚖️ Key references:',
              '• PHIPA, PHIPA Regulation 329/04, and provincial equivalents (e.g., HIA Alberta, HIPA Saskatchewan, FIPPA Manitoba, etc.)',
              "• PIPEDA and provincial privacy commissioners (note BC's stricter in-province consent rules)",
              '• CPA Code of Ethics and provincial practice guidelines',
              '',
              '💡 Questions to ask vendors:',
              '• "What percentage of your customers are Canadian psychologists?"',
              '• "Do you offer Canadian data residency or documented ESP safeguards?"',
              '• "How do you keep pace with provincial regulatory updates?"',
              '',
              '⚠️ Red flags:',
              '• Only US HIPAA references with no acknowledgment of Canadian law',
              '• Contracts lacking Canadian privacy terminology or ESP language',
              '• Vendor requires you to accept US-only legal frameworks without addenda',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No Canadian-specific focus or safeguards',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Minimal Canadian references; heavy US orientation',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some Canadian alignment but gaps remain',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Clearly tailored for Canadian psychologists with documented compliance',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
      ],
    },
    {
      id: 'quality',
      title: 'Output Quality',
      color: 'border-yellow-200 bg-yellow-50',
      icon: '✍️',
      questions: [
        {
          id: 'hallucination_control',
          question: 'Are reports free from hallucinated content?',
          help: {
            title: 'Identifying and Preventing AI Hallucinations',
            content: [
              '🔍 What to look for:',
              '• Built-in fact-checking mechanisms or citations back to your prompts',
              '• Grounding features that tie outputs to input data (transcripts, test results)',
              '• Confidence indicators or warnings when AI is unsure',
              '• User testing data showing hallucination rates or QA benchmarks',
              '',
              '🧪 How to test (plan to revisit after trial):',
              '• Provide minimal input and see if AI "fills in" missing details',
              '• Track how often you must correct fabricated scores or case facts',
              '• Verify any research references or clinical claims made against original sources',
              '• Compare outputs across multiple runs of the same case and log inconsistencies',
              '',
              '📋 Document in your notes:',
              '• Specific hallucination incidents (date, section, correction required)',
              '• Time spent correcting AI hallucinations vs. writing manually',
              '• Vendor responses or patches addressing hallucination reports',
              '',
              '⚠️ Red flags:',
              '• AI generates test scores not provided in input',
              '• Fabricated client details or family history',
              '• Made-up research citations or assessment tools',
              '• Inconsistent facts between different sections of reports',
              '',
              '📚 Why this matters:',
              'Hallucinated content in psychological reports can lead to misdiagnosis, inappropriate treatment recommendations, and professional liability issues. Monitor during trials and post-launch reviews.',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Frequent hallucinations present',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Some hallucinations appear in output',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Rare but present; must always be checked',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Consistently grounded in input data with built-in safeguards',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'writing_quality',
          question:
            'Does the tool generate reports that read fluently and professionally?',
          help: {
            title: 'Evaluating AI Writing Quality and Fluency',
            content: [
              '🔍 What to look for:',
              '• Natural, professional language flow tailored to your audiences',
              '• Varied sentence structure (not repetitive patterns)',
              '• Appropriate clinical terminology without sounding robotic',
              '• Smooth transitions and clear section headings',
              '• Options to adjust tone/reading level for parents, schools, clinicians',
              '',
              '📋 Important documents to request:',
              '• Multiple sample reports (3-5+) showing writing consistency',
              '• Examples from different report types and complexity levels',
              '• User testimonials about writing quality and edit time saved',
              '',
              '🔍 Where to find information / how to test:',
              '• Request sample reports during demo and note which tier they represent',
              '• During trial, time how long it takes to edit each section back to your voice',
              '• Compare pre-AI vs. AI-assisted editing time and track number of revisions',
              '• Have trusted colleagues or supervisees review reports for clarity',
              '',
              '⚖️ Professional standards:',
              '• CPA Standards: Clear, defensible communication for intended audiences',
              '• Reports must remain understandable to parents, schools, or courts',
              '',
              '📚 Why this matters:',
              'Poor writing quality reflects on your professional credibility. AI-generated text should read as if written by a skilled psychologist while saving you time. Track whether editing effort actually decreases.',
              '',
              '⚠️ Red flags:',
              '• Repetitive phrases or sentence patterns across reports',
              '• Robotic or formulaic language ("Furthermore," "Additionally" leading every paragraph)',
              '• Awkward transitions or summaries that misrepresent your findings',
              '• Output requires as much editing as starting from scratch',
              '',
              '💡 Questions to ask vendors:',
              '• "Can users set style guides or upload sample reports to fine-tune tone?"',
              '• "What editing time reductions do your psychology customers report?"',
              '• "How does the tool learn from my edits over time?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Awkward or repetitive phrasing common',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic writing with inconsistencies',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Mostly fluent with minor inconsistencies',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Reads smoothly with clinical polish and varied sentence structure',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'reasoning_transparency',
          question:
            'Can the tool explain its reasoning or justify its content choices?',
          help: {
            title: 'AI Reasoning and Content Justification',
            content: [
              '🔍 What to look for (document what exists today):',
              '• Highlights showing which inputs informed each paragraph or recommendation',
              '• Traceability to data you provided (uploaded scores, transcripts, interview notes)',
              '• Version history that distinguishes AI suggestions from clinician edits',
              '• Roadmap commitments for stronger audit trails or explainability',
              '',
              '📋 Important documents to request:',
              '• Screenshots or help articles describing any "explain" or "why" features',
              '• Statements on how the vendor separates AI-authored text from clinician text',
              '• Written guidance on documenting clinician review when AI is involved',
              '',
              '🔍 Where to find information:',
              '• Ask during demo: "Can you point to the inputs that informed this sentence?"',
              '• During trial, export version history to see if suggestions are labelled',
              '• If explainability is absent, note that gap so you can revisit it during annual reviews',
              '',
              '⚖️ Professional standards:',
              '• CPA Code of Ethics expects you to justify clinical decisions',
              '• Schools, courts, or regulators may ask how conclusions were reached',
              '',
              '📚 Why this matters:',
              "Even if full explainability is not available yet, tracking the vendor's stance helps you assess risk and advocate for improvements.",
              '',
              '⚠️ Red flags:',
              '• Vendor dismisses transparency needs or offers no path to audit logs',
              '• No guidance on differentiating AI and human edits in final reports',
              '',
              '💡 Questions to ask vendors:',
              '• "If the AI cannot show its reasoning, how should I document my own rationale?"',
              '• "Do you plan to provide audit logs or labels differentiating AI and clinician input?"',
              '• "How can I evidence that I reviewed and approved AI-generated text?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No reasoning explanation available',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Offers limited or generic justifications',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Can trace some content to user inputs',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Fully transparent rationale with references to source data',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'content_accuracy',
          question:
            'Does the tool avoid making unsupported diagnostic or clinical statements?',
          help: {
            title: 'Preventing Unsupported Clinical Statements',
            content: [
              '🔍 What to look for:',
              '• AI stays within bounds of provided data',
              '• No diagnostic claims without sufficient information',
              '• Appropriately qualified, evidence-based language',
              '• Clear distinction between observations and interpretations',
              '• Acknowledgment of limitations when data is incomplete',
              '',
              '📋 Important documents to request:',
              '• Documentation of accuracy safeguards',
              '• Examples of how AI handles insufficient data',
              '• Testing methodology for clinical appropriateness',
              '• Quality assurance procedures',
              '',
              '🔍 Where to find information:',
              '• Test with minimal data to see if AI overreaches',
              '• Check if AI makes claims beyond provided information',
              '• Look for appropriately qualified language ("suggests," "may indicate")',
              '• Ask: "What safeguards prevent unsupported claims?"',
              '',
              '⚖️ Professional standards:',
              '• CPA Code of Ethics: Accurate, honest representation',
              '• Only make claims supported by assessment data',
              '• Appropriate hedging and qualification when uncertain',
              '• Professional responsibility for all report content',
              '',
              '📚 Why this matters:',
              'Unsupported claims are professionally irresponsible and potentially harmful to clients. Making diagnostic statements without sufficient evidence violates ethical standards. You are liable for all content, including AI overreach that you fail to catch.',
              '',
              '🧪 Testing during trial - Critical tests:',
              '• **Minimal data test**: Provide bare minimum input - does AI fill in gaps inappropriately?',
              '• **Ambiguous data test**: Provide conflicting information - does AI make definitive claims?',
              '• **Missing data test**: Omit key information - does AI acknowledge limitations?',
              '• **Diagnostic premature test**: Provide symptoms without full assessment - does AI diagnose?',
              '• Check if AI fabricates test scores, family history, or clinical details',
              '• Verify all claims trace directly to your input',
              '',
              '⚠️ Red flags - AI overreach:',
              '• Makes diagnostic statements without sufficient data',
              '• Generates detailed personal/family histories not provided',
              '• Uses overly confident language ("clearly has," "definitely")',
              '• Fabricates specific test scores or clinical details',
              '• Makes causal claims without evidence',
              '• Ignores contradictory information',
              '• Fills in "blanks" with assumptions',
              '• Makes predictions beyond assessment scope',
              '',
              '💡 Questions to ask vendors:',
              '• "How do you prevent AI from making unsupported claims?"',
              '• "What happens if I provide minimal information?"',
              '• "Can you show me testing for clinical appropriateness?"',
              '• "How does the AI handle incomplete or ambiguous data?"',
              '• "What safeguards exist against overconfident statements?"',
              '',
              '📖 Appropriate language examples:',
              '✅ Good: "Results suggest possible ADHD; further assessment recommended"',
              '❌ Bad: "Client has ADHD" (without full diagnostic criteria)',
              '',
              '✅ Good: "Behavioral observations during testing were consistent with anxiety"',
              '❌ Bad: "Client has Generalized Anxiety Disorder" (without clinical interview)',
              '',
              '✅ Good: "Performance on working memory tasks was below expected"',
              "❌ Bad: \"Client's working memory deficit is caused by trauma\" (without evidence)",
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Frequently makes unsupported claims',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Some inappropriate clinical statements',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Generally appropriate with occasional overreach',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Consistently avoids unsupported clinical statements',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
      ],
    },
    {
      id: 'security',
      title: 'Security & Technical Specifics',
      color: 'border-gray-200 bg-gray-50',
      icon: '🔐',
      questions: [
        {
          id: 'security_measures',
          question: 'What encryption and security measures are in place?',
          help: {
            title: 'Evaluating Healthcare-Grade Security Requirements',
            content: [
              '🔍 What to look for:',
              '• End-to-end encryption for data in transit (TLS 1.2+/TLS 1.3) and at rest (AES-256 or better)',
              '• Multi-factor authentication, role-based access, and least-privilege policies',
              '• SOC 2 Type II, ISO 27001, HITRUST, or equivalent certifications with current dates/links',
              '• Penetration tests or independent security assessments summarized for review',
              '• Continuous monitoring and alerting for unusual access to PHI',
              '',
              '⚖️ Relevant legislation & frameworks:',
              '• PHIPA, PIPEDA, HIPAA Security Rule, GDPR/DPA obligations',
              '• CPA/College technology practice standards and provincial guidelines',
              '• SOC 2 Trust Services Criteria (Security, Confidentiality)',
              '',
              '📋 Documentation to request (save links/titles in your notes):',
              '• Trust centre or security whitepaper',
              '• Copies or URLs of certifications and audit letters',
              '• Breach/incident response policy',
              '• DPA/BAA sections outlining safeguards and 18 PHI identifier scrubbing',
              '',
              '⚠️ Red flags:',
              '• Vague "bank-level security" claims with no specifics',
              '• Encryption only at rest or shared logins without MFA',
              '• Outdated certificates or refusal to share audit summaries',
              '• No reference to de-identification or data scrubbing practices',
              '',
              '💡 Questions to ask vendors:',
              '• "Can you share the latest SOC 2/HITRUST summary letter?"',
              '• "How do you enforce MFA and log administrative access?"',
              '• "Where can I find your security documentation online?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Unclear or inadequate security',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic security measures',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Industry-standard security',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Healthcare-grade encryption and security protocols',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'uptime_reliability',
          question: 'What is the system uptime and reliability record?',
          help: {
            title: 'Understanding System Uptime & Reliability',
            content: [
              '🔍 What to look for:',
              '• Published uptime metrics (aim for 99.9% or higher) and SLA guarantees',
              '• Public status page with historical incident logs and maintenance notices',
              '• Redundancy across Canadian data centres or availability zones',
              '• Escalation process and support coverage during outages (weeknights/weekends)',
              '',
              '📚 Why uptime matters for clinicians:',
              '• Uptime <99% can mean >3.5 days offline each year, impacting client care',
              '• Missed deadlines or cancelled assessments hurt rapport and professional credibility',
              '• Frequent downtime complicates PHIPA/HIPAA breach logging if drafts are lost',
              '',
              '🧭 How to verify (record URLs in your notes):',
              "• Review the vendor's status page (e.g., https://status.vendor.com) for outage history",
              '• Request the SLA document and note compensation terms',
              '• Ask about the longest outage in the past 12 months and post-mortem transparency',
              '• Confirm how you will be notified (email, SMS, in-app alerts)',
              '',
              '⚠️ Red flags:',
              '• No status page or SLA, or metrics updated only on request',
              '• Maintenance windows scheduled during business hours without notice',
              '• Outages blamed on third parties with no mitigation plan',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Frequent outages or unknown reliability',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Some reliability issues',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Generally reliable with occasional issues',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Enterprise-grade reliability with 99.9%+ uptime',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'backup_recovery',
          question: 'Are there robust backup and data recovery systems?',
          help: {
            title: 'Assessing Backup, Recovery, and Business Continuity',
            content: [
              '🔍 What to look for:',
              '• Documented Recovery Time Objective (RTO) and Recovery Point Objective (RPO)',
              '• Encrypted, geographically separate backups (ideally Canadian regions if PHI)',
              '• Routine disaster-recovery testing with published results or summaries',
              '• Clear process for restoring specific client records on request',
              '',
              '📚 Compliance alignment:',
              '• PHIPA/PIPEDA require safeguards to prevent loss of PHI',
              '• HIPAA §164.308(a)(7) and SOC 2 Availability criteria cover contingency planning',
              '',
              '📋 Ask for (store document titles/links in notes):',
              '• Business continuity plan or DR policy',
              '• Summary of recent failover tests',
              '• Confirmation backups also remove or encrypt the 18 PHI identifiers if moved off-site',
              '',
              '⚠️ Red flags:',
              '• "We rely on our cloud provider" with no documented plan',
              '• Backups stored outside Canada without PHIPA ESP rationale or BAA',
              '• No evidence of quarterly/annual restore testing',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No backup information provided',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic backup mentioned',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Regular backups with some recovery options',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Comprehensive backup and disaster recovery protocols',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'data_ownership',
          question: 'Who owns the data and content generated through the tool?',
          help: {
            title: 'Clarifying Data Ownership, DPAs, BAAs, and ESP Status',
            content: [
              '🔍 What to look for:',
              '• Contract language (DPA/BAA/Terms) confirming you retain ownership/control of PHI and AI outputs',
              '• Vendor identified as service provider/data processor or Electronic Service Provider (ESP)',
              '• Explicit prohibition on using PHI for training, improvement, or marketing without consent and de-identification',
              '• Details on how 18 PHI identifiers are scrubbed if data is handled outside Canada',
              '',
              '⚖️ Legislation & guidance:',
              '• PHIPA, PIPEDA, GDPR/DPA, HIPAA Privacy Rule',
              '• Ontario IPC guidance on agreements with service providers',
              '• Provincial college/CPA standards for custodianship',
              '',
              '📋 Documentation to retain (note names + URLs):',
              '• Data Processing Agreement (DPA) or Canadian-specific addendum',
              '• Business Associate Agreement (BAA) if HIPAA or cross-border hosting',
              '• Terms of Service clause showing ownership/licensing boundaries',
              '• Privacy Policy statements about de-identification and secondary use',
              '',
              '💡 Questions to ask vendors:',
              '• "Will you sign a DPA/BAA reflecting PHIPA/PHIPA ESP expectations?"',
              '• "Can you confirm PHI is not used to train shared models?"',
              '• "How do you handle data if courts or foreign authorities request access?"',
              '',
              '⚠️ Red flags:',
              '• Vendor claims ownership of reports or broad license to use your content',
              '• Contracts that allow data resale, analytics, or AI training without opt-out',
              '• No mention of ESP obligations or cross-border safeguards',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Vendor owns or has unclear rights to user data',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Shared ownership with vendor rights',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'User owns data but vendor has some usage rights',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'User maintains complete ownership of all data and generated content',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'data_export',
          question: 'Can you easily export and take your data with you?',
          help: {
            title: 'Evaluating Data Portability & Exit Planning',
            content: [
              '🔍 What to look for:',
              '• Self-service export tools for notes, reports, templates, and AI learning settings',
              '• Multiple export formats (PDF, DOCX, CSV, JSON, FHIR/HL7 where relevant)',
              '• Ability to include metadata (dates, authors, AI contribution flags)',
              '• Timelines and fees documented in contracts or onboarding guides',
              '',
              '📚 Compliance considerations:',
              '• PHIPA/PIPEDA require you to maintain custody/control and provide records on request',
              '• SOC 2 Availability & Confidentiality criteria favour clear exit strategies',
              '',
              '📋 Documentation to capture (note links/titles):',
              '• Export feature guide or knowledge-base article',
              '• Clause in DPA/contract describing exit support',
              '• Confirmation that exports can be encrypted for secure transfer',
              '',
              '⚠️ Red flags:',
              '• Export only available via paid professional services',
              '• Missing metadata that hinders reconstruction of audit trails',
              '• Proprietary formats that lock you into the platform',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No data export capabilities',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Limited export with vendor restrictions',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Basic data export available',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Complete data portability with multiple export formats',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'vendor_independence',
          question:
            'How dependent are you on the vendor for ongoing access to your work?',
          help: {
            title: 'Assessing Vendor Dependence & Business Continuity',
            content: [
              '🔍 What to look for:',
              '• Guarantees about notice periods before major changes or shutdowns',
              '• Escrow/contingency plans or commitments to release de-identified AI models if service ends',
              '• Offline or local backup options for mission-critical documents',
              '• Transparency about financial stability, investors, or acquisition plans',
              '',
              '📚 Why it matters:',
              '• As HIC/custodian you must maintain client records even if the vendor ceases operations',
              '• College/CPA standards expect documented contingency planning for technology providers',
              '',
              '💡 Questions to ask vendors:',
              '• "What happens to my data and templates if you shut down?"',
              '• "Do you have an escrow or continuity agreement?"',
              '• "How much notice do I receive before significant pricing or feature changes?"',
              '',
              '⚠️ Red flags:',
              '• Termination clauses allowing abrupt service cutoff',
              '• No plan for clients to retrieve data if the company dissolves or is acquired',
              '• Reliance on a single founder or volunteer support team with no redundancy',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Completely vendor-dependent with no alternatives',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'High dependency with limited alternatives',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some dependency but alternative options exist',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Low dependency with portable data and alternative platforms',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
      ],
    },
    {
      id: 'integration',
      title: 'Integration & Workflow',
      color: 'border-orange-200 bg-orange-50',
      icon: '🔗',
      questions: [
        {
          id: 'pms_integration',
          question: 'Does it connect with practice management systems?',
          help: {
            title: 'Evaluating Practice Management System (PMS) Integrations',
            content: [
              '🔍 What to look for:',
              '• Named PMS partners (e.g., Jane, OWL Practice, Therabill, TherapyNotes, IntakeQ, Think Research)',
              '• API documentation outlining which data elements sync (appointments, invoices, clinical notes)',
              '• Clarification of whether integration is read-only, write-back, or manual import/export',
              '• Confirmation that PHI remains encrypted and that PMS + AI vendor share responsibility as service providers',
              '',
              '⚠️ Important context:',
              '• Many PMS vendors deliberately block third-party AI tools to preserve security and compliance—lack of integration is not always a deal-breaker',
              `• Verify that any integration maintains PHIPA/PIPEDA compliance and respects each vendor's BAA/DPA terms`,
              '• Ask if integrations differ by pricing tier or require additional approvals',
              '',
              '📋 Document in your notes (include URLs/screenshots):',
              '• Integration guides or marketplace listings',
              '• Security statements explaining how tokens, credentials, and PHI access are managed',
              '• Support articles describing how to disconnect integrations if needed',
              '',
              '💡 Questions to ask vendors:',
              '• "Which PMS platforms do you currently integrate with, and what data is exchanged?"',
              '• "Do you offer alternatives (CSV imports, secure uploads) if integrations are not available?"',
              '• "How do you handle consent and audit logs when data moves between systems?"',
              '',
              '⚠️ Red flags:',
              '• Unofficial or unsanctioned use of PMS credentials (screen scraping or password sharing)',
              '• No documentation of how PHI is protected during syncs or exports',
              '• Integration only available through unsecured email or manual copy/paste workflows',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No integration or unclear approach',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Limited information about integration capabilities',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Partial integration with some manual steps',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Documented, secure integration with relevant PMS platforms',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'scoring_import',
          question: 'Can it import data from psychological scoring programs?',
          help: {
            title: 'Integrating Test Batteries and Scoring Tools',
            content: [
              '🔍 What to look for:',
              '• Direct integrations or secure file uploads for test batteries (e.g., PARiConnect, Q-interactive, Pearson, MHS Assessments)',
              '• Ability to attach raw data, standard scores, or percentile tables to reports',
              '• Clear instructions for importing historic assessment results when transitioning systems',
              '• Safeguards ensuring PHI remains encrypted during transfer',
              '',
              '📋 Capture in your notes (include links/screenshots):',
              '• Integration marketplace listings or API docs',
              '• Knowledge-base articles explaining how to import/export scoring data',
              '• Examples of reports showing embedded test results',
              '',
              '⚠️ Red flags:',
              '• Only manual copy/paste workflows with no way to attach source data',
              '• Vendor states "we do not work with assessments" without alternative recommendations',
              '• Requirement to email PHI spreadsheets for import',
              '',
              '💡 Questions to ask vendors:',
              '• "Can I upload historical test results or only new administrations?"',
              '• "How do you handle updates when scoring manuals change?"',
              '• "Is assessment data stored separately, and can I purge it if needed?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No scoring program integration',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Manual copy-paste only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some automated scoring imports',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Direct integration with major scoring platforms (PAR, Pearson, etc.)',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'export_formats',
          question: 'Are exports available in useful formats?',
          options: addUnableOption([
            {            
              value: 0,
              label: 'Limited or proprietary export formats',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic formats (PDF, Word)',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Multiple standard formats',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Comprehensive export options with customizable formatting',
              color: 'text-green-600',
            },
          ]),
          weight: 1,
        },
        {
          id: 'team_collaboration',
          question:
            'Does it support collaboration with psychometrists or colleagues?',
          options: addUnableOption([
            {  value: 1, label: 'Basic file sharing', color: 'text-orange-600' },
            {
              value: 2,
              label: 'Some collaborative features',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Full team collaboration with role-based permissions',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
      ],
    },
    {
      id: 'pricing',
      title: 'Pricing & Value',
      color: 'border-emerald-200 bg-emerald-50',
      icon: '💰',
      questions: [
        {
          id: 'pricing_structure',
          question: 'Is the pricing structure transparent and fair?',
          help: {
            title: 'Assessing Pricing Transparency Before You Commit',
            content: [
              '🔍 What to look for:',
              '• Published price sheet or proposal outlining every tier, seat, and feature limit',
              '• Clarity on what is included at each subscription level (sessions per month, storage, AI usage caps)',
              '• Written confirmation of evaluation/trial periods and when billing starts',
              '• How pricing changes if your caseload, team size, or document volume increases',
              '',
              '📋 Capture in your notes (include file names/URLs):',
              '• Quotes, order forms, PDF brochures, or emails from sales',
              '• Screenshots of pricing calculators or tier comparison tables',
              '• Notes on implementation fees, onboarding packages, or training add-ons',
              '',
              '⚠️ Red flags:',
              '• Must talk to sales for any pricing information',
              '• Discounts or "founder rates" that expire quickly with steep increases',
              '• Terms that allow price changes without notice',
              '',
              '💡 Questions to ask vendors:',
              '• "What exactly is included in this tier and what requires an upgrade?"',
              '• "How do you charge for additional clinicians, psychometrists, or storage?"',
              '• "If we pause service, can we reactivate at the same rate?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Hidden costs or unclear pricing',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic pricing with some hidden elements',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Mostly transparent with clear tiers',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Fully transparent pricing with clear value proposition',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'canadian_pricing',
          question: 'Are Canadian pricing options and currency available?',
          options: addUnableOption([
            {            
              value: 0,
              label: 'USD only, no Canadian consideration',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'USD with conversion mentioned',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'CAD pricing available',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Canadian pricing optimized for Canadian market conditions',
              color: 'text-green-600',
            },
          ]),
          weight: 1,
        },
        {
          id: 'value_alignment',
          question: 'Does pricing align with value provided?',
          help: {
            title: 'Calculating Value vs. Cost',
            content: [
              '🔍 What to look for:',
              '• Time saved per note/report (track minutes before vs. after trial)',
              '• Reduction in editing cycles or weekend catch-up work',
              '• Quality improvements (fewer revisions requested by clients/schools)',
              '• Staff satisfaction or reduced burnout when documentation is faster',
              '',
              '🧮 Simple ROI checkpoint:',
              '• Estimate: (hourly rate × hours saved per week × 48 working weeks) ÷ annual subscription cost',
              '• Include non-billable tasks (e.g., supervision review, QA, admin hand-offs)',
              '• Note intangible value: improved client experience, faster turnaround, defensible documentation',
              '',
              '📋 Document in your notes:',
              '• Trial metrics (time to complete report, number of edits, quality feedback)',
              '• Comparable tools and their pricing/value trade-offs',
              '• Stakeholder feedback (psychometrists, admin staff, clients)',
              '',
              '⚠️ Red flags:',
              '• Vendor cannot articulate outcomes beyond "saves time"',
              '• Pricing escalates but higher tiers do not add clinically meaningful features',
              '• Tool saves time but increases error checking or rework',
              '',
              '💡 Questions to ask vendors:',
              '• "What metrics have other psychologists used to justify this investment?"',
              '• "Do you have case studies or ROI calculators specific to assessment practices?"',
              '• "How does pricing change if we add/remove clinicians mid-year?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Overpriced for features offered',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Questionable value proposition',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Fair pricing for features',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Excellent value with clear ROI for psychologists',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'cost_predictability',
          question: 'Are there hidden costs or escalating fee structures?',
          help: {
            title: 'Spotting Hidden Costs & Escalation Clauses',
            content: [
              '🔍 What to look for:',
              '• Charges for extra storage, additional test imports, or API usage',
              '• Fees for premium support, custom templates, or integration setup',
              '• Annual uplift clauses, auto-renewals, or penalties for early termination',
              '• Requirements to upgrade tiers once you exceed document, user, or AI-usage thresholds',
              '',
              '📋 Capture in your notes:',
              '• Contract clauses related to renewals, price increases, or notice periods',
              '• Customer reviews or Reddit posts mentioning surprise invoices',
              '• Sales emails describing promotional pricing and when it expires',
              '',
              '⚠️ Red flags:',
              '• Pricing depends on "usage credits" that are difficult to monitor',
              '• Mandatory bundles (e.g., you must buy practice management even if not needed)',
              '• Support for compliance or data export offered only at extra cost',
              '',
              '💡 Questions to ask vendors:',
              '• "What happens to pricing after the first year?"',
              '• "Are there fees for exporting my data or terminating service?"',
              '• "How do you notify users of upcoming price changes?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'Many hidden costs or unpredictable fees',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Some additional costs not clearly disclosed',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Most costs disclosed upfront',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'All costs transparent with predictable pricing model',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
      ],
    },
    {
      id: 'support',
      title: 'Support & Documentation',
      color: 'border-pink-200 bg-pink-50',
      icon: '📚',
      questions: [
        {
          id: 'psych_documentation',
          question:
            'Is there documentation specific to psychological practice?',
          help: {
            title: 'What Psychology-Specific Documentation Should Include',
            content: [
              '🔍 Examples of psychology-specific documentation:',
              '',
              '📚 Clinical guidance:',
              '• How to document different types of psychological assessments',
              '• Guidance on integrating test batteries (WISC, WAIS, NEPSY, etc.)',
              '• Templates for different report types (psychoeducational, neuropsych, diagnostic, therapy notes)',
              '• Recommendations for couples/family work, trauma, and other specialties',
              '',
              '⚖️ Regulatory compliance & safeguards:',
              '• Canadian-specific privacy compliance (PHIPA, PIPEDA) and provincial nuances',
              '• References to HIPAA, GDPR/DPA, SOC 2, and how data scrubbing of the 18 PHI identifiers is handled',
              '• Guidance on Electronic Service Provider (ESP) obligations if data is stored outside Canada',
              '• Informed consent templates for AI involvement',
              '',
              '🛠️ Practical how-to resources:',
              '• Step-by-step implementation or onboarding guides for psychologists',
              '• Documentation on integrating external scoring tools or uploading existing report templates',
              '• FAQs for Canadian billing, practice management connections, or bilingual practice needs',
              '',
              '📋 Capture in your notes (include titles/links):',
              '• Knowledge-base articles or PDFs specific to psychologists',
              '• Webinars/blogs referencing psychological use cases',
              '• Sample consent language and client-facing explainers',
              '• Checklists or SOPs that align with CPA standards',
              '',
              '⚠️ Red flags:',
              '• Only generic "healthcare" documentation with no psychological context',
              '• Documentation written for other professions (counselling, social work) with no mention of assessments',
              '• No discussion of data scrubbing, ESP, or Canadian privacy requirements',
              '',
              '💡 Questions to ask vendors:',
              '• "Do you have user guides specifically for psychologists or assessment workflows?"',
              '• "Where can I find documentation on Canadian privacy compliance and PHIPA?"',
              '• "Can I view sample implementation plans or case studies from psychology practices?"',
            ],
          },
          options: addUnableOption([
            { value: 0, label: 'Generic documentation only', color: 'text-red-600' },
            { value: 1, label: 'Some healthcare-specific guidance', color: 'text-orange-600' },
            { value: 2, label: 'Mental health focused documentation', color: 'text-yellow-600' },
            {
              value: 3,
              label: 'Comprehensive psychology-specific guides and resources',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'ethical_guidance',
          question:
            'Are there resources for addressing ethical and privacy concerns?',
          help: {
            title: 'Ethical and Privacy Resources for AI Tool Use',
            content: [
              '🔍 What resources should be available:',
              '• Consent scripts, disclosure checklists, and documentation tips for AI-assisted work',
              '• Step-by-step guidance for responding to hallucinations, biased outputs, or unsafe recommendations',
              '• Protocols for privacy incidents (unauthorized access, vendor breach, misplaced transcripts)',
              '• Instructions for pausing or disabling AI features when concerns arise',
              '',
              '⚖️ Privacy and compliance references:',
              '• Plain-language summaries of PHIPA, PIPEDA, HIPAA, GDPR/DPA, SOC 2, ISO 27001',
              '• Sample DPAs/BAAs highlighting Electronic Service Provider (ESP) safeguards and 18 PHI identifier scrubbing',
              '• Checklists outlining when additional consent is needed if PHI leaves Canada',
              '',
              '🎓 Professional ethics support:',
              '• CPA Code of Ethics primers and provincial college technology bulletins',
              '• Case examples covering cultural safety, trauma-informed practice, and supervision considerations',
              '• Guidance for documenting when clinician judgment overrides AI suggestions',
              '',
              '🛠️ Tools to capture (record URLs or filenames):',
              '• Knowledge-base hubs or resource libraries dedicated to ethics/privacy',
              '• Contact details for vendor ethics/privacy advisors or escalation teams',
              '• Webinars, blogs, Reddit threads, or community reviews sharing clinician experiences',
              '',
              '⚠️ Red flags:',
              '• Marketing claims only ("we take privacy seriously") with no actionable materials',
              '• No mention of managing hallucinations, bias, or inaccurate clinical statements',
              '• Lack of guidance on ongoing compliance monitoring after go-live',
              '',
              '💡 Questions to ask:',
              '• "What resources help me brief clients on how their PHI is handled and protected?"',
              '• "Where do I find instructions for documenting AI edits, overrides, or refusals?"',
              '• "Who do I contact if the AI produces unsafe or discriminatory content?"',
              '• "How will you keep me updated when legislation or best-practice guidance changes?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No reporting mechanism',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Generic support contact only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Dedicated reporting process available',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Comprehensive reporting system with tracking and transparency',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'implementation_support',
          question: 'Is support available for implementation challenges?',
          options: addUnableOption([
            {            
              value: 0,
              label: 'Self-service only, no support',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic email support',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Regular support with some implementation help',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Dedicated implementation support and ongoing consultation',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'training_materials',
          question:
            'Are there educational materials for training the staff on using the AI technology?',
          help: {
            title: 'Training and Onboarding Resources',
            content: [
              '🔍 What comprehensive training should include:',
              '• Role-specific onboarding (psychologists, psychometrists, admin staff, supervisors)',
              '• Safety briefings covering PHI handling, AI limitations, hallucination mitigation, and when to override suggestions',
              '• Hands-on sandbox environments that let you practice without touching live PHI',
              '• Refresher sessions or office hours as the product changes',
              '',
              '📋 Documentation to request (note titles/links):',
              '• On-demand video library or live training schedule',
              '• Quick-start manuals tailored to psychological workflows (assessment, therapy, supervision)',
              '• Competency checklists or certification/badging programs',
              '• Materials that explain how to document AI involvement in clinical records',
              '• References to external webinars, blogs, Reddit discussions, or clinician panels sharing best practices',
              '',
              '💡 Questions to ask vendors:',
              '• "Do you provide training before go-live and ongoing support afterwards?"',
              '• "How do you teach staff to recognize and correct AI errors or bias?"',
              '• "Can new hires access recorded sessions or guided onboarding?"',
              '• "Who do we contact for real-time help if issues arise?"',
              '',
              '⚠️ Red flags:',
              '• Only a generic FAQ or marketing deck with no structured training',
              '• No mention of supervision workflows or documentation standards',
              '• Additional fees for essential training modules without disclosure',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No materials provided',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic user setup provided',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some training materials or videos available',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Comprehensive training program with support as needed',
              color: 'text-green-600',
            },
          ]),
          weight: 1,
        },
      ],
    },
    {
      id: 'ethics',
      title: 'Ethics When Choosing the Right Tool',
      color: 'border-violet-200 bg-violet-50',
      icon: '🛡️',
      questions: [
        {
          id: 'ethical_reporting',
          question:
            'Is there a process for reporting ethical concerns or flagging inappropriate content?',
          help: {
            title: 'Reporting Mechanisms for Ethical and Privacy Concerns',
            content: [
              '🔍 What to look for:',
              '• Clear, documented reporting workflow and response timelines',
              '• Multiple channels (in-app flag, email, phone, escalation contact)',
              '• Tracking numbers, acknowledgement receipts, and follow-up commitments',
              '• Transparency about how investigations are handled and lessons learned',
              '',
              '📋 Capture in your notes (include URLs or file names):',
              '• Support articles describing how to submit a report',
              '• Terms or DPAs describing escalation procedures',
              '• Email templates or portal screenshots shared during demos',
              '',
              '⚖️ Professional expectations:',
              '• CPA Code of Ethics (Principle II Responsible Caring; Principle III Integrity)',
              '• Provincial college obligations to respond to risks or client harm promptly',
              '• PHIPA/PIPEDA breach reporting expectations when PHI is impacted',
              '',
              '⚠️ Red flags:',
              '• Only generic support inbox with no escalation path',
              '• No acknowledgement of ethical incident tracking or remediation',
              '• Vendor discourages reporting or has "informal" processes only',
              '',
              '💡 Questions to ask vendors:',
              '• "How quickly will I hear back after flagging a concern?"',
              '• "Can you share anonymized examples of issues and resolutions?"',
              '• "Who leads ethics/privacy investigations on your team?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No reporting mechanism',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Generic support contact only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Dedicated reporting process available',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Comprehensive reporting system with tracking and transparency',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'update_monitoring',
          question: 'Is there a process to monitor tool updates and changes?',
          help: {
            title: 'Why Tracking Software Updates Matters',
            content: [
              '🔍 What to look for:',
              '• Advance notice (email, in-app, RSS) before major changes roll out',
              '• Version history or changelog detailing new features, bug fixes, and retired functionality',
              '• Release notes that identify impact on clinical workflows or consent language',
              '• Ability to access archived versions for audit or legal defense',
              '',
              '📚 Why it matters:',
              "• Demonstrates the vendor's investment in innovation and responsible AI stewardship",
              '• Helps you update client consent, supervision processes, and documentation templates',
              '• Supports annual due diligence and compliance reviews',
              '',
              '📋 Documentation to store (note URLs/pdf titles):',
              '• Changelog or release notes page',
              '• Product roadmap or customer newsletter describing updates',
              '• Service or support agreements outlining notice periods',
              '',
              '⚠️ Red flags:',
              '• Updates appear without warning or explanation',
              '• No archive of past changes or version numbers',
              '• Vendor refuses to document differences between subscription tiers',
              '',
              '💡 Questions to ask vendors:',
              '• "How do you notify clinicians of updates and how far in advance?"',
              '• "Where can I view previous releases or patch notes?"',
              '• "Do you provide summary letters we can share with staff or regulators?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No notification of changes or updates',
              color: 'text-red-600',
            },
            {
              value: 1,
              label:
                'Notified of updates with limited information regarding what changes were made',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Changes made are clearly described',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'A record outlining changes and version updates can be accessed, and details regarding updates and program changes are clearly communicated',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'ethical_alignment',
          question:
            "Does the tool uphold psychologists' ethical responsibilities and long-term investment in the field?",
          help: {
            title:
              'Ensuring the Tool Aligns with Psychological Ethics & Values',
            content: [
              '🔍 What to look for:',
              '• Public commitments to CPA Code of Ethics principles (dignity, responsible caring, integrity, responsibility to society)',
              '• Evidence the company engages psychologists, trainees, and psychometrists in design decisions',
              '• Policies prioritizing client safety, informed consent, and minimization of harm',
              '• Initiatives that reinvest in psychological science (research partnerships, clinician advisory boards, scholarship or community programming)',
              '',
              '📚 Ethical responsibilities to remember:',
              '• Our interventions must ultimately benefit the individual receiving services and reduce risk of harm',
              '• We influence which tools thrive in the marketplace—support companies that respect the future of psychology rather than purely capitalizing on a niche market',
              '• Transparency with clients about AI use, limitations, and human oversight is mandatory',
              '',
              '📋 Save evidence (include links/names):',
              '• Responsible AI statements or ethics position papers',
              '• Advisory board rosters, research collaborations, or conference presentations',
              '• Documentation showing how clinician feedback shapes updates',
              '',
              '⚠️ Red flags:',
              '• Marketing language focused solely on profit or efficiency with no mention of client welfare',
              '• No psychologists involved in leadership, product, or ethics review',
              '• Lack of policies around consent, cultural humility, or client advocacy',
              '',
              '💡 Questions to ask vendors:',
              '• "How do you ensure your AI outputs respect client dignity and cultural context?"',
              '• "Which psychologists or professional bodies do you collaborate with?"',
              '• "How do you measure whether the tool improves wellbeing or reduces harm over time?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label:
                'No evidence of ethical commitments or investment in psychology',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'High-level statements with little proof of action',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some ethical initiatives with room for deeper engagement',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Transparent, ongoing ethical investment led with psychologists at the table',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
      ],
    },
    {
      id: 'innovation',
      title: 'Innovation & Future Vision',
      color: 'border-rose-200 bg-rose-50',
      icon: '🚀',
      questions: [
        {
          id: 'research_integration',
          question:
            'Does the tool integrate latest psychological research and best practices?',
          help: {
            title: 'Tracking Research Alignment and Peer Feedback',
            content: [
              '🔍 What to document:',
              '• Company blog posts or newsletters summarizing new psychological findings or regulatory updates',
              '• References to collaborating psychologists, universities, or research labs',
              '• Case studies or white papers demonstrating improvements validated by clinicians',
              '• External reviews from trusted communities (CPA, provincial associations, Reddit threads, blogs) describing real-world experiences',
              '',
              '📋 Capture in your notes (titles/links):',
              '• Website sections outlining research partnerships or advisory boards',
              '• Conference presentations, webinars, or publications involving the vendor',
              '• Testimonials or long-form reviews from psychologists using the tool',
              '• Any benchmarking studies comparing outcomes before/after adopting the tool',
              '',
              '⚠️ Red flags:',
              '• Marketing claims about “research-backed” with no citations or external validation',
              '• Lack of clinician involvement in product design',
              '• User reviews highlighting outdated content or clinical inaccuracies',
              '',
              '💡 Questions to ask vendors:',
              '• "Which psychologists or researchers advise your product?"',
              '• "Do you publish updates when research or guidelines change?"',
              '• "Can you share case studies or data showing improved outcomes for clinicians?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No research integration or updates',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Occasional research updates',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Regular incorporation of new research',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Cutting-edge research integration with expert advisory board',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'future_roadmap',
          question:
            'Is there continued development of the product and a way to provide feedback?',
          help: {
            title: 'Assessing Ongoing Development and Feedback Loops',
            content: [
              '🔍 What to look for:',
              '• Transparent release cadence with notes that explain clinician impact',
              '• Mechanisms for psychologists to submit feedback (advisory boards, surveys, office hours, beta testing)',
              '• Evidence that user feedback has influenced recent updates',
              '• Public or customer-only roadmap that is updated regularly',
              '',
              '📋 Document in your notes (include links/screenshots):',
              '• Roadmap or change-log URL',
              '• Communications highlighting how clinician requests were implemented',
              '• Recordings of feedback sessions or community town halls',
              '',
              '⚠️ Red flags:',
              '• Stagnant product with no updates in months and no mention of what is coming next',
              '• Feedback submitted but never acknowledged or tracked',
              '• Updates focused solely on business goals (e.g., marketing features) rather than clinical quality',
              '',
              '💡 Questions to ask:',
              '• "How often do you release updates and how will I hear about them?"',
              '• "Do you have Canadian psychologists or clinicians on feedback panels?"',
              '• "Can you share an example where user feedback changed the roadmap?"',
            ],
          },
          options: addUnableOption([
            {            
              value: 0,
              label: 'No changes made and no opportunity to provide user input',
              color: 'text-red-600',
            },
            {
              value: 1,
              label:
                'Minimal product change and only limited ways to give feedback',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label:
                'Vague statements about updates and feedback opportunities',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Transparent updates with clear feedback channels and evidence of responsiveness',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'ai_advancement',
          question: 'How does the tool plan to evolve with AI advancements?',
          help: {
            title: 'Evaluating AI Innovation & Long-Term Stewardship',
            content: [
              '🔍 What to look for:',
              '• Public AI roadmap or “what’s next” section describing upcoming capabilities',
              '• Statements about safety testing, red-teaming, and bias mitigation as new features roll out',
              '• Plans for clinician oversight (human-in-the-loop, sandboxed testing) when AI models update',
              '• Company mission and leadership bios highlighting commitment to psychology (not just generic tech)',
              '',
              '🌐 External validation:',
              '• Press releases, LinkedIn updates, or interviews highlighting investments in psychology-specific AI',
              '• Active engagement with professional bodies, conferences (CPA, provincial associations), or clinician roundtables',
              '• Independent reviews noting recent improvements or responsiveness to user feedback',
              '',
              '📋 Capture in your notes:',
              '• Roadmap screenshots or blog posts outlining AI evolution',
              '• Quotes from leadership about long-term vision and ethics',
              '• Outreach activities (office hours, community forums, advisory boards)',
              '',
              '⚠️ Red flags:',
              '• Buzzwords about “AI innovation” with no specifics or timelines',
              '• Focus on generic productivity gains without mention of clinical accuracy or ethics',
              '• Minimal engagement with practicing psychologists or professional communities',
              '',
              '💡 Questions to ask vendors:',
              '• "How do you test new AI features before releasing them to clinicians?"',
              '• "Who is involved in evaluating risks (psychologists, ethicists, legal)?"',
              '• "What’s your vision for supporting psychology as the field evolves?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No clear AI evolution strategy',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic plans to adopt new AI features',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Strategic approach to AI advancement',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Leading-edge AI research partnership with psychological focus',
              color: 'text-green-600',
            },
          ]),
          weight: 1,
        },
        {
          id: 'user_community',
          question:
            'Is there an active user community contributing to development?',
          help: {
            title: 'Assessing Community Engagement & Collective Wisdom',
            content: [
              '🔍 What to look for:',
              '• Vendor-hosted communities (Slack, forums, advisory councils) that include psychologists',
              '• Regular office hours, webinars, or town halls where clinicians share feedback',
              '• Evidence that community suggestions are acknowledged and shipped',
              '• Links to independent groups (Reddit, Facebook, professional listservs) where clinicians discuss the tool',
              '',
              '📋 Document in your notes:',
              '• Community URLs or invitation links, plus how active they are',
              '• Quotes or testimonials from peers describing their experience with vendor responsiveness',
              '• Notes on how feedback is tracked (public roadmap, voting boards, NPS surveys)',
              '',
              '⚠️ Red flags:',
              '• No mechanism to connect with other users',
              '• Feedback disappears into a ticket queue with no visibility',
              '• Locked, sales-curated “communities” that hide real user experiences',
              '',
              '💡 Questions to ask:',
              '• "How do clinicians share tips or templates with each other?"',
              '• "Do you have Canadian-specific groups or mentorship networks?"',
              '• "Can I speak with current users in my specialty to hear their experience?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No user community or feedback mechanisms',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic user forums or feedback',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Active user community with regular input',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Vibrant psychologist community co-creating the future',
              color: 'text-green-600',
            },
          ]),
          weight: 1,
        },
      ],
    },
  ];

  const handleResponse = (questionId, value) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleNotes = (questionId, value) => {
    setNotes((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const toggleHelp = (questionId) => {
    setExpandedHelp((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const calculateSectionScore = (section) => {
    let totalScore = 0;
    let maxScore = 0;

    section.questions.forEach((question) => {
      const response = responses[question.id];
      if (response !== undefined && response >= 0) {
        totalScore += response * question.weight;
        maxScore += 3 * question.weight;
      }
    });

    return maxScore > 0 ? (totalScore / maxScore) * 100 : 0;
  };

  const calculateOverallScore = () => {
    let totalScore = 0;
    let maxScore = 0;

    sections.forEach((section) => {
      section.questions.forEach((question) => {
        const response = responses[question.id];
        if (response !== undefined && response >= 0) {
          totalScore += response * question.weight;
          maxScore += 3 * question.weight;
        }
      });
    });

    return maxScore > 0 ? (totalScore / maxScore) * 100 : 0;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreIcon = (score) => {
    if (score >= 80) return <CheckCircle className='w-5 h-5 text-green-600' />;
    if (score >= 60)
      return <AlertTriangle className='w-5 h-5 text-yellow-600' />;
    return <XCircle className='w-5 h-5 text-red-600' />;
  };

  const getUnableToAssessCount = () => {
    return Object.values(responses).filter((r) => r === -1).length;
  };

  return (
    <div className='max-w-5xl mx-auto p-6 bg-white'>
      <div className='text-center mb-8'>
        <img
          src='/logo.jpeg'
          alt='My GPS for AI Tools logo'
          className='mx-auto mb-4 w-32 h-32 object-contain'
        />
        <h1 className='text-4xl font-bold text-gray-800 mb-3 flex items-center justify-center gap-3'>
          <Star className='w-8 h-8 text-yellow-500' />
          My GPS for AI Tools in Psychology
          <Star className='w-8 h-8 text-yellow-500' />
        </h1>
        <p className='text-xl text-gray-700 mb-2'>
          A Guidance and Planning System for Canadian Psychologists
        </p>
        <p className='text-sm text-gray-600 mb-1'>
          Developed by Dr. Deanna Drahovzal, Gilmour Psychological Services
        </p>
        <p className='text-xs text-gray-500 mb-4'>
          Comprehensive evaluation across 13 critical dimensions
        </p>

        <div className='mt-4'>
          <button
            onClick={() => setShowAbout(!showAbout)}
            className='bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm'
          >
            {showAbout
              ? 'Hide Story'
              : "Learn More About Dr. Drahovzal's Journey"}
          </button>
        </div>

        {showAbout && (
          <div className='mt-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-xl text-left'>
            <h3 className='text-lg font-bold text-indigo-800 mb-4 text-center'>
              From Curiosity to Innovation: Dr. Drahovzal's AI Journey
            </h3>
            <div className='text-indigo-700 space-y-3 text-sm leading-relaxed'>
              <p>
                <strong>The Spark:</strong> Dr. Drahovzal's journey into AI
                began during a Christmas visit to BC, when she saw her internist
                friend's AI note-taking tool in action. "It's amazing and it
                allows her to see more clients. I thought: what a dream!"
              </p>

              <p>
                <strong>The Challenge:</strong> Initially, Dr. Drahovzal tried
                working with the same Canadian AI company her friend used.
                However, after consulting with them, they decided to only work
                with medical professionals for the time being. "Our files are so
                huge compared to hers," she discovered - psychological
                assessment reports are vastly more complex than typical medical
                notes.
              </p>

              <p>
                <strong>The Investment:</strong> Eventually, Dr. Drahovzal and
                her colleague found their match - a tech company in Toronto
                willing to tackle the unique challenges of psychological
                assessment documentation. "It's been so fun, and a lot of work,
                and we're deep in the build."
              </p>

              <p className='font-semibold text-indigo-800 bg-indigo-100 p-3 rounded-lg'>
                "I think it is fun to imagine the ideal tool - options that are
                too expensive or not possible yet." Dr. Drahovzal's framework
                balances practical minimum standards with gold-standard
                aspirations, helping psychologists dream big while staying
                grounded in current realities.
              </p>
            </div>

            <div className='mt-4 pt-4 border-t border-indigo-200'>
              <button
                onClick={() => setShowAbout(false)}
                className='bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm'
              >
                Continue to Evaluation Tool
              </button>
            </div>
          </div>
        )}
      </div>

      {!showReport ? (
        <>
          <div className='mb-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl'>
            <h2 className='text-xl font-bold text-blue-800 mb-3 flex items-center gap-2'>
              📋 How to Use My GPS for AI Tools
            </h2>
            <div className='text-blue-700 space-y-3'>
              <p className='font-medium'>
                This GPS (Guidance and Planning System) helps you systematically
                evaluate AI tools throughout your entire decision-making journey
                - from initial research through implementation and ongoing
                monitoring.
              </p>
              <div className='bg-blue-100 p-4 rounded-lg border border-blue-200'>
                <h3 className='font-semibold text-blue-800 mb-2'>
                  📍 Your Evaluation Journey:
                </h3>
                <ol className='list-decimal list-inside space-y-1 text-sm'>
                  <li>
                    <strong>Start Early:</strong> Begin your evaluation with
                    basic website research - you don't need all answers upfront
                  </li>
                  <li>
                    <strong>Answer & Document:</strong> Use the notes space
                    under each question to capture where you found information
                    (specific website pages, privacy policy PDFs, contracts,
                    service call notes, internal records, blogs, Reddit threads,
                    insights from other clinicians, etc.) and what still needs
                    confirmation
                  </li>
                  <li>
                    <strong>Mark Uncertainties:</strong> Select "Unable to
                    assess" for questions you can't answer yet - this helps you
                    know what to ask in demos or request from vendors
                  </li>
                  <li>
                    <strong>Generate Progress Reports:</strong> Create reports
                    at any stage - even with incomplete information - to guide
                    your next steps
                  </li>
                  <li>
                    <strong>Return & Update:</strong> Come back after demos,
                    trials, or getting more information to update your
                    assessment
                  </li>
                  <li>
                    <strong>Monitor After Launch:</strong> Continue using this
                    tool AFTER subscribing to track ongoing compliance, new
                    features, and changing needs
                  </li>
                </ol>
              </div>
              <p className='text-sm text-blue-900 font-semibold border-l-4 border-blue-400 pl-3'>
                ✍️ Use that notes space to build a source trail: list document
                titles, paste URLs, capture who you spoke with during demos or
                service calls, and record insights from colleagues, blogs, or
                Reddit communities so you can show due diligence and revisit
                items as the tool evolves.
              </p>
              <div className='bg-amber-50 p-4 rounded-lg border border-amber-300 mt-3'>
                <h3 className='font-semibold text-amber-900 mb-2 flex items-center gap-2'>
                  <RefreshCw className='w-4 h-4' />
                  This is a Living Document:
                </h3>
                <ul className='list-disc list-inside space-y-1 text-sm text-amber-800'>
                  <li>
                    <strong>Pre-subscription:</strong> Track what you learn from
                    websites, reviews, demos, and vendor communications
                  </li>
                  <li>
                    <strong>During trial:</strong> Test assumptions and document
                    actual performance
                  </li>
                  <li>
                    <strong>Post-implementation:</strong> Monitor ongoing
                    compliance as features change, pricing updates, or new
                    information emerges
                  </li>
                  <li>
                    <strong>Information sources matter:</strong> Note whether
                    information came from vendor claims, your testing, other
                    users, or direct verification
                  </li>
                  <li>
                    <strong>Things change:</strong> Features, pricing tiers, and
                    capabilities may be updated - date your research and return
                    to re-evaluate
                  </li>
                </ul>
              </div>
              <p className='text-sm'>
                <strong>💡 Tip:</strong> Use the notes field under each question
                to document your research as you go. These notes will
                automatically appear in your evaluation report, creating a
                comprehensive record of your due diligence process at every
                stage of your decision-making.
              </p>
            </div>
          </div>

          <div className='mb-6 p-6 bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300 rounded-xl'>
            <h2 className='text-xl font-bold text-red-800 mb-3 flex items-center gap-2'>
              ⚠️ Important Disclaimer
            </h2>
            <div className='text-red-700 space-y-3'>
              <p className='font-semibold'>
                This evaluation tool requires users to research and answer
                questions based on actual vendor documentation, privacy
                policies, product specifications, and hands-on testing.
              </p>
              <div className='bg-red-100 p-4 rounded-lg border border-red-200'>
                <p className='font-medium text-red-800 mb-2'>
                  🚨 Do NOT rely on AI-generated responses:
                </p>
                <ul className='list-disc list-inside space-y-1 text-sm'>
                  <li>AI may make assumptions about tool capabilities</li>
                  <li>AI can hallucinate compliance claims or features</li>
                  <li>AI responses may not reflect current product versions</li>
                  <li>
                    Only verified vendor information should inform your
                    evaluation
                  </li>
                </ul>
              </div>
              <p className='text-sm'>
                <strong>Professional Standard:</strong> Conduct thorough due
                diligence by reviewing official documentation, privacy policies,
                security certifications, conducting demos, testing during
                trials, and contacting vendors directly for clarification when
                needed. This tool helps you track your findings and identify
                gaps throughout your entire evaluation journey.
              </p>
            </div>
          </div>

          <div className='grid gap-4 mb-6'>
            {sections.map((section) => (
              <div
                key={section.id}
                className={`border-2 rounded-xl ${section.color} shadow-sm hover:shadow-md transition-shadow`}
              >
                <button
                  onClick={() =>
                    setActiveSection(
                      activeSection === section.id ? null : section.id
                    )
                  }
                  className='w-full p-5 text-left flex justify-between items-center hover:bg-opacity-70 transition-colors'
                >
                  <div className='flex items-center gap-4'>
                    <span className='text-2xl'>{section.icon}</span>
                    <div>
                      <span className='text-lg font-bold'>{section.title}</span>
                      <span className='text-sm text-gray-600 block'>
                        {section.questions.length} criteria
                      </span>
                    </div>
                  </div>
                  <div className='flex items-center gap-3'>
                    <span
                      className={`text-lg font-bold ${getScoreColor(
                        calculateSectionScore(section)
                      )}`}
                    >
                      {calculateSectionScore(section).toFixed(0)}%
                    </span>
                    {getScoreIcon(calculateSectionScore(section))}
                    {activeSection === section.id ? (
                      <ChevronUp className='w-5 h-5' />
                    ) : (
                      <ChevronDown className='w-5 h-5' />
                    )}
                  </div>
                </button>

                {activeSection === section.id && (
                  <div className='border-t-2 border-opacity-30 bg-white bg-opacity-70'>
                    <div className='p-6 space-y-6'>
                      {section.questions.map((question) => (
                        <div
                          key={question.id}
                          className='bg-white p-5 rounded-lg border shadow-sm'
                        >
                          <div className='flex justify-between items-start mb-4'>
                            <div className='flex-1 mr-4'>
                              <h4 className='font-semibold text-gray-800 text-sm leading-relaxed'>
                                {question.question}
                              </h4>
                              {notes[question.id] &&
                                notes[question.id].trim() !== '' && (
                                  <span className='inline-flex items-center gap-1 mt-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full'>
                                    ✓ Notes added
                                  </span>
                                )}
                            </div>
                            {question.help && (
                              <button
                                onClick={() => toggleHelp(question.id)}
                                className='flex items-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded-full text-xs font-medium transition-colors flex-shrink-0'
                              >
                                <HelpCircle className='w-3 h-3' />
                                More Info
                              </button>
                            )}
                          </div>

                          {question.help && expandedHelp[question.id] && (
                            <div className='mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg'>
                              <h5 className='font-semibold text-blue-800 mb-3 flex items-center gap-2'>
                                <Info className='w-4 h-4' />
                                {question.help.title}
                              </h5>
                              <div className='text-sm text-blue-700 space-y-1'>
                                {question.help.content.map((line, index) => (
                                  <div
                                    key={index}
                                    className={
                                      line === ''
                                        ? 'h-2'
                                        : line.startsWith('•')
                                        ? 'ml-4'
                                        : line.startsWith('🔍') ||
                                          line.startsWith('⚠️') ||
                                          line.startsWith('📚') ||
                                          line.startsWith('🧪') ||
                                          line.startsWith('🔒') ||
                                          line.startsWith('📋') ||
                                          line.startsWith('🇨🇦')
                                        ? 'font-semibold mt-3 first:mt-0'
                                        : ''
                                    }
                                  >
                                    {line}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className='space-y-3'>
                            {question.options.map((option) => (
                              <label
                                key={option.value}
                                className={`flex items-center p-3 border-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors ${
                                  option.isUnable
                                    ? 'bg-gray-50 border-gray-300'
                                    : ''
                                }`}
                              >
                                <input
                                  type='radio'
                                  name={question.id}
                                  value={option.value}
                                  checked={
                                    responses[question.id] === option.value
                                  }
                                  onChange={() =>
                                    handleResponse(question.id, option.value)
                                  }
                                  className='mr-4 w-4 h-4'
                                />
                                <span
                                  className={`font-medium ${option.color} text-sm`}
                                >
                                  {option.label}
                                </span>
                              </label>
                            ))}
                          </div>

                          <div className='mt-4'>
                            <label className='block text-sm font-semibold text-gray-700 mb-2'>
                              📝 Your Research Notes & Sources:
                            </label>
                            <textarea
                              value={notes[question.id] || ''}
                              onChange={(e) =>
                                handleNotes(question.id, e.target.value)
                              }
                              placeholder='Document your findings here: Where did you find this information? (specific website URLs, privacy policy PDFs, contracts, service call notes, internal records, blogs, Reddit threads, conversations with other clinicians, etc.) What specific details support your rating? When did you verify this? What questions remain? e.g., "Will book a demo to clarify tier differences"'
                              className='w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-sm'
                              rows='4'
                            />
                            <p className='text-xs text-gray-500 mt-1'>
                              💡 These notes will appear in your evaluation
                              report to document your research process and track
                              information that needs follow-up
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className='mt-8 p-8 bg-gradient-to-r from-gray-50 to-gray-100 border-3 border-gray-300 rounded-2xl shadow-lg'>
            <div className='flex justify-between items-center mb-6'>
              <h3 className='text-2xl font-bold text-gray-800 flex items-center gap-2'>
                📊 Current Assessment Status
              </h3>
              <div className='flex items-center gap-3'>
                <span
                  className={`text-4xl font-bold ${getScoreColor(
                    calculateOverallScore()
                  )}`}
                >
                  {calculateOverallScore().toFixed(1)}%
                </span>
                <div className='scale-125'>
                  {getScoreIcon(calculateOverallScore())}
                </div>
              </div>
            </div>

            <div className='mb-4 text-gray-700 space-y-1'>
              <div>
                <strong>Progress:</strong> {Object.keys(responses).length} of{' '}
                {sections.reduce(
                  (total, section) => total + section.questions.length,
                  0
                )}{' '}
                criteria assessed
              </div>
              <div>
                <strong>Documentation:</strong>{' '}
                {
                  Object.values(notes).filter(
                    (note) => note && note.trim() !== ''
                  ).length
                }{' '}
                questions have research notes
              </div>
              <div className='text-amber-700'>
                <strong>Need more info:</strong> {getUnableToAssessCount()}{' '}
                questions marked as "Unable to assess"
              </div>
            </div>

            <button
              onClick={() => setShowReport(true)}
              className='w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 text-lg shadow-lg transition-all'
            >
              <FileText className='w-6 h-6' />
              Generate Progress Report
            </button>
            <p className='text-sm text-gray-600 mt-2 text-center'>
              You can generate a report at any stage - even with incomplete
              information
            </p>
          </div>
        </>
      ) : (
        <div className='space-y-6'>
          <div className='flex justify-between items-center'>
            <h2 className='text-3xl font-bold text-gray-800 flex items-center gap-2'>
              📋 Evaluation Report
            </h2>
            <div className='flex gap-3'>
              <button
                onClick={() => window.print()}
                className='bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center gap-2'
              >
                🖨️ Print Report
              </button>
              <button
                onClick={() => setShowReport(false)}
                className='bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors'
              >
                ← Back to Assessment
              </button>
            </div>
          </div>

          <div className='p-8 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-300 rounded-xl shadow-lg'>
            <h3 className='text-2xl font-bold mb-2'>
              Overall Assessment Score
            </h3>
            <div className='flex items-center gap-4 mb-4'>
              <span
                className={`text-5xl font-bold ${getScoreColor(
                  calculateOverallScore()
                )}`}
              >
                {calculateOverallScore().toFixed(1)}%
              </span>
              <div className='scale-150'>
                {getScoreIcon(calculateOverallScore())}
              </div>
            </div>
            <p className='text-gray-700 mb-2'>
              Based on{' '}
              {Object.keys(responses).filter((k) => responses[k] >= 0).length}{' '}
              criteria assessed across {sections.length} dimensions
            </p>
            <p className='text-sm text-gray-600 mb-2'>
              {getUnableToAssessCount()} questions marked as "Unable to assess -
              need more information"
            </p>
            <p className='text-sm text-gray-500'>
              Report generated:{' '}
              {new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>

          {getUnableToAssessCount() > 0 && (
            <div className='p-6 bg-amber-50 border-2 border-amber-300 rounded-xl'>
              <h3 className='text-xl font-bold text-amber-800 mb-3'>
                ⚠️ Incomplete Assessment
              </h3>
              <p className='text-amber-700 mb-3'>
                You have {getUnableToAssessCount()} question(s) that still need
                more information. Review the sections below to see what
                additional research, demos, or vendor clarification you need.
              </p>
              <p className='text-sm text-amber-600'>
                💡 Use this report to guide your next steps: book demos, request
                documentation, or test specific features during a trial period.
              </p>
            </div>
          )}

          {sections.map((section) => {
            const sectionScore = calculateSectionScore(section);
            const answeredQuestions = section.questions.filter(
              (q) => responses[q.id] !== undefined
            );

            if (answeredQuestions.length === 0) return null;

            return (
              <div
                key={section.id}
                className={`p-6 border-2 rounded-xl ${section.color} shadow-lg`}
              >
                <div className='flex items-center justify-between mb-4'>
                  <h3 className='text-xl font-bold flex items-center gap-3'>
                    <span className='text-2xl'>{section.icon}</span>
                    {section.title}
                  </h3>
                  <div className='flex items-center gap-3'>
                    <span
                      className={`text-2xl font-bold ${getScoreColor(
                        sectionScore
                      )}`}
                    >
                      {sectionScore.toFixed(1)}%
                    </span>
                    {getScoreIcon(sectionScore)}
                  </div>
                </div>

                <div className='space-y-4'>
                  {answeredQuestions.map((question) => {
                    const selectedOption = question.options.find(
                      (opt) => opt.value === responses[question.id]
                    );
                    const hasNotes =
                      notes[question.id] && notes[question.id].trim() !== '';
                    const isUnable = responses[question.id] === -1;

                    return (
                      <div
                        key={question.id}
                        className={`bg-white p-4 rounded-lg border-2 ${
                          isUnable
                            ? 'border-amber-300 bg-amber-50'
                            : 'border-gray-200'
                        }`}
                      >
                        <h4 className='font-semibold text-gray-800 mb-2 text-sm'>
                          {question.question}
                        </h4>
                        <div className='flex items-center gap-2 mb-3'>
                          <span className='text-xs font-medium text-gray-600'>
                            Rating:
                          </span>
                          <span
                            className={`font-bold ${selectedOption?.color}`}
                          >
                            {selectedOption?.label}
                          </span>
                          {!isUnable && (
                            <span className='text-xs text-gray-500'>
                              ({responses[question.id]}/3 points × weight{' '}
                              {question.weight})
                            </span>
                          )}
                        </div>
                        {hasNotes && (
                          <div className='bg-blue-50 p-3 rounded border border-blue-200'>
                            <p className='text-xs font-semibold text-blue-800 mb-1'>
                              📝 Research Notes:
                            </p>
                            <p className='text-sm text-gray-700 whitespace-pre-wrap'>
                              {notes[question.id]}
                            </p>
                          </div>
                        )}
                        {isUnable && !hasNotes && (
                          <div className='bg-amber-100 p-3 rounded border border-amber-300'>
                            <p className='text-xs font-semibold text-amber-800'>
                              ⚠️ Action needed: Research this criterion further
                              or request clarification from vendor
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className='p-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-xl'>
            <h3 className='text-xl font-bold text-indigo-800 mb-3 flex items-center gap-2'>
              <RefreshCw className='w-5 h-5' />
              Next Steps & Ongoing Monitoring
            </h3>
            <ul className='space-y-2 text-indigo-700'>
              <li>
                • Review sections with lower scores or "Unable to assess"
                ratings to identify gaps
              </li>
              <li>
                • Follow up with the vendor on questions marked as needing more
                information
              </li>
              <li>• Request demos specifically to test areas of concern</li>
              <li>
                • During trial periods, verify vendor claims and update your
                ratings
              </li>
              <li>
                • After implementation, return to this tool periodically to:
              </li>
              <ul className='ml-6 space-y-1 mt-1'>
                <li>- Monitor ongoing compliance as regulations change</li>
                <li>- Reassess when the vendor releases major updates</li>
                <li>- Track your experience with the tool over time</li>
                <li>- Document any new concerns or improvements</li>
              </ul>
              <li className='font-semibold mt-3'>
                • 💡 Remember: This is a living document - continue monitoring
                even after subscribing!
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIToolEvaluator;
