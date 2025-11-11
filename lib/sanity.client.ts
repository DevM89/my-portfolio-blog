// lib/sanity.client.ts
import { createClient } from "next-sanity";
// Final Public Read Configuration (Must work for Public Datasets)
const PROJECT_ID = "5svy1qix7";
const DATASET = "production";   
export const client = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: "2024-06-07",
  useCdn: true, 
  // Ensure NO 'token' property is present here
});