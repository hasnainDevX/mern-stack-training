import express from 'express';
import mongoose from "mongoose"
import bodyparser from "body-parser"
import cors from "cors"
import routes from "./routes/soccerRoutes.js"

const app = express();
const PORT = 4000;

// mongo connection 
mongoose.Promise = global.Promise;
mongoose.connect("mongodb+srv://noblecleaningsolutionsus_db_user:EWOpvZOEiYmeKVLP@cluster0.zifdpbx.mongodb.net/soccerDB?appName=Cluster0")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// bodyparser 
app.use(bodyparser.urlencoded({ extended: true }));
app.use(bodyparser.json());

// cors
app.use(cors());

routes(app);

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});