import React from 'react';
import { BEFA_DIAGRAMS } from '../data/formulas';

interface Props {
  diagramId: string;
}

const VALID_BEFA_IDS = new Set(BEFA_DIAGRAMS.map((d) => d.id));
const TITLE_BY_ID = new Map(BEFA_DIAGRAMS.map((d) => [d.id, d.title]));

export const BefaDiagramSvg: React.FC<Props> = ({ diagramId }) => {
  if (!VALID_BEFA_IDS.has(diagramId)) {
    return null;
  }

  return (
    <img
      src={`/diagrams/${diagramId}.png`}
      alt={TITLE_BY_ID.get(diagramId) ?? diagramId}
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
