// Employment, education, field assignments and certificates. Source: CV (November 2026).

export const experience = [
  {
    role: 'Statistician & Researcher (Data Management & Analysis)',
    org: 'Makerere University Centre for Climate Change Research and Innovation (MUCCRI)',
    place: 'Kampala',
    period: 'May 2025 – present',
    points: [
      'Leads statistical analysis for climate, health, migration and nature-based-solutions studies in R, Stata and Python, from the analysis plan through to tables, figures and interpretation.',
      'Kampala–Kasese floods and health study: cleaned and harmonised the household dataset and modelled flood exposure and severity against health outcomes using Firth logistic, multivariate probit and modified Poisson regression.',
      'Kafu catchment nature-based solutions survey (Hoima and Buhweju): analysed community participation in, and financing of, nature-based solutions with modified Poisson regression and robust standard errors, and prepared objective-based results; contributed to a Kafu–Rwizi comparative analysis, collaborates on manuscripts from the study and supports students carrying out research with its data.',
      'Designs, deploys and administers KoboToolbox/ODK questionnaires with skip logic, constraints and real-time validation; manages the project Kobo account and pretests tools with field teams.',
      'Runs same-day quality checks on incoming submissions, resolves discrepancies with enumerators, and keeps documented, version-controlled cleaning scripts with a full audit trail.',
      'Applies regression, propensity score matching and difference-in-differences; prepares cleaned datasets, do-files, analysis briefs, technical reports, manuscripts and grant proposal sections.',
    ],
  },
  {
    role: 'Statistician & Researcher; Trainer, UAL Training Programme',
    org: 'Urban Action Lab (UAL), Makerere University',
    place: 'Kampala',
    period: 'May 2025 – present',
    points: [
      'Coordinates and supervises field data capture across Kampala, Wakiso and Kasese, tracking submissions against field schedules and escalating bottlenecks.',
      'Urban Futures programme in four Kampala informal settlements (Makerere Kivulu, Acholi Quarters, Bwaise and Kikubamutwe): analysed key informant interview and focus group transcripts and about 700 photovoice entries in NVivo, building codebooks and evidence matrices.',
      'Contributes to statistical reports, manuscripts, photo stories and other knowledge products on flooding, waste, heat, housing and health in informal settlements.',
      'Facilitates community co-design and systems-mapping workshops — including the Acholi Quarters workshop on waste, drainage and power, and later workshops on a composite Kampala systems map and impact pathways — and writes the workshop reports.',
      'Designs mixed-methods studies combining household surveys with photovoice, asset mapping, key informant interviews and focus group discussions.',
      'Trains students, researchers and field staff in R, Stata, SPSS, electronic data collection tool design and qualitative analysis.',
    ],
  },
  {
    role: 'Research Officer (virtual)',
    org: 'RineCynth Advisory Limited',
    place: 'Kampala',
    period: 'Aug 2026 – present',
    points: [
      'Manages client study data end to end, from instrument development and database set-up to cleaning and quality assurance.',
      'Carries out statistical analysis for client studies and supports the writing of manuscripts and reports.',
    ],
  },
  {
    role: 'Co-Founder & Statistical Consultant',
    org: 'ASCA Consult',
    place: 'Kampala',
    period: 'Jan 2026 – present',
    points: [
      'Co-founded the consultancy and provides study design, sample size and power calculations, and statistical analysis to academic and development clients.',
      'Supports Master’s and PhD students and research teams: reviewing research tools, analysis plans and results chapters, advising on model choice and interpretation, and helping respond to supervisors’ and examiners’ comments.',
      'Redesigns questionnaires into KoboToolbox XLSForms with skip patterns and data-quality checks, and harmonises datasets from different sources (Excel, SPSS) with data-quality reports.',
      'Lead Trainer, R Programming, in the ASCA 10-day R & Stata training (March–April 2026).',
    ],
  },
  {
    role: 'Lecturer – Statistics',
    org: 'Metropolitan International University',
    place: 'Kampala',
    period: 'Mar 2026 – present',
    points: [
      'Teaches Bachelor of Statistics and Bachelor of Commerce (actuarial science) students in Statistical Programming (R, Stata, SPSS, C++), Language Programming, Statistical Modelling, Stochastic Modelling, Intermediate Statistical Methods, Biostatistics and Epidemiology, Professional Ethics of Statisticians, and Actuarial Mathematics.',
      'Develops teaching and assessment materials — lecture slides, assignments, tests and final examinations — covering topics from probability, estimation and the central limit theorem to measures of disease frequency, annuities and life tables, Stata, GIS, NVivo and data quality management.',
      'Sets and moderates examinations, and is writing a textbook for the Intermediate Statistical Methods course.',
      'Supervises interns and mentors students on data management and dissertation analysis.',
    ],
  },
];

export const fieldAssignments = [
  {
    role: 'Statistician and Field Team Lead (Elegu and Kamdini stations)',
    org: 'Improving Freight Flow and Predictability on Uganda’s Northern Corridor',
    period: 'Nov 2026',
    points: [
      'Helped frame the questionnaire so that each question was clear and answerable in the field.',
      'Designed the electronic data collection tool in KoboToolbox.',
      'Ran data quality assessment checks and harmonised the datasets after receiving clarifications from the field.',
      'Led the data collection team at the Elegu and Kamdini stations.',
      'Conducted driver interviews, key informant interviews and focus group discussions.',
    ],
  },
  {
    role: 'Field Consultant – Quantitative & Qualitative Data Collection',
    org: 'UNCDF Climate Risk & Vulnerability Assessment, Karamoja (Moroto, Kotido, Nakapiripirit); MUCCRI with Oiko',
    period: 'Aug 2026',
    points: [
      'Lived in the study districts for the 24-day data collection period.',
      'Administered household interviews in KoboCollect and collected data for the community perception study.',
      'Supported key informant interviews and focus group discussions.',
      'Led community entry and informed consent procedures.',
      'Ran daily completeness and consistency checks on submissions.',
    ],
  },
  {
    role: 'XLSForm Developer & Data Collector',
    org: 'Victoria Basin Facility Household Survey, Cattle Corridor',
    period: 'Oct 2026',
    points: [
      'Converted the paper household survey tool into a KoboToolbox XLSForm with relevance conditions, constraints and validation rules.',
      'Deployed the form on tablets and quality-checked incoming submissions.',
      'Collected household data in the cattle corridor and prepared reference materials for enumerators.',
    ],
  },
  {
    role: 'Household listing, sampling and interviews',
    org: 'Kisoro heat-wave study; GKMA flooding study; Climate, Health & Neighbourhood Wellbeing (Kampala, Kasese)',
    period: 'Aug 2025 – Jun 2026',
    points: [
      'Listed village households and selected respondents according to each study protocol.',
      'Conducted household interviews and checked data quality in the field.',
      'Built and maintained the household database for the Kampala–Kasese study, including cleaning and harmonising village, religion and household variables.',
      'Modelled climate–health associations in R and Stata and prepared cleaned datasets, do-files and analysis briefs.',
    ],
  },
];

export const education = [
  {
    award: 'Master of Biostatistics',
    org: 'Makerere University School of Public Health',
    period: '2024 – 2026',
    note: 'Dissertation: effect of educational attainment on modern contraceptive use — a multilevel analysis of the Uganda Demographic and Health Survey 2022 (R; propensity score matching, multiple correspondence analysis, multilevel models).',
  },
  {
    award: 'Bachelor of Science in Statistics',
    org: 'Kyambogo University',
    period: '2016 – 2019',
    note: 'Degree conferred 23 September 2021.',
  },
  {
    award: 'Uganda Advanced Certificate of Education (UACE)',
    org: 'Kyambogo College School',
    period: '2015',
  },
  {
    award: 'Uganda Certificate of Education (UCE)',
    org: 'Mbarara High School',
    period: '2013',
  },
];

export const certificates = [
  {
    title: 'Good Clinical Practice',
    issuer: 'NIDA Clinical Trials Network',
    date: 'November 2025 (valid to November 2028)',
  },
  {
    title: 'Graduate Training in Research — epidemiology, Stata, MAXQDA and manuscript writing',
    issuer: 'RineCynth Advisory Limited',
    date: 'July – August 2026',
  },
  {
    title: 'Certificate of Appreciation — Lead Trainer, R Programming',
    issuer: 'ASCA Consult',
    date: 'March – April 2026',
  },
  {
    title: 'Conference participation certificate',
    issuer: 'International Biometric Society',
    date: '',
  },
];

export const milestones = [
  { year: '2026', text: 'Graduated with a Master of Biostatistics from Makerere University School of Public Health.' },
  { year: '2026', text: 'Eleven research outputs published, including two as first author and one as corresponding author.' },
  { year: '2026', text: 'Lead Trainer, R Programming — ASCA 10-day R & Stata training.' },
  { year: '2026', text: 'Appointed statistics lecturer at Metropolitan International University.' },
  { year: '2026', text: 'Co-founded ASCA Consult.' },
  { year: '2025', text: 'Joined MUCCRI and the Urban Action Lab, Makerere University, as Statistician & Researcher.' },
  { year: '2025', text: 'Certified in Good Clinical Practice (NIDA Clinical Trials Network).' },
  { year: '2024', text: 'Began the Master of Biostatistics at Makerere University School of Public Health.' },
];
