import { type Project } from "typescript/async";
export interface IPropertyRelation {
    property: string;
    file: string;
}
type NativeRelations = Map<string, IPropertyRelation[]>;
type RelationsByName = (name: string) => Promise<NativeRelations>;
/** Indexes explicit inheritance and property value flows once and loads edges on demand. */
export declare function createNativePropertyRelations(project: Project): RelationsByName;
export {};
