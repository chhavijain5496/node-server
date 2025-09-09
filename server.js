import express from 'express';
const app = express();

// ✅ Hello route (both /hello and /hello.html)
app.get(['/hello', '/hello.html'], (req, res) => {
  res.send(`
    <div class="section">
      <h1>Hello from BYOM 🎉</h1>
    </div>
  `);
});

// ✅ Dynamic product route (both /product/:id and /product/:id.html)
app.get(['/product/:id', '/product/:id.html'], (req, res) => {
  const { id } = req.params;
  const product = { id, name: "Product " + id, price: "$99" };

  res.send(`
    <div class="section">
      <div class="product-card">
        <h2>${product.name}</h2>
        <p>Price: ${product.price}</p>
      </div>
    </div>
  `);
});

// Fallback for unknown routes
app.use((req, res) => res.status(404).send("Not Found"));

// Run on 4000
app.listen(4000, () => console.log("BYOM running at http://localhost:4000"));
