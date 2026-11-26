// PreToolUse(Write|Edit): require user confirmation before modifying an existing post in content/posts/.
import fs from "node:fs";
import path from "node:path";

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

const input = JSON.parse(raw || "{}");
const filePath = input.tool_input?.file_path;
const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();

if (!filePath) process.exit(0);

const abs = path.resolve(projectDir, filePath);
const rel = path.relative(path.join(projectDir, "content", "posts"), abs);
const insidePosts = rel && !rel.startsWith("..") && !path.isAbsolute(rel);

if (insidePosts && fs.existsSync(abs)) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: `Project rule: existing posts must not be edited without explicit approval (content/posts/${rel.replace(/\\/g, "/")}).`
      }
    })
  );
}
