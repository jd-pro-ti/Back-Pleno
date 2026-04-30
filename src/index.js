import app from './app.js';

const PORT = process.env.PORT || 3000;  
app.listen(PORT);

console.log('http://localhost:3000/');
console.log('Press Ctrl+C to stop the server');
console.log('Server is running on port', PORT);