import express from 'express';

const app = express();
const PORT = 3000;

//Ruta Get con parametros de ruta
//Solicitud: http://localhost:3000/user/123

app.get('/user/:id',(req,res)=>{
    const userId = req.params.id;
    console.log(`ID del usuario recibido: ${userId}`);
    console.log(`Perfil del usuario ID: ${userId}`);
    res.send(`Perfil del usuario con ID: ${userId}`); //Mandar respuesta
});

app.listen(PORT,()=>{
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});