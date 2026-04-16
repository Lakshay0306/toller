import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { AlignLeft, CheckSquare, Clock } from 'lucide-react';
import CardModal from './CardModal';

const Card = ({ card }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: card._id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  const completedChecklist = card.checklist?.filter(i => i.completed).length || 0;
  const totalChecklist = card.checklist?.length || 0;

  return (
    <>
      <div 
        ref={setNodeRef} 
        style={style} 
        className="card-item"
        onClick={() => setIsModalOpen(true)}
        {...attributes}
        {...listeners}
      >
        <div className="flex flex-wrap gap-1 mb-1">
          {card.labels?.map((label, idx) => (
            <div 
              key={idx} 
              className="card-label" 
              style={{ background: label.color }}
              title={label.text}
            />
          ))}
        </div>
        <div style={{ fontWeight: '500', marginBottom: '4px' }}>{card.title}</div>
        <div className="flex items-center gap-3 text-muted" style={{ fontSize: '11px' }}>
          {card.description && <AlignLeft size={12} />}
          {totalChecklist > 0 && (
            <div className={`flex items-center gap-1 ${completedChecklist === totalChecklist ? 'bg-green-500 text-white rounded px-1' : ''}`}>
              <CheckSquare size={12} />
              {completedChecklist}/{totalChecklist}
            </div>
          )}
          {card.dueDate && <Clock size={12} />}
        </div>
      </div>

      {isModalOpen && (
        <CardModal card={card} onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
};

export default Card;
