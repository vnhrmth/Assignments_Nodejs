import express from 'express';
import bodyParser from 'body-parser';
import path from 'path';
const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.dirname(new URL(import.meta.url).pathname);

// Middleware to parse JSON bodies
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
let users = [];
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'Views'));

// Sample route
app.get('/', (req, res) => {
  res.render('input', { title: 'Home' });
});

app.post('/submit', (req, res) => {
  const userInput = req.body.name;
  users.push(userInput);
  res.send(`You submitted: ${userInput}`);
});

app.get('/users', (req, res) => {
  res.render('users', { title: 'Users' , users: users});
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;