import express from "express";
import bodyParser from "body-parser";
import env from "dotenv";
import cors from "cors";
import authRoutes from './routes/auth.js';
import projectsRoutes from './routes/projects.js';
import tagRoutes from './routes/tags.js';
import profileRoutes from './routes/profile.js';
import cookieParser from 'cookie-parser';
import portfolioRoutes from "./routes/portfolio.js";

const app = express();
const port = 5000;
env.config();

app.use(cors({
  origin: 'http://localhost:3000', // frontend origin
  credentials: true,
}));
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended : true}));
app.use(express.static("public"));
app.use(express.json());


app.use('/auth', authRoutes);
app.use('/projects', projectsRoutes);
app.use('/tags', tagRoutes);
app.use('/profile', profileRoutes);
app.use("/portfolio", portfolioRoutes);

app.listen(port, () => {
    console.log(`Server running on port ${port}.`);
});