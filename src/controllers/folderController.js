const Folder = require('../models/Folder');

exports.createFolder = async (req, res) => {
  const folder = await Folder.create({
    name: req.body.name,
    user: req.user.id
  });

  res.json(folder);
};

exports.getFolders = async (req, res) => {
  const folders = await Folder.find({ user: req.user.id });
  res.json(folders);
};
