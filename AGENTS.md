# ts-unused

## Commands and checks

- Install locked dependencies: `just setup`.
- Run static checks and tests: `just check`.
- Run tests: `just test`.
- Build the CLI and library: `just build`.
- Create an installable package commit: `just package-commit` (from a clean revision already on `origin/main`; builds, pushes the files npm would publish to the `package` branch, and prints the SHA). The owner's projects install this package as `github:alexgorbatchev/ts-unused#<sha>`, which needs no npm release. Never rewrite or delete the `package` branch: lockfiles refer to its commits.
