import { runAction } from "../../src/app.js";
import dotenv from "dotenv";
dotenv.config();

async function runTest() {
  const result = await runAction(
    "deepResearch",
    "firecrawl",
    { apiKey: process.env.FIRECRAWL_API_KEY }, // authParams
    {
      query: "research cereal",
      timeLimit: 300, // agent runs often take a few minutes, and a run that is not done in time is cancelled
      maxCredits: 500, // most runs use a few hundred credits, and a run that hits the cap returns nothing
    },
  );
  console.log(result);
}

runTest().catch(console.error);
