import React, { useEffect } from 'react';
import { BoardProvider, useBoard } from './context/BoardContext';
import * as api from './api';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import BoardView from './components/BoardView';
import './index.css';

const AppContent = () => {
  const { fetchBoardData, currentBoard } = useBoard();

  useEffect(() => {
    // Fetch the first board available as there's no login
    const init = async () => {
      try {
        const boardsRes = await api.boards.getAll();
        if (boardsRes.data.length > 0) {
          fetchBoardData(boardsRes.data[0]._id);
        } else {
          // Create a default board if none exist
          const newBoard = await api.boards.create({ title: 'My First Board' });
          fetchBoardData(newBoard.data._id);
        }
      } catch (err) {
        console.error('Initialization error:', err);
      }
    };
    init();
  }, []);

  return (
    <>
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <BoardView />
      </div>
    </>
  );
};

function App() {
  return (
    <BoardProvider>
      <AppContent />
    </BoardProvider>
  );
}

export default App;
