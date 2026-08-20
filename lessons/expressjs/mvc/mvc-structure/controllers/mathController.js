const addAllNumbers = (req, res) => {
    let total = 0;
    const allNumbers = req.body;
    allNumbers.map((number) => {
        total += Number(number);
    });
    res.json({ status: "success", total: total });
};

const multiplyAllNumbers = (req, res) => {
    let total = 1;
    const allNumbers = req.body;
    allNumbers.map((number) => {
        total *= Number(number);
    });
    res.json({ status: "success", total: total });
};

exports.addAllNumbers = addAllNumbers;
exports.multiplyAllNumbers = multiplyAllNumbers;
