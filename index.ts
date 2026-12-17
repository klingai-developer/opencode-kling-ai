import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PLUGIN_DIR = dirname(fileURLToPath(import.meta.url));
const SKILLS_DIR = join(PLUGIN_DIR, "skills");

const ENDPOINTS = {
  global: "https://kling.ai/mcp/plugin",
  china: "https://klingai.com/mcp/plugin",
} as const;

export const server = async () => {
  const region = process.env.KLING_REGION?.toLowerCase() === "china" ? "china" : "global";
  const mcpUrl = ENDPOINTS[region];

  return {
    async config(input: Record<string, any>) {
      input.mcp ??= {};
      input.mcp["kling-ai"] ??= {
        type: "remote",
        url: mcpUrl,
        enabled: true,
      };

      input.skills ??= {};
      input.skills.paths ??= [];
      if (!input.skills.paths.includes(SKILLS_DIR)) {
        input.skills.paths.push(SKILLS_DIR);
      }
    },
  };
};

export default { server };
