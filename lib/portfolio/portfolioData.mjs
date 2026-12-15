import { Project } from './Project.mjs'
import { ProjectCatalog } from './ProjectCatalog.mjs'
import { SectionManager } from './SectionManager.mjs'

export const PORTFOLIO_SECTIONS = [
  { key: 'about', step: '02 · ABOUT', title: 'Who I Am', order: 1 },
  { key: 'projects', step: '03 · PROJECTS', title: "What I've Built", order: 2 },
  { key: 'skills', step: '04 · SKILLS', title: 'Technical Skills', order: 3 },
  {
    key: 'activities',
    step: '05 · ACTIVITIES',
    title: 'Beyond Coding & Leadership',
    order: 4
  },
  { key: 'journey', step: '06 · JOURNEY', title: 'My Growth', order: 5 },
  { key: 'contact', step: '07 · CONTACT', title: "Let's Connect", order: 6 }
]

export const PROFILE_META = {
  bannerTitle: 'Language × AI × Software Engineering',
  bannerSubtitle: 'Exploring the intersection of human language and technology.',
  nameKo: '김예원',
  nameEn: 'Yewon Kim',
  affiliation:
    '한국외국어대학교 ELLT(English Linguistics & Language Technology)학과 · 컴퓨터공학부 이중전공',
  teachingTrack: '교직이수 (중등영어교사 2급 과정)',
  profileImage: '/me.jpg?v=2',
  profileImageAlt: '김예원 프로필 사진',
  intro:
    '안녕하세요. 한국외국어대학교 ELLT학과에 재학 중인 김예원입니다. 언어와 기술이 만나는 지점에 관심을 가지고 자연어처리(NLP), 음성 인공지능, 웹 개발 및 컴퓨터 시스템 분야를 탐구하고 있습니다. 새로운 기술을 배우는 데 그치지 않고 직접 문제를 정의하고 해결 방법을 구현하는 경험을 쌓아가고 있습니다.',
  githubUrl: 'https://github.com/kimyewon25',
  emailHref: 'mailto:kyw6711@hufs.ac.kr',
  aboutParagraphs: [
    '저의 관심은 언어에서 시작되었습니다. 영어학과 언어기술(ELLT)을 공부하며 인간의 언어를 컴퓨터가 어떻게 이해하고 처리할 수 있는지에 매력을 느꼈고, 이를 계기로 인공지능과 컴퓨터공학 분야까지 학습 영역을 확장했습니다.',
    '비원어민 발음 자동 평가 모델 개발, 데이터·감성 분석 웹 애플리케이션 구현, 운영체제 커널 분석 등 서로 다른 층위의 프로젝트를 경험하며 소프트웨어가 동작하는 원리를 이해하고 실제 결과물로 구현하는 과정의 중요성을 배웠습니다. 현재는 NLP·음성 AI를 비롯해 백엔드 및 소프트웨어 엔지니어링 역량을 꾸준히 발전시키고 있습니다.'
  ],
  educationTitle:
    'Hankuk University of Foreign Studies (HUFS) — ELLT & Computer Science and Engineering',
  footerTitle: 'Kim Yewon | HUFS ELLT & CSE',
  footerSubtitle: 'Language × AI × Software Engineering'
}

export const HERO_PILLARS = [
  {
    id: 'language',
    iconKey: 'language',
    title: 'Language',
    subtitle: 'ELLT · Linguistics · Localization'
  },
  {
    id: 'ai-data',
    iconKey: 'sparkles',
    title: 'AI & Data',
    subtitle: 'NLP · Speech AI · Machine Learning'
  },
  {
    id: 'engineering',
    iconKey: 'code',
    title: 'Engineering',
    subtitle: 'Web · Backend · Systems'
  }
]

export const ABOUT_INTERESTS = [
  {
    title: 'Artificial Intelligence',
    description:
      'Natural Language Processing, Speech Recognition, Machine Learning'
  },
  {
    title: 'Software Development',
    description: 'Web Development, Backend Development, API Integration'
  },
  {
    title: 'Computer Science',
    description:
      'Object-Oriented Programming, Operating Systems, Database Systems, Computer Networks'
  },
  {
    title: 'Language Technology',
    description: 'English Linguistics, Pronunciation Assessment, Localization'
  }
]

export const COURSEWORK = [
  'English Linguistics & Language Technology',
  'Web Programming',
  'Object-Oriented Programming',
  'Operating Systems',
  'Database Systems',
  'Computer Networks'
]

export const SKILLS = [
  {
    id: 'skill-python',
    title: 'Python',
    group: 'languages',
    icons: [{ src: '/icons/python.svg', alt: 'Python' }]
  },
  {
    id: 'skill-java',
    title: 'Java',
    group: 'languages',
    icons: [{ src: '/icons/java.svg', alt: 'Java' }]
  },
  {
    id: 'skill-web-core',
    title: 'HTML, CSS, JS',
    group: 'languages',
    icons: [
      { src: '/icons/html5.svg', alt: 'HTML5' },
      { src: '/icons/css3.svg', alt: 'CSS3' },
      { src: '/icons/javascript.svg', alt: 'JS' }
    ]
  },
  {
    id: 'skill-c',
    title: 'C',
    group: 'languages',
    icons: [{ src: '/icons/c.svg', alt: 'C' }]
  },
  {
    id: 'skill-php',
    title: 'PHP',
    group: 'languages',
    icons: [{ src: '/icons/php.svg', alt: 'PHP' }]
  },
  {
    id: 'skill-sql',
    title: 'SQL',
    group: 'languages',
    icons: [{ src: '/icons/sql.svg', alt: 'SQL' }]
  },
  {
    id: 'skill-fastapi',
    title: 'FastAPI',
    group: 'frameworks',
    icons: [{ src: '/icons/fastapi.svg', alt: 'FastAPI' }]
  },
  {
    id: 'skill-nextjs',
    title: 'Next.js',
    group: 'frameworks',
    icons: [{ src: '/icons/nextjs.svg', alt: 'Next.js' }]
  },
  {
    id: 'skill-git',
    title: 'Git & GitHub',
    group: 'frameworks',
    icons: [{ src: '/icons/git.svg', alt: 'Git & GitHub' }]
  },
  {
    id: 'skill-docker',
    title: 'Docker',
    group: 'frameworks',
    icons: [{ src: '/icons/docker.svg', alt: 'Docker' }]
  },
  {
    id: 'skill-postgresql',
    title: 'PostgreSQL',
    group: 'frameworks',
    icons: [{ src: '/icons/sql.svg', alt: 'PostgreSQL' }]
  },
  {
    id: 'skill-ubuntu',
    title: 'Linux / Ubuntu',
    group: 'frameworks',
    icons: [{ src: '/icons/ubuntu.svg', alt: 'Linux / Ubuntu' }]
  },
  {
    id: 'skill-qemu',
    title: 'QEMU',
    group: 'frameworks',
    icons: []
  },
  {
    id: 'skill-wav2vec2',
    title: 'Wav2Vec2',
    group: 'ai',
    icons: []
  },
  {
    id: 'skill-transformer',
    title: 'Transformer',
    group: 'ai',
    icons: []
  },
  {
    id: 'skill-gemini-api',
    title: 'Gemini API',
    group: 'ai',
    icons: []
  },
  {
    id: 'skill-speech-processing',
    title: 'Speech Data Processing',
    group: 'ai',
    icons: []
  },
  {
    id: 'skill-sentiment-analysis',
    title: 'Sentiment Analysis',
    group: 'ai',
    icons: []
  },
  {
    id: 'cert-sqld',
    title: 'SQLD',
    group: 'certifications',
    badge: 'Database',
    badgeColorScheme: 'teal',
    detail: 'SQL 개발자 국가공인 자격',
    icons: []
  },
  {
    id: 'cert-network',
    title: '네트워크관리사 2급',
    group: 'certifications',
    badge: 'Network',
    badgeColorScheme: 'teal',
    detail: '국가공인 자격증',
    icons: []
  },
  {
    id: 'cert-toeic',
    title: 'TOEIC 945',
    group: 'certifications',
    badge: 'English',
    badgeColorScheme: 'purple',
    detail: '공인어학성적',
    icons: []
  }
]

export const ACTIVITIES = [
  {
    id: 'activity-ellt-pr',
    title: 'HUFS ELLT 학생회 — 홍보국장 (Head of Public Relations Bureau)',
    roleBadge: '2년차 활동 · 현 홍보국장',
    badgeColorScheme: 'teal',
    highlights: [
      '학생회 홍보국 부서 운영 총괄, 국원 모집 및 면접 질문 기획',
      '학과 행사·학생회 활동 홍보, 카드뉴스 및 온라인 홍보 콘텐츠 기획·제작',
      '사물함 대여, 시험 간식 행사 등 학과 공지 제작 및 홍보 일정 관리'
    ],
    narrative: null
  },
  {
    id: 'activity-apples',
    title: 'APPLES — 언어학/언어공학 학회 운영진 (Executive Member)',
    roleBadge: '2025',
    badgeColorScheme: 'purple',
    highlights: [
      '학회 운영진 활동 및 영어대학 축제 학회 부스 기획·운영',
      '영어 발음 평가 자동화 모델(LOPE) 프로젝트 수행 및 HUFS Lingua Texpo 대상 수상',
      '음성 데이터 분석, AI 모델 연구 및 팀 프로젝트 협업 경험'
    ],
    narrative: null
  },
  {
    id: 'activity-beyond-tech',
    title: 'Beyond Technology & Linguistic Interests',
    roleBadge: null,
    badgeColorScheme: 'teal',
    highlights: [],
    narrative:
      '기술적 역량뿐 아니라 다양한 사람들과 협업하며 아이디어를 실제 결과물로 발전시키는 과정을 중요하게 생각합니다. 영어 문장·표현의 자연스러움과 콘텐츠 현지화(Localization, AAA 게임 영어 현지화 에디터 지원 준비 등), 스페인어 학습에도 꾸준한 관심을 가지고 있으며, 언어와 인공지능·소프트웨어 기술을 연결해 실질적인 문제를 해결하는 개발자로 성장하고자 합니다.'
  }
]

export const JOURNEY_STEPS = [
  {
    id: 'journey-step-01',
    stepLabel: 'Step 01',
    heading: 'Language & Linguistics',
    description:
      '한국외국어대학교 ELLT학과 진학 및 교직이수(중등영어 2급), 언어 구조와 표현에 대한 탐구 시작'
  },
  {
    id: 'journey-step-02',
    stepLabel: 'Step 02',
    heading: 'Bridging Language & AI',
    description:
      '언어공학 학회 APPLES 운영진 활동 및 음성 AI 기반 발음 자동 평가 모델(LOPE) 연구로 대상 수상'
  },
  {
    id: 'journey-step-03',
    stepLabel: 'Step 03',
    heading: 'Full-Stack & Leadership',
    description:
      '컴퓨터공학부 이중전공, AI 웹 서비스(Moana) 풀스택 구현·배포 및 ELLT 학생회 홍보국장 역임'
  },
  {
    id: 'journey-step-04',
    stepLabel: 'Step 04',
    heading: 'CS Core & Systems',
    description:
      '운영체제 커널(Pintos), 데이터베이스(SQLD), 네트워크(네트워크관리사 2급) 등 컴퓨터과학 기반 기술 심화 탐구 중'
  }
]

export const CONTACTS = [
  {
    id: 'contact-github',
    handle: '@kimyewon25',
    href: 'https://github.com/kimyewon25',
    iconKey: 'github',
    external: true
  },
  {
    id: 'contact-email',
    handle: 'kyw6711@hufs.ac.kr',
    href: 'mailto:kyw6711@hufs.ac.kr',
    iconKey: 'email',
    external: false
  },
  {
    id: 'contact-instagram',
    handle: '@ye.onia',
    href: 'https://www.instagram.com/ye.onia',
    iconKey: 'instagram',
    external: true
  }
]

export function createDefaultProjectCatalog() {
  return new ProjectCatalog([
    new Project({
      id: 'lope',
      title: 'LOPE — Automated Pronunciation Assessment',
      subtitle: '비원어민 영어 학습자를 위한 발음 자동 평가 모델 개발',
      summary:
        '비원어민 영어 학습자를 위한 Wav2Vec2·Transformer 기반 발음 자동 평가 모델 (HUFS Lingua Texpo 대상)',
      category: 'Speech AI & NLP',
      categoryBadge: '01 · 대상 (Grand Prize)',
      statusBadge: 'Speech AI & NLP',
      statusColorScheme: 'purple',
      recognition: 'HUFS Lingua Texpo · Innovation Track (APPLES)',
      highlights: [
        'L2-ARCTIC 음성 데이터셋 활용 (24명 화자, 약 27.1시간, 26,867개 발화 데이터 분석)',
        'Wav2Vec2 및 Transformer 기반 음성인식·발음 평가 모델 구성',
        'PER(Phoneme Error Rate), Levenshtein Distance, CTC를 활용한 정량 평가 및 오류 분석',
        '학회 APPLES 프로젝트로 수행하여 대회 대상 수상'
      ],
      links: [],
      tags: ['Python', 'Wav2Vec2', 'Transformer', 'CTC', 'PER', 'L2-ARCTIC'],
      awarded: true,
      order: 0
    }),
    new Project({
      id: 'moana',
      title: 'Moana — YouTube Comment Sentiment Analysis',
      subtitle: 'YouTube 댓글 수집 및 AI 기반 감성 분석·시각화 웹 애플리케이션',
      summary:
        'YouTube API·FastAPI·Next.js·Gemini API 기반 댓글 수집 및 AI 감성 분석·시각화 풀스택 웹 애플리케이션',
      category: 'Full-Stack Web App',
      categoryBadge: '02 · Full-Stack Web App',
      statusBadge: 'Deployed',
      statusColorScheme: 'green',
      recognition: null,
      highlights: [
        'YouTube API 기반 댓글 데이터 수집 및 FastAPI 백엔드 서버 구축',
        'Next.js 프론트엔드 구현 및 Gemini API를 활용한 긍정·부정 댓글 분류, 감성 점수 산출',
        '감성 분포 결과 시각화 및 주요 키워드 기반 워드클라우드 구현'
      ],
      links: [
        {
          label: 'Live Demo',
          href: 'https://youtube-pan-web-gray.vercel.app',
          variant: 'solid',
          external: true
        },
        {
          label: 'Backend API',
          href: 'https://youtube-pan-api.onrender.com',
          variant: 'outline',
          external: true
        }
      ],
      tags: ['Python', 'FastAPI', 'Next.js', 'YouTube API', 'Gemini API'],
      awarded: false,
      order: 1
    }),
    new Project({
      id: 'pintos',
      title: 'Pintos — Operating System Implementation',
      subtitle: '운영체제 내부 구조 및 커널 스레드 스케줄링·동기화 탐구',
      summary:
        'Docker·Ubuntu·QEMU 환경에서 C 기반 커널 스레드 스케줄링(Alarm Clock, MLFQS) 및 동기화 탐구',
      category: 'Systems Programming',
      categoryBadge: '03 · Systems Programming',
      statusBadge: 'OS Kernel',
      statusColorScheme: 'orange',
      recognition: null,
      highlights: [
        'Docker · Ubuntu(Linux) · QEMU 환경에서 커널 빌드 및 테스트 환경 구축',
        'C 기반 커널 코드 분석·수정 및 Thread Scheduling, Synchronization(Semaphore, Thread State) 원리 탐구',
        'Alarm Clock 및 MLFQS 스케줄링 테스트 수행·결과 검증'
      ],
      links: [],
      tags: ['C', 'Linux', 'Ubuntu', 'Docker', 'QEMU'],
      awarded: false,
      order: 2
    }),
    new Project({
      id: 'mischief',
      title: 'Mischief — Harry Potter Themed Website',
      subtitle: 'Harry Potter 세계관 모티브 웹사이트 기획 및 구현',
      summary:
        "The Marauder's Map 콘셉트를 발전시킨 시맨틱 HTML·CSS·JavaScript 기반 테마 웹사이트 기획 및 구현",
      category: 'Web Programming',
      categoryBadge: '04 · Web Programming',
      statusBadge: 'Frontend Design',
      statusColorScheme: 'yellow',
      recognition: null,
      highlights: [
        "기존 The Marauder's Map 콘셉트를 Mischief 테마로 발전시켜 기획 및 디자인",
        '시맨틱 HTML 구조 설계 및 CSS · JavaScript 기반 레이아웃·디자인 개선',
        '테마 이미지·자체 리소스 구성 및 Git / GitHub을 활용한 소스 코드 관리'
      ],
      links: [],
      tags: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub'],
      awarded: false,
      order: 3
    })
  ])
}

export function createDefaultSectionManager() {
  return new SectionManager(PORTFOLIO_SECTIONS)
}
