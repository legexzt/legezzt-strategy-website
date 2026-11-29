import React from 'react';
import {
  AI_DIAGRAMS,
  BDS_DIAGRAMS,
  CN_DIAGRAMS,
  OS_DIAGRAMS,
} from '../data/subjectFormulas';
import { BefaDiagramSvg } from './BefaDiagramSvg';

interface Props {
  diagramId: string;
}

const ALL_EXTRA_DIAGRAMS = [
  ...AI_DIAGRAMS,
  ...BDS_DIAGRAMS,
  ...CN_DIAGRAMS,
  ...OS_DIAGRAMS,
];

const TITLE_BY_ID = new Map(ALL_EXTRA_DIAGRAMS.map((d) => [d.id, d.title]));

export const SubjectDiagramSvg: React.FC<Props> = ({ diagramId }) => {
  const title = TITLE_BY_ID.get(diagramId);
  if (!title) {
    return <BefaDiagramSvg diagramId={diagramId} />;
  }

  return (
    <img
      src={`/diagrams/${diagramId}.png`}
      alt={title}
      className="diagram-svg"
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        borderRadius: 12,
        border: '1px solid rgba(26, 30, 27, 0.16)',
        background: '#f9f5eb',
      }}
    />
  );
};
