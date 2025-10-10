import { defineComponent as I, computed as b, resolveComponent as V, createBlock as B, openBlock as s, normalizeProps as g, guardReactiveProps as m, unref as ae, withCtx as le, createElementVNode as W, normalizeClass as ne, createElementBlock as D, createCommentVNode as $, toDisplayString as ue, Fragment as Y, renderList as M, mergeProps as P, ref as y, watch as C, nextTick as re, createVNode as h } from "vue";
import { isDate as ie, date as c } from "lkt-date-tools";
import { ButtonType as x, CalendarNavBarElements as k, FieldType as A } from "lkt-vue-kernel";
const oe = { class: "lkt-calendar--day--content" }, se = {
  key: 0,
  class: "lkt-calendar--day--indicators"
}, f = /* @__PURE__ */ I({
  __name: "CalendarDay",
  props: {
    day: {},
    events: { default: () => [] },
    navigation: { default: () => ({}) },
    isPicked: { type: Boolean, default: !1 },
    isToday: { type: Boolean, default: !1 },
    isDisabled: { type: Boolean, default: !1 },
    isPrevMonth: { type: Boolean, default: !1 },
    isNextMonth: { type: Boolean, default: !1 },
    isDayOfWeek: { type: Boolean, default: !1 }
  },
  emits: ["click"],
  setup(d, { emit: F }) {
    const o = d, l = F, N = b(() => {
      let e = [];
      return o.isToday && e.push("is-today"), o.isPicked && e.push("is-picked"), o.isDisabled && e.push("is-disabled"), (o.isPrevMonth || o.isNextMonth) && e.push("lkt-calendar--filling-day"), o.isDayOfWeek && e.push("lkt-calendar--week-day"), e.join(" ");
    }), u = b(() => {
      if (o.isDayOfWeek)
        switch (o.day) {
          case 0:
            return "Su";
          case 1:
            return "Mo";
          case 2:
            return "Tu";
          case 3:
            return "We";
          case 4:
            return "Th";
          case 5:
            return "Fr";
          case 6:
            return "Sa";
        }
      return o.isPrevMonth && o.navigation.hidePrevPreview || o.isNextMonth && o.navigation.hideNextPreview ? "" : o.day.toString();
    }), _ = (e) => {
      o.isDisabled || l("click", o.day);
    };
    return (e, r) => {
      const a = V("lkt-dot"), w = V("lkt-button");
      return s(), B(w, g(m({
        type: ae(x).InvisibleWrapper,
        class: "lkt-calendar--day-wrapper",
        events: {
          click: _
        }
      })), {
        default: le(() => [
          W("div", {
            class: ne(`lkt-calendar--day ${N.value}`)
          }, [
            W("div", oe, ue(u.value), 1),
            d.events.length > 0 ? (s(), D("div", se, [
              (s(!0), D(Y, null, M(d.events, (p) => (s(), B(a, P({ ref_for: !0 }, {
                ...p.dot
              }), null, 16))), 256))
            ])) : $("", !0)
          ], 2)
        ]),
        _: 1
      }, 16);
    };
  }
}), ve = { class: "lkt-calendar" }, de = { class: "calendar" }, ce = { class: "lkt-calendar--header-grid lkt-grid-7" }, fe = {
  key: 0,
  class: "lkt-calendar--day-grid lkt-flex-rows-7"
}, pe = /* @__PURE__ */ I({
  __name: "LktCalendar",
  props: {
    modelValue: { default: void 0 },
    items: { default: () => [] },
    disabled: { type: [Boolean, Object], default: !1 },
    navigation: { default: () => ({}) },
    events: {}
  },
  emits: [
    "update:modelValue"
  ],
  setup(d, { emit: F }) {
    const o = F, l = d, N = y(l.items), u = y(l.modelValue);
    C(() => l.modelValue, (t) => u.value = t, { deep: !0 }), C(u, (t) => o("update:modelValue", t), { deep: !0 });
    const _ = y(/* @__PURE__ */ new Date()), e = y(/* @__PURE__ */ new Date());
    ie(u.value) && typeof u.value < "u" && (e.value = new Date(u.value.getFullYear(), u.value.getMonth(), u.value.getDate()));
    const r = y(e.value.getFullYear()), a = y(e.value.getMonth()), w = y(!1), p = y(c("Y-m", e.value));
    C(w, (t) => {
      t && re(() => w.value = !1);
    });
    const L = b(() => new Date(r.value, a.value + 1, 0).getDate()), z = b(() => {
      let i = new Date(r.value, a.value, 1).getDay(), v = [];
      for (let n = 0; n < i; ++n) {
        const O = new Date(r.value, a.value - 1, 0 - n);
        v.push(O.getDate());
      }
      return v.reverse();
    }), G = b(() => 6 - new Date(r.value, a.value + 1, 0).getDay()), R = () => {
      a.value += 1, a.value > 11 && (a.value = 0, r.value += 1), e.value.setFullYear(r.value, a.value), e.value = new Date(e.value), p.value = c("Y-m", e.value);
    }, q = () => {
      a.value -= 1, a.value < 0 && (a.value = 11, r.value -= 1), e.value.setFullYear(r.value, a.value), e.value = new Date(e.value), p.value = c("Y-m", e.value);
    }, H = () => {
      e.value = /* @__PURE__ */ new Date(), p.value = c("Y-m", e.value), a.value = e.value.getMonth(), r.value = e.value.getFullYear();
    }, E = () => {
      var t;
      typeof ((t = l.events) == null ? void 0 : t.visibleMonthChanged) == "function" && l.events.visibleMonthChanged({
        visibleDate: e.value
      });
    }, J = (t) => typeof u.value > "u" || u.value.getFullYear() !== r.value || u.value.getMonth() !== a.value ? !1 : u.value.getDate() === t, Q = (t) => typeof _.value > "u" || _.value.getFullYear() !== r.value || _.value.getMonth() !== a.value ? !1 : _.value.getDate() === t, U = (t) => {
      var i, v, n, O, S;
      if (typeof l.disabled > "u") return !1;
      if (typeof l.disabled == "object") {
        if (((i = l.disabled.days) == null ? void 0 : i.length) > 0 && (v = l.disabled.days) != null && v.includes(t))
          return !0;
        const j = new Date(r.value, a.value, t);
        if (((n = l.disabled.dates) == null ? void 0 : n.length) > 0) {
          const T = c("Y-m-d", j);
          for (let te in l.disabled.dates)
            if (c("Y-m-d", l.disabled.dates[te]) === T) return !0;
        }
        if (((O = l.disabled.daysOfWeek) == null ? void 0 : O.length) > 0) {
          const T = j.getDay();
          if ((S = l.disabled.daysOfWeek) != null && S.includes(T)) return !0;
        }
      }
      return !1;
    }, X = (t) => {
      var i, v;
      typeof u.value > "u" ? u.value = new Date(r.value, a.value, t) : ((i = u.value) == null || i.setFullYear(r.value, a.value, t), u.value = new Date(u.value)), typeof ((v = l.events) == null ? void 0 : v.dayPicked) == "function" && l.events.dayPicked({
        pickedDate: u.value,
        items: N.value.filter((n) => c("Y-m-d", n.date) === c("Y-m-d", u.value))
      });
    }, Z = (t, i, v) => N.value.filter((n) => n.date.getFullYear() === v && n.date.getMonth() === i && n.date.getDate() === t);
    C(r, () => {
      e.value.setFullYear(r.value, a.value), e.value = new Date(e.value), p.value = c("Y-m", e.value), E();
    }, { deep: !0 }), C(a, () => {
      e.value.setFullYear(r.value, a.value), e.value = new Date(e.value), p.value = c("Y-m", e.value), E();
    }, { deep: !0 });
    const K = b(() => {
      var t;
      return Array.isArray(l.navigation.navBar) && ((t = l.navigation.navBar) == null ? void 0 : t.length) > 0 ? l.navigation.navBar : [
        k.DatePicker,
        k.PrevButton,
        k.NextButton,
        k.GoToCurrent
      ];
    }), ee = b(() => K.value.map((t) => {
      let i = {};
      switch (l.navigation.navBarConfig && (i = typeof l.navigation.navBarConfig[t] == "object" ? l.navigation.navBarConfig[t] : {}), t) {
        case k.PrevButton:
          return {
            tag: "lkt-button",
            props: {
              type: x.Button,
              icon: "lkt-icn-angle-left",
              ...i,
              events: {
                click: q
              }
            }
          };
        case k.NextButton:
          return {
            tag: "lkt-button",
            props: {
              type: x.Button,
              icon: "lkt-icn-angle-right",
              ...i,
              events: {
                click: R
              }
            }
          };
        case k.GoToCurrent:
          return {
            tag: "lkt-button",
            props: {
              type: x.Button,
              icon: "lkt-icn-angle-bottom",
              ...i,
              events: {
                click: H
              }
            }
          };
        case k.DatePicker:
          return {
            tag: "lkt-button",
            props: {
              type: x.Tooltip,
              ...i,
              text: p.value,
              tooltip: {
                ...typeof (i == null ? void 0 : i.tooltip) == "object" ? i.tooltip : {},
                content: [
                  {
                    tag: "lkt-field",
                    props: {
                      type: A.Number,
                      label: "Year",
                      canStep: !0
                    },
                    vModels: {
                      modelValue: r
                    }
                  },
                  {
                    tag: "lkt-field",
                    props: {
                      type: A.Select,
                      label: "Month",
                      options: [
                        { value: 0, label: "1" },
                        { value: 1, label: "2" },
                        { value: 2, label: "3" },
                        { value: 3, label: "4" },
                        { value: 4, label: "5" },
                        { value: 5, label: "6" },
                        { value: 6, label: "7" },
                        { value: 7, label: "8" },
                        { value: 8, label: "9" },
                        { value: 9, label: "10" },
                        { value: 10, label: "11" },
                        { value: 11, label: "12" }
                      ]
                    },
                    vModels: {
                      modelValue: a
                    }
                  }
                ]
              }
            }
          };
      }
    }));
    return (t, i) => {
      const v = V("lkt-polymorphic-element");
      return s(), D("div", ve, [
        W("div", de, [
          W("header", ce, [
            (s(!0), D(Y, null, M(ee.value, (n) => (s(), B(v, P({ ref_for: !0 }, n), null, 16))), 256))
          ]),
          w.value ? $("", !0) : (s(), D("div", fe, [
            h(f, g(m({ day: 0, isDayOfWeek: !0 })), null, 16),
            h(f, g(m({ day: 1, isDayOfWeek: !0 })), null, 16),
            h(f, g(m({ day: 2, isDayOfWeek: !0 })), null, 16),
            h(f, g(m({ day: 3, isDayOfWeek: !0 })), null, 16),
            h(f, g(m({ day: 4, isDayOfWeek: !0 })), null, 16),
            h(f, g(m({ day: 5, isDayOfWeek: !0 })), null, 16),
            h(f, g(m({ day: 6, isDayOfWeek: !0 })), null, 16),
            (s(!0), D(Y, null, M(z.value, (n) => (s(), B(f, P({ ref_for: !0 }, {
              day: n,
              isPrevMonth: !0,
              navigation: d.navigation
            }), null, 16))), 256)),
            (s(!0), D(Y, null, M(L.value, (n) => (s(), B(f, P({ ref_for: !0 }, {
              day: n,
              isPicked: J(n),
              isToday: Q(n),
              isDisabled: U(n),
              events: Z(n, a.value, r.value),
              navigation: d.navigation
            }, { onClick: X }), null, 16))), 256)),
            (s(!0), D(Y, null, M(G.value, (n) => (s(), B(f, P({ ref_for: !0 }, {
              day: n,
              isNextMonth: !0,
              navigation: d.navigation
            }), null, 16))), 256))
          ]))
        ])
      ]);
    };
  }
}), me = {
  install: (d, F) => {
    d.component("lkt-calendar", pe);
  }
};
export {
  me as default
};
