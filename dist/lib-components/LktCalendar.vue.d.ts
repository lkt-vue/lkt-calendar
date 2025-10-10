import { CalendarConfig } from 'lkt-vue-kernel';
declare const _default: import("vue").DefineComponent<CalendarConfig, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (...args: any[]) => void;
}, string, import("vue").PublicProps, Readonly<CalendarConfig> & Readonly<{
    "onUpdate:modelValue"?: ((...args: any[]) => any) | undefined;
}>, {
    disabled: boolean | import("lkt-vue-kernel").CalendarDisabledConfig;
    modelValue: Date;
    items: Array<import("lkt-vue-kernel").CalendarItemConfig>;
    navigation: import("lkt-vue-kernel").CalendarNavigationConfig;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
