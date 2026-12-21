import type { LanguageOption, SampleMessage } from '../types.ts';

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', available: true },
  { code: 'fr', label: 'French (Coming soon)', available: false },
  { code: 'pt', label: 'Portuguese (Coming soon)', available: false },
  { code: 'ar', label: 'Arabic (Coming soon)', available: false },
];

export const SAMPLE_MESSAGES: SampleMessage[] = [
  {
    id: 'prize-scam',
    title: 'Fake Prize Link',
    group: 'Spam & Phishing',
    text: 'Congratulations! You have won $10,000. Click this link immediately to claim your prize.',
    hint: 'Unexpected reward with urgent claim link',
  },
  {
    id: 'bank-suspension',
    title: 'Bank Suspension Phishing',
    group: 'Spam & Phishing',
    text: 'Your bank account has been suspended. Verify your account details immediately using the link below.',
    hint: 'Urgent account lock alert requesting verification',
  },
  {
    id: 'uni-meeting',
    title: 'University Meeting',
    group: 'Legitimate',
    text: 'Hello, are we still meeting at the university tomorrow?',
    hint: 'Ordinary personal message with no risk cues',
  },
  {
    id: 'momo-credit',
    title: 'Mobile Money Credit Notice',
    group: 'Legitimate',
    text: 'Your mobile money account has been credited. Thank you for using our service.',
    hint: 'Tests context awareness on financial wording',
  },
  {
    id: 'momo-reversal',
    title: 'Fake Mobile Money Reversal',
    group: 'Regional Scams',
    text: 'Dear customer, GMD 4,500 was wrongly sent to your QMoney wallet. Please send it back to 5019283 right now and confirm your 4-digit PIN so our agent can close the reversal.',
    hint: 'Requests funds return and wallet PIN',
  },
  {
    id: 'whatsapp-impersonation',
    title: 'WhatsApp New Number Scam',
    group: 'Regional Scams',
    text: 'Hi Mum, my old phone fell in water so I am using this new WhatsApp number. I have an urgent payment due at school today, please send me money via mobile transfer and I will call later.',
    hint: 'Classic family impersonation & urgency',
  },
  {
    id: 'scholarship-scam',
    title: 'Scholarship Fee Scam',
    group: 'Regional Scams',
    text: 'Congratulations! You have been selected for a full International Scholarship in Europe. Reply with your passport photo and pay a $75 processing fee before Friday to guarantee your seat.',
    hint: 'Unsolicited award asking for upfront fee & ID',
  },
];
