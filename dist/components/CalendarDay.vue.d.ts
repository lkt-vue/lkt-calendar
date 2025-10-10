import { CalendarEventConfig, CalendarNavigationConfig } from "lkt-vue-kernel";
type __VLS_Props = {
    day: number;
    events?: Array<CalendarEventConfig>;
    navigation?: CalendarNavigationConfig;
    isPicked?: boolean;
    isToday?: boolean;
    isDisabled?: boolean;
    isPrevMonth?: boolean;
    isNextMonth?: boolean;
    isDayOfWeek?: boolean;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    click: (...args: any[]) => void;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: ((...args: any[]) => any) | undefined;
}>, {
    events: Array<CalendarEventConfig>;
    navigation: CalendarNavigationConfig;
    isPicked: boolean;
    isToday: boolean;
    isDisabled: boolean;
    isPrevMonth: boolean;
    isNextMonth: boolean;
    isDayOfWeek: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
