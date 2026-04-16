import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Card from './Card';
import { MoreHorizontal, Plus } from 'lucide-react';
import { useBoard } from '../context/BoardContext';
import { 
  SortableContext, 
  verticalListSortingStrategy 
} from '@dnd-kit/sortable';

const List = ({ list }) => {
  const { addCard } = useBoard();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: list._id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className="list-wrapper"
    >
      <div className="list-header" {...attributes} {...listeners}>
        <span>{list.title}</span>
        <MoreHorizontal size={16} cursor="pointer" />
      </div>
      
      <div className="cards-container">
        <SortableContext 
          items={(list.cards || []).map(c => c._id)} 
          strategy={verticalListSortingStrategy}
        >
          {(list.cards || []).map(card => (
            <Card key={card._id} card={card} />
          ))}
        </SortableContext>
      </div>

      <div 
        className="flex items-center gap-2 p-2 mt-2 rounded hover:bg-black/10 cursor-pointer text-muted font-medium text-sm"
        onClick={() => {
          const title = prompt('Enter card title:');
          if (title) addCard(list._id, title);
        }}
      >
        <Plus size={16} />
        Add a card
      </div>
    </div>
  );
};

export default List;
