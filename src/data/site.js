export const SITE = {
  url: 'https://amitjoy.vercel.app',
  name: 'Amit Paul Joy',
  givenName: 'Amit',
  additionalName: 'Paul',
  familyName: 'Joy',
  shortName: 'Amit Joy',
  alternateNames: ['Amit Joy'],
  role: 'Information Systems Security Professional',
  location: 'Bangladesh',
  languages: ['en', 'bn'],
  email: 'iamamitjoy@gmail.com',
  twitter: '@IamAmitJoy',
  themeColor: '#0b0a14',
  verification: {
    bing: 'EAAC085EFF47FA940D9924DC7C5B1AFC',
    yandex: '19d799d4770ee744',
    pinterest: 'f1d091cf3be5a527a0922bc9d7e44bab',
  },
  summary:
    'Information Systems Security Professional and Web/SEO Specialist from Bangladesh with an M.Sc. in Information Systems Security from BUP.',
  about:
    'Based in Bangladesh, I research how to protect information hidden in audio. I hold an M.Sc. from Bangladesh University of Professionals and spent over seven years building websites and improving search visibility at Ddesk IT Limited.',
  aboutLong:
    "Hi, I'm Amit Paul Joy, an information systems security professional based in Bangladesh. My journey started with a B.Sc. in Electronics and Communication Engineering from ISTT in 2020, and I went on to complete my M.Sc. in Information Systems Security at Bangladesh University of Professionals (BUP) in 2025. Alongside my studies, I spent more than seven years at Ddesk IT Limited, from August 2018 to April 2026, as Senior Executive – Web Development & SEO, building websites and helping them get found on search engines.",
  aboutSkills:
    "I build with HTML, CSS, JavaScript and WordPress, write code in Python and C++, and I'm especially interested in cryptography, steganography and cybersecurity. You can see my full list of {skills}. When I'm not working, you'll find me travelling around Bangladesh, playing video games, or enjoying a game of cricket or chess. Read more about my {hobbies}.",
}

export const MAILTO = `mailto:${SITE.email}`
export const twoDigits = (n) => String(n).padStart(2, '0')

const PAGE_LIST = [
  {
    id: 'home',
    label: 'Home',
    heading: SITE.name,
    title: 'Amit Paul Joy - Information Systems Security & Web SEO',
    description:
      'Portfolio of Amit Paul Joy, Information Systems Security Professional in Bangladesh with an M.Sc. from BUP and expertise in cybersecurity, web dev & SEO.',
  },
  {
    id: 'about',
    label: 'About',
    eyebrow: 'Introduction',
    heading: 'About Me',
    title: 'About Amit Paul Joy - Information Systems Security',
    description:
      'Learn about Amit Paul Joy, an information systems security professional from Bangladesh with a background in security and electronics engineering.',
  },
  {
    id: 'education',
    label: 'Education',
    eyebrow: 'My journey',
    heading: 'Education',
    intro:
      'Academic background in Information Systems Security and Electronics & Communication Engineering.',
    title: 'Education - M.Sc. Information Systems Security | Amit Paul Joy',
    description:
      'Education of Amit Paul Joy: M.Sc. in Information Systems Security from BUP, B.Sc. in Electronics and Communication Engineering from ISTT, HSC and SSC.',
  },
  {
    id: 'experience',
    label: 'Work',
    eyebrow: 'Professional experience',
    heading: 'Work Experience',
    intro:
      'Over seven years of professional experience in responsive web development and search engine optimization (SEO).',
    title: 'Work Experience - Web Development & SEO | Amit Paul Joy',
    description:
      'Work experience of Amit Paul Joy: Senior Executive – Web Development & SEO at Ddesk IT Limited from August 2018 to April 2026 (over 7 years).',
  },
  {
    id: 'research',
    label: 'Research',
    eyebrow: 'Academic work',
    heading: 'Research & Projects',
    intro:
      'My postgraduate thesis in information systems security and my undergraduate engineering project.',
    title: 'Research - Audio Steganography & Smart Glove | Amit Paul Joy',
    description:
      'Research by Amit Paul Joy: an M.Sc. thesis on encrypted, adaptive LSB audio steganography and a B.Sc. Arduino smart glove for visually impaired people.',
  },
  {
    id: 'skills',
    label: 'Skills',
    eyebrow: 'What I know',
    heading: 'Skills',
    intro:
      'A combination of web development, information security, productivity, and digital media skills.',
    title: 'Skills - Cybersecurity, Forensics, Web Dev & SEO | Amit Paul Joy',
    description:
      'Explore Amit Paul Joy’s skills in cybersecurity, digital forensics, vulnerability assessment, cryptography, Python, web development, WordPress, and SEO.',
  },
  {
    id: 'hobbies',
    label: 'Hobbies',
    eyebrow: 'Beyond work',
    heading: 'Hobbies',
    intro:
      'Activities I enjoy during my free time, from travelling across Bangladesh and beyond to gaming, cricket, and chess.',
    title: 'Hobbies - Travel, Gaming, Cricket & Chess | Amit Paul Joy',
    description:
      'Hobbies of Amit Paul Joy: travelling across Bangladesh and the Maldives, video games like EA SPORTS FC and League of Legends, cricket, and chess.',
  },
  {
    id: 'contact',
    label: 'Contact',
    eyebrow: 'Get in touch',
    heading: 'Contact Amit Paul Joy',
    intro:
      'Have a project or opportunity? I am always happy to learn, collaborate, and discuss new ideas.',
    title: 'Contact Amit Paul Joy - Security, Web & SEO Projects',
    description:
      'Contact Amit Paul Joy by email or social media about information security, web development and SEO projects, collaboration and professional opportunities.',
  },
  {
    id: '404',
    label: '404',
    title: 'Page Not Found | Amit Paul Joy',
    description: 'The page you are looking for does not exist.',
  },
]

export const PAGES = PAGE_LIST.map((page, index) => {
  const isHome = page.id === 'home'
  return {
    ...page,
    path: isHome ? '/' : `/${page.id}`,
    file: isHome ? 'index' : page.id,
    title: page.title ?? `${page.label} | ${SITE.name}`,
    eyebrow: page.eyebrow && `${twoDigits(index)} / ${page.eyebrow}`,
  }
})

export const PAGE_BY_ID = Object.fromEntries(PAGES.map((page) => [page.id, page]))
export const NAV_ITEMS = PAGES.filter((page) => page.id !== '404')

export const social = [
  { label: 'Facebook', url: 'https://www.facebook.com/IamAmitJoy/' },
  { label: 'X', url: 'https://x.com/IamAmitJoy' },
  { label: 'GitHub', url: 'https://github.com/iamamitjoy' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/iamamitjoy' },
  { label: 'Threads', url: 'https://www.threads.com/@iamamitjoy' },
  { label: 'Instagram', url: 'https://www.instagram.com/iamamitjoy/' },
  { label: 'Reddit', url: 'https://www.reddit.com/user/itsamitjoy/' },
  { label: 'Pinterest', url: 'https://www.pinterest.com/iamamitjoy' },
  { label: 'Snapchat', url: 'https://www.snapchat.com/@iamamitjoy' },
]

export const education = [
  {
    degree: 'M.Sc. in Information Systems Security',
    name: 'Bangladesh University of Professionals - BUP',
    period: '2025',
    details:
      'Postgraduate specialization covering cybersecurity, cryptography, audio steganography, digital forensics, network auditing, and vulnerability assessment, including thesis research on AES-256-CTR adaptive LSB audio steganography.',
    logo: 'bup',
    website: 'https://bup.edu.bd/',
    schemaType: 'CollegeOrUniversity',
  },
  {
    degree: 'B.Sc.(Hons.) in Electronics and Communication Engineering',
    name: 'ISTT - Institute of Science Trade & Technology',
    period: '2020',
    details:
      'Undergraduate honours engineering degree focused on electronics, communication systems, embedded microcontrollers, and C++ programming, culminating in an Arduino and GPS/GSM wearable assistive glove project.',
    logo: 'istt',
    website: 'https://istt.edu.bd/',
    schemaType: 'CollegeOrUniversity',
  },
  {
    degree: 'Higher Secondary Certificate - HSC',
    name: 'Birshreshtha Noor Mohammad Public College',
    period: '2015',
    details: 'Completed Higher Secondary Certificate (HSC) education in Dhaka in 2015.',
    logo: 'bnmpc',
    website: 'https://www.noormohammadcollege.ac.bd/',
    schemaType: 'EducationalOrganization',
  },
  {
    degree: 'Secondary School Certificate - SSC',
    name: 'Ideal School & College',
    period: '2013',
    details: 'Completed Secondary School Certificate (SSC) education in Dhaka in 2013.',
    logo: 'ideal',
    website: 'https://iscm.edu.bd/',
    schemaType: 'EducationalOrganization',
  },
]

export const work = [
  {
    name: 'Ddesk IT Limited',
    role: 'Senior Executive - Web Development & SEO',
    current: false,
    startDate: '2018-08',
    endDate: '2026-04',
    period: 'August 2018 - April 2026',
    details:
      'Led responsive web development and search engine optimization (SEO) initiatives for over seven years, building structured websites and improving organic visibility across Google and major search engines.',
    highlights: [
      'Developed and maintained responsive, accessible websites and custom WordPress CMS solutions using semantic HTML, CSS, and JavaScript.',
      'Planned and executed technical and on-page SEO strategies, including site architecture, metadata optimization, structured data markup, and crawlability improvements.',
      'Audited site health, indexing coverage, and page performance to align web properties with Google Search guidelines and sustainable organic ranking growth.',
    ],
    logo: 'ddesk',
    website: 'https://ddeskitlimited.com/',
  },
]

export const research = [
  {
    id: 'msc-thesis',
    schemaType: 'ScholarlyArticle',
    isoDate: '2026-10',
    type: 'M.Sc. Thesis',
    status: 'Manuscript in preparation',
    date: 'October 2026',
    title:
      'Adaptive Foreground-Background LSB Audio Steganography with AES-256-CTR Encryption and Randomized Embedding',
    degree: 'Masters in Information Systems Security (MISS)',
    institution: 'Bangladesh University of Professionals (BUP)',
    institutionUrl: 'https://bup.edu.bd/',
    supervisor: 'Prof. Dr. Mosabber Uddin Ahmed, University of Dhaka',
    summary:
      'A secure audio steganography framework that hides encrypted messages inside WAV files. It combines AES-256 encryption, signal-dependent embedding that adapts to the loudness of the audio, randomized placement of hidden bits, and a SHA-256 check that detects tampering before extraction.',
    stats: [
      { value: '200', label: 'speech clips evaluated' },
      { value: '2', label: 'public datasets' },
      { value: 'AES-256', label: 'message encryption' },
      { value: 'SHA-256', label: 'tamper detection' },
    ],
    highlights: [
      'Built the full encoder and decoder in Python and compared them with standard LSB methods.',
      'Achieved higher embedding capacity than one-bit LSB while keeping audio distortion low.',
      'Evaluated detectability with machine-learning steganalysis and tested resistance to common audio attacks.',
    ],
    note: 'Full results will be shared after peer-reviewed publication.',
    tags: ['Python', 'AES-256-CTR', 'SHA-256', 'Audio steganography', 'Steganalysis', 'scikit-learn'],
    links: [],
  },
  {
    id: 'smart-glove',
    schemaType: 'CreativeWork',
    isoDate: '2020',
    type: 'B.Sc. Project',
    date: 'Session 2015\u201316',
    title: 'Design & Development of Smart Glove for Visually Impaired People',
    degree: 'B.Sc. in Electronics and Communication Engineering',
    institution: 'Institute of Science, Trade & Technology (ISTT), National University',
    institutionUrl: 'https://istt.edu.bd/',
    supervisor: 'Md. Robiul Islam, Senior Lecturer, ECE, ISTT',
    summary:
      "A wearable assistive glove that warns visually impaired users about nearby obstacles and lets them call for help. An ultrasonic sensor measures distance, and anything closer than 30 cm triggers a buzzer, a vibration motor and an LED. Pressing a button sends an SOS text with a Google Maps link to the user's GPS location and calls a saved contact.",
    stats: [
      { value: '30 cm', label: 'alert distance' },
      { value: '1 press', label: 'SOS with GPS location' },
      { value: 'BDT 3,570', label: 'total parts cost' },
    ],
    highlights: [
      'Built on an Arduino Uno with an HC-SR04 ultrasonic sensor and a SIM808 GPS/GSM shield, programmed in C++ (Arduino).',
      'Calculates distance from the ultrasonic echo time and alerts the user through sound and vibration.',
      'Designed as a low-cost wearable alternative to a white cane or guide dog.',
    ],
    note: 'Prototype limitations: it cannot detect low-level obstacles and is not designed for use in rain.',
    tags: ['Arduino Uno', 'C++', 'HC-SR04', 'SIM808', 'GPS/GSM', 'Embedded systems', 'Assistive technology'],
    links: [],
  },
]

export const skills = [
  {
    category: 'Operating Systems',
    description: 'Everyday and security-focused operating systems I work with.',
    skills: [
      { name: 'Windows', use: 'Desktop OS', image: 'windows.png' },
      { name: 'Kali Linux', use: 'Pentest distro', image: 'kalilinux.svg' },
    ],
  },
  {
    category: 'Security',
    description:
      'Exploring methods for protecting information, systems, and digital communication.',
    skills: [
      { name: 'Cybersecurity', use: 'System defence', image: 'cybersecurity.webp', photo: true },
      { name: 'Cryptography', use: 'Data protection', image: 'cryptography.webp', photo: true },
      { name: 'Steganography', use: 'Hidden data', image: 'steganography.webp', photo: true },
    ],
  },
  {
    category: 'Creative & Productivity',
    description: 'Creating documents, visual assets, and polished video content.',
    skills: [
      { name: 'Microsoft Office', use: 'Documents', image: 'office.png' },
      { name: 'Adobe Photoshop', use: 'Image editing', image: 'photoshop.png' },
      { name: 'Adobe Premiere Pro', use: 'Video editing', image: 'premiere.png' },
    ],
  },
  {
    category: 'Programming & SEO',
    description: 'Writing programs and improving website visibility in search engines.',
    skills: [
      { name: 'Python', use: 'Scripting & automation', image: 'python.svg' },
      { name: 'C++', use: 'Programming', image: 'cplusplus.svg' },
      { name: 'Search Engine Optimization', use: 'Search visibility', image: 'seo.webp' },
    ],
  },
  {
    category: 'Web Development',
    description:
      'Building structured, responsive, and interactive web experiences, with the editors I use every day.',
    skills: [
      { name: 'HTML', use: 'Page structure', image: 'html.svg' },
      { name: 'CSS', use: 'Styling & layout', image: 'css.svg' },
      { name: 'JavaScript', use: 'Interactivity', image: 'javascript.svg' },
      { name: 'WordPress', use: 'CMS', image: 'wordpress.svg' },
      { name: 'Visual Studio Code', use: 'Code editor', image: 'vscode.png' },
      { name: 'Adobe Dreamweaver', use: 'Web design editor', image: 'dreamweaver.webp' },
    ],
  },
  {
    category: 'Security & Digital Forensics',
    description:
      'Evaluating networks and web applications, inspecting traffic, auditing credentials, and acquiring forensic evidence.',
    skills: [
      { name: 'Network Auditing', use: 'Host & service review', icon: 'network' },
      { name: 'Vulnerability Assessment', use: 'Security & risk evaluation', icon: 'vulnerability' },
      { name: 'Web App Security', use: 'Vulnerability & injection testing', icon: 'webapp' },
      { name: 'Traffic Analysis', use: 'Packet inspection', icon: 'traffic' },
      { name: 'Credential Auditing', use: 'Password security review', icon: 'credential' },
      { name: 'Digital Forensics', use: 'Disk imaging & evidence', icon: 'forensics' },
    ],
  },
]

export const hobbies = [
  {
    category: 'Travelling',
    unit: 'place',
    wide: true,
    description:
      'I enjoy exploring new places, from hills and tea gardens to beaches and islands, and experiencing different cultures and landscapes.',
    sections: [
      {
        title: 'Bangladesh',
        code: 'BD',
        flag: 'bangladesh-flag.png',
        unit: 'spot',
        items: [
          { name: 'Chattagram', use: 'Port & Hills' },
          { name: "Cox's Bazar", use: 'Sea Beach' },
          { name: 'Cumilla', use: 'Heritage' },
          { name: 'Mymensingh', use: 'Riverside' },
          { name: 'Sylhet', use: 'Tea & Hills' },
          { name: 'Rangamati', use: 'Kaptai Lake' },
          { name: 'Khagrachhari', use: 'Hill Tracts' },
          { name: 'Bandarban', use: 'Cloud Peaks' },
          { name: 'Jaflong', use: 'Stone River' },
          { name: 'Sreemangal', use: 'Tea Capital' },
        ],
      },
      {
        title: 'Maldives',
        code: 'MV',
        flag: 'maldives-flag.png',
        unit: 'island',
        items: [
          { name: 'Maafushi', use: 'Kaafu Atoll', image: 'maafushi.webp', photo: true },
          { name: 'Guraidhoo', use: 'Kaafu Atoll', image: 'guraidhoo.webp', photo: true },
        ],
      },
    ],
  },
  {
    category: 'Playing Chess',
    unit: 'platform',
    description:
      'I enjoy chess as a mind sport. It builds patience and focus, and trains me to think several moves ahead before making a decision.',
    items: [
      {
        name: 'Chess.com',
        use: 'Online Chess',
        image: 'chesscom.png',
        url: 'https://www.chess.com/member/iamamitjoy',
      },
      {
        name: 'Lichess',
        use: 'Open-Source Chess',
        image: 'lichess.svg',
        url: 'https://lichess.org/@/iamamitjoy',
      },
    ],
  },
  {
    category: 'Playing Sports',
    unit: 'sport',
    description:
      'I enjoy playing outdoor sports as a recreational activity. They keep me active while building teamwork, focus, and quick decision-making.',
    items: [
      { name: 'Cricket', use: 'Team Sport', image: 'cricket.svg' },
      { name: 'Football', use: 'Team Sport', image: 'football.svg' },
    ],
  },
  {
    category: 'Playing Video Games',
    unit: 'game',
    wide: true,
    description: 'I enjoy competitive, sports, strategy, and open-world video games.',
    items: [
      { name: 'EA SPORTS FC 27', use: 'Sports', image: 'fc27.png', photo: true },
      { name: 'EA SPORTS FC Online', use: 'Sports', image: 'fc-online.png', photo: true },
      { name: 'eFootball', use: 'Sports', image: 'efootball.png', photo: true },
      { name: 'League of Legends', use: 'MOBA', image: 'lol.png', photo: true },
      { name: 'Grand Theft Auto V', use: 'Open World', image: 'gtav.png', photo: true },
    ],
  },
]
