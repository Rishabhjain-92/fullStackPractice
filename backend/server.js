import express from 'express';

const app = express();

// app.get('/',(req,res)=>{
//     res.send('server is ready');

// });
//get a list of five jokes 
app.use(express.json());

app.get('/api/jokes',(req,res)=>{
    const jokes = [
        {
            id:1,
            title:'A joke',
            content:'Why did the scarecrow win an award? Because he was outstanding in his field!'
        },
        {  id:2,
            title:'B joke',
            content:'Why don’t scientists trust atoms? Because they make up everything!'                        

        },
        {  id:3,
            title:'C joke',
            content:'Why did the bicycle fall over? Because it was two-tired!'},
            {
                id:4,
                title:'D joke',
                content:'What do you call fake spaghetti? An impasta!'
            },
            {
                id:5,
                title:'E joke',
                content:'Why did the math book look sad? Because it had too many problems.'
            }
    ];
    res.send(jokes);

});
const port = process.env.PORT || 3000;
app.listen(port,()=>{
    console.log(`server at http://localhost:${port}`);
});