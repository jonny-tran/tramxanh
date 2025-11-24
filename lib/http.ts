import { treaty } from "@elysiajs/eden";
import type { App } from "@/server";

const domain = process.env.NEXT_PUBLIC_APP_URL;

if (!domain) {
  throw new Error("NEXT_PUBLIC_APP_URL environment variable is not set");
}

export const api = treaty<App>(domain).api;
