export type MessageIds = 'angle-bracket' | 'as' | 'never' | 'replaceArrayTypeAssertionWithAnnotation' | 'replaceArrayTypeAssertionWithSatisfies' | 'replaceObjectTypeAssertionWithAnnotation' | 'replaceObjectTypeAssertionWithSatisfies' | 'unexpectedArrayTypeAssertion' | 'unexpectedObjectTypeAssertion';
type OptUnion = {
    assertionStyle: 'angle-bracket' | 'as';
    objectLiteralTypeAssertions?: 'allow' | 'allow-as-parameter' | 'never';
    arrayLiteralTypeAssertions?: 'allow' | 'allow-as-parameter' | 'never';
} | {
    assertionStyle: 'never';
};
export type Options = readonly [OptUnion];
declare const _default: any;
export default _default;
