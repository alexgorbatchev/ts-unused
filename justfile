set dotenv-load := false
set positional-arguments

default:
    @just --list

# Install the locked development dependencies
setup:
    bun install --frozen-lockfile

# Run the CLI from source
run *args:
    bun src/cli.ts "$@"

run-ai *args:
    AGENT=1 bun src/cli.ts "$@"

fmt:
    just --fmt
    bun fmt --no-script .

fmt-check:
    just --fmt --check
    bun fmt --no-script --check .

lint:
    bun lint --no-script --deny-warnings .

fix: fmt
    bun run typescript-ai-policy fix-semantic src

typecheck:
    bun check --no-script

unused:
    bun src/cli.ts check tsconfig.json

test:
    bun test --timeout 20000

# Validate source without applying fixes or rebuilding the package
check: fmt-check lint typecheck unused test

clean:
    rm -rf dist

build-cli:
    bun build src/cli.ts --outdir dist --target node --external 'typescript/*' --external yargs --minify --sourcemap=external

build-lib *args:
    bun run tsc --project tsconfig.build.json "$@"

build: clean build-cli build-lib

# Push the files npm would publish as a commit on the `package` branch and print its SHA, which apps install by
package-commit: build
    #!/usr/bin/env bash
    set -euo pipefail
    git fetch --quiet origin main
    if [[ -n "$(git status --porcelain)" ]] || ! git merge-base --is-ancestor HEAD origin/main; then
        echo "package-commit: commit the change and push it to main first" >&2
        exit 1
    fi
    git_dir="$(git rev-parse --absolute-git-dir)"
    scratch="$(mktemp -d)"
    trap 'rm -rf "$scratch"' EXIT
    mkdir "$scratch/files"
    npm pack --silent --ignore-scripts --pack-destination "$scratch" >/dev/null
    tar -xzf "$scratch"/*.tgz -C "$scratch/files" --strip-components=1
    # Release tags own the version; the checked-in manifest does not follow them.
    version="$(git describe --tags --abbrev=0 --match 'v*')"
    version="${version#v}"
    (cd "$scratch/files" && npm pkg set version="$version")
    export GIT_INDEX_FILE="$scratch/index"
    git -C "$scratch/files" --git-dir="$git_dir" --work-tree=. add --all --force .
    tree="$(git write-tree)"
    unset GIT_INDEX_FILE
    parent="$(git ls-remote origin refs/heads/package | cut -f1)"
    if [[ -n "$parent" ]]; then
        git fetch --quiet origin package
        if [[ "$(git rev-parse "$parent^{tree}")" == "$tree" ]]; then
            echo "$parent"
            exit 0
        fi
    fi
    message="$version from $(git rev-parse HEAD)"
    commit="$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "$message")"
    git push --quiet origin "$commit:refs/heads/package"
    echo "$commit"

# Exercise the built fix command against the tracked fixture and restore it
sanity-check *args:
    bun run scripts/sanity-check.ts "$@"

pack-check:
    npm pack --dry-run
