import express from 'express';
import mountRoutes from './routes/index.js';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

const app = express();

var corsOptions = {
  origin: 'http://127.0.0.1:5500',
  credentials: true,
}

app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser());

mountRoutes(app);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
});
 
export default app
