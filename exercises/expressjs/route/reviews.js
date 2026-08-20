const express = require("express");
const router = express.Router();
const reviewsController = require("../controller/reviewsController");

router.use(express.json());

router.get('/getAllReviews', reviewsController.getAllReviews);
router.get('/getReview/:id', reviewsController.getReviewsById)

module.exports = router;