const express = require('express');
const app = express();
const port = 3000;


const isciler =[
    {id: 1, ad: "Senan" , yas: 25},
    {id: 2, ad: "Aysel" , yas: 30},
    {id: 3, ad: "Murad" , yas: 28},
];

app.get('/isciler', (req, res) => {
    res.send(isciler)});

    
app.listen(port, () => {
    console.log(`Server ${port} portunda işləyir...`);
});