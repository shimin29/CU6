const books = [
    {
        id: "b1",
        title: "Book One",
        description: "Description of book one",
        authorId: "a1",
    },
    {
        id: "b2",
        title: "Book Two",
        description: "Description of book two",
        authorId: "a2",
    },
    {
        id: "b3",
        title: "Book Three",
        description: "Description of book three",
        authorId: "a3",
    },
];

const getAllBooks = (req, res) => {
    res.json(books);
};

exports.getAllBooks = getAllBooks;

const getBooksById = (req, res) => {
    const book = books.find((book) => book.id == req.params.id);
    if (!book) {
        res.status(404).json({ result: `No book with ID ${req.params.id} found` });
    }
    res.json(book);
};

exports.getBooksById = getBooksById;
