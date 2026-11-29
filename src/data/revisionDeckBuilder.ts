import { getDiagramsForSubject, getFormulasForSubject } from './subjectFormulas';
import { getUnitStudyStripForSubject } from './subjectKeywordsAndTricks';
import type { ReferenceCardPayload } from '../components/ReferenceCardView';
import type { SubjectCode } from '../types/app';

export type RevisionTab = 'keywords' | 'keynotes' | 'formulas' | 'diagrams';

/**
 * Builds deterministic revision cards for a subject and tab so both Revision Desk
 * and direct deep-linked Reference Card views resolve consistently.
 */
export function buildRevisionCards(
  subjectCode: SubjectCode,
  tab: RevisionTab
): ReferenceCardPayload[] {
  const unitStrip = getUnitStudyStripForSubject(subjectCode);
  if (tab === 'keywords') {
    return unitStrip.map((u) => ({
      id: `kw-${subjectCode}-${u.unit}`,
      category: 'Keywords',
      unit: u.unit,
      title: `${u.unit} — Essential keywords`,
      subtitle: u.examFocus,
      keywords: u.keywords,
    }));
  }
  if (tab === 'keynotes') {
    return unitStrip.map((u) => ({
      id: `kn-${subjectCode}-${u.unit}`,
      category: 'Key Notes',
      unit: u.unit,
      title: `${u.unit} — Unit summary notes`,
      subtitle: u.examFocus,
      notes: u.keynotes,
    }));
  }
  if (tab === 'formulas') {
    return getFormulasForSubject(subjectCode).map((f) => ({
      id: f.id,
      category: 'Formulas',
      unit: f.unit,
      title: f.title,
      subtitle: f.plainNote,
      formulaSrc: f.src,
    }));
  }
  return getDiagramsForSubject(subjectCode).map((d) => ({
    id: d.id,
    category: 'Diagrams',
    unit: d.unit,
    title: d.title,
    subtitle: d.caption,
    diagramId: d.id,
  }));
}

export function buildAllRevisionCards(subjectCode: SubjectCode): ReferenceCardPayload[] {
  return [
    ...buildRevisionCards(subjectCode, 'keywords'),
    ...buildRevisionCards(subjectCode, 'keynotes'),
    ...buildRevisionCards(subjectCode, 'formulas'),
    ...buildRevisionCards(subjectCode, 'diagrams'),
  ];
}
