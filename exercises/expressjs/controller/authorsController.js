const authors = [
  { 
    id: 'a1', 
    name: 'Author One', 
    bio: 'Bio of Author One' 
},
  { 
    id: 'a2', 
    name: 'Author Two', 
    bio: 'Bio of Author Two' 
},
{
    id: 'a3',
    name: 'Author Three',
    bio: 'Bio of Author Three'
}
];

const getAllAuthors = (req, res) => {
    res.json(authors);
};

exports.getAllAuthors = getAllAuthors;

const getAuthorsById = (req, res) => {
    const author = authors.find((author) => author.id == req.params.id);
    if (!author) {
        res.status(404).json({ result: `No author with ID ${req.params.id} found` });
    }
    res.json(author);
};

exports.getAuthorsById = getAuthorsById;
