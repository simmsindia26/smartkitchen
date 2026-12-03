import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import errorHandler from "./middlewares/error.middleware.js";
import routes from "./routes/index.js";

const app = express();

/* ---------------------------- Middlewares ---------------------------- */

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(helmet());

app.use(compression());

app.use(morgan("dev"));

app.use(express.json({ limit: "10mb" }));

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

/* ---------------------------- Health Check --------------------------- */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Smart Kitchen API Running 🚀",
  });
});

app.use("/api", routes);

/* ---------------------------- 404 ---------------------------- */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

app.use(errorHandler);

export default app;