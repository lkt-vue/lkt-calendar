import { defineComponent as j, computed as _, resolveComponent as T, createBlock as x, openBlock as i, normalizeProps as c, guardReactiveProps as f, unref as W, withCtx as I, createElementVNode as b, normalizeClass as K, createElementBlock as g, createCommentVNode as L, toDisplayString as ee, Fragment as M, renderList as N, mergeProps as h, ref as m, watch as P, nextTick as te, createVNode as s } from "vue";
import { isDate as ae, date as C } from "lkt-date-tools";
import { ButtonType as F, CalendarNavBarElements as D, FieldType as $ } from "lkt-vue-kernel";
const le = { class: "lkt-calendar--day--content" }, ne = {
  key: 0,
  class: "lkt-calendar--day--indicators"
}, k = /* @__PURE__ */ j({
  __name: "CalendarDay",
  props: {
    day: {},
    events: { default: () => [] },
    navigation: { default: () => ({}) },
    isPicked: { type: Boolean, default: !1 },
    isToday: { type: Boolean, default: !1 },
    isPrevMonth: { type: Boolean, default: !1 },
    isNextMonth: { type: Boolean, default: !1 },
    isDayOfWeek: { type: Boolean, default: !1 }
  },
  emits: ["click"],
  setup(p, { emit: V }) {
    const r = p, v = V, E = _(() => {
      let e = [];
      return r.isToday && e.push("is-today"), r.isPicked && e.push("is-picked"), (r.isPrevMonth || r.isNextMonth) && e.push("lkt-calendar--filling-day"), r.isDayOfWeek && e.push("lkt-calendar--week-day"), e.join(" ");
    }), u = _(() => {
      if (r.isDayOfWeek)
        switch (r.day) {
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
      return r.isPrevMonth && r.navigation.hidePrevPreview || r.isNextMonth && r.navigation.hideNextPreview ? "" : r.day.toString();
    }), B = (e) => {
      v("click", r.day);
    };
    return (e, l) => {
      const t = T("lkt-dot"), Y = T("lkt-button");
      return i(), x(Y, c(f({
        type: W(F).InvisibleWrapper,
        class: "lkt-calendar--day-wrapper",
        events: {
          click: B
        }
      })), {
        default: I(() => [
          b("div", {
            class: K(`lkt-calendar--day ${E.value}`)
          }, [
            b("div", le, ee(u.value), 1),
            p.events.length > 0 ? (i(), g("div", ne, [
              (i(!0), g(M, null, N(p.events, (y) => (i(), x(t, h({ ref_for: !0 }, {
                ...y.dot
              }), null, 16))), 256))
            ])) : L("", !0)
          ], 2)
        ]),
        _: 1
      }, 16);
    };
  }
}), ue = { class: "lkt-calendar" }, re = { class: "calendar" }, oe = { class: "lkt-calendar--header-grid lkt-grid-7" }, ie = { class: "lkt-calendar--header-text lkt-flex-row" }, se = {
  key: 0,
  class: "lkt-calendar--day-grid lkt-flex-rows-7"
}, ve = /* @__PURE__ */ j({
  __name: "LktCalendar",
  props: {
    modelValue: { default: void 0 },
    events: { default: () => [] },
    disabled: { type: [Boolean, Object], default: !1 },
    navigation: { default: () => ({}) }
  },
  emits: [
    "update:modelValue"
  ],
  setup(p, { emit: V }) {
    const r = V, v = p, E = m(v.events), u = m(v.modelValue);
    P(() => v.modelValue, (a) => u.value = a, { deep: !0 }), P(u, (a) => r("update:modelValue", a), { deep: !0 });
    const B = m(/* @__PURE__ */ new Date()), e = m(/* @__PURE__ */ new Date());
    ae(u.value) && typeof u.value < "u" && (e.value = new Date(u.value.getFullYear(), u.value.getMonth(), u.value.getDate()));
    const l = m(e.value.getFullYear()), t = m(e.value.getMonth()), Y = m(!1), y = m(C("Y-m", e.value));
    P(Y, (a) => {
      a && te(() => Y.value = !1);
    });
    const z = _(() => new Date(l.value, t.value + 1, 0).getDate()), G = _(() => {
      let n = new Date(l.value, t.value, 1).getDay(), w = [];
      for (let d = 0; d < n; ++d) {
        const O = new Date(l.value, t.value - 1, 0 - d);
        w.push(O.getDate());
      }
      return w.reverse();
    }), U = _(() => 6 - new Date(l.value, t.value + 1, 0).getDay()), S = () => {
      t.value > 11 && (t.value = 0, l.value += 1), t.value += 1, e.value.setFullYear(l.value, t.value), e.value = new Date(e.value), y.value = C("Y-m", e.value);
    }, A = () => {
      t.value < 0 && (t.value = 11, l.value -= 1), t.value -= 1, e.value.setFullYear(l.value, t.value), e.value = new Date(e.value), y.value = C("Y-m", e.value);
    }, R = () => {
      e.value = /* @__PURE__ */ new Date(), y.value = C("Y-m", e.value), t.value = e.value.getMonth(), l.value = e.value.getFullYear();
    }, q = (a) => typeof u.value > "u" || u.value.getFullYear() !== l.value || u.value.getMonth() !== t.value ? !1 : u.value.getDate() === a, H = (a) => typeof B.value > "u" || B.value.getFullYear() !== l.value || B.value.getMonth() !== t.value ? !1 : B.value.getDate() === a, J = (a) => {
      var n;
      typeof u.value > "u" ? u.value = new Date(l.value, t.value, a) : ((n = u.value) == null || n.setFullYear(l.value, t.value, a), u.value = new Date(u.value));
    }, Q = (a, n, w) => E.value.filter((d) => d.date.getFullYear() === w && d.date.getMonth() === n && d.date.getDate() === a);
    P(l, () => {
      e.value.setFullYear(l.value, t.value), e.value = new Date(e.value), y.value = C("Y-m", e.value);
    }, { deep: !0 }), P(t, () => {
      e.value.setFullYear(l.value, t.value), e.value = new Date(e.value), y.value = C("Y-m", e.value);
    }, { deep: !0 });
    const X = _(() => {
      var a;
      return Array.isArray(v.navigation.navBar) && ((a = v.navigation.navBar) == null ? void 0 : a.length) > 0 ? v.navigation.navBar : [
        D.PrevButton,
        D.NextButton,
        D.GoToCurrent
      ];
    }), Z = _(() => X.value.map((a) => {
      let n = {};
      switch (v.navigation.navBarConfig && (n = typeof v.navigation.navBarConfig[a] == "object" ? v.navigation.navBarConfig[a] : {}), a) {
        case D.PrevButton:
          return {
            tag: "lkt-button",
            props: {
              type: F.Button,
              icon: "lkt-icn-angle-left",
              ...n,
              events: {
                click: A
              }
            }
          };
        case D.NextButton:
          return {
            tag: "lkt-button",
            props: {
              type: F.Button,
              icon: "lkt-icn-angle-right",
              ...n,
              events: {
                click: S
              }
            }
          };
        case D.GoToCurrent:
          return {
            tag: "lkt-button",
            props: {
              type: F.Button,
              icon: "lkt-icn-angle-bottom",
              ...n,
              events: {
                click: R
              }
            }
          };
        case D.DatePicker:
          return {
            tag: "lkt-field",
            props: {
              ...n
            }
          };
      }
    }));
    return (a, n) => {
      const w = T("lkt-polymorphic-element"), d = T("lkt-button"), O = T("lkt-field");
      return i(), g("div", ue, [
        b("div", re, [
          b("header", oe, [
            (i(!0), g(M, null, N(Z.value, (o) => (i(), x(w, h({ ref_for: !0 }, o), null, 16))), 256)),
            s(d, c(f({
              class: "lkt-calendar--day",
              icon: "lkt-icn-triangle-left",
              events: {
                click: A
              }
            })), null, 16),
            s(d, c(f({
              type: W(F).Tooltip,
              text: y.value,
              class: "lkt-calendar--header-text"
            })), {
              tooltip: I(() => [
                b("div", ie, [
                  s(O, h({
                    modelValue: l.value,
                    "onUpdate:modelValue": n[0] || (n[0] = (o) => l.value = o)
                  }, {
                    type: W($).Number,
                    label: "Year"
                  }), null, 16, ["modelValue"]),
                  s(O, h({
                    modelValue: t.value,
                    "onUpdate:modelValue": n[1] || (n[1] = (o) => t.value = o)
                  }, {
                    type: W($).Select,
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
                  }), null, 16, ["modelValue"])
                ])
              ]),
              _: 1
            }, 16),
            s(d, c(f({
              class: "lkt-calendar--day",
              icon: "lkt-icn-triangle-right",
              events: {
                click: S
              }
            })), null, 16)
          ]),
          Y.value ? L("", !0) : (i(), g("div", se, [
            s(k, c(f({ day: 0, isDayOfWeek: !0 })), null, 16),
            s(k, c(f({ day: 1, isDayOfWeek: !0 })), null, 16),
            s(k, c(f({ day: 2, isDayOfWeek: !0 })), null, 16),
            s(k, c(f({ day: 3, isDayOfWeek: !0 })), null, 16),
            s(k, c(f({ day: 4, isDayOfWeek: !0 })), null, 16),
            s(k, c(f({ day: 5, isDayOfWeek: !0 })), null, 16),
            s(k, c(f({ day: 6, isDayOfWeek: !0 })), null, 16),
            (i(!0), g(M, null, N(G.value, (o) => (i(), x(k, h({ ref_for: !0 }, {
              day: o,
              isPrevMonth: !0,
              navigation: p.navigation
            }), null, 16))), 256)),
            (i(!0), g(M, null, N(z.value, (o) => (i(), x(k, h({ ref_for: !0 }, {
              day: o,
              isPicked: q(o),
              isToday: H(o),
              events: Q(o, t.value, l.value),
              navigation: p.navigation
            }, { onClick: J }), null, 16))), 256)),
            (i(!0), g(M, null, N(U.value, (o) => (i(), x(k, h({ ref_for: !0 }, {
              day: o,
              isNextMonth: !0,
              navigation: p.navigation
            }), null, 16))), 256))
          ]))
        ]),
        n[2] || (n[2] = b("div", { class: "display-selected" }, [
          b("p", { class: "selected" })
        ], -1))
      ]);
    };
  }
}), pe = {
  install: (p, V) => {
    p.component("lkt-calendar", ve);
  }
};
export {
  pe as default
};
