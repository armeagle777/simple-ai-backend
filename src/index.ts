import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";

import { ask } from "./agents/agent.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => res.send({ status: "ok" }));
app.post("/chat", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { query, threadId } = req.body;
    console.log("GET QUERY>>>>>>>>>>>>>", query);
    console.log("threadId>>>>>>>>>>>>>", threadId);
    const response = await ask(query, threadId);
    console.log("RESPONSE RECEIVED>>>>>>>", response);
    res.json(response);
  } catch (error) {
    console.log("Error in chat: ", error);
    next(error);
  }
});

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
