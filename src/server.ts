import express from 'express';
import { Request, Response } from 'express';

const app = express();
const PORT = 3000;

// Define a route handler for the default home page
app.get('/', (req: Request, res: Response) => {
  res.send('Hello from TypeScript Express Server!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


//just copypacte from google