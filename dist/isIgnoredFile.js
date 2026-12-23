import path from "node:path";
import { matchesFilePattern } from "./patternMatcher.js";
/**
 * Whether a file matches `ignoreFilePatterns`. Patterns match the path relative to the tsconfig directory, so they
 * never match the directories that contain the project.
 */
export function isIgnoredFile(sourceFile, tsConfigDir, ignoreFilePatterns) {
    return matchesFilePattern(path.relative(tsConfigDir, sourceFile.getFilePath()), ignoreFilePatterns);
}
