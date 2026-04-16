import React, { useState } from 'react';
import { X, AlignLeft, CheckSquare, Tag, Clock, User, Trash } from 'lucide-react';
import { useBoard } from '../context/BoardContext';

const CardModal = ({ card, onClose }) => {
  const { updateCard } = useBoard();
  const [description, setDescription] = useState(card.description || '');
  const [newCheckItem, setNewCheckItem] = useState('');

  const handleSaveDescription = () => {
    updateCard(card._id, { description });
  };

  const toggleCheckItem = (itemId) => {
    const newChecklist = card.checklist.map(item => 
      item._id === itemId ? { ...item, completed: !item.completed } : item
    );
    updateCard(card._id, { checklist: newChecklist });
  };

  const addCheckItem = () => {
    if (!newCheckItem) return;
    const item = { text: newCheckItem, completed: false };
    updateCard(card._id, { checklist: [...(card.checklist || []), item] });
    setNewCheckItem('');
  };

  const addLabel = (text, color) => {
    updateCard(card._id, { labels: [...(card.labels || []), { text, color }] });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button 
          style={{ position: 'absolute', top: '16px', right: '16px', border: 'none', background: 'transparent', cursor: 'pointer' }}
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="flex gap-2 items-center mb-6">
          <AlignLeft size={20} />
          <h2 style={{ fontSize: '20px', fontWeight: '600' }}>{card.title}</h2>
        </div>

        <div className="flex gap-8">
          <div style={{ flex: 1 }}>
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2 font-semibold">
                <AlignLeft size={16} />
                Description
              </div>
              <textarea 
                className="w-full p-2 border rounded" 
                style={{ width: '100%', minHeight: '80px', borderRadius: '4px', border: '1px solid #ddd', padding: '12px' }}
                placeholder="Add a more detailed description..."
                value={description}
                onChange={e => setDescription(e.target.value)}
                onBlur={handleSaveDescription}
              />
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2 font-semibold">
                <CheckSquare size={16} />
                Checklist
              </div>
              <div className="flex flex-col gap-2 mb-2">
                {card.checklist?.map(item => (
                  <div key={item._id} className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      checked={item.completed} 
                      onChange={() => toggleCheckItem(item._id)}
                    />
                    <span style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>{item.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  className="p-1 border rounded flex-1" 
                  placeholder="Add an item"
                  value={newCheckItem}
                  onChange={e => setNewCheckItem(e.target.value)}
                />
                <button className="btn btn-primary" onClick={addCheckItem}>Add</button>
              </div>
            </div>
          </div>

          <div style={{ width: '160px' }}>
            <div className="mb-4">
              <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)' }}>ADD TO CARD</span>
              <div className="flex flex-col gap-2 mt-2">
                <button className="btn" style={{ background: '#091e420a', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }} onClick={() => addLabel('Task', '#61bd4f')}>
                  <Tag size={14} /> Labels
                </button>
                <button className="btn" style={{ background: '#091e420a', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                  <User size={14} /> Members
                </button>
                <button className="btn" style={{ background: '#091e420a', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                  <Clock size={14} /> Dates
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardModal;
