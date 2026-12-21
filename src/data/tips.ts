export interface SecurityTip {
  id: string;
  icon: 'key' | 'link' | 'landmark' | 'gift' | 'file' | 'shield' | 'flag' | 'phone';
  title: string;
  description: string;
}

export const CYBERSECURITY_TIPS: SecurityTip[] = [
  {
    id: 'protect-codes',
    icon: 'key',
    title: 'Never Share Passwords, PINs, or OTPs',
    description:
      'Legitimate banks, mobile money providers, and government agencies will never ask for your PIN, password, or one-time code by SMS or chat.',
  },
  {
    id: 'avoid-links',
    icon: 'link',
    title: 'Avoid Clicking Suspicious Links',
    description:
      'Shortened or misspelled URLs often lead to counterfeit login pages designed to steal your credentials or install harmful software.',
  },
  {
    id: 'verify-bank',
    icon: 'landmark',
    title: 'Verify Messages Claiming to Be Your Bank',
    description:
      'If you receive an urgent account suspension alert, contact your bank directly using its official phone number or visit a branch.',
  },
  {
    id: 'prize-caution',
    icon: 'gift',
    title: 'Question Unexpected Prize Offers',
    description:
      'You cannot win a lottery, giveaway, or scholarship you never applied for. Treat requests for claiming fees as a serious warning sign.',
  },
  {
    id: 'unknown-attachments',
    icon: 'file',
    title: 'Do Not Download Unknown Attachments',
    description:
      'Unexpected invoices, resumes, or APK files sent over email or messaging apps can contain malware or spyware.',
  },
  {
    id: 'enable-2fa',
    icon: 'shield',
    title: 'Enable Two-Factor Authentication',
    description:
      'Adding a second verification step protects your email, banking, and messaging accounts even if your password is exposed.',
  },
  {
    id: 'report-messages',
    icon: 'flag',
    title: 'Report Suspicious Messages',
    description:
      'Block and report scam numbers to your telecom provider, messaging platform, or bank so others are less likely to be targeted.',
  },
  {
    id: 'verify-contacts',
    icon: 'phone',
    title: 'Confirm Sudden Money Requests',
    description:
      'When a friend or relative messages from a new number asking for money, call them on their previous known number before sending funds.',
  },
];
