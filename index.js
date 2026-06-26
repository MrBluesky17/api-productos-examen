const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const productos = [
  { id: 1, nombre: "Portátil", precio: 800 },
  { id: 2, nombre: "Ratón", precio: 25 },
  { id: 3, nombre: "Teclado", precio: 50 }
];

app.get("/api/productos", (req, res) => {
  res.json(productos);
});

app.post("/api/productos", (req, res) => {
  const nuevoProducto = {
    id: productos.length + 1,
    nombre: req.body.nombre,
    precio: req.body.precio
  };

  productos.push(nuevoProducto);

  res.json(nuevoProducto);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor funcionando en el puerto " + PORT);
});