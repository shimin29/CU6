const express = require("express");
const router = express.Router();
const booksController = require("../controller/booksController");

router.use(express.json());

router.get("/getAllBooks", booksController.getAllBooks);
router.get("/getBook/:id", booksController.getBooksById);

module.exports = router;
