const { execFileSync } = require("node:child_process");
const Sentry = require("@sentry/node");

const repository = "https://github.com/deepanshu2711/to-be-deleted.git";

const baseSha = execFileSync(
  "git",
  ["rev-parse", "HEAD"],
  { encoding: "utf8" }
).trim();

Sentry.init({
  dsn: "https://0b188f3175074a25677db9d484c0da87@o4512516328259584.ingest.us.sentry.io/4512531050528768",
  initialScope: {
    tags: {
      repository,
      base_sha: baseSha
    }
  }
});

module.exports = {
  repository,
  baseSha,
  Sentry
};
