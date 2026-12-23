import type { Project, SourceFile } from "ts-morph";
/**
 * Find the declaration files in the project that are build output of its own sources: the files the tsconfig
 * would emit, and declaration files whose declaration map points back to a source file in the program.
 */
export declare function findEmittedDeclarationFiles(project: Project, projectFiles: SourceFile[]): Set<SourceFile>;
