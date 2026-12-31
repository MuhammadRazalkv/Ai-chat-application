import 'dotenv/config';
import app from './app';
import connectDatabase from './config/db';


const PORT = process.env.PORT || 5000;

const startServer = () => {
  connectDatabase();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
