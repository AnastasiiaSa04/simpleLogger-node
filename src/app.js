import { loggerMessage } from "./logger.js";

async function app() {
  await loggerMessage("App start");
  await loggerMessage("Loading");
  await loggerMessage("Finish");
}

app();
