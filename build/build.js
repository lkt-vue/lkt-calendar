import { defineComponent as V, computed as D, resolveComponent as O, createBlock as B, openBlock as i, normalizeProps as y, guardReactiveProps as k, unref as U, withCtx as X, createElementVNode as F, normalizeClass as Z, createElementBlock as m, createCommentVNode as E, toDisplayString as K, Fragment as M, renderList as P, mergeProps as Y, ref as f, watch as C, nextTick as ee, createVNode as g } from "vue";
import { isDate as te, date as _ } from "lkt-date-tools";
import { ButtonType as x, CalendarNavBarElements as p, FieldType as W } from "lkt-vue-kernel";
const ae = { class: "lkt-calendar--day--content" }, le = {
  key: 0,
  class: "lkt-calendar--day--indicators"
}, c = /* @__PURE__ */ V({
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
  setup(v, { emit: N }) {
    const o = v, s = N, T = D(() => {
      let e = [];
      return o.isToday && e.push("is-today"), o.isPicked && e.push("is-picked"), (o.isPrevMonth || o.isNextMonth) && e.push("lkt-calendar--filling-day"), o.isDayOfWeek && e.push("lkt-calendar--week-day"), e.join(" ");
    }), n = D(() => {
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
    }), h = (e) => {
      s("click", o.day);
    };
    return (e, l) => {
      const a = O("lkt-dot"), w = O("lkt-button");
      return i(), B(w, y(k({
        type: U(x).InvisibleWrapper,
        class: "lkt-calendar--day-wrapper",
        events: {
          click: h
        }
      })), {
        default: X(() => [
          F("div", {
            class: Z(`lkt-calendar--day ${T.value}`)
          }, [
            F("div", ae, K(n.value), 1),
            v.events.length > 0 ? (i(), m("div", le, [
              (i(!0), m(M, null, P(v.events, (d) => (i(), B(a, Y({ ref_for: !0 }, {
                ...d.dot
              }), null, 16))), 256))
            ])) : E("", !0)
          ], 2)
        ]),
        _: 1
      }, 16);
    };
  }
}), ne = { class: "lkt-calendar" }, ue = { class: "calendar" }, re = { class: "lkt-calendar--header-grid lkt-grid-7" }, oe = {
  key: 0,
  class: "lkt-calendar--day-grid lkt-flex-rows-7"
}, ie = /* @__PURE__ */ V({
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
  setup(v, { emit: N }) {
    const o = N, s = v, T = f(s.events), n = f(s.modelValue);
    C(() => s.modelValue, (t) => n.value = t, { deep: !0 }), C(n, (t) => o("update:modelValue", t), { deep: !0 });
    const h = f(/* @__PURE__ */ new Date()), e = f(/* @__PURE__ */ new Date());
    te(n.value) && typeof n.value < "u" && (e.value = new Date(n.value.getFullYear(), n.value.getMonth(), n.value.getDate()));
    const l = f(e.value.getFullYear()), a = f(e.value.getMonth()), w = f(!1), d = f(_("Y-m", e.value));
    C(w, (t) => {
      t && ee(() => w.value = !1);
    });
    const S = D(() => new Date(l.value, a.value + 1, 0).getDate()), j = D(() => {
      let r = new Date(l.value, a.value, 1).getDay(), b = [];
      for (let u = 0; u < r; ++u) {
        const Q = new Date(l.value, a.value - 1, 0 - u);
        b.push(Q.getDate());
      }
      return b.reverse();
    }), A = D(() => 6 - new Date(l.value, a.value + 1, 0).getDay()), $ = () => {
      a.value += 1, a.value > 11 && (a.value = 0, l.value += 1), e.value.setFullYear(l.value, a.value), e.value = new Date(e.value), d.value = _("Y-m", e.value);
    }, I = () => {
      a.value -= 1, a.value < 0 && (a.value = 11, l.value -= 1), e.value.setFullYear(l.value, a.value), e.value = new Date(e.value), d.value = _("Y-m", e.value);
    }, L = () => {
      e.value = /* @__PURE__ */ new Date(), d.value = _("Y-m", e.value), a.value = e.value.getMonth(), l.value = e.value.getFullYear();
    }, z = (t) => typeof n.value > "u" || n.value.getFullYear() !== l.value || n.value.getMonth() !== a.value ? !1 : n.value.getDate() === t, G = (t) => typeof h.value > "u" || h.value.getFullYear() !== l.value || h.value.getMonth() !== a.value ? !1 : h.value.getDate() === t, R = (t) => {
      var r;
      typeof n.value > "u" ? n.value = new Date(l.value, a.value, t) : ((r = n.value) == null || r.setFullYear(l.value, a.value, t), n.value = new Date(n.value));
    }, q = (t, r, b) => T.value.filter((u) => u.date.getFullYear() === b && u.date.getMonth() === r && u.date.getDate() === t);
    C(l, () => {
      e.value.setFullYear(l.value, a.value), e.value = new Date(e.value), d.value = _("Y-m", e.value);
    }, { deep: !0 }), C(a, () => {
      e.value.setFullYear(l.value, a.value), e.value = new Date(e.value), d.value = _("Y-m", e.value);
    }, { deep: !0 });
    const H = D(() => {
      var t;
      return Array.isArray(s.navigation.navBar) && ((t = s.navigation.navBar) == null ? void 0 : t.length) > 0 ? s.navigation.navBar : [
        p.DatePicker,
        p.PrevButton,
        p.NextButton,
        p.GoToCurrent
      ];
    }), J = D(() => H.value.map((t) => {
      let r = {};
      switch (s.navigation.navBarConfig && (r = typeof s.navigation.navBarConfig[t] == "object" ? s.navigation.navBarConfig[t] : {}), t) {
        case p.PrevButton:
          return {
            tag: "lkt-button",
            props: {
              type: x.Button,
              icon: "lkt-icn-angle-left",
              ...r,
              events: {
                click: I
              }
            }
          };
        case p.NextButton:
          return {
            tag: "lkt-button",
            props: {
              type: x.Button,
              icon: "lkt-icn-angle-right",
              ...r,
              events: {
                click: $
              }
            }
          };
        case p.GoToCurrent:
          return {
            tag: "lkt-button",
            props: {
              type: x.Button,
              icon: "lkt-icn-angle-bottom",
              ...r,
              events: {
                click: L
              }
            }
          };
        case p.DatePicker:
          return {
            tag: "lkt-button",
            props: {
              type: x.Tooltip,
              ...r,
              text: d.value,
              tooltip: {
                ...typeof (r == null ? void 0 : r.tooltip) == "object" ? r.tooltip : {},
                content: [
                  {
                    tag: "lkt-field",
                    props: {
                      type: W.Number,
                      label: "Year",
                      canStep: !0
                    },
                    vModels: {
                      modelValue: l
                    }
                  },
                  {
                    tag: "lkt-field",
                    props: {
                      type: W.Select,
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
    return (t, r) => {
      const b = O("lkt-polymorphic-element");
      return i(), m("div", ne, [
        F("div", ue, [
          F("header", re, [
            (i(!0), m(M, null, P(J.value, (u) => (i(), B(b, Y({ ref_for: !0 }, u), null, 16))), 256))
          ]),
          w.value ? E("", !0) : (i(), m("div", oe, [
            g(c, y(k({ day: 0, isDayOfWeek: !0 })), null, 16),
            g(c, y(k({ day: 1, isDayOfWeek: !0 })), null, 16),
            g(c, y(k({ day: 2, isDayOfWeek: !0 })), null, 16),
            g(c, y(k({ day: 3, isDayOfWeek: !0 })), null, 16),
            g(c, y(k({ day: 4, isDayOfWeek: !0 })), null, 16),
            g(c, y(k({ day: 5, isDayOfWeek: !0 })), null, 16),
            g(c, y(k({ day: 6, isDayOfWeek: !0 })), null, 16),
            (i(!0), m(M, null, P(j.value, (u) => (i(), B(c, Y({ ref_for: !0 }, {
              day: u,
              isPrevMonth: !0,
              navigation: v.navigation
            }), null, 16))), 256)),
            (i(!0), m(M, null, P(S.value, (u) => (i(), B(c, Y({ ref_for: !0 }, {
              day: u,
              isPicked: z(u),
              isToday: G(u),
              events: q(u, a.value, l.value),
              navigation: v.navigation
            }, { onClick: R }), null, 16))), 256)),
            (i(!0), m(M, null, P(A.value, (u) => (i(), B(c, Y({ ref_for: !0 }, {
              day: u,
              isNextMonth: !0,
              navigation: v.navigation
            }), null, 16))), 256))
          ]))
        ])
      ]);
    };
  }
}), de = {
  install: (v, N) => {
    v.component("lkt-calendar", ie);
  }
};
export {
  de as default
};
