const Card = require('../models/Card');

exports.getCardsByList = async (req, res) => {
  try {
    const cards = await Card.find({ listId: req.params.listId }).sort('position');
    res.json(cards);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createCard = async (req, res) => {
  try {
    const cardCount = await Card.countDocuments({ listId: req.body.listId });
    const card = new Card({
      ...req.body,
      position: cardCount
    });
    const newCard = await card.save();
    res.status(201).json(newCard);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateCard = async (req, res) => {
  try {
    const card = await Card.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(card);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteCard = async (req, res) => {
  try {
    await Card.findByIdAndDelete(req.params.id);
    res.json({ message: 'Card deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.reorderCards = async (req, res) => {
  const { cards } = req.body; // Array of { _id, position }
  try {
    const updatePromises = cards.map(item => 
      Card.findByIdAndUpdate(item._id, { position: item.position })
    );
    await Promise.all(updatePromises);
    res.json({ message: 'Cards reordered' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.moveCard = async (req, res) => {
  const { cardId, newListId, newPosition } = req.body;
  try {
    const card = await Card.findByIdAndUpdate(cardId, { 
      listId: newListId, 
      position: newPosition 
    }, { new: true });
    res.json(card);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
