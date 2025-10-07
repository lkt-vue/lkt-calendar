import { defineComponent as U, ref as s, watch as i, nextTick as j, computed as D, resolveComponent as F, createElementBlock as v, openBlock as r, createElementVNode as c, createCommentVNode as R, createVNode as k, normalizeProps as b, guardReactiveProps as w, unref as _, withCtx as W, mergeProps as T, createStaticVNode as q, Fragment as Y, renderList as h, createBlock as G, normalizeClass as H } from "vue";
import { isDate as J, date as p } from "lkt-date-tools";
import { ButtonType as K, FieldType as M } from "lkt-vue-kernel";
const Q = { class: "lkt-calendar" }, X = { class: "calendar" }, Z = { class: "lkt-calendar--header-grid lkt-grid-7" }, $ = { class: "lkt-calendar--header-text lkt-flex-row" }, ee = {
  key: 0,
  class: "lkt-calendar--day-grid lkt-flex-rows-7"
}, le = { class: "lkt-calendar--day lkt-calendar--filling-day" }, ae = { class: "lkt-calendar--day lkt-calendar--filling-day" }, te = /* @__PURE__ */ U({
  __name: "LktCalendar",
  props: {
    modelValue: {},
    events: {},
    disabled: { type: [Boolean, Object] }
  },
  emits: [
    "update:modelValue"
  ],
  setup(m, { emit: V }) {
    const N = V, x = m, t = s(x.modelValue);
    i(() => x.modelValue, (a) => t.value = a, { deep: !0 }), i(t, (a) => N("update:modelValue", a), { deep: !0 });
    const f = s(/* @__PURE__ */ new Date()), e = s(/* @__PURE__ */ new Date());
    J(t.value) && typeof t.value < "u" && (e.value = new Date(t.value.getFullYear(), t.value.getMonth(), t.value.getDate()));
    const u = s(e.value.getFullYear()), l = s(e.value.getMonth()), g = s(!1), o = s(p("Y-m", e.value));
    i(g, (a) => {
      a && j(() => g.value = !1);
    });
    const S = D(() => new Date(u.value, l.value + 1, 0).getDate()), B = D(() => new Date(u.value, l.value, 1).getDay()), E = D(() => 6 - new Date(u.value, l.value + 1, 0).getDay()), P = () => {
      l.value > 11 && (l.value = 0, u.value += 1), l.value += 1, e.value.setFullYear(u.value, l.value), e.value = new Date(e.value), o.value = p("Y-m", e.value);
    }, L = () => {
      l.value < 0 && (l.value = 11, u.value -= 1), l.value -= 1, e.value.setFullYear(u.value, l.value), e.value = new Date(e.value), o.value = p("Y-m", e.value);
    }, z = (a) => typeof t.value > "u" || t.value.getFullYear() !== u.value || t.value.getMonth() !== l.value ? !1 : t.value.getDate() === a, A = (a) => typeof t.value > "u" || f.value.getFullYear() !== u.value || f.value.getMonth() !== l.value ? !1 : f.value.getDate() === a, I = (a) => ({
      "is-picked": z(a),
      "is-today": A(a)
    }), O = (a) => {
      var n;
      typeof t.value > "u" ? t.value = new Date(u.value, l.value, a) : ((n = t.value) == null || n.setFullYear(u.value, l.value, a), t.value = new Date(t.value));
    };
    return i(u, () => {
      e.value.setFullYear(u.value, l.value), e.value = new Date(e.value), o.value = p("Y-m", e.value);
    }, { deep: !0 }), i(l, () => {
      e.value.setFullYear(u.value, l.value), e.value = new Date(e.value), o.value = p("Y-m", e.value);
    }, { deep: !0 }), (a, n) => {
      const y = F("lkt-button"), C = F("lkt-field");
      return r(), v("div", Q, [
        c("div", X, [
          c("header", Z, [
            k(y, b(w({
              class: "lkt-calendar--day",
              icon: "lkt-icn-triangle-left",
              events: {
                click: L
              }
            })), null, 16),
            k(y, b(w({
              type: _(K).Tooltip,
              text: o.value,
              class: "lkt-calendar--header-text"
            })), {
              tooltip: W(() => [
                c("div", $, [
                  k(C, T({
                    modelValue: u.value,
                    "onUpdate:modelValue": n[0] || (n[0] = (d) => u.value = d)
                  }, {
                    type: _(M).Number,
                    label: "Year"
                  }), null, 16, ["modelValue"]),
                  k(C, T({
                    modelValue: l.value,
                    "onUpdate:modelValue": n[1] || (n[1] = (d) => l.value = d)
                  }, {
                    type: _(M).Select,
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
            k(y, b(w({
              class: "lkt-calendar--day",
              icon: "lkt-icn-triangle-right",
              events: {
                click: P
              }
            })), null, 16)
          ]),
          g.value ? R("", !0) : (r(), v("div", ee, [
            n[2] || (n[2] = q('<div class="lkt-calendar--day lkt-calendar--week-day">Su</div><div class="lkt-calendar--day lkt-calendar--week-day">Mo</div><div class="lkt-calendar--day lkt-calendar--week-day">Tu</div><div class="lkt-calendar--day lkt-calendar--week-day">We</div><div class="lkt-calendar--day lkt-calendar--week-day">Th</div><div class="lkt-calendar--day lkt-calendar--week-day">Fr</div><div class="lkt-calendar--day lkt-calendar--week-day">Sa</div>', 7)),
            (r(!0), v(Y, null, h(B.value, (d) => (r(), v("div", le))), 256)),
            (r(!0), v(Y, null, h(S.value, (d) => (r(), G(y, {
              class: H(["lkt-calendar--day", I(d)]),
              text: d.toString(),
              onClick: () => O(d)
            }, null, 8, ["class", "text", "onClick"]))), 256)),
            (r(!0), v(Y, null, h(E.value, (d) => (r(), v("div", ae))), 256))
          ]))
        ]),
        n[3] || (n[3] = c("div", { class: "display-selected" }, [
          c("p", { class: "selected" })
        ], -1))
      ]);
    };
  }
}), re = {
  install: (m, V) => {
    m.component("lkt-calendar", te);
  }
};
export {
  re as default
};
