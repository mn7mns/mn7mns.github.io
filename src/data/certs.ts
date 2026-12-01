// To add a certificate: add one line. Order = importance (top of list shows first).
// Image/PDF names come from the title: "Ethical Hacker" -> public/certs/ethical-hacker.png + ethical-hacker.pdf
const C = 'https://www.credly.com/users/mannah-mansur/';
const S = (a: string, b: string) => `https://learn.saylor.org/pluginfile.php/1/tool_certificate/issues/${a}/${b}MM.pdf`;
const F = (a: string, b: string, c: string) => `https://www.theforage.com/completion-certificates/${a}/${b}_${a}_6ace8529c58a39eadebbe3d6_${c}_completion_certificate.pdf`;
const FL = (id: string) => `https://www.futurelearn.com/certificates/${id}`;
const HP = (id: string) => `https://www.life-global.org/certificate/${id}`;
const SF = (id: string) => `https://www.skillfront.com/Badges/${id}`;
export const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// [title, issuer, verifyUrl (defaults to your Credly profile)]
const list: [string, string, string?][] = [
  ['Microsoft Certified: Security, Compliance, and Identity Fundamentals', 'Microsoft Learn', 'https://learn.microsoft.com/api/credentials/share/en-us/MannahMansur-0222/76CA4BCA6555E1F2?sharingId=536CF86DB92F6AF'],
  ['ISO/IEC 27001:2022 Information Security Associate', 'SkillFront', SF('43904337784071')],
  ['Ethical Hacker', 'Cisco Networking Academy'],
  ['Network Defense', 'Cisco Networking Academy'],
  ['Cyber Threat Management', 'Cisco Networking Academy'],
  ['Developing Secure Software (LFD121)', 'The Linux Foundation'],
  ['AWS Cloud Practitioner Essentials', 'AWS Training'],
  ['CS401: Operating Systems', 'Saylor University', S('1789160694', '8104878139')],
  ['CS402: Computer Communications & Networks', 'Saylor University', S('1789233437', '5897619128')],
  ['CS301: Computer Architecture', 'Saylor University', S('1789050813', '2808039819')],
  ['CS302: Software Engineering', 'Saylor University', S('1789307248', '5605541498')],
  ['Secure AI/ML-Driven Software Development (LFEL1012)', 'The Linux Foundation'],
  ['Authentication & Authorization for Web/API (LFEL1004)', 'The Linux Foundation'],
  ['Linux Kernel Development Guide (LFD103)', 'The Linux Foundation'],
  ['Cybersecurity & Cloud Fundamentals 1.0', 'Fortinet Training Institute'],
  ['Endpoint Security', 'Cisco Networking Academy'],
  ['Security & Connectivity Support', 'Cisco Networking Academy'],
  ['Linux Essentials', 'Cisco Networking Academy'],
  ['Security for Software Development Managers (LFD125)', 'The Linux Foundation'],
  ['Operating Systems Support', 'Cisco Networking Academy'],
  ['Hardware and Upgrade Support', 'Cisco Networking Academy'],
  ['Amazon QuickSight for IT Professionals', 'AWS Training'],
  ['End User Computing on AWS', 'AWS Training'],
  ['Introduction to Linux (LFS101)', 'The Linux Foundation'],
  ['PRDV430: AI for Business Applications', 'Saylor University', S('1789491753', '5571071306')],
  ['Elements of AI', 'University of Helsinki', 'https://certificates.mooc.fi/validate/sh6mpwkcyq'],
  ['Digital Skills: Web Analytics', 'Accenture', FL('qg909j9')],
  ['Digital Skills: Digital Marketing', 'Accenture', FL('r6k1h88')],
  ['Digital Skills: User Experience (UX)', 'Accenture', FL('7bslfny')],
  ['Digital Skills: Mobile Technology', 'Accenture', FL('e89dwqo')],
  ['Digital Skills: Artificial Intelligence', 'Accenture', FL('n9h6xxl')],
  ['Digital Skills: Social Media', 'Accenture', FL('dv2xpsn')],
  ['Foundations of Business & Entrepreneurship', 'SkillFront', SF('37239910747578')],
  ['Data Science & Analytics', 'HP', HP('5bd9cf37-cc69-4d2f-8ef2-ecfd586023b0')],
  ['AI for Business Professionals', 'HP', HP('b505f1c5-7ba2-4b7b-bce0-cc72d3f70339')],
  ['Critical Thinking in the AI Era', 'HP', HP('e2d029ba-d2d0-4cf5-8bb8-80a60a52b1e5')],
  ['Agile Project Management', 'HP', HP('db6fb0bc-b84a-419a-b0ff-74a1292d03b8')],
  ['IT for Business Success', 'HP', HP('78f6216a-c41e-4e46-98fc-12ee0432edca')],
  ['Cash Flow', 'HP', HP('cd4bc0f7-e62b-4437-b445-88fad5ab1e07')],
  ['Social Media Marketing', 'HP', HP('09a8ffa3-8817-4e2f-87b2-7213619c5a79')],
  ['Cyber Security Consulting Simulation', 'PwC (Forage)', F('CA4pBqsy4b4PdyaBP', '4KqDALSkyRNPXjQGa', '1795036795454')],
  ['Cyber Security Operations Job Simulation', 'Datacom (Forage)', F('gCW7Xki5Y3vNpBmnn', 'yTszJTvkHFBH6zAn3', '1795894869679')],
  ['Cybersecurity Job Simulation', 'Mastercard (Forage)', F('mfxGwGDp6WkQmtmTf', 'vcKAB5yYAgvemepGQ', '1795893151862')],
  ['Cyber Job Simulation', 'Deloitte (Forage)', F('9PBTqmSxAf6zZTseP', 'E9pA6qsdbeyEkp3ti', '1794951877859')],
  ['Technology Job Simulation', 'Deloitte (Forage)', F('9PBTqmSxAf6zZTseP', 'udmxiyHeqYQLkTPvf', '1795896580731')],
  ['IT Architecture Job Simulation', 'BCG Platinion (Forage)', F('SKZxezskWgmFjRvj9', 'q9ZbcqEDGshc76fjh', '1795899518211')],
];
export const certs = list.map(([title, issuer, url = C]) => ({ title, issuer, url, slug: slug(title) }));

// In progress: yellow line + "in progress" image. When one is finished, move it into the list above.
export const wip: [string, string][] = [
  ['Certified Ethical Hacker (CEH)', 'EC-Council'], ['Cisco Certified Network Associate (CCNA)', 'Cisco'],
  ['Certified in Cybersecurity (CC)', 'ISC2'], ['CompTIA A+', 'CompTIA'],
  ['CompTIA Security+', 'CompTIA'], ['CompTIA Network+', 'CompTIA'],
];
