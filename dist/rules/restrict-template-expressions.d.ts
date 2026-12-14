import type { TypeOrValueSpecifier } from '../util';
declare const optionTesters: {
    type: "Array" | "RegExp" | "Boolean" | "Number" | "Any" | "Nullish" | "Never";
    option: "allowAny" | "allowBoolean" | "allowNullish" | "allowRegExp" | "allowArray" | "allowNumber" | "allowNever";
    tester: any;
}[];
export type Options = [
    {
        allow?: TypeOrValueSpecifier[];
    } & Partial<Record<(typeof optionTesters)[number]['option'], boolean>>
];
export type MessageId = 'invalidType';
declare const _default: any;
export default _default;
