export type CertificateCategory = 'All' | 'AI & ML' | 'Web & Programming' | 'Systems & DB' | 'Security';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issuerShort: string;
  issuerMark: 'aws' | 'microsoft' | 'ibm' | 'cisco' | 'bits' | 'iitb';
  platform?: string;
  issuedDate: string;
  category: Exclude<CertificateCategory, 'All'>;
  duration?: string;
  score?: string;
  verifyUrl?: string;
  verifyId?: string;
  pdfFilename: string;
}

/**
 * Exactly 8 unique verified certificates.
 * Note: The duplicate Linux Training PDF from the user's documents is intentionally included only once.
 */
export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'aws-ml-foundations',
    title: 'AWS Academy Graduate – Machine Learning Foundations – Training Badge',
    issuer: 'AWS Academy',
    issuerShort: 'AWS',
    issuerMark: 'aws',
    issuedDate: 'October 14, 2026',
    category: 'AI & ML',
    duration: '20 hours',
    verifyUrl: 'https://www.credly.com/go/skdygtdW',
    pdfFilename: 'aws-ml-foundations.pdf',
  },
  {
    id: 'microsoft-ai-ml',
    title: 'AI and Machine Learning Algorithms and Techniques',
    issuer: 'Microsoft',
    issuerShort: 'MSFT',
    issuerMark: 'microsoft',
    platform: 'Coursera',
    issuedDate: 'September 8, 2026',
    category: 'AI & ML',
    verifyUrl: 'https://coursera.org/verify/W1UF4QW5TZKL',
    verifyId: 'W1UF4QW5TZKL',
    pdfFilename: 'microsoft-ai-ml-algorithms.pdf',
  },
  {
    id: 'ibm-cv-ip',
    title: 'Introduction to Computer Vision and Image Processing',
    issuer: 'IBM',
    issuerShort: 'IBM',
    issuerMark: 'ibm',
    platform: 'Coursera',
    issuedDate: 'October 28, 2026',
    category: 'AI & ML',
    verifyUrl: 'https://coursera.org/verify/ULRN70Z31NV1',
    verifyId: 'ULRN70Z31NV1',
    pdfFilename: 'ibm-computer-vision.pdf',
  },
  {
    id: 'cisco-network-security',
    title: 'Network Security',
    issuer: 'Cisco Learning and Certifications',
    issuerShort: 'CISCO',
    issuerMark: 'cisco',
    platform: 'Coursera',
    issuedDate: 'November 13, 2026',
    category: 'Security',
    verifyUrl: 'https://coursera.org/verify/N779RSWHWZAV',
    verifyId: 'N779RSWHWZAV',
    pdfFilename: 'cisco-network-security.pdf',
  },
  {
    id: 'bits-web-dev',
    title: 'Programming with CSS, Javascript and HTML',
    issuer: 'Birla Institute of Technology & Science, Pilani',
    issuerShort: 'BITS Pilani',
    issuerMark: 'bits',
    platform: 'Coursera',
    issuedDate: 'November 13, 2026',
    category: 'Web & Programming',
    verifyUrl: 'https://coursera.org/verify/PC1MBYGRLG8M',
    verifyId: 'PC1MBYGRLG8M',
    pdfFilename: 'bits-web-programming.pdf',
  },
  {
    id: 'iitb-linux',
    title: 'Linux Training',
    issuer: 'Spoken Tutorial / EduPyramids / SINE, IIT Bombay',
    issuerShort: 'IIT Bombay',
    issuerMark: 'iitb',
    issuedDate: 'April 8, 2026',
    category: 'Systems & DB',
    score: '90%',
    pdfFilename: 'iitb-linux-training.pdf',
  },
  {
    id: 'iitb-postgresql',
    title: 'RDBMS PostgreSQL Training',
    issuer: 'Spoken Tutorial / EduPyramids / SINE, IIT Bombay',
    issuerShort: 'IIT Bombay',
    issuerMark: 'iitb',
    issuedDate: 'April 7, 2026',
    category: 'Systems & DB',
    score: '90%',
    pdfFilename: 'iitb-postgresql-training.pdf',
  },
  {
    id: 'iitb-cpp',
    title: 'Advanced Cpp Training',
    issuer: 'Spoken Tutorial / EduPyramids / SINE, IIT Bombay',
    issuerShort: 'IIT Bombay',
    issuerMark: 'iitb',
    issuedDate: 'April 24, 2025',
    category: 'Web & Programming',
    score: '40%',
    pdfFilename: 'iitb-advanced-cpp-training.pdf',
  },
];

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'All',
  'AI & ML',
  'Web & Programming',
  'Systems & DB',
  'Security',
];

