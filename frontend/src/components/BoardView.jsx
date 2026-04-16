import React from 'react';
import { useBoard } from '../context/BoardContext';
import List from './List';
import { Plus } from 'lucide-react';
import { 
  DndContext, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors 
} from '@dnd-kit/core';
import { 
  arrayMove, 
  SortableContext, 
  sortableKeyboardCoordinates, 
  horizontalListSortingStrategy 
} from '@dnd-kit/sortable';
import * as api from '../api';

const BoardView = () => {
  const { currentBoard, lists, setLists, addList, loading } = useBoard();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    
    if (active.id !== over.id) {
      const oldIndex = lists.findIndex(l => l._id === active.id);
      const newIndex = lists.findIndex(l => l._id === over.id);
      
      const newLists = arrayMove(lists, oldIndex, newIndex);
      setLists(newLists);
      
      // Update backend
      const reorderData = newLists.map((list, index) => ({
        _id: list._id,
        position: index
      }));
      await api.lists.reorder(reorderData);
    }
  };

  if (loading) return <div className="board-container">Loading...</div>;

  return (
    <div className="board-container" style={{ backgroundColor: currentBoard?.background || '#0079bf' }}>
      <DndContext 
        sensors={sensors} 
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
      >
        <SortableContext 
          items={lists.map(l => l._id)} 
          strategy={horizontalListSortingStrategy}
        >
          {lists.map(list => (
            <List key={list._id} list={list} />
          ))}
        </SortableContext>
      </DndContext>

      <div 
        className="list-wrapper" 
        style={{ background: 'rgba(255,255,255,0.2)', cursor: 'pointer', minHeight: '40px' }}
        onClick={() => {
          const title = prompt('Enter list title:');
          if (title) addList(title);
        }}
      >
        <div className="flex items-center gap-2 p-2 text-white font-medium">
          <Plus size={16} />
          Add another list
        </div>
      </div>
    </div>
  );
};

export default BoardView;
