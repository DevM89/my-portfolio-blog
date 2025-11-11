// lib/sanity.client.ts
import { createClient } from "next-sanity";

// قراءة بيانات المشروع من متغيرات البيئة العامة في Next.js (سواء محليًا أو على Vercel)
const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET;
const API_VERSION = process.env.NEXT_PUBLIC_SANITY_API_VERSION;

// تأكد من وجود هذه المتغيرات قبل الاستخدام
if (!PROJECT_ID || !DATASET || !API_VERSION) {
  throw new Error("Missing Sanity environment variables (NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, NEXT_PUBLIC_SANITY_API_VERSION)");
}

export const client = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: API_VERSION,
  useCdn: true, // مهم: تمكين CDN للقراءة العامة
  // إزالة سطر "token" بالكامل!
});