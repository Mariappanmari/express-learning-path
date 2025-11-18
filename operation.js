const express = require('express');
const op = express();


op.use(express.json()); 

op.post('/operation', (req,res) => {
    const {number1, number2, operation} = req.body;
     if(!number1 || !number2 || !operation)
     {
        res.status(400).json({error: "you missed to give one the values. its mandatory"});
     }
     else
        {
            if(operation === "+")
            {
               res.status(200).json(`Addition: ${number1 + number2}`);
               console.log(`Addition Succuessful`);
               

            }
            else if(operation === "-")
            {
                res.status(200).json(`Subtraction : ${number1 - number2}`);
                console.log(`Subtraction Succuessful`);

            }
             else if(operation === "*")
            {
                res.status(200).json(`Multiplication : ${number1 * number2}`);
                console.log(`Multiplication Succuessful`);

            }
             else if(operation === "/")
            {
                res.status(200).json(`Division: ${number1 / number2}`);
                console.log(`Division Succuessful`);

            }
            else
            {
                res.status(404).json({error: "Invalid Operation"})

            }
        }
    
})

op.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
