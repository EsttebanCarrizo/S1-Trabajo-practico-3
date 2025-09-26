import express from 'express';

const app = express();
const PORT = 3000;

//Ruta GEt con parametro de consuta
//Solicitud: http://localhost:3000/profile?edad=30

app.get('/profile',(req, res)=>{
    const edad = req.query.edad;
    console.log(`Edad recibida: ${edad}`);
    res.send(`Edad del perfil: ${edad}`);
});

app.listen(PORT,()=>{
    console.log(`Server corriendo en http://localhost:${PORT}`);
});