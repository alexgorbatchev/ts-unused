import { type FunctionDeclaration } from "typescript/ast";
import type { Checker } from "typescript/async";
import type { ISourceEdit } from "./sourceEdits.js";
export declare function planReturnTypeEdit(checker: Checker, declaration: FunctionDeclaration, removed: ReadonlySet<string>): Promise<ISourceEdit | undefined>;
