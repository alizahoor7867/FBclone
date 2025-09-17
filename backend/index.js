// server.js
import express from "express";
import dotenv from "dotenv";
import colors from "colors";
import { userRouter } from "./routes/userRoute.js";
import { errorHandler } from "./middleware/errormiddleware.js";
import { ConnectDb } from "./config/connect.js";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());

ConnectDb();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api/users/", userRouter);

// error middleware LAST
app.use(errorHandler)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(colors.rainbow(`server started on port ${PORT}`)));
