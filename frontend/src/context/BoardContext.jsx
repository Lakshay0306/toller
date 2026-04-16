import React, { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../api';

const BoardContext = createContext();

export const BoardProvider = ({ children }) => {
  const [currentBoard, setCurrentBoard] = useState(null);
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBoardData = async (boardId) => {
    try {
      setLoading(true);
      const [boardRes, listsRes] = await Promise.all([
        api.boards.getById(boardId),
        api.lists.getByBoard(boardId)
      ]);
      
      setCurrentBoard(boardRes.data);
      
      // For each list, fetch its cards
      const listsWithCards = await Promise.all(listsRes.data.map(async (list) => {
        const cardsRes = await api.cards.getByList(list._id);
        return { ...list, cards: cardsRes.data };
      }));
      
      setLists(listsWithCards);
    } catch (err) {
      console.error('Error fetching board data:', err);
    } finally {
      setLoading(false);
    }
  };

  const addList = async (title) => {
    if (!currentBoard) return;
    try {
      const res = await api.lists.create({ title, boardId: currentBoard._id });
      setLists([...lists, { ...res.data, cards: [] }]);
    } catch (err) {
      console.error('Error adding list:', err);
    }
  };

  const addCard = async (listId, title) => {
    try {
      const res = await api.cards.create({ title, listId, boardId: currentBoard._id });
      setLists(lists.map(list => 
        list._id === listId ? { ...list, cards: [...list.cards, res.data] } : list
      ));
    } catch (err) {
      console.error('Error adding card:', err);
    }
  };

  const updateCard = async (cardId, data) => {
    try {
      const res = await api.cards.update(cardId, data);
      setLists(lists.map(list => ({
        ...list,
        cards: list.cards.map(card => card._id === cardId ? res.data : card)
      })));
    } catch (err) {
      console.error('Error updating card:', err);
    }
  };

  return (
    <BoardContext.Provider value={{ 
      currentBoard, 
      lists, 
      setLists, 
      loading, 
      fetchBoardData, 
      addList, 
      addCard,
      updateCard
    }}>
      {children}
    </BoardContext.Provider>
  );
};

export const useBoard = () => useContext(BoardContext);
