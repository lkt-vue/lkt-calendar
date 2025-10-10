<script setup lang="ts">

import {
    ButtonConfig,
    ButtonType,
    CalendarEventConfig,
    CalendarNavigationConfig,
    ClickEventArgs,
    DotConfig
} from "lkt-vue-kernel";
import {computed} from "vue";

const props = withDefaults(defineProps<{
    day: number
    events?: Array<CalendarEventConfig>
    navigation?: CalendarNavigationConfig
    isPicked?: boolean
    isToday?: boolean
    isDisabled?: boolean
    isPrevMonth?: boolean
    isNextMonth?: boolean
    isDayOfWeek?: boolean
}>(), {
    events: () => [],
    navigation: () => ({}),
    isPicked: false,
    isToday: false,
    isDisabled: false,
    isPrevMonth: false,
    isNextMonth: false,
    isDayOfWeek: false,
});

const emit = defineEmits(['click']);

const computedClasses = computed(() => {
        let r = [];
        if (props.isToday) r.push('is-today');
        if (props.isPicked) r.push('is-picked');
        if (props.isDisabled) r.push('is-disabled');
        if (props.isPrevMonth || props.isNextMonth) r.push('lkt-calendar--filling-day');
        if (props.isDayOfWeek) r.push('lkt-calendar--week-day');

        return r.join(' ');
    }),
    computedText = computed(() => {
        if (props.isDayOfWeek) {
            switch (props.day) {
                case 0:
                    return 'Su';
                case 1:
                    return 'Mo';
                case 2:
                    return 'Tu';
                case 3:
                    return 'We';
                case 4:
                    return 'Th';
                case 5:
                    return 'Fr';
                case 6:
                    return 'Sa';
            }
        }

        if (props.isPrevMonth && props.navigation.hidePrevPreview) return '';
        if (props.isNextMonth && props.navigation.hideNextPreview) return '';

        return props.day.toString();
    });

const onClick = (data: ClickEventArgs) => {
    if (!props.isDisabled) {
        emit('click', props.day)
    }
}
</script>

<template>
        <lkt-button
        v-bind="<ButtonConfig>{
            type: ButtonType.InvisibleWrapper,
            class: `lkt-calendar--day-wrapper`,
            events: {
                click: onClick
            }
        }"
    >
        <div :class="`lkt-calendar--day ${computedClasses}`">
            <div class="lkt-calendar--day--content">
                {{computedText}}
            </div>
            <div class="lkt-calendar--day--indicators"
                 v-if="events.length > 0">
                <lkt-dot
                    v-for="event in events"
                    v-bind="<DotConfig>{
                        ...event.dot
                    }"
                />
            </div>
        </div>
    </lkt-button>
</template>