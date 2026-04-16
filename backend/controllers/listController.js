const List = require('../models/List');

exports.getListsByBoard = async (req, res) => {
  try {
    const lists = await List.find({ boardId: req.params.boardId }).sort('position');
    res.json(lists);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createList = async (req, res) => {
  try {
    const listCount = await List.countDocuments({ boardId: req.body.boardId });
    const list = new List({
      title: req.body.title,
      boardId: req.body.boardId,
      position: listCount
    });
    const newList = await list.save();
    res.status(201).json(newList);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateList = async (req, res) => {
  try {
    const list = await List.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(list);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteList = async (req, res) => {
  try {
    await List.findByIdAndDelete(req.params.id);
    res.json({ message: 'List deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.reorderLists = async (req, res) => {
  const { lists } = req.body; // Array of { _id, position }
  try {
    const updatePromises = lists.map(item => 
      List.findByIdAndUpdate(item._id, { position: item.position })
    );
    await Promise.all(updatePromises);
    res.json({ message: 'Lists reordered' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
