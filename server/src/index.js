const express = require('express');
const cors = require('cors');
const { poolConnect } = require('./db');
const donations = require('./routes/donations');
const issue = require('./routes/issue');
const emergency = require('./routes/emergency');
const inventory = require('./routes/inventory');
const exportRoutes = require('./routes/exports');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/donations', donations);
app.use('/api/issue', issue);
app.use('/api/emergency', emergency);
app.use('/api/inventory', inventory);
app.use('/api/exports', exportRoutes);

poolConnect.then(() => {
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`API on http://localhost:${port}`));
});
