<script setup lang="ts">

import {computed, nextTick, ref, watch} from 'vue';
import {date, isDate} from 'lkt-date-tools';
import {
    ButtonConfig,
    ButtonType,
    CalendarConfig,
    CalendarNavBarElements,
    FieldConfig,
    FieldType,
    PolymorphicElementConfig
} from 'lkt-vue-kernel';
import CalendarDay from "../components/CalendarDay.vue";

const emit = defineEmits([
    'update:modelValue'
]);

const props = withDefaults(defineProps<CalendarConfig>(), {
    modelValue: undefined,
    items: () => [],
    navigation: () => ({}),
    disabled: false,
});

const items = ref(props.items);

watch(() => props.items, (v) => {
    items.value = v;
}, {deep: true})

const pickedDate = ref(props.modelValue);
watch(() => props.modelValue, v => pickedDate.value = v, {deep: true});
watch(pickedDate, v => emit('update:modelValue', v), {deep: true});

const today = ref(new Date()),
    visibleDate = ref(new Date());

if (isDate(pickedDate.value) && typeof pickedDate.value !== 'undefined') {
    visibleDate.value = new Date(pickedDate.value.getFullYear(), pickedDate.value.getMonth(), pickedDate.value.getDate());
}
const visibleYear = ref(visibleDate.value.getFullYear()),
    visibleMonth = ref(visibleDate.value.getMonth()),
    refreshing = ref(false),
    visibleText = ref(date('Y-m', visibleDate.value));

watch(refreshing, (v) => {
    if (v) nextTick(() => refreshing.value = false);
})

const computedNumberOfDays = computed(() => {
        const lastDay = new Date(visibleYear.value, visibleMonth.value + 1, 0);
        return lastDay.getDate();
    }),
    computedEmptySpacesAtBeginning = computed(() => {
        const firstDay = new Date(visibleYear.value, visibleMonth.value, 1);
        let limit = firstDay.getDay();
        let r = [];
        for (let k = 0; k < limit; ++k) {
            const lastDay = new Date(visibleYear.value, visibleMonth.value - 1, (0 - k));
            r.push(lastDay.getDate());
        }
        return r.reverse();
    }),
    computedEmptySpacesAtEnd = computed(() => {
        const lastDay = new Date(visibleYear.value, visibleMonth.value + 1, 0);
        return 6 - lastDay.getDay();
    });

const onClickNext = () => {
        visibleMonth.value += 1;
        if (visibleMonth.value > 11) {
            visibleMonth.value = 0;
            visibleYear.value += 1;
        }

        visibleDate.value.setFullYear(visibleYear.value, visibleMonth.value);
        visibleDate.value = new Date(visibleDate.value);
        visibleText.value = date('Y-m', visibleDate.value);
    },
    onClickPrev = () => {
        visibleMonth.value -= 1;
        if (visibleMonth.value < 0) {
            visibleMonth.value = 11;
            visibleYear.value -= 1;
        }

        visibleDate.value.setFullYear(visibleYear.value, visibleMonth.value);
        visibleDate.value = new Date(visibleDate.value);
        visibleText.value = date('Y-m', visibleDate.value);
    },
    onClickCurrent = () => {
        visibleDate.value = new Date();
        visibleText.value = date('Y-m', visibleDate.value);
        visibleMonth.value = visibleDate.value.getMonth();
        visibleYear.value = visibleDate.value.getFullYear();
    },
    onVisibleMonthChanged = () => {
        if (typeof props.events?.visibleMonthChanged === 'function') {
            props.events.visibleMonthChanged({
                visibleDate: visibleDate.value,
            });
        }
    },
    dayIsPicked = (day: number) => {
        if (typeof pickedDate.value === 'undefined') return false;
        if (pickedDate.value.getFullYear() !== visibleYear.value) return false;
        if (pickedDate.value.getMonth() !== visibleMonth.value) return false;
        return pickedDate.value.getDate() === day;
    },
    dayIsToday = (day: number) => {
        if (typeof today.value === 'undefined') return false;
        if (today.value.getFullYear() !== visibleYear.value) return false;
        if (today.value.getMonth() !== visibleMonth.value) return false;
        return today.value.getDate() === day;
    },
    dayIsDisabled = (day: number) => {
        if (typeof props.disabled === 'undefined') return false;
        if (typeof props.disabled === 'object') {

            if (props.disabled.days?.length > 0) {
                if (props.disabled.days?.includes(day)) return true;
            }

            const dateObj = new Date(visibleYear.value, visibleMonth.value, day);

            if (props.disabled.dates?.length > 0) {
                const lookingForDate = date('Y-m-d', dateObj);
                for (let k in props.disabled.dates) {
                    if (date('Y-m-d', props.disabled.dates[k]) === lookingForDate) return true;
                }
            }

            if (props.disabled.daysOfWeek?.length > 0) {
                const lookingForDayOfWeek = dateObj.getDay();
                if (props.disabled.daysOfWeek?.includes(lookingForDayOfWeek)) return true;
            }
        }

        return false;
    },
    onClickDay = (day: number) => {
        if (typeof pickedDate.value === 'undefined') {
            pickedDate.value = new Date(visibleYear.value, visibleMonth.value, day);
        } else {
            pickedDate.value?.setFullYear(visibleYear.value, visibleMonth.value, day);
            pickedDate.value = new Date(pickedDate.value);
        }

        if (typeof props.events?.dayPicked === 'function') {
            props.events.dayPicked({
                pickedDate: pickedDate.value,
                items: items.value.filter((item) => {
                    return date('Y-m-d', item.date) === date('Y-m-d', pickedDate.value);
                })
            });
        }
    },
    getDayEvents = (day: number, month: number, year: number) => {
        return items.value.filter(event => {
            return isDate(event.date)
                && event.date?.getFullYear() === year
                && event.date?.getMonth() === month
                && event.date?.getDate() === day;
        })
    };

watch(visibleYear, () => {

    visibleDate.value.setFullYear(visibleYear.value, visibleMonth.value);
    visibleDate.value = new Date(visibleDate.value);
    visibleText.value = date('Y-m', visibleDate.value);
    onVisibleMonthChanged();
}, {deep: true});

watch(visibleMonth, () => {

    visibleDate.value.setFullYear(visibleYear.value, visibleMonth.value);
    visibleDate.value = new Date(visibleDate.value);
    visibleText.value = date('Y-m', visibleDate.value);
    onVisibleMonthChanged();
}, {deep: true});

const computedNavBar = computed((): Array<CalendarNavBarElements> => {
        if (Array.isArray(props.navigation.navBar) && props.navigation.navBar?.length > 0) return props.navigation.navBar;

        return [
            CalendarNavBarElements.DatePicker,
            CalendarNavBarElements.PrevButton,
            CalendarNavBarElements.NextButton,
            CalendarNavBarElements.GoToCurrent,
        ];
    }),
    computedNavBarElements = computed((): Array<PolymorphicElementConfig> => {
        return computedNavBar.value.map(elementKey => {

            let givenConfig = {};

            if (props.navigation.navBarConfig) {
                givenConfig = typeof props.navigation.navBarConfig[elementKey] === 'object'
                    ? props.navigation.navBarConfig[elementKey]
                    : {};
            }

            switch (elementKey) {
                case CalendarNavBarElements.PrevButton:
                    return <PolymorphicElementConfig>{
                        tag: 'lkt-button',
                        props: <ButtonConfig>{
                            type: ButtonType.Button,
                            icon: 'lkt-icn-angle-left',
                            ...givenConfig,
                            events: {
                                click: onClickPrev
                            }
                        }
                    };

                case CalendarNavBarElements.NextButton:
                    return <PolymorphicElementConfig>{
                        tag: 'lkt-button',
                        props: <ButtonConfig>{
                            type: ButtonType.Button,
                            icon: 'lkt-icn-angle-right',
                            ...givenConfig,
                            events: {
                                click: onClickNext
                            },
                        }
                    };

                case CalendarNavBarElements.GoToCurrent:
                    return <PolymorphicElementConfig>{
                        tag: 'lkt-button',
                        props: <ButtonConfig>{
                            type: ButtonType.Button,
                            icon: 'lkt-icn-angle-bottom',
                            ...givenConfig,
                            events: {
                                click: onClickCurrent
                            },
                        }
                    };

                case CalendarNavBarElements.DatePicker:
                    return <PolymorphicElementConfig>{
                        tag: 'lkt-button',
                        props: <ButtonConfig>{
                            type: ButtonType.Tooltip,
                            ...givenConfig,
                            text: visibleText.value,
                            tooltip: {
                                ...typeof givenConfig?.tooltip === 'object' ? givenConfig.tooltip : {},
                                content: [
                                    {
                                        tag: 'lkt-field',
                                        props: <FieldConfig>{
                                            type: FieldType.Number,
                                            label: 'Year',
                                            canStep: true,
                                        },
                                        vModels: {
                                            modelValue: visibleYear,
                                        }
                                    },
                                    {
                                        tag: 'lkt-field',
                                        props: <FieldConfig>{
                                            type: FieldType.Select,
                                            label: 'Month',
                                            options: [
                                                {value: 0, label: '1'},
                                                {value: 1, label: '2'},
                                                {value: 2, label: '3'},
                                                {value: 3, label: '4'},
                                                {value: 4, label: '5'},
                                                {value: 5, label: '6'},
                                                {value: 6, label: '7'},
                                                {value: 7, label: '8'},
                                                {value: 8, label: '9'},
                                                {value: 9, label: '10'},
                                                {value: 10, label: '11'},
                                                {value: 11, label: '12'},
                                            ]
                                        },
                                        vModels: {
                                            modelValue: visibleMonth,
                                        }
                                    },
                                ]
                            }
                        }
                    };




            }
        })
    })

</script>

<template>
    <div class="lkt-calendar">
        <div class="calendar">
            <header class="lkt-calendar--header-grid lkt-grid-7">
                <lkt-polymorphic-element
                    v-for="element in computedNavBarElements"
                    v-bind="element"
                />
            </header>

            <div class="lkt-calendar--day-grid lkt-flex-rows-7" v-if="!refreshing">

                <calendar-day v-bind="{day: 0,isDayOfWeek: true}"/>
                <calendar-day v-bind="{day: 1,isDayOfWeek: true}"/>
                <calendar-day v-bind="{day: 2,isDayOfWeek: true}"/>
                <calendar-day v-bind="{day: 3,isDayOfWeek: true}"/>
                <calendar-day v-bind="{day: 4,isDayOfWeek: true}"/>
                <calendar-day v-bind="{day: 5,isDayOfWeek: true}"/>
                <calendar-day v-bind="{day: 6,isDayOfWeek: true}"/>

                <calendar-day
                    v-for="day in computedEmptySpacesAtBeginning"
                    v-bind="{
                        day: day,
                        isPrevMonth: true,
                        navigation,
                    }"
                />
                <calendar-day
                    v-for="day in computedNumberOfDays"
                    v-bind="{
                        day,
                        isPicked: dayIsPicked(day),
                        isToday: dayIsToday(day),
                        isDisabled: dayIsDisabled(day),
                        events: getDayEvents(day, visibleMonth, visibleYear),
                        navigation,
                    }"
                    @click="onClickDay"
                />

                <calendar-day
                    v-for="day in computedEmptySpacesAtEnd"
                    v-bind="{
                        day,
                        isNextMonth: true,
                        navigation,
                    }"
                />
            </div>
        </div>
    </div>
</template>