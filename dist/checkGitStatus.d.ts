/**
 * Check which files have local git changes (modified, staged, or untracked)
 * Note: Checks the entire git repository, not just the working directory
 * @param workingDir - The directory to check git status in (used to find git root)
 * @returns Set of absolute file paths that have local changes
 */
export declare function checkGitStatus(workingDir: string): Set<string>;
