import type { TypeOrValueSpecifier } from '../util';
export type Options = [
    {
        allowForKnownSafeCalls?: TypeOrValueSpecifier[];
        allowForKnownSafePromises?: TypeOrValueSpecifier[];
        checkThenables?: boolean;
        ignoreIIFE?: boolean;
        ignoreVoid?: boolean;
    }
];
export type MessageId = 'floating' | 'floatingFixAwait' | 'floatingFixVoid' | 'floatingPromiseArray' | 'floatingPromiseArrayVoid' | 'floatingUselessRejectionHandler' | 'floatingUselessRejectionHandlerVoid' | 'floatingVoid';
declare const _default: any;
export default _default;
