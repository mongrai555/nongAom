import { z } from 'zod';

// Zod Schema for Member validation
export const memberSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'คำนำหน้าจำเป็นต้องกรอก'),
  firstName: z.string().min(1, 'ชื่อจำเป็นต้องกรอก'),
  lastName: z.string().min(1, 'นามสกุลจำเป็นต้องกรอก'),
  photo: z.string().optional(),
  workHistory: z.string().min(1, 'ประวัติการทำงานจำเป็นต้องกรอก'),
  achievements: z.string().min(1, 'ผลงานที่ผ่านมาจำเป็นต้องกรอก'),
  ministerPosition: z.string().optional(),
  ministry: z.string().optional(),
  politicalParty: z.string().min(1, 'สังกัดพรรคการเมืองจำเป็นต้องกรอก'),
});

// TypeScript type derived from schema
export type Member = z.infer<typeof memberSchema>;

// Political parties enum
export const politicalParties = [
  'เพื่อไทย',
  'พลังประชารัฐ', 
  'ภูมิใจไทย',
  'ประชาธิปัตย์',
  'ก้าวไกล',
  'ชาติไทยพัฒนา',
  'เศรษฐกิจใหม่',
  'พลังไทยรักชาติ',
  'อื่นๆ'
] as const;

export type PoliticalParty = typeof politicalParties[number];

// Title options
export const titleOptions = [
  'นาย',
  'นางสาว', 
  'นาง',
  'ดร.',
  'ศาสตราจารย์',
  'รองศาสตราจารย์',
  'ผู้ช่วยศาสตราจารย์',
  'พันเอก',
  'พันโท',
  'พันตรี',
  'พลตำรวจเอก',
  'พลตำรวจโท',
  'พลตำรวจตรี',
  'หม่อมหลวง',
  'หม่อมราชวงศ์'
] as const;

export type Title = typeof titleOptions[number];