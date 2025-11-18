const express = require('express');
const table = express();

table.use(express.json());

table.post('/table', (req, res) => {
    const { tableNum, range } = req.body;
    if (!tableNum || !range) {
        res.status(404).json({ error: "mandatory to give tableNum and its range" });
    }
    let results = [];
    for (let i = 1; i <= range; i++) {
        let result = tableNum * i;
        results.push(`${tableNum} * ${i} = ${result}`);
    }
    console.log(results);

    res.status(200).json({
        table: results,
        message: `${tableNum} Table`
    })
    console.log(`${tableNum} table`);


})
table.listen(3000, () => {
    console.log('Server started on port 3000');
});
