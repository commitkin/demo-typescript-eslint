type Values = 'always' | 'in-intersections' | 'in-unions' | 'in-unions-and-intersections' | 'never';
export type Options = [
    {
        allowAliases?: Values;
        allowCallbacks?: 'always' | 'never';
        allowConditionalTypes?: 'always' | 'never';
        allowConstructors?: 'always' | 'never';
        allowGenerics?: 'always' | 'never';
        allowLiterals?: Values;
        allowMappedTypes?: Values;
        allowTupleTypes?: Values;
    }
];
export type MessageIds = 'noCompositionAlias' | 'noTypeAlias';
declare const _default: any;
export default _default;
