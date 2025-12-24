const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const { createFolder, getFolders } = require('../controllers/folderController');

router.post('/', auth, createFolder);
router.get('/', auth, getFolders);

module.exports = router;
