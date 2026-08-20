const express = require("express");
const router = express.Router();
const authorsController = require("../controller/authorsController");

router.use(express.json());

router.get("/getAllAuthors", authorsController.getAllAuthors);
router.get("/getAuthor/:id", authorsController.getAuthorsById);

module.exports = router;