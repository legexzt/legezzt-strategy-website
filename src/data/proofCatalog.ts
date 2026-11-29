import rawCatalog from './proofCatalogData.json';
import type { Tier, UnitName } from '../types/befa';
import type { SubjectCode } from '../types/app';

export interface ProofPageMatch {
  topic: string;
  unit: UnitName;
  tier: Tier;
  isNew: boolean;
  pct: number | null;
  verdict: string;
  evidence: string;
}

export interface ProofPageMeta {
  topPct: number | null;
  topVerdict: string;
  topTier: Tier | 'NONE';
  matches: ProofPageMatch[];
}

export interface ProofPdfDoc {
  id: string;
  subject: SubjectCode;
  title: string;
  subtitle: string;
  pdfUrl: string;
  kind: 'model-paper' | 'question-bank' | 'answer-book';
  pageCount: number;
  pages: Record<string, ProofPageMeta>;
}

export const PROOF_PDF_CATALOG: ProofPdfDoc[] = rawCatalog as ProofPdfDoc[];

export function getProofPdfsForSubject(subject: SubjectCode): ProofPdfDoc[] {
  return PROOF_PDF_CATALOG.filter((d) => d.subject === subject);
}

export function getProofPdfById(id: string): ProofPdfDoc | undefined {
  return PROOF_PDF_CATALOG.find((d) => d.id === id);
}
