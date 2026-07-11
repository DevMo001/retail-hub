import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// app.get("/", (req: express.Request, res: express.Response) => {
//   res.send("Hello, World!");
// });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
