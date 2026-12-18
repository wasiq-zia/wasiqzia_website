/**
 * Build a stale-free Quiz Host package from C:\Projects\quiz into
 * public/projects/quiz/{app,quiz-host.zip}.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, "..");
const quizRoot = path.resolve(siteRoot, "..", "quiz");
const quizDist = path.join(quizRoot, "dist", "quiz");
const appOut = path.join(siteRoot, "public", "projects", "quiz", "app");
const zipOut = path.join(siteRoot, "public", "projects", "quiz", "quiz-host.zip");

function readText(file) {
  if (!fs.existsSync(file)) return "";
  return fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
}

function writePack(appDir) {
  const data = path.join(appDir, "data");
  const lines = [
    "// Generated for the public Quiz Host package. Do not edit by hand.",
    "window.QUIZ_SOURCE = " + JSON.stringify(readText(path.join(data, "questions.txt"))) + ";",
    "window.TEAMS_SOURCE = " + JSON.stringify(readText(path.join(data, "teams.txt"))) + ";",
    "window.PRELIMS_SOURCE = " + JSON.stringify(readText(path.join(data, "prelims.txt"))) + ";",
    "window.QUIZ_NAME = " + JSON.stringify(readText(path.join(data, "quiz_name.txt"))) + ";",
    "window.QUIZ_SUBTITLE = " + JSON.stringify(readText(path.join(data, "subtitle.txt"))) + ";",
    "window.QUIZ_LOGO = " + JSON.stringify(readText(path.join(data, "logo.txt"))) + ";",
    "window.QUIZ_RULES = " + JSON.stringify(readText(path.join(data, "rules.txt"))) + ";",
    "",
  ];
  fs.writeFileSync(path.join(data, "pack.js"), lines.join("\n"));
}

function sanitizeApp(appDir) {
  const data = path.join(appDir, "data");
  const quizData = path.join(quizRoot, "data");

  fs.writeFileSync(path.join(data, "quiz_name.txt"), "Quiz Host\n");
  fs.writeFileSync(path.join(data, "subtitle.txt"), "Your school or organization\n");
  fs.writeFileSync(
    path.join(data, "logo.txt"),
    "# Optional. One relative path to a .png, .jpg, or .jpeg.\n# Example: media/logo.png\n# Leave blank to keep the default gold Q.\n",
  );

  fs.copyFileSync(
    path.join(quizData, "questions.template.txt"),
    path.join(data, "questions.txt"),
  );
  fs.copyFileSync(
    path.join(quizData, "teams.template.txt"),
    path.join(data, "teams.txt"),
  );

  // Strip event-specific prelims/rules; keep empty placeholders.
  fs.writeFileSync(
    path.join(data, "prelims.txt"),
    "# Optional prelims paper. Leave blank if unused.\n# Copy format from questions.template.txt if needed.\n",
  );
  fs.writeFileSync(
    path.join(data, "rules.txt"),
    "# Optional rules text shown in the host UI.\n# Replace with your event rules.\n",
  );

  // Remove any packaged event logo files that may have been copied.
  for (const name of fs.readdirSync(data)) {
    if (/\.(png|jpe?g|gif|webp)$/i.test(name)) {
      fs.unlinkSync(path.join(data, name));
    }
  }

  // Never ship event media (videos/images can be gigabytes). Keep empty folders + notes.
  const mediaRoot = path.join(appDir, "media");
  fs.rmSync(mediaRoot, { recursive: true, force: true });
  for (const sub of ["audio", "images", "video"]) {
    const dir = path.join(mediaRoot, sub);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
      path.join(dir, `put-${sub === "images" ? "images" : sub === "audio" ? "audio-clips" : "video-clips"}-here.txt`),
      `Put ${sub} files here for media rounds.\n`,
    );
  }

  writePack(appDir);
}

if (!fs.existsSync(path.join(quizRoot, "package.json"))) {
  console.error("Quiz project not found at " + quizRoot);
  process.exit(1);
}

const skipBuild = process.env.SKIP_QUIZ_BUILD === "1";
if (!skipBuild) {
  console.log("Building quiz package in " + quizRoot);
  execFileSync("npm", ["run", "build"], { cwd: quizRoot, stdio: "inherit", shell: true });
} else {
  console.log("Skipping quiz build (SKIP_QUIZ_BUILD=1)");
}

if (!fs.existsSync(quizDist)) {
  console.error("Expected quiz build output at " + quizDist);
  process.exit(1);
}

fs.rmSync(path.dirname(appOut), { recursive: true, force: true });
fs.mkdirSync(path.dirname(appOut), { recursive: true });
fs.cpSync(quizDist, appOut, {
  recursive: true,
  filter: (src) => !src.replace(/\\/g, "/").includes("/media/"),
});
sanitizeApp(appOut);

if (fs.existsSync(zipOut)) fs.rmSync(zipOut);
execFileSync(
  "powershell",
  [
    "-NoProfile",
    "-Command",
    "Compress-Archive -Path '" +
      appOut.replace(/'/g, "''") +
      "\\*' -DestinationPath '" +
      zipOut.replace(/'/g, "''") +
      "' -Force",
  ],
  { stdio: "inherit" },
);

console.log("Wrote " + path.relative(siteRoot, appOut));
console.log("Wrote " + path.relative(siteRoot, zipOut));
