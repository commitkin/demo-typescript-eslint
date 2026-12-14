type Types = Record<string, boolean | string | {
    fixWith?: string;
    message: string;
    suggest?: readonly string[];
} | null>;
export type Options = [
    {
        types?: Types;
    }
];
export type MessageIds = 'bannedTypeMessage' | 'bannedTypeReplacement';
declare const _default: any;
export default _default;
