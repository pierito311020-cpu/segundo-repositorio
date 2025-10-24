const express=require('express');

const cors=require('cors');

const app=express();

app.use(cors());

cors({
    origin:'http://localhost:5173/',
});

app.get('/saludo',(req,res)=>{
    res.json({
        respuesta:'hola mundo'
    })
});

app.listen(3000,()=>{
    console.log('servidor corriendo')
})