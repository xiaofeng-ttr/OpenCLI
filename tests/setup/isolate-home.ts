import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Isolate the user's real home directory before any test imports run.
// OpenCLI resolves its user directories through os.homedir(), which follows
// USERPROFILE on Windows and HOME elsewhere, so redirecting those variables
// keeps plugin/lock-file tests away from the developer's real ~/.opencli.
const sandboxHome = fs.mkdtempSync(path.join(os.tmpdir(), 'opencli-test-home-'));
process.env.USERPROFILE = sandboxHome;
process.env.HOME = sandboxHome;

// Tests frequently write scratch files to os.tmpdir(); pointing TEMP/TMP at a
// per-run directory keeps the platform temp folder clean as well.
const sandboxTemp = fs.mkdtempSync(path.join(os.tmpdir(), 'opencli-test-temp-'));
process.env.TEMP = sandboxTemp;
process.env.TMP = sandboxTemp;

// Smoke and E2E suites spawn the built CLI as a child process (runCli spreads
// process.env into the child). The variables set above propagate through that
// spread, which keeps subprocess-based suites inside the sandbox as well.
