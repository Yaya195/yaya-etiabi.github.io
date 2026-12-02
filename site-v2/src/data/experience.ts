// Verified academic and engineering experience, maintained independently of page layouts.
// Do not infer ongoing employment from institutional affiliations or research-in-progress.
export const researchExperience = [
  {
    role: 'Postdoctoral Researcher',
    institution: 'Université du Québec à Montréal (UQAM)',
    department: 'Department of Computer Science',
    location: 'Montréal, Canada',
    period: 'Aug 2025 – Jul 2026',
    highlights: [
      'Developed and evaluated a convolutional and Transformer-based model for multipath parameter estimation from MIMO-OFDM measurements.',
      'Evaluated downstream positioning and radio-only SLAM using estimated multipath parameters, with reference-parameter results for comparison.',
      'Examined the joint design of sensing, communication, computation, and AI under edge-system constraints.',
    ],
  },
  {
    role: 'Ph.D. Researcher',
    institution: 'Mohammed VI Polytechnic University (UM6P)',
    department: 'College of Computing',
    location: 'Benguerir, Morocco',
    period: '2020 – 2025',
    highlights: [
      'Developed indoor-localization methods using wireless and inertial measurements from different environments.',
      'Developed federated meta-learning methods for cross-environment adaptation and federated distillation for communication-efficient localization.',
      'Evaluated localization accuracy, cross-environment transfer, and communication requirements on real-world datasets.',
    ],
  },
  {
    role: 'Visiting Researcher',
    institution: 'ISEP, LISITE Laboratory',
    department: 'Institut Supérieur d’Électronique de Paris',
    location: 'Paris, France',
    period: 'Jan 2023 – Jun 2023',
    highlights: [
      'Conducted federated meta-learning experiments on indoor-localization adaptation to new buildings with limited calibration measurements.',
    ],
  },
] as const;

export const earlierExperience = [
  {
    role: 'Research Intern',
    institution: 'Mohammed VI Polytechnic University (UM6P)',
    details: 'Cooperative IoT localization · Engineering capstone',
    location: 'Benguerir, Morocco',
    period: 'Feb 2020 – Aug 2020',
    summary: 'Developed and evaluated a cooperative-localization method for IoT devices using MATLAB simulations and available measurements.',
  },
  {
    role: 'IoT Engineering Intern',
    institution: 'Vetrasoft Engineering',
    details: '',
    location: 'Casablanca, Morocco',
    period: 'Jul 2019 – Aug 2019',
    summary: 'Designed a machine-to-machine communication circuit for geolocation applications using the Gemalto EHS6 GSM module.',
  },
  {
    role: 'Railway Electronics Intern',
    institution: 'Office National des Chemins de Fer (ONCF)',
    details: '',
    location: 'Casablanca, Morocco',
    period: 'Jun 2018 – Jul 2018',
    summary: 'Assisted with the maintenance and fault diagnosis of electronic train-door control modules.',
  },
] as const;

export const education = [
  {
    degree: 'Ph.D. in Computer Science',
    institution: 'Mohammed VI Polytechnic University (UM6P)',
    location: 'Benguerir, Morocco',
    period: '2020 – 2025',
    detail: 'College of Computing',
  },
  {
    degree: 'Engineering Degree in Electrical Engineering',
    institution: 'Hassan II University, École Nationale Supérieure d’Électricité et de Mécanique (ENSEM)',
    location: 'Casablanca, Morocco',
    period: '2017 – 2020',
    detail: 'Specialization: embedded systems and telecommunications',
  },
  {
    degree: 'Associate Degree in Science and Technology (DEUST)',
    institution: 'Moulay Ismail University',
    location: 'Errachidia, Morocco',
    period: '2015 – 2017',
    detail: 'Faculty of Science and Technology · mathematics, physics, and computer science',
  },
] as const;

export const teachingExperience = [
  {
    activity: 'C programming and algorithmic problem solving',
    institution: 'College of Computing, Mohammed VI Polytechnic University (UM6P)',
    detail: 'Taught programming laboratory sessions covering algorithm design, C implementation, and debugging.',
  },
  {
    activity: 'Introductory machine learning',
    institution: 'International Students Club, UM6P',
    detail: 'Taught machine-learning fundamentals, training, and evaluation through practical exercises.',
  },
  {
    activity: 'Introductory AI training',
    institution: 'Association of Burkinabè Students and Trainees in Morocco',
    detail: 'Delivered online AI training using Python examples and applied exercises.',
  },
] as const;

export const academicContributions = [
  {
    activity: 'Research supervision and mentoring',
    context: 'Master’s research and engineering capstone projects',
    detail: 'Guided problem formulation, implementation, experimental evaluation, and presentation of research results.',
  },
  {
    activity: 'Technical Program Committee Member',
    context: 'IEEE Wireless Communications and Networking Conference (WCNC), 2024',
    detail: 'Evaluated conference submissions and provided feedback on research contributions, methods, and supporting evidence.',
  },
  {
    activity: 'Peer reviewer',
    context: 'IEEE journals and conferences',
    detail: 'Reviewed manuscripts for IEEE Transactions on Wireless Communications, IEEE Internet of Things Journal, IEEE Sensors Journal, IEEE ICC, and IEEE GLOBECOM.',
  },
  {
    activity: 'Graduate application mentoring and program facilitation',
    context: 'Black in AI, Emerging Leaders in AI (ELAI) · 2023–2026',
    detail: 'Facilitated cohort sessions and supported applicants with graduate admission materials and interviews.',
  },
] as const;

export const selectedRecognition = [
  {
    recognition: 'First Prize (team), Quandela Track',
    event: 'Mil’HaQ Fest Quantum Machine Learning Challenge, Mila',
    year: '2025',
  },
  {
    recognition: 'Best Oral Presentation',
    event: 'UM6P Doctoral Day',
    year: '2023',
  },
  {
    recognition: 'Best Poster Presentation',
    event: '7th MOMI Doctoral Seminars, Inria',
    year: '2023',
  },
  {
    recognition: 'Three Minute Thesis (3MT) Finalist',
    event: 'IEEE ICC',
    year: '2023',
  },
] as const;

export const communityRoles = [
  {
    role: 'Co-Founder and Vice President',
    organization: 'International Network of Burkinabè Researchers (INBR)',
    period: '2025',
    detail: 'Supported scientific exchange between researchers in Burkina Faso and abroad.',
  },
  {
    role: 'Co-Founder and Director of Scientific and Thematic Content',
    organization: 'L’AURA',
    period: '2026',
    detail: 'Contributed to scientific programming and knowledge-sharing activities.',
  },
  {
    role: 'Impact & Research Analytics Lead',
    organization: 'Share Funding Opportunities (SFO Network)',
    period: '2024',
    detail: 'Analyzed scholarship opportunities and program outcomes, and developed the network’s website.',
  },
] as const;
