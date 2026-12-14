type AccessibilityLevel = 'explicit' | 'no-public' | 'off';
export interface Config {
    accessibility?: AccessibilityLevel;
    ignoredMethodNames?: string[];
    overrides?: {
        accessors?: AccessibilityLevel;
        constructors?: AccessibilityLevel;
        methods?: AccessibilityLevel;
        parameterProperties?: AccessibilityLevel;
        properties?: AccessibilityLevel;
    };
}
export type Options = [Config];
export type MessageIds = 'addExplicitAccessibility' | 'missingAccessibility' | 'unwantedPublicAccessibility';
declare const _default: any;
export default _default;
