const express = require('express')
const app = express()
const config = require('./config/env')
const pool = require('./database')
const port = config.PORT

app.get('/', (req, res) => {
  res.send('Bienvenido a la API de KBeautyStore')
})

app.get('/endpoint', (req, res) => {
  res.send('This is an endpoint')
})

app.get('/list-products', async (req, res) => { 
  try {
    const query = 'SELECT * FROM Productos;';
    const [rows] = await pool.query(query); 
    return res.json(rows);
  } catch (error) {
    console.error('Error obteniendo productos:', error); 
    res.status(500).send('Error del servidor');
  }
})


app.listen(port, () => {
  console.log(`La aplicación esta corriendo en el puerto: ${port}`)
})
