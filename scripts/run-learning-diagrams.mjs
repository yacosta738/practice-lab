import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { realpathSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = realpathSync(resolve(fileURLToPath(new URL("..", import.meta.url))));
const canonicalContainer = "LEARNING_DIAGRAMS_CANONICAL_CONTAINER";
const image =
	"mcr.microsoft.com/playwright:v1.65.1-noble@sha256:56be08aca06bf736a928da2e3235a3b63ef71ee97313beb18c6019fea791aba4";
const commands = {
	build: ["scripts/build-learning-diagrams.ts"],
	check: ["scripts/build-learning-diagrams.ts", "--check"],
	test: ["node_modules/vitest/vitest.mjs", "run", "tests/unit/learning-diagrams.test.ts"],
};
const packageScripts = {
	build: "diagrams:build",
	check: "diagrams:check",
	test: "test:diagrams",
};
const action = process.argv[2];

function run(command, args, options = {}) {
	const result = spawnSync(command, args, {
		cwd: repositoryRoot,
		stdio: "inherit",
		...options,
	});
	if (result.error) throw result.error;
	return result.status ?? 1;
}

function ensureDockerVolume(name, userId, groupId) {
	const inspection = spawnSync("docker", ["volume", "inspect", name], { stdio: "ignore" });
	if (inspection.error) throw inspection.error;
	if (inspection.status !== 0 && run("docker", ["volume", "create", name]) !== 0) {
		throw new Error(`Could not create Docker volume "${name}".`);
	}
	if (
		run("docker", [
			"run",
			"--rm",
			"--platform=linux/arm64",
			"--user",
			"0:0",
			"--volume",
			`${name}:/cache`,
			"--entrypoint",
			"sh",
			image,
			"-c",
			'set -eu; if [ "$(stat -c \'%u:%g\' /cache)" != "$1:$2" ]; then chown -R "$1:$2" /cache; fi',
			"sh",
			String(userId),
			String(groupId),
		]) !== 0
	) {
		throw new Error(`Could not prepare Docker volume "${name}" for host UID ${userId}:${groupId}.`);
	}
}

function runInsideContainer() {
	const environment = { ...process.env };
	if (action === "test") environment.LEARNING_DIAGRAM_RENDER = "1";
	process.exitCode = run(process.execPath, commands[action], { env: environment });
}

function runInDocker() {
	const userId = process.getuid?.();
	const groupId = process.getgid?.();
	if (userId === undefined || groupId === undefined) {
		throw new Error("Local diagram rendering requires a POSIX host user identity.");
	}
	const volumePrefix = `practice-lab-diagrams-arm64-${createHash("sha256")
		.update(repositoryRoot)
		.digest("hex")
		.slice(0, 12)}`;
	const nodeModulesVolume = `${volumePrefix}-node-modules`;
	const pnpmStoreVolume = `${volumePrefix}-pnpm-store`;
	const pnpmRuntimeVolume = `${volumePrefix}-pnpm-runtime`;
	ensureDockerVolume(nodeModulesVolume, userId, groupId);
	ensureDockerVolume(pnpmStoreVolume, userId, groupId);
	ensureDockerVolume(pnpmRuntimeVolume, userId, groupId);

	const pnpm = "node /pnpm/runtime/node_modules/pnpm/bin/pnpm.mjs";
	const installAndRun = [
		"test -f /pnpm/runtime/node_modules/pnpm/bin/pnpm.mjs || npm install --prefix /pnpm/runtime --ignore-scripts --no-save --no-package-lock --cache /tmp/pnpm-npm-cache pnpm@12.25.1",
		`${pnpm} install --frozen-lockfile --store-dir /pnpm/store`,
		`${pnpm} run ${packageScripts[action]}`,
	].join(" && ");
	const dockerArguments = [
		"run",
		"--rm",
		"--platform=linux/arm64",
		"--user",
		`${userId}:${groupId}`,
		"--volume",
		`${repositoryRoot}:/workspace`,
		"--volume",
		`${nodeModulesVolume}:/workspace/node_modules`,
		"--volume",
		`${pnpmStoreVolume}:/pnpm/store`,
		"--volume",
		`${pnpmRuntimeVolume}:/pnpm/runtime`,
		"--workdir",
		"/workspace",
		"--env",
		`${canonicalContainer}=1`,
		"--env",
		"CI=true",
		"--env",
		"GIT_CONFIG_COUNT=1",
		"--env",
		"GIT_CONFIG_KEY_0=safe.directory",
		"--env",
		"GIT_CONFIG_VALUE_0=/workspace",
	];
	dockerArguments.push(image, "bash", "-lc", installAndRun);
	process.exitCode = run("docker", dockerArguments);
}

try {
	if (!Object.hasOwn(commands, action)) {
		throw new Error("Choose one diagram task: build, check, or test.");
	}
	if (process.env[canonicalContainer] === "1") runInsideContainer();
	else runInDocker();
} catch (error) {
	console.error(error instanceof Error ? error.message : String(error));
	process.exitCode = 1;
}
