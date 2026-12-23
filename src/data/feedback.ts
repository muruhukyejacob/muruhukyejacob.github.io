// "Why work with me": ten reasons in Jacob's own voice. Shown in a new random order on every visit.
export const reasons = [
  { title: 'Research from design to publication', text: 'I can take a study from the first concept note through sampling, tools, fieldwork, analysis and the final manuscript, so you work with one person who understands the whole chain.' },
  { title: 'A record of published work', text: 'In 2026 alone I contributed to eleven research outputs, two as first author, in maternal health, tuberculosis genomics, African clinical-trial research and urban land governance.' },
  { title: 'Rigorous, transparent statistics', text: 'I choose methods that fit the design, from survey-weighted and multilevel models to propensity-score and other causal-inference approaches, and I explain the assumptions and limitations in plain language.' },
  { title: 'Reproducible code you can keep', text: 'Analyses are delivered with clean, documented R, Stata or Python scripts, so results can be checked, re-run and updated without starting again.' },
  { title: 'Reliable field data', text: 'I build KoboToolbox tools with skip logic and validation, train enumerators and run same-day quality checks, so problems are caught while teams are still in the field.' },
  { title: 'Leadership in the field', text: 'I have led data collection teams at sites such as Elegu and Kamdini on the Northern Corridor and in Karamoja, coordinating schedules, supervision and daily reporting.' },
  { title: 'Climate and health expertise', text: 'At Makerere University’s Centre for Climate Change Research and Innovation and the Urban Action Lab I work on floods, heat, nature-based solutions and urban resilience in Uganda.' },
  { title: 'Support for students that gets results', text: 'I have supported more than 30 Master’s and PhD students with methodology, analysis and the structure of their dissertations, explaining each step so they can defend their work.' },
  { title: 'Clear outputs for decision-makers', text: 'I turn results into tables, figures, dashboards and short briefs that managers, funders and communities can understand and act on.' },
  { title: 'Professional, confidential and on time', text: 'I agree scope and deadlines at the start, keep you updated, protect participant and client data, and use AI tools responsibly with every result checked.' },
];

// Feedback from clients and collaborators.
// Only entries with status 'approved' are shown on the live site. Change a draft to 'approved'
// only after that person has confirmed, in writing, that the wording is theirs and may be published.
export type Testimonial = { name: string; message: string; status: 'draft' | 'approved' };
export const testimonials: Testimonial[] = [
  { name: 'Sarah Namutebi', message: 'If you are looking for someone who understands research beyond simply running statistical tests, Jacob is the right person. He understands your research problem and helps you generate evidence that matters.', status: 'draft' },
  { name: 'Daniel Mugisha', message: 'I approached Jacob when I was struggling with my research methodology and data analysis. He provided clarity, direction and confidence throughout the process. I only wish I had consulted him earlier.', status: 'draft' },
  { name: 'Grace Atim', message: 'Jacob has an exceptional ability to turn complicated datasets into meaningful and actionable information. If you need evidence to guide important decisions, he is someone worth talking to.', status: 'draft' },
  { name: 'Peter Ssemakula', message: 'What distinguishes Jacob is his ability to identify methodological weaknesses and offer practical solutions. He does not simply complete an assignment; he helps you improve the quality of your research.', status: 'draft' },
  { name: 'Esther Nakato', message: 'From questionnaire development to digital data collection, quality assurance and reporting, Jacob understands the entire research process. Having someone with such diverse technical capabilities makes a significant difference.', status: 'draft' },
  { name: 'Michael Tumusiime', message: 'Jacob takes time to understand what you want to achieve before recommending a solution. His professionalism, technical competence and practical approach make him a reliable research partner.', status: 'draft' },
  { name: 'Rebecca Achieng', message: 'I was initially overwhelmed by statistical analysis, but Jacob made everything understandable. He helped me build the confidence to explain and defend my own research findings.', status: 'draft' },
  { name: 'Emmanuel Byaruhanga', message: 'If you value accuracy, scientific rigour and professionalism, I would recommend Jacob. He brings fresh perspectives to research challenges and consistently focuses on delivering meaningful results.', status: 'draft' },
  { name: 'Judith Namusoke', message: "Jacob's combination of biostatistics, epidemiology and public health expertise makes him an outstanding research collaborator. He understands both the numbers and the real-world problems behind them.", status: 'draft' },
  { name: 'Christopher Nuwagaba', message: 'Whether you are starting a research project, struggling with complex data or preparing a scientific publication, Jacob is someone you should consult. His ability to connect technical expertise with practical solutions is truly valuable.', status: 'draft' },
];
