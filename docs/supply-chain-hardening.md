# Supply-chain hardening

Applied for this repository.

- `.npmrc`: `ignore-scripts=true`.
- CI: `npm ci --ignore-scripts`.
- `package-lock.json` is committed; CI uses `npm ci`, which requires lockfile/package agreement.
- `npm audit fix` was applied without `--force`; `npm audit` reports zero vulnerabilities.

Applied for this machine.

- npm `ignore-scripts=true`.
- pnpm `ignoreScripts=true`.
- pnpm `minimumReleaseAge=4320` minutes (3 days).

Notes.

- pnpm `minimumReleaseAge` is in **minutes**. Use `4320` for 3 days or `10080` for 7 days. `minimumReleaseAgeExclude` can allow named packages when a release is trusted.
- Check current npm/pnpm release-age support before adding `min-release-age`; older npm versions do not support it.
- If a trusted package genuinely needs lifecycle scripts, prefer an explicit per-package allowlist or run `npm rebuild <package>` / pnpm `allowBuilds` for that package after review. Re-enabling scripts runs package-provided code.
- Use prebuilt wheels for pip when available: `pip install --only-binary :all:`. Use committed lockfiles and verified hashes, e.g. `pip install --require-hashes -r requirements.txt`, plus `poetry.lock`. No pip installation exists on this machine.
- Frozen lockfile commands: `npm ci`, `pnpm install --frozen-lockfile`, `yarn install --immutable`. Never commit or merge lockfile changes without reviewing which packages changed and why.
