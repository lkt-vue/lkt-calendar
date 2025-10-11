import { defineComponent as $, computed as _, resolveComponent as S, createBlock as w, openBlock as s, normalizeProps as g, guardReactiveProps as m, unref as le, withCtx as ne, createElementVNode as V, normalizeClass as ue, createElementBlock as D, createCommentVNode as L, toDisplayString as re, Fragment as x, renderList as F, mergeProps as N, ref as y, watch as P, nextTick as ie, createVNode as b } from "vue";
import { isDate as A, date as c } from "lkt-date-tools";
import { ButtonType as O, CalendarNavBarElements as k, FieldType as I } from "lkt-vue-kernel";
const oe = { class: "lkt-calendar--day--content" }, se = {
  key: 0,
  class: "lkt-calendar--day--indicators"
}, f = /* @__PURE__ */ $({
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
  setup(v, { emit: W }) {
    const o = v, n = W, T = _(() => {
      let e = [];
      return o.isToday && e.push("is-today"), o.isPicked && e.push("is-picked"), o.isDisabled && e.push("is-disabled"), (o.isPrevMonth || o.isNextMonth) && e.push("lkt-calendar--filling-day"), o.isDayOfWeek && e.push("lkt-calendar--week-day"), e.join(" ");
    }), u = _(() => {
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
    }), B = (e) => {
      o.isDisabled || n("click", o.day);
    };
    return (e, r) => {
      const a = S("lkt-dot"), C = S("lkt-button");
      return s(), w(C, g(m({
        type: le(O).InvisibleWrapper,
        class: "lkt-calendar--day-wrapper",
        events: {
          click: B
        }
      })), {
        default: ne(() => [
          V("div", {
            class: ue(`lkt-calendar--day ${T.value}`)
          }, [
            V("div", oe, re(u.value), 1),
            v.events.length > 0 ? (s(), D("div", se, [
              (s(!0), D(x, null, F(v.events, (p) => (s(), w(a, N({ ref_for: !0 }, {
                ...p.dot
              }), null, 16))), 256))
            ])) : L("", !0)
          ], 2)
        ]),
        _: 1
      }, 16);
    };
  }
}), de = { class: "lkt-calendar" }, ve = { class: "calendar" }, ce = { class: "lkt-calendar--header-grid lkt-grid-7" }, fe = {
  key: 0,
  class: "lkt-calendar--day-grid lkt-flex-rows-7"
}, pe = /* @__PURE__ */ $({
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
  setup(v, { emit: W }) {
    const o = W, n = v, T = y(n.items), u = y(n.modelValue);
    P(() => n.modelValue, (t) => u.value = t, { deep: !0 }), P(u, (t) => o("update:modelValue", t), { deep: !0 });
    const B = y(/* @__PURE__ */ new Date()), e = y(/* @__PURE__ */ new Date());
    A(u.value) && typeof u.value < "u" && (e.value = new Date(u.value.getFullYear(), u.value.getMonth(), u.value.getDate()));
    const r = y(e.value.getFullYear()), a = y(e.value.getMonth()), C = y(!1), p = y(c("Y-m", e.value));
    P(C, (t) => {
      t && ie(() => C.value = !1);
    });
    const z = _(() => new Date(r.value, a.value + 1, 0).getDate()), G = _(() => {
      let i = new Date(r.value, a.value, 1).getDay(), d = [];
      for (let l = 0; l < i; ++l) {
        const h = new Date(r.value, a.value - 1, 0 - l);
        d.push(h.getDate());
      }
      return d.reverse();
    }), R = _(() => 6 - new Date(r.value, a.value + 1, 0).getDay()), q = () => {
      a.value += 1, a.value > 11 && (a.value = 0, r.value += 1), e.value.setFullYear(r.value, a.value), e.value = new Date(e.value), p.value = c("Y-m", e.value);
    }, H = () => {
      a.value -= 1, a.value < 0 && (a.value = 11, r.value -= 1), e.value.setFullYear(r.value, a.value), e.value = new Date(e.value), p.value = c("Y-m", e.value);
    }, J = () => {
      e.value = /* @__PURE__ */ new Date(), p.value = c("Y-m", e.value), a.value = e.value.getMonth(), r.value = e.value.getFullYear();
    }, j = () => {
      var t;
      typeof ((t = n.events) == null ? void 0 : t.visibleMonthChanged) == "function" && n.events.visibleMonthChanged({
        visibleDate: e.value
      });
    }, Q = (t) => typeof u.value > "u" || u.value.getFullYear() !== r.value || u.value.getMonth() !== a.value ? !1 : u.value.getDate() === t, U = (t) => typeof B.value > "u" || B.value.getFullYear() !== r.value || B.value.getMonth() !== a.value ? !1 : B.value.getDate() === t, X = (t) => {
      var i, d, l, h, Y;
      if (typeof n.disabled > "u") return !1;
      if (typeof n.disabled == "object") {
        if (((i = n.disabled.days) == null ? void 0 : i.length) > 0 && (d = n.disabled.days) != null && d.includes(t))
          return !0;
        const M = new Date(r.value, a.value, t);
        if (((l = n.disabled.dates) == null ? void 0 : l.length) > 0) {
          const E = c("Y-m-d", M);
          for (let ae in n.disabled.dates)
            if (c("Y-m-d", n.disabled.dates[ae]) === E) return !0;
        }
        if (((h = n.disabled.daysOfWeek) == null ? void 0 : h.length) > 0) {
          const E = M.getDay();
          if ((Y = n.disabled.daysOfWeek) != null && Y.includes(E)) return !0;
        }
      }
      return !1;
    }, Z = (t) => {
      var i, d;
      typeof u.value > "u" ? u.value = new Date(r.value, a.value, t) : ((i = u.value) == null || i.setFullYear(r.value, a.value, t), u.value = new Date(u.value)), typeof ((d = n.events) == null ? void 0 : d.dayPicked) == "function" && n.events.dayPicked({
        pickedDate: u.value,
        items: T.value.filter((l) => c("Y-m-d", l.date) === c("Y-m-d", u.value))
      });
    }, K = (t, i, d) => T.value.filter((l) => {
      var h, Y, M;
      return A(l.date) && ((h = l.date) == null ? void 0 : h.getFullYear()) === d && ((Y = l.date) == null ? void 0 : Y.getMonth()) === i && ((M = l.date) == null ? void 0 : M.getDate()) === t;
    });
    P(r, () => {
      e.value.setFullYear(r.value, a.value), e.value = new Date(e.value), p.value = c("Y-m", e.value), j();
    }, { deep: !0 }), P(a, () => {
      e.value.setFullYear(r.value, a.value), e.value = new Date(e.value), p.value = c("Y-m", e.value), j();
    }, { deep: !0 });
    const ee = _(() => {
      var t;
      return Array.isArray(n.navigation.navBar) && ((t = n.navigation.navBar) == null ? void 0 : t.length) > 0 ? n.navigation.navBar : [
        k.DatePicker,
        k.PrevButton,
        k.NextButton,
        k.GoToCurrent
      ];
    }), te = _(() => ee.value.map((t) => {
      let i = {};
      switch (n.navigation.navBarConfig && (i = typeof n.navigation.navBarConfig[t] == "object" ? n.navigation.navBarConfig[t] : {}), t) {
        case k.PrevButton:
          return {
            tag: "lkt-button",
            props: {
              type: O.Button,
              icon: "lkt-icn-angle-left",
              ...i,
              events: {
                click: H
              }
            }
          };
        case k.NextButton:
          return {
            tag: "lkt-button",
            props: {
              type: O.Button,
              icon: "lkt-icn-angle-right",
              ...i,
              events: {
                click: q
              }
            }
          };
        case k.GoToCurrent:
          return {
            tag: "lkt-button",
            props: {
              type: O.Button,
              icon: "lkt-icn-angle-bottom",
              ...i,
              events: {
                click: J
              }
            }
          };
        case k.DatePicker:
          return {
            tag: "lkt-button",
            props: {
              type: O.Tooltip,
              ...i,
              text: p.value,
              tooltip: {
                ...typeof (i == null ? void 0 : i.tooltip) == "object" ? i.tooltip : {},
                content: [
                  {
                    tag: "lkt-field",
                    props: {
                      type: I.Number,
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
                      type: I.Select,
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
      const d = S("lkt-polymorphic-element");
      return s(), D("div", de, [
        V("div", ve, [
          V("header", ce, [
            (s(!0), D(x, null, F(te.value, (l) => (s(), w(d, N({ ref_for: !0 }, l), null, 16))), 256))
          ]),
          C.value ? L("", !0) : (s(), D("div", fe, [
            b(f, g(m({ day: 0, isDayOfWeek: !0 })), null, 16),
            b(f, g(m({ day: 1, isDayOfWeek: !0 })), null, 16),
            b(f, g(m({ day: 2, isDayOfWeek: !0 })), null, 16),
            b(f, g(m({ day: 3, isDayOfWeek: !0 })), null, 16),
            b(f, g(m({ day: 4, isDayOfWeek: !0 })), null, 16),
            b(f, g(m({ day: 5, isDayOfWeek: !0 })), null, 16),
            b(f, g(m({ day: 6, isDayOfWeek: !0 })), null, 16),
            (s(!0), D(x, null, F(G.value, (l) => (s(), w(f, N({ ref_for: !0 }, {
              day: l,
              isPrevMonth: !0,
              navigation: v.navigation
            }), null, 16))), 256)),
            (s(!0), D(x, null, F(z.value, (l) => (s(), w(f, N({ ref_for: !0 }, {
              day: l,
              isPicked: Q(l),
              isToday: U(l),
              isDisabled: X(l),
              events: K(l, a.value, r.value),
              navigation: v.navigation
            }, { onClick: Z }), null, 16))), 256)),
            (s(!0), D(x, null, F(R.value, (l) => (s(), w(f, N({ ref_for: !0 }, {
              day: l,
              isNextMonth: !0,
              navigation: v.navigation
            }), null, 16))), 256))
          ]))
        ])
      ]);
    };
  }
}), me = {
  install: (v, W) => {
    v.component("lkt-calendar", pe);
  }
};
export {
  me as default
};
