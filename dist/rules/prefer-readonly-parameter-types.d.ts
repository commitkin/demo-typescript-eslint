import type { TypeOrValueSpecifier } from '../util';
export type Options = [
    {
        allow?: TypeOrValueSpecifier[];
        checkParameterProperties?: boolean;
        ignoreInferredTypes?: boolean;
        treatMethodsAsReadonly?: boolean;
    }
];
export type MessageIds = 'shouldBeReadonly';
declare const _default: any;
export default _default;
