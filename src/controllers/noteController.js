const Note = require('../models/Note');

exports.createNote = async (req, res) => {
  const note = await Note.create({
    title: req.body.title,
    content: req.body.content,
    folder: req.body.folder,
    user: req.user.id
  });

  res.json(note);
};

exports.getNotes = async (req, res) => {
  const notes = await Note.find({ user: req.user.id });
  res.json(notes);
};

exports.deleteNote = async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note)
    return res.status(404).json({ message: "Note not found" });

  if (note.user.toString() !== req.user.id)
    return res.status(403).json({ message: "Access denied" });

  await note.deleteOne();
  res.json({ message: "Note deleted successfully" });
};
