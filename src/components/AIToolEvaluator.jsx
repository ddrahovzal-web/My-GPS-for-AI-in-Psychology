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
              '• "Who is liable if there is a privacy breach?"',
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
              '• Explicit statement that all data is stored in Canada',
              '• Documentation showing use of Canadian AWS regions (Montreal) or Canadian data centers',
              '• Clear policy preventing data transfer to US servers or international locations',
              '• Written commitment that data is not subject to foreign access laws (US Patriot Act)',
              '',
              '⚠️ Red flags:',
              '• Vague language like "compliant with privacy laws" without specifics',
              '• Use of US-based APIs (OpenAI, Amazon Comprehend) without Canadian routing',
              '• Backup or disaster recovery systems located outside Canada',
              '• No clear documentation of data flow and storage locations',
              '',
              '📚 Why this matters:',
              'PIPEDA and PHIPA require personal health information to be stored in Canada to protect it from foreign access laws. Even if a company uses AWS, they must specifically choose Canadian regions - global AWS infrastructure could mean your data ends up subject to US laws, breaking compliance.',
              '',
              '🔍 How to verify:',
              '• Request a Data Processing Agreement (DPA) showing Canadian data residency',
              '• Ask for server location documentation and data flow diagrams',
              '• Confirm backup and disaster recovery also use Canadian infrastructure',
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
              'Under PHIPA, you must notify affected clients "as soon as reasonably possible" and notify Ontario\'s Information and Privacy Commissioner (IPC) if the breach is significant, part of a pattern, or someone was fired due to the breach.',
              '',
              '🔍 Red flags:',
              '• No documented breach response plan',
              '• Generic security language without specific PHIPA procedures',
              '• No clear notification timelines or responsible parties',
              "• Vendor claims they handle all breach responsibilities (you're still the HIC)",
            ],
          },
          options: addUnableOption([
            { value: 0, label: 'No protocol mentioned', color: 'text-red-600' },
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
              "• Your provincial regulatory body's consent standards",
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
              '• Clear documentation of data sources (public datasets, licensed content, etc.)',
              '• Evidence of consent for any personal data used in training',
              '• Transparency about data collection methods and timeframes',
              '• Information about data de-identification processes',
              '',
              '⚠️ Red flags:',
              '• Vague descriptions like "internet data" or "publicly available sources"',
              '• No mention of consent or ethical review processes',
              '• Scraped social media, forums, or personal websites without permission',
              '• Training on confidential documents without proper authorization',
              '',
              '📚 Why this matters:',
              "Ethically sourced training data reduces risks of bias, privacy violations, and inappropriate content generation. It also reflects the vendor's commitment to responsible AI development.",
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
              '• Evidence of proper de-identification removing all 18+ PHI identifiers',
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
              '• "How do you handle bias when it\'s identified?"',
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
      id: 'learning',
      title: 'Learning Logic & Feedback',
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
              'Under PHIPA, you can use PHI internally for quality improvement without consent - but only if data remains within your custody and control. If your feedback improves a shared model used by others, that\'s "disclosure" and requires consent.',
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
            'Is there transparency about what is retained and how it influences future outputs?',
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
            'Does the tool provide audit trails showing AI influence on reports?',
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
            { value: 0, label: 'Fixed tone and format', color: 'text-red-600' },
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
            { value: 0, label: 'Generic output only', color: 'text-red-600' },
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
      id: 'clinical',
      title: 'Clinical Relevance',
      color: 'border-indigo-200 bg-indigo-50',
      icon: '🩺',
      questions: [
        {
          id: 'canadian_psychoeducational',
          question:
            'Does the tool support psychoeducational assessments typical in Canadian private practice?',
          help: {
            title: 'Canadian Psychoeducational Assessment Support',
            content: [
              '🔍 What to look for:',
              '• Templates specifically for psychoeducational assessments',
              '• Understanding of Canadian education system and provincial variations',
              '• Integration with Canadian assessment batteries (WISC-V, WIAT-4, NEPSY-II, WJ-IV)',
              '• Accommodations aligned with Canadian educational frameworks',
              '• IEP (Individual Education Plan) structure familiar to Canadian schools',
              '• Understanding of publicly-funded education system',
              '',
              '📋 Important documents to request:',
              '• Sample psychoeducational reports for Canadian schools',
              '• List of supported Canadian assessment instruments',
              '• Documentation of Canadian education system knowledge',
              '• Examples of accommodation and recommendation sections',
              '• Provincial education considerations',
              '',
              '🔍 Where to find information:',
              '• Request during demo: "Can I see a psychoeducational report for a Grade 5 student in [your province]?"',
              '• Ask: "What Canadian-specific educational considerations are built in?"',
              '• Test with your typical assessment battery during trial',
              '• Check if accommodations match provincial education standards',
              '• Request samples showing recommendations for different age groups',
              '',
              '⚖️ Professional standards:',
              '• CPA Standards for Educational and Psychological Testing',
              '• Provincial psychology regulatory requirements for assessments',
              '• School board requirements in your region',
              '• College/university accommodation documentation standards',
              '',
              '📚 Why this matters:',
              "Psychoeducational assessments are a cornerstone of Canadian private practice. US-based tools often don't understand Canadian education systems, provincial curriculum differences, or appropriate accommodations. Your reports must make sense to Canadian teachers, school boards, SEATs (School-based Teams), and college disability services.",
              '',
              '🇨🇦 Canadian education system specifics:',
              '• **IEP differences**: Canadian IEPs differ significantly from US IEPs in structure and legal framework',
              '• **Provincial variations**: Ontario (IEP), BC (IEP), Alberta (IPP - Individual Program Plan), Quebec (IEP in English system)',
              '• **Publicly-funded context**: Most students attend public schools with government-funded support',
              '• **Learning Disability definitions**: Provincial variations in LD criteria and identification',
              '• **Accommodations vs. modifications**: Canadian schools distinguish these differently than US',
              '• **French/English considerations**: Bilingual assessment contexts, French immersion programs',
              '• **Indigenous students**: Cultural considerations in assessment and recommendations',
              '',
              '📝 Key report elements for Canadian schools:',
              '• Background on Canadian school system and grade structure',
              '• Understanding of provincial curriculum expectations',
              '• Recommendations compatible with school board resources',
              '• Accommodations that schools can actually implement',
              '• Language appropriate for Canadian school teams',
              '• Reference to provincial policies (e.g., PPM 8 in Ontario)',
              '',
              '⚠️ Red flags:',
              '• Templates designed exclusively for US school system',
              "• Recommendations that don't align with Canadian educational supports",
              '• No understanding of provincial education variations',
              '• Accommodations using US terminology (504 plans, IDEA)',
              '• References to US-specific legislation or programs',
              '• No awareness of publicly-funded education system constraints',
              '• Inability to adapt to different provincial contexts',
              '',
              '💡 Questions to ask vendors:',
              '• "Is this designed for Canadian schools or adapted from US systems?"',
              '• "Can you show me IEP accommodation recommendations?"',
              '• "How do you handle differences between provincial education systems?"',
              '• "What psychoeducational assessment batteries are supported?"',
              '• "Can the tool generate reports for different age ranges (elementary, secondary, post-secondary)?"',
              '• "Do you understand the difference between accommodations and modifications in Canadian schools?"',
              '• "Can recommendations be tailored to different school board resources?"',
              '',
              '🧪 Testing during trial:',
              '• Input a typical psychoeducational case from your practice',
              '• Check if recommendations are appropriate for Canadian schools',
              '• Verify accommodation language matches provincial standards',
              '• Test with different assessment batteries you commonly use',
              '• Review if reading level is appropriate for parents and teachers',
              '',
              '📖 Resources:',
              '• Provincial Ministry of Education websites',
              '• CPA Guidelines for Educational Assessment',
              '• Your provincial psychology regulatory body standards',
              '• Learning Disabilities Association of Canada',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No support for Canadian practice',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Only U.S.-style or school-based formats',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Limited support, requires manual adaptation',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Built for Canadian psychoeducational workflows',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'neuropsych_support',
          question: 'Does the tool support neuropsychological report writing?',
          help: {
            title: 'Neuropsychological Assessment Support',
            content: [
              '🔍 What to look for:',
              '• Templates for neuropsychological evaluations',
              '• Support for complex neurocognitive domains (memory, executive function, attention, language, visuospatial)',
              '• Integration with neuropsych test batteries (RBANS, D-KEFS, CVLT, Rey-O, TMT, etc.)',
              '• Diagnostic formulation for neurological conditions',
              '• Medical integration (TBI, stroke, dementia, epilepsy)',
              '',
              '📋 Important documents to request:',
              '• Sample neuropsychological reports',
              '• List of supported neuropsych assessment instruments',
              '• Examples of domain-based analysis sections',
              '• Medical terminology and diagnostic capability',
              '',
              '🔍 Where to find information:',
              '• Request: "Can I see a sample neuropsych report for TBI or dementia?"',
              '• Ask: "What neuropsych batteries are supported?"',
              '• Test with your standard neuropsych protocols during trial',
              '• Check if tool understands domain-based interpretation',
              '',
              '⚖️ Professional standards:',
              '• CPA Standards for neuropsychological assessment',
              '• Provincial neuropsychology practice guidelines',
              '• College/university neuropsych training standards',
              '',
              '📚 Why this matters:',
              'Neuropsychological reports require sophisticated understanding of brain-behavior relationships, complex test interpretation, and medical integration. Generic tools may not support the domain-based structure or nuanced interpretation needed for neuropsych work.',
              '',
              '📝 Key neuropsych report elements:',
              '• Background understanding of neurological conditions',
              '• Domain-based cognitive analysis structure',
              '• Integration of medical, psychiatric, and psychosocial factors',
              '• Sophisticated test interpretation (qualitative and quantitative)',
              '• Diagnostic formulation with DSM-5/ICD-11 considerations',
              '• Neurologically-informed recommendations',
              '',
              '⚠️ Red flags:',
              '• Only supports psychoeducational or clinical psychology formats',
              '• No understanding of neurological terminology',
              '• Cannot structure reports by cognitive domains',
              '• Limited neuropsych test battery support',
              '• Oversimplified interpretation of complex neuropsych data',
              '',
              '💡 Questions to ask vendors:',
              '• "Can you support neuropsychological assessment reports?"',
              '• "What neuropsych test batteries are integrated?"',
              '• "Can reports be organized by cognitive domains?"',
              '• "Does the tool understand brain-behavior relationships?"',
              '• "Can it handle complex medical histories and neurological conditions?"',
            ],
          },
          options: addUnableOption([
            { value: 0, label: 'No neuropsych support', color: 'text-red-600' },
            {
              value: 1,
              label: 'Very limited neuropsych features',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some neuropsych features included',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Full support for neuropsych workflows',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'lifespan_adaptation',
          question: 'Can the tool adapt to clients across the lifespan?',
          help: {
            title: 'Lifespan Adaptation for Different Client Ages',
            content: [
              '🔍 What to look for:',
              '• Age-appropriate language and tone for different developmental stages',
              '• Different report structures for children, adolescents, adults, older adults',
              '• Developmental context understanding for each age group',
              '• Appropriate recommendations for different life stages',
              '• Audience adaptation (parents, young adults, families, caregivers)',
              '',
              '📋 Important documents to request:',
              '• Sample reports for different age groups (child, teen, adult, older adult)',
              '• Documentation of age-specific customization features',
              '• Examples showing tone and language adaptation',
              '',
              '🔍 Where to find information:',
              '• Request: "Can I see reports for a 7-year-old, a 15-year-old, and a 65-year-old?"',
              '• Ask during demo: "How does the tool adapt language for different ages?"',
              '• Test with cases spanning different developmental stages during trial',
              '• Check if recommendations are developmentally appropriate',
              '',
              '📚 Why this matters:',
              "A report for a 6-year-old's parents requires different language than a report for a 40-year-old seeking ADHD diagnosis or an 80-year-old with cognitive concerns. The clinical context, recommendations, and even assessment focuses differ dramatically across the lifespan.",
              '',
              '👶 Age-specific considerations:',
              '• **Early childhood (0-5)**: Parent-focused, developmental milestones, early intervention',
              '• **School-age (6-12)**: Educational focus, parent AND child considerations, school accommodations',
              '• **Adolescence (13-17)**: Transition planning, identity development, increasing autonomy',
              '• **Young adults (18-25)**: Post-secondary, career, independence, self-advocacy',
              '• **Adults (26-64)**: Work accommodations, relationships, mental health, life transitions',
              '• **Older adults (65+)**: Cognitive aging, capacity, medical comorbidities, caregiver support',
              '',
              '⚠️ Red flags:',
              '• One-size-fits-all tone and structure',
              "• Recommendations inappropriate for client's life stage",
              '• No adjustment for report audience (parents vs. adult client)',
              '• Developmental context missing or generic',
              '• Unable to adapt language complexity',
              '',
              '💡 Questions to ask vendors:',
              '• "Can the tool adjust tone and language for different age groups?"',
              '• "How does it handle reports for children vs. adults?"',
              '• "Can recommendations be tailored to developmental stage?"',
              '• "Does it understand life stage contexts (school, work, retirement)?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No age-specific adaptation',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'One default tone and structure',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some adaptation based on age',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Fully adjusts structure, tone, and content to age-specific needs',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'test_integration',
          question: 'Does it support integration of standardized test results?',
          help: {
            title: 'Standardized Test Integration and Data Import',
            content: [
              '🔍 What to look for:',
              '• Direct integration with scoring platforms (Q-interactive, PAR, Pearson, WPS)',
              '• Ability to import test scores automatically',
              '• Support for multiple assessment batteries',
              '• Score interpretation and profile analysis features',
              '',
              '📋 Important documents to request:',
              '• List of supported test batteries and scoring platforms',
              '• Integration documentation showing secure data flow',
              '• Security measures for test score data transfer',
              '• Privacy safeguards for test data',
              '',
              '🔍 Where to find information:',
              '• Ask: "What assessment platforms do you integrate with?"',
              '• Request: "Can you show me how Q-interactive scores import?"',
              '• Check vendor website for "Integrations" or "Supported Tests"',
              '• Test data import during trial period with your actual scoring platforms',
              '',
              '📚 Why this matters:',
              'Manual score entry is time-consuming and error-prone. Direct integration saves hours per report and reduces transcription errors. Seamless data flow from scoring platforms means more time for clinical interpretation and less time on data entry.',
              '',
              '🔌 Common integration platforms:',
              '• **Q-interactive** (Pearson): WISC-V, WAIS-IV, WMS-IV, KTEA-3',
              '• **PAR (Psychological Assessment Resources)**: BASC-3, Conners, PAI',
              '• **WPS (Western Psychological Services)**: NEPSY-II, ACS',
              '• **MHS**: Vineland-3, Conners CPT',
              '• **Pearson Clinical**: Various assessments',
              '',
              '⚠️ Red flags:',
              '• No test integration - manual entry only',
              '• Integration limited to one or two platforms',
              '• Import requires complex file conversions',
              '• No support for commonly-used Canadian assessments',
              '• Security concerns with how test data is transferred',
              '• Test publisher restrictions not addressed',
              '',
              '💡 Questions to ask vendors:',
              '• "What scoring platforms do you integrate with?"',
              '• "Can I import scores from Q-interactive, PAR, WPS?"',
              '• "How are test scores secured during transfer?"',
              '• "Can you add support for additional test batteries?"',
              '• "What happens if I use a test you don\'t support?"',
              '• "Do you have agreements with test publishers?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No test result integration',
              color: 'text-red-600',
            },
            { value: 1, label: 'Manual entry only', color: 'text-orange-600' },
            {
              value: 2,
              label: 'Some automated test integration',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Seamless integration with common assessment batteries',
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
              '• Built-in fact-checking mechanisms',
              '• Grounding features that tie outputs to input data',
              '• Confidence indicators for generated content',
              '• User testing data showing hallucination rates',
              '',
              '⚠️ Red flags:',
              '• AI generates test scores not provided in input',
              '• Fabricated client details or family history',
              '• Made-up research citations or assessment tools',
              '• Inconsistent facts between different sections of reports',
              '',
              '🧪 How to test:',
              '• Provide minimal input and see if AI "fills in" missing details',
              '• Check if AI generates specific scores without raw data',
              '• Verify any research references or clinical claims made',
              '• Look for consistency across multiple report generations',
              '',
              '📚 Why this matters:',
              'Hallucinated content in psychological reports can lead to misdiagnosis, inappropriate treatment recommendations, and professional liability issues.',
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
              '• Natural, professional language flow',
              '• Varied sentence structure (not repetitive patterns)',
              '• Appropriate clinical terminology',
              '• Absence of repetitive phrases or awkward phrasing',
              '• Smooth transitions between sections',
              '• Tone appropriate for professional psychological reports',
              '',
              '📋 Important documents to request:',
              '• Multiple sample reports (3-5+) showing writing consistency',
              '• Examples from different report types',
              '• Examples from different case complexities',
              '• User testimonials about writing quality',
              '',
              '🔍 Where to find information:',
              '• Request 3-5 sample reports during demo',
              '• Generate multiple test reports during trial',
              '• Compare writing quality across different cases',
              '• Read sample reports aloud to detect awkwardness',
              '',
              '⚖️ Professional standards:',
              '• CPA Standards: Clear, professional communication',
              '• Reports must be understandable to intended audience',
              '• Clinical writing conventions and appropriate terminology',
              '• Professional credibility reflected in writing quality',
              '',
              '📚 Why this matters:',
              'Poor writing quality reflects on your professional credibility. AI-generated text should read as if written by a skilled psychologist, not a robot. Awkward or repetitive language undermines the clinical content and can confuse readers.',
              '',
              '🧪 Testing during trial:',
              '• Generate 5-10 reports with similar cases',
              '• Check for repetitive phrasing patterns',
              '• Read reports aloud to detect awkward sentences',
              '• Have colleagues review for naturalness',
              '• Look for "tells" (phrases that repeat frequently)',
              '• Check if AI uses varied vocabulary',
              '• Test with different report types (psychoeducational, neuropsych, diagnostic)',
              '',
              '⚠️ Red flags:',
              '• Repetitive phrases or sentence patterns',
              '• Robotic or formulaic language ("Furthermore," "Additionally," starting every paragraph)',
              '• Awkward transitions between sections',
              '• Overuse of specific words or phrases',
              '• Inconsistent tone within reports',
              '• Generic language lacking clinical sophistication',
              '• Passive voice overuse',
              '• Same sentence structures repeated',
              '',
              '💡 Questions to ask vendors:',
              '• "Can I see 5+ sample reports to check writing consistency?"',
              '• "How do you ensure varied, natural language?"',
              '• "Do you have user feedback on writing quality?"',
              '• "What percentage of users report editing for language quality?"',
              '• "How do you avoid repetitive phrasing?"',
              '• "Can users customize writing style preferences?"',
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
              '🔍 What to look for:',
              '• Ability to explain why AI generated specific content',
              '• Traceability to source data (your inputs)',
              '• Citation or reference to assessment results',
              '• "Show your work" or "explain" features',
              '• Audit trail showing content origins',
              '',
              '📋 Important documents to request:',
              '• Documentation of transparency features',
              '• Examples showing reasoning explanations',
              '• Technical documentation on AI interpretability',
              '• Information about explainable AI (XAI) methods used',
              '',
              '🔍 Where to find information:',
              '• Ask during demo: "Can the AI explain why it wrote this conclusion?"',
              '• Look for "explain," "rationale," "source," or "why" features',
              '• Test during trial by asking AI to justify statements',
              '• Check if you can hover/click on text to see sources',
              '',
              '⚖️ Professional standards:',
              '• CPA Code of Ethics: Justifiable clinical decisions',
              '• You must understand the basis for all report content',
              '• Professional accountability for AI-generated text',
              '• Ability to defend content if challenged',
              '',
              '📚 Why this matters:',
              'As the responsible psychologist, you must understand and be able to justify every statement in your reports. "Black box" AI that can\'t explain its reasoning leaves you professionally exposed. If challenged (in court, by schools, by clients), you need to know why content was generated.',
              '',
              '🔍 What good transparency looks like:',
              '• "This conclusion is based on X, Y, and Z data points you provided"',
              '• Highlighting which input data influenced specific outputs',
              '• Ability to see confidence levels for generated content',
              '• Clear distinction between data-driven vs. template language',
              '• Traceability from recommendations back to assessment findings',
              '',
              '⚠️ Red flags:',
              '• No explanation of how conclusions were reached',
              '• Cannot trace content back to source data',
              '• Defensive responses about transparency ("trust us")',
              '• Black box AI with no interpretability features',
              '• Unable to justify why specific language was chosen',
              '• No way to verify AI reasoning',
              '',
              '💡 Questions to ask vendors:',
              '• "Can the AI explain why it generated specific content?"',
              '• "How can I trace conclusions back to my input data?"',
              '• "What transparency features do you offer?"',
              '• "Can I see the reasoning behind AI-generated recommendations?"',
              '• "If I\'m questioned about report content, can your tool help me justify it?"',
              '',
              '🧪 Testing during trial:',
              '• Ask "Why did you write this?" for various statements',
              '• Check if explanations reference your actual input',
              '• Verify you can trace recommendations to findings',
              '• Test with ambiguous data to see how AI handles uncertainty',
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
              '❌ Bad: "Client\'s working memory deficit is caused by trauma" (without evidence)',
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
      id: 'professional',
      title: 'Professional Fit',
      color: 'border-teal-200 bg-teal-50',
      icon: '🎓',
      questions: [
        {
          id: 'phd_design',
          question:
            'Is the tool designed specifically for PhD-level psychological practice?',
          help: {
            title: 'PhD-Level Psychological Practice Design',
            content: [
              '🔍 What to look for:',
              '• Designed specifically for doctoral-level psychologists',
              '• Understanding of comprehensive psychological assessment',
              '• Sophisticated clinical reasoning support',
              "• Distinction from master's-level or other mental health practices",
              '• Recognition of psychologist scope of practice',
              '',
              '📋 Important documents to request:',
              '• Information about tool development team credentials',
              '• Advisory board composition (PhD psychologists involved?)',
              '• Sample reports showing PhD-level sophistication',
              '• User demographics (what % are doctoral psychologists?)',
              '',
              '🔍 Where to find information:',
              '• Check "About Us" or "Team" page for psychologist involvement',
              '• Ask: "Who designs your clinical features - psychologists or developers?"',
              '• Request information about psychology advisory board',
              '• Look for case studies or testimonials from PhD psychologists',
              '',
              '⚖️ Professional standards:',
              '• CPA Standards for Psychological Assessment',
              '• Provincial scope of practice for psychologists',
              '• Distinction between psychologist and other mental health professional roles',
              '• Doctoral-level training in assessment and diagnosis',
              '',
              '📚 Why this matters:',
              'PhD psychologists conduct comprehensive psychological assessments requiring sophisticated clinical reasoning that differs significantly from counseling or therapy documentation. Generic "mental health" or "therapist" tools may not support your professional scope, assessment complexity, or diagnostic responsibilities.',
              '',
              '🎓 PhD psychologist-specific needs:',
              '• Comprehensive psychological testing and assessment',
              '• Sophisticated diagnostic formulation',
              '• Integration of multiple data sources',
              '• Neuropsychological assessment capability',
              '• Psychoeducational assessment complexity',
              '• Expert witness and forensic work',
              '• Supervision and training of others',
              '',
              '⚠️ Red flags:',
              '• Designed for generic "therapists" or "counselors"',
              '• No psychologist involvement in development',
              '• Oversimplified assessment frameworks',
              '• No understanding of psychological testing complexity',
              '• Treats all "mental health professionals" as equivalent',
              '• Focuses only on therapy notes, not comprehensive assessment',
              '• No recognition of scope of practice differences',
              '',
              '💡 Questions to ask vendors:',
              '• "Who designed this tool - psychologists or software developers?"',
              '• "Do you have PhD psychologists on your advisory board?"',
              '• "How does this differ from tools designed for counselors or social workers?"',
              '• "What percentage of your users are doctoral-level psychologists?"',
              '• "Can you show me how it handles comprehensive psychological assessment?"',
              '• "Does it support neuropsychological and psychoeducational reports?"',
              '',
              '🔍 Testing sophistication during trial:',
              '• Input a complex assessment case',
              '• Check if tool understands test integration',
              '• Verify diagnostic formulation sophistication',
              '• Test with neuropsych or psychoeducational content',
              '• See if recommendations reflect doctoral-level clinical reasoning',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'Generic healthcare or other profession focus',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'General mental health focus',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Psychology focus but not PhD-specific',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Specifically designed for PhD-level psychological practice',
              color: 'text-green-600',
            },
          ]),
          weight: 3,
        },
        {
          id: 'supervision_support',
          question:
            'Does it support the supervision of psychometrists and trainees?',
          options: addUnableOption([
            {
              value: 0,
              label: 'No supervision features',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic collaboration features',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some supervisory tools included',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Robust supervision and training support features',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'professional_standards',
          question:
            'Does it align with CPA ethical guidelines and professional standards?',
          help: {
            title: 'Alignment with CPA Ethical Guidelines',
            content: [
              '🔍 What to look for:',
              '• Explicit reference to CPA ethical principles',
              '• Features supporting informed consent',
              '• Respect for client dignity and rights',
              '• Competent, responsible use of technology',
              '• Transparency and professional integrity',
              '',
              '⚖️ CPA Code of Ethics - Four Principles:',
              '• **Principle I: Respect for Dignity of Persons**',
              '  - Non-discrimination, informed consent, privacy, confidentiality',
              '• **Principle II: Responsible Caring**',
              '  - Competence, risk/benefit analysis, maximizing benefit',
              '• **Principle III: Integrity in Relationships**',
              '  - Honesty, accuracy, avoiding conflicts of interest',
              '• **Principle IV: Responsibility to Society**',
              '  - Contributing to knowledge, development of practice standards',
              '',
              '📋 Important documents to request:',
              '• Ethics documentation or "Responsible AI" statement',
              '• How tool supports CPA ethical compliance',
              '• Client rights protection features',
              '• Professional boundaries and integrity safeguards',
              '',
              '🔍 Where to find information:',
              '• Check for "Ethics" or "Responsible AI" pages on website',
              '• Ask: "How does your tool support CPA ethical guidelines?"',
              '• Look for features supporting informed consent, privacy, client rights',
              '• Request examples of ethical considerations in tool design',
              '',
              '📚 Why this matters:',
              'You remain ethically responsible for all clinical work, including AI-assisted reports. The tool should support, not undermine, your ethical obligations under the CPA Code of Ethics. Using technology that conflicts with professional standards puts you at risk.',
              '',
              '🎯 Key ethical considerations for AI tools:',
              '• **Competence**: Are you competent to use AI? Does vendor provide training?',
              '• **Informed consent**: Can clients consent to AI involvement?',
              '• **Privacy**: Is PHI adequately protected?',
              '• **Accuracy**: Can you verify AI-generated content?',
              '• **Professional judgment**: Does tool respect your clinical autonomy?',
              '• **Transparency**: Is AI involvement disclosed to clients?',
              '',
              '⚠️ Red flags - Ethical concerns:',
              '• No mention of professional ethics or psychology standards',
              '• Features that undermine clinical judgment',
              '• Inadequate informed consent support',
              '• Privacy practices that violate confidentiality',
              '• Misleading claims about AI capabilities',
              '• Pressure to use tool in ways that feel ethically uncomfortable',
              '',
              '💡 Questions to ask vendors:',
              '• "How does your tool align with CPA ethical principles?"',
              '• "What features support my ethical obligations?"',
              '• "Do you have psychology ethics advisors?"',
              '• "How do you ensure informed consent requirements are met?"',
              '• "What happens if I identify an ethical concern?"',
              '',
              '📖 Resources:',
              '• CPA Code of Ethics for Psychologists (4th Edition)',
              "• Your provincial regulatory body's practice standards",
              '• CPA Practice Guidelines for technology use',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No consideration of professional standards',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Generic ethical considerations',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some alignment with psychological ethics',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Explicitly designed to support CPA ethical guidelines',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'assessment_complexity',
          question:
            'Does it respect the complexity of psychological assessment?',
          help: {
            title: 'Respecting Psychological Assessment Complexity',
            content: [
              '🔍 What to look for:',
              '• Understanding that assessment is nuanced, not formulaic',
              '• Support for clinical judgment and complexity',
              '• Acknowledgment of contextual factors',
              '• Avoidance of oversimplified diagnostic algorithms',
              '• Recognition that assessment involves integration, not just scoring',
              '',
              '📋 What shows understanding of complexity:',
              '• Tool presents options, not dictates conclusions',
              '• Supports integration of multiple data sources',
              '• Acknowledges limitations and alternative interpretations',
              '• Respects clinical judgment over automated decisions',
              '',
              '🔍 Where to find information:',
              '• Test with complex, ambiguous cases during trial',
              '• Ask: "How does the tool handle contradictory data?"',
              '• Check if tool acknowledges when data is insufficient',
              '• Look for rigid algorithms vs. flexible guidance',
              '',
              '⚖️ Professional standards:',
              '• CPA Standards for Educational and Psychological Testing',
              '• Assessment requires more than test scores - needs integration',
              '• Clinical judgment cannot be automated',
              '• Context matters in assessment (culture, language, background)',
              '',
              '📚 Why this matters:',
              'Psychological assessment involves sophisticated clinical reasoning, integrating multiple data sources, considering developmental and cultural context, and exercising professional judgment. Tools that oversimplify this process are professionally inadequate and potentially dangerous.',
              '',
              '🧠 What makes assessment complex:',
              '• **Multiple data sources**: Tests, observations, interviews, history, records',
              '• **Contextual factors**: Culture, language, socioeconomic status, trauma',
              '• **Developmental considerations**: Age, stage, trajectory',
              '• **Diagnostic complexity**: Comorbidity, differential diagnosis, ruling out',
              '• **Individual differences**: Unique presentations, strengths, challenges',
              '• **Professional judgment**: Weighing evidence, considering alternatives',
              '',
              '⚠️ Red flags - Oversimplification:',
              '• "Automatic diagnosis" features or claims',
              '• Rigid algorithms that ignore context',
              '• No acknowledgment of assessment complexity',
              '• Suggestion that AI replaces clinical judgment',
              '• "Test scores in, diagnosis out" approach',
              '• No consideration of cultural or contextual factors',
              '• Treats assessment as mechanical process',
              '• One-size-fits-all approach',
              '',
              '💡 Questions to ask vendors:',
              '• "How does your tool respect assessment complexity?"',
              '• "Does it support or replace clinical judgment?"',
              '• "How do you avoid over-simplification?"',
              '• "What happens when data is contradictory or ambiguous?"',
              '• "How does the tool handle cultural and contextual factors?"',
              '• "Can it acknowledge when more information is needed?"',
              '',
              '🧪 Testing during trial:',
              '• Input a complex case with contradictory data',
              '• Test with ambiguous presentations',
              '• Check if tool acknowledges limitations',
              "• Verify tool doesn't make premature conclusions",
              '• See if cultural context is considered',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'Oversimplifies assessment process',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic understanding of assessment',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Good grasp of assessment complexity',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Sophisticated understanding of psychological assessment nuances',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
      ],
    },
    {
      id: 'technical',
      title: 'Technical Infrastructure',
      color: 'border-gray-200 bg-gray-50',
      icon: '🔧',
      questions: [
        {
          id: 'security_measures',
          question: 'What encryption and security measures are in place?',
          help: {
            title: 'Evaluating Healthcare-Grade Security Requirements',
            content: [
              '🔍 What to look for:',
              '• End-to-end encryption for data in transit and at rest',
              '• Multi-factor authentication and role-based access controls',
              '• Regular security audits and penetration testing',
              '• SOC 2 Type II or equivalent healthcare security certifications',
              '• Documented incident response and security monitoring',
              '',
              '🔒 Essential security components:',
              '• AES-256 encryption or equivalent for stored data',
              '• TLS 1.3 for data transmission',
              '• Secure API endpoints with proper authentication',
              '• Regular automated backups with encryption',
              '• Network segmentation and intrusion detection',
              '',
              '⚠️ Red flags:',
              '• Vague "enterprise security" claims without specifics',
              '• No mention of encryption standards or protocols',
              '• Missing security certifications or audit reports',
              '• Shared infrastructure without tenant isolation',
              '• No documented security incident history',
              '',
              '📚 Healthcare context:',
              'PHI requires higher security standards than general business data. Look for healthcare-specific certifications and evidence of understanding clinical data sensitivity.',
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
            title: 'Understanding System Reliability for Clinical Practice',
            content: [
              '🔍 What to look for:',
              '• Published uptime statistics (look for 99.9%+ or "three nines" reliability)',
              '• Service Level Agreement (SLA) with uptime guarantees',
              '• Status page showing historical uptime data',
              '• Documented incident history and resolution times',
              "• Maintenance windows and how they're communicated",
              '',
              '📚 Why this matters for clinicians:',
              '• You may be writing a report with a tight deadline when the system goes down',
              '• Mid-assessment work could be lost during an outage',
              "• Client appointments may need to be rescheduled if you can't access reports",
              "• Your professional credibility is at stake if you can't deliver on time",
              '',
              '🔍 How to assess:',
              '• Ask vendor: "What was your uptime percentage last quarter?"',
              '• Check if they have a public status page (e.g., status.vendorname.com)',
              '• Look for third-party monitoring (like StatusPage or UptimeRobot)',
              '• Ask about their longest outage in the past year and how they handled it',
              '• Request their SLA documentation',
              '',
              '⚠️ Red flags:',
              '• No published uptime statistics',
              '• Frequent unexplained service disruptions',
              '• Long resolution times for technical issues',
              '• No compensation or credits for significant downtime',
              '• Vague responses about "working to improve stability"',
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
          id: 'scalability',
          question: 'Can the system scale with your practice growth?',
          options: addUnableOption([
            {
              value: 0,
              label: 'Limited scalability or unclear',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic scalability for small practices',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Good scalability for medium practices',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label: 'Enterprise scalability for large multi-site practices',
              color: 'text-green-600',
            },
          ]),
          weight: 1,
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
            title: 'Practice Management System Integration',
            content: [
              '🔍 What are practice management systems?',
              'Software that helps run your practice operations, including:',
              '• Scheduling/calendar (booking appointments)',
              '• Billing and invoicing',
              '• Client records and notes',
              '• Insurance claims processing',
              '• Client communication (reminders, forms)',
              '',
              '📋 Common practice management systems in Canada:',
              '• Jane App (popular in Canadian private practice)',
              '• SimplePractice',
              '• TherapyNotes',
              '• Jane',
              '• Practice Better',
              '• ClinicNote',
              '• AccuPoint',
              '',
              '🔗 What integration might look like:',
              '• Automatic import of client demographics from your PMS',
              '• Ability to save completed reports back to client files',
              '• Single sign-on (log into AI tool through your PMS)',
              '• Appointment data syncing for scheduling assessments',
              '• Billing integration (hours spent, report completion tracking)',
              '',
              '⚠️ Why this matters:',
              '• Reduces duplicate data entry (typing client info twice)',
              '• Keeps all client information in one secure location',
              '• Streamlines your workflow and saves time',
              '• Reduces errors from manual data transfer',
              '',
              '🔍 Questions to ask:',
              '• "Does your tool integrate with Jane/SimplePractice/[your PMS]?"',
              '• "How does the integration work - automatic sync or manual export?"',
              '• "What data can be transferred between systems?"',
              '• "Is there an API available for custom integrations?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No integration capabilities',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Limited file import/export only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Basic integration with some systems',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Seamless integration with major practice management systems',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'scoring_import',
          question: 'Can it import data from psychological scoring programs?',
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
            { value: 0, label: 'Single-user only', color: 'text-red-600' },
            { value: 1, label: 'Basic file sharing', color: 'text-orange-600' },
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
              '• Templates for different report types (psychoeducational, neuropsych, diagnostic)',
              '• Best practices for clinical interpretation and recommendations',
              '• How to handle complex clinical scenarios in documentation',
              '',
              '⚖️ Regulatory compliance:',
              '• Canadian-specific privacy compliance (PHIPA, PIPEDA)',
              '• Provincial regulatory considerations',
              '• CPA ethical guidelines in AI-assisted documentation',
              '• Informed consent templates for AI tool use',
              '• Documentation requirements for different provinces',
              '',
              '🎓 Professional context:',
              '• PhD-level practice considerations',
              '• Supervision documentation for trainees',
              '• Maintaining professional autonomy while using AI',
              '• How to integrate AI into quality assurance processes',
              '',
              '🔧 Technical guides:',
              '• How to customize outputs for psychological practice',
              '• Workflows specific to assessment types',
              '• Integration with psychological test scoring software',
              '• Tips for efficient report generation in private practice',
              '',
              '⚠️ Red flags:',
              '• Only generic "healthcare" documentation',
              '• No mention of psychological assessment specifics',
              '• Documentation written for other professions (counseling, social work)',
              '• Lack of Canadian regulatory context',
              '',
              '💡 Questions to ask:',
              '• "Do you have user guides specifically for psychologists?"',
              '• "Are there templates or examples for psychoeducational reports?"',
              '• "What documentation exists about Canadian privacy compliance?"',
              '• "Do you have case studies from psychology practices?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'Generic documentation only',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Some healthcare-specific guidance',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Mental health focused documentation',
              color: 'text-yellow-600',
            },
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
              '',
              '📚 Educational materials:',
              '• Guidance on maintaining professional responsibility when using AI',
              '• How to explain AI involvement to clients',
              '• Best practices for reviewing and editing AI-generated content',
              '• Training on recognizing AI limitations and errors',
              '• Understanding when AI assistance is appropriate vs. inappropriate',
              '',
              '⚖️ Privacy and compliance resources:',
              '• Detailed privacy policy in plain language',
              '• Data Processing Agreements (DPAs) for review',
              '• PHIPA/PIPEDA compliance documentation',
              '• Consent form templates for clients',
              '• Documentation for regulatory inquiries',
              '• Breach response procedures and responsibilities',
              '',
              '🛡️ Risk management:',
              '• Guidance on liability and professional insurance considerations',
              '• Documentation of AI limitations and known issues',
              '• Best practices for maintaining clinical judgment',
              '• How to handle AI-generated content in legal proceedings',
              '• Quality assurance protocols',
              '',
              '💬 Support for ethical concerns:',
              '• Clear process for raising ethical questions',
              '• Access to ethics consultation or advisory board',
              '• Regular updates on emerging ethical considerations',
              '• Community forum or user group for discussing concerns',
              '• Transparent communication about ethical incidents',
              '',
              '🎓 Professional standards:',
              '• Alignment with CPA ethical principles',
              '• Provincial regulatory considerations',
              '• Documentation standards for professional records',
              '• Supervision guidance for trainees using AI tools',
              '',
              '⚠️ Red flags:',
              '• No mention of professional ethics or responsibility',
              '• Vague "we take privacy seriously" statements without details',
              '• No resources for client consent or disclosure',
              '• Lack of guidance on appropriate vs. inappropriate use',
              '• No process for addressing user concerns',
              '',
              '💡 Questions to ask:',
              '• "What resources help me meet my ethical obligations as an HIC?"',
              '• "How do I explain AI use to clients and obtain informed consent?"',
              '• "What should I do if I have concerns about a privacy or ethical issue?"',
              '• "Are there consultation resources if I\'m unsure about appropriate use?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No ethical guidance provided',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic privacy information only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some ethical considerations addressed',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Comprehensive ethical guidance for psychological practice',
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
          question: 'Are there educational materials for training staff?',
          help: {
            title: 'Training and Onboarding Resources',
            content: [
              '🔍 What comprehensive training should include:',
              '',
              '📚 Onboarding materials:',
              '• Step-by-step setup guides',
              '• Video tutorials for key features',
              '• Quick start guides for common workflows',
              '• Troubleshooting documentation',
              '• FAQ sections specific to psychology practice',
              '',
              '🎓 Training for different roles:',
              '• Materials for psychologists (clinical judgment, review processes)',
              '• Training for psychometrists (data entry, report drafting)',
              '• Guides for administrative staff (if applicable)',
              '• Supervision training for working with trainees',
              '',
              '💡 Ongoing education:',
              '• Webinars on new features',
              '• Best practices workshops',
              '• User community calls or forums',
              '• Certification programs (demonstrates vendor investment)',
              '• Updates on regulatory changes affecting usage',
              '',
              '🔧 Practical training elements:',
              '• Sandbox or practice environment',
              '• Sample reports and walkthroughs',
              '• Common scenarios and how to handle them',
              '• Tips from experienced users',
              '',
              '⚠️ Why comprehensive training matters:',
              '• Reduces errors during initial adoption',
              '• Ensures all staff use the tool appropriately',
              '• Maximizes ROI by using features effectively',
              '• Demonstrates vendor commitment to user success',
              '• Shows innovation investment in user education',
              '',
              '💡 Questions to ask:',
              '• "What onboarding is provided for new users?"',
              '• "Do you offer live training or just documentation?"',
              '• "Are there training materials for different staff roles?"',
              '• "How do you keep users updated on new features?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No training materials provided',
              color: 'text-red-600',
            },
            {
              value: 1,
              label: 'Basic user setup guides only',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label: 'Some training materials and onboarding resources',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Comprehensive training program with ongoing education and certification',
              color: 'text-green-600',
            },
          ]),
          weight: 1,
        },
      ],
    },
    {
      id: 'ethics',
      title: 'Post-Launch Ethics & Transparency',
      color: 'border-violet-200 bg-violet-50',
      icon: '🛡️',
      questions: [
        {
          id: 'ai_content_labeling',
          question:
            'Does the tool provide transparency when AI is used to generate content?',
          help: {
            title: 'AI Content Transparency Requirements',
            content: [
              '🔍 What to look for:',
              '• Clear markers or labels on AI-generated text',
              '• Version history showing human vs. AI contributions',
              '• Ability to distinguish between user input and AI output',
              '• Metadata or timestamps indicating AI assistance',
              '',
              '⚠️ Red flags:',
              '• No way to tell what content was AI-generated',
              '• AI contributions are invisible in final reports',
              '• Mixed human/AI content without clear boundaries',
              '• No audit trail of AI involvement',
              '',
              '📚 Why this matters:',
              'Professional ethics require transparency about AI assistance in clinical documentation. You need to know what content is AI-generated for liability, accuracy verification, and professional disclosure purposes.',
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
          id: 'ethical_reporting',
          question:
            'Is there a process for reporting ethical concerns or flagging inappropriate content?',
          help: {
            title: 'Reporting Mechanisms for Ethical and Privacy Concerns',
            content: [
              '🔍 What to look for:',
              '• Clear, documented process for reporting concerns',
              '• Multiple channels for raising issues (in-app, email, phone)',
              '• Defined response timelines',
              '• Transparency about how reports are handled',
              '• Follow-up and resolution tracking',
              '',
              '📋 Types of concerns you might need to report:',
              '• AI-generated inappropriate content',
              '• Privacy or security concerns',
              '• Ethical issues with AI recommendations',
              '• Bias or discriminatory outputs',
              '• Clinical inaccuracies or hallucinations',
              '• Features that conflict with professional standards',
              '',
              '🛡️ Good reporting systems include:',
              '• In-app flagging or reporting button',
              '• Dedicated ethics/privacy contact email',
              '• Ticket system with tracking numbers',
              '• Acknowledgment within defined timeframe',
              '• Updates on investigation and resolution',
              '• Transparency about pattern of issues',
              '',
              '⚠️ Why this matters:',
              '• You need a way to escalate serious concerns quickly',
              '• Professional responsibility requires reporting ethical issues',
              '• Your feedback helps improve the tool for all users',
              '• Documentation of concerns protects you professionally',
              '',
              '💡 Questions to ask:',
              '• "How do I report a concern about AI-generated content?"',
              '• "What happens after I submit a report?"',
              '• "How quickly will I receive a response?"',
              '• "Can I see if others have reported similar issues?"',
              '• "Is there an escalation process for urgent concerns?"',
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
          id: 'governance_process',
          question:
            'Is there a governance process for tool updates and changes?',
          help: {
            title: 'Understanding Update Governance and Communication',
            content: [
              '🔍 What good governance looks like:',
              '',
              '📢 Update communication:',
              '• Advance notice of major changes (not just after-the-fact)',
              "• Clear description of what's changing and why",
              '• Details about impact on existing workflows',
              '• Information about new features and how to use them',
              '• Changelog or release notes that are easy to understand',
              '',
              '👥 User input mechanisms:',
              '• Beta testing programs for new features',
              '• User advisory board or council',
              '• Feedback channels that influence development',
              '• Surveys or polls on proposed changes',
              '• User voting on feature priorities',
              '',
              '🛡️ Change management:',
              '• Gradual rollout of major changes',
              '• Option to opt-in to new features before forced adoption',
              '• Training materials released alongside updates',
              '• Support resources during transition periods',
              '• Rollback options if updates cause issues',
              '',
              '⚠️ Why this matters:',
              '• Unexpected changes can disrupt your clinical workflow',
              '• You need time to train staff on new features',
              '• Major updates may require updating client consent forms',
              '• Professional responsibility requires understanding tool changes',
              '• Shows vendor respects users as professional partners',
              '',
              '⚠️ Red flags:',
              '• Changes appear without warning or explanation',
              '• No way to provide feedback on updates',
              '• "Take it or leave it" approach to major changes',
              '• Frequent breaking changes that disrupt work',
              '',
              '💡 Questions to ask:',
              '• "How do you communicate upcoming changes to users?"',
              '• "Can users provide input on your development roadmap?"',
              '• "What happens if an update disrupts my workflow?"',
              '• "Do you have a user advisory board or beta testing program?"',
              '• "How much notice do you provide before major changes?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'Changes made with no user notification or input',
              color: 'text-red-600',
            },
            {
              value: 1,
              label:
                'Notified of updates with limited information about changes',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label:
                'Changes described with version notes and some user input opportunities',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Transparent governance with advance notice, detailed communication, and meaningful user input',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
      ],
    },
    {
      id: 'ownership',
      title: 'Data Ownership & Portability',
      color: 'border-cyan-200 bg-cyan-50',
      icon: '📁',
      questions: [
        {
          id: 'data_ownership',
          question: 'Who owns the data and content generated through the tool?',
          help: {
            title: 'Understanding Data Ownership, DPAs, and BAAs',
            content: [
              '🔍 What to look for:',
              '• Clear statement that YOU retain full ownership of all input data and AI-generated content',
              '• Explicit confirmation you are the HIC, vendor is the "service provider" or "data processor"',
              '• No vendor claims to use your data for training, improvement, or any purpose beyond providing service to you',
              '• Data Processing Agreement (DPA) or Business Associate Agreement (BAA) specifying roles',
              '',
              '⚖️ Relevant legislation:',
              '• PHIPA Section 2(1): Defines Health Information Custodian (you)',
              "• PHIPA Section 6: Custodian's duty to protect PHI",
              '• PIPEDA Schedule 1, 4.1.4: Limiting use, disclosure, retention',
              '• Copyright Act: Ownership of AI-generated content',
              '',
              '📋 CRITICAL documents to request:',
              '• **DPA (Data Processing Agreement)**: Required contract specifying:',
              '  - You are the data controller/HIC, vendor is data processor',
              '  - How vendor processes your data',
              '  - What vendor can and cannot do with data',
              '  - Canadian data residency requirements',
              '  - Security obligations',
              '  - Breach notification procedures',
              '  - Data return/deletion on termination',
              '',
              '• **BAA (Business Associate Agreement)**: If vendor serves US clients or uses US infrastructure:',
              '  - HIPAA compliance documentation',
              '  - Shows vendor understands PHI handling',
              '  - Additional protection layer',
              "  - Even if you're not under HIPAA, demonstrates seriousness about health data",
              '',
              '• **Terms of Service**: Review for:',
              '  - Data ownership clauses',
              '  - License grants to vendor',
              '  - Intellectual property rights',
              '  - What happens to your data when contract ends',
              '',
              '• **Privacy Policy**: Should state:',
              '  - Vendor does NOT own your data',
              '  - Limited use only to provide service',
              '  - No training or improvement using your data without explicit consent',
              '',
              '🔍 Where to find information:',
              '• Request: "Can I review your Data Processing Agreement (DPA)?"',
              '• Ask: "Do you have a Business Associate Agreement (BAA)?"',
              '• Check Terms of Service under "Data Ownership" or "Intellectual Property"',
              '• Privacy Policy under "How We Use Your Data"',
              '• Request before signing: "Can I see all contracts related to data handling?"',
              '',
              '📚 Why DPA/BAA matters:',
              '**Legal protection**: Without a DPA/BAA, you have no contractual guarantee of how vendor handles client data. If data is misused or breached, you have limited recourse.',
              '',
              '**Regulatory requirement**: PHIPA and provincial regulations require appropriate agreements with service providers handling PHI. Without a DPA, you may not be meeting your HIC obligations.',
              '',
              "**Defines responsibilities**: Makes crystal clear what vendor is responsible for vs. what you're responsible for. Critical if breach occurs.",
              '',
              '**Due diligence**: Professional liability insurance may require evidence of due diligence. DPA/BAA proves you took reasonable steps.',
              '',
              '📝 What a good DPA/BAA must include:',
              '• **Clear roles**: You are HIC/controller, vendor is processor',
              '• **Permitted uses**: Vendor can ONLY use data to provide service to you',
              '• **Prohibited uses**: NO training, improvement, or marketing using your data',
              '• **Security requirements**: Specific safeguards vendor must implement',
              '• **Sub-processors**: List of any third parties vendor uses',
              '• **Data location**: Canadian data residency confirmation',
              '• **Breach notification**: Timeline (should be immediate)',
              '• **Audit rights**: Your right to verify compliance',
              '• **Data return/deletion**: What happens when you terminate',
              '• **Liability**: Who is responsible if something goes wrong',
              '',
              '⚠️ Red flags:',
              '• Vendor won\'t provide DPA or says "it\'s not necessary"',
              '• DPA gives vendor broad rights to use your data for "improvement"',
              '• No specific security obligations listed',
              '• Vague breach notification ("reasonable time")',
              '• No Canadian data residency commitment in DPA',
              '• You must indemnify vendor for their negligence',
              '• No audit rights',
              '• Data ownership unclear or ambiguous',
              '• Terms of Service supersedes DPA',
              '• Vendor claims ownership of AI-generated reports',
              '',
              '💡 Questions to ask vendors:',
              '• "Can I review your DPA before signing up?"',
              '• "Do you have a BAA available?"',
              '• "Who owns the input data I provide?"',
              '• "Who owns the AI-generated reports?"',
              '• "Can you use my data for training or improving your service?"',
              '• "What happens to my data if I terminate?"',
              '• "Can I modify the DPA to add Canadian-specific requirements?"',
              '• "How quickly will you notify me of a breach?"',
              '• "Can I audit your data handling practices?"',
              '',
              '📖 Resources for verification:',
              '• IPC Ontario: "What to Include in Agreements with Service Providers"',
              '• Privacy Commissioner of Canada: "Guidance on Third-Party Service Providers"',
              '• CPA Practice Guidelines: "Working with Service Providers"',
              '• Have your legal advisor review DPA/BAA before signing',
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
          id: 'data_deletion',
          question: 'Can you delete client data and opt out of AI learning?',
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
                'Complete data deletion and learning opt-out with verification',
              color: 'text-green-600',
            },
          ]),
          weight: 2,
        },
        {
          id: 'vendor_independence',
          question:
            'How dependent are you on the vendor for ongoing access to your work?',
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
      id: 'innovation',
      title: 'Innovation & Future Vision',
      color: 'border-rose-200 bg-rose-50',
      icon: '🚀',
      questions: [
        {
          id: 'research_integration',
          question:
            'Does the tool integrate latest psychological research and best practices?',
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
          question: 'Is there a clear development roadmap with user input?',
          help: {
            title: 'Understanding Product Development and User Involvement',
            content: [
              '🔍 What a good roadmap includes:',
              '',
              '🗺️ Transparency about direction:',
              '• Public or customer-accessible roadmap',
              '• Clear priorities and timelines (even if approximate)',
              '• Explanation of why certain features are prioritized',
              '• Regular updates showing progress',
              '• Acknowledgment of feature requests',
              '',
              '👥 User input mechanisms:',
              '• Feature request portal or voting system',
              '• Regular user surveys on priorities',
              '• User advisory board with psychologist representation',
              '• Beta testing opportunities for new features',
              '• Office hours or Q&A sessions with product team',
              '',
              '🔄 Signs of active development:',
              '• Regular updates and improvements',
              '• Responsiveness to user feedback',
              '• Evolution based on user needs, not just vendor priorities',
              "• Clear communication about what's coming and why",
              '',
              '⚠️ Why this matters:',
              '• Shows vendor is investing in long-term development',
              '• Indicates whether your needs will be addressed',
              '• Helps you plan for changes in your practice',
              '• Demonstrates vendor values user partnership',
              '• Shows commitment to innovation vs. maintenance mode',
              '',
              '⚠️ Red flags:',
              '• No visibility into future plans',
              '• Roadmap never changes or updates',
              '• User feedback seems to disappear into a black hole',
              '• Development seems stagnant with minimal updates',
              '',
              '💡 Questions to ask:',
              '• "Can I see your product roadmap?"',
              '• "How do you incorporate user feedback into development?"',
              '• "When was your last major feature release?"',
              '• "How can I request features or vote on priorities?"',
              '• "Do you have a user advisory board I could join?"',
            ],
          },
          options: addUnableOption([
            {
              value: 0,
              label: 'No roadmap and no opportunity to provide user input',
              color: 'text-red-600',
            },
            {
              value: 1,
              label:
                'Minimal changes and/or some opportunity to provide user feedback',
              color: 'text-orange-600',
            },
            {
              value: 2,
              label:
                'Vague statements about continued updates and some user input',
              color: 'text-yellow-600',
            },
            {
              value: 3,
              label:
                'Transparent roadmap with regular updates and meaningful opportunities for user input',
              color: 'text-green-600',
            },
          ]),
          weight: 1,
        },
        {
          id: 'ai_advancement',
          question: 'How does the tool plan to evolve with AI advancements?',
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
                but it should be done before the end of the summer."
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
                    <strong>Answer & Document:</strong> For each question,
                    select your rating AND write notes documenting where you
                    found the information (vendor website, privacy policy,
                    customer reviews, Reddit, direct communication, demo
                    experience, etc.)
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
                              placeholder='Document your findings here: Where did you find this information? (vendor website, privacy policy, demo, trial experience, customer reviews, Reddit, direct communication, etc.) What specific details support your rating? When did you verify this? What questions remain? Will book a demo to clarify...'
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
