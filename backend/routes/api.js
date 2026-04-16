const express = require('express');
const router = express.Router();
const boardController = require('../controllers/boardController');
const listController = require('../controllers/listController');
const cardController = require('../controllers/cardController');

// Board Routes
router.get('/boards', boardController.getBoards);
router.get('/boards/:id', boardController.getBoardById);
router.post('/boards', boardController.createBoard);
router.put('/boards/:id', boardController.updateBoard);
router.delete('/boards/:id', boardController.deleteBoard);

// List Routes
router.get('/boards/:boardId/lists', listController.getListsByBoard);
router.post('/lists', listController.createList);
router.put('/lists/:id', listController.updateList);
router.delete('/lists/:id', listController.deleteList);
router.patch('/lists/reorder', listController.reorderLists);

// Card Routes
router.get('/lists/:listId/cards', cardController.getCardsByList);
router.post('/cards', cardController.createCard);
router.put('/cards/:id', cardController.updateCard);
router.delete('/cards/:id', cardController.deleteCard);
router.patch('/cards/reorder', cardController.reorderCards);
router.patch('/cards/move', cardController.moveCard);

module.exports = router;
