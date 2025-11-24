import { Elysia } from "elysia";
import { stationsRouter } from "./stations";

const app = new Elysia({ prefix: "/api" })
  .get("/", () => "Hello Trạm Xanh from Elysia!")
  .get("/health", () => ({ status: "ok", timestamp: new Date() }))
  .use(stationsRouter);

export type App = typeof app;

export default app;
