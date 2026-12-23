import type { SourceFile } from "typescript/ast";
import { type API, type Project } from "typescript/async";
export declare function resolveConfigPath(tsConfigPath: string): string;
export declare function loadProject(api: API, configPath: string): Promise<{
    project: Project<import("typescript/async").ConfiguredProjectId>;
    [Symbol.asyncDispose]: () => Promise<void>;
}>;
export declare function getProjectFiles(project: Project): Promise<SourceFile[]>;
