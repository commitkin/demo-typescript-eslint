export type Options = [
    {
        ignoreArrowShorthand?: boolean;
        ignoreVoidOperator?: boolean;
        ignoreVoidReturningFunctions?: boolean;
    }
];
export type MessageId = 'invalidVoidExpr' | 'invalidVoidExprArrow' | 'invalidVoidExprArrowWrapVoid' | 'invalidVoidExprReturn' | 'invalidVoidExprReturnLast' | 'invalidVoidExprReturnWrapVoid' | 'invalidVoidExprWrapVoid' | 'voidExprWrapVoid';
declare const _default: any;
export default _default;
