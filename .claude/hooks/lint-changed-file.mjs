// PostToolUse(Write|Edit): run ESLint on the edited JS/TS file and feed errors back to Claude.
import { execFileSync } from "node:child_process";
import path from "node:path";

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

const input = JSON.parse(raw || "{}");
const filePath = input.tool_input?.file_path ?? input.tool_response?.filePath;
const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();

if (!filePath || !/\.(tsx?|jsx?|mjs|cjs)$/.test(filePath)) process.exit(0);

const rel = path.relative(projectDir, path.resolve(projectDir, filePath));
if (rel.startsWith("..") || /^(node_modules|\.next|\.claude)[\\/]/.test(rel)) process.exit(0);

try {
  execFileSync(process.execPath, [path.join(projectDir, "node_modules", "eslint", "bin", "eslint.js"), rel], {
    cwd: projectDir,
    stdio: ["ignore", "pipe", "pipe"],
    encoding: "utf8"
  });
} catch (error) {
  const output = `${error.stdout ?? ""}${error.stderr ?? ""}`.trim();
  process.stdout.write(
    JSON.stringify({ decision: "block", reason: `ESLint reported problems in ${rel}:\n${output}` })
  );
}
