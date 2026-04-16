require('dotenv').config();
const mongoose = require('mongoose');
const Board = require('./models/Board');
const List = require('./models/List');
const Card = require('./models/Card');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/trello-clone';

const seedData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding');

    // Clear existing data
    await Board.deleteMany({});
    await List.deleteMany({});
    await Card.deleteMany({});

    // Create Board
    const board = await Board.create({
      title: 'Project Roadmap',
      background: '#0079bf'
    });

    // Create Lists
    const listTodo = await List.create({
      title: 'To Do',
      boardId: board._id,
      position: 0
    });

    const listInProgress = await List.create({
      title: 'In Progress',
      boardId: board._id,
      position: 1
    });

    const listDone = await List.create({
      title: 'Done',
      boardId: board._id,
      position: 2
    });

    // Create Cards
    await Card.create([
      {
        title: 'Initial Research',
        description: 'Understand the core requirements of the Trello clone project.',
        listId: listTodo._id,
        boardId: board._id,
        position: 0,
        labels: [{ text: 'Research', color: '#61bd4f' }],
        dueDate: new Date()
      },
      {
        title: 'API Development',
        description: 'Implement backend routes and controllers.',
        listId: listInProgress._id,
        boardId: board._id,
        position: 0,
        labels: [{ text: 'Backend', color: '#f2d600' }],
        checklist: [{ text: 'Models', completed: true }, { text: 'Routes', completed: false }]
      },
      {
        title: 'UI Design',
        description: 'Create a premium looking Kanban board UI.',
        listId: listTodo._id,
        boardId: board._id,
        position: 1,
        labels: [{ text: 'Frontend', color: '#ff9f1a' }]
      }
    ]);

    console.log('Seed data created successfully');
    process.exit();
  } catch (err) {
    console.error('Error seeding data:', err);
    process.exit(1);
  }
};

seedData();
