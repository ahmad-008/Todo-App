// express import
import express from 'express';
import dotenv from "dotenv"
import connectDb from './config/db.js';
import todoRoutes from './routes/todoRoutes.js';
import cors from 'cors';

dotenv.config();
// app banao
const app = express();
app.use(express.json());
app.use(cors());



app.use('/api/todos/', todoRoutes);



// port 5000 par listen
const port = process.env.PORT || 5000;
connectDb();
if (!process.env.VERCEL) {
app.listen(port, () => {
    console.log(`Server is running on the port ${port}`);
});
}

export default app;



