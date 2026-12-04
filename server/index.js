const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    price: 45,
    category: "Large Plants",
    light: "Indirect Sun",
    description: "A stunning tropical plant with iconic split leaves.",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500"
  },
  {
    id: 2,
    name: "Ficus Lyrata (Fiddle Leaf)",
    price: 60,
    category: "Large Plants",
    light: "Bright Sun",
    description: "Popular for its broad, beautifully veined leaves.",
    image: "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=500"
  },
  {
    id: 3,
    name: "Snake Plant",
    price: 25,
    category: "Indoor",
    light: "Low Light",
    description: "Hardy, low-light tolerant, and air-purifying.",
    image: "https://images.unsplash.com/photo-1776478345516-fbb653ee38cf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 4,
    name: "Golden Pothos",
    price: 22,
    category: "Indoor",
    light: "Low Light",
    description: "Fast-growing trailing vine with heart-shaped green leaves.",
    image: "https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?w=500"
  },
  {
    id: 5,
    name: "Parlor Palm",
    price: 38,
    category: "Large Plants",
    light: "Indirect Sun",
    description: "Elegant, pet-friendly indoor palm that adds a tropical feel.",
    image: "https://images.unsplash.com/photo-1648806098714-d20de45d4226?w=500"
  },
  {
    id: 6,
    name: "Mini Succulent Trio",
    price: 18,
    category: "Succulents",
    light: "Bright Sun",
    description: "Low-maintenance desktop succulents that thrive in sunlight.",
    image: "https://images.unsplash.com/photo-1446071103084-c257b5f70672?w=500"
  },
  {
    id: 7,
    name: "Potted Echeveria",
    price: 15,
    category: "Succulents",
    light: "Bright Sun",
    description: "Compact rosette succulent in a minimalist ceramic pot.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500"
  },
  {
    id: 8,
    name: "Swiss Cheese Plant",
    price: 42,
    category: "Indoor",
    light: "Indirect Sun",
    description: "Lush climbing foliage known for its natural leaf fenestrations.",
    image: "https://images.unsplash.com/photo-1604866830513-d54766457f45?w=500"
  }
];

app.get('/api/products', (req, res) => {
  const { category, light, sortBy } = req.query;
  let result = [...products];

  if (category) {
    result = result.filter((item) => item.category === category);
  }

  if (light) {
    result = result.filter((item) => item.light === light);
  }

  if (sortBy === 'Price: Low to High') {
    result.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'Price: High to Low') {
    result.sort((a, b) => b.price - a.price);
  }

  setTimeout(() => {
    res.json(result);
  }, 400);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find((item) => item.id === Number(req.params.id));

  setTimeout(() => {
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  }, 300);
});

app.listen(PORT, () => {
  console.log(`Botanica API running at http://localhost:${PORT}`);
});