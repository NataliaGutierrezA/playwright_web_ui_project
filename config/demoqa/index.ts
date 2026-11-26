import '../env';

export const demoqa = {
  baseUrl: process.env.DEMOQA_URL || 'https://demoqa.com',
} as const;
