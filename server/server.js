const dotenv = require('dotenv');
const app = require('./app');
dotenv.config();


const PORT = process.env.PORT || 1234;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});