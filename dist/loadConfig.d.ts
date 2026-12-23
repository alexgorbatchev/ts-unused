import { type IUnusedConfig } from "./config.js";
/**
 * Loads configuration from the target directory.
 * Missing implicit `unused.config.ts` files use defaults; explicit paths must exist.
 *
 * @param targetDir - The directory to look for the config file
 * @param configPath - Optional explicit path to config file
 * @returns The merged configuration
 */
export declare function loadConfig(targetDir: string, configPath?: string): Promise<Required<IUnusedConfig>>;
/**
 * Synchronous version of loadConfig using the runtime's module loader.
 * Supports Node.js and Bun configurations without top-level await.
 * Missing implicit `unused.config.ts` files use defaults; explicit paths must exist.
 *
 * @param targetDir - The directory to look for the config file
 * @param configPath - Optional explicit path to config file
 * @returns The merged configuration
 */
export declare function loadConfigSync(targetDir: string, configPath?: string): Required<IUnusedConfig>;
