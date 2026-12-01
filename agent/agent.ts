import { defineAgent } from "eve";

export default defineAgent({
  "model": "zai/glm-4.5",
  "reasoning": "medium",
  "compaction": {
    "threshold": 0.7
  }
});
