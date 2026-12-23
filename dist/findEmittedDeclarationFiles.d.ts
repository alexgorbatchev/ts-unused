import type { SourceFile } from "typescript/ast";
import type { Project } from "typescript/async";
/**
 * Find the declaration files in the project that are build output of its own sources: the files the tsconfig
 * would emit, and declaration files whose declaration map points back to a source file in the program.
 */
export declare function findEmittedDeclarationFiles(project: Project, configPath: string, projectFiles: SourceFile[]): Promise<Set<SourceFile>>;
