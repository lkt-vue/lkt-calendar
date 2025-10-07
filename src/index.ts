/* eslint-disable import/prefer-default-export */
import {default as libComponent} from "./lib-components/LktCalendar.vue";
import {App} from "vue";
import "../styles.css"

const LktCalendar = {
    install: (app: App, options: any) => {
        app.component('lkt-calendar', libComponent);
    },
};

export default LktCalendar;