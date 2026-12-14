export type MessageIds = 'noEnumShadow' | 'noShadow' | 'noShadowGlobal';
export type Options = [
    {
        allow?: string[];
        builtinGlobals?: boolean;
        hoist?: 'all' | 'functions' | 'functions-and-types' | 'never' | 'types';
        ignoreFunctionTypeParameterNameValueShadow?: boolean;
        ignoreOnInitialization?: boolean;
        ignoreTypeValueShadow?: boolean;
    }
];
declare const _default: any;
export default _default;
