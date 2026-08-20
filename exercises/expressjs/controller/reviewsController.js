const reviews = [
    {
        id: "r1",
        text: "Amazing book!",
        bookId: "b1",
    },
    {
        id: "r2",
        text: "Decent read.",
        bookId: "b2",
    },
    {
        id: "r3",
        text: "Good Read",
        bookId: "b3",
    },
];

const getAllReviews = (req, res) => {
    res.json(reviews);
};

exports.getAllReviews = getAllReviews;

const getReviewsById = (req, res) => {
    const review = reviews.find(( review) => review.id == req.params.id);
    if (!review) {
        res.status(404).json({ result: `No review with ID ${req.params.id} found` });
    }
    res.json(review);
};

exports.getReviewsById = getReviewsById;
