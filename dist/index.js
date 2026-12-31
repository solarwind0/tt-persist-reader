/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Si(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Ge = {}, ys = [], Ts = () => {
}, wu = () => !1, Jl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Zl = (e) => e.startsWith("onUpdate:"), zt = Object.assign, ku = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, qf = Object.prototype.hasOwnProperty, Oe = (e, t) => qf.call(e, t), Ie = Array.isArray, ss = (e) => tr(e) === "[object Map]", Xs = (e) => tr(e) === "[object Set]", ko = (e) => tr(e) === "[object Date]", Fe = (e) => typeof e == "function", ot = (e) => typeof e == "string", xn = (e) => typeof e == "symbol", Ye = (e) => e !== null && typeof e == "object", _u = (e) => (Ye(e) || Fe(e)) && Fe(e.then) && Fe(e.catch), xu = Object.prototype.toString, tr = (e) => xu.call(e), Vf = (e) => tr(e).slice(8, -1), Su = (e) => tr(e) === "[object Object]", Ti = (e) => ot(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Mr = /* @__PURE__ */ Si(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Wf = 1e4, ea = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const r = t[s];
    return r !== void 0 ? r : (++n > Wf && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, jf = /-\w/g, It = /* @__PURE__ */ ea((e) => e.replace(jf, (t) => t.slice(1).toUpperCase())), Gf = /\B([A-Z])/g, ls = /* @__PURE__ */ ea(
  (e) => e.replace(Gf, "-$1").toLowerCase()
), ta = /* @__PURE__ */ ea((e) => e.charAt(0).toUpperCase() + e.slice(1)), Sa = /* @__PURE__ */ ea((e) => e ? `on${ta(e)}` : ""), _n = (e, t) => !Object.is(e, t), Ml = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Tu = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Ci = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let _o;
const na = () => _o || (_o = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function _t(e) {
  if (Ie(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], r = ot(s) ? Jf(s) : _t(s);
      if (r)
        for (const l in r)
          t[l] = r[l];
    }
    return t;
  } else if (ot(e) || Ye(e))
    return e;
}
const Yf = /;(?![^(]*\))/g, Qf = /:([^]+)/, Xf = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Jf(e) {
  const t = {};
  return e.replace(Xf, (n) => n.startsWith("/*") ? "" : n).split(Yf).forEach((n) => {
    if (n) {
      const s = n.split(Qf);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function me(e) {
  let t = "";
  if (ot(e))
    t = e;
  else if (Ie(e))
    for (let n = 0; n < e.length; n++) {
      const s = me(e[n]);
      s && (t += s + " ");
    }
  else if (Ye(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Zf = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", ep = /* @__PURE__ */ Si(Zf);
function Cu(e) {
  return !!e || e === "";
}
function tp(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let r = 0; s && r < e.length; r++)
    s = nr(e[r], t[r], n);
  return s;
}
function xo(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), r = new Uint8Array(s.length);
  for (const l of e) {
    let a = -1;
    for (let i = 0; i < s.length; i++)
      if (!r[i] && nr(l, s[i], n)) {
        a = i;
        break;
      }
    if (a < 0) return !1;
    r[a] = 1;
  }
  return !0;
}
function np(e, t, n) {
  let s = ss(e), r = ss(t);
  if (s || r || (s = Xs(e), r = Xs(t), s || r))
    return s && r ? xo(e, t, n) : !1;
  const l = Object.keys(e).length, a = Object.keys(t).length;
  if (l !== a)
    return !1;
  for (const i in e) {
    const o = Oe(e, i), u = Oe(t, i);
    if (o && !u || !o && u || !nr(e[i], t[i], n))
      return !1;
  }
  return To(e) === To(t);
}
function So(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [r, l] = n;
  if (r.has(e) || l.has(t))
    return r.get(e) === t && l.get(t) === e;
  r.set(e, t), l.set(t, e);
  const a = s(e, t, n);
  return r.delete(e), l.delete(t), a;
}
function nr(e, t, n) {
  if (e === t) return !0;
  let s = ko(e), r = ko(t);
  return s || r ? s && r ? e.getTime() === t.getTime() : !1 : (s = xn(e), r = xn(t), s || r ? e === t : (s = Ie(e), r = Ie(t), s || r ? s && r ? So(e, t, n, tp) : !1 : (s = Ye(e), r = Ye(t), s || r ? !s || !r ? !1 : So(e, t, n, np) : String(e) === String(t))));
}
function Eu(e, t) {
  return e.findIndex((n) => nr(n, t));
}
function To(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? tr(e) : String(e);
}
const Iu = (e) => !!(e && e.__v_isRef === !0), h = (e) => ot(e) ? e : e == null ? "" : Ie(e) || Ye(e) && (e.toString === xu || !Fe(e.toString)) ? Iu(e) ? h(e.value) : JSON.stringify(e, Au, 2) : String(e), Au = (e, t) => Iu(t) ? Au(e, t.value) : ss(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, r], l) => (n[Ta(s, l) + " =>"] = r, n),
    {}
  )
} : Xs(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ta(n))
} : xn(t) ? Ta(t) : Ye(t) && !Ie(t) && !Su(t) ? String(t) : t, Ta = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    xn(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let at;
class Mu {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && at && (at.active ? (this.parent = at, this.index = (at.scopes || (at.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const r = this.scopes.slice();
        for (t = 0, n = r.length; t < n; t++)
          r[t].resume();
      }
      const s = this.effects.slice();
      for (t = 0, n = s.length; t < n; t++)
        s[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = at;
      try {
        return at = this, t();
      } finally {
        at = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = at, at = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (at === this)
        at = this.prevScope;
      else {
        let t = at;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const r = this.scopes.slice();
        for (n = 0, s = r.length; n < s; n++)
          r[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Ru() {
  return at;
}
function sp(e, t = !1) {
  at && (at.active ? at.cleanups.push(e) : e());
}
let We;
const Ca = /* @__PURE__ */ new WeakSet();
class $u {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, at && (at.active ? at.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ca.has(this) && (Ca.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Pu(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Co(this), Ou(this);
    const t = We, n = sn;
    We = this, sn = !0;
    try {
      return this.fn();
    } finally {
      Nu(this), We = t, sn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ai(t);
      this.deps = this.depsTail = void 0, Co(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ca.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    si(this) && this.run();
  }
  get dirty() {
    return si(this);
  }
}
let Lu = 0, Rr, $r;
function Pu(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = $r, $r = e;
    return;
  }
  e.next = Rr, Rr = e;
}
function Ei() {
  Lu++;
}
function Ii() {
  if (--Lu > 0)
    return;
  if ($r) {
    let t = $r;
    for ($r = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Rr; ) {
    let t = Rr;
    for (Rr = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Ou(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Nu(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const r = s.prevDep;
    s.version === -1 ? (s === n && (n = r), Ai(s), rp(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = r;
  }
  e.deps = t, e.depsTail = n;
}
function si(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Du(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Du(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Wr) || (e.globalVersion = Wr, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !si(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = We, s = sn;
  We = e, sn = !0;
  try {
    Ou(e);
    const r = e.fn(e._value);
    (t.version === 0 || _n(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    We = n, sn = s, Nu(e), e.flags &= -3;
  }
}
function Ai(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: r } = e;
  if (s && (s.nextSub = r, e.prevSub = void 0), r && (r.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let l = n.computed.deps; l; l = l.nextDep)
      Ai(l, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function rp(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let sn = !0;
const Fu = [];
function Vn() {
  Fu.push(sn), sn = !1;
}
function Wn() {
  const e = Fu.pop();
  sn = e === void 0 ? !0 : e;
}
function Co(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = We;
    We = void 0;
    try {
      t();
    } finally {
      We = n;
    }
  }
}
let Wr = 0;
class lp {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Mi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!We || !sn || We === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== We)
      n = this.activeLink = new lp(We, this), We.deps ? (n.prevDep = We.depsTail, We.depsTail.nextDep = n, We.depsTail = n) : We.deps = We.depsTail = n, Uu(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = We.depsTail, n.nextDep = void 0, We.depsTail.nextDep = n, We.depsTail = n, We.deps === n && (We.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, Wr++, this.notify(t);
  }
  notify(t) {
    Ei();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ii();
    }
  }
}
function Uu(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Uu(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const ri = /* @__PURE__ */ new WeakMap(), Cs = /* @__PURE__ */ Symbol(
  ""
), li = /* @__PURE__ */ Symbol(
  ""
), Js = /* @__PURE__ */ Symbol(
  ""
);
function gt(e, t, n) {
  if (sn && We) {
    let s = ri.get(e);
    s || ri.set(e, s = /* @__PURE__ */ new Map());
    let r = s.get(n);
    r || (s.set(n, r = new Mi()), r.map = s, r.key = n), r.track();
  }
}
function Un(e, t, n, s, r, l) {
  const a = ri.get(e);
  if (!a) {
    Wr++;
    return;
  }
  const i = (o) => {
    o && o.trigger();
  };
  if (Ei(), t === "clear")
    a.forEach(i);
  else {
    const o = Ie(e), u = o && Ti(n);
    if (o && n === "length") {
      const d = Number(s);
      a.forEach((p, f) => {
        (f === "length" || f === Js || !xn(f) && f >= d) && i(p);
      });
    } else
      switch ((n !== void 0 || a.has(void 0)) && i(a.get(n)), u && i(a.get(Js)), t) {
        case "add":
          o ? u && i(a.get("length")) : (i(a.get(Cs)), ss(e) && i(a.get(li)));
          break;
        case "delete":
          o || (i(a.get(Cs)), ss(e) && i(a.get(li)));
          break;
        case "set":
          ss(e) && i(a.get(Cs));
          break;
      }
  }
  Ii();
}
function Ns(e) {
  const t = /* @__PURE__ */ Pe(e);
  return t === e || (gt(t, "iterate", Js), /* @__PURE__ */ Ht(e)) ? t : /* @__PURE__ */ rn(e) ? /* @__PURE__ */ qn(e) ? t.map((n) => rs(Kt(n))) : t.map(rs) : t.map(Kt);
}
function sa(e) {
  return gt(e = /* @__PURE__ */ Pe(e), "iterate", Js), e;
}
const ap = (e) => rs(Kt(e));
function On(e) {
  return /* @__PURE__ */ rn(e) ? /* @__PURE__ */ qn(e) ? ap : rs : Kt;
}
const ip = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ea(this, Symbol.iterator, On(this));
  },
  concat(...e) {
    return Ns(this).concat(
      ...e.map((t) => Ie(t) ? Ns(t) : t)
    );
  },
  entries() {
    const e = On(this);
    return Ea(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return Mn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Mn(
      this,
      "filter",
      e,
      t,
      (n) => n.map(On(this)),
      arguments
    );
  },
  find(e, t) {
    return Mn(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => On(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return Mn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Mn(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => On(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Mn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Mn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Ia(this, "includes", e);
  },
  indexOf(...e) {
    return Ia(this, "indexOf", e);
  },
  join(e) {
    return Ns(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Ia(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Mn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return hr(this, "pop");
  },
  push(...e) {
    return hr(this, "push", e);
  },
  reduce(e, ...t) {
    return Io(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Io(this, "reduceRight", e, t);
  },
  shift() {
    return hr(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Mn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return hr(this, "splice", e);
  },
  toReversed() {
    return Ns(this).toReversed();
  },
  toSorted(e) {
    return Ns(this).toSorted(e);
  },
  toSpliced(...e) {
    return Ns(this).toSpliced(...e);
  },
  unshift(...e) {
    return hr(this, "unshift", e);
  },
  values() {
    return Ea(this, "values", On(this));
  }
};
function Ea(e, t, n) {
  const s = sa(e), r = s[t], l = r.call(s);
  if (s !== e && !/* @__PURE__ */ Ht(e)) {
    if (l[Symbol.toStringTag] === "Array Iterator") {
      const a = Object.create(Object.getPrototypeOf(l));
      return a.next = () => Eo(l.next(), n), r !== Bu[t] && Object.defineProperties(a, {
        return: {
          get() {
            const i = l.return;
            return typeof i == "function" ? i.bind(l) : i;
          }
        },
        throw: {
          get() {
            const i = l.throw;
            return typeof i == "function" ? i.bind(l) : i;
          }
        }
      }), a;
    }
    l._next = l.next, l.next = () => Eo(l._next(), n);
  }
  return l;
}
function Eo(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Bu = Array.prototype;
function Mn(e, t, n, s, r, l) {
  const a = sa(e), i = a !== e && !/* @__PURE__ */ Ht(e), o = a[t];
  if (o !== Bu[t]) {
    const p = o.apply(e, l);
    return i ? Kt(p) : p;
  }
  let u = n;
  if (a !== e)
    if (i) {
      const p = On(e);
      u = function(f, x) {
        return n.call(this, p(f), x, e);
      };
    } else n.length > 2 && (u = function(p, f) {
      return n.call(this, p, f, e);
    });
  const d = o.call(a, u, s);
  return i && r ? r(d) : d;
}
function Io(e, t, n, s) {
  const r = sa(e), l = r !== e && !/* @__PURE__ */ Ht(e);
  let a = n, i = !1;
  if (r !== e)
    if (l) {
      const u = On(e);
      i = s.length === 0, a = function(d, p, f) {
        return i && (i = !1, d = u(d)), n.call(this, d, u(p), f, e);
      };
    } else n.length > 3 && (a = function(u, d, p) {
      return n.call(this, u, d, p, e);
    });
  const o = r[t](a, ...s);
  return i ? On(e)(o) : o;
}
function Ia(e, t, n) {
  const s = /* @__PURE__ */ Pe(e);
  gt(s, "iterate", Js);
  const r = s[t](...n);
  return (r === -1 || r === !1) && /* @__PURE__ */ Li(n[0]) ? (n[0] = /* @__PURE__ */ Pe(n[0]), s[t](...n)) : r;
}
function hr(e, t, n = []) {
  Vn(), Ei();
  const s = (/* @__PURE__ */ Pe(e))[t].apply(e, n);
  return Ii(), Wn(), s;
}
const op = /* @__PURE__ */ Si("__proto__,__v_isRef,__isVue"), Hu = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(xn)
);
function cp(e) {
  xn(e) || (e = String(e));
  const t = /* @__PURE__ */ Pe(this);
  return gt(t, "has", e), t.hasOwnProperty(e);
}
class zu {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, l = this._isShallow;
    if (n === "__v_isReactive")
      return !r;
    if (n === "__v_isReadonly")
      return r;
    if (n === "__v_isShallow")
      return l;
    if (n === "__v_raw")
      return s === (r ? l ? yp : Wu : l ? Vu : qu).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const a = Ie(t);
    if (!r) {
      let o;
      if (a && (o = ip[n]))
        return o;
      if (n === "hasOwnProperty")
        return cp;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ xt(t) ? t : s
    );
    if ((xn(n) ? Hu.has(n) : op(n)) || (r || gt(t, "get", n), l))
      return i;
    if (/* @__PURE__ */ xt(i)) {
      const o = a && Ti(n) ? i : i.value;
      return r && Ye(o) ? /* @__PURE__ */ ii(o) : o;
    }
    return Ye(i) ? r ? /* @__PURE__ */ ii(i) : /* @__PURE__ */ ra(i) : i;
  }
}
class Ku extends zu {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, r) {
    let l = t[n];
    const a = Ie(t) && Ti(n);
    if (!this._isShallow) {
      const u = /* @__PURE__ */ rn(l);
      if (!/* @__PURE__ */ Ht(s) && !/* @__PURE__ */ rn(s) && (l = /* @__PURE__ */ Pe(l), s = /* @__PURE__ */ Pe(s)), !a && /* @__PURE__ */ xt(l) && !/* @__PURE__ */ xt(s))
        return u || (l.value = s), !0;
    }
    const i = a ? Number(n) < t.length : Oe(t, n), o = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ xt(t) ? t : r
    );
    return t === /* @__PURE__ */ Pe(r) && o && (i ? _n(s, l) && Un(t, "set", n, s) : Un(t, "add", n, s)), o;
  }
  deleteProperty(t, n) {
    const s = Oe(t, n);
    t[n];
    const r = Reflect.deleteProperty(t, n);
    return r && s && Un(t, "delete", n, void 0), r;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!xn(n) || !Hu.has(n)) && gt(t, "has", n), s;
  }
  ownKeys(t) {
    return gt(
      t,
      "iterate",
      Ie(t) ? "length" : Cs
    ), Reflect.ownKeys(t);
  }
}
class up extends zu {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const dp = /* @__PURE__ */ new Ku(), fp = /* @__PURE__ */ new up(), pp = /* @__PURE__ */ new Ku(!0);
const ai = (e) => e, yl = (e) => Reflect.getPrototypeOf(e);
function hp(e, t, n) {
  return function(...s) {
    const r = this.__v_raw, l = /* @__PURE__ */ Pe(r), a = ss(l), i = e === "entries" || e === Symbol.iterator && a, o = e === "keys" && a, u = r[e](...s), d = n ? ai : t ? rs : Kt;
    return !t && gt(
      l,
      "iterate",
      o ? li : Cs
    ), zt(
      // inheriting all iterator properties
      Object.create(u),
      {
        // iterator protocol
        next() {
          const { value: p, done: f } = u.next();
          return f ? { value: p, done: f } : {
            value: i ? [d(p[0]), d(p[1])] : d(p),
            done: f
          };
        }
      }
    );
  };
}
function wl(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function mp(e, t) {
  const n = {
    get(r) {
      const l = this.__v_raw, a = /* @__PURE__ */ Pe(l), i = /* @__PURE__ */ Pe(r);
      e || (_n(r, i) && gt(a, "get", r), gt(a, "get", i));
      const { has: o } = yl(a), u = t ? ai : e ? rs : Kt;
      if (o.call(a, r))
        return u(l.get(r));
      if (o.call(a, i))
        return u(l.get(i));
      l !== a && l.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && gt(/* @__PURE__ */ Pe(r), "iterate", Cs), r.size;
    },
    has(r) {
      const l = this.__v_raw, a = /* @__PURE__ */ Pe(l), i = /* @__PURE__ */ Pe(r);
      return e || (_n(r, i) && gt(a, "has", r), gt(a, "has", i)), r === i ? l.has(r) : l.has(r) || l.has(i);
    },
    forEach(r, l) {
      const a = this, i = a.__v_raw, o = /* @__PURE__ */ Pe(i), u = t ? ai : e ? rs : Kt;
      return !e && gt(o, "iterate", Cs), i.forEach((d, p) => r.call(l, u(d), u(p), a));
    }
  };
  return zt(
    n,
    e ? {
      add: wl("add"),
      set: wl("set"),
      delete: wl("delete"),
      clear: wl("clear")
    } : {
      add(r) {
        const l = /* @__PURE__ */ Pe(this), a = yl(l), i = /* @__PURE__ */ Pe(r), o = !t && !/* @__PURE__ */ Ht(r) && !/* @__PURE__ */ rn(r) ? i : r;
        return a.has.call(l, o) || _n(r, o) && a.has.call(l, r) || _n(i, o) && a.has.call(l, i) || (l.add(o), Un(l, "add", o, o)), this;
      },
      set(r, l) {
        !t && !/* @__PURE__ */ Ht(l) && !/* @__PURE__ */ rn(l) && (l = /* @__PURE__ */ Pe(l));
        const a = /* @__PURE__ */ Pe(this), { has: i, get: o } = yl(a);
        let u = i.call(a, r);
        u || (r = /* @__PURE__ */ Pe(r), u = i.call(a, r));
        const d = o.call(a, r);
        return a.set(r, l), u ? _n(l, d) && Un(a, "set", r, l) : Un(a, "add", r, l), this;
      },
      delete(r) {
        const l = /* @__PURE__ */ Pe(this), { has: a, get: i } = yl(l);
        let o = a.call(l, r);
        o || (r = /* @__PURE__ */ Pe(r), o = a.call(l, r)), i && i.call(l, r);
        const u = l.delete(r);
        return o && Un(l, "delete", r, void 0), u;
      },
      clear() {
        const r = /* @__PURE__ */ Pe(this), l = r.size !== 0, a = r.clear();
        return l && Un(
          r,
          "clear",
          void 0,
          void 0
        ), a;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((r) => {
    n[r] = hp(r, e, t);
  }), n;
}
function Ri(e, t) {
  const n = mp(e, t);
  return (s, r, l) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_isShallow" ? t : r === "__v_raw" ? s : Reflect.get(
    Oe(n, r) && r in s ? n : s,
    r,
    l
  );
}
const gp = {
  get: /* @__PURE__ */ Ri(!1, !1)
}, vp = {
  get: /* @__PURE__ */ Ri(!1, !0)
}, bp = {
  get: /* @__PURE__ */ Ri(!0, !1)
};
const qu = /* @__PURE__ */ new WeakMap(), Vu = /* @__PURE__ */ new WeakMap(), Wu = /* @__PURE__ */ new WeakMap(), yp = /* @__PURE__ */ new WeakMap();
function wp(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function ra(e) {
  return /* @__PURE__ */ rn(e) ? e : $i(
    e,
    !1,
    dp,
    gp,
    qu
  );
}
// @__NO_SIDE_EFFECTS__
function kp(e) {
  return $i(
    e,
    !1,
    pp,
    vp,
    Vu
  );
}
// @__NO_SIDE_EFFECTS__
function ii(e) {
  return $i(
    e,
    !0,
    fp,
    bp,
    Wu
  );
}
function $i(e, t, n, s, r) {
  if (!Ye(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const l = r.get(e);
  if (l)
    return l;
  const a = wp(Vf(e));
  if (a === 0)
    return e;
  const i = new Proxy(
    e,
    a === 2 ? s : n
  );
  return r.set(e, i), i;
}
// @__NO_SIDE_EFFECTS__
function qn(e) {
  return /* @__PURE__ */ rn(e) ? /* @__PURE__ */ qn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function rn(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Li(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Pe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ Pe(t) : e;
}
function Tr(e) {
  return !Oe(e, "__v_skip") && Object.isExtensible(e) && Tu(e, "__v_skip", !0), e;
}
const Kt = (e) => Ye(e) ? /* @__PURE__ */ ra(e) : e, rs = (e) => Ye(e) ? /* @__PURE__ */ ii(e) : e;
// @__NO_SIDE_EFFECTS__
function xt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function te(e) {
  return ju(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Ln(e) {
  return ju(e, !0);
}
function ju(e, t) {
  return /* @__PURE__ */ xt(e) ? e : new _p(e, t);
}
class _p {
  constructor(t, n) {
    this.dep = new Mi(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ Pe(t), this._value = n ? t : Kt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ Ht(t) || /* @__PURE__ */ rn(t);
    t = s ? t : /* @__PURE__ */ Pe(t), _n(t, n) && (this._rawValue = t, this._value = s ? t : Kt(t), this.dep.trigger());
  }
}
function y(e) {
  return /* @__PURE__ */ xt(e) ? e.value : e;
}
const xp = {
  get: (e, t, n) => t === "__v_raw" ? e : y(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const r = e[t];
    return /* @__PURE__ */ xt(r) && !/* @__PURE__ */ xt(n) ? (r.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Gu(e) {
  return /* @__PURE__ */ qn(e) ? e : new Proxy(e, xp);
}
class Sp {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Mi(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Wr - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    We !== this)
      return Pu(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Du(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Tp(e, t, n = !1) {
  let s, r;
  return Fe(e) ? s = e : (s = e.get, r = e.set), new Sp(s, r, n);
}
const kl = {}, Nl = /* @__PURE__ */ new WeakMap();
let vs;
function Cp(e, t = !1, n = vs) {
  if (n) {
    let s = Nl.get(n);
    s || Nl.set(n, s = []), s.push(e);
  }
}
function Ep(e, t, n = Ge) {
  const { immediate: s, deep: r, once: l, scheduler: a, augmentJob: i, call: o, onStop: u } = n, d = (w) => r ? w : /* @__PURE__ */ Ht(w) || r === !1 || r === 0 ? bn(w, 1) : bn(w);
  let p, f, x, b, m = !1, S = !1;
  if (/* @__PURE__ */ xt(e) ? (f = () => e.value, m = /* @__PURE__ */ Ht(e)) : /* @__PURE__ */ qn(e) ? (f = () => d(e), m = !0) : Ie(e) ? (S = !0, m = e.some((w) => /* @__PURE__ */ qn(w) || /* @__PURE__ */ Ht(w)), f = () => e.map((w) => {
    if (/* @__PURE__ */ xt(w))
      return w.value;
    if (/* @__PURE__ */ qn(w))
      return d(w);
    if (Fe(w))
      return o ? o(w, 2) : w();
  })) : Fe(e) ? t ? f = o ? () => o(e, 2) : e : f = () => {
    if (x) {
      Vn();
      try {
        x();
      } finally {
        Wn();
      }
    }
    const w = vs;
    vs = p;
    try {
      return o ? o(e, 3, [b]) : e(b);
    } finally {
      vs = w;
    }
  } : f = Ts, t && r) {
    const w = f, I = r === !0 ? 1 / 0 : r;
    f = () => bn(w(), S ? I + 1 : I);
  }
  const k = Ru(), _ = () => {
    p.stop(), k && k.active && ku(k.effects, p);
  };
  let g = !1;
  if (l && t) {
    const w = t;
    t = (...I) => {
      g = !0;
      try {
        return w(...I);
      } finally {
        _();
      }
    };
  }
  let T = S ? new Array(e.length).fill(kl) : kl;
  const A = (w) => {
    if (!(g || !(p.flags & 1) || !p.dirty && !w))
      if (t) {
        const I = p.run();
        if (w || r || m || (S ? I.some((R, D) => _n(R, T[D])) : _n(I, T))) {
          const R = vs;
          Vn();
          try {
            x && x(), vs = p;
            const D = [
              I,
              // pass undefined as the old value when it's changed for the first time
              T === kl ? void 0 : S && T[0] === kl ? [] : T,
              b
            ];
            T = I, o ? o(t, 3, D) : (
              // @ts-expect-error
              t(...D)
            );
          } finally {
            vs = R, Wn();
          }
        }
      } else
        p.run();
  };
  return i && i(A), p = new $u(f), p.scheduler = a ? () => a(A, !1) : A, b = (w) => Cp(w, !1, p), x = p.onStop = () => {
    const w = Nl.get(p);
    if (w) {
      if (o)
        o(w, 4);
      else
        for (const I of w) I();
      Nl.delete(p);
    }
  }, u && (p.onStop = () => {
    x(), u();
  }), t ? s ? A(!0) : T = p.run() : a ? a(A.bind(null, !0), !0) : p.run(), _.pause = p.pause.bind(p), _.resume = p.resume.bind(p), _.stop = _, _;
}
function bn(e, t = 1 / 0, n) {
  if (t <= 0 || !Ye(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ xt(e))
    bn(e.value, t, n);
  else if (Ie(e))
    if (/* @__PURE__ */ qn(e) && !/* @__PURE__ */ rn(e) && !/* @__PURE__ */ Ht(e)) {
      const s = /* @__PURE__ */ Pe(e);
      gt(s, "iterate", Js);
      for (let r = 0; r < s.length; r++) {
        const l = s[r];
        bn(/* @__PURE__ */ xt(l) ? l : Kt(l), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        bn(e[s], t, n);
  else if (Xs(e) || ss(e))
    e.forEach((s) => {
      bn(s, t, n);
    });
  else if (Su(e)) {
    for (const r in e)
      bn(e[r], t, n);
    const s = /* @__PURE__ */ Pe(e);
    for (const r of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, r) && bn(e[r], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Jr(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (r) {
    la(r, t, n);
  }
}
function Sn(e, t, n, s) {
  if (Fe(e)) {
    const r = Jr(e, t, n, s);
    return r && _u(r) && r.catch((l) => {
      la(l, t, n, void 0, !0);
    }), r;
  }
  if (Ie(e)) {
    const r = [];
    for (let l = 0; l < e.length; l++)
      r.push(Sn(e[l], t, n, s));
    return r;
  }
}
function la(e, t, n, s = !0, r = !1) {
  const l = t ? t.vnode : null, { errorHandler: a, throwUnhandledErrorInProduction: i } = t && t.appContext.config || Ge;
  if (t) {
    let o = t.parent;
    const u = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const p = o.ec;
      if (p && !o.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!r || o.scope.active)) {
        for (let f = 0; f < p.length; f++)
          if (p[f](e, u, d) === !1)
            return;
      }
      o = o.parent;
    }
    if (a) {
      Vn(), Jr(a, null, 10, [
        e,
        u,
        d
      ]), Wn();
      return;
    }
  }
  Ip(e, n, l, s, i);
}
function Ip(e, t, n, s = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const Ct = [];
let tn = -1;
const yn = [];
let ts = null, Bs = 0;
const Yu = /* @__PURE__ */ Promise.resolve();
let Dl = null;
function Hs(e) {
  const t = Dl || Yu;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ap(e) {
  let t = tn + 1, n = Ct.length;
  for (; t < n; ) {
    const s = t + n >>> 1, r = Ct[s], l = jr(r);
    l < e || l === e && r.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Pi(e) {
  if (!(e.flags & 1)) {
    const t = jr(e), n = Ct[Ct.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= jr(n) ? Ct.push(e) : Ct.splice(Ap(t), 0, e), e.flags |= 1, Qu();
  }
}
function Qu() {
  Dl || (Dl = Yu.then(Zu));
}
function Mp(e) {
  if (!Ie(e))
    ts && e.id === -1 ? ts.splice(Bs + 1, 0, e) : e.flags & 1 || (yn.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      yn.push(e[t]);
  Qu();
}
function Xu(e, t, n, s = tn + 1) {
  for (; s < Ct.length; s++) {
    const r = Ct[s];
    if (r && r.flags & 2) {
      if (e && r.id !== e.uid || t !== void 0 && !(r.id >= t))
        continue;
      Ct.splice(s, 1), s = e ? s - 1 : tn, r.flags & 4 && (r.flags &= -2), r(), r.flags & 4 || (r.flags &= -2);
    }
  }
}
function Ju(e, t, n = 0) {
  if (yn.length) {
    let s = yn, r = 0;
    if (t) {
      s = [];
      for (let a = 0; a < yn.length; a++) {
        const i = yn[a];
        (i.i !== void 0 ? !i.i || i.i.uid < n : t.has(i)) ? yn[r++] = i : s.push(i);
      }
    }
    const l = [...new Set(s)].sort((a, i) => jr(a) - jr(i));
    if (yn.length = r, ts) {
      for (let a = 0; a < l.length; a++)
        ts.push(l[a]);
      return;
    }
    for (ts = l, Bs = 0; Bs < ts.length; Bs++) {
      const a = ts[Bs];
      a.flags & 4 && (a.flags &= -2), a.flags & 8 || a(), a.flags &= -2;
    }
    ts = null, Bs = 0;
  }
}
let Aa = !1;
function Rp(e, t) {
  if (Aa) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(yn);
  e(), Aa = !0;
  try {
    Xu(void 0, t), Ju(void 0, n, t);
  } finally {
    Aa = !1;
  }
}
const jr = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Zu(e) {
  try {
    for (tn = 0; tn < Ct.length; tn++) {
      const t = Ct[tn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Jr(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; tn < Ct.length; tn++) {
      const t = Ct[tn];
      t && (t.flags &= -2);
    }
    tn = -1, Ct.length = 0, Ju(), Dl = null, (Ct.length || yn.length) && Zu();
  }
}
let Ft = null, ed = null;
function Fl(e) {
  const t = Ft;
  return Ft = e, ed = e && e.type.__scopeId || null, t;
}
function $p(e, t = Ft, n) {
  if (!t || e._n)
    return e;
  const s = (...r) => {
    s._d && No(-1);
    const l = Fl(t), a = Es.length;
    let i;
    try {
      i = e(...r);
    } finally {
      for (let o = Es.length; o > a; o--) vd();
      Fl(l), s._d && No(1);
    }
    return i;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function kt(e, t) {
  if (Ft === null)
    return e;
  const n = ua(Ft), s = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [l, a, i, o = Ge] = t[r];
    l && (Fe(l) && (l = {
      mounted: l,
      updated: l
    }), l.deep && bn(a), s.push({
      dir: l,
      instance: n,
      value: a,
      oldValue: void 0,
      arg: i,
      modifiers: o
    }));
  }
  return e;
}
function fs(e, t, n, s) {
  let r = e;
  if (s === "beforeMount")
    e._mount = e;
  else if (s === "beforeUpdate") {
    const i = t && t._mount;
    i && (i._latest = e, e._mount = i);
  } else if (s === "mounted") {
    const i = e._latest;
    e._mount = e._latest = void 0, i && (r = i, i._mount = void 0);
  }
  const l = r.dirs, a = t && t.dirs;
  for (let i = 0; i < l.length; i++) {
    let o = l[i];
    a ? o.oldValue = a[i].value : s === "mounted" && o.oldValue !== void 0 && (o = zt({}, o, { oldValue: void 0 }));
    let u = o.dir[s];
    u && (Vn(), Sn(u, n, 8, [
      e.el,
      o,
      r,
      t
    ]), Wn());
  }
}
function Zr(e, t, n = !1) {
  const s = bh();
  if (s || Vs) {
    let r = Vs ? Vs._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return n && Fe(t) ? t.call(s && s.proxy) : t;
  }
}
const Lp = /* @__PURE__ */ Symbol.for("v-scx"), Pp = () => Zr(Lp);
function Jt(e, t, n) {
  return Op(e, t, n);
}
function Op(e, t, n = Ge) {
  const { immediate: s, deep: r, flush: l, once: a } = n, i = zt({}, n), o = t && s || !t && l !== "post";
  let u;
  if (Qr) {
    if (l === "sync") {
      const b = Pp();
      u = b.__watcherHandles || (b.__watcherHandles = []);
    } else if (!o) {
      const b = () => {
      };
      return b.stop = Ts, b.resume = Ts, b.pause = Ts, b;
    }
  }
  let d = jn, p;
  if (d && Ru() !== d.scope)
    if (d.scope.active) {
      const b = d.scope.run(() => new Mu());
      b.run(
        () => sp(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              d = null, p && (p.i = null);
            })
          )
        )
      ), i.onStop = () => b.stop();
    } else
      d = null;
  i.call = (b, m, S) => Sn(b, d, m, S);
  let f = !1;
  l === "post" ? i.scheduler = (b) => {
    b.i = d, Tt(b, d && d.suspense);
  } : l !== "sync" && (f = !0, i.scheduler = (b, m) => {
    m ? b() : Pi(b);
  }), i.augmentJob = (b) => {
    p = b, t && (b.flags |= 4), f && (b.flags |= 2, d && (b.id = d.uid, b.i = d));
  };
  const x = Ep(e, t, i);
  return Qr && (u ? u.push(x) : o && x()), x;
}
const Np = /* @__PURE__ */ Symbol("_vte"), aa = (e) => e.__isTeleport, Ma = /* @__PURE__ */ Symbol("_leaveCb");
function Dp(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== ln) {
        t = n;
        break;
      }
  }
  return t;
}
function td(e) {
  if (!nd(e))
    return aa(e.type) && e.children ? Dp(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && Fe(n.default))
      return n.default();
  }
}
function Lr(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Lr(
      aa(n.type) && td(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && Lr(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === ee && Ie(e.children)) {
    const n = ld(e.children, !1);
    n && Lr(n, t);
  }
}
function oi(e) {
  if (e.component)
    return oi(e.component.subTree);
  if (e.type === ee) {
    const t = Ie(e.children) && ld(e.children, !1);
    return t ? oi(t) : void 0;
  }
  if (e.type !== ln)
    return e;
}
// @__NO_SIDE_EFFECTS__
function ut(e, t) {
  return Fe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    zt({ name: e.name }, t, { setup: e })
  ) : e;
}
function Fp(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Ao(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Ul = /* @__PURE__ */ new WeakMap();
function Pr(e, t, n, s, r = !1) {
  if (Ie(e)) {
    e.forEach(
      (m, S) => Pr(
        m,
        t && (Ie(t) ? t[S] : t),
        n,
        s,
        r
      )
    );
    return;
  }
  if (Or(s) && !r) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Pr(e, t, n, s.component.subTree);
    return;
  }
  const l = s.shapeFlag & 4 ? ua(s.component) : s.el, a = r ? null : l, { i, r: o } = e, u = t && t.r, d = i.refs === Ge ? i.refs = {} : i.refs, p = i.setupState, f = /* @__PURE__ */ Pe(p), x = p === Ge ? wu : (m) => Ao(d, m) ? !1 : Oe(f, m), b = (m, S) => !(S && Ao(d, S));
  if (u != null && u !== o) {
    if (Mo(t), ot(u))
      d[u] = null, x(u) && (p[u] = null);
    else if (/* @__PURE__ */ xt(u)) {
      const m = t;
      b(u, m.k) && (u.value = null), m.k && (d[m.k] = null);
    }
  }
  if (Fe(o))
    Jr(o, i, 12, [a, d]);
  else {
    const m = ot(o), S = /* @__PURE__ */ xt(o);
    if (m || S) {
      const k = () => {
        if (e.f) {
          const _ = m ? x(o) ? p[o] : d[o] : b() || !e.k ? o.value : d[e.k];
          if (r)
            Ie(_) && ku(_, l);
          else if (Ie(_))
            _.includes(l) || _.push(l);
          else if (m)
            d[o] = [l], x(o) && (p[o] = d[o]);
          else {
            const g = [l];
            b(o, e.k) && (o.value = g), e.k && (d[e.k] = g);
          }
        } else m ? (d[o] = a, x(o) && (p[o] = a)) : S && (b(o, e.k) && (o.value = a), e.k && (d[e.k] = a));
      };
      if (a) {
        const _ = () => {
          k(), Ul.delete(e);
        };
        _.id = -1, Ul.set(e, _), Tt(_, n);
      } else
        Mo(e), k();
    }
  }
}
function Mo(e) {
  const t = Ul.get(e);
  t && (t.flags |= 8, Ul.delete(e));
}
na().requestIdleCallback;
na().cancelIdleCallback;
const Or = (e) => !!e.type.__asyncLoader, nd = (e) => e.type.__isKeepAlive;
function Up(e, t, n = jn, s = !1) {
  if (n) {
    const r = n[e] || (n[e] = []), l = t.__weh || (t.__weh = (...a) => {
      Vn();
      const i = Fi(n), o = Sn(t, n, e, a);
      return i(), Wn(), o;
    });
    return s ? r.unshift(l) : r.push(l), l;
  }
}
const sd = (e) => (t, n = jn) => {
  (!Qr || e === "sp") && Up(e, (...s) => t(...s), n);
}, el = sd("m"), ia = sd("um"), Bp = "components";
function Hp(e, t) {
  return Kp(Bp, e, !0, t) || e;
}
const zp = /* @__PURE__ */ Symbol.for("v-ndc");
function Kp(e, t, n = !0, s = !1) {
  const r = Ft || jn;
  if (r) {
    const l = r.type;
    {
      const i = xh(
        l,
        !1
      );
      if (i && (i === t || i === It(t) || i === ta(It(t))))
        return l;
    }
    const a = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ro(r[e] || l[e], t) || // global registration
      Ro(r.appContext[e], t)
    );
    return !a && s ? l : a;
  }
}
function Ro(e, t) {
  return e && (e[t] || e[It(t)] || e[ta(It(t))]);
}
function Re(e, t, n, s) {
  let r;
  const l = n, a = Ie(e);
  if (a || ot(e)) {
    const i = a && /* @__PURE__ */ qn(e);
    let o = !1, u = !1;
    i && (o = !/* @__PURE__ */ Ht(e), u = /* @__PURE__ */ rn(e), e = sa(e)), r = new Array(e.length);
    for (let d = 0, p = e.length; d < p; d++)
      r[d] = t(
        o ? u ? rs(Kt(e[d])) : Kt(e[d]) : e[d],
        d,
        void 0,
        l
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      r = [];
    else {
      r = new Array(e);
      for (let i = 0; i < e; i++)
        r[i] = t(i + 1, i, void 0, l);
    }
  else if (Ye(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (i, o) => t(i, o, void 0, l)
      );
    else {
      const i = Object.keys(e);
      r = new Array(i.length);
      for (let o = 0, u = i.length; o < u; o++) {
        const d = i[o];
        r[o] = t(e[d], d, o, l);
      }
    }
  else
    r = [];
  return r;
}
const ci = (e) => e ? kd(e) ? ua(e) : ci(e.parent) : null, Nr = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ zt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ci(e.parent),
    $root: (e) => ci(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      Pi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Hs.bind(e.proxy)),
    $watch: (e) => Ts
  })
), Ra = (e, t) => e !== Ge && !e.__isScriptSetup && Oe(e, t), qp = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: r, props: l, accessCache: a, type: i, appContext: o } = e;
    if (t[0] !== "$") {
      const f = a[t];
      if (f !== void 0)
        switch (f) {
          case 1:
            return s[t];
          case 2:
            return r[t];
          case 4:
            return n[t];
          case 3:
            return l[t];
        }
      else {
        if (Ra(s, t))
          return a[t] = 1, s[t];
        if (Oe(l, t))
          return a[t] = 3, l[t];
        if (n !== Ge && Oe(n, t))
          return a[t] = 4, n[t];
        a[t] = 0;
      }
    }
    const u = Nr[t];
    let d, p;
    if (u)
      return t === "$attrs" && gt(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = i.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== Ge && Oe(n, t))
      return a[t] = 4, n[t];
    if (
      // global properties
      p = o.config.globalProperties, Oe(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: r, ctx: l } = e;
    return Ra(r, t) ? (r[t] = n, !0) : Oe(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (l[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: r, props: l, type: a }
  }, i) {
    let o;
    return !!(n[i] || Ra(t, i) || Oe(l, i) || Oe(s, i) || Oe(Nr, i) || Oe(r.config.globalProperties, i) || (o = a.__cssModules) && o[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Oe(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function rd() {
  return {
    app: null,
    config: {
      isNativeTag: wu,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let Vp = 0;
function Wp(e, t) {
  return function(s, r = null) {
    Fe(s) || (s = zt({}, s)), r != null && !Ye(r) && (r = null);
    const l = rd(), a = /* @__PURE__ */ new WeakSet(), i = [];
    let o = !1;
    const u = l.app = {
      _uid: Vp++,
      _component: s,
      _props: r,
      _container: null,
      _context: l,
      _instance: null,
      version: Th,
      get config() {
        return l.config;
      },
      set config(d) {
      },
      use(d, ...p) {
        return a.has(d) || (d && Fe(d.install) ? (a.add(d), d.install(u, ...p)) : Fe(d) && (a.add(d), d(u, ...p))), u;
      },
      mixin(d) {
        return u;
      },
      component(d, p) {
        return p ? (l.components[d] = p, u) : l.components[d];
      },
      directive(d, p) {
        return p ? (l.directives[d] = p, u) : l.directives[d];
      },
      mount(d, p, f) {
        if (!o) {
          const x = u._ceVNode || oe(s, r);
          return x.appContext = l, f === !0 ? f = "svg" : f === !1 && (f = void 0), e(x, d, f), o = !0, u._container = d, d.__vue_app__ = u, ua(x.component);
        }
      },
      onUnmount(d) {
        i.push(d);
      },
      unmount() {
        o && (Sn(
          i,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(d, p) {
        return l.provides[d] = p, u;
      },
      runWithContext(d) {
        const p = Vs;
        Vs = u;
        try {
          return d();
        } finally {
          Vs = p;
        }
      }
    };
    return u;
  };
}
let Vs = null;
const jp = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${It(t)}Modifiers`] || e[`${ls(t)}Modifiers`];
function Gp(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || Ge;
  let r = n;
  const l = t.startsWith("update:"), a = l && jp(s, t.slice(7));
  a && (a.trim && (r = n.map((d) => ot(d) ? d.trim() : d)), a.number && (r = r.map(Ci)));
  let i, o = s[i = Sa(t)] || // also try camelCase event handler (#2249)
  s[i = Sa(It(t))];
  !o && l && (o = s[i = Sa(ls(t))]), o && Sn(
    o,
    e,
    6,
    r
  );
  const u = s[i + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[i])
      return;
    e.emitted[i] = !0, Sn(
      u,
      e,
      6,
      r
    );
  }
}
function Yp(e, t, n = !1) {
  const s = t.emitsCache, r = s.get(e);
  if (r !== void 0)
    return r;
  const l = e.emits;
  let a = {};
  return l ? (Ie(l) ? l.forEach((i) => a[i] = null) : zt(a, l), Ye(e) && s.set(e, a), a) : (Ye(e) && s.set(e, null), null);
}
function oa(e, t) {
  return !e || !Jl(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), Oe(e, t[0].toLowerCase() + t.slice(1)) || Oe(e, ls(t)) || Oe(e, t));
}
function $o(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: r,
    propsOptions: [l],
    slots: a,
    attrs: i,
    emit: o,
    render: u,
    renderCache: d,
    props: p,
    data: f,
    setupState: x,
    ctx: b,
    inheritAttrs: m
  } = e, S = Fl(e);
  let k, _;
  try {
    if (n.shapeFlag & 4) {
      const T = r || s, A = T;
      k = wn(
        u.call(
          A,
          T,
          d,
          p,
          x,
          f,
          b
        )
      ), _ = i;
    } else {
      const T = t;
      k = wn(
        T.length > 1 ? T(
          p,
          { attrs: i, slots: a, emit: o }
        ) : T(
          p,
          null
        )
      ), _ = t.props ? i : Qp(i);
    }
  } catch (T) {
    Es.length = 0, la(T, e, 1), k = oe(ln);
  }
  let g = k;
  if (_ && m !== !1) {
    const T = Object.keys(_), { shapeFlag: A } = g;
    T.length && A & 7 && (l && T.some(Zl) && (_ = Xp(
      _,
      l
    )), g = Zs(g, _, !1, !0));
  }
  if (n.dirs && (g = Zs(g, null, !1, !0), g.dirs = g.dirs ? g.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const T = aa(g.type) && td(g) || g;
    Lr(T, n.transition);
  }
  return k = g, Fl(S), k;
}
function ld(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const r = e[s];
    if (Di(r)) {
      if (r.type !== ln || r.children === "v-if") {
        if (n)
          return;
        n = r;
      }
    } else
      return;
  }
  return n;
}
const Qp = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Jl(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Xp = (e, t) => {
  const n = {};
  for (const s in e)
    (!Zl(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Jp(e, t, n) {
  const { props: s, children: r, component: l } = e, { props: a, children: i, patchFlag: o } = t, u = l.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && o >= 0) {
    if (o & 1024)
      return !0;
    if (o & 16)
      return s ? Lo(s, a, u) : !!a;
    if (o & 8) {
      const d = t.dynamicProps;
      for (let p = 0; p < d.length; p++) {
        const f = d[p];
        if (ad(a, s, f) && !oa(u, f))
          return !0;
      }
    }
  } else
    return (r || i) && (!i || !i.$stable) ? !0 : s === a ? !1 : s ? a ? Lo(s, a, u) : !0 : !!a;
  return !1;
}
function Lo(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < s.length; r++) {
    const l = s[r];
    if (!Oe(e, l) || ad(t, e, l) && !oa(n, l))
      return !0;
  }
  return !1;
}
function ad(e, t, n) {
  const s = e[n], r = t[n];
  return n === "style" && Ye(s) && Ye(r) ? !nr(s, r) : s !== r;
}
function Zp({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const r = t.subTree;
    if (r.suspense && r.suspense.activeBranch === e && (r.suspense.vnode.el = r.el = s, e = r), r === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const id = {}, od = () => Object.create(id), cd = (e) => Object.getPrototypeOf(e) === id;
function eh(e, t, n, s = !1) {
  const r = {}, l = od();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), ud(e, t, r, l);
  for (const a in e.propsOptions[0])
    a in r || (r[a] = void 0);
  n ? e.props = s ? r : /* @__PURE__ */ kp(r) : e.type.props ? e.props = r : e.props = l, e.attrs = l;
}
function th(e, t, n, s) {
  const {
    props: r,
    attrs: l,
    vnode: { patchFlag: a }
  } = e, i = /* @__PURE__ */ Pe(r), [o] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || a > 0) && !(a & 16)
  ) {
    if (a & 8) {
      const d = e.vnode.dynamicProps;
      for (let p = 0; p < d.length; p++) {
        let f = d[p];
        if (oa(e.emitsOptions, f))
          continue;
        const x = t[f];
        if (o)
          if (Oe(l, f))
            x !== l[f] && (l[f] = x, u = !0);
          else {
            const b = It(f);
            r[b] = ui(
              o,
              i,
              b,
              x,
              e,
              !1
            );
          }
        else
          x !== l[f] && (l[f] = x, u = !0);
      }
    }
  } else {
    ud(e, t, r, l) && (u = !0);
    let d;
    for (const p in i)
      (!t || // for camelCase
      !Oe(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = ls(p)) === p || !Oe(t, d))) && (o ? n && // for camelCase
      (n[p] !== void 0 || // for kebab-case
      n[d] !== void 0) && (r[p] = ui(
        o,
        i,
        p,
        void 0,
        e,
        !0
      )) : delete r[p]);
    if (l !== i)
      for (const p in l)
        (!t || !Oe(t, p)) && (delete l[p], u = !0);
  }
  u && Un(e.attrs, "set", "");
}
function ud(e, t, n, s) {
  const [r, l] = e.propsOptions;
  let a = !1, i;
  if (t)
    for (let o in t) {
      if (Mr(o))
        continue;
      const u = t[o];
      let d;
      r && Oe(r, d = It(o)) ? !l || !l.includes(d) ? n[d] = u : (i || (i = {}))[d] = u : oa(e.emitsOptions, o) || (!(o in s) || u !== s[o]) && (s[o] = u, a = !0);
    }
  if (l) {
    const o = /* @__PURE__ */ Pe(n), u = i || Ge;
    for (let d = 0; d < l.length; d++) {
      const p = l[d];
      n[p] = ui(
        r,
        o,
        p,
        u[p],
        e,
        !Oe(u, p)
      );
    }
  }
  return a;
}
function ui(e, t, n, s, r, l) {
  const a = e[n];
  if (a != null) {
    const i = Oe(a, "default");
    if (i && s === void 0) {
      const o = a.default;
      if (a.type !== Function && !a.skipFactory && Fe(o)) {
        const { propsDefaults: u } = r;
        if (n in u)
          s = u[n];
        else {
          const d = Fi(r);
          s = u[n] = o.call(
            null,
            t
          ), d();
        }
      } else
        s = o;
      r.ce && r.ce._setProp(n, s);
    }
    a[
      0
      /* shouldCast */
    ] && (l && !i ? s = !1 : a[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === ls(n)) && (s = !0));
  }
  return s;
}
function nh(e, t, n = !1) {
  const s = t.propsCache, r = s.get(e);
  if (r)
    return r;
  const l = e.props, a = {}, i = [];
  if (!l)
    return Ye(e) && s.set(e, ys), ys;
  if (Ie(l))
    for (let u = 0; u < l.length; u++) {
      const d = It(l[u]);
      Po(d) && (a[d] = Ge);
    }
  else if (l)
    for (const u in l) {
      const d = It(u);
      if (Po(d)) {
        const p = l[u], f = a[d] = Ie(p) || Fe(p) ? { type: p } : zt({}, p), x = f.type;
        let b = !1, m = !0;
        if (Ie(x))
          for (let S = 0; S < x.length; ++S) {
            const k = x[S], _ = Fe(k) && k.name;
            if (_ === "Boolean") {
              b = !0;
              break;
            } else _ === "String" && (m = !1);
          }
        else
          b = Fe(x) && x.name === "Boolean";
        f[
          0
          /* shouldCast */
        ] = b, f[
          1
          /* shouldCastTrue */
        ] = m, (b || Oe(f, "default")) && i.push(d);
      }
    }
  const o = [a, i];
  return Ye(e) && s.set(e, o), o;
}
function Po(e) {
  return e[0] !== "$" && !Mr(e);
}
const Oi = (e) => e === "_" || e === "_ctx" || e === "$stable", Ni = (e) => Ie(e) ? e.map(wn) : [wn(e)], sh = (e, t, n) => {
  if (t._n)
    return t;
  const s = $p((...r) => Ni(t(...r)), n);
  return s._c = !1, s;
}, dd = (e, t, n) => {
  const s = e._ctx;
  for (const r in e) {
    if (Oi(r)) continue;
    const l = e[r];
    if (Fe(l))
      t[r] = sh(r, l, s);
    else if (l != null) {
      const a = Ni(l);
      t[r] = () => a;
    }
  }
}, fd = (e, t) => {
  const n = Ni(t);
  e.slots.default = () => n;
}, pd = (e, t, n) => {
  for (const s in t)
    (n || !Oi(s)) && (e[s] = t[s]);
}, rh = (e, t, n) => {
  const s = e.slots = od();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (pd(s, t, n), n && Tu(s, "_", r, !0)) : dd(t, s);
  } else t && fd(e, t);
}, lh = (e, t, n) => {
  const { vnode: s, slots: r } = e;
  let l = !0, a = Ge;
  if (s.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? l = !1 : pd(r, t, n) : (l = !t.$stable, dd(t, r)), a = t;
  } else t && (fd(e, t), a = { default: 1 });
  if (l)
    for (const i in r)
      !Oi(i) && a[i] == null && delete r[i];
}, Tt = dh;
function ah(e) {
  return ih(e);
}
function ih(e, t) {
  const n = na();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: r,
    patchProp: l,
    createElement: a,
    createText: i,
    createComment: o,
    setText: u,
    setElementText: d,
    parentNode: p,
    nextSibling: f,
    setScopeId: x = Ts,
    insertStaticContent: b
  } = e, m = (M, $, L, U = null, O = null, F = null, z = void 0, Y = null, W = !!$.dynamicChildren) => {
    if (M === $)
      return;
    M && !mr(M, $) && (U = lt(M), ue(M, O, F, !0), M = null), $.patchFlag === -2 && (W = !1, $.dynamicChildren = null), $.dynamicChildren && M && M.dynamicChildren && M.dynamicChildren.hasOnce && ($.dynamicChildren === ys && ($.dynamicChildren = []), $.dynamicChildren.hasOnce = !0);
    const { type: q, ref: J, shapeFlag: Z } = $;
    switch (q) {
      case ca:
        S(M, $, L, U);
        break;
      case ln:
        k(M, $, L, U);
        break;
      case Rl:
        M == null && _($, L, U, z);
        break;
      case ee:
        ie(
          M,
          $,
          L,
          U,
          O,
          F,
          z,
          Y,
          W
        );
        break;
      default:
        Z & 1 ? A(
          M,
          $,
          L,
          U,
          O,
          F,
          z,
          Y,
          W
        ) : Z & 6 ? re(
          M,
          $,
          L,
          U,
          O,
          F,
          z,
          Y,
          W
        ) : (Z & 64 || Z & 128) && q.process(
          M,
          $,
          L,
          U,
          O,
          F,
          z,
          Y,
          W,
          Me
        );
    }
    J != null && O ? Pr(J, M && M.ref, F, $ || M, !$) : J == null && M && M.ref != null && Pr(M.ref, null, F, M, !0);
  }, S = (M, $, L, U) => {
    if (M == null)
      s(
        $.el = i($.children),
        L,
        U
      );
    else {
      const O = $.el = M.el;
      $.children !== M.children && u(O, $.children);
    }
  }, k = (M, $, L, U) => {
    M == null ? s(
      $.el = o($.children || ""),
      L,
      U
    ) : $.el = M.el;
  }, _ = (M, $, L, U) => {
    [M.el, M.anchor] = b(
      M.children,
      $,
      L,
      U,
      M.el,
      M.anchor
    );
  }, g = ({ el: M, anchor: $ }, L, U) => {
    let O;
    for (; M && M !== $; )
      O = f(M), s(M, L, U), M = O;
    s($, L, U);
  }, T = ({ el: M, anchor: $ }) => {
    let L;
    for (; M && M !== $; )
      L = f(M), r(M), M = L;
    r($);
  }, A = (M, $, L, U, O, F, z, Y, W) => {
    if ($.type === "svg" ? z = "svg" : $.type === "math" && (z = "mathml"), M == null)
      w(
        $,
        L,
        U,
        O,
        F,
        z,
        Y,
        W
      );
    else {
      const q = M.el && M.el._isVueCE ? M.el : null;
      try {
        q && q._beginPatch(), D(
          M,
          $,
          O,
          F,
          z,
          Y,
          W
        );
      } finally {
        q && q._endPatch();
      }
    }
  }, w = (M, $, L, U, O, F, z, Y) => {
    let W, q;
    const { props: J, shapeFlag: Z, transition: ae, dirs: be } = M;
    if (W = M.el = a(
      M.type,
      F,
      J && J.is,
      J
    ), Z & 8 ? d(W, M.children) : Z & 16 && R(
      M.children,
      W,
      null,
      U,
      O,
      $a(M, F),
      z,
      Y
    ), be && fs(M, null, U, "created"), I(W, M, M.scopeId, z, U), J) {
      for (const Ee in J)
        Ee !== "value" && !Mr(Ee) && l(W, Ee, null, J[Ee], F, U);
      "value" in J && l(W, "value", null, J.value, F), (q = J.onVnodeBeforeMount) && pn(q, U, M);
    }
    be && fs(M, null, U, "beforeMount");
    const Ce = oh(O, ae);
    Ce ? ae.beforeEnter(W) : ae && !ae.persisted && (W[uh] = !0), s(W, $, L), ((q = J && J.onVnodeMounted) || Ce || be) && Tt(() => {
      try {
        q && pn(q, U, M), Ce && ae.enter(W), be && fs(M, null, U, "mounted");
      } finally {
      }
    }, O);
  }, I = (M, $, L, U, O) => {
    if (L && x(M, L), U)
      for (let F = 0; F < U.length; F++)
        x(M, U[F]);
    if (O) {
      let F = O.subTree;
      if ($ === F || gd(F.type) && (F.ssContent === $ || F.ssFallback === $)) {
        const z = O.vnode;
        I(
          M,
          z,
          z.scopeId,
          z.slotScopeIds,
          O.parent
        );
      }
    }
  }, R = (M, $, L, U, O, F, z, Y, W = 0) => {
    for (let q = W; q < M.length; q++) {
      const J = M[q] = Y ? Nn(M[q]) : wn(M[q]);
      m(
        null,
        J,
        $,
        L,
        U,
        O,
        F,
        z,
        Y
      );
    }
  }, D = (M, $, L, U, O, F, z) => {
    const Y = $.el = M.el;
    let { patchFlag: W, dynamicChildren: q, dirs: J } = $;
    W |= M.patchFlag & 16;
    const Z = M.props || Ge, ae = $.props || Ge;
    let be;
    if (L && ps(L, !1), (be = ae.onVnodeBeforeUpdate) && pn(be, L, $, M), J && fs($, M, L, "beforeUpdate"), L && ps(L, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    q && (!M.dynamicChildren || M.dynamicChildren.length !== q.length) && (W = 0, z = !1, q = null), (Z.innerHTML && ae.innerHTML == null || Z.textContent && ae.textContent == null) && d(Y, ""), q ? V(
      M.dynamicChildren,
      q,
      Y,
      L,
      U,
      $a($, O),
      F
    ) : z || pe(
      M,
      $,
      Y,
      null,
      L,
      U,
      $a($, O),
      F,
      !1
    ), W > 0) {
      if (W & 16)
        H(Y, Z, ae, L, O);
      else if (W & 2 && Z.class !== ae.class && l(Y, "class", null, ae.class, O), W & 4 && l(Y, "style", Z.style, ae.style, O), W & 8) {
        const Ce = $.dynamicProps;
        for (let Ee = 0; Ee < Ce.length; Ee++) {
          const Ae = Ce[Ee], Ue = Z[Ae], Xe = ae[Ae];
          (Xe !== Ue || Ae === "value") && l(Y, Ae, Ue, Xe, O, L);
        }
      }
      W & 1 && M.children !== $.children && d(Y, $.children);
    } else !z && q == null && H(Y, Z, ae, L, O);
    ((be = ae.onVnodeUpdated) || J) && Tt(() => {
      be && pn(be, L, $, M), J && fs($, M, L, "updated");
    }, U);
  }, V = (M, $, L, U, O, F, z) => {
    for (let Y = 0; Y < $.length; Y++) {
      const W = M[Y], q = $[Y], J = W.el || Dr(W), Z = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        J && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (W.type === ee || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !mr(W, q) || // - In the case of a component, it could contain anything.
        W.shapeFlag & 198) ? p(J) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          L
        )
      );
      m(
        W,
        q,
        Z,
        null,
        U,
        O,
        F,
        z,
        !0
      );
    }
  }, H = (M, $, L, U, O) => {
    if ($ !== L) {
      if ($ !== Ge)
        for (const F in $)
          !Mr(F) && !(F in L) && l(
            M,
            F,
            $[F],
            null,
            O,
            U
          );
      for (const F in L) {
        if (Mr(F)) continue;
        const z = L[F], Y = $[F];
        z !== Y && F !== "value" && l(M, F, Y, z, O, U);
      }
      "value" in L && l(M, "value", $.value, L.value, O);
    }
  }, ie = (M, $, L, U, O, F, z, Y, W) => {
    const q = $.el = M ? M.el : i(""), J = $.anchor = M ? M.anchor : i("");
    let { patchFlag: Z, dynamicChildren: ae, slotScopeIds: be } = $;
    be && (Y = Y ? Y.concat(be) : be), M == null ? (s(q, L, U), s(J, L, U), R(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      $.children || [],
      L,
      J,
      O,
      F,
      z,
      Y,
      W
    )) : Z > 0 && Z & 64 && ae && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    M.dynamicChildren && M.dynamicChildren.length === ae.length ? (V(
      M.dynamicChildren,
      ae,
      L,
      O,
      F,
      z,
      Y
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    ($.key != null || O && $ === O.subTree) && hd(
      M,
      $,
      !0
      /* shallow */
    )) : pe(
      M,
      $,
      L,
      J,
      O,
      F,
      z,
      Y,
      W
    );
  }, re = (M, $, L, U, O, F, z, Y, W) => {
    $.slotScopeIds = Y, M == null ? $.shapeFlag & 512 ? O.ctx.activate(
      $,
      L,
      U,
      z,
      W
    ) : ge(
      $,
      L,
      U,
      O,
      F,
      z,
      W
    ) : ne(M, $, W);
  }, ge = (M, $, L, U, O, F, z) => {
    const Y = M.component = vh(
      M,
      U,
      O
    );
    if (nd(M) && (Y.ctx.renderer = Me), yh(Y, !1, z), Y.asyncDep) {
      if (O && O.registerDep(
        Y,
        K,
        z,
        F
      ), !M.el) {
        const W = Y.subTree = oe(ln);
        k(null, W, $, L), M.placeholder = W.el;
      }
    } else
      K(
        Y,
        M,
        $,
        L,
        O,
        F,
        z
      );
  }, ne = (M, $, L) => {
    const U = $.component = M.component;
    if (Jp(M, $, L))
      if (U.asyncDep && !U.asyncResolved) {
        $.el = M.el, $.placeholder = M.placeholder, ye(U, $, L);
        return;
      } else
        U.next = $, U.update();
    else
      $.el = M.el, $.placeholder = M.placeholder, U.vnode = $;
  }, K = (M, $, L, U, O, F, z) => {
    const Y = () => {
      if (M.isMounted) {
        let { next: Z, bu: ae, u: be, parent: Ce, vnode: Ee } = M;
        {
          const Be = md(M);
          if (Be) {
            Z && (Z.el = Ee.el, ye(M, Z, z)), Be.asyncDep.then(() => {
              const Ze = () => {
                M.job.flags & 8 || (O && O.pendingBranch ? Tt(Ze, O) : q());
              };
              Ze.flags = 48, Tt(Ze, O);
            });
            return;
          }
        }
        let Ae = Z, Ue;
        ps(M, !1), Z ? (Z.el = Ee.el, ye(M, Z, z)) : Z = Ee, ae && Ml(ae), (Ue = Z.props && Z.props.onVnodeBeforeUpdate) && pn(Ue, Ce, Z, Ee), ps(M, !0);
        const Xe = $o(M), ht = M.subTree;
        M.subTree = Xe, m(
          ht,
          Xe,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          p(
            ht.el || Dr(ht)
          ),
          // anchor may have changed if it's in a fragment
          lt(ht),
          M,
          O,
          F
        ), Z.el = Xe.el, Ae === null && Zp(M, Xe.el), be && Tt(be, O), (Ue = Z.props && Z.props.onVnodeUpdated) && Tt(
          () => pn(Ue, Ce, Z, Ee),
          O
        );
      } else {
        let Z;
        const { el: ae, props: be } = $, { bm: Ce, m: Ee, parent: Ae, root: Ue, type: Xe } = M, ht = Or($);
        ps(M, !1), Ce && Ml(Ce), !ht && (Z = be && be.onVnodeBeforeMount) && pn(Z, Ae, $), ps(M, !0);
        {
          Ue.ce && Ue.ce._hasShadowRoot() && Ue.ce._injectChildStyle(
            Xe,
            M.parent ? M.parent.type : void 0
          );
          const Be = M.subTree = $o(M);
          m(
            null,
            Be,
            L,
            U,
            M,
            O,
            F
          ), $.el = Be.el;
        }
        if (Ee && Tt(Ee, O), !ht && (Z = be && be.onVnodeMounted)) {
          const Be = $;
          Tt(
            () => pn(Z, Ae, Be),
            O
          );
        }
        ($.shapeFlag & 256 || Ae && Or(Ae.vnode) && Ae.vnode.shapeFlag & 256) && M.a && Tt(M.a, O), M.isMounted = !0, $ = L = U = null;
      }
    };
    M.scope.on();
    const W = M.effect = new $u(Y);
    M.scope.off();
    const q = M.update = W.run.bind(W), J = M.job = W.runIfDirty.bind(W);
    J.i = M, J.id = M.uid, W.scheduler = () => Pi(J), ps(M, !0), q();
  }, ye = (M, $, L) => {
    $.component = M;
    const U = M.vnode.props;
    M.vnode = $, M.next = null, th(M, $.props, U, L), lh(M, $.children, L), Vn(), Xu(M), Wn();
  }, pe = (M, $, L, U, O, F, z, Y, W = !1) => {
    const q = M && M.children, J = M ? M.shapeFlag : 0, Z = $.children, { patchFlag: ae, shapeFlag: be } = $;
    if (ae > 0) {
      if (ae & 128) {
        nt(
          q,
          Z,
          L,
          U,
          O,
          F,
          z,
          Y,
          W
        );
        return;
      } else if (ae & 256) {
        $e(
          q,
          Z,
          L,
          U,
          O,
          F,
          z,
          Y,
          W
        );
        return;
      }
    }
    be & 8 ? (J & 16 && Qe(q, O, F), Z !== q && d(L, Z)) : J & 16 ? be & 16 ? nt(
      q,
      Z,
      L,
      U,
      O,
      F,
      z,
      Y,
      W
    ) : Qe(q, O, F, !0) : (J & 8 && d(L, ""), be & 16 && R(
      Z,
      L,
      U,
      O,
      F,
      z,
      Y,
      W
    ));
  }, $e = (M, $, L, U, O, F, z, Y, W) => {
    M = M || ys, $ = $ || ys;
    const q = M.length, J = $.length, Z = Math.min(q, J);
    let ae;
    for (ae = 0; ae < Z; ae++) {
      const be = $[ae] = W ? Nn($[ae]) : wn($[ae]);
      m(
        M[ae],
        be,
        L,
        null,
        O,
        F,
        z,
        Y,
        W
      );
    }
    q > J ? Qe(
      M,
      O,
      F,
      !0,
      !1,
      Z
    ) : R(
      $,
      L,
      U,
      O,
      F,
      z,
      Y,
      W,
      Z
    );
  }, nt = (M, $, L, U, O, F, z, Y, W) => {
    let q = 0;
    const J = $.length;
    let Z = M.length - 1, ae = J - 1;
    for (; q <= Z && q <= ae; ) {
      const be = M[q], Ce = $[q] = W ? Nn($[q]) : wn($[q]);
      if (mr(be, Ce))
        m(
          be,
          Ce,
          L,
          null,
          O,
          F,
          z,
          Y,
          W
        );
      else
        break;
      q++;
    }
    for (; q <= Z && q <= ae; ) {
      const be = M[Z], Ce = $[ae] = W ? Nn($[ae]) : wn($[ae]);
      if (mr(be, Ce))
        m(
          be,
          Ce,
          L,
          null,
          O,
          F,
          z,
          Y,
          W
        );
      else
        break;
      Z--, ae--;
    }
    if (q > Z) {
      if (q <= ae) {
        const be = ae + 1, Ce = be < J ? $[be].el : U;
        for (; q <= ae; )
          m(
            null,
            $[q] = W ? Nn($[q]) : wn($[q]),
            L,
            Ce,
            O,
            F,
            z,
            Y,
            W
          ), q++;
      }
    } else if (q > ae)
      for (; q <= Z; )
        ue(M[q], O, F, !0), q++;
    else {
      const be = q, Ce = q, Ee = /* @__PURE__ */ new Map();
      for (q = Ce; q <= ae; q++) {
        const st = $[q] = W ? Nn($[q]) : wn($[q]);
        st.key != null && Ee.set(st.key, q);
      }
      let Ae, Ue = 0;
      const Xe = ae - Ce + 1;
      let ht = !1, Be = 0;
      const Ze = new Array(Xe);
      for (q = 0; q < Xe; q++) Ze[q] = 0;
      for (q = be; q <= Z; q++) {
        const st = M[q];
        if (Ue >= Xe) {
          ue(st, O, F, !0);
          continue;
        }
        let ct;
        if (st.key != null)
          ct = Ee.get(st.key);
        else
          for (Ae = Ce; Ae <= ae; Ae++)
            if (Ze[Ae - Ce] === 0 && mr(st, $[Ae])) {
              ct = Ae;
              break;
            }
        ct === void 0 ? ue(st, O, F, !0) : (Ze[ct - Ce] = q + 1, ct >= Be ? Be = ct : ht = !0, m(
          st,
          $[ct],
          L,
          null,
          O,
          F,
          z,
          Y,
          W
        ), Ue++);
      }
      const Lt = ht ? ch(Ze) : ys;
      for (Ae = Lt.length - 1, q = Xe - 1; q >= 0; q--) {
        const st = Ce + q, ct = $[st], Pt = $[st + 1], bt = st + 1 < J ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Pt.el || Dr(Pt)
        ) : U;
        Ze[q] === 0 ? m(
          null,
          ct,
          L,
          bt,
          O,
          F,
          z,
          Y,
          W
        ) : ht && (Ae < 0 || q !== Lt[Ae] ? ve(ct, L, bt, 2) : Ae--);
      }
    }
  }, ve = (M, $, L, U, O = null) => {
    const { el: F, type: z, transition: Y, children: W, shapeFlag: q } = M;
    if (q & 6) {
      ve(M.component.subTree, $, L, U);
      return;
    }
    if (q & 128) {
      M.suspense.move($, L, U);
      return;
    }
    if (q & 64) {
      z.move(M, $, L, Me);
      return;
    }
    if (z === ee) {
      s(F, $, L);
      for (let Z = 0; Z < W.length; Z++)
        ve(W[Z], $, L, U);
      s(M.anchor, $, L);
      return;
    }
    if (z === Rl) {
      g(M, $, L);
      return;
    }
    if (U !== 2 && q & 1 && Y)
      if (U === 0)
        Y.persisted && !F[Ma] ? s(F, $, L) : (Y.beforeEnter(F), s(F, $, L), Tt(() => Y.enter(F), O));
      else {
        const { leave: Z, delayLeave: ae, afterLeave: be } = Y, Ce = () => {
          M.ctx.isUnmounted ? r(F) : s(F, $, L);
        }, Ee = () => {
          const Ae = F._isLeaving || !!F[Ma];
          F._isLeaving && F[Ma](
            !0
            /* cancelled */
          ), Y.persisted && !Ae ? Ce() : Z(F, () => {
            Ce(), be && be();
          });
        };
        ae ? ae(F, Ce, Ee) : Ee();
      }
    else
      s(F, $, L);
  }, ue = (M, $, L, U = !1, O = !1) => {
    const {
      type: F,
      props: z,
      ref: Y,
      children: W,
      dynamicChildren: q,
      shapeFlag: J,
      patchFlag: Z,
      dirs: ae,
      cacheIndex: be,
      memo: Ce
    } = M;
    if ((Z === -2 || q && q.hasOnce) && (O = !1), Y != null && (Vn(), Pr(Y, null, L, M, !0), Wn()), be != null && (!M.ctx || M.ctx === $) && ($.renderCache[be] = void 0), J & 256 && $.ctx.deactivate(M))
      return;
    const Ee = J & 1 && ae, Ae = !Or(M);
    let Ue;
    if (Ae && (Ue = z && z.onVnodeBeforeUnmount) && pn(Ue, $, M), J & 6)
      ze(M.component, L, U);
    else {
      if (J & 128) {
        M.suspense.unmount(L, U);
        return;
      }
      Ee && fs(M, null, $, "beforeUnmount"), J & 64 ? M.type.remove(
        M,
        $,
        L,
        Me,
        U
      ) : q && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !q.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (F !== ee || Z > 0 && Z & 64) ? Qe(
        q,
        $,
        L,
        !1,
        !0
      ) : (F === ee && Z & 384 || !O && J & 16) && Qe(W, $, L), U && he(M);
    }
    const Xe = Ce != null && be == null;
    (Ae && (Ue = z && z.onVnodeUnmounted) || Ee || Xe) && Tt(() => {
      Ue && pn(Ue, $, M), Ee && fs(M, null, $, "unmounted"), Xe && (M.el = null);
    }, L);
  }, he = (M) => {
    const { type: $, el: L, anchor: U, transition: O } = M, F = $ === ee;
    if (F && !O) {
      Ke(L, U);
      return;
    }
    if ($ === Rl) {
      T(M), O && !O.persisted && O.afterLeave && O.afterLeave();
      return;
    }
    const z = F ? oi(M) : M, Y = () => {
      F ? p(L) && Ke(L, U) : r(L), O && !O.persisted && O.afterLeave && O.afterLeave();
    };
    if (z && z.shapeFlag & 1 && O && !O.persisted) {
      const { leave: W, delayLeave: q } = O, J = z.el, Z = () => W(J, Y);
      q ? q(J, Y, Z) : Z();
    } else
      Y();
  }, Ke = (M, $) => {
    let L;
    for (; M !== $; )
      L = f(M), r(M), M = L;
    r($);
  }, ze = (M, $, L) => {
    const { bum: U, scope: O, job: F, subTree: z, um: Y, m: W, a: q } = M;
    Oo(W), Oo(q), U && Ml(U), O.stop(), F ? (F.flags |= 8, ue(z, M, $, L)) : z && (z.transition = M.vnode.transition, ue(z, M, $, L)), Y && Tt(Y, $);
    const J = () => {
      M.isUnmounted = !0;
    };
    J.flags = 16, Tt(J, $);
  }, Qe = (M, $, L, U = !1, O = !1, F = 0) => {
    for (let z = F; z < M.length; z++)
      ue(M[z], $, L, U, O);
  }, lt = (M) => {
    if (M.shapeFlag & 6)
      return lt(M.component.subTree);
    if (M.shapeFlag & 128)
      return M.suspense.next();
    const $ = f(M.anchor || M.el), L = $ && $[Np];
    return L ? f(L) : $;
  }, pt = (M, $, L) => {
    const U = M && $._vnode ? void 0 : M && M.component ? M.component.uid : gh();
    Rp(() => {
      M == null ? $._vnode && ue($._vnode, null, null, !0) : m(
        $._vnode || null,
        M,
        $,
        null,
        null,
        null,
        L
      ), $._vnode = M;
    }, U);
  }, Me = {
    p: m,
    um: ue,
    m: ve,
    r: he,
    mt: ge,
    mc: R,
    pc: pe,
    pbc: V,
    n: lt,
    o: e
  };
  return {
    render: pt,
    hydrate: void 0,
    createApp: Wp(pt)
  };
}
function $a({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ps({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function oh(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function hd(e, t, n = !1) {
  const s = e.children, r = t.children;
  if (Ie(s) && Ie(r))
    for (let l = 0; l < s.length; l++) {
      const a = s[l];
      let i = r[l];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = r[l] = Nn(r[l]), i.el = a.el), !n && i.patchFlag !== -2 && hd(a, i)), i.type === ca && (i.patchFlag === -1 && (i = r[l] = Nn(i)), i.el = a.el), i.type === ln && !i.el && (i.el = a.el);
    }
}
function ch(e) {
  const t = e.slice(), n = [0];
  let s, r, l, a, i;
  const o = e.length;
  for (s = 0; s < o; s++) {
    const u = e[s];
    if (u !== 0) {
      if (r = n[n.length - 1], e[r] < u) {
        t[s] = r, n.push(s);
        continue;
      }
      for (l = 0, a = n.length - 1; l < a; )
        i = l + a >> 1, e[n[i]] < u ? l = i + 1 : a = i;
      u < e[n[l]] && (l > 0 && (t[s] = n[l - 1]), n[l] = s);
    }
  }
  for (l = n.length, a = n[l - 1]; l-- > 0; )
    n[l] = a, a = t[a];
  return n;
}
function md(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : md(t);
}
function Oo(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Dr(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Dr(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Dr(n.activeBranch) : null;
}
const gd = (e) => e.__isSuspense, uh = /* @__PURE__ */ Symbol("_deferredEnter");
function dh(e, t) {
  t && t.pendingBranch ? Ie(e) ? t.effects.push(...e) : t.effects.push(e) : Mp(e);
}
const ee = /* @__PURE__ */ Symbol.for("v-fgt"), ca = /* @__PURE__ */ Symbol.for("v-txt"), ln = /* @__PURE__ */ Symbol.for("v-cmt"), Rl = /* @__PURE__ */ Symbol.for("v-stc"), Es = [];
let Ut = null;
function C(e = !1) {
  Es.push(Ut = e ? null : []);
}
function vd() {
  Es.pop(), Ut = Es[Es.length - 1] || null;
}
let Gr = 1;
function No(e, t = !1) {
  Gr += e, e < 0 && Ut && t && (Ut.hasOnce = !0);
}
function bd(e) {
  return e.dynamicChildren = Gr > 0 ? Ut || ys : null, vd(), Gr > 0 && Ut && Ut.push(e), e;
}
function E(e, t, n, s, r, l) {
  return bd(
    c(
      e,
      t,
      n,
      s,
      r,
      l,
      !0
    )
  );
}
function Bt(e, t, n, s, r) {
  return bd(
    oe(
      e,
      t,
      n,
      s,
      r,
      !0
    )
  );
}
function Di(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function mr(e, t) {
  return e.type === t.type && e.key === t.key;
}
const yd = ({ key: e }) => e ?? null, $l = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? ot(e) || /* @__PURE__ */ xt(e) || Fe(e) ? { i: Ft, r: e, k: t, f: !!n } : e : null);
function c(e, t = null, n = null, s = 0, r = null, l = e === ee ? 0 : 1, a = !1, i = !1) {
  const o = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && yd(t),
    ref: t && $l(t),
    scopeId: ed,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: l,
    patchFlag: s,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: Ft
  };
  return i ? (Bl(o, n), l & 128 && e.normalize(o)) : n && (o.shapeFlag |= ot(n) ? 8 : 16), Gr > 0 && // avoid a block node from tracking itself
  !a && // has current parent block
  Ut && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (o.patchFlag > 0 || l & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  o.patchFlag !== 32 && Ut.push(o), o;
}
const oe = fh;
function fh(e, t = null, n = null, s = 0, r = null, l = !1) {
  if ((!e || e === zp) && (e = ln), Di(e)) {
    const i = Zs(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Bl(i, n), Gr > 0 && !l && Ut && (i.shapeFlag & 6 ? Ut[Ut.indexOf(e)] = i : Ut.push(i)), i.patchFlag = -2, i;
  }
  if (Sh(e) && (e = e.__vccOpts), t) {
    t = ph(t);
    let { class: i, style: o } = t;
    i && !ot(i) && (t.class = me(i)), Ye(o) && (/* @__PURE__ */ Li(o) && !Ie(o) && (o = zt({}, o)), t.style = _t(o));
  }
  const a = ot(e) ? 1 : gd(e) ? 128 : aa(e) ? 64 : Ye(e) ? 4 : Fe(e) ? 2 : 0;
  return c(
    e,
    t,
    n,
    s,
    r,
    a,
    l,
    !0
  );
}
function ph(e) {
  return e ? /* @__PURE__ */ Li(e) ? zt({}, e) : cd(e) ? zt({}, e[xd] || e) : e : null;
}
function Zs(e, t, n = !1, s = !1) {
  const { props: r, ref: l, patchFlag: a, children: i, transition: o } = e, u = t ? hh(r || {}, t) : r, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && yd(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && l ? Ie(l) ? l.concat($l(t)) : [l, $l(t)] : $l(t)
    ) : l,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: i,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ee ? a === -1 ? 16 : a | 16 : a,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: o,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Zs(e.ssContent),
    ssFallback: e.ssFallback && Zs(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return o && s && Lr(
    d,
    o.clone(d)
  ), d;
}
function Hn(e = " ", t = 0) {
  return oe(ca, null, e, t);
}
function Cr(e, t) {
  const n = oe(Rl, null, e);
  return n.staticCount = t, n;
}
function X(e = "", t = !1) {
  return t ? (C(), Bt(ln, null, e)) : oe(ln, null, e);
}
function wn(e) {
  return e == null || typeof e == "boolean" ? oe(ln) : Ie(e) ? oe(
    ee,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Di(e) ? Nn(e) : oe(ca, null, String(e));
}
function Nn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Zs(e);
}
function Bl(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (Ie(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), Bl(e, r()), r._c && (r._d = !0));
      return;
    } else {
      n = 32;
      const r = t._;
      !r && !cd(t) ? t._ctx = Ft : r === 3 && Ft && (Ft.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (Fe(t)) {
    if (s & 65) {
      Bl(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ft }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [Hn(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function hh(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const r in s)
      if (r === "class")
        t.class !== s.class && (t.class = me([t.class, s.class]));
      else if (r === "style")
        t.style = _t([t.style, s.style]);
      else if (Jl(r)) {
        const l = t[r], a = s[r];
        a && l !== a && !(Ie(l) && l.includes(a)) ? t[r] = l ? [].concat(l, a) : a : a == null && l == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Zl(r) && (t[r] = a);
      } else r !== "" && (t[r] = s[r]);
  }
  return t;
}
function pn(e, t, n, s = null) {
  Sn(e, t, 7, [
    n,
    s
  ]);
}
const mh = /* @__PURE__ */ rd();
let wd = 0;
function gh() {
  return wd;
}
function vh(e, t, n) {
  const s = e.type, r = (t ? t.appContext : e.appContext) || mh, l = {
    uid: wd++,
    vnode: e,
    type: s,
    parent: t,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Mu(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(r.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: nh(s, r),
    emitsOptions: Yp(s, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ge,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: Ge,
    data: Ge,
    props: Ge,
    attrs: Ge,
    slots: Ge,
    refs: Ge,
    setupState: Ge,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return l.ctx = { _: l }, l.root = t ? t.root : l, l.emit = Gp.bind(null, l), e.ce && e.ce(l), l;
}
let jn = null;
const bh = () => jn || Ft;
let Hl, Yr;
{
  const e = na(), t = (n, s) => {
    let r;
    return (r = e[n]) || (r = e[n] = []), r.push(s), (l) => {
      r.length > 1 ? r.forEach((a) => a(l)) : r[0](l);
    };
  };
  Hl = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => jn = n
  ), Yr = t(
    "__VUE_SSR_SETTERS__",
    (n) => Qr = n
  );
}
const Fi = (e) => {
  const t = jn;
  return Hl(e), e.scope.on(), () => {
    e.scope.off(), Hl(t);
  };
}, Do = () => {
  jn && jn.scope.off(), Hl(null);
};
function kd(e) {
  return e.vnode.shapeFlag & 4;
}
let Qr = !1;
function yh(e, t = !1, n = !1) {
  t && Yr(t);
  const { props: s, children: r } = e.vnode, l = kd(e);
  eh(e, s, l, t), rh(e, r, n || t);
  const a = l ? wh(e, t) : void 0;
  return t && Yr(!1), a;
}
function wh(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, qp);
  const { setup: s } = n;
  if (s) {
    Vn();
    const r = e.setupContext = s.length > 1 ? _h(e) : null, l = Fi(e), a = Jr(
      s,
      e,
      0,
      [
        e.props,
        r
      ]
    ), i = _u(a);
    if (Wn(), l(), (i || e.sp) && !Or(e) && Fp(e), i) {
      if (a.then(Do, Do), t)
        return a.then((o) => {
          Yr(!0);
          try {
            Fo(e, o, t);
          } finally {
            Yr(!1);
          }
        }).catch((o) => {
          la(o, e, 0, void 0, !0), e.ssrRender = (u, d) => d("<!---->");
        });
      e.asyncDep = a;
    } else
      Fo(e, a);
  } else
    _d(e);
}
function Fo(e, t, n) {
  Fe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ye(t) && (e.setupState = Gu(t)), _d(e);
}
function _d(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ts);
}
const xd = /* @__PURE__ */ Symbol(), kh = {
  get(e, t) {
    return gt(e, "get", ""), t === xd ? e : e[t];
  }
};
function _h(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, kh),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ua(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Gu(Tr(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Nr)
        return Nr[n](e);
    },
    has(t, n) {
      return n in t || n in Nr;
    }
  })) : e.proxy;
}
function xh(e, t = !0) {
  return Fe(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Sh(e) {
  return Fe(e) && "__vccOpts" in e;
}
const de = (e, t) => /* @__PURE__ */ Tp(e, t, Qr), Th = "3.5.47";
/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let di;
const Uo = typeof window < "u" && window.trustedTypes;
if (Uo)
  try {
    di = /* @__PURE__ */ Uo.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Sd = di ? (e) => di.createHTML(e) : (e) => e, Ch = "http://www.w3.org/2000/svg", Eh = "http://www.w3.org/1998/Math/MathML", Pn = typeof document < "u" ? document : null, Bo = Pn && /* @__PURE__ */ Pn.createElement("template"), Ih = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const r = t === "svg" ? Pn.createElementNS(Ch, e) : t === "mathml" ? Pn.createElementNS(Eh, e) : n ? Pn.createElement(e, { is: n }) : Pn.createElement(e);
    return e === "select" && s && s.multiple != null && r.setAttribute("multiple", s.multiple), r;
  },
  createText: (e) => Pn.createTextNode(e),
  createComment: (e) => Pn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Pn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, r, l) {
    const a = n ? n.previousSibling : t.lastChild;
    if (r && (r === l || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), n), !(r === l || !(r = r.nextSibling)); )
        ;
    else {
      Bo.innerHTML = Sd(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const i = Bo.content;
      if (s === "svg" || s === "mathml") {
        const o = i.firstChild;
        for (; o.firstChild; )
          i.appendChild(o.firstChild);
        i.removeChild(o);
      }
      t.insertBefore(i, n);
    }
    return [
      // first
      a ? a.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Ah = /* @__PURE__ */ Symbol("_vtc");
function Mh(e, t, n) {
  const s = e[Ah];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const zl = /* @__PURE__ */ Symbol("_vod"), Td = /* @__PURE__ */ Symbol("_vsh"), Rh = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[zl] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : gr(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), gr(e, !0), s.enter(e)) : s.leave(e, () => {
      gr(e, !1);
    }) : gr(e, t));
  },
  beforeUnmount(e, { value: t }) {
    gr(e, t);
  }
};
function gr(e, t) {
  e.style.display = t ? e[zl] : "none", e[Td] = !t;
}
const $h = /* @__PURE__ */ Symbol(""), Lh = /(?:^|;)\s*display\s*:/;
function Ph(e, t, n) {
  const s = e.style, r = ot(n);
  let l = !1;
  if (n && !r) {
    if (t)
      if (ot(t))
        for (const a of t.split(";")) {
          const i = a.slice(0, a.indexOf(":")).trim();
          n[i] == null && Er(s, i, "");
        }
      else
        for (const a in t)
          n[a] == null && Er(s, a, "");
    for (const a in n) {
      a === "display" && (l = !0);
      const i = n[a];
      i != null ? Nh(
        e,
        a,
        !ot(t) && t ? t[a] : void 0,
        i
      ) || Er(s, a, i) : Er(s, a, "");
    }
  } else if (r) {
    if (t !== n) {
      const a = s[$h];
      a && (n += ";" + a), s.cssText = n, l = Lh.test(n);
    }
  } else t && e.removeAttribute("style");
  zl in e && ((!r || t !== n) && (e[zl] = l ? s.display : ""), e[Td] && (s.display = "none"));
}
const _l = /\s*!important$/;
function Er(e, t, n) {
  if (Ie(n))
    n.forEach((s) => Er(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    _l.test(n) ? e.setProperty(t, n.replace(_l, ""), "important") : e.setProperty(t, n);
  else {
    const s = Oh(e, t);
    _l.test(n) ? e.setProperty(
      ls(s),
      n.replace(_l, ""),
      "important"
    ) : e[s] = n;
  }
}
const Ho = ["Webkit", "Moz", "ms"], La = {};
function Oh(e, t) {
  const n = La[t];
  if (n)
    return n;
  let s = It(t);
  if (s !== "filter" && s in e)
    return La[t] = s;
  s = ta(s);
  for (let r = 0; r < Ho.length; r++) {
    const l = Ho[r] + s;
    if (l in e)
      return La[t] = l;
  }
  return t;
}
function Nh(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && ot(s) && n === s;
}
const zo = "http://www.w3.org/1999/xlink";
function Ko(e, t, n, s, r, l = ep(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(zo, t.slice(6, t.length)) : e.setAttributeNS(zo, t, n) : n == null || l && !Cu(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    l ? "" : xn(n) ? String(n) : n
  );
}
function qo(e, t, n, s, r) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Sd(n) : n);
    return;
  }
  const l = e.tagName;
  if (t === "value" && l !== "PROGRESS" && // custom elements may use _value internally
  !l.includes("-")) {
    const i = l === "OPTION" ? e.getAttribute("value") || "" : e.value, o = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (i !== o || !("_value" in e)) && (e.value = o), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let a = !1;
  if (n === "" || n == null) {
    const i = typeof e[t];
    i === "boolean" ? n = Cu(n) : n == null && i === "string" ? (n = "", a = !0) : i === "number" && (n = 0, a = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  a && e.removeAttribute(r || t);
}
function bs(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Dh(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Vo = /* @__PURE__ */ Symbol("_vei");
function Fh(e, t, n, s, r = null) {
  const l = e[Vo] || (e[Vo] = {}), a = l[t];
  if (s && a)
    a.value = s;
  else {
    const [i, o] = Hh(t);
    if (s) {
      const u = l[t] = qh(
        s,
        r
      );
      bs(e, i, u, o);
    } else a && (Dh(e, i, a, o), l[t] = void 0);
  }
}
const Uh = /(Once|Passive|Capture)$/, Bh = /^on:?(?:Once|Passive|Capture)$/;
function Hh(e) {
  let t, n;
  for (; (n = e.match(Uh)) && !Bh.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : ls(e.slice(2)), t];
}
let Pa = 0;
const zh = /* @__PURE__ */ Promise.resolve(), Kh = () => Pa || (zh.then(() => Pa = 0), Pa = Date.now());
function qh(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const r = n.value;
    if (Ie(r)) {
      const l = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        l.call(s), s._stopped = !0;
      };
      const a = r.slice(), i = [s];
      for (let o = 0; o < a.length && !s._stopped; o++) {
        const u = a[o];
        u && Sn(
          u,
          t,
          5,
          i
        );
      }
    } else
      Sn(
        r,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = Kh(), n;
}
const Wo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Vh = (e, t, n, s, r, l) => {
  const a = r === "svg";
  t === "class" ? Mh(e, s, a) : t === "style" ? Ph(e, n, s) : Jl(t) ? Zl(t) || Fh(e, t, n, s, l) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Wh(e, t, s, a)) ? (qo(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ko(e, t, s, a, l, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (jh(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !ot(s))) ? qo(e, It(t), s, l, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Ko(e, t, s, a));
};
function Wh(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Wo(t) && Fe(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Wo(t) && ot(n) ? !1 : t in e;
}
function jh(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = It(t);
  return Array.isArray(n) ? n.some((r) => It(r) === s) : Object.keys(n).some((r) => It(r) === s);
}
const Kl = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ie(t) ? (n) => Ml(t, n) : t;
};
function Gh(e) {
  e.target.composing = !0;
}
function jo(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ws = /* @__PURE__ */ Symbol("_assign"), xl = /* @__PURE__ */ Symbol("_initialValue");
function Oa(e, t, n) {
  return t && (e = e.trim()), n && (e = Ci(e)), e;
}
const $t = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, r) {
    e.parentNode && (e.type === "text" ? e[xl] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[xl] = e.defaultValue.replace(/\r\n?/g, `
`))), e[ws] = Kl(r);
    const l = s || r.props && r.props.type === "number";
    bs(e, t ? "change" : "input", (a) => {
      a.target.composing || e[ws](Oa(e.value, n, l));
    }), (n || l) && bs(e, "change", () => {
      e.value = Oa(e.value, n, l);
    }), t || (bs(e, "compositionstart", Gh), bs(e, "compositionend", jo), bs(e, "change", jo));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const r = t ?? "", l = e[xl];
    delete e[xl], l !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== l ? e[ws](Oa(e.value, n, s)) : e.value = r;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: r, number: l } }, a) {
    if (e[ws] = Kl(a), e.composing) return;
    const i = (l || e.type === "number") && !/^0\d/.test(e.value) ? Ci(e.value) : e.value, o = t ?? "";
    if (i === o)
      return;
    const u = e.getRootNode();
    (u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (s && t === n || r && e.value.trim() === o) || (e.value = o);
  }
}, Yh = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[ws] = Kl(n), bs(e, "change", () => {
      const s = e._modelValue, r = Qh(e), l = e.checked, a = e[ws];
      if (Ie(s)) {
        const i = Eu(s, r), o = i !== -1;
        if (l && !o)
          a(s.concat(r));
        else if (!l && o) {
          const u = [...s];
          u.splice(i, 1), a(u);
        }
      } else if (Xs(s)) {
        const i = new Set(s);
        l ? i.add(r) : i.delete(r), a(i);
      } else
        a(Cd(e, l));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Go,
  beforeUpdate(e, t, n) {
    e[ws] = Kl(n), Go(e, t, n);
  }
};
function Go(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let r;
  if (Ie(t))
    r = Eu(t, s.props.value) > -1;
  else if (Xs(t))
    r = t.has(s.props.value);
  else {
    if (t === n) return;
    r = nr(t, Cd(e, !0));
  }
  e.checked !== r && (e.checked = r);
}
function Qh(e) {
  return "_value" in e ? e._value : e.value;
}
function Cd(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Xh = ["ctrl", "shift", "alt", "meta"], Jh = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => Xh.some((n) => e[`${n}Key`] && !t.includes(n))
}, Dt = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((r, ...l) => {
    for (let a = 0; a < t.length; a++) {
      const i = Jh[t[a]];
      if (i && i(r, t)) return;
    }
    return e(r, ...l);
  }));
}, Zh = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Dn = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), r = n[s];
  if (r) return r;
  const l = t.some((a) => a === "left" || a === "right");
  return n[s] = ((a) => {
    if (!("key" in a))
      return l ? e(a) : void 0;
    const i = ls(a.key);
    if (t.some(
      (o) => o === i || Zh[o] === i
    ))
      return e(a);
  });
}, em = /* @__PURE__ */ zt({ patchProp: Vh }, Ih);
let Yo;
function tm() {
  return Yo || (Yo = ah(em));
}
const Ed = ((...e) => {
  const t = tm().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const r = sm(s);
    if (!r) return;
    const l = t._component;
    !Fe(l) && !l.render && !l.template && (l.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const a = n(r, !1, nm(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
  }, t;
});
function nm(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function sm(e) {
  return ot(e) ? document.querySelector(e) : e;
}
const Id = {
  "app.title": "Persist Reader",
  "app.subtitle": "Read-only Markdown viewer & diff tool for Agent persist/ workspaces",
  "app.menuLabel": "Persist Reader",
  "app.bubbleTitle": "Open Persist Reader (draggable)",
  "app.close": "Close",
  "app.refresh": "Refresh",
  "app.loading": "Loading…",
  "app.noChat": "Open a character or group chat first.",
  "app.noHost": "TauriTavern Host API was not detected. This extension requires TauriTavern.",
  "app.emptyVersions": "No completed Agent persist/ snapshots in this chat yet",
  "app.emptyVersionsHint": "Once at least one Agent reply completes and commits persist/ files, you can browse and diff snapshots here.",
  "app.runningBanner": "An Agent run is currently in progress. Showing the previous completed message snapshot.",
  "app.newVersionBanner": "The latest Agent run completed with a new persist/ snapshot.",
  "app.switchToLatest": "Switch to Latest",
  "app.dismiss": "Dismiss",
  "app.pruneHint": "Note: Older run artifacts may have been pruned by retention settings and will gracefully degrade.",
  "app.refreshFailed": "Refresh failed: {message}",
  "app.loadEarlierFailed": "Failed to load earlier floors: {message}",
  "versions.title": "Floors",
  "versions.floor": "Floor #{n}",
  "versions.swipe": "Swipe #{n}",
  "versions.activeSwipe": "Active",
  "versions.latest": "Latest Stable",
  "versions.changes": "{n} changes",
  "versions.noChanges": "Unchanged",
  "versions.noPersist": "No persistent state",
  "versions.coldSwipeHint": "Some cold swipe metadata is unavailable; switch to that swipe in chat and refresh if needed.",
  "versions.loadEarlier": "Load Earlier Floors",
  "versions.loadingEarlier": "Loading…",
  "versions.allLoaded": "Beginning of chat reached",
  "versions.compareParent": "Diff vs Parent",
  "versions.compareCustom": "Compare",
  "versions.exitCompare": "Exit Diff",
  "versions.moreSwipes": "Show {n} swipes",
  "versions.hideSwipes": "Hide swipes",
  "versions.parentNotLoaded": "Parent version is not in the loaded history window yet.",
  "versions.parentUnavailable": "Parent version could not be found in chat history.",
  "versions.loadParent": "Load Parent",
  "versions.noParent": "Root version (no parent)",
  "meta.stateId": "State",
  "meta.baseId": "Parent",
  "meta.rootState": "Root",
  "meta.runId": "Run",
  "meta.changeCount": "Changes",
  "files.title": "persist/ Files",
  "files.changedOnly": "Changed only",
  "files.diffOnly": "Diff files only",
  "files.empty": "No persist/ files discovered yet. Enter a relative path below to read directly.",
  "files.emptyFiltered": "No files match the current filter.",
  "files.manualPlaceholder": "Path, e.g. persist/state.md",
  "files.manualOpen": "Open",
  "files.manualInvalid": "Path must stay inside persist/ without .. segments",
  "files.badgeAdded": "A",
  "files.badgeModified": "M",
  "files.badgeDeleted": "D",
  "files.badgeUnchanged": "·",
  "files.badgeUnknown": "?",
  "files.sourceReplay": "Chain replay",
  "files.sourceList": "list_files",
  "files.sourceEvents": "Events",
  "files.sourceFallback": "Probed",
  "files.sourceManual": "Manual",
  "files.prunedWarning": "Run events or artifacts for this version may be partially pruned.",
  "files.manifestIncomplete": "History or manifest for this version is incomplete; some files may not be listed.",
  "files.workspaceUnavailable": "Workspace snapshot for this run is unavailable or has been pruned.",
  "files.workspaceSuspectedSlim": "Workspace may be slimmed or partially pruned; some unchanged files might be unavailable.",
  "reader.selectFile": "Select a persist/ file on the left to start reading.",
  "reader.fileNotFound": "File does not exist in this version: {path}",
  "reader.fileDeletedInVersion": "File {path} was deleted in this version.",
  "reader.directoryError": "Path is a directory, not a file: {path}",
  "reader.readError": "Failed to read file: {message}",
  "reader.modeRendered": "Rendered",
  "reader.modeRaw": "Raw",
  "reader.modeDiff": "Diff",
  "reader.copy": "Copy Raw",
  "reader.copied": "Copied",
  "reader.toc": "Outline",
  "reader.tocEmpty": "No headings in this document",
  "reader.jumpBottom": "Bottom",
  "reader.jumpTop": "Top",
  "reader.loadMoreChunks": "Load next section ({n} sections remaining)",
  "reader.loadAllChunks": "Load all remaining sections",
  "reader.chunkProgress": "Loaded {loaded}/{total} sections ({lines} lines)",
  "reader.largeFileNotice": "Large document ({lines} lines, {kb} KB): progressive chunk rendering enabled.",
  "reader.forceFullRender": "Render Full Document",
  "reader.frontmatter": "Frontmatter",
  "reader.linesStats": "{lines} lines · {chars} chars",
  "reader.externalLinkBlocked": "Blocked unsafe link: {href}",
  "reader.linkNotFound": "Linked file not found: {path}",
  "reader.linkUnconfirmed": "Unable to open linked file {path}: workspace snapshot is unavailable.",
  "reader.fileUnavailable": "File {path} is unavailable: workspace artifacts for this version may have been pruned.",
  "reader.copyFailed": "Copy failed. Please select and copy the text manually.",
  "reader.legacyTocUnavailable": "Outline navigation is unavailable in ST Legacy renderer mode.",
  "reader.loadEarlierEmpty": "No persist/ snapshots found in earlier floors.",
  "reader.rendererGfm": "GFM",
  "reader.rendererLegacy": "ST Legacy",
  "diff.title": "Version Diff",
  "diff.baseLabel": "Base (Older)",
  "diff.targetLabel": "Target (Newer)",
  "diff.swap": "Swap",
  "diff.unified": "Unified",
  "diff.split": "Split",
  "diff.backToRead": "Back to Reader",
  "diff.identical": "Files are identical between these two versions.",
  "diff.selectTwoVersions": "Select two different versions to compare.",
  "diff.addedLines": "+{n}",
  "diff.removedLines": "-{n}",
  "diff.expandHidden": "Expand {n} unchanged lines",
  "diff.expandAllHidden": "Expand all unchanged",
  "diff.fileAddedOnly": "This file was added in the target version (absent in base).",
  "diff.fileDeletedOnly": "This file was deleted in the target version (only in base).",
  "diff.bothMissing": "This file does not exist in either version.",
  "diff.tooLargeNotice": "Diff region is very large ({lines} lines / {kb} KB). Automatic line diff paused to keep the UI responsive.",
  "diff.diffForce": "Compute Diff Anyway",
  "diff.fastPathHint": "Skipped {n} identical prefix/suffix lines",
  "diff.selectFile": "Select a file on the left to view version differences.",
  "diff.unknownPresence": "Note: Manifest or workspace info is incomplete for at least one version; file presence is unconfirmed.",
  "diff.contentUnavailable": "File content is unavailable for the selected version(s), possibly due to artifact pruning.",
  "diff.trailingNewlineAdded": "Target version added a trailing newline at end of file.",
  "diff.trailingNewlineRemoved": "Target version removed the trailing newline at end of file.",
  "diff.lineEndingOnly": "File contents match; only line endings (CRLF / LF) differ.",
  "mobile.tabVersions": "Floors",
  "mobile.tabFiles": "Files",
  "mobile.tabContent": "Reader",
  "settings.title": "TauriTavern Persist Reader",
  "settings.openReader": "Open Persist Reader",
  "settings.showBubble": "Show floating bubble",
  "settings.showBubbleHint": "When hidden, you can still open the reader from the bottom-left magic wand menu.",
  "settings.resetBubblePos": "Reset bubble position",
  "settings.renderer": "Markdown renderer",
  "settings.rendererGfm": "Clean GFM Renderer (Recommended, immune to chat regex)",
  "settings.rendererLegacy": "SillyTavern messageFormatting (Matches chat styling & regex)",
  "settings.rendererHint": "Both modes sanitize HTML via DOMPurify.",
  "settings.defaultDiffLayout": "Default Diff layout (wide screens)",
  "settings.defaultFloors": "Default recent floors to load",
  "settings.storageHint": "Preferences are stored in TauriTavern extension-store and never modify SillyTavern settings or chats.",
  "appearance.button": "Theme",
  "appearance.title": "Appearance & Typography",
  "appearance.themes": "Reader Skins",
  "appearance.theme.claude-paper": "Claude Paper",
  "appearance.theme.claude-paper.desc": "Ivory paper · Editorial serif",
  "appearance.theme.claude-ink": "Folio Charcoal",
  "appearance.theme.claude-ink.desc": "Warm dark · Night prose",
  "appearance.theme.parchment": "Archival Linen",
  "appearance.theme.parchment.desc": "Warm linen · Book serif",
  "appearance.theme.notion": "Notion Clean",
  "appearance.theme.notion.desc": "Crisp white · Structured doc",
  "appearance.theme.obsidian": "Obsidian Vault",
  "appearance.theme.obsidian.desc": "Matte dark · Amethyst ink",
  "appearance.fontPairing": "Font Pairing",
  "appearance.font.theme": "Default",
  "appearance.font.editorial": "Serif + Sans",
  "appearance.font.serif": "All Serif",
  "appearance.font.sans": "All Sans",
  "appearance.font.system": "System",
  "appearance.font.host": "Tavern",
  "appearance.fontHint.editorial": "Serif headings · Sans body",
  "appearance.fontHint.serif": "Serif headings & body",
  "appearance.fontHint.sans": "Clean sans everywhere",
  "appearance.fontHint.system": "OS default system font",
  "appearance.fontHint.host": "Follow SillyTavern & theme font",
  "appearance.fontSize": "Font Size",
  "appearance.width": "Line Measure",
  "appearance.width.narrow": "Narrow",
  "appearance.width.comfortable": "Comfort",
  "appearance.width.wide": "Wide",
  "appearance.focusEnter": "Focus mode (hide sidebars)",
  "appearance.focusExit": "Show sidebars",
  "appearance.metaDetails": "Snapshot Metadata",
  "recall.navTab": "Recall",
  "recall.title": "Memory Recall & Debug Console",
  "recall.subtitle": "Window injection, automatic push recall & on-demand search (Beta / v0.3)",
  "recall.tabSettings": "Models & Index",
  "recall.tabTraces": "Recall Traces",
  "recall.tabSandbox": "Search Sandbox",
  "recall.openConsole": "Open Memory Recall Console",
  "recall.panelTitle": "Memory Recall (Beta / v0.3)",
  "recall.panelEnable": "Enable Memory Recall (Window / Push / Pull)",
  "recall.panelToolReady": "Tool Registered",
  "recall.panelToolOff": "Tool Inactive",
  "recall.panelMacroNew": "New Macro Engine",
  "recall.panelMacroLegacy": "Legacy Macro Engine",
  "recall.panelMacroUnknown": "Macro Engine Unknown",
  "recall.panelIndexSummary": "Indexed: {indexed}/{total} entries",
  "recall.panelIndexEmpty": "Index not inspected yet",
  "recall.panelHint": "Manage Embedding/Rerank API keys, index rebuild, trace logs, and live search in the console.",
  "recall.masterEnable": "Enable Memory Recall System",
  "recall.masterDesc": "Provides summaries.md window macros, automatic per-turn push recall, and the search_summaries Agent tool.",
  "recall.statusOn": "Enabled",
  "recall.statusOff": "Disabled",
  "recall.macroEngineBadge": "Macro Engine: {mode}",
  "recall.toolStatusBadge": "Agent Tool: {status}",
  "recall.legacyMacroNotice": "Legacy macro engine detected: {{persist_summaries}} and {{persist_recall}} run in zero-arg mode using the default window range below.",
  "recall.sourceSection": "Summary Source & Credential Security",
  "recall.pathMode": "Summary File Path Mode",
  "recall.pathAuto": "Auto-detect",
  "recall.pathManual": "Manual path",
  "recall.manualPathLabel": "Manual relative path",
  "recall.manualPathPlaceholder": "persist/memory/summaries.md",
  "recall.detectedPathPreview": "Detected path: {path} (source: {source})",
  "recall.detectedPathNone": "No summary file detected in current chat",
  "recall.pathSource.auto-memory": "Auto (memory)",
  "recall.pathSource.auto-root": "Auto (root)",
  "recall.pathSource.auto-manifest": "Auto (manifest)",
  "recall.pathSource.manual": "Manual",
  "recall.pathSource.tool-arg": "Tool arg",
  "recall.credStorageLabel": "API Key Storage",
  "recall.credStorageStore": "Persistent Private Store (extension-store)",
  "recall.credStorageSession": "Session RAM Only (cleared on reload)",
  "recall.credStorageHint": "API keys stay in isolated storage or RAM only; they are never written to localStorage, chats, or traces, and never echoed back.",
  "recall.windowSection": "Window Macro {{persist_summaries}}",
  "recall.windowEnable": "Enable window macro expansion",
  "recall.windowDesc": "Slices a reverse-indexed range of logical lines from summaries.md (supports {{persist_summaries::from::to}} overrides).",
  "recall.windowFrom": "From (tail offset)",
  "recall.windowTo": "To (tail offset)",
  "recall.pushSection": "Push Recall {{persist_recall}}",
  "recall.pushEnable": "Enable automatic per-turn push recall",
  "recall.pushDesc": "Prewarms and freezes distant summary recall before normal, regenerate, and swipe generations (skipped on dryRun or non-Agent chats).",
  "recall.pushQueryMode": "Query Mode",
  "recall.pushQueryMode.combined": "Combined (tail + user)",
  "recall.pushQueryMode.tail": "Recent summary lines only",
  "recall.pushQueryMode.user": "Latest user message only",
  "recall.pushTailLines": "Tail lines",
  "recall.pushUserMaxChars": "User max chars",
  "recall.pushExcludeRecent": "Exclude recent lines",
  "recall.pushTimeoutMs": "Timeout (ms)",
  "recall.pushTopK": "Top K",
  "recall.pushContextLines": "Context lines",
  "recall.pushMaxChars": "Max chars",
  "recall.pushBudgetHint": "Tip: Max chars budgets both matched hits and neighbor lines (~200 chars per summary line); raise this budget when increasing topK or context lines.",
  "recall.pullSection": "Pull Tool search_summaries",
  "recall.pullEnable": "Enable Agent search tool",
  "recall.pullProfileHint": "Reminder: also enable extension/tt-persist-reader:search_summaries in your Agent Profile tool list so the model can invoke it.",
  "recall.pullTopK": "Default topK per query",
  "recall.pullExcludeRecent": "Default exclude recent",
  "recall.pullContextLines": "Default context lines",
  "recall.pullMaxTotalHits": "Max total hits",
  "recall.pullMaxTotalChars": "Max total chars",
  "recall.pullBudgetHint": "Tip: Max total chars budgets both matched hits and neighbor lines (~200 chars per summary line); raise this budget when increasing topK, max hits, or context lines.",
  "recall.pullAllowCustomPath": "Allow custom persist/ filePath tool argument",
  "recall.embeddingTitle": "Embedding Model",
  "recall.rerankTitle": "Rerank Model",
  "recall.rerankEnable": "Enable Rerank refinement (uses RRF fusion when off)",
  "recall.endpointLabel": "Endpoint URL",
  "recall.endpointHint": "Enter a base URL (e.g. .../v1) or full endpoint path; normalized automatically.",
  "recall.modelLabel": "Model ID",
  "recall.dimensionsLabel": "Dimensions (optional)",
  "recall.dimensionsPlaceholder": "Leave blank for default",
  "recall.dimensionsHint": "Leave blank to use the model’s native dimension automatically; only set for dynamic-dimension (MRL) models like qwen3.7-text-embedding-flash (256/512/768/1024).",
  "recall.queryInstructionLabel": "Query Instruction (optional)",
  "recall.queryInstructionPresetBtn": "Use novel recall preset",
  "recall.queryInstructionPlaceholder": "Leave blank to send raw queries; recommended for instruction-aware models like Qwen3 / BGE",
  "recall.queryInstructionHint": "Applied only to search queries as Instruct: ...\\nQuery: ...; document vectors are untouched, so editing this never requires rebuilding existing vectors.",
  "recall.batchSizeLabel": "Batch size",
  "recall.thresholdLabel": "Score threshold (optional)",
  "recall.thresholdPlaceholder": "Leave blank for none, e.g. 0.35",
  "recall.concurrencyLabel": "Concurrency",
  "recall.useProxy": "Route via TauriTavern /proxy/ (avoids browser CORS)",
  "recall.apiKeyLabel": "API Key",
  "recall.apiKeyConfigured": "Configured ({preview})",
  "recall.apiKeyConfiguredNoPreview": "Configured",
  "recall.apiKeyUnconfigured": "Not configured",
  "recall.apiKeyPlaceholder": "Enter new API Key (cleared after save, never echoed)",
  "recall.apiKeySave": "Save Key",
  "recall.apiKeySaving": "Saving…",
  "recall.apiKeyClear": "Clear Key",
  "recall.apiKeySavedHint": "API key saved securely.",
  "recall.apiKeyClearedHint": "API key cleared.",
  "recall.testConnection": "Test Connection",
  "recall.testing": "Testing…",
  "recall.testOk": "Connected · {ms} ms",
  "recall.testFailed": "Failed · {ms} ms",
  "recall.testDimensions": "Dimensions: {dim}",
  "recall.testScores": "Sample scores: {scores}",
  "recall.testResolvedUrl": "Resolved URL: {url}",
  "recall.indexTitle": "Current Chat Vector Index",
  "recall.indexRefresh": "Refresh Stats",
  "recall.indexLoading": "Inspecting index…",
  "recall.indexNoStats": 'Index stats not loaded yet. Click "Refresh Stats" to inspect.',
  "recall.indexPath": "Summary file",
  "recall.indexBaseFloor": "Base floor",
  "recall.indexModel": "Active model",
  "recall.indexDimensions": "Vector dimensions",
  "recall.indexLines": "Logical lines",
  "recall.indexUnique": "Unique entries",
  "recall.indexCoverage": "Indexed coverage",
  "recall.indexPending": "Pending",
  "recall.indexOtherBranch": "Other branches",
  "recall.indexOldModel": "Old model leftovers",
  "recall.indexOldModelDetail": "{entries} entries / {buckets} buckets",
  "recall.indexSize": "Estimated size",
  "recall.indexRebuild": "Rebuild Current Chat Vectors",
  "recall.indexCancel": "Cancel",
  "recall.indexClearOld": "Clear Old Model Cache",
  "recall.indexClearChat": "Clear Current Chat Cache",
  "recall.indexClearAll": "Clear All Vectors",
  "recall.indexConfirmClearAll": "Confirm clearing ALL vector caches across all chats and models? This cannot be undone.",
  "recall.indexConfirmYes": "Confirm Clear",
  "recall.indexConfirmNo": "Cancel",
  "recall.rebuildPhase.idle": "Idle",
  "recall.rebuildPhase.scanning": "Scanning summaries…",
  "recall.rebuildPhase.embedding": "Embedding (batch {current}/{total})…",
  "recall.rebuildPhase.saving": "Saving vectors…",
  "recall.rebuildPhase.done": "Rebuild complete ({cached} cached, {added} newly embedded)",
  "recall.rebuildPhase.cancelled": "Rebuild cancelled",
  "recall.rebuildPhase.error": "Rebuild failed",
  "recall.rebuildProgressCount": "{completed}/{total} entries",
  "recall.tracesTitle": "Recall Execution Traces",
  "recall.tracesClear": "Clear Logs",
  "recall.tracesEmpty": "No recall traces yet. Run a chat generation or try the Search Sandbox to inspect traces here.",
  "recall.tracesSelectHint": "Select a trace on the left to inspect timings, reasons, and hit scores.",
  "recall.filterAll": "All",
  "recall.kind.window": "Window",
  "recall.kind.push": "Push",
  "recall.kind.pull": "Tool",
  "recall.kind.sandbox": "Sandbox",
  "recall.status.ok": "OK",
  "recall.status.empty": "Empty",
  "recall.status.partial": "Partial",
  "recall.status.timeout": "Timeout",
  "recall.status.cancelled": "Cancelled",
  "recall.status.skipped": "Skipped",
  "recall.status.error": "Error",
  "recall.traceHitsCount": "{n} hits",
  "recall.traceMeta": "Execution Metadata",
  "recall.traceGenType": "Generation",
  "recall.traceFloor": "Floor",
  "recall.traceRunId": "Run ID",
  "recall.traceSourceRunId": "Source Run",
  "recall.traceFilePath": "File path",
  "recall.traceMacroExpanded": "Macro expanded",
  "recall.traceWindowRange": "Window range",
  "recall.traceWindowValue": "Tail {from}–{to} ({returned}/{total} lines)",
  "recall.traceYes": "Yes",
  "recall.traceNo": "No",
  "recall.traceTimings": "Timing Breakdown",
  "recall.timingRead": "Read",
  "recall.timingEmbedding": "Embed",
  "recall.timingBm25": "BM25",
  "recall.timingRerank": "Rerank",
  "recall.timingTotal": "Total",
  "recall.traceCacheStats": "Cache hits: {hits} · Newly embedded: {embedded}",
  "recall.traceQueries": "Queries",
  "recall.traceReasons": "Notes & Fallback Reasons",
  "recall.traceHits": "Matched Hits ({n})",
  "recall.tracePreview": "Rendered Output Preview",
  "recall.tracePreviewExpand": "Show rendered preview",
  "recall.tracePreviewCollapse": "Hide rendered preview",
  "recall.hitExpand": "Expand summary",
  "recall.hitCollapse": "Collapse summary",
  "recall.hitHiddenHint": "Summary collapsed by default (click to reveal)",
  "recall.hitContextBefore": "Before",
  "recall.hitContextAfter": "After",
  "recall.hitFallback": "Fallback",
  "recall.sandboxTitle": "Live Search Sandbox",
  "recall.sandboxDesc": "Run batch queries against the current chat summaries.md and tune rerank thresholds live without mutating saved settings.",
  "recall.sandboxQueriesLabel": "Queries (1 per line, up to 6 queries)",
  "recall.sandboxQueriesPlaceholder": `e.g.
Important promise between characters
Clues about the ruin key`,
  "recall.sandboxQueryCount": "{n}/6 queries",
  "recall.sandboxTopK": "Top K",
  "recall.sandboxExcludeRecent": "Exclude recent",
  "recall.sandboxContextLines": "Context lines",
  "recall.sandboxFilePath": "File path override (optional)",
  "recall.sandboxFilePathPlaceholder": "Leave empty for auto/default",
  "recall.sandboxRerankToggle": "Enable Rerank for this run (override)",
  "recall.sandboxRerankThreshold": "Temp rerank threshold",
  "recall.sandboxRun": "Run Search",
  "recall.sandboxRunning": "Searching…",
  "recall.sandboxCancel": "Cancel",
  "recall.sandboxEmptyQuery": "Enter at least one non-empty query.",
  "recall.sandboxNoHits": "No matching summary entries found.",
  "recall.sandboxRenderedTitle": "Formatted Output (Model Input)",
  "recall.sandboxCopyOutput": "Copy Output"
}, rm = {
  "app.title": "持久化文件阅读器",
  "app.subtitle": "Agent persist/ 只读 Markdown 浏览与版本对比",
  "app.menuLabel": "持久化文件阅读器",
  "app.bubbleTitle": "打开持久化文件阅读器（可拖拽）",
  "app.close": "关闭",
  "app.refresh": "刷新",
  "app.loading": "正在加载…",
  "app.noChat": "请先打开一个角色聊天或群聊。",
  "app.noHost": "未检测到 TauriTavern 宿主 API，本插件仅支持在 TauriTavern 中运行。",
  "app.emptyVersions": "当前会话暂无已完成的 Agent 持久化文件",
  "app.emptyVersionsHint": "在 Agent 模式下完成至少一轮带 persist/ 的回复后，可在此浏览其快照与历史差异。",
  "app.runningBanner": "当前最新消息正在运行中，已自动展示上一轮已完成消息的稳定状态。",
  "app.newVersionBanner": "最新一轮 Agent 运行已完成，产生新的 persist/ 快照。",
  "app.switchToLatest": "切换到最新版本",
  "app.dismiss": "忽略",
  "app.pruneHint": "提示：更早的运行记录可能已被保留策略清理，缺失时会自动局部降级。",
  "app.refreshFailed": "刷新失败：{message}",
  "app.loadEarlierFailed": "加载更早楼层失败：{message}",
  "versions.title": "楼层版本",
  "versions.floor": "第 {n} 楼",
  "versions.swipe": "候选 #{n}",
  "versions.activeSwipe": "当前",
  "versions.latest": "最新稳定",
  "versions.changes": "{n} 处变动",
  "versions.noChanges": "无变动",
  "versions.noPersist": "该版本无持久状态",
  "versions.coldSwipeHint": "部分冷 swipe 元数据未加载，可先在聊天中切至该候选再刷新。",
  "versions.loadEarlier": "加载更早楼层",
  "versions.loadingEarlier": "加载中…",
  "versions.allLoaded": "已到会话开头",
  "versions.compareParent": "与上一版对比",
  "versions.compareCustom": "版本对比",
  "versions.exitCompare": "退出对比",
  "versions.moreSwipes": "展开 {n} 个候选",
  "versions.hideSwipes": "收起候选",
  "versions.parentNotLoaded": "父版本尚未加载到当前窗口，可先加载更早楼层。",
  "versions.parentUnavailable": "无法在会话历史中定位父版本，可能已被清理。",
  "versions.loadParent": "加载父版本",
  "versions.noParent": "初始版本（无父版本）",
  "meta.stateId": "状态",
  "meta.baseId": "父状态",
  "meta.rootState": "初始根版本",
  "meta.runId": "Run",
  "meta.changeCount": "本版改动",
  "files.title": "persist/ 文件",
  "files.changedOnly": "仅看本版变动",
  "files.diffOnly": "仅看差异文件",
  "files.empty": "未发现 persist/ 文件，可尝试在下方手动输入路径。",
  "files.emptyFiltered": "当前筛选条件下没有匹配文件。",
  "files.manualPlaceholder": "手动路径，如 persist/state.md",
  "files.manualOpen": "读取",
  "files.manualInvalid": "路径必须位于 persist/ 内且不能包含 ..",
  "files.badgeAdded": "新增",
  "files.badgeModified": "修改",
  "files.badgeDeleted": "删除",
  "files.badgeUnchanged": "未变",
  "files.badgeUnknown": "未知",
  "files.sourceReplay": "链重放",
  "files.sourceList": "list_files",
  "files.sourceEvents": "事件并集",
  "files.sourceFallback": "约定探测",
  "files.sourceManual": "手动路径",
  "files.prunedWarning": "该版本对应的运行事件或工作区文件可能已被清理，列表可能不完整。",
  "files.manifestIncomplete": "该版本的历史事件链或文件列表不完整，部分文件可能未显示。",
  "files.workspaceUnavailable": "当前运行的工作区快照已不可用或已被清理，无法读取文件内容。",
  "files.workspaceSuspectedSlim": "当前工作区可能处于精简或部分清理状态，部分未变更文件可能无法直接读取。",
  "reader.selectFile": "请从左侧选择一个 persist/ 文件开始阅读。",
  "reader.fileNotFound": "该版本中不存在文件：{path}",
  "reader.fileDeletedInVersion": "文件 {path} 在此版本中已被删除。",
  "reader.directoryError": "目标是目录而非文件：{path}",
  "reader.readError": "读取文件失败：{message}",
  "reader.modeRendered": "渲染",
  "reader.modeRaw": "原文",
  "reader.modeDiff": "对比",
  "reader.copy": "复制原文",
  "reader.copied": "已复制",
  "reader.toc": "大纲",
  "reader.tocEmpty": "当前文档无标题结构",
  "reader.jumpBottom": "直达底部",
  "reader.jumpTop": "回到顶部",
  "reader.loadMoreChunks": "继续加载后续内容（剩余 {n} 段）",
  "reader.loadAllChunks": "展开全部剩余段落",
  "reader.chunkProgress": "已加载 {loaded}/{total} 段（共 {lines} 行）",
  "reader.largeFileNotice": "大文件保护：共 {lines} 行（{kb} KB），已启用分段渐进渲染以防卡顿。",
  "reader.forceFullRender": "强制全文渲染",
  "reader.frontmatter": "Frontmatter 元数据",
  "reader.linesStats": "{lines} 行 · {chars} 字",
  "reader.externalLinkBlocked": "已阻止不安全链接：{href}",
  "reader.linkNotFound": "未找到内链目标文件：{path}",
  "reader.linkUnconfirmed": "无法打开内链文件 {path}：该版本的工作区快照不可用。",
  "reader.fileUnavailable": "无法读取文件 {path}：该版本的工作区快照已不可用或已被清理。",
  "reader.copyFailed": "复制失败，请手动选中文本后复制。",
  "reader.legacyTocUnavailable": "ST 兼容渲染模式下暂不支持大纲跳转。",
  "reader.loadEarlierEmpty": "更早的楼层中也未发现带 persist/ 的记录。",
  "reader.rendererGfm": "GFM",
  "reader.rendererLegacy": "ST 兼容",
  "diff.title": "版本差异对比",
  "diff.baseLabel": "基准版（旧）",
  "diff.targetLabel": "目标版（新）",
  "diff.swap": "互换",
  "diff.unified": "统一视图",
  "diff.split": "左右分栏",
  "diff.backToRead": "返回阅读",
  "diff.identical": "两个版本中该文件内容完全一致。",
  "diff.selectTwoVersions": "请选择两个不同的版本进行对比。",
  "diff.addedLines": "+{n}",
  "diff.removedLines": "-{n}",
  "diff.expandHidden": "展开中间隐藏的 {n} 行未改动内容",
  "diff.expandAllHidden": "展开全部未改动行",
  "diff.fileAddedOnly": "此文件为目标版本新增（基准版本中不存在）。",
  "diff.fileDeletedOnly": "此文件在目标版本中已删除（仅基准版本存在）。",
  "diff.bothMissing": "基准版本与目标版本中均不存在该文件。",
  "diff.tooLargeNotice": "文件差异区间过大（{lines} 行 / {kb} KB），为避免页面卡死已暂停自动逐行 Diff。",
  "diff.diffForce": "仍然计算完整 Diff",
  "diff.fastPathHint": "已跳过 {n} 行相同前后缀",
  "diff.selectFile": "请从左侧选择一个文件查看版本差异。",
  "diff.unknownPresence": "注意：至少一个版本的清单或工作区信息不完整，文件存在状态未能完全确认。",
  "diff.contentUnavailable": "所选版本的工作区文件内容不可用（可能已被保留策略清理），无法生成对比。",
  "diff.trailingNewlineAdded": "目标版本在文件末尾新增了换行符。",
  "diff.trailingNewlineRemoved": "目标版本移除了文件末尾的换行符。",
  "diff.lineEndingOnly": "两版本正文一致，仅换行符格式（CRLF / LF）存在差异。",
  "mobile.tabVersions": "楼层",
  "mobile.tabFiles": "文件",
  "mobile.tabContent": "正文",
  "settings.title": "持久化文件阅读器",
  "settings.openReader": "打开阅读器",
  "settings.showBubble": "显示悬浮球",
  "settings.showBubbleHint": "关闭后仍可通过聊天输入框左下角魔法棒菜单打开。",
  "settings.resetBubblePos": "重置悬浮球位置",
  "settings.renderer": "Markdown 渲染引擎",
  "settings.rendererGfm": "独立 GFM 渲染器（推荐，不受聊天正则影响）",
  "settings.rendererLegacy": "SillyTavern messageFormatting（兼容聊天样式与正则）",
  "settings.rendererHint": "两种模式均经过 DOMPurify 安全清洗。",
  "settings.defaultDiffLayout": "默认 Diff 视图（宽屏）",
  "settings.defaultFloors": "默认加载最近楼层数",
  "settings.storageHint": "插件偏好保存在 TauriTavern 独立 extension-store 中，不会修改 SillyTavern 设置或聊天记录。",
  "appearance.button": "外观",
  "appearance.title": "阅读外观与排版",
  "appearance.themes": "阅读皮肤",
  "appearance.theme.claude-paper": "Claude 暖纸",
  "appearance.theme.claude-paper.desc": "象牙纸感 · 衬线标题",
  "appearance.theme.claude-ink": "墨韵暗纸",
  "appearance.theme.claude-ink.desc": "暖炭深底 · 夜间长读",
  "appearance.theme.parchment": "书卷羊皮",
  "appearance.theme.parchment.desc": "古籍麻纸 · 全书衬线",
  "appearance.theme.notion": "Notion 极简",
  "appearance.theme.notion.desc": "纯粹白底 · 清晰文档",
  "appearance.theme.obsidian": "Obsidian 黑曜",
  "appearance.theme.obsidian.desc": "深邃知识库 · 紫晶点缀",
  "appearance.fontPairing": "字体风格",
  "appearance.font.theme": "跟随皮肤",
  "appearance.font.editorial": "宋标黑文",
  "appearance.font.serif": "全宋体",
  "appearance.font.sans": "全黑体",
  "appearance.font.system": "跟随系统",
  "appearance.font.host": "跟随酒馆",
  "appearance.fontHint.editorial": "宋体标题 · 黑体正文",
  "appearance.fontHint.serif": "全衬线宋体（书卷）",
  "appearance.fontHint.sans": "全无衬线黑体",
  "appearance.fontHint.system": "操作系统默认字体",
  "appearance.fontHint.host": "跟随酒馆与美化插件字体",
  "appearance.fontSize": "正文字号",
  "appearance.width": "正文栏宽",
  "appearance.width.narrow": "紧凑",
  "appearance.width.comfortable": "舒适",
  "appearance.width.wide": "宽阔",
  "appearance.focusEnter": "沉浸阅读（收起侧栏）",
  "appearance.focusExit": "显示侧栏",
  "appearance.metaDetails": "快照元信息",
  "recall.navTab": "记忆召回",
  "recall.title": "记忆召回与调试台",
  "recall.subtitle": "滑窗注入、既视感推送与按需检索（Beta / v0.3）",
  "recall.tabSettings": "模型与索引",
  "recall.tabTraces": "召回日志",
  "recall.tabSandbox": "在线试搜",
  "recall.openConsole": "打开记忆召回与调试台",
  "recall.panelTitle": "记忆召回（Beta / v0.3）",
  "recall.panelEnable": "启用记忆召回（滑窗 / 既视感 / 检索工具）",
  "recall.panelToolReady": "工具已注册",
  "recall.panelToolOff": "工具未启用",
  "recall.panelMacroNew": "新版宏引擎",
  "recall.panelMacroLegacy": "旧版宏引擎",
  "recall.panelMacroUnknown": "宏引擎未知",
  "recall.panelIndexSummary": "索引覆盖：{indexed}/{total} 条",
  "recall.panelIndexEmpty": "当前聊天尚未统计索引",
  "recall.panelHint": "Embedding / Rerank 密钥、参数调优、向量重建与在线试搜请在调试台中管理。",
  "recall.masterEnable": "启用记忆召回系统",
  "recall.masterDesc": "为 Agent 聊天提供 summaries.md 滑窗宏、每轮自动“既视感”召回及 search_summaries 检索工具。",
  "recall.statusOn": "已启用",
  "recall.statusOff": "已关闭",
  "recall.macroEngineBadge": "宏引擎：{mode}",
  "recall.toolStatusBadge": "Agent 工具：{status}",
  "recall.legacyMacroNotice": "当前为旧版宏引擎：{{persist_summaries}} 与 {{persist_recall}} 将以无参模式工作，滑窗范围由下方默认区间控制。",
  "recall.sourceSection": "摘要源与密钥安全",
  "recall.pathMode": "摘要文件路径模式",
  "recall.pathAuto": "自动探测",
  "recall.pathManual": "手动指定",
  "recall.manualPathLabel": "手动相对路径",
  "recall.manualPathPlaceholder": "persist/memory/summaries.md",
  "recall.detectedPathPreview": "当前探测路径：{path}（来源：{source}）",
  "recall.detectedPathNone": "当前聊天暂未探测到摘要文件",
  "recall.pathSource.auto-memory": "自动(memory)",
  "recall.pathSource.auto-root": "自动(根目录)",
  "recall.pathSource.auto-manifest": "自动(清单)",
  "recall.pathSource.manual": "手动配置",
  "recall.pathSource.tool-arg": "工具参数",
  "recall.credStorageLabel": "API Key 存储方式",
  "recall.credStorageStore": "私有持久化存储（extension-store）",
  "recall.credStorageSession": "仅当前会话内存（刷新即焚）",
  "recall.credStorageHint": "API Key 仅保存在隔离存储或内存中，绝不写入 localStorage、聊天记录或召回日志，也不会回显明文。",
  "recall.windowSection": "滑窗宏 {{persist_summaries}}",
  "recall.windowEnable": "启用滑窗宏展开",
  "recall.windowDesc": "从 summaries.md 末尾倒数截取指定范围的逻辑行注入提示词（支持 {{persist_summaries::from::to}} 参数覆盖）。",
  "recall.windowFrom": "起始倒数行 (from)",
  "recall.windowTo": "结束倒数行 (to)",
  "recall.pushSection": "既视感推送 {{persist_recall}}",
  "recall.pushEnable": "启用每轮自动推送召回",
  "recall.pushDesc": "在普通、重生与 Swipe 生成前自动预热检索远期摘要并冻结到本轮快照（dryRun 或非 Agent 聊天自动跳过）。",
  "recall.pushQueryMode": "查询构造方式",
  "recall.pushQueryMode.combined": "综合（最近摘要 + 用户消息）",
  "recall.pushQueryMode.tail": "仅最近摘要行",
  "recall.pushQueryMode.user": "仅最新用户消息",
  "recall.pushTailLines": "尾部摘要行数",
  "recall.pushUserMaxChars": "用户消息截断字数",
  "recall.pushExcludeRecent": "排除末尾行数",
  "recall.pushTimeoutMs": "预热超时 (ms)",
  "recall.pushTopK": "召回条数 (topK)",
  "recall.pushContextLines": "上下文邻行",
  "recall.pushMaxChars": "注入最大字数",
  "recall.pushBudgetHint": "提示：注入最大字数同时计入命中条目与上下文邻行（每条摘要约 200 字）；若调高 topK 或上下文邻行，请同步调大字数预算。",
  "recall.pullSection": "按需检索工具 search_summaries",
  "recall.pullEnable": "启用 Agent 检索工具",
  "recall.pullProfileHint": "提示：需同时在 TauriTavern 的 Agent Profile 工具列表中启用 extension/tt-persist-reader:search_summaries，模型方可主动调用。",
  "recall.pullTopK": "默认每查条数 (topK)",
  "recall.pullExcludeRecent": "默认排除末尾行数",
  "recall.pullContextLines": "默认上下文邻行",
  "recall.pullMaxTotalHits": "合并总命中上限",
  "recall.pullMaxTotalChars": "返回最大字数",
  "recall.pullBudgetHint": "提示：返回最大字数同时计入命中条目与上下文邻行（每条摘要约 200 字）；若调高 topK、命中上限或上下文邻行，请同步调大字数预算。",
  "recall.pullAllowCustomPath": "允许工具参数指定自定义 persist/ 文件路径",
  "recall.embeddingTitle": "Embedding 向量模型",
  "recall.rerankTitle": "Rerank 重排模型",
  "recall.rerankEnable": "启用 Rerank 精排（关闭则使用 RRF 融合排序）",
  "recall.endpointLabel": "接口地址 (Endpoint URL)",
  "recall.endpointHint": "支持填写基础路径（如 .../v1）或完整接口路径，请求时将自动规范化。",
  "recall.modelLabel": "模型 ID",
  "recall.dimensionsLabel": "向量维度（可选）",
  "recall.dimensionsPlaceholder": "留空使用模型默认",
  "recall.dimensionsHint": "留空将自动使用模型原生维度；仅支持动态维度（MRL）的模型（如 qwen3.7-text-embedding-flash 的 256/512/768/1024）需手动指定。",
  "recall.queryInstructionLabel": "查询任务指令（可选）",
  "recall.queryInstructionPresetBtn": "填入小说摘要推荐指令",
  "recall.queryInstructionPlaceholder": "留空直接发送原查询；适配 Qwen3 / BGE 等指令型 Embedding 模型",
  "recall.queryInstructionHint": "仅在检索查询时自动拼装为 Instruct: ...\\nQuery: ...，不影响已存文档向量，随时修改均无需重建向量索引。",
  "recall.batchSizeLabel": "批处理大小 (batchSize)",
  "recall.thresholdLabel": "重排阈值（可选）",
  "recall.thresholdPlaceholder": "留空不过滤，如 0.35",
  "recall.concurrencyLabel": "并发请求数",
  "recall.useProxy": "通过 TauriTavern /proxy/ 转发（避免浏览器跨域 CORS）",
  "recall.apiKeyLabel": "API Key",
  "recall.apiKeyConfigured": "已配置 ({preview})",
  "recall.apiKeyConfiguredNoPreview": "已配置",
  "recall.apiKeyUnconfigured": "未配置",
  "recall.apiKeyPlaceholder": "输入新的 API Key（保存后立即清空，绝不回显）",
  "recall.apiKeySave": "保存密钥",
  "recall.apiKeySaving": "保存中…",
  "recall.apiKeyClear": "清除密钥",
  "recall.apiKeySavedHint": "密钥已安全保存。",
  "recall.apiKeyClearedHint": "密钥已清除。",
  "recall.testConnection": "测试连接",
  "recall.testing": "测试中…",
  "recall.testOk": "连接成功 · {ms} ms",
  "recall.testFailed": "连接失败 · {ms} ms",
  "recall.testDimensions": "向量维度：{dim}",
  "recall.testScores": "示例重排分：{scores}",
  "recall.testResolvedUrl": "解析地址：{url}",
  "recall.indexTitle": "当前聊天向量索引",
  "recall.indexRefresh": "刷新统计",
  "recall.indexLoading": "正在读取索引状态…",
  "recall.indexNoStats": "尚未加载当前聊天索引统计，点击“刷新统计”立即检测。",
  "recall.indexPath": "摘要文件",
  "recall.indexBaseFloor": "基准楼层",
  "recall.indexModel": "当前模型指纹",
  "recall.indexDimensions": "实际向量维度",
  "recall.indexLines": "逻辑行数",
  "recall.indexUnique": "去重条目",
  "recall.indexCoverage": "已索引覆盖",
  "recall.indexPending": "待向量化",
  "recall.indexOtherBranch": "其他分支缓存",
  "recall.indexOldModel": "旧模型残留",
  "recall.indexOldModelDetail": "{entries} 条 / {buckets} 个桶",
  "recall.indexSize": "估算占用",
  "recall.indexRebuild": "一键重建当前聊天向量",
  "recall.indexCancel": "取消",
  "recall.indexClearOld": "清理旧模型缓存",
  "recall.indexClearChat": "清理当前聊天缓存",
  "recall.indexClearAll": "清空全部向量",
  "recall.indexConfirmClearAll": "确认清空全部聊天与模型的向量缓存？此操作不可撤销。",
  "recall.indexConfirmYes": "确认清空",
  "recall.indexConfirmNo": "取消",
  "recall.rebuildPhase.idle": "就绪",
  "recall.rebuildPhase.scanning": "正在扫描摘要文件…",
  "recall.rebuildPhase.embedding": "正在向量化（第 {current}/{total} 批）…",
  "recall.rebuildPhase.saving": "正在写入向量存储…",
  "recall.rebuildPhase.done": "重建完成（命中缓存 {cached}，新嵌入 {added}）",
  "recall.rebuildPhase.cancelled": "已取消重建",
  "recall.rebuildPhase.error": "重建失败",
  "recall.rebuildProgressCount": "{completed}/{total} 条",
  "recall.tracesTitle": "召回执行日志",
  "recall.tracesClear": "清空日志",
  "recall.tracesEmpty": "暂无召回记录。完成一次对话生成或运行“在线试搜”后即可在此查看明细。",
  "recall.tracesSelectHint": "从左侧选择一条日志查看详情、耗时分布与命中打分。",
  "recall.filterAll": "全部",
  "recall.kind.window": "滑窗",
  "recall.kind.push": "既视感",
  "recall.kind.pull": "工具",
  "recall.kind.sandbox": "试搜",
  "recall.status.ok": "正常",
  "recall.status.empty": "无命中",
  "recall.status.partial": "降级",
  "recall.status.timeout": "超时",
  "recall.status.cancelled": "已取消",
  "recall.status.skipped": "已跳过",
  "recall.status.error": "错误",
  "recall.traceHitsCount": "{n} 条命中",
  "recall.traceMeta": "执行元数据",
  "recall.traceGenType": "生成类型",
  "recall.traceFloor": "楼层",
  "recall.traceRunId": "Run ID",
  "recall.traceSourceRunId": "源 Run ID",
  "recall.traceFilePath": "文件路径",
  "recall.traceMacroExpanded": "宏已展开",
  "recall.traceWindowRange": "滑窗区间",
  "recall.traceWindowValue": "倒数第 {from}–{to} 行（返回 {returned}/{total} 行）",
  "recall.traceYes": "是",
  "recall.traceNo": "否",
  "recall.traceTimings": "阶段耗时分布",
  "recall.timingRead": "读取",
  "recall.timingEmbedding": "向量",
  "recall.timingBm25": "BM25",
  "recall.timingRerank": "重排",
  "recall.timingTotal": "总耗时",
  "recall.traceCacheStats": "向量缓存命中：{hits} · 新嵌入：{embedded}",
  "recall.traceQueries": "查询语句",
  "recall.traceReasons": "状态说明与降级原因",
  "recall.traceHits": "命中结果 ({n})",
  "recall.tracePreview": "注入文本预览",
  "recall.tracePreviewExpand": "展开预览文本",
  "recall.tracePreviewCollapse": "收起预览文本",
  "recall.hitExpand": "展开摘要",
  "recall.hitCollapse": "收起摘要",
  "recall.hitHiddenHint": "摘要正文默认折叠（点击展开）",
  "recall.hitContextBefore": "前文",
  "recall.hitContextAfter": "后文",
  "recall.hitFallback": "重排降级",
  "recall.sandboxTitle": "在线试搜沙盒",
  "recall.sandboxDesc": "在当前聊天的 summaries.md 上实时试搜并调节重排阈值，所有临时参数均不会覆盖已保存设置。",
  "recall.sandboxQueriesLabel": "查询列表（每行 1 条，最多 6 条批量试搜）",
  "recall.sandboxQueriesPlaceholder": `例如：
角色之间的重要约定
关于遗迹钥匙的线索`,
  "recall.sandboxQueryCount": "{n}/6 条查询",
  "recall.sandboxTopK": "每查 topK",
  "recall.sandboxExcludeRecent": "排除末尾行数",
  "recall.sandboxContextLines": "上下文邻行",
  "recall.sandboxFilePath": "指定文件路径（可选）",
  "recall.sandboxFilePathPlaceholder": "留空按默认路径探测",
  "recall.sandboxRerankToggle": "本次启用 Rerank（临时覆盖）",
  "recall.sandboxRerankThreshold": "临时重排阈值",
  "recall.sandboxRun": "开始试搜",
  "recall.sandboxRunning": "检索中…",
  "recall.sandboxCancel": "取消检索",
  "recall.sandboxEmptyQuery": "请至少输入一条非空查询。",
  "recall.sandboxNoHits": "未命中符合条件的摘要条目。",
  "recall.sandboxRenderedTitle": "模型最终收到的格式化输出",
  "recall.sandboxCopyOutput": "复制输出"
}, lm = {
  "zh-Hans": rm,
  en: Id
}, Ui = Symbol("tt-persist-reader-i18n");
function am(e) {
  return (typeof navigator < "u" ? navigator.language : "en").toLowerCase().startsWith("zh") ? "zh-Hans" : "en";
}
function Bi(e) {
  const t = am(), n = lm[t];
  function s(r, l) {
    let a = n[r] ?? Id[r] ?? r;
    if (l)
      for (const [i, o] of Object.entries(l))
        a = a.replaceAll(`{${i}}`, String(o));
    return a;
  }
  return { locale: t, t: s };
}
function vt() {
  const e = Zr(Ui);
  return e || Bi();
}
const im = ["title", "aria-label"], om = {
  key: 0,
  class: "ttpr-bubble-dot is-running",
  "aria-hidden": "true"
}, cm = {
  key: 1,
  class: "ttpr-bubble-dot is-new",
  "aria-hidden": "true"
}, Sl = 46, Ds = 14, um = 6, dm = /* @__PURE__ */ ut({
  __name: "FloatingBubble",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ te(t.host.getViewport()), r = /* @__PURE__ */ te(!1), l = /* @__PURE__ */ te(null);
    let a = null, i = { x: 0, y: 0, originX: 0, originY: 0 }, o = !1, u = !1, d = null, p = !1, f = null;
    function x(I, R) {
      const D = Math.max(Ds, s.value.width - Sl - Ds), V = Math.max(Ds, s.value.height - Sl - Ds);
      return {
        x: Math.min(Math.max(Ds, Math.round(I)), D),
        y: Math.min(Math.max(Ds, Math.round(R)), V)
      };
    }
    const b = de(() => {
      if (l.value)
        return x(l.value.x, l.value.y);
      const I = t.settings.state.bubbleX, R = t.settings.state.bubbleY;
      return I !== null && R !== null ? x(I, R) : x(s.value.width - Sl - 18, s.value.height - Sl - 110);
    }), m = de(() => ({
      left: `${b.value.x}px`,
      top: `${b.value.y}px`
    }));
    function S() {
      u = !1, d !== null && (clearTimeout(d), d = null);
    }
    function k() {
      S(), u = !0, d = setTimeout(() => {
        u = !1, d = null;
      }, 350);
    }
    function _(I) {
      if (a !== null || I.button !== 0 && I.pointerType === "mouse") return;
      a = I.pointerId;
      const R = I.currentTarget;
      try {
        R?.setPointerCapture?.(I.pointerId);
      } catch {
      }
      const D = b.value;
      i = { x: I.clientX, y: I.clientY, originX: D.x, originY: D.y }, o = !1, r.value = !0;
    }
    function g(I) {
      if (!r.value || I.pointerId !== a) return;
      const R = I.clientX - i.x, D = I.clientY - i.y;
      !o && Math.hypot(R, D) >= um && (o = !0), o && (l.value = x(i.originX + R, i.originY + D));
    }
    function T(I) {
      if (!r.value || I.pointerId !== a) return;
      const R = I.currentTarget;
      try {
        R?.releasePointerCapture?.(I.pointerId);
      } catch {
      }
      const D = o, V = l.value;
      if (a = null, r.value = !1, l.value = null, o = !1, D && V) {
        k();
        const H = x(V.x, V.y);
        t.settings.update({ bubbleX: H.x, bubbleY: H.y });
      }
    }
    function A(I) {
      a !== null && I.pointerId !== a || a === null && !r.value || (o && k(), a = null, r.value = !1, l.value = null, o = !1);
    }
    function w() {
      if (u) {
        S();
        return;
      }
      t.controller.toggle();
    }
    return el(async () => {
      const I = await t.host.subscribeViewport((R) => {
        p || (s.value = R);
      });
      if (p) {
        I();
        return;
      }
      f = I;
    }), ia(() => {
      p = !0, f?.(), f = null, S();
    }), (I, R) => e.settings.state.showFloatingBubble ? (C(), E("button", {
      key: 0,
      type: "button",
      class: me(["ttpr-bubble", {
        "is-dragging": r.value,
        "is-open": e.controller.isOpen.value,
        "is-running": e.controller.isAgentRunning.value
      }]),
      style: _t(m.value),
      title: y(n)("app.bubbleTitle"),
      "aria-label": y(n)("app.bubbleTitle"),
      onPointerdown: _,
      onPointermove: g,
      onPointerup: T,
      onPointercancel: A,
      onLostpointercapture: A,
      onClick: w
    }, [
      R[0] || (R[0] = Cr('<span class="ttpr-bubble-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path><path d="M8 7h8"></path><path d="M8 11h6"></path></svg></span>', 1)),
      e.controller.isAgentRunning.value ? (C(), E("span", om)) : e.controller.hasNewVersionNotice.value ? (C(), E("span", cm)) : X("", !0)
    ], 46, im)) : X("", !0);
  }
});
function es(e) {
  return [e.runId, e.stateId].map(encodeURIComponent).join(":");
}
function Ad(e, t, n, s) {
  return [e, t, es({ runId: n, stateId: s })].join(":");
}
function Qo(e) {
  return !(!e || typeof e != "object" || typeof e.runId != "string" || !e.runId.trim() || typeof e.persistStateId != "string" || !e.persistStateId.trim() || typeof e.persistStateStatus == "string" && e.persistStateStatus.length > 0 && e.persistStateStatus !== "committed");
}
function Xo(e, t = 72) {
  if (typeof e != "string") return "";
  const n = e.replace(/\s+/g, " ").trim();
  return n.length <= t ? n : `${n.slice(0, t - 1)}…`;
}
function fm(e) {
  const t = e.swipe_info;
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t)) {
    const s = [];
    for (let r = 0; r < t.length; r++) {
      const l = t[r];
      l && typeof l == "object" && s.push([r, l]);
    }
    return s;
  }
  const n = [];
  for (const [s, r] of Object.entries(t)) {
    const l = Number(s);
    Number.isInteger(l) && l >= 0 && r && typeof r == "object" && n.push([l, r]);
  }
  return n.sort((s, r) => s[0] - r[0]), n;
}
function pm(e, t) {
  return !!(e.extra?.tt_swipe_cold === !0 || Array.isArray(e.swipes) && (e.swipes.some((n) => n === null) || e.swipes.length > 1 && t < e.swipes.length));
}
function hm(e, t) {
  if (!e || e.is_user === !0 || e.is_system === !0)
    return null;
  const n = typeof e.swipe_id == "number" && Number.isInteger(e.swipe_id) && e.swipe_id >= 0 ? e.swipe_id : 0, s = typeof e.name == "string" && e.name.trim() ? e.name.trim() : "Assistant", r = fm(e), l = new Map(r), a = e.extra?.tauritavern?.agent;
  l.has(n) || l.set(n, {});
  const i = [];
  for (const [u, d] of l) {
    const p = u === n;
    let f = d.extra?.tauritavern?.agent;
    if (p && a) {
      if (Qo(a)) f = a;
      else if (a.runId === f?.runId && a.persistStateStatus) continue;
    }
    if (!Qo(f)) continue;
    const x = Array.isArray(e.swipes) ? e.swipes[u] : void 0;
    i.push({
      id: Ad(t, u, f.runId, f.persistStateId),
      messageIndex: t,
      swipeIndex: u,
      isActiveSwipe: u === n,
      runId: f.runId,
      stateId: f.persistStateId,
      baseStateId: typeof f.persistBaseStateId == "string" && f.persistBaseStateId.trim() ? f.persistBaseStateId.trim() : null,
      changeCount: typeof f.persistChangeCount == "number" ? f.persistChangeCount : 0,
      status: f.persistStateStatus ?? "committed",
      characterName: s,
      previewSnippet: Xo(x ?? (u === n ? e.mes : "")),
      timestamp: d.gen_finished ?? d.send_date ?? e.send_date
    });
  }
  i.sort((u, d) => u.swipeIndex - d.swipeIndex);
  const o = i.find((u) => u.isActiveSwipe) ?? null;
  return {
    messageIndex: t,
    activeSwipeIndex: n,
    characterName: s,
    swipes: i,
    activeVersion: o,
    hasColdSwipes: pm(e, r.length),
    hasAnyPersist: i.length > 0,
    previewSnippet: o?.previewSnippet || Xo(e.mes)
  };
}
function Fr(e, t, n) {
  const s = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const l = hm(e[r], t + r);
    l && l.hasAnyPersist && s.push(l);
  }
  return s;
}
function fi(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.messageIndex, s);
  for (const s of t)
    n.set(s.messageIndex, s);
  return [...n.values()].sort((s, r) => r.messageIndex - s.messageIndex);
}
function Hi(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e].sort((s, r) => s.messageIndex - r.messageIndex);
  for (const s of n)
    for (const r of s.swipes) {
      const l = t.get(r.stateId) ?? [];
      l.push(r), t.set(r.stateId, l);
    }
  return t;
}
function hs(e, t) {
  if (!t) return null;
  for (const n of e)
    for (const s of n.swipes)
      if (s.id === t) return s;
  return null;
}
function Ur(e, t, n = Hi(t)) {
  if (!e.baseStateId) return null;
  const s = n.get(e.baseStateId) ?? [];
  for (let r = s.length - 1; r >= 0; r--) {
    const l = s[r];
    if (l.id !== e.id && (l.messageIndex < e.messageIndex || l.messageIndex === e.messageIndex && l.swipeIndex < e.swipeIndex))
      return l;
  }
  return null;
}
function Jo(e, t) {
  for (const n of e) {
    const s = n.activeVersion;
    if (s && (!t || !t.has(s.runId)))
      return s;
    for (let r = n.swipes.length - 1; r >= 0; r--) {
      const l = n.swipes[r];
      if (!t || !t.has(l.runId))
        return l;
    }
  }
  return null;
}
function zi(e, t = 8) {
  if (!e) return "—";
  const n = e.startsWith("run_") ? e.slice(4) : e;
  return n.length <= t ? n : n.slice(0, t);
}
const Xr = [
  {
    id: "claude-paper",
    colorScheme: "light",
    swatches: { sidebar: "#f0eee6", canvas: "#faf9f5", accent: "#c96442", ink: "#141413" }
  },
  {
    id: "claude-ink",
    colorScheme: "dark",
    swatches: { sidebar: "#1b1a18", canvas: "#242422", accent: "#d97757", ink: "#f2f0e8" }
  },
  {
    id: "parchment",
    colorScheme: "light",
    swatches: { sidebar: "#eae1ce", canvas: "#f5efe1", accent: "#b85838", ink: "#231d16" }
  },
  {
    id: "notion",
    colorScheme: "light",
    swatches: { sidebar: "#f7f7f5", canvas: "#ffffff", accent: "#2383e2", ink: "#37352f" }
  },
  {
    id: "obsidian",
    colorScheme: "dark",
    swatches: { sidebar: "#161616", canvas: "#1e1e1e", accent: "#8b6cef", ink: "#dcddde" }
  }
], mm = new Set(Xr.map((e) => e.id)), gm = /* @__PURE__ */ new Set(["theme", "editorial", "serif", "sans", "system", "host"]), vm = /* @__PURE__ */ new Set(["narrow", "comfortable", "wide"]), nn = {
  showFloatingBubble: !0,
  bubbleX: null,
  bubbleY: null,
  theme: "claude-paper",
  fontPairing: "theme",
  fontSize: 16,
  readingWidth: "comfortable",
  focusMode: !1,
  markdownRenderer: "gfm",
  defaultDiffLayout: "unified",
  defaultFloorLimit: 10,
  showChangedFilesOnly: !1,
  showToc: !0
}, Zo = "tt-persist-reader", ec = "settings", Md = "tt-persist-reader:settings", bm = 150;
function ym(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(5, Math.min(50, Math.round(t))) : nn.defaultFloorLimit;
}
function wm(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(13, Math.min(22, Math.round(t))) : nn.fontSize;
}
function tc(e) {
  if (!e || typeof e != "object")
    return { ...nn };
  const t = e;
  return {
    showFloatingBubble: typeof t.showFloatingBubble == "boolean" ? t.showFloatingBubble : nn.showFloatingBubble,
    bubbleX: typeof t.bubbleX == "number" && Number.isFinite(t.bubbleX) ? t.bubbleX : null,
    bubbleY: typeof t.bubbleY == "number" && Number.isFinite(t.bubbleY) ? t.bubbleY : null,
    theme: typeof t.theme == "string" && mm.has(t.theme) ? t.theme : nn.theme,
    fontPairing: typeof t.fontPairing == "string" && gm.has(t.fontPairing) ? t.fontPairing : nn.fontPairing,
    fontSize: wm(t.fontSize),
    readingWidth: typeof t.readingWidth == "string" && vm.has(t.readingWidth) ? t.readingWidth : nn.readingWidth,
    focusMode: typeof t.focusMode == "boolean" ? t.focusMode : nn.focusMode,
    markdownRenderer: t.markdownRenderer === "legacy" ? "legacy" : "gfm",
    defaultDiffLayout: t.defaultDiffLayout === "split" ? "split" : "unified",
    defaultFloorLimit: ym(t.defaultFloorLimit),
    showChangedFilesOnly: typeof t.showChangedFilesOnly == "boolean" ? t.showChangedFilesOnly : nn.showChangedFilesOnly,
    showToc: typeof t.showToc == "boolean" ? t.showToc : nn.showToc
  };
}
function Na(e) {
  if (!e || typeof e != "object")
    return { hasMeta: !1, updatedAt: 0, rev: 0 };
  const t = e, n = typeof t._updatedAt == "number" && Number.isFinite(t._updatedAt) && t._updatedAt > 0 ? t._updatedAt : 0, s = typeof t._rev == "number" && Number.isFinite(t._rev) && t._rev > 0 ? t._rev : 0;
  return {
    hasMeta: n > 0 || s > 0,
    updatedAt: n,
    rev: s
  };
}
function km(e, t) {
  return t.hasMeta ? e.hasMeta ? t.updatedAt !== e.updatedAt ? t.updatedAt > e.updatedAt : t.rev > e.rev : !0 : !1;
}
function _m() {
  if (typeof localStorage > "u") return null;
  try {
    const e = localStorage.getItem(Md);
    if (!e) return null;
    const t = JSON.parse(e);
    return t && typeof t == "object" ? t : null;
  } catch {
    return null;
  }
}
function Da(e) {
  if (!(typeof localStorage > "u"))
    try {
      localStorage.setItem(Md, JSON.stringify(e));
    } catch {
    }
}
function xm(e) {
  const t = /* @__PURE__ */ ra({ ...nn });
  let n = null, s = 0, r = 0, l = 0, a = null, i = !1, o = [];
  function u(A, w) {
    return {
      showFloatingBubble: t.showFloatingBubble,
      bubbleX: t.bubbleX,
      bubbleY: t.bubbleY,
      theme: t.theme,
      fontPairing: t.fontPairing,
      fontSize: t.fontSize,
      readingWidth: t.readingWidth,
      focusMode: t.focusMode,
      markdownRenderer: t.markdownRenderer,
      defaultDiffLayout: t.defaultDiffLayout,
      defaultFloorLimit: t.defaultFloorLimit,
      showChangedFilesOnly: t.showChangedFilesOnly,
      showToc: t.showToc,
      _updatedAt: w,
      _rev: A
    };
  }
  function d() {
    const A = Date.now();
    return r = A > r ? A : r + 1, s += 1, { rev: s, updatedAt: r };
  }
  function p(A) {
    if (o.length === 0) return;
    const w = [];
    for (const I of o)
      I.targetRev <= A ? I.resolve() : w.push(I);
    o = w;
  }
  function f(A) {
    return l >= A ? Promise.resolve() : new Promise((w) => {
      o.push({ targetRev: A, resolve: w });
    });
  }
  async function x(A) {
    const w = e();
    if (w?.setJson)
      try {
        await w.setJson({
          namespace: Zo,
          key: ec,
          value: A
        }), Da(A);
        return;
      } catch (I) {
        console.warn("[Persist Reader] Failed to persist to api.extension.store, using local fallback.", I);
      }
    Da(A);
  }
  function b() {
    return a ? (i = !0, a) : (a = (async () => {
      try {
        for (; ; ) {
          n !== null && (clearTimeout(n), n = null), i = !1;
          const w = s;
          if (w <= l) {
            p(l);
            break;
          }
          const I = u(w, r);
          if (await x(I), l = Math.max(l, w), p(l), !(i && s > l))
            break;
        }
      } finally {
        a = null, i && s > l && b();
      }
    })(), a);
  }
  function m(A) {
    const w = f(A);
    return n !== null && clearTimeout(n), n = setTimeout(() => {
      n = null, b();
    }, bm), w;
  }
  async function S() {
    const A = s;
    let w = null;
    const I = e();
    if (I?.tryGetJson)
      try {
        const V = await I.tryGetJson({ namespace: Zo, key: ec });
        V?.found && V.value && typeof V.value == "object" && (w = V.value);
      } catch (V) {
        console.warn("[Persist Reader] Failed to read from api.extension.store.", V);
      }
    const R = _m();
    if (s !== A)
      return;
    let D = null;
    if (w && R) {
      const V = Na(w), H = Na(R);
      D = km(V, H) ? R : w;
    } else
      D = w ?? R;
    if (D) {
      const V = Na(D);
      Object.assign(t, tc(D)), r = Math.max(r, V.updatedAt), s = Math.max(s, V.rev), l = s;
    }
  }
  async function k(A) {
    const w = tc({ ...t, ...A });
    Object.assign(t, w);
    const { rev: I } = d();
    await m(I);
  }
  async function _() {
    await k({ bubbleX: null, bubbleY: null });
  }
  async function g() {
    n !== null && (clearTimeout(n), n = null);
    const A = s;
    if (A > l) {
      Da(u(A, r));
      const w = f(A);
      b(), await w;
      return;
    }
    a && await a;
  }
  async function T() {
    await g(), n !== null && (clearTimeout(n), n = null);
  }
  return {
    state: t,
    load: S,
    update: k,
    resetBubblePosition: _,
    flush: g,
    dispose: T
  };
}
const tl = Symbol("tt-persist-reader-recall-ui"), Sm = ["width", "height"], Tm = {
  key: 3,
  d: "m9 18 6-6-6-6"
}, Cm = {
  key: 4,
  d: "m6 9 6 6 6-6"
}, Em = {
  key: 5,
  d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"
}, Im = {
  key: 6,
  d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"
}, Am = {
  key: 13,
  d: "M20 6 9 17l-5-5"
}, Mm = {
  key: 15,
  d: "m18 15-6-6-6 6"
}, Rm = {
  key: 16,
  d: "m6 9 6 6 6-6"
}, $m = {
  key: 24,
  d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
}, Lm = {
  key: 28,
  d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
}, Pm = {
  key: 30,
  points: "6 3 20 12 6 21 6 3"
}, Om = {
  key: 31,
  width: "14",
  height: "14",
  x: "5",
  y: "5",
  rx: "2"
}, we = /* @__PURE__ */ ut({
  __name: "Icon",
  props: {
    name: {},
    size: { default: 15 }
  },
  setup(e) {
    return (t, n) => (C(), E("svg", {
      class: "ttpr-svg-icon",
      width: e.size,
      height: e.size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    }, [
      e.name === "book" ? (C(), E(ee, { key: 0 }, [
        n[0] || (n[0] = c("path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" }, null, -1)),
        n[1] || (n[1] = c("path", { d: "M8 7h8" }, null, -1)),
        n[2] || (n[2] = c("path", { d: "M8 11h5" }, null, -1))
      ], 64)) : e.name === "refresh" ? (C(), E(ee, { key: 1 }, [
        n[3] || (n[3] = c("path", { d: "M21 12a9 9 0 1 1-2.64-6.36" }, null, -1)),
        n[4] || (n[4] = c("path", { d: "M21 3v6h-6" }, null, -1))
      ], 64)) : e.name === "close" ? (C(), E(ee, { key: 2 }, [
        n[5] || (n[5] = c("path", { d: "M18 6 6 18" }, null, -1)),
        n[6] || (n[6] = c("path", { d: "m6 6 12 12" }, null, -1))
      ], 64)) : e.name === "chevron-right" ? (C(), E("path", Tm)) : e.name === "chevron-down" ? (C(), E("path", Cm)) : e.name === "folder" ? (C(), E("path", Em)) : e.name === "folder-open" ? (C(), E("path", Im)) : e.name === "file-text" ? (C(), E(ee, { key: 7 }, [
        n[7] || (n[7] = Cr('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path>', 5))
      ], 64)) : e.name === "file-code" ? (C(), E(ee, { key: 8 }, [
        n[8] || (n[8] = c("path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }, null, -1)),
        n[9] || (n[9] = c("path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }, null, -1)),
        n[10] || (n[10] = c("path", { d: "m10 13-2 2 2 2" }, null, -1)),
        n[11] || (n[11] = c("path", { d: "m14 17 2-2-2-2" }, null, -1))
      ], 64)) : e.name === "diff" ? (C(), E(ee, { key: 9 }, [
        n[12] || (n[12] = c("path", { d: "M12 3v14" }, null, -1)),
        n[13] || (n[13] = c("path", { d: "M5 10h14" }, null, -1)),
        n[14] || (n[14] = c("path", { d: "M5 21h14" }, null, -1))
      ], 64)) : e.name === "code" ? (C(), E(ee, { key: 10 }, [
        n[15] || (n[15] = c("path", { d: "m16 18 6-6-6-6" }, null, -1)),
        n[16] || (n[16] = c("path", { d: "m8 6-6 6 6 6" }, null, -1))
      ], 64)) : e.name === "eye" ? (C(), E(ee, { key: 11 }, [
        n[17] || (n[17] = c("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }, null, -1)),
        n[18] || (n[18] = c("circle", {
          cx: "12",
          cy: "12",
          r: "3"
        }, null, -1))
      ], 64)) : e.name === "copy" ? (C(), E(ee, { key: 12 }, [
        n[19] || (n[19] = c("rect", {
          width: "14",
          height: "14",
          x: "8",
          y: "8",
          rx: "2",
          ry: "2"
        }, null, -1)),
        n[20] || (n[20] = c("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }, null, -1))
      ], 64)) : e.name === "check" ? (C(), E("path", Am)) : e.name === "toc" ? (C(), E(ee, { key: 14 }, [
        n[21] || (n[21] = Cr('<path d="M3 5h1"></path><path d="M3 12h1"></path><path d="M3 19h1"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h9"></path>', 6))
      ], 64)) : e.name === "arrow-up" ? (C(), E("path", Mm)) : e.name === "arrow-down" ? (C(), E("path", Rm)) : e.name === "palette" ? (C(), E(ee, { key: 17 }, [
        n[22] || (n[22] = Cr('<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"></path>', 5))
      ], 64)) : e.name === "panel-left" ? (C(), E(ee, { key: 18 }, [
        n[23] || (n[23] = c("rect", {
          width: "18",
          height: "18",
          x: "3",
          y: "3",
          rx: "2"
        }, null, -1)),
        n[24] || (n[24] = c("path", { d: "M9 3v18" }, null, -1))
      ], 64)) : e.name === "swap" ? (C(), E(ee, { key: 19 }, [
        n[25] || (n[25] = c("path", { d: "m16 3 4 4-4 4" }, null, -1)),
        n[26] || (n[26] = c("path", { d: "M20 7H4" }, null, -1)),
        n[27] || (n[27] = c("path", { d: "m8 21-4-4 4-4" }, null, -1)),
        n[28] || (n[28] = c("path", { d: "M4 17h16" }, null, -1))
      ], 64)) : e.name === "info" ? (C(), E(ee, { key: 20 }, [
        n[29] || (n[29] = c("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }, null, -1)),
        n[30] || (n[30] = c("path", { d: "M12 16v-4" }, null, -1)),
        n[31] || (n[31] = c("path", { d: "M12 8h.01" }, null, -1))
      ], 64)) : e.name === "layers" ? (C(), E(ee, { key: 21 }, [
        n[32] || (n[32] = c("path", { d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" }, null, -1)),
        n[33] || (n[33] = c("path", { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" }, null, -1)),
        n[34] || (n[34] = c("path", { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" }, null, -1))
      ], 64)) : e.name === "sparkles" ? (C(), E(ee, { key: 22 }, [
        n[35] || (n[35] = c("path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }, null, -1)),
        n[36] || (n[36] = c("path", { d: "M20 3v4" }, null, -1)),
        n[37] || (n[37] = c("path", { d: "M22 5h-4" }, null, -1))
      ], 64)) : e.name === "sliders" ? (C(), E(ee, { key: 23 }, [
        n[38] || (n[38] = Cr('<line x1="21" x2="14" y1="4" y2="4"></line><line x1="10" x2="3" y1="4" y2="4"></line><line x1="21" x2="12" y1="12" y2="12"></line><line x1="8" x2="3" y1="12" y2="12"></line><line x1="21" x2="16" y1="20" y2="20"></line><line x1="12" x2="3" y1="20" y2="20"></line><line x1="14" x2="14" y1="2" y2="6"></line><line x1="8" x2="8" y1="10" y2="14"></line><line x1="16" x2="16" y1="18" y2="22"></line>', 9))
      ], 64)) : e.name === "activity" ? (C(), E("path", $m)) : e.name === "search" ? (C(), E(ee, { key: 25 }, [
        n[39] || (n[39] = c("circle", {
          cx: "11",
          cy: "11",
          r: "8"
        }, null, -1)),
        n[40] || (n[40] = c("path", { d: "m21 21-4.3-4.3" }, null, -1))
      ], 64)) : e.name === "database" ? (C(), E(ee, { key: 26 }, [
        n[41] || (n[41] = c("ellipse", {
          cx: "12",
          cy: "5",
          rx: "9",
          ry: "3"
        }, null, -1)),
        n[42] || (n[42] = c("path", { d: "M3 5v14a9 3 0 0 0 18 0V5" }, null, -1)),
        n[43] || (n[43] = c("path", { d: "M3 12a9 3 0 0 0 18 0" }, null, -1))
      ], 64)) : e.name === "key" ? (C(), E(ee, { key: 27 }, [
        n[44] || (n[44] = c("path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" }, null, -1)),
        n[45] || (n[45] = c("path", { d: "m21 2-9.6 9.6" }, null, -1)),
        n[46] || (n[46] = c("circle", {
          cx: "7.5",
          cy: "15.5",
          r: "5.5"
        }, null, -1))
      ], 64)) : e.name === "shield" ? (C(), E("path", Lm)) : e.name === "trash" ? (C(), E(ee, { key: 29 }, [
        n[47] || (n[47] = c("path", { d: "M3 6h18" }, null, -1)),
        n[48] || (n[48] = c("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }, null, -1)),
        n[49] || (n[49] = c("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }, null, -1))
      ], 64)) : e.name === "play" ? (C(), E("polygon", Pm)) : e.name === "stop" ? (C(), E("rect", Om)) : e.name === "alert" ? (C(), E(ee, { key: 32 }, [
        n[50] || (n[50] = c("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }, null, -1)),
        n[51] || (n[51] = c("path", { d: "M12 9v4" }, null, -1)),
        n[52] || (n[52] = c("path", { d: "M12 17h.01" }, null, -1))
      ], 64)) : e.name === "clock" ? (C(), E(ee, { key: 33 }, [
        n[53] || (n[53] = c("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }, null, -1)),
        n[54] || (n[54] = c("polyline", { points: "12 6 12 12 16 14" }, null, -1))
      ], 64)) : e.name === "terminal" ? (C(), E(ee, { key: 34 }, [
        n[55] || (n[55] = c("polyline", { points: "4 17 10 11 4 5" }, null, -1)),
        n[56] || (n[56] = c("line", {
          x1: "12",
          x2: "20",
          y1: "19",
          y2: "19"
        }, null, -1))
      ], 64)) : e.name === "plug" ? (C(), E(ee, { key: 35 }, [
        n[57] || (n[57] = c("path", { d: "M12 22v-5" }, null, -1)),
        n[58] || (n[58] = c("path", { d: "M9 8V2" }, null, -1)),
        n[59] || (n[59] = c("path", { d: "M15 8V2" }, null, -1)),
        n[60] || (n[60] = c("path", { d: "M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" }, null, -1))
      ], 64)) : X("", !0)
    ], 8, Sm));
  }
}), Nm = ["aria-label"], Dm = { class: "ttpr-popover-head" }, Fm = { class: "ttpr-popover-title" }, Um = ["aria-label"], Bm = { class: "ttpr-popover-section" }, Hm = { class: "ttpr-popover-label" }, zm = { class: "ttpr-theme-grid" }, Km = ["onClick"], qm = { class: "ttpr-swatch-lines" }, Vm = { class: "ttpr-theme-text" }, Wm = { class: "ttpr-theme-name" }, jm = { class: "ttpr-theme-desc" }, Gm = { class: "ttpr-popover-section" }, Ym = { class: "ttpr-popover-label-row" }, Qm = { class: "ttpr-popover-label" }, Xm = { class: "ttpr-popover-subhint" }, Jm = { class: "ttpr-pill-group is-wrap" }, Zm = ["onClick"], eg = { class: "ttpr-popover-row" }, tg = { class: "ttpr-popover-half" }, ng = { class: "ttpr-popover-label" }, sg = { class: "ttpr-stepper" }, rg = ["disabled"], lg = { class: "ttpr-step-val" }, ag = ["disabled"], ig = { class: "ttpr-popover-half" }, og = { class: "ttpr-popover-label" }, cg = { class: "ttpr-pill-group" }, ug = ["onClick"], dg = { class: "ttpr-popover-section ttpr-popover-footer-sec" }, fg = { class: "ttpr-popover-label" }, pg = { class: "ttpr-pill-group" }, hg = /* @__PURE__ */ ut({
  __name: "AppearancePopover",
  props: {
    settings: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, s = t, { t: r } = vt(), l = ["theme", "editorial", "serif", "sans", "system", "host"], a = ["narrow", "comfortable", "wide"], i = de(() => {
      const k = n.settings.state.fontPairing;
      if (k !== "theme")
        return r(`appearance.fontHint.${k}`);
      const _ = n.settings.state.theme;
      return r(_ === "parchment" ? "appearance.fontHint.serif" : _ === "notion" || _ === "obsidian" ? "appearance.fontHint.sans" : "appearance.fontHint.editorial");
    });
    function o(k) {
      return r(`appearance.theme.${k}`);
    }
    function u(k) {
      return r(`appearance.theme.${k}.desc`);
    }
    function d(k) {
      return r(`appearance.font.${k}`);
    }
    function p(k) {
      return r(`appearance.width.${k}`);
    }
    function f(k) {
      n.settings.update({ theme: k });
    }
    function x(k) {
      n.settings.update({ fontPairing: k });
    }
    function b(k) {
      n.settings.update({ readingWidth: k });
    }
    function m(k) {
      n.settings.update({ fontSize: n.settings.state.fontSize + k });
    }
    function S(k) {
      n.settings.update({ markdownRenderer: k });
    }
    return (k, _) => (C(), E("div", {
      class: "ttpr-popover ttpr-appearance-popover",
      role: "dialog",
      "aria-label": y(r)("appearance.title")
    }, [
      c("div", Dm, [
        c("span", Fm, h(y(r)("appearance.title")), 1),
        c("button", {
          type: "button",
          class: "ttpr-ghost-icon-btn",
          "aria-label": y(r)("app.close"),
          onClick: _[0] || (_[0] = (g) => s("close"))
        }, [
          oe(we, {
            name: "close",
            size: 14
          })
        ], 8, Um)
      ]),
      c("div", Bm, [
        c("div", Hm, h(y(r)("appearance.themes")), 1),
        c("div", zm, [
          (C(!0), E(ee, null, Re(y(Xr), (g) => (C(), E("button", {
            key: g.id,
            type: "button",
            class: me(["ttpr-theme-option", { "is-active": e.settings.state.theme === g.id }]),
            onClick: (T) => f(g.id)
          }, [
            c("span", {
              class: "ttpr-swatch",
              style: _t({ background: g.swatches.canvas, borderColor: g.swatches.ink + "24" }),
              "aria-hidden": "true"
            }, [
              c("span", {
                class: "ttpr-swatch-rail",
                style: _t({ background: g.swatches.sidebar })
              }, null, 4),
              c("span", qm, [
                c("span", {
                  class: "ttpr-swatch-bar is-title",
                  style: _t({ background: g.swatches.ink })
                }, null, 4),
                c("span", {
                  class: "ttpr-swatch-bar",
                  style: _t({ background: g.swatches.ink + "55" })
                }, null, 4),
                c("span", {
                  class: "ttpr-swatch-accent",
                  style: _t({ background: g.swatches.accent })
                }, null, 4)
              ])
            ], 4),
            c("span", Vm, [
              c("span", Wm, h(o(g.id)), 1),
              c("span", jm, h(u(g.id)), 1)
            ]),
            e.settings.state.theme === g.id ? (C(), Bt(we, {
              key: 0,
              name: "check",
              size: 14,
              class: "ttpr-theme-check"
            })) : X("", !0)
          ], 10, Km))), 128))
        ])
      ]),
      c("div", Gm, [
        c("div", Ym, [
          c("span", Qm, h(y(r)("appearance.fontPairing")), 1),
          c("span", Xm, h(i.value), 1)
        ]),
        c("div", Jm, [
          (C(), E(ee, null, Re(l, (g) => c("button", {
            key: g,
            type: "button",
            class: me(["ttpr-pill-opt", { "is-active": e.settings.state.fontPairing === g }]),
            onClick: (T) => x(g)
          }, h(d(g)), 11, Zm)), 64))
        ])
      ]),
      c("div", eg, [
        c("div", tg, [
          c("div", ng, h(y(r)("appearance.fontSize")), 1),
          c("div", sg, [
            c("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize <= 13,
              onClick: _[1] || (_[1] = (g) => m(-1))
            }, " A− ", 8, rg),
            c("span", lg, h(e.settings.state.fontSize) + "px", 1),
            c("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize >= 22,
              onClick: _[2] || (_[2] = (g) => m(1))
            }, " A+ ", 8, ag)
          ])
        ]),
        c("div", ig, [
          c("div", og, h(y(r)("appearance.width")), 1),
          c("div", cg, [
            (C(), E(ee, null, Re(a, (g) => c("button", {
              key: g,
              type: "button",
              class: me(["ttpr-pill-opt", { "is-active": e.settings.state.readingWidth === g }]),
              onClick: (T) => b(g)
            }, h(p(g)), 11, ug)), 64))
          ])
        ])
      ]),
      c("div", dg, [
        c("div", fg, h(y(r)("settings.renderer")), 1),
        c("div", pg, [
          c("button", {
            type: "button",
            class: me(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "gfm" }]),
            onClick: _[3] || (_[3] = (g) => S("gfm"))
          }, h(y(r)("reader.rendererGfm")), 3),
          c("button", {
            type: "button",
            class: me(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "legacy" }]),
            onClick: _[4] || (_[4] = (g) => S("legacy"))
          }, h(y(r)("reader.rendererLegacy")), 3)
        ])
      ])
    ], 8, Nm));
  }
});
class Rd {
  diff(t, n, s = {}) {
    let r;
    typeof s == "function" ? (r = s, s = {}) : "callback" in s && (r = s.callback);
    const l = this.castInput(t, s), a = this.castInput(n, s), i = this.removeEmpty(this.tokenize(l, s)), o = this.removeEmpty(this.tokenize(a, s));
    return this.diffWithOptionsObj(i, o, s, r);
  }
  diffWithOptionsObj(t, n, s, r) {
    var l;
    const a = (_) => {
      if (_ = this.postProcess(_, s), r) {
        setTimeout(function() {
          r(_);
        }, 0);
        return;
      } else
        return _;
    }, i = n.length, o = t.length;
    let u = 1, d = i + o;
    s.maxEditLength != null && (d = Math.min(d, s.maxEditLength));
    const p = (l = s.timeout) !== null && l !== void 0 ? l : 1 / 0, f = Date.now() + p, x = [{ oldPos: -1, lastComponent: void 0 }];
    let b = this.extractCommon(x[0], n, t, 0, s);
    if (x[0].oldPos + 1 >= o && b + 1 >= i)
      return a(this.buildValues(x[0].lastComponent, n, t));
    let m = -1 / 0, S = 1 / 0;
    const k = () => {
      for (let _ = Math.max(m, -u); _ <= Math.min(S, u); _ += 2) {
        let g;
        const T = x[_ - 1], A = x[_ + 1];
        T && (x[_ - 1] = void 0);
        let w = !1;
        if (A) {
          const R = A.oldPos - _;
          w = A && 0 <= R && R < i;
        }
        const I = T && T.oldPos + 1 < o;
        if (!w && !I) {
          x[_] = void 0;
          continue;
        }
        if (!I || w && T.oldPos < A.oldPos ? g = this.addToPath(A, !0, !1, 0, s) : g = this.addToPath(T, !1, !0, 1, s), b = this.extractCommon(g, n, t, _, s), g.oldPos + 1 >= o && b + 1 >= i)
          return a(this.buildValues(g.lastComponent, n, t)) || !0;
        x[_] = g, g.oldPos + 1 >= o && (S = Math.min(S, _ - 1)), b + 1 >= i && (m = Math.max(m, _ + 1));
      }
      u++;
    };
    if (r)
      (function _() {
        setTimeout(function() {
          if (u > d || Date.now() > f)
            return r(void 0);
          k() || _();
        }, 0);
      })();
    else
      for (; u <= d && Date.now() <= f; ) {
        const _ = k();
        if (_)
          return _;
      }
  }
  addToPath(t, n, s, r, l) {
    const a = t.lastComponent;
    return a && !l.oneChangePerToken && a.added === n && a.removed === s ? {
      oldPos: t.oldPos + r,
      lastComponent: { count: a.count + 1, added: n, removed: s, previousComponent: a.previousComponent }
    } : {
      oldPos: t.oldPos + r,
      lastComponent: { count: 1, added: n, removed: s, previousComponent: a }
    };
  }
  extractCommon(t, n, s, r, l) {
    const a = n.length, i = s.length;
    let o = t.oldPos, u = o - r, d = 0;
    for (; u + 1 < a && o + 1 < i && this.equals(s[o + 1], n[u + 1], l); )
      u++, o++, d++, l.oneChangePerToken && (t.lastComponent = { count: 1, previousComponent: t.lastComponent, added: !1, removed: !1 });
    return d && !l.oneChangePerToken && (t.lastComponent = { count: d, previousComponent: t.lastComponent, added: !1, removed: !1 }), t.oldPos = o, u;
  }
  equals(t, n, s) {
    return s.comparator ? s.comparator(t, n) : t === n || !!s.ignoreCase && t.toLowerCase() === n.toLowerCase();
  }
  removeEmpty(t) {
    const n = [];
    for (let s = 0; s < t.length; s++)
      t[s] && n.push(t[s]);
    return n;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  castInput(t, n) {
    return t;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  tokenize(t, n) {
    return Array.from(t);
  }
  join(t) {
    return t.join("");
  }
  postProcess(t, n) {
    return t;
  }
  get useLongestToken() {
    return !1;
  }
  buildValues(t, n, s) {
    const r = [];
    let l;
    for (; t; )
      r.push(t), l = t.previousComponent, delete t.previousComponent, t = l;
    r.reverse();
    const a = r.length;
    let i = 0, o = 0, u = 0;
    for (; i < a; i++) {
      const d = r[i];
      if (d.removed)
        d.value = this.join(s.slice(u, u + d.count)), u += d.count;
      else {
        if (!d.added && this.useLongestToken) {
          let p = n.slice(o, o + d.count);
          p = p.map(function(f, x) {
            const b = s[u + x];
            return b.length > f.length ? b : f;
          }), d.value = this.join(p);
        } else
          d.value = this.join(n.slice(o, o + d.count));
        o += d.count, d.added || (u += d.count);
      }
    }
    return r;
  }
}
const nc = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
class mg extends Rd {
  tokenize(t) {
    const n = new RegExp(`(\\r?\\n)|[${nc}]+|[^\\S\\n\\r]+|[^${nc}]`, "ug");
    return t.match(n) || [];
  }
}
const gg = new mg();
function vg(e, t, n) {
  return gg.diff(e, t, n);
}
class bg extends Rd {
  tokenize(t) {
    return t.slice();
  }
  join(t) {
    return t;
  }
  removeEmpty(t) {
    return t;
  }
}
const yg = new bg();
function wg(e, t, n) {
  return yg.diff(e, t, n);
}
const kg = 4, _g = 8e3, xg = 4e5, sc = 40, rc = 1500;
function lc(e) {
  return e.replace(/\r\n?/g, `
`);
}
function ac(e) {
  if (!e) return [];
  const t = e.split(`
`);
  return t.length > 1 && t[t.length - 1] === "" && t.pop(), t;
}
function Sg(e) {
  let t = 0;
  for (; t < e.length; ) {
    if (e[t].kind !== "removed") {
      t++;
      continue;
    }
    const n = t;
    for (; t < e.length && e[t].kind === "removed"; ) t++;
    const s = t;
    for (; t < e.length && e[t].kind === "added"; ) t++;
    const r = s - n, l = t - s;
    if (r === 0 || l === 0 || r > sc || l > sc)
      continue;
    const a = Math.min(r, l);
    for (let i = 0; i < a; i++) {
      const o = e[n + i], u = e[s + i];
      if (o.text.length > rc || u.text.length > rc)
        continue;
      const d = vg(o.text, u.text), p = [], f = [];
      for (const x of d)
        x.added ? f.push({ text: x.value, kind: "added" }) : x.removed ? p.push({ text: x.value, kind: "removed" }) : (p.push({ text: x.value, kind: "same" }), f.push({ text: x.value, kind: "same" }));
      o.inlineTokens = p, u.inlineTokens = f;
    }
  }
}
function Tg(e, t) {
  const n = [];
  let s = [], r = 0;
  const l = () => {
    s.length !== 0 && (Sg(s), n.push({
      kind: "hunk",
      id: `hunk-${r++}`,
      rows: s
    }), s = []);
  };
  for (let a = 0; a < e.length; a++) {
    const i = e[a];
    if (i.kind === "added") {
      for (let b = 0; b < i.lines.length; b++)
        s.push({
          kind: "added",
          oldLine: null,
          newLine: i.newStart + b,
          text: i.lines[b]
        });
      continue;
    }
    if (i.kind === "removed") {
      for (let b = 0; b < i.lines.length; b++)
        s.push({
          kind: "removed",
          oldLine: i.oldStart + b,
          newLine: null,
          text: i.lines[b]
        });
      continue;
    }
    const o = a > 0, u = a < e.length - 1, d = i.lines.length, p = o ? Math.min(t, d) : 0, f = u ? Math.min(t, d - p) : 0, x = d - p - f;
    if (x <= 2) {
      for (let b = 0; b < d; b++)
        s.push({
          kind: "context",
          oldLine: i.oldStart + b,
          newLine: i.newStart + b,
          text: i.lines[b]
        });
      continue;
    }
    for (let b = 0; b < p; b++)
      s.push({
        kind: "context",
        oldLine: i.oldStart + b,
        newLine: i.newStart + b,
        text: i.lines[b]
      });
    l(), n.push({
      kind: "collapsed",
      id: `fold-${r++}`,
      hiddenCount: x,
      oldStart: i.oldStart + p,
      newStart: i.newStart + p,
      lines: i.lines.slice(p, d - f)
    });
    for (let b = d - f; b < d; b++)
      s.push({
        kind: "context",
        oldLine: i.oldStart + b,
        newLine: i.newStart + b,
        text: i.lines[b]
      });
  }
  return l(), n;
}
function Cg(e, t, n) {
  const s = n?.contextLines ?? kg, r = n?.maxMiddleLines ?? _g, l = n?.maxMiddleChars ?? xg, a = n?.force ?? !1, i = lc(e), o = lc(t), u = i.endsWith(`
`), d = o.endsWith(`
`), p = ac(i), f = ac(o), x = p.length > 0 && f.length > 0 && u !== d;
  let b = 0;
  const m = Math.min(p.length, f.length);
  for (; b < m && p[b] === f[b]; )
    b++;
  if (b === p.length && b === f.length) {
    const H = !x && e !== t;
    return {
      identical: !x && !H,
      tooLarge: !1,
      oldEndsWithNewline: u,
      newEndsWithNewline: d,
      trailingNewlineChanged: x,
      lineEndingOnlyChanged: H,
      middleLines: 0,
      middleChars: 0,
      skippedCommonLines: b,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  }
  let S = 0;
  for (; S < p.length - b && S < f.length - b && p[p.length - 1 - S] === f[f.length - 1 - S]; )
    S++;
  const k = p.slice(b, p.length - S), _ = f.slice(b, f.length - S), g = k.length + _.length;
  let T = 0;
  for (const H of k) T += H.length + 1;
  for (const H of _) T += H.length + 1;
  if (!a && (g > r || T > l))
    return {
      identical: !1,
      tooLarge: !0,
      oldEndsWithNewline: u,
      newEndsWithNewline: d,
      trailingNewlineChanged: x,
      lineEndingOnlyChanged: !1,
      middleLines: g,
      middleChars: T,
      skippedCommonLines: b + S,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  const A = [];
  let w = 1, I = 1;
  b > 0 && (A.push({
    kind: "same",
    lines: p.slice(0, b),
    oldStart: w,
    newStart: I
  }), w += b, I += b);
  let R = 0, D = 0;
  if (k.length === 0 && _.length > 0)
    A.push({
      kind: "added",
      lines: _,
      oldStart: w,
      newStart: I
    }), R += _.length, I += _.length;
  else if (_.length === 0 && k.length > 0)
    A.push({
      kind: "removed",
      lines: k,
      oldStart: w,
      newStart: I
    }), D += k.length, w += k.length;
  else if (k.length > 0 && _.length > 0) {
    const H = wg(k, _);
    for (const ie of H) {
      const re = ie.value;
      ie.added ? (A.push({ kind: "added", lines: re, oldStart: w, newStart: I }), R += re.length, I += re.length) : ie.removed ? (A.push({ kind: "removed", lines: re, oldStart: w, newStart: I }), D += re.length, w += re.length) : (A.push({ kind: "same", lines: re, oldStart: w, newStart: I }), w += re.length, I += re.length);
    }
  }
  S > 0 && A.push({
    kind: "same",
    lines: p.slice(p.length - S),
    oldStart: w,
    newStart: I
  });
  const V = Tg(A, s);
  return {
    identical: !1,
    tooLarge: !1,
    oldEndsWithNewline: u,
    newEndsWithNewline: d,
    trailingNewlineChanged: x,
    lineEndingOnlyChanged: !1,
    middleLines: g,
    middleChars: T,
    skippedCommonLines: b + S,
    addedCount: R,
    removedCount: D,
    segments: V
  };
}
function Eg(e) {
  return e.lines.map((t, n) => ({
    kind: "context",
    oldLine: e.oldStart + n,
    newLine: e.newStart + n,
    text: t
  }));
}
function Ig(e) {
  const t = [];
  let n = 0;
  for (; n < e.length; ) {
    const s = e[n];
    if (s.kind === "context") {
      t.push({ left: s, right: s }), n++;
      continue;
    }
    if (s.kind === "removed") {
      const r = [];
      for (; n < e.length && e[n].kind === "removed"; )
        r.push(e[n]), n++;
      const l = [];
      for (; n < e.length && e[n].kind === "added"; )
        l.push(e[n]), n++;
      const a = Math.max(r.length, l.length);
      for (let i = 0; i < a; i++)
        t.push({
          left: r[i] ?? null,
          right: l[i] ?? null
        });
      continue;
    }
    t.push({ left: null, right: s }), n++;
  }
  return t;
}
const Ag = { class: "ttpr-diff-shell" }, Mg = { class: "ttpr-diff-bar" }, Rg = { class: "ttpr-diff-selectors" }, $g = { class: "ttpr-diff-select-wrap" }, Lg = { class: "ttpr-dim" }, Pg = ["value"], Og = ["value"], Ng = ["title"], Dg = { class: "ttpr-diff-select-wrap" }, Fg = { class: "ttpr-dim" }, Ug = ["value"], Bg = ["value"], Hg = { class: "ttpr-diff-actions" }, zg = {
  key: 0,
  class: "ttpr-diff-stat-group"
}, Kg = { class: "ttpr-stat-add" }, qg = { class: "ttpr-stat-del" }, Vg = { class: "ttpr-segmented" }, Wg = {
  key: 0,
  class: "ttpr-diff-file-bar"
}, jg = { class: "ttpr-mono" }, Gg = { class: "ttpr-diff-file-right" }, Yg = {
  key: 0,
  class: "ttpr-dim ttpr-small-text"
}, Qg = { class: "ttpr-diff-scroll" }, Xg = {
  key: 0,
  class: "ttpr-empty-state"
}, Jg = {
  key: 1,
  class: "ttpr-empty-state"
}, Zg = {
  key: 2,
  class: "ttpr-empty-state"
}, ev = {
  key: 3,
  class: "ttpr-empty-state"
}, tv = {
  key: 4,
  class: "ttpr-empty-state"
}, nv = {
  key: 5,
  class: "ttpr-empty-state ttpr-error-text"
}, sv = {
  key: 0,
  class: "ttpr-inline-banner is-warning"
}, rv = {
  key: 1,
  class: "ttpr-inline-banner is-added"
}, lv = {
  key: 2,
  class: "ttpr-inline-banner is-deleted"
}, av = {
  key: 3,
  class: "ttpr-inline-banner is-info"
}, iv = {
  key: 4,
  class: "ttpr-inline-banner is-info"
}, ov = {
  key: 5,
  class: "ttpr-empty-state"
}, cv = {
  key: 7,
  class: "ttpr-empty-state"
}, uv = {
  key: 8,
  class: "ttpr-diff-table ttpr-diff-unified"
}, dv = {
  key: 0,
  class: "ttpr-diff-fold"
}, fv = ["onClick"], pv = {
  key: 1,
  class: "ttpr-diff-hunk"
}, hv = { class: "ttpr-ln" }, mv = { class: "ttpr-ln" }, gv = { class: "ttpr-sign" }, vv = { class: "ttpr-code-line" }, bv = {
  key: 9,
  class: "ttpr-diff-table ttpr-diff-split"
}, yv = {
  key: 0,
  class: "ttpr-diff-fold"
}, wv = ["onClick"], kv = {
  key: 1,
  class: "ttpr-diff-hunk"
}, _v = { class: "ttpr-ln" }, xv = { class: "ttpr-sign" }, Sv = { class: "ttpr-code-line" }, Tv = { class: "ttpr-ln" }, Cv = { class: "ttpr-sign" }, Ev = { class: "ttpr-code-line" }, ic = 860, Iv = /* @__PURE__ */ ut({
  __name: "DiffViewer",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ te(/* @__PURE__ */ new Set()), r = /* @__PURE__ */ te(
      typeof window < "u" ? window.innerWidth <= ic : !1
    ), l = de(() => t.controller.diffState.value), a = de(() => l.value.result), i = de(
      () => r.value ? "unified" : t.controller.diffLayout.value
    ), o = de(
      () => l.value.basePresence === "unknown" || l.value.targetPresence === "unknown"
    ), u = de(() => o.value ? !1 : l.value.basePresence === "absent" && l.value.targetPresence === "present" ? !0 : !l.value.baseFile && !!l.value.targetFile), d = de(() => o.value ? !1 : l.value.basePresence === "present" && l.value.targetPresence === "absent" ? !0 : !!l.value.baseFile && !l.value.targetFile), p = de(() => {
      const w = a.value;
      return w?.trailingNewlineChanged ? w.newEndsWithNewline && !w.oldEndsWithNewline ? n("diff.trailingNewlineAdded") : !w.newEndsWithNewline && w.oldEndsWithNewline ? n("diff.trailingNewlineRemoved") : null : null;
    }), f = de(() => l.value.status !== "ready" || !a.value || a.value.tooLarge ? !1 : !a.value.identical || a.value.addedCount > 0 || a.value.removedCount > 0), x = de(() => {
      const w = a.value;
      if (!w || w.tooLarge) return [];
      const I = s.value, R = i.value === "split";
      return w.segments.map((D) => {
        if (D.kind === "collapsed" && !I.has(D.id))
          return {
            kind: "collapsed",
            id: D.id,
            hiddenCount: D.hiddenCount
          };
        const V = D.kind === "hunk" ? D.rows : Eg(D);
        return {
          kind: "rows",
          id: D.id,
          rows: V,
          splitRows: R ? Ig(V) : []
        };
      });
    });
    Jt(
      () => `${t.controller.compareBaseId.value}::${t.controller.compareTargetId.value}::${t.controller.selectedFilePath.value}`,
      () => {
        s.value = /* @__PURE__ */ new Set();
      }
    );
    function b() {
      r.value = window.innerWidth <= ic;
    }
    el(() => {
      typeof window < "u" && (b(), window.addEventListener("resize", b));
    }), ia(() => {
      typeof window < "u" && window.removeEventListener("resize", b);
    });
    function m(w) {
      const I = n("versions.floor", { n: w.messageIndex }), R = n("versions.swipe", { n: w.swipeIndex });
      return `${I} · ${R} (${zi(w.stateId, 6)})`;
    }
    function S(w) {
      const I = w.target.value || null;
      t.controller.setComparePair(I, t.controller.compareTargetId.value);
    }
    function k(w) {
      const I = w.target.value || null;
      t.controller.setComparePair(t.controller.compareBaseId.value, I);
    }
    function _(w) {
      const I = new Set(s.value);
      I.add(w), s.value = I;
    }
    function g() {
      if (!a.value) return;
      const w = new Set(s.value);
      for (const I of a.value.segments)
        I.kind === "collapsed" && w.add(I.id);
      s.value = w;
    }
    const T = de(() => a.value ? a.value.segments.some(
      (w) => w.kind === "collapsed" && !s.value.has(w.id)
    ) : !1);
    function A(w) {
      return w === "added" ? "+" : w === "removed" ? "-" : " ";
    }
    return (w, I) => (C(), E("section", Ag, [
      c("div", Mg, [
        c("div", Rg, [
          c("label", $g, [
            c("span", Lg, h(y(n)("diff.baseLabel")), 1),
            c("select", {
              class: "ttpr-select",
              value: e.controller.compareBaseId.value ?? "",
              onChange: S
            }, [
              I[5] || (I[5] = c("option", { value: "" }, "—", -1)),
              (C(!0), E(ee, null, Re(e.controller.allVersions.value, (R) => (C(), E("option", {
                key: `base-${R.id}`,
                value: R.id
              }, h(m(R)), 9, Og))), 128))
            ], 40, Pg)
          ]),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn",
            title: y(n)("diff.swap"),
            onClick: I[0] || (I[0] = (R) => e.controller.swapCompareVersions())
          }, [
            oe(we, {
              name: "swap",
              size: 12
            }),
            c("span", null, h(y(n)("diff.swap")), 1)
          ], 8, Ng),
          c("label", Dg, [
            c("span", Fg, h(y(n)("diff.targetLabel")), 1),
            c("select", {
              class: "ttpr-select",
              value: e.controller.compareTargetId.value ?? "",
              onChange: k
            }, [
              I[6] || (I[6] = c("option", { value: "" }, "—", -1)),
              (C(!0), E(ee, null, Re(e.controller.allVersions.value, (R) => (C(), E("option", {
                key: `target-${R.id}`,
                value: R.id
              }, h(m(R)), 9, Bg))), 128))
            ], 40, Ug)
          ])
        ]),
        c("div", Hg, [
          f.value && a.value ? (C(), E("span", zg, [
            c("span", Kg, h(y(n)("diff.addedLines", { n: a.value.addedCount })), 1),
            c("span", qg, h(y(n)("diff.removedLines", { n: a.value.removedCount })), 1)
          ])) : X("", !0),
          c("div", Vg, [
            c("button", {
              type: "button",
              class: me(["ttpr-seg-btn", { "is-active": i.value === "unified" }]),
              onClick: I[1] || (I[1] = (R) => e.controller.setDiffLayout("unified"))
            }, h(y(n)("diff.unified")), 3),
            r.value ? X("", !0) : (C(), E("button", {
              key: 0,
              type: "button",
              class: me(["ttpr-seg-btn ttpr-split-toggle", { "is-active": i.value === "split" }]),
              onClick: I[2] || (I[2] = (R) => e.controller.setDiffLayout("split"))
            }, h(y(n)("diff.split")), 3))
          ]),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn",
            onClick: I[3] || (I[3] = (R) => e.controller.exitCompareMode())
          }, h(y(n)("diff.backToRead")), 1)
        ])
      ]),
      e.controller.selectedFilePath.value ? (C(), E("div", Wg, [
        c("span", jg, h(e.controller.selectedFilePath.value), 1),
        c("div", Gg, [
          a.value && a.value.skippedCommonLines > 50 && !a.value.identical ? (C(), E("span", Yg, h(y(n)("diff.fastPathHint", { n: a.value.skippedCommonLines })), 1)) : X("", !0),
          T.value ? (C(), E("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: g
          }, h(y(n)("diff.expandAllHidden")), 1)) : X("", !0)
        ])
      ])) : X("", !0),
      c("div", Qg, [
        l.value.status === "idle" ? (C(), E("div", Xg, h(y(n)("diff.selectFile")), 1)) : l.value.status === "need_pair" ? (C(), E("div", Jg, h(y(n)("diff.selectTwoVersions")), 1)) : l.value.status === "loading" ? (C(), E("div", Zg, h(y(n)("app.loading")), 1)) : l.value.status === "unavailable" ? (C(), E("div", ev, h(y(n)("diff.contentUnavailable")), 1)) : l.value.status === "both_missing" ? (C(), E("div", tv, h(y(n)("diff.bothMissing")), 1)) : l.value.status === "error" ? (C(), E("div", nv, h(y(n)("reader.readError", { message: l.value.errorMessage ?? "" })), 1)) : l.value.status === "ready" && a.value ? (C(), E(ee, { key: 6 }, [
          o.value ? (C(), E("div", sv, h(y(n)("diff.unknownPresence")), 1)) : u.value ? (C(), E("div", rv, h(y(n)("diff.fileAddedOnly")), 1)) : d.value ? (C(), E("div", lv, h(y(n)("diff.fileDeletedOnly")), 1)) : X("", !0),
          a.value.lineEndingOnlyChanged ? (C(), E("div", av, h(y(n)("diff.lineEndingOnly")), 1)) : X("", !0),
          p.value ? (C(), E("div", iv, h(p.value), 1)) : X("", !0),
          a.value.tooLarge ? (C(), E("div", ov, [
            c("p", null, h(y(n)("diff.tooLargeNotice", {
              lines: a.value.middleLines,
              kb: Math.max(1, Math.round(a.value.middleChars / 1024))
            })), 1),
            c("button", {
              type: "button",
              class: "ttpr-btn",
              onClick: I[4] || (I[4] = (R) => e.controller.forceComputeDiff())
            }, h(y(n)("diff.diffForce")), 1)
          ])) : (u.value || d.value || o.value && (!l.value.baseFile || !l.value.targetFile) || a.value.lineEndingOnlyChanged || p.value) && x.value.length === 0 ? (C(), E(ee, { key: 6 }, [], 64)) : a.value.identical ? (C(), E("div", cv, h(y(n)("diff.identical")), 1)) : i.value === "unified" ? (C(), E("div", uv, [
            (C(!0), E(ee, null, Re(x.value, (R) => (C(), E(ee, {
              key: R.id
            }, [
              R.kind === "collapsed" ? (C(), E("div", dv, [
                c("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (D) => _(R.id)
                }, h(y(n)("diff.expandHidden", { n: R.hiddenCount })), 9, fv)
              ])) : (C(), E("div", pv, [
                (C(!0), E(ee, null, Re(R.rows, (D, V) => (C(), E("div", {
                  key: `${R.id}-${V}`,
                  class: me(["ttpr-diff-row", `is-${D.kind}`])
                }, [
                  c("span", hv, h(D.oldLine ?? ""), 1),
                  c("span", mv, h(D.newLine ?? ""), 1),
                  c("span", gv, h(A(D.kind)), 1),
                  c("span", vv, [
                    D.inlineTokens ? (C(!0), E(ee, { key: 0 }, Re(D.inlineTokens, (H, ie) => (C(), E("span", {
                      key: ie,
                      class: me(H.kind !== "same" ? `ttpr-tok-${H.kind}` : "")
                    }, h(H.text), 3))), 128)) : (C(), E(ee, { key: 1 }, [
                      Hn(h(D.text), 1)
                    ], 64))
                  ])
                ], 2))), 128))
              ]))
            ], 64))), 128))
          ])) : (C(), E("div", bv, [
            (C(!0), E(ee, null, Re(x.value, (R) => (C(), E(ee, {
              key: R.id
            }, [
              R.kind === "collapsed" ? (C(), E("div", yv, [
                c("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (D) => _(R.id)
                }, h(y(n)("diff.expandHidden", { n: R.hiddenCount })), 9, wv)
              ])) : (C(), E("div", kv, [
                (C(!0), E(ee, null, Re(R.splitRows, (D, V) => (C(), E("div", {
                  key: `${R.id}-sp-${V}`,
                  class: "ttpr-split-row"
                }, [
                  c("div", {
                    class: me(["ttpr-split-cell", D.left ? `is-${D.left.kind}` : "is-empty"])
                  }, [
                    c("span", _v, h(D.left?.oldLine ?? ""), 1),
                    c("span", xv, h(D.left ? A(D.left.kind) : ""), 1),
                    c("span", Sv, [
                      D.left?.inlineTokens ? (C(!0), E(ee, { key: 0 }, Re(D.left.inlineTokens, (H, ie) => (C(), E("span", {
                        key: ie,
                        class: me(H.kind !== "same" ? `ttpr-tok-${H.kind}` : "")
                      }, h(H.text), 3))), 128)) : (C(), E(ee, { key: 1 }, [
                        Hn(h(D.left?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2),
                  c("div", {
                    class: me(["ttpr-split-cell", D.right ? `is-${D.right.kind}` : "is-empty"])
                  }, [
                    c("span", Tv, h(D.right?.newLine ?? ""), 1),
                    c("span", Cv, h(D.right ? A(D.right.kind) : ""), 1),
                    c("span", Ev, [
                      D.right?.inlineTokens ? (C(!0), E(ee, { key: 0 }, Re(D.right.inlineTokens, (H, ie) => (C(), E("span", {
                        key: ie,
                        class: me(H.kind !== "same" ? `ttpr-tok-${H.kind}` : "")
                      }, h(H.text), 3))), 128)) : (C(), E(ee, { key: 1 }, [
                        Hn(h(D.right?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2)
                ]))), 128))
              ]))
            ], 64))), 128))
          ]))
        ], 64)) : X("", !0)
      ])
    ]));
  }
});
function Ki() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null
  };
}
var Rs = Ki();
function $d(e) {
  Rs = e;
}
var Br = { exec: () => null };
function De(e, t = "") {
  let n = typeof e == "string" ? e : e.source;
  const s = {
    replace: (r, l) => {
      let a = typeof l == "string" ? l : l.source;
      return a = a.replace(Et.caret, "$1"), n = n.replace(r, a), s;
    },
    getRegex: () => new RegExp(n, t)
  };
  return s;
}
var Et = {
  codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
  outputLinkReplace: /\\([\[\]])/g,
  indentCodeCompensation: /^(\s+)(?:```)/,
  beginningSpace: /^\s+/,
  endingHash: /#$/,
  startingSpaceChar: /^ /,
  endingSpaceChar: / $/,
  nonSpaceChar: /[^ ]/,
  newLineCharGlobal: /\n/g,
  tabCharGlobal: /\t/g,
  multipleSpaceGlobal: /\s+/g,
  blankLine: /^[ \t]*$/,
  doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
  blockquoteStart: /^ {0,3}>/,
  blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
  blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
  listReplaceTabs: /^\t+/,
  listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
  listIsTask: /^\[[ xX]\] /,
  listReplaceTask: /^\[[ xX]\] +/,
  anyLine: /\n.*\n/,
  hrefBrackets: /^<(.*)>$/,
  tableDelimiter: /[:|]/,
  tableAlignChars: /^\||\| *$/g,
  tableRowBlankLine: /\n[ \t]*$/,
  tableAlignRight: /^ *-+: *$/,
  tableAlignCenter: /^ *:-+: *$/,
  tableAlignLeft: /^ *:-+ *$/,
  startATag: /^<a /i,
  endATag: /^<\/a>/i,
  startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
  endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
  startAngleBracket: /^</,
  endAngleBracket: />$/,
  pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
  unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
  escapeTest: /[&<>"']/,
  escapeReplace: /[&<>"']/g,
  escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
  escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
  unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,
  caret: /(^|[^\[])\^/g,
  percentDecode: /%25/g,
  findPipe: /\|/g,
  splitPipe: / \|/,
  slashPipe: /\\\|/g,
  carriageReturn: /\r\n|\r/g,
  spaceLine: /^ +$/gm,
  notSpaceStart: /^\S*/,
  endingNewline: /\n$/,
  listItemRegex: (e) => new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
  nextBulletRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
  hrRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
  fencesBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
  headingBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
  htmlBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
}, Av = /^(?:[ \t]*(?:\n|$))+/, Mv = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, Rv = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, nl = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, $v = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, qi = /(?:[*+-]|\d{1,9}[.)])/, Ld = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, Pd = De(Ld).replace(/bull/g, qi).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), Lv = De(Ld).replace(/bull/g, qi).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Vi = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, Pv = /^[^\n]+/, Wi = /(?!\s*\])(?:\\.|[^\[\]\\])+/, Ov = De(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Wi).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), Nv = De(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, qi).getRegex(), da = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", ji = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, Dv = De(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", ji).replace("tag", da).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Od = De(Vi).replace("hr", nl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", da).getRegex(), Fv = De(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Od).getRegex(), Gi = {
  blockquote: Fv,
  code: Mv,
  def: Ov,
  fences: Rv,
  heading: $v,
  hr: nl,
  html: Dv,
  lheading: Pd,
  list: Nv,
  newline: Av,
  paragraph: Od,
  table: Br,
  text: Pv
}, oc = De(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", nl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", da).getRegex(), Uv = {
  ...Gi,
  lheading: Lv,
  table: oc,
  paragraph: De(Vi).replace("hr", nl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", oc).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", da).getRegex()
}, Bv = {
  ...Gi,
  html: De(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", ji).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: Br,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: De(Vi).replace("hr", nl).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", Pd).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Hv = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, zv = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Nd = /^( {2,}|\\)\n(?!\s*$)/, Kv = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, fa = /[\p{P}\p{S}]/u, Yi = /[\s\p{P}\p{S}]/u, Dd = /[^\s\p{P}\p{S}]/u, qv = De(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Yi).getRegex(), Fd = /(?!~)[\p{P}\p{S}]/u, Vv = /(?!~)[\s\p{P}\p{S}]/u, Wv = /(?:[^\s\p{P}\p{S}]|~)/u, jv = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, Ud = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Gv = De(Ud, "u").replace(/punct/g, fa).getRegex(), Yv = De(Ud, "u").replace(/punct/g, Fd).getRegex(), Bd = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", Qv = De(Bd, "gu").replace(/notPunctSpace/g, Dd).replace(/punctSpace/g, Yi).replace(/punct/g, fa).getRegex(), Xv = De(Bd, "gu").replace(/notPunctSpace/g, Wv).replace(/punctSpace/g, Vv).replace(/punct/g, Fd).getRegex(), Jv = De(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, Dd).replace(/punctSpace/g, Yi).replace(/punct/g, fa).getRegex(), Zv = De(/\\(punct)/, "gu").replace(/punct/g, fa).getRegex(), eb = De(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), tb = De(ji).replace("(?:-->|$)", "-->").getRegex(), nb = De(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", tb).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), ql = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, sb = De(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", ql).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Hd = De(/^!?\[(label)\]\[(ref)\]/).replace("label", ql).replace("ref", Wi).getRegex(), zd = De(/^!?\[(ref)\](?:\[\])?/).replace("ref", Wi).getRegex(), rb = De("reflink|nolink(?!\\()", "g").replace("reflink", Hd).replace("nolink", zd).getRegex(), Qi = {
  _backpedal: Br,
  // only used for GFM url
  anyPunctuation: Zv,
  autolink: eb,
  blockSkip: jv,
  br: Nd,
  code: zv,
  del: Br,
  emStrongLDelim: Gv,
  emStrongRDelimAst: Qv,
  emStrongRDelimUnd: Jv,
  escape: Hv,
  link: sb,
  nolink: zd,
  punctuation: qv,
  reflink: Hd,
  reflinkSearch: rb,
  tag: nb,
  text: Kv,
  url: Br
}, lb = {
  ...Qi,
  link: De(/^!?\[(label)\]\((.*?)\)/).replace("label", ql).getRegex(),
  reflink: De(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", ql).getRegex()
}, pi = {
  ...Qi,
  emStrongRDelimAst: Xv,
  emStrongLDelim: Yv,
  url: De(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, ab = {
  ...pi,
  br: De(Nd).replace("{2,}", "*").getRegex(),
  text: De(pi.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, Tl = {
  normal: Gi,
  gfm: Uv,
  pedantic: Bv
}, vr = {
  normal: Qi,
  gfm: pi,
  breaks: ab,
  pedantic: lb
}, ib = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, cc = (e) => ib[e];
function vn(e, t) {
  if (t) {
    if (Et.escapeTest.test(e))
      return e.replace(Et.escapeReplace, cc);
  } else if (Et.escapeTestNoEncode.test(e))
    return e.replace(Et.escapeReplaceNoEncode, cc);
  return e;
}
function uc(e) {
  try {
    e = encodeURI(e).replace(Et.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function dc(e, t) {
  const n = e.replace(Et.findPipe, (l, a, i) => {
    let o = !1, u = a;
    for (; --u >= 0 && i[u] === "\\"; ) o = !o;
    return o ? "|" : " |";
  }), s = n.split(Et.splitPipe);
  let r = 0;
  if (s[0].trim() || s.shift(), s.length > 0 && !s.at(-1)?.trim() && s.pop(), t)
    if (s.length > t)
      s.splice(t);
    else
      for (; s.length < t; ) s.push("");
  for (; r < s.length; r++)
    s[r] = s[r].trim().replace(Et.slashPipe, "|");
  return s;
}
function br(e, t, n) {
  const s = e.length;
  if (s === 0)
    return "";
  let r = 0;
  for (; r < s && e.charAt(s - r - 1) === t; )
    r++;
  return e.slice(0, s - r);
}
function ob(e, t) {
  if (e.indexOf(t[1]) === -1)
    return -1;
  let n = 0;
  for (let s = 0; s < e.length; s++)
    if (e[s] === "\\")
      s++;
    else if (e[s] === t[0])
      n++;
    else if (e[s] === t[1] && (n--, n < 0))
      return s;
  return n > 0 ? -2 : -1;
}
function fc(e, t, n, s, r) {
  const l = t.href, a = t.title || null, i = e[1].replace(r.other.outputLinkReplace, "$1");
  s.state.inLink = !0;
  const o = {
    type: e[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: l,
    title: a,
    text: i,
    tokens: s.inlineTokens(i)
  };
  return s.state.inLink = !1, o;
}
function cb(e, t, n) {
  const s = e.match(n.other.indentCodeCompensation);
  if (s === null)
    return t;
  const r = s[1];
  return t.split(`
`).map((l) => {
    const a = l.match(n.other.beginningSpace);
    if (a === null)
      return l;
    const [i] = a;
    return i.length >= r.length ? l.slice(r.length) : l;
  }).join(`
`);
}
var Vl = class {
  options;
  rules;
  // set by the lexer
  lexer;
  // set by the lexer
  constructor(e) {
    this.options = e || Rs;
  }
  space(e) {
    const t = this.rules.block.newline.exec(e);
    if (t && t[0].length > 0)
      return {
        type: "space",
        raw: t[0]
      };
  }
  code(e) {
    const t = this.rules.block.code.exec(e);
    if (t) {
      const n = t[0].replace(this.rules.other.codeRemoveIndent, "");
      return {
        type: "code",
        raw: t[0],
        codeBlockStyle: "indented",
        text: this.options.pedantic ? n : br(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], s = cb(n, t[3] || "", this.rules);
      return {
        type: "code",
        raw: n,
        lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
        text: s
      };
    }
  }
  heading(e) {
    const t = this.rules.block.heading.exec(e);
    if (t) {
      let n = t[2].trim();
      if (this.rules.other.endingHash.test(n)) {
        const s = br(n, "#");
        (this.options.pedantic || !s || this.rules.other.endingSpaceChar.test(s)) && (n = s.trim());
      }
      return {
        type: "heading",
        raw: t[0],
        depth: t[1].length,
        text: n,
        tokens: this.lexer.inline(n)
      };
    }
  }
  hr(e) {
    const t = this.rules.block.hr.exec(e);
    if (t)
      return {
        type: "hr",
        raw: br(t[0], `
`)
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = br(t[0], `
`).split(`
`), s = "", r = "";
      const l = [];
      for (; n.length > 0; ) {
        let a = !1;
        const i = [];
        let o;
        for (o = 0; o < n.length; o++)
          if (this.rules.other.blockquoteStart.test(n[o]))
            i.push(n[o]), a = !0;
          else if (!a)
            i.push(n[o]);
          else
            break;
        n = n.slice(o);
        const u = i.join(`
`), d = u.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        s = s ? `${s}
${u}` : u, r = r ? `${r}
${d}` : d;
        const p = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(d, l, !0), this.lexer.state.top = p, n.length === 0)
          break;
        const f = l.at(-1);
        if (f?.type === "code")
          break;
        if (f?.type === "blockquote") {
          const x = f, b = x.raw + `
` + n.join(`
`), m = this.blockquote(b);
          l[l.length - 1] = m, s = s.substring(0, s.length - x.raw.length) + m.raw, r = r.substring(0, r.length - x.text.length) + m.text;
          break;
        } else if (f?.type === "list") {
          const x = f, b = x.raw + `
` + n.join(`
`), m = this.list(b);
          l[l.length - 1] = m, s = s.substring(0, s.length - f.raw.length) + m.raw, r = r.substring(0, r.length - x.raw.length) + m.raw, n = b.substring(l.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: s,
        tokens: l,
        text: r
      };
    }
  }
  list(e) {
    let t = this.rules.block.list.exec(e);
    if (t) {
      let n = t[1].trim();
      const s = n.length > 1, r = {
        type: "list",
        raw: "",
        ordered: s,
        start: s ? +n.slice(0, -1) : "",
        loose: !1,
        items: []
      };
      n = s ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = s ? n : "[*+-]");
      const l = this.rules.other.listItemRegex(n);
      let a = !1;
      for (; e; ) {
        let o = !1, u = "", d = "";
        if (!(t = l.exec(e)) || this.rules.block.hr.test(e))
          break;
        u = t[0], e = e.substring(u.length);
        let p = t[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (k) => " ".repeat(3 * k.length)), f = e.split(`
`, 1)[0], x = !p.trim(), b = 0;
        if (this.options.pedantic ? (b = 2, d = p.trimStart()) : x ? b = t[1].length + 1 : (b = t[2].search(this.rules.other.nonSpaceChar), b = b > 4 ? 1 : b, d = p.slice(b), b += t[1].length), x && this.rules.other.blankLine.test(f) && (u += f + `
`, e = e.substring(f.length + 1), o = !0), !o) {
          const k = this.rules.other.nextBulletRegex(b), _ = this.rules.other.hrRegex(b), g = this.rules.other.fencesBeginRegex(b), T = this.rules.other.headingBeginRegex(b), A = this.rules.other.htmlBeginRegex(b);
          for (; e; ) {
            const w = e.split(`
`, 1)[0];
            let I;
            if (f = w, this.options.pedantic ? (f = f.replace(this.rules.other.listReplaceNesting, "  "), I = f) : I = f.replace(this.rules.other.tabCharGlobal, "    "), g.test(f) || T.test(f) || A.test(f) || k.test(f) || _.test(f))
              break;
            if (I.search(this.rules.other.nonSpaceChar) >= b || !f.trim())
              d += `
` + I.slice(b);
            else {
              if (x || p.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || g.test(p) || T.test(p) || _.test(p))
                break;
              d += `
` + f;
            }
            !x && !f.trim() && (x = !0), u += w + `
`, e = e.substring(w.length + 1), p = I.slice(b);
          }
        }
        r.loose || (a ? r.loose = !0 : this.rules.other.doubleBlankLine.test(u) && (a = !0));
        let m = null, S;
        this.options.gfm && (m = this.rules.other.listIsTask.exec(d), m && (S = m[0] !== "[ ] ", d = d.replace(this.rules.other.listReplaceTask, ""))), r.items.push({
          type: "list_item",
          raw: u,
          task: !!m,
          checked: S,
          loose: !1,
          text: d,
          tokens: []
        }), r.raw += u;
      }
      const i = r.items.at(-1);
      if (i)
        i.raw = i.raw.trimEnd(), i.text = i.text.trimEnd();
      else
        return;
      r.raw = r.raw.trimEnd();
      for (let o = 0; o < r.items.length; o++)
        if (this.lexer.state.top = !1, r.items[o].tokens = this.lexer.blockTokens(r.items[o].text, []), !r.loose) {
          const u = r.items[o].tokens.filter((p) => p.type === "space"), d = u.length > 0 && u.some((p) => this.rules.other.anyLine.test(p.raw));
          r.loose = d;
        }
      if (r.loose)
        for (let o = 0; o < r.items.length; o++)
          r.items[o].loose = !0;
      return r;
    }
  }
  html(e) {
    const t = this.rules.block.html.exec(e);
    if (t)
      return {
        type: "html",
        block: !0,
        raw: t[0],
        pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
        text: t[0]
      };
  }
  def(e) {
    const t = this.rules.block.def.exec(e);
    if (t) {
      const n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), s = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
      return {
        type: "def",
        tag: n,
        raw: t[0],
        href: s,
        title: r
      };
    }
  }
  table(e) {
    const t = this.rules.block.table.exec(e);
    if (!t || !this.rules.other.tableDelimiter.test(t[2]))
      return;
    const n = dc(t[1]), s = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), r = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], l = {
      type: "table",
      raw: t[0],
      header: [],
      align: [],
      rows: []
    };
    if (n.length === s.length) {
      for (const a of s)
        this.rules.other.tableAlignRight.test(a) ? l.align.push("right") : this.rules.other.tableAlignCenter.test(a) ? l.align.push("center") : this.rules.other.tableAlignLeft.test(a) ? l.align.push("left") : l.align.push(null);
      for (let a = 0; a < n.length; a++)
        l.header.push({
          text: n[a],
          tokens: this.lexer.inline(n[a]),
          header: !0,
          align: l.align[a]
        });
      for (const a of r)
        l.rows.push(dc(a, l.header.length).map((i, o) => ({
          text: i,
          tokens: this.lexer.inline(i),
          header: !1,
          align: l.align[o]
        })));
      return l;
    }
  }
  lheading(e) {
    const t = this.rules.block.lheading.exec(e);
    if (t)
      return {
        type: "heading",
        raw: t[0],
        depth: t[2].charAt(0) === "=" ? 1 : 2,
        text: t[1],
        tokens: this.lexer.inline(t[1])
      };
  }
  paragraph(e) {
    const t = this.rules.block.paragraph.exec(e);
    if (t) {
      const n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
      return {
        type: "paragraph",
        raw: t[0],
        text: n,
        tokens: this.lexer.inline(n)
      };
    }
  }
  text(e) {
    const t = this.rules.block.text.exec(e);
    if (t)
      return {
        type: "text",
        raw: t[0],
        text: t[0],
        tokens: this.lexer.inline(t[0])
      };
  }
  escape(e) {
    const t = this.rules.inline.escape.exec(e);
    if (t)
      return {
        type: "escape",
        raw: t[0],
        text: t[1]
      };
  }
  tag(e) {
    const t = this.rules.inline.tag.exec(e);
    if (t)
      return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
        type: "html",
        raw: t[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: !1,
        text: t[0]
      };
  }
  link(e) {
    const t = this.rules.inline.link.exec(e);
    if (t) {
      const n = t[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(n)) {
        if (!this.rules.other.endAngleBracket.test(n))
          return;
        const l = br(n.slice(0, -1), "\\");
        if ((n.length - l.length) % 2 === 0)
          return;
      } else {
        const l = ob(t[2], "()");
        if (l === -2)
          return;
        if (l > -1) {
          const i = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + l;
          t[2] = t[2].substring(0, l), t[0] = t[0].substring(0, i).trim(), t[3] = "";
        }
      }
      let s = t[2], r = "";
      if (this.options.pedantic) {
        const l = this.rules.other.pedanticHrefTitle.exec(s);
        l && (s = l[1], r = l[3]);
      } else
        r = t[3] ? t[3].slice(1, -1) : "";
      return s = s.trim(), this.rules.other.startAngleBracket.test(s) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? s = s.slice(1) : s = s.slice(1, -1)), fc(t, {
        href: s && s.replace(this.rules.inline.anyPunctuation, "$1"),
        title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
      }, t[0], this.lexer, this.rules);
    }
  }
  reflink(e, t) {
    let n;
    if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
      const s = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "), r = t[s.toLowerCase()];
      if (!r) {
        const l = n[0].charAt(0);
        return {
          type: "text",
          raw: l,
          text: l
        };
      }
      return fc(n, r, n[0], this.lexer, this.rules);
    }
  }
  emStrong(e, t, n = "") {
    let s = this.rules.inline.emStrongLDelim.exec(e);
    if (!s || s[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
    if (!(s[1] || s[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      const l = [...s[0]].length - 1;
      let a, i, o = l, u = 0;
      const d = s[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (d.lastIndex = 0, t = t.slice(-1 * e.length + l); (s = d.exec(t)) != null; ) {
        if (a = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !a) continue;
        if (i = [...a].length, s[3] || s[4]) {
          o += i;
          continue;
        } else if ((s[5] || s[6]) && l % 3 && !((l + i) % 3)) {
          u += i;
          continue;
        }
        if (o -= i, o > 0) continue;
        i = Math.min(i, i + o + u);
        const p = [...s[0]][0].length, f = e.slice(0, l + s.index + p + i);
        if (Math.min(l, i) % 2) {
          const b = f.slice(1, -1);
          return {
            type: "em",
            raw: f,
            text: b,
            tokens: this.lexer.inlineTokens(b)
          };
        }
        const x = f.slice(2, -2);
        return {
          type: "strong",
          raw: f,
          text: x,
          tokens: this.lexer.inlineTokens(x)
        };
      }
    }
  }
  codespan(e) {
    const t = this.rules.inline.code.exec(e);
    if (t) {
      let n = t[2].replace(this.rules.other.newLineCharGlobal, " ");
      const s = this.rules.other.nonSpaceChar.test(n), r = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
      return s && r && (n = n.substring(1, n.length - 1)), {
        type: "codespan",
        raw: t[0],
        text: n
      };
    }
  }
  br(e) {
    const t = this.rules.inline.br.exec(e);
    if (t)
      return {
        type: "br",
        raw: t[0]
      };
  }
  del(e) {
    const t = this.rules.inline.del.exec(e);
    if (t)
      return {
        type: "del",
        raw: t[0],
        text: t[2],
        tokens: this.lexer.inlineTokens(t[2])
      };
  }
  autolink(e) {
    const t = this.rules.inline.autolink.exec(e);
    if (t) {
      let n, s;
      return t[2] === "@" ? (n = t[1], s = "mailto:" + n) : (n = t[1], s = n), {
        type: "link",
        raw: t[0],
        text: n,
        href: s,
        tokens: [
          {
            type: "text",
            raw: n,
            text: n
          }
        ]
      };
    }
  }
  url(e) {
    let t;
    if (t = this.rules.inline.url.exec(e)) {
      let n, s;
      if (t[2] === "@")
        n = t[0], s = "mailto:" + n;
      else {
        let r;
        do
          r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
        while (r !== t[0]);
        n = t[0], t[1] === "www." ? s = "http://" + t[0] : s = t[0];
      }
      return {
        type: "link",
        raw: t[0],
        text: n,
        href: s,
        tokens: [
          {
            type: "text",
            raw: n,
            text: n
          }
        ]
      };
    }
  }
  inlineText(e) {
    const t = this.rules.inline.text.exec(e);
    if (t) {
      const n = this.lexer.state.inRawBlock;
      return {
        type: "text",
        raw: t[0],
        text: t[0],
        escaped: n
      };
    }
  }
}, zn = class hi {
  tokens;
  options;
  state;
  tokenizer;
  inlineQueue;
  constructor(t) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || Rs, this.options.tokenizer = this.options.tokenizer || new Vl(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: Et,
      block: Tl.normal,
      inline: vr.normal
    };
    this.options.pedantic ? (n.block = Tl.pedantic, n.inline = vr.pedantic) : this.options.gfm && (n.block = Tl.gfm, this.options.breaks ? n.inline = vr.breaks : n.inline = vr.gfm), this.tokenizer.rules = n;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: Tl,
      inline: vr
    };
  }
  /**
   * Static Lex Method
   */
  static lex(t, n) {
    return new hi(n).lex(t);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(t, n) {
    return new hi(n).inlineTokens(t);
  }
  /**
   * Preprocessing
   */
  lex(t) {
    t = t.replace(Et.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let n = 0; n < this.inlineQueue.length; n++) {
      const s = this.inlineQueue[n];
      this.inlineTokens(s.src, s.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, n = [], s = !1) {
    for (this.options.pedantic && (t = t.replace(Et.tabCharGlobal, "    ").replace(Et.spaceLine, "")); t; ) {
      let r;
      if (this.options.extensions?.block?.some((a) => (r = a.call({ lexer: this }, t, n)) ? (t = t.substring(r.raw.length), n.push(r), !0) : !1))
        continue;
      if (r = this.tokenizer.space(t)) {
        t = t.substring(r.raw.length);
        const a = n.at(-1);
        r.raw.length === 1 && a !== void 0 ? a.raw += `
` : n.push(r);
        continue;
      }
      if (r = this.tokenizer.code(t)) {
        t = t.substring(r.raw.length);
        const a = n.at(-1);
        a?.type === "paragraph" || a?.type === "text" ? (a.raw += `
` + r.raw, a.text += `
` + r.text, this.inlineQueue.at(-1).src = a.text) : n.push(r);
        continue;
      }
      if (r = this.tokenizer.fences(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.heading(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.hr(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.blockquote(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.list(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.html(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.def(t)) {
        t = t.substring(r.raw.length);
        const a = n.at(-1);
        a?.type === "paragraph" || a?.type === "text" ? (a.raw += `
` + r.raw, a.text += `
` + r.raw, this.inlineQueue.at(-1).src = a.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
          href: r.href,
          title: r.title
        });
        continue;
      }
      if (r = this.tokenizer.table(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      if (r = this.tokenizer.lheading(t)) {
        t = t.substring(r.raw.length), n.push(r);
        continue;
      }
      let l = t;
      if (this.options.extensions?.startBlock) {
        let a = 1 / 0;
        const i = t.slice(1);
        let o;
        this.options.extensions.startBlock.forEach((u) => {
          o = u.call({ lexer: this }, i), typeof o == "number" && o >= 0 && (a = Math.min(a, o));
        }), a < 1 / 0 && a >= 0 && (l = t.substring(0, a + 1));
      }
      if (this.state.top && (r = this.tokenizer.paragraph(l))) {
        const a = n.at(-1);
        s && a?.type === "paragraph" ? (a.raw += `
` + r.raw, a.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : n.push(r), s = l.length !== t.length, t = t.substring(r.raw.length);
        continue;
      }
      if (r = this.tokenizer.text(t)) {
        t = t.substring(r.raw.length);
        const a = n.at(-1);
        a?.type === "text" ? (a.raw += `
` + r.raw, a.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : n.push(r);
        continue;
      }
      if (t) {
        const a = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(a);
          break;
        } else
          throw new Error(a);
      }
    }
    return this.state.top = !0, n;
  }
  inline(t, n = []) {
    return this.inlineQueue.push({ src: t, tokens: n }), n;
  }
  /**
   * Lexing/Compiling
   */
  inlineTokens(t, n = []) {
    let s = t, r = null;
    if (this.tokens.links) {
      const i = Object.keys(this.tokens.links);
      if (i.length > 0)
        for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(s)) != null; )
          i.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (s = s.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + s.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(s)) != null; )
      s = s.slice(0, r.index) + "++" + s.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    for (; (r = this.tokenizer.rules.inline.blockSkip.exec(s)) != null; )
      s = s.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + s.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    let l = !1, a = "";
    for (; t; ) {
      l || (a = ""), l = !1;
      let i;
      if (this.options.extensions?.inline?.some((u) => (i = u.call({ lexer: this }, t, n)) ? (t = t.substring(i.raw.length), n.push(i), !0) : !1))
        continue;
      if (i = this.tokenizer.escape(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.tag(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.link(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.reflink(t, this.tokens.links)) {
        t = t.substring(i.raw.length);
        const u = n.at(-1);
        i.type === "text" && u?.type === "text" ? (u.raw += i.raw, u.text += i.text) : n.push(i);
        continue;
      }
      if (i = this.tokenizer.emStrong(t, s, a)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.codespan(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.br(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.del(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.autolink(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (!this.state.inLink && (i = this.tokenizer.url(t))) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      let o = t;
      if (this.options.extensions?.startInline) {
        let u = 1 / 0;
        const d = t.slice(1);
        let p;
        this.options.extensions.startInline.forEach((f) => {
          p = f.call({ lexer: this }, d), typeof p == "number" && p >= 0 && (u = Math.min(u, p));
        }), u < 1 / 0 && u >= 0 && (o = t.substring(0, u + 1));
      }
      if (i = this.tokenizer.inlineText(o)) {
        t = t.substring(i.raw.length), i.raw.slice(-1) !== "_" && (a = i.raw.slice(-1)), l = !0;
        const u = n.at(-1);
        u?.type === "text" ? (u.raw += i.raw, u.text += i.text) : n.push(i);
        continue;
      }
      if (t) {
        const u = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(u);
          break;
        } else
          throw new Error(u);
      }
    }
    return n;
  }
}, Wl = class {
  options;
  parser;
  // set by the parser
  constructor(e) {
    this.options = e || Rs;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    const s = (t || "").match(Et.notSpaceStart)?.[0], r = e.replace(Et.endingNewline, "") + `
`;
    return s ? '<pre><code class="language-' + vn(s) + '">' + (n ? r : vn(r, !0)) + `</code></pre>
` : "<pre><code>" + (n ? r : vn(r, !0)) + `</code></pre>
`;
  }
  blockquote({ tokens: e }) {
    return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
  }
  html({ text: e }) {
    return e;
  }
  heading({ tokens: e, depth: t }) {
    return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
  }
  hr(e) {
    return `<hr>
`;
  }
  list(e) {
    const t = e.ordered, n = e.start;
    let s = "";
    for (let a = 0; a < e.items.length; a++) {
      const i = e.items[a];
      s += this.listitem(i);
    }
    const r = t ? "ol" : "ul", l = t && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + r + l + `>
` + s + "</" + r + `>
`;
  }
  listitem(e) {
    let t = "";
    if (e.task) {
      const n = this.checkbox({ checked: !!e.checked });
      e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + vn(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
        type: "text",
        raw: n + " ",
        text: n + " ",
        escaped: !0
      }) : t += n + " ";
    }
    return t += this.parser.parse(e.tokens, !!e.loose), `<li>${t}</li>
`;
  }
  checkbox({ checked: e }) {
    return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
  }
  paragraph({ tokens: e }) {
    return `<p>${this.parser.parseInline(e)}</p>
`;
  }
  table(e) {
    let t = "", n = "";
    for (let r = 0; r < e.header.length; r++)
      n += this.tablecell(e.header[r]);
    t += this.tablerow({ text: n });
    let s = "";
    for (let r = 0; r < e.rows.length; r++) {
      const l = e.rows[r];
      n = "";
      for (let a = 0; a < l.length; a++)
        n += this.tablecell(l[a]);
      s += this.tablerow({ text: n });
    }
    return s && (s = `<tbody>${s}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + s + `</table>
`;
  }
  tablerow({ text: e }) {
    return `<tr>
${e}</tr>
`;
  }
  tablecell(e) {
    const t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
    return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
  }
  /**
   * span level renderer
   */
  strong({ tokens: e }) {
    return `<strong>${this.parser.parseInline(e)}</strong>`;
  }
  em({ tokens: e }) {
    return `<em>${this.parser.parseInline(e)}</em>`;
  }
  codespan({ text: e }) {
    return `<code>${vn(e, !0)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: t, tokens: n }) {
    const s = this.parser.parseInline(n), r = uc(e);
    if (r === null)
      return s;
    e = r;
    let l = '<a href="' + e + '"';
    return t && (l += ' title="' + vn(t) + '"'), l += ">" + s + "</a>", l;
  }
  image({ href: e, title: t, text: n, tokens: s }) {
    s && (n = this.parser.parseInline(s, this.parser.textRenderer));
    const r = uc(e);
    if (r === null)
      return vn(n);
    e = r;
    let l = `<img src="${e}" alt="${n}"`;
    return t && (l += ` title="${vn(t)}"`), l += ">", l;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : vn(e.text);
  }
}, Xi = class {
  // no need for block level renderers
  strong({ text: e }) {
    return e;
  }
  em({ text: e }) {
    return e;
  }
  codespan({ text: e }) {
    return e;
  }
  del({ text: e }) {
    return e;
  }
  html({ text: e }) {
    return e;
  }
  text({ text: e }) {
    return e;
  }
  link({ text: e }) {
    return "" + e;
  }
  image({ text: e }) {
    return "" + e;
  }
  br() {
    return "";
  }
}, Kn = class mi {
  options;
  renderer;
  textRenderer;
  constructor(t) {
    this.options = t || Rs, this.options.renderer = this.options.renderer || new Wl(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Xi();
  }
  /**
   * Static Parse Method
   */
  static parse(t, n) {
    return new mi(n).parse(t);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(t, n) {
    return new mi(n).parseInline(t);
  }
  /**
   * Parse Loop
   */
  parse(t, n = !0) {
    let s = "";
    for (let r = 0; r < t.length; r++) {
      const l = t[r];
      if (this.options.extensions?.renderers?.[l.type]) {
        const i = l, o = this.options.extensions.renderers[i.type].call({ parser: this }, i);
        if (o !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(i.type)) {
          s += o || "";
          continue;
        }
      }
      const a = l;
      switch (a.type) {
        case "space": {
          s += this.renderer.space(a);
          continue;
        }
        case "hr": {
          s += this.renderer.hr(a);
          continue;
        }
        case "heading": {
          s += this.renderer.heading(a);
          continue;
        }
        case "code": {
          s += this.renderer.code(a);
          continue;
        }
        case "table": {
          s += this.renderer.table(a);
          continue;
        }
        case "blockquote": {
          s += this.renderer.blockquote(a);
          continue;
        }
        case "list": {
          s += this.renderer.list(a);
          continue;
        }
        case "html": {
          s += this.renderer.html(a);
          continue;
        }
        case "paragraph": {
          s += this.renderer.paragraph(a);
          continue;
        }
        case "text": {
          let i = a, o = this.renderer.text(i);
          for (; r + 1 < t.length && t[r + 1].type === "text"; )
            i = t[++r], o += `
` + this.renderer.text(i);
          n ? s += this.renderer.paragraph({
            type: "paragraph",
            raw: o,
            text: o,
            tokens: [{ type: "text", raw: o, text: o, escaped: !0 }]
          }) : s += o;
          continue;
        }
        default: {
          const i = 'Token with "' + a.type + '" type was not found.';
          if (this.options.silent)
            return console.error(i), "";
          throw new Error(i);
        }
      }
    }
    return s;
  }
  /**
   * Parse Inline Tokens
   */
  parseInline(t, n = this.renderer) {
    let s = "";
    for (let r = 0; r < t.length; r++) {
      const l = t[r];
      if (this.options.extensions?.renderers?.[l.type]) {
        const i = this.options.extensions.renderers[l.type].call({ parser: this }, l);
        if (i !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(l.type)) {
          s += i || "";
          continue;
        }
      }
      const a = l;
      switch (a.type) {
        case "escape": {
          s += n.text(a);
          break;
        }
        case "html": {
          s += n.html(a);
          break;
        }
        case "link": {
          s += n.link(a);
          break;
        }
        case "image": {
          s += n.image(a);
          break;
        }
        case "strong": {
          s += n.strong(a);
          break;
        }
        case "em": {
          s += n.em(a);
          break;
        }
        case "codespan": {
          s += n.codespan(a);
          break;
        }
        case "br": {
          s += n.br(a);
          break;
        }
        case "del": {
          s += n.del(a);
          break;
        }
        case "text": {
          s += n.text(a);
          break;
        }
        default: {
          const i = 'Token with "' + a.type + '" type was not found.';
          if (this.options.silent)
            return console.error(i), "";
          throw new Error(i);
        }
      }
    }
    return s;
  }
}, Ll = class {
  options;
  block;
  constructor(e) {
    this.options = e || Rs;
  }
  static passThroughHooks = /* @__PURE__ */ new Set([
    "preprocess",
    "postprocess",
    "processAllTokens"
  ]);
  /**
   * Process markdown before marked
   */
  preprocess(e) {
    return e;
  }
  /**
   * Process HTML after marked is finished
   */
  postprocess(e) {
    return e;
  }
  /**
   * Process all tokens before walk tokens
   */
  processAllTokens(e) {
    return e;
  }
  /**
   * Provide function to tokenize markdown
   */
  provideLexer() {
    return this.block ? zn.lex : zn.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? Kn.parse : Kn.parseInline;
  }
}, Ji = class {
  defaults = Ki();
  options = this.setOptions;
  parse = this.parseMarkdown(!0);
  parseInline = this.parseMarkdown(!1);
  Parser = Kn;
  Renderer = Wl;
  TextRenderer = Xi;
  Lexer = zn;
  Tokenizer = Vl;
  Hooks = Ll;
  constructor(...e) {
    this.use(...e);
  }
  /**
   * Run callback for every token
   */
  walkTokens(e, t) {
    let n = [];
    for (const s of e)
      switch (n = n.concat(t.call(this, s)), s.type) {
        case "table": {
          const r = s;
          for (const l of r.header)
            n = n.concat(this.walkTokens(l.tokens, t));
          for (const l of r.rows)
            for (const a of l)
              n = n.concat(this.walkTokens(a.tokens, t));
          break;
        }
        case "list": {
          const r = s;
          n = n.concat(this.walkTokens(r.items, t));
          break;
        }
        default: {
          const r = s;
          this.defaults.extensions?.childTokens?.[r.type] ? this.defaults.extensions.childTokens[r.type].forEach((l) => {
            const a = r[l].flat(1 / 0);
            n = n.concat(this.walkTokens(a, t));
          }) : r.tokens && (n = n.concat(this.walkTokens(r.tokens, t)));
        }
      }
    return n;
  }
  use(...e) {
    const t = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return e.forEach((n) => {
      const s = { ...n };
      if (s.async = this.defaults.async || s.async || !1, n.extensions && (n.extensions.forEach((r) => {
        if (!r.name)
          throw new Error("extension name required");
        if ("renderer" in r) {
          const l = t.renderers[r.name];
          l ? t.renderers[r.name] = function(...a) {
            let i = r.renderer.apply(this, a);
            return i === !1 && (i = l.apply(this, a)), i;
          } : t.renderers[r.name] = r.renderer;
        }
        if ("tokenizer" in r) {
          if (!r.level || r.level !== "block" && r.level !== "inline")
            throw new Error("extension level must be 'block' or 'inline'");
          const l = t[r.level];
          l ? l.unshift(r.tokenizer) : t[r.level] = [r.tokenizer], r.start && (r.level === "block" ? t.startBlock ? t.startBlock.push(r.start) : t.startBlock = [r.start] : r.level === "inline" && (t.startInline ? t.startInline.push(r.start) : t.startInline = [r.start]));
        }
        "childTokens" in r && r.childTokens && (t.childTokens[r.name] = r.childTokens);
      }), s.extensions = t), n.renderer) {
        const r = this.defaults.renderer || new Wl(this.defaults);
        for (const l in n.renderer) {
          if (!(l in r))
            throw new Error(`renderer '${l}' does not exist`);
          if (["options", "parser"].includes(l))
            continue;
          const a = l, i = n.renderer[a], o = r[a];
          r[a] = (...u) => {
            let d = i.apply(r, u);
            return d === !1 && (d = o.apply(r, u)), d || "";
          };
        }
        s.renderer = r;
      }
      if (n.tokenizer) {
        const r = this.defaults.tokenizer || new Vl(this.defaults);
        for (const l in n.tokenizer) {
          if (!(l in r))
            throw new Error(`tokenizer '${l}' does not exist`);
          if (["options", "rules", "lexer"].includes(l))
            continue;
          const a = l, i = n.tokenizer[a], o = r[a];
          r[a] = (...u) => {
            let d = i.apply(r, u);
            return d === !1 && (d = o.apply(r, u)), d;
          };
        }
        s.tokenizer = r;
      }
      if (n.hooks) {
        const r = this.defaults.hooks || new Ll();
        for (const l in n.hooks) {
          if (!(l in r))
            throw new Error(`hook '${l}' does not exist`);
          if (["options", "block"].includes(l))
            continue;
          const a = l, i = n.hooks[a], o = r[a];
          Ll.passThroughHooks.has(l) ? r[a] = (u) => {
            if (this.defaults.async)
              return Promise.resolve(i.call(r, u)).then((p) => o.call(r, p));
            const d = i.call(r, u);
            return o.call(r, d);
          } : r[a] = (...u) => {
            let d = i.apply(r, u);
            return d === !1 && (d = o.apply(r, u)), d;
          };
        }
        s.hooks = r;
      }
      if (n.walkTokens) {
        const r = this.defaults.walkTokens, l = n.walkTokens;
        s.walkTokens = function(a) {
          let i = [];
          return i.push(l.call(this, a)), r && (i = i.concat(r.call(this, a))), i;
        };
      }
      this.defaults = { ...this.defaults, ...s };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t) {
    return zn.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return Kn.parse(e, t ?? this.defaults);
  }
  parseMarkdown(e) {
    return (n, s) => {
      const r = { ...s }, l = { ...this.defaults, ...r }, a = this.onError(!!l.silent, !!l.async);
      if (this.defaults.async === !0 && r.async === !1)
        return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof n > "u" || n === null)
        return a(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string")
        return a(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      l.hooks && (l.hooks.options = l, l.hooks.block = e);
      const i = l.hooks ? l.hooks.provideLexer() : e ? zn.lex : zn.lexInline, o = l.hooks ? l.hooks.provideParser() : e ? Kn.parse : Kn.parseInline;
      if (l.async)
        return Promise.resolve(l.hooks ? l.hooks.preprocess(n) : n).then((u) => i(u, l)).then((u) => l.hooks ? l.hooks.processAllTokens(u) : u).then((u) => l.walkTokens ? Promise.all(this.walkTokens(u, l.walkTokens)).then(() => u) : u).then((u) => o(u, l)).then((u) => l.hooks ? l.hooks.postprocess(u) : u).catch(a);
      try {
        l.hooks && (n = l.hooks.preprocess(n));
        let u = i(n, l);
        l.hooks && (u = l.hooks.processAllTokens(u)), l.walkTokens && this.walkTokens(u, l.walkTokens);
        let d = o(u, l);
        return l.hooks && (d = l.hooks.postprocess(d)), d;
      } catch (u) {
        return a(u);
      }
    };
  }
  onError(e, t) {
    return (n) => {
      if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
        const s = "<p>An error occurred:</p><pre>" + vn(n.message + "", !0) + "</pre>";
        return t ? Promise.resolve(s) : s;
      }
      if (t)
        return Promise.reject(n);
      throw n;
    };
  }
}, Ms = new Ji();
function He(e, t) {
  return Ms.parse(e, t);
}
He.options = He.setOptions = function(e) {
  return Ms.setOptions(e), He.defaults = Ms.defaults, $d(He.defaults), He;
};
He.getDefaults = Ki;
He.defaults = Rs;
He.use = function(...e) {
  return Ms.use(...e), He.defaults = Ms.defaults, $d(He.defaults), He;
};
He.walkTokens = function(e, t) {
  return Ms.walkTokens(e, t);
};
He.parseInline = Ms.parseInline;
He.Parser = Kn;
He.parser = Kn.parse;
He.Renderer = Wl;
He.TextRenderer = Xi;
He.Lexer = zn;
He.lexer = zn.lex;
He.Tokenizer = Vl;
He.Hooks = Ll;
He.parse = He;
He.options;
He.setOptions;
He.use;
He.walkTokens;
He.parseInline;
Kn.parse;
zn.lex;
function Zi(e) {
  return typeof e != "string" || /[\u0000-\u001f\u007f-\u009f]/.test(e) ? "" : e.trim().replaceAll("\\", "/").replace(/\/+/g, "/").replace(/^(?:\.\/|\/)+/, "");
}
function qt(e) {
  const t = Zi(e);
  return t.startsWith("persist/") ? t.split("/").some((s) => !s || s === "." || s === "..") ? null : t : null;
}
function Kd(e) {
  return qt(Zi(e).replace(/\/$/, ""));
}
function ub(e) {
  const t = Zi(e);
  return !t || t === "persist" || /^[a-z]:\//i.test(t) ? null : qt(t.startsWith("persist/") ? t : "persist/" + t);
}
function er(e) {
  return typeof e == "string" && !!e.trim();
}
function eo(e) {
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0;
}
function* gi(e) {
  for (let t = e.lastIndexOf("/"); t > 7; t = e.lastIndexOf("/", t - 1))
    yield e.slice(0, t);
}
function to(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return { ok: !1, reason: "invalid_json" };
  }
  if (!t || !Array.isArray(t.files) || t.baseStateId !== null && !er(t.baseStateId) || t.directories !== void 0 && !Array.isArray(t.directories))
    return { ok: !1, reason: "invalid_snapshot" };
  const n = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  for (const r of t.directories ?? []) {
    const l = Kd(r);
    if (!l) return { ok: !1, reason: "invalid_directory" };
    s.add(l);
  }
  for (const r of t.files) {
    const l = qt(r?.path);
    if (!l || !er(r.sha256) || !eo(r.bytes))
      return { ok: !1, reason: "invalid_file" };
    if (n.has(l) || s.has(l)) return { ok: !1, reason: "duplicate_path" };
    n.set(l, { path: l, sha256: r.sha256.trim(), bytes: r.bytes });
  }
  for (const r of [...n.keys(), ...s])
    for (const l of gi(r))
      if (n.has(l)) return { ok: !1, reason: "file_as_directory" };
  return { ok: !0, snapshot: { baseStateId: t.baseStateId, files: [...n.values()], directories: [...s] } };
}
function db(e) {
  if (!er(e)) return null;
  const t = e.trim().toLowerCase().replaceAll("-", "_");
  return ["added", "add", "created"].includes(t) ? "added" : ["modified", "modify", "updated"].includes(t) ? "modified" : ["deleted", "delete", "removed"].includes(t) ? "deleted" : t === "directory_added" || t === "directoryadded" ? "directory_added" : t === "directory_deleted" || t === "directorydeleted" ? "directory_deleted" : null;
}
function no(e) {
  if (!Array.isArray(e)) return null;
  const t = [];
  for (const n of e) {
    const s = db(n?.kind ?? n?.type);
    if (!s) return null;
    const r = s.startsWith("directory_") ? Kd(n.path) : qt(n.path);
    if (!r) return null;
    const l = { kind: s, path: r };
    er(n.sha256) && (l.sha256 = n.sha256.trim()), eo(n.bytes) && (l.bytes = n.bytes), t.push(l);
  }
  return t;
}
function pc(e, t) {
  let n = null, s = null;
  for (const r of e) {
    if (r.type !== "persistent_changes_committed" || !eo(r.seq)) continue;
    const { stateId: l, baseStateId: a, changes: i } = r.payload ?? {};
    if (!er(l) || a != null && !er(a)) continue;
    const o = no(i);
    if (!o) continue;
    const u = { seq: r.seq, stateId: l, baseStateId: a ?? null, changes: o };
    (!s || r.seq > s.seq) && (s = u), l === t && (!n || r.seq > n.seq) && (n = u);
  }
  return { target: n, latest: s };
}
function qd(e, t) {
  const n = new Map(e.files), s = new Set(e.directories);
  for (const l of [...n.keys(), ...s])
    for (const a of gi(l)) s.add(a);
  function r(l) {
    if (!s.delete(l)) return;
    const a = l + "/";
    for (const i of n.keys()) i.startsWith(a) && n.delete(i);
    for (const i of s) i.startsWith(a) && s.delete(i);
  }
  for (const { path: l, kind: a, sha256: i, bytes: o } of t)
    if (a === "directory_deleted")
      r(l);
    else if (a === "deleted")
      n.delete(l);
    else {
      for (const u of gi(l))
        n.delete(u), s.add(u);
      a === "directory_added" ? (n.delete(l), s.add(l)) : (r(l), n.set(l, { sha256: i, bytes: o }));
    }
  return { files: n, directories: s };
}
const fb = /* @__PURE__ */ new Set([
  "workspace.read_file",
  "builtin:workspace.read_file",
  "workspace.write_file",
  "builtin:workspace.write_file",
  "workspace.apply_patch",
  "builtin:workspace.apply_patch",
  "workspace.commit",
  "builtin:workspace.commit"
]);
function so(e, t) {
  let n = e.lastIndexOf("/");
  for (; n > 7; )
    t.add(e.slice(0, n)), n = e.lastIndexOf("/", n - 1);
}
function pb(e) {
  const t = /* @__PURE__ */ new Set();
  for (const { payload: s, type: r } of e)
    if (s) {
      if (r === "workspace_file_written" || r === "workspace_patch_applied") {
        const l = qt(String(s.path ?? ""));
        l && t.add(l);
      } else if (r === "tool_call_completed" && fb.has(String(s.name ?? s.toolId)) && Array.isArray(s.resourceRefs))
        for (const l of s.resourceRefs) {
          const a = qt(l);
          a && t.add(a);
        }
    }
  const n = /* @__PURE__ */ new Set();
  for (const s of t) so(s, n);
  return [...t].filter((s) => !n.has(s)).map((s) => ({ kind: "added", path: s }));
}
async function hb(e, t, n) {
  const s = [], { runId: r, stateId: l } = e;
  try {
    if (t.readRunEvents) {
      let b = Number.MAX_SAFE_INTEGER;
      for (let m = 0; m < 4; m++) {
        const S = await t.readRunEvents({ runId: r, beforeSeq: b, limit: 500 });
        if (s.push(...S.events), pc(S.events, l).target || S.events.length < 500) break;
        if (S.minSeq === null || S.minSeq >= b || m === 3) {
          n.add("history_truncated");
          break;
        }
        b = S.minSeq;
      }
    } else t.getRunEvents && s.push(...await t.getRunEvents(r));
  } catch {
    n.add("missing_events");
  }
  const { target: a, latest: i } = pc(s, l), o = s.filter((b) => b.type === "persistent_changes_committed").sort((b, m) => m.seq - b.seq), u = o[0], d = u?.payload?.stateId ?? i?.stateId, p = typeof d == "string" && d !== l;
  let f = a;
  const x = o.find((b) => b.payload?.stateId === l);
  if (x && x.seq !== a?.seq)
    f = null, n.add("invalid_commit");
  else if (f && x?.payload?.baseStateId === void 0)
    n.add("legacy_metadata"), f.baseStateId = e.baseStateId;
  else if (!f && u && !i && u.payload?.stateId === void 0) {
    const b = no(u.payload?.changes);
    b && (n.add("legacy_metadata"), f = { seq: u.seq, stateId: l, baseStateId: e.baseStateId, changes: b });
  }
  return !f && !p && n.add(u ? "invalid_commit" : "missing_events"), { commit: f, mismatch: p, changes: f?.changes ?? (p ? [] : pb(s)) };
}
async function mb(e, t) {
  if (t.readSnapshot) return t.readSnapshot(e);
  const n = await t.readWorkspaceFile(e, "input/persist_snapshot.json");
  if (!n) return null;
  const s = to(n.text);
  return s.ok ? s.snapshot : null;
}
function Pl(e) {
  return e.slice(e.lastIndexOf("/") + 1);
}
async function Vd(e, t, n, s = []) {
  const r = Hi(t), l = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), i = [];
  let o = { files: /* @__PURE__ */ new Map(), directories: /* @__PURE__ */ new Set() }, u = e, d = !1;
  for (; ; ) {
    if (l.has(u.id)) {
      a.add("cycle");
      break;
    }
    if (l.add(u.id), u !== e) {
      const w = n.getCachedManifest?.(u.id);
      if (w && !w.mayBeIncomplete && w.stateId === u.stateId) {
        for (const I of w.files)
          !I.deletedInTarget && I.source !== "manual" && o.files.set(I.path, I);
        d = !0;
        break;
      }
    }
    const g = await hb(u, n, a);
    i.push(g);
    const T = g.commit ? g.commit.baseStateId : u.baseStateId;
    if (T === null) {
      d = !0;
      break;
    }
    const A = Ur({ ...u, baseStateId: T }, t, r);
    if (!A) {
      const w = T !== u.stateId && r.get(T)?.some((I) => l.has(I.id));
      a.add(w ? "cycle" : "missing_ancestor");
      break;
    }
    u = A;
  }
  const p = i[0];
  p.mismatch && a.add("state_mismatch");
  let f = d && i.every((g) => g.commit) ? "replay" : "partial";
  if (a.has("missing_ancestor") && p.commit) {
    const g = await mb(e.runId, n).catch(() => null);
    g && g.baseStateId === p.commit.baseStateId && (o = { files: new Map(g.files.map((T) => [T.path, T])), directories: new Set(g.directories) }, f = "snapshot");
  }
  const x = /* @__PURE__ */ new Set(), b = [];
  if (f !== "snapshot")
    for (let g = i.length - 1; g >= 0; g--) {
      const T = i[g];
      for (const A of T.changes)
        T.commit ? x.delete(A.path) : x.add(A.path), b.push(A);
    }
  const m = qd(o, f === "snapshot" ? p.changes : b), S = /* @__PURE__ */ new Map();
  if (p.commit)
    for (const { path: g, kind: T } of p.changes)
      (T === "added" || T === "modified" || T === "deleted") && S.set(g, T);
  const k = [];
  for (const [g, { sha256: T, bytes: A }] of m.files) {
    const w = f === "snapshot" && !S.has(g) ? "snapshot" : "replay";
    k.push({
      path: g,
      name: Pl(g),
      sha256: T,
      bytes: A,
      deletedInTarget: !1,
      changeKind: S.get(g) ?? "unchanged",
      source: x.has(g) ? "events" : w
    });
  }
  for (const [g, T] of S) {
    if (T !== "deleted" || m.files.has(g) || m.directories.has(g)) continue;
    const A = /* @__PURE__ */ new Set();
    so(g, A), ![...A].some((w) => m.files.has(w)) && k.push({ path: g, name: Pl(g), changeKind: T, deletedInTarget: !0, source: "replay" });
  }
  for (const g of new Set(s)) {
    const T = qt(g);
    if (!T || m.directories.has(T)) continue;
    const A = k.find((w) => w.path === T);
    A?.source === "events" && (A.source = "manual"), !A && k.push({ path: T, name: Pl(T), changeKind: "unchanged", deletedInTarget: !1, source: "manual" });
  }
  k.sort((g, T) => g.path.localeCompare(T.path));
  const _ = new Set(k.map((g) => g.source));
  return p.commit && _.add("replay"), f === "snapshot" && _.add("snapshot"), {
    versionId: e.id,
    runId: e.runId,
    stateId: e.stateId,
    baseStateId: p.commit ? p.commit.baseStateId : e.baseStateId,
    source: f,
    issues: [...a],
    stateMismatch: p.mismatch,
    mayBeIncomplete: f === "partial",
    files: k,
    byPath: new Map(k.map((g) => [g.path, g])),
    sourcesUsed: [..._]
  };
}
function jl(e, t) {
  const n = e.byPath.get(t);
  return n?.deletedInTarget ? "absent" : n?.source === "events" ? "unknown" : n ? "present" : e.mayBeIncomplete ? "unknown" : "absent";
}
function gb(e, t, n) {
  const s = /* @__PURE__ */ new Set();
  for (const r of [...e.files, ...t.files])
    r.deletedInTarget || s.add(r.path);
  return [...s].sort((r, l) => r.localeCompare(l)).map((r) => {
    const l = jl(e, r), a = jl(t, r), i = l === "present", o = a === "present";
    let u = "unknown";
    if (l === "absent" && o && (u = "added"), a === "absent" && i && (u = "deleted"), i && o) {
      const d = e.byPath.get(r)?.sha256, p = t.byPath.get(r)?.sha256;
      d && p && (u = d === p ? "unchanged" : "modified");
    }
    return { path: r, name: Pl(r), status: u, inBase: i, inTarget: o, basePresence: l, targetPresence: a };
  });
}
function hc(e, t, n = !1) {
  const s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
  for (const u of e)
    so(u.path, r);
  const l = e.filter((u) => {
    if (r.has(u.path)) return !1;
    const d = t ? t.get(u.path) ?? "unknown" : u.changeKind;
    return n ? d !== "unchanged" : !0;
  });
  function a(u, d, p) {
    let f = u.get(p);
    return (!f || f.kind !== "directory") && (f = {
      path: d,
      name: p,
      kind: "directory",
      children: [],
      changedDescendants: 0
    }, u.set(p, f)), f;
  }
  const i = /* @__PURE__ */ new WeakMap();
  for (const u of l) {
    const p = (u.path.startsWith("persist/") ? u.path.slice(8) : u.path).split("/");
    let f = s, x = "persist";
    for (let b = 0; b < p.length; b++) {
      const m = p[b];
      if (x = `${x}/${m}`, b === p.length - 1) {
        const k = t ? t.get(u.path) ?? "unknown" : u.changeKind;
        f.set(m, {
          path: u.path,
          name: m,
          kind: "file",
          children: [],
          entry: u,
          diffKind: k,
          changedDescendants: k !== "unchanged" ? 1 : 0
        });
      } else {
        const k = a(f, x, m);
        let _ = i.get(k);
        _ || (_ = /* @__PURE__ */ new Map(), i.set(k, _)), f = _;
      }
    }
  }
  function o(u) {
    const d = [...u.values()];
    for (const p of d)
      if (p.kind === "directory") {
        const f = i.get(p);
        p.children = f ? o(f) : [], p.changedDescendants = p.children.reduce((x, b) => x + b.changedDescendants, 0);
      }
    return d.sort((p, f) => p.kind !== f.kind ? p.kind === "directory" ? -1 : 1 : p.name.localeCompare(f.name)), d;
  }
  return o(s);
}
function vb(e, t) {
  const n = e.filter((r) => !r.deletedInTarget);
  if (t && n.some((r) => r.path === t))
    return t;
  for (const r of ["persist/index.md", "persist/state.md", "persist/summaries.md"])
    if (n.some((l) => l.path === r))
      return r;
  const s = n.find((r) => r.path.toLowerCase().endsWith(".md"));
  return s ? s.path : n[0]?.path ?? e[0]?.path ?? null;
}
const Wd = 400, jd = 28e3, ks = 220, bb = 140, yb = 24e3, wb = 14e3, kb = new TextEncoder(), _b = {
  json: "json",
  jsonl: "json",
  yaml: "yaml",
  yml: "yaml",
  toml: "ini",
  xml: "xml",
  html: "html",
  css: "css",
  js: "javascript",
  mjs: "javascript",
  ts: "typescript",
  py: "python",
  sh: "bash",
  sql: "sql",
  csv: "plaintext",
  txt: "plaintext",
  log: "plaintext"
};
function ro(e) {
  const t = e.toLowerCase();
  return t.endsWith(".md") || t.endsWith(".markdown") || t.endsWith(".mdx");
}
function Gd(e) {
  const t = e.lastIndexOf(".");
  if (t < 0) return "plaintext";
  const n = e.slice(t + 1).toLowerCase();
  return _b[n] ?? "plaintext";
}
function Fa(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function Yd(e) {
  const n = (e.startsWith("\uFEFF") ? e.slice(1) : e).replace(/\r\n?/g, `
`), s = n.match(/^---[ \t]*\n/);
  if (!s)
    return { frontmatter: null, body: n };
  const r = n.slice(s[0].length), l = r.match(/^---[ \t]*(?:\n|$)/m);
  if (!l || l.index === void 0)
    return { frontmatter: null, body: n };
  const a = r.slice(0, l.index).trim(), i = r.slice(l.index + l[0].length);
  return {
    frontmatter: a || null,
    body: i
  };
}
function Qd(e, t) {
  const n = (t ?? "").trim();
  if (!n || /[\u0000-\u001f]/.test(n))
    return { kind: "blocked", target: n };
  if (n.startsWith("#"))
    return { kind: "anchor", target: Fa(n.slice(1)) };
  if (n.startsWith("//") || n.startsWith("\\\\"))
    return { kind: "blocked", target: n };
  if (/^https?:\/\//i.test(n))
    return { kind: "external", target: n };
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n))
    return { kind: "blocked", target: n };
  const s = n.indexOf("#"), r = s >= 0 ? n.slice(0, s) : n, l = s >= 0 ? n.slice(s + 1) : "", a = l ? Fa(l) : void 0, i = r.indexOf("?"), o = i >= 0 ? r.slice(0, i) : r;
  if (!o)
    return { kind: "blocked", target: n };
  const u = Fa(o);
  if (u.startsWith("//") || u.startsWith("\\\\"))
    return { kind: "blocked", target: n };
  const d = e.replaceAll("\\", "/"), p = d.includes("/") ? d.slice(0, d.lastIndexOf("/")) : "persist", x = (u.startsWith("/") ? u.slice(1) : u.startsWith("persist/") ? u : `${p}/${u}`).replaceAll("\\", "/").split("/"), b = [];
  for (const S of x)
    if (!(!S || S === "."))
      if (S === "..") {
        if (b.length <= 1)
          return { kind: "blocked", target: n };
        b.pop();
      } else
        b.push(S);
  const m = qt(b.join("/"));
  return m ? a ? { kind: "internal", target: m, fragment: a } : { kind: "internal", target: m } : { kind: "blocked", target: n };
}
function xb(e, t) {
  const n = e.toLowerCase().replace(/[`*_~[\]()<>!]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-").slice(0, 48) || "section";
  let s = `ttpr-h-${n}`;
  if (!t.has(s))
    return t.add(s), s;
  let r = 2;
  for (; t.has(`ttpr-h-${n}-${r}`); )
    r++;
  return s = `ttpr-h-${n}-${r}`, t.add(s), s;
}
function Ir(e, t) {
  if (!e || e.length === 0)
    return t.replace(/\s+/g, " ").trim();
  let n = "";
  for (const r of e)
    switch (r.type) {
      case "text": {
        const l = r;
        l.tokens && l.tokens.length > 0 ? n += Ir(l.tokens, l.text) : n += l.text;
        break;
      }
      case "escape":
      case "codespan": {
        n += r.text;
        break;
      }
      case "strong":
      case "em":
      case "del":
      case "link": {
        const l = r;
        l.tokens && l.tokens.length > 0 ? n += Ir(l.tokens, l.text) : n += l.text;
        break;
      }
      case "image": {
        const l = r;
        l.tokens && l.tokens.length > 0 ? n += Ir(l.tokens, l.text) : n += l.text;
        break;
      }
      case "br": {
        n += " ";
        break;
      }
      case "html": {
        n += r.text.replace(/<[^>]*>/g, "");
        break;
      }
      default: {
        "tokens" in r && Array.isArray(r.tokens) ? n += Ir(r.tokens, "") : "text" in r && typeof r.text == "string" && (n += r.text);
        break;
      }
    }
  return n.replace(/\s+/g, " ").trim() || t.replace(/\s+/g, " ").trim();
}
function Rn(e, t = 0, n = e.length) {
  let s = 0;
  for (let r = t; r < n; r++)
    e.charCodeAt(r) === 10 && s++;
  return s;
}
function Sb(e, t) {
  const n = t.indexOf(`
`), s = (n >= 0 ? t.slice(0, n) : t).trim();
  if (!s) return e.parentStartLine;
  const r = e.parentRaw.indexOf(s, e.searchOffset);
  return r < 0 ? e.parentStartLine : (e.searchOffset = r + s.length, e.parentStartLine + Rn(e.parentRaw, 0, r));
}
function Gl(e, t, n) {
  if (e.type === "heading") {
    const s = e;
    if (s.depth > 4) return;
    const r = Ir(s.tokens, s.text), l = xb(r, t.usedIds);
    if (t.chunkHeadingIds.push(l), r) {
      const a = n ? t.parentStartLine : Sb(t, s.raw ?? s.text);
      t.toc.push({
        id: l,
        level: s.depth,
        text: r,
        line: a,
        chunkIndex: t.chunkIndex
      });
    }
    return;
  }
  if (e.type === "blockquote") {
    const s = e;
    for (const r of s.tokens)
      Gl(r, t, !1);
    return;
  }
  if (e.type === "list") {
    const s = e;
    for (const r of s.items)
      for (const l of r.tokens)
        Gl(l, t, !1);
  }
}
function Tb(e, t) {
  if (!e)
    return [{ index: 0, startLine: 1, endLine: 1, text: "" }];
  const n = e.split(`
`);
  if (!t || n.length <= ks)
    return [
      {
        index: 0,
        startLine: 1,
        endLine: n.length,
        text: e
      }
    ];
  const s = [];
  for (let r = 0; r < n.length; r += ks) {
    const l = Math.min(n.length, r + ks);
    s.push({
      index: s.length,
      startLine: r + 1,
      endLine: l,
      text: n.slice(r, l).join(`
`)
    });
  }
  return s;
}
function Xd(e, t) {
  const n = ro(e), s = n ? "markdown" : Gd(e), r = t.replace(/\r\n?/g, `
`), l = kb.encode(t).length, a = t.length, i = t.length === 0 ? 0 : Rn(r) + 1, o = i > Wd || a > jd, { frontmatter: u, body: d } = n ? Yd(t) : { frontmatter: null, body: r }, p = Tb(r, o);
  if (!n) {
    const H = d.split(`
`), ie = [];
    if (!o || H.length <= ks)
      ie.push({
        index: 0,
        startLine: 1,
        endLine: H.length,
        text: d,
        headingIds: []
      });
    else
      for (let re = 0; re < H.length; re += ks) {
        const ge = Math.min(H.length, re + ks);
        ie.push({
          index: ie.length,
          startLine: re + 1,
          endLine: ge,
          text: H.slice(re, ge).join(`
`),
          headingIds: []
        });
      }
    return {
      isMarkdown: !1,
      language: s,
      frontmatter: null,
      rawText: t,
      bodyText: d,
      totalLines: i,
      totalChars: a,
      totalBytes: l,
      isLarge: o,
      chunks: ie,
      rawChunks: p,
      toc: []
    };
  }
  const x = new Ji({ gfm: !0, breaks: !0 }).lexer(d), b = x.links, m = /* @__PURE__ */ new Set(), S = [], k = [], _ = d.length === 0 ? 1 : Rn(d) + 1;
  if (!o) {
    const H = [];
    let ie = 0, re = 1;
    for (const ge of x) {
      const ne = ge.raw ?? "";
      let K = re;
      if (ne)
        if (d.startsWith(ne, ie))
          ie += ne.length, re += Rn(ne);
        else {
          const ye = d.indexOf(ne, ie);
          ye >= ie && (re += Rn(d, ie, ye), K = re, ie = ye + ne.length), re += Rn(ne);
        }
      Gl(
        ge,
        {
          chunkIndex: 0,
          usedIds: m,
          toc: S,
          chunkHeadingIds: H,
          parentRaw: ne,
          parentStartLine: K,
          searchOffset: 0
        },
        !0
      );
    }
    return k.push({
      index: 0,
      startLine: 1,
      endLine: _,
      text: d,
      headingIds: H,
      tokens: [...x],
      links: b
    }), {
      isMarkdown: !0,
      language: s,
      frontmatter: u,
      rawText: t,
      bodyText: d,
      totalLines: i,
      totalChars: a,
      totalBytes: l,
      isLarge: !1,
      chunks: k,
      rawChunks: p,
      toc: S,
      links: b
    };
  }
  let g = [], T = [], A = 1, w = 1, I = 0, R = 0, D = 1;
  const V = () => {
    if (g.length === 0) return;
    let H = "";
    for (const ie of g)
      H += ie.raw ?? "";
    k.push({
      index: k.length,
      startLine: A,
      endLine: Math.max(A, w),
      text: H,
      headingIds: T,
      tokens: g,
      links: b
    }), g = [], T = [], I = 0;
  };
  for (const H of x) {
    const ie = H.raw ?? "";
    let re = D, ge = 0;
    if (ie)
      if (ge = Rn(ie), d.startsWith(ie, R))
        R += ie.length, D += ge;
      else {
        const K = d.indexOf(ie, R);
        K >= R && (D += Rn(d, R, K), re = D, R = K + ie.length), D += ge;
      }
    const ne = ie.endsWith(`
`) ? Math.max(re, D - 1) : D;
    if (g.length > 0) {
      const K = Math.max(1, re - A);
      (H.type === "heading" && (K >= bb || I >= wb) || H.type !== "space" && (K >= ks || I >= yb)) && V();
    }
    g.length === 0 ? (A = re, w = ne) : ne > w && (w = ne), g.push(H), I += ie.length, Gl(
      H,
      {
        chunkIndex: k.length,
        usedIds: m,
        toc: S,
        chunkHeadingIds: T,
        parentRaw: ie,
        parentStartLine: re,
        searchOffset: 0
      },
      !0
    );
  }
  return V(), k.length === 0 && k.push({
    index: 0,
    startLine: 1,
    endLine: _,
    text: d,
    headingIds: [],
    tokens: [],
    links: b
  }), {
    isMarkdown: !0,
    language: s,
    frontmatter: u,
    rawText: t,
    bodyText: d,
    totalLines: i,
    totalChars: a,
    totalBytes: l,
    isLarge: !0,
    chunks: k,
    rawChunks: p,
    toc: S,
    links: b
  };
}
function en(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function mc(e) {
  return e ? '<span class="ttpr-task-box is-checked" aria-hidden="true">☑</span>' : '<span class="ttpr-task-box" aria-hidden="true">☐</span>';
}
function Jd(e, t) {
  let n = 0;
  const s = new Ji({
    gfm: !0,
    breaks: !0
  });
  return s.use({
    renderer: {
      heading({ tokens: r, depth: l }) {
        const a = this.parser.parseInline(r), i = l <= 4 ? t[n++] : void 0, o = i ? ` id="${en(i)}" data-ttpr-heading-id="${en(i)}"` : "";
        return `<h${l}${o}>${a}</h${l}>
`;
      },
      link({ href: r, title: l, tokens: a }) {
        const i = this.parser.parseInline(a), o = Qd(e.currentFilePath, r ?? ""), u = l ? ` title="${en(l)}"` : "";
        if (o.kind === "internal") {
          const d = o.fragment ? ` data-ttpr-fragment="${en(o.fragment)}"` : "";
          return `<a href="#ttpr-nav" class="ttpr-internal-link" data-ttpr-href="${en(o.target)}"${d}${u}>${i}</a>`;
        }
        return o.kind === "anchor" ? `<a href="#${en(o.target)}" class="ttpr-anchor-link"${u}>${i}</a>` : o.kind === "external" ? `<a href="${en(o.target)}" target="_blank" rel="noopener noreferrer"${u}>${i}</a>` : `<span class="ttpr-blocked-link"${u}>${i}</span>`;
      },
      checkbox({ checked: r }) {
        return mc(!!r);
      },
      listitem(r) {
        if (!r.task)
          return `<li>${this.parser.parse(r.tokens, !!r.loose)}</li>
`;
        const l = mc(!!r.checked);
        let a = "";
        if (r.loose) {
          const i = r.tokens[0];
          if (i && i.type === "paragraph") {
            const o = i;
            a += `<p>${l} ${this.parser.parseInline(o.tokens)}</p>
`, r.tokens.length > 1 && (a += this.parser.parse(r.tokens.slice(1), !0));
          } else if (i && i.type === "text") {
            let o = 0, u = "";
            for (; o < r.tokens.length && r.tokens[o].type === "text"; ) {
              const d = this.text(r.tokens[o]);
              u = o === 0 ? d : `${u}
${d}`, o++;
            }
            a += `<p>${l} ${u}</p>
`, o < r.tokens.length && (a += this.parser.parse(r.tokens.slice(o), !0));
          } else
            a += `${l} ${this.parser.parse(r.tokens, !0)}`;
        } else
          a += `${l} ${this.parser.parse(r.tokens, !1)}`;
        return `<li class="ttpr-task-item">${a}</li>
`;
      },
      code({ text: r, lang: l }) {
        const a = (l ?? "").trim().split(/\s+/)[0] ?? "", i = e.highlightCode?.(r, a), o = a ? ` class="language-${en(a)} hljs"` : ' class="hljs"', u = i ?? en(r);
        return `<pre class="ttpr-code-block"><code${o}>${u}</code></pre>
`;
      },
      table(r) {
        const l = r.header.map((i, o) => `<th${r.align[o] ? ` style="text-align:${r.align[o]}"` : ""}>${this.parser.parseInline(i.tokens)}</th>`).join(""), a = r.rows.map((i) => `<tr>${i.map((u, d) => `<td${r.align[d] ? ` style="text-align:${r.align[d]}"` : ""}>${this.parser.parseInline(u.tokens)}</td>`).join("")}</tr>`).join(`
`);
        return `<div class="ttpr-table-wrap"><table><thead><tr>${l}</tr></thead><tbody>${a}</tbody></table></div>
`;
      }
    }
  }), s;
}
function Cb(e, t) {
  const n = t.headingIds ?? e.headingIds;
  if (e.tokens) {
    const r = Jd(t, n).parser([...e.tokens]);
    return t.sanitizeHtml(typeof r == "string" ? r : "");
  }
  return lo(e.text, {
    ...t,
    headingIds: n,
    links: t.links ?? e.links
  });
}
function lo(e, t) {
  const n = t.headingIds ?? [], s = Jd(t, n);
  if (t.links && Object.keys(t.links).length > 0) {
    const l = new s.Lexer(s.defaults);
    Object.assign(l.tokens.links, t.links);
    const a = l.lex(e), i = s.parser(a);
    return t.sanitizeHtml(typeof i == "string" ? i : "");
  }
  const r = s.parse(e, { async: !1 });
  return t.sanitizeHtml(typeof r == "string" ? r : "");
}
function Zd(e, t, n, s) {
  const l = s?.(e, t) ?? en(e), a = t ? ` class="language-${en(t)} hljs"` : ' class="hljs"';
  return n(`<pre class="ttpr-code-block ttpr-plain-file"><code${a}>${l}</code></pre>`);
}
const Eb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LARGE_DOC_CHAR_THRESHOLD: jd,
  LARGE_DOC_LINE_THRESHOLD: Wd,
  detectLanguageFromPath: Gd,
  extractFrontmatter: Yd,
  isMarkdownPath: ro,
  prepareDocument: Xd,
  renderGfmChunk: lo,
  renderPlainCodeChunk: Zd,
  renderPreparedChunk: Cb,
  resolvePersistLink: Qd
}, Symbol.toStringTag, { value: "Module" })), Ib = { class: "ttpr-tree-item-wrap" }, Ab = ["title"], Mb = {
  class: "ttpr-tree-caret",
  "aria-hidden": "true"
}, Rb = { class: "ttpr-tree-name" }, $b = {
  key: 0,
  class: "ttpr-dir-count"
}, Lb = ["title"], Pb = {
  key: 0,
  class: "ttpr-tree-children"
}, Ob = /* @__PURE__ */ ut({
  __name: "FileTreeNode",
  props: {
    node: {},
    depth: {},
    selectedPath: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, s = t, { t: r } = vt(), l = /* @__PURE__ */ te(!0), a = de(() => n.node.diffKind), i = de(
      () => ro(n.node.name) ? "file-text" : "file-code"
    );
    function o(d) {
      return d === "added" ? r("files.badgeAdded") : d === "modified" ? r("files.badgeModified") : d === "deleted" ? r("files.badgeDeleted") : d === "unknown" ? r("files.badgeUnknown") : "";
    }
    function u() {
      n.node.kind === "directory" ? l.value = !l.value : s("select", n.node.path);
    }
    return (d, p) => {
      const f = Hp("FileTreeNode", !0);
      return C(), E("div", Ib, [
        c("button", {
          type: "button",
          class: me(["ttpr-tree-row", {
            "is-dir": e.node.kind === "directory",
            "is-file": e.node.kind === "file",
            "is-selected": e.node.kind === "file" && e.node.path === e.selectedPath,
            "is-deleted": a.value === "deleted"
          }]),
          style: _t({ paddingLeft: `${8 + e.depth * 15}px` }),
          title: e.node.path,
          onClick: u
        }, [
          c("span", Mb, [
            e.node.kind === "directory" ? (C(), Bt(we, {
              key: 0,
              name: l.value ? "chevron-down" : "chevron-right",
              size: 12
            }, null, 8, ["name"])) : X("", !0)
          ]),
          oe(we, {
            class: "ttpr-tree-icon",
            name: e.node.kind === "directory" ? l.value ? "folder-open" : "folder" : i.value,
            size: 14
          }, null, 8, ["name"]),
          c("span", Rb, h(e.node.name), 1),
          e.node.kind === "directory" && e.node.changedDescendants > 0 ? (C(), E("span", $b, h(e.node.changedDescendants), 1)) : e.node.kind === "file" && a.value && a.value !== "unchanged" ? (C(), E("span", {
            key: 1,
            class: me(["ttpr-file-badge", `is-${a.value}`]),
            title: a.value === "unknown" ? y(r)("diff.unknownPresence") : void 0
          }, h(o(a.value)), 11, Lb)) : X("", !0)
        ], 14, Ab),
        e.node.kind === "directory" && l.value && e.node.children.length > 0 ? (C(), E("div", Pb, [
          (C(!0), E(ee, null, Re(e.node.children, (x) => (C(), Bt(f, {
            key: x.path,
            node: x,
            depth: e.depth + 1,
            "selected-path": e.selectedPath,
            onSelect: p[0] || (p[0] = (b) => s("select", b))
          }, null, 8, ["node", "depth", "selected-path"]))), 128))
        ])) : X("", !0)
      ]);
    };
  }
}), Nb = { class: "ttpr-pane ttpr-files-pane" }, Db = { class: "ttpr-pane-header" }, Fb = { class: "ttpr-pane-title" }, Ub = { class: "ttpr-filter-toggle" }, Bb = ["checked"], Hb = { class: "ttpr-pane-scroll" }, zb = {
  key: 0,
  class: "ttpr-empty-small"
}, Kb = {
  key: 0,
  class: "ttpr-inline-hint is-warning ttpr-workspace-notice"
}, qb = {
  key: 1,
  class: "ttpr-inline-hint"
}, Vb = {
  key: 2,
  class: "ttpr-tree-root"
}, Wb = {
  key: 3,
  class: "ttpr-empty-small"
}, jb = { class: "ttpr-manual-row" }, Gb = ["placeholder"], Yb = {
  type: "submit",
  class: "ttpr-chip-btn"
}, Qb = {
  key: 0,
  class: "ttpr-error-text"
}, Xb = /* @__PURE__ */ ut({
  __name: "FileTree",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ te(""), r = /* @__PURE__ */ te(null), l = de(() => {
      const i = t.controller.workspaceAvailability?.value;
      return i === "unavailable" ? n("files.workspaceUnavailable") : i === "suspected_slim" ? n("files.workspaceSuspectedSlim") : null;
    });
    async function a() {
      r.value = null;
      const i = s.value.trim();
      if (!i) return;
      const o = await t.controller.openManualPath(i);
      if (o.kind === "opened") {
        s.value = "";
        return;
      }
      if (o.kind !== "cancelled") {
        if (o.kind === "invalid") {
          r.value = n("files.manualInvalid");
          return;
        }
        o.kind === "missing" ? t.controller.showToast(n("reader.fileNotFound", { path: i })) : o.kind === "directory" ? t.controller.showToast(n("reader.directoryError", { path: i })) : o.kind === "unavailable" ? t.controller.showToast(n("reader.fileUnavailable", { path: i })) : o.kind === "error" && t.controller.showToast(n("reader.readError", { message: o.message }));
      }
    }
    return (i, o) => (C(), E("aside", Nb, [
      c("div", Db, [
        c("span", Fb, [
          oe(we, {
            name: "folder",
            size: 13
          }),
          c("span", null, h(y(n)("files.title")), 1)
        ]),
        c("label", Ub, [
          c("input", {
            type: "checkbox",
            checked: e.controller.onlyChangedFiles.value,
            onChange: o[0] || (o[0] = (u) => e.controller.setOnlyChangedFiles(u.target.checked))
          }, null, 40, Bb),
          c("span", null, h(e.controller.viewMode.value === "diff" ? y(n)("files.diffOnly") : y(n)("files.changedOnly")), 1)
        ])
      ]),
      c("div", Hb, [
        e.controller.manifestLoading.value ? (C(), E("div", zb, h(y(n)("app.loading")), 1)) : (C(), E(ee, { key: 1 }, [
          l.value ? (C(), E("div", Kb, h(l.value), 1)) : X("", !0),
          e.controller.currentManifest.value?.mayBeIncomplete && e.controller.viewMode.value !== "diff" ? (C(), E("div", qb, h(y(n)("files.manifestIncomplete")), 1)) : X("", !0),
          e.controller.fileTree.value.length > 0 ? (C(), E("div", Vb, [
            (C(!0), E(ee, null, Re(e.controller.fileTree.value, (u) => (C(), Bt(Ob, {
              key: u.path,
              node: u,
              depth: 0,
              "selected-path": e.controller.selectedFilePath.value,
              onSelect: o[1] || (o[1] = (d) => e.controller.selectFile(d))
            }, null, 8, ["node", "selected-path"]))), 128))
          ])) : (C(), E("div", Wb, h(e.controller.onlyChangedFiles.value ? y(n)("files.emptyFiltered") : y(n)("files.empty")), 1))
        ], 64))
      ]),
      c("form", {
        class: "ttpr-manual-form",
        onSubmit: Dt(a, ["prevent"])
      }, [
        c("div", jb, [
          kt(c("input", {
            "onUpdate:modelValue": o[2] || (o[2] = (u) => s.value = u),
            type: "text",
            class: "ttpr-input",
            placeholder: y(n)("files.manualPlaceholder"),
            autocomplete: "off",
            spellcheck: "false",
            onInput: o[3] || (o[3] = (u) => r.value = null)
          }, null, 40, Gb), [
            [$t, s.value]
          ]),
          c("button", Yb, h(y(n)("files.manualOpen")), 1)
        ]),
        r.value ? (C(), E("div", Qb, h(r.value), 1)) : X("", !0)
      ], 32)
    ]));
  }
}), Jb = { class: "ttpr-reader-shell" }, Zb = {
  key: 0,
  class: "ttpr-reader-toolbar"
}, ey = { class: "ttpr-reader-path-group" }, ty = ["title"], ny = {
  key: 0,
  class: "ttpr-dim ttpr-stats-pill"
}, sy = { class: "ttpr-reader-tools" }, ry = { class: "ttpr-chip-count" }, ly = {
  key: 1,
  class: "ttpr-large-notice"
}, ay = ["disabled"], iy = { class: "ttpr-reader-body-wrap" }, oy = {
  key: 0,
  class: "ttpr-empty-state"
}, cy = {
  key: 1,
  class: "ttpr-empty-state"
}, uy = {
  key: 2,
  class: "ttpr-empty-state"
}, dy = ["disabled"], fy = {
  key: 3,
  class: "ttpr-empty-state"
}, py = {
  key: 4,
  class: "ttpr-empty-state"
}, hy = {
  key: 5,
  class: "ttpr-empty-state"
}, my = {
  key: 6,
  class: "ttpr-empty-state ttpr-error-text"
}, gy = {
  key: 7,
  class: "ttpr-reading-column"
}, vy = {
  key: 0,
  class: "ttpr-frontmatter"
}, by = {
  key: 0,
  class: "ttpr-frontmatter-body"
}, yy = {
  key: 1,
  class: "ttpr-raw-doc"
}, wy = {
  key: 0,
  class: "ttpr-chunk-line-tag"
}, ky = { class: "ttpr-raw-pre" }, _y = ["innerHTML"], xy = ["disabled"], Sy = {
  key: 0,
  class: "ttpr-toc-pane"
}, Ty = { class: "ttpr-toc-header" }, Cy = ["aria-label"], Ey = { class: "ttpr-toc-list" }, Iy = ["title", "onClick"], gc = 3, Ay = 3, Ua = 420, vc = 1060, My = /* @__PURE__ */ ut({
  __name: "MarkdownReader",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ te(null), r = /* @__PURE__ */ te(null), l = /* @__PURE__ */ te(gc), a = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te(!1), u = /* @__PURE__ */ te(!1), d = /* @__PURE__ */ te(!1), p = /* @__PURE__ */ te(
      typeof window < "u" ? window.innerWidth <= vc : !1
    );
    let f = null, x = null, b = null, m = null, S = 0, k = !1;
    const _ = de(() => t.controller.activeFile.value), g = de(() => _.value.document ?? null), T = de(() => t.controller.viewMode.value === "raw"), A = de(() => t.settings.state.markdownRenderer === "legacy"), w = de(() => g.value ? T.value ? g.value.rawChunks ?? g.value.chunks : g.value.chunks : []), I = de(() => w.value.length), R = de(() => {
      const O = Math.min(l.value, w.value.length);
      return w.value.slice(0, O);
    }), D = de(() => Math.max(0, I.value - R.value.length)), V = de(
      () => _.value.status === "ready" && !!g.value?.isMarkdown && !T.value && !A.value && (g.value?.toc.length ?? 0) > 0
    ), H = de(
      () => p.value ? d.value : t.controller.showToc.value
    ), ie = de(() => (t.settings.state.markdownRenderer, T.value || !g.value ? [] : R.value.map((O) => ({
      index: O.index,
      startLine: O.startLine,
      endLine: O.endLine,
      html: t.controller.renderChunkHtml(O.index)
    })))), re = de(() => {
      const O = g.value?.totalBytes ?? g.value?.totalChars ?? 0;
      return Math.max(1, Math.round(O / 1024));
    });
    function ge() {
      const O = window.innerWidth <= vc;
      O !== p.value && (p.value = O, O || (d.value = !1));
    }
    function ne() {
      p.value ? d.value = !d.value : t.controller.toggleToc();
    }
    function K() {
      b !== null && (cancelAnimationFrame(b), b = null), o.value = !1;
    }
    function ye() {
      m !== null && (cancelAnimationFrame(m), m = null);
    }
    function pe() {
      i.value = !1, x !== null && (clearTimeout(x), x = null);
    }
    function $e() {
      S += 1, K(), ye(), pe(), a.value = !1, d.value = !1, l.value = gc, s.value && (s.value.scrollTop = 0);
    }
    Jt(
      () => `${t.controller.selectedVersionId.value ?? ""}::${_.value.path}::${_.value.file?.sha256 ?? ""}::${t.controller.viewMode.value}`,
      () => {
        $e();
      }
    );
    function nt() {
      const O = s.value, F = r.value;
      if (!O || !F) return !1;
      const z = O.getBoundingClientRect(), Y = F.getBoundingClientRect();
      return z.height <= 0 && z.width <= 0 ? !1 : Y.top <= z.bottom + Ua && Y.bottom >= z.top - Ua;
    }
    function ve() {
      if (k || D.value <= 0 || o.value) return;
      ye();
      const O = S;
      Hs(() => {
        k || O !== S || D.value <= 0 || o.value || (m = requestAnimationFrame(() => {
          m = null, !(k || O !== S || D.value <= 0 || o.value) && nt() && ue();
        }));
      });
    }
    function ue() {
      D.value <= 0 || (l.value = Math.min(I.value, l.value + Ay), ve());
    }
    function he(O, F) {
      K(), ye();
      const z = Math.min(I.value, O + 1);
      if (l.value >= z) {
        F?.();
        return;
      }
      if (z - l.value <= 6) {
        l.value = z, Hs(() => F?.());
        return;
      }
      const W = S;
      o.value = !0;
      const q = () => {
        if (k || W !== S) {
          b = null, o.value = !1;
          return;
        }
        l.value = Math.min(z, l.value + 4), l.value < z ? b = requestAnimationFrame(q) : (b = null, o.value = !1, Hs(() => {
          !k && W === S && F?.();
        }));
      };
      b = requestAnimationFrame(q);
    }
    function Ke() {
      I.value <= 0 || he(I.value - 1);
    }
    function ze() {
      s.value && (typeof s.value.scrollTo == "function" ? s.value.scrollTo({ top: 0, behavior: "smooth" }) : s.value.scrollTop = 0);
    }
    function Qe() {
      I.value <= 0 || he(I.value - 1, () => {
        s.value && (typeof s.value.scrollTo == "function" ? s.value.scrollTo({ top: s.value.scrollHeight, behavior: "smooth" }) : s.value.scrollTop = s.value.scrollHeight);
      });
    }
    function lt(O) {
      try {
        return decodeURIComponent(O);
      } catch {
        return O;
      }
    }
    function pt(O) {
      return O.toLowerCase().replace(/[`*_~[\]()<>!]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
    }
    function Me(O) {
      const F = g.value?.toc;
      if (!F || F.length === 0) return;
      const z = O.replace(/^#/, "");
      if (!z) return;
      const Y = lt(z), W = /* @__PURE__ */ new Set([
        z.toLowerCase(),
        Y.toLowerCase(),
        pt(z),
        pt(Y)
      ]);
      return F.find((q) => {
        const J = q.id.toLowerCase(), Z = J.startsWith("ttpr-h-") ? J.slice(7) : J, ae = q.text.toLowerCase(), be = pt(q.text);
        return W.has(J) || W.has(Z) || W.has(ae) || W.has(be);
      });
    }
    function Vt(O) {
      p.value && (d.value = !1), he(O.chunkIndex, () => {
        const F = s.value;
        if (!F) return;
        const z = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(O.id) : O.id, Y = F.querySelector(`[data-ttpr-heading-id="${z}"]`) ?? F.querySelector(`#${z}`);
        Y && Y.scrollIntoView?.({ behavior: "smooth", block: "start" });
      });
    }
    async function M() {
      const O = g.value?.rawText ?? _.value.file?.text;
      if (O === void 0) return;
      let F = !1;
      try {
        navigator.clipboard?.writeText && (await navigator.clipboard.writeText(O), F = !0);
      } catch {
        F = !1;
      }
      if (!F) {
        const z = document.createElement("textarea");
        z.value = O, z.style.position = "fixed", z.style.opacity = "0", document.body.appendChild(z);
        try {
          z.select(), F = !!(typeof document.execCommand == "function" && document.execCommand("copy"));
        } catch {
          F = !1;
        } finally {
          z.remove();
        }
      }
      F ? (i.value = !0, x !== null && clearTimeout(x), x = setTimeout(() => {
        i.value = !1, x = null;
      }, 1600)) : (pe(), t.controller.showToast(n("reader.copyFailed")));
    }
    async function $() {
      if (!u.value) {
        u.value = !0;
        try {
          const O = await t.controller.loadParentVersion();
          O.kind === "found" ? await t.controller.compareWithParent() : O.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : O.kind === "unavailable" && t.controller.showToast(n("versions.parentUnavailable"));
        } finally {
          u.value = !1;
        }
      }
    }
    async function L(O) {
      const z = O.target?.closest("a");
      if (!z) return;
      const Y = z.getAttribute("data-ttpr-href");
      if (Y) {
        O.preventDefault();
        const q = z.getAttribute("data-ttpr-fragment") ?? void 0, J = await t.controller.navigateInternalLink(Y, q);
        if (J.kind === "opened") {
          const Z = J.fragment ?? q;
          if (Z && (await Hs(), _.value.path === J.path && _.value.status === "ready" && !A.value)) {
            const ae = Me(Z);
            ae && Vt(ae);
          }
          return;
        }
        if (J.kind === "cancelled") return;
        J.kind === "missing" ? t.controller.showToast(n("reader.linkNotFound", { path: Y })) : J.kind === "directory" ? t.controller.showToast(n("reader.directoryError", { path: Y })) : J.kind === "unavailable" ? t.controller.showToast(n("reader.linkUnconfirmed", { path: Y })) : J.kind === "invalid" ? t.controller.showToast(n("reader.externalLinkBlocked", { href: Y })) : J.kind === "error" && t.controller.showToast(n("reader.readError", { message: J.message }));
        return;
      }
      const W = z.getAttribute("href") ?? "";
      if (W.startsWith("#") && W.length > 1) {
        O.preventDefault();
        const q = W.slice(1);
        if (!A.value) {
          const ae = Me(q);
          ae && Vt(ae);
          return;
        }
        const J = lt(q), Z = s.value;
        if (Z) {
          const ae = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(J) : J, be = Z.querySelector(`#${ae}`);
          if (be) {
            be.scrollIntoView?.({ behavior: "smooth", block: "start" });
            return;
          }
        }
        t.controller.showToast(n("reader.legacyTocUnavailable"));
      }
    }
    function U() {
      f?.disconnect(), f = null, !(typeof IntersectionObserver > "u" || !s.value || !r.value) && (f = new IntersectionObserver(
        (O) => {
          O.some((F) => F.isIntersecting) && ue();
        },
        {
          root: s.value,
          rootMargin: `${Ua}px 0px`
        }
      ), f.observe(r.value));
    }
    return Jt(
      [s, r, () => D.value > 0],
      () => {
        Hs(() => U());
      },
      { flush: "post" }
    ), el(() => {
      typeof window < "u" && (ge(), window.addEventListener("resize", ge)), U();
    }), ia(() => {
      k = !0, typeof window < "u" && window.removeEventListener("resize", ge), f?.disconnect(), f = null, K(), ye(), pe();
    }), (O, F) => (C(), E("section", Jb, [
      _.value.path ? (C(), E("div", Zb, [
        c("div", ey, [
          c("span", {
            class: "ttpr-mono ttpr-reader-path",
            title: _.value.path
          }, h(_.value.path), 9, ty),
          g.value ? (C(), E("span", ny, h(y(n)("reader.linesStats", { lines: g.value.totalLines, chars: g.value.totalChars })), 1)) : X("", !0)
        ]),
        c("div", sy, [
          g.value?.isLarge ? (C(), E("button", {
            key: 0,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: ze
          }, [
            oe(we, {
              name: "arrow-up",
              size: 12
            }),
            c("span", null, h(y(n)("reader.jumpTop")), 1)
          ])) : X("", !0),
          g.value?.isLarge ? (C(), E("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn is-accent",
            onClick: Qe
          }, [
            oe(we, {
              name: "arrow-down",
              size: 12
            }),
            c("span", null, h(y(n)("reader.jumpBottom")), 1)
          ])) : X("", !0),
          V.value ? (C(), E("button", {
            key: 2,
            type: "button",
            class: me(["ttpr-chip-btn ttpr-toc-toggle-btn", { "is-active": H.value }]),
            onClick: ne
          }, [
            oe(we, {
              name: "toc",
              size: 12
            }),
            c("span", null, h(y(n)("reader.toc")), 1),
            c("span", ry, h(g.value.toc.length), 1)
          ], 2)) : X("", !0),
          _.value.status === "ready" ? (C(), E("button", {
            key: 3,
            type: "button",
            class: "ttpr-chip-btn ttpr-copy-btn",
            onClick: M
          }, [
            oe(we, {
              name: i.value ? "check" : "copy",
              size: 12
            }, null, 8, ["name"]),
            c("span", null, h(i.value ? y(n)("reader.copied") : y(n)("reader.copy")), 1)
          ])) : X("", !0)
        ])
      ])) : X("", !0),
      _.value.status === "ready" && g.value?.isLarge ? (C(), E("div", ly, [
        c("span", null, h(y(n)("reader.largeFileNotice", { lines: g.value.totalLines, kb: re.value })) + " · " + h(y(n)("reader.chunkProgress", {
          loaded: R.value.length,
          total: I.value,
          lines: g.value.totalLines
        })), 1),
        D.value > 0 ? (C(), E("button", {
          key: 0,
          type: "button",
          class: "ttpr-chip-btn",
          disabled: o.value,
          onClick: Ke
        }, h(y(n)("reader.loadAllChunks")), 9, ay)) : X("", !0)
      ])) : X("", !0),
      c("div", iy, [
        c("div", {
          ref_key: "scrollEl",
          ref: s,
          class: "ttpr-reader-scroll"
        }, [
          _.value.status === "idle" ? (C(), E("div", oy, [
            oe(we, {
              name: "file-text",
              size: 26,
              class: "ttpr-empty-icon"
            }),
            c("span", null, h(y(n)("reader.selectFile")), 1)
          ])) : _.value.status === "loading" ? (C(), E("div", cy, h(y(n)("app.loading")), 1)) : _.value.status === "deleted" ? (C(), E("div", uy, [
            c("p", null, h(y(n)("reader.fileDeletedInVersion", { path: _.value.path })), 1),
            e.controller.selectedParentVersion.value ? (C(), E("button", {
              key: 0,
              type: "button",
              class: "ttpr-btn",
              onClick: F[0] || (F[0] = (z) => e.controller.compareWithParent())
            }, h(y(n)("versions.compareParent")), 1)) : e.controller.parentResolution?.value.kind === "not_loaded" ? (C(), E("button", {
              key: 1,
              type: "button",
              class: "ttpr-btn",
              disabled: u.value,
              onClick: $
            }, h(u.value ? y(n)("versions.loadingEarlier") : y(n)("versions.loadParent")), 9, dy)) : X("", !0)
          ])) : _.value.status === "missing" ? (C(), E("div", fy, h(y(n)("reader.fileNotFound", { path: _.value.path })), 1)) : _.value.status === "unavailable" ? (C(), E("div", py, h(y(n)("reader.fileUnavailable", { path: _.value.path })), 1)) : _.value.status === "directory" ? (C(), E("div", hy, h(y(n)("reader.directoryError", { path: _.value.path })), 1)) : _.value.status === "error" ? (C(), E("div", my, h(y(n)("reader.readError", { message: _.value.errorMessage ?? "" })), 1)) : _.value.status === "ready" && g.value ? (C(), E("div", gy, [
            g.value.frontmatter && !T.value ? (C(), E("div", vy, [
              c("button", {
                type: "button",
                class: "ttpr-frontmatter-toggle",
                onClick: F[1] || (F[1] = (z) => a.value = !a.value)
              }, [
                oe(we, {
                  name: a.value ? "chevron-down" : "chevron-right",
                  size: 13
                }, null, 8, ["name"]),
                c("span", null, h(y(n)("reader.frontmatter")), 1)
              ]),
              a.value ? (C(), E("pre", by, h(g.value.frontmatter), 1)) : X("", !0)
            ])) : X("", !0),
            T.value ? (C(), E("div", yy, [
              (C(!0), E(ee, null, Re(R.value, (z) => (C(), E("div", {
                key: `raw-${z.index}`,
                class: "ttpr-chunk-block ttpr-raw-chunk"
              }, [
                I.value > 1 ? (C(), E("div", wy, " L" + h(z.startLine) + "–" + h(z.endLine), 1)) : X("", !0),
                c("pre", ky, h(z.text), 1)
              ]))), 128))
            ])) : (C(), E("article", {
              key: 2,
              class: "ttpr-markdown-body",
              onClick: L
            }, [
              (C(!0), E(ee, null, Re(ie.value, (z) => (C(), E("section", {
                key: `md-${z.index}`,
                class: "ttpr-chunk-block",
                innerHTML: z.html
              }, null, 8, _y))), 128))
            ])),
            D.value > 0 ? (C(), E("div", {
              key: 3,
              ref_key: "sentinelEl",
              ref: r,
              class: "ttpr-chunk-footer"
            }, [
              c("button", {
                type: "button",
                class: "ttpr-btn",
                onClick: ue
              }, h(y(n)("reader.loadMoreChunks", { n: D.value })), 1),
              c("button", {
                type: "button",
                class: "ttpr-btn ttpr-btn-ghost",
                disabled: o.value,
                onClick: Ke
              }, h(y(n)("reader.loadAllChunks")), 9, xy)
            ], 512)) : X("", !0)
          ])) : X("", !0)
        ], 512),
        V.value && H.value ? (C(), E("aside", Sy, [
          c("div", Ty, [
            c("span", null, h(y(n)("reader.toc")), 1),
            p.value ? (C(), E("button", {
              key: 0,
              type: "button",
              class: "ttpr-ghost-icon-btn ttpr-toc-close-btn",
              "aria-label": y(n)("app.close"),
              onClick: F[2] || (F[2] = (z) => d.value = !1)
            }, [
              oe(we, {
                name: "close",
                size: 13
              })
            ], 8, Cy)) : X("", !0)
          ]),
          c("nav", Ey, [
            (C(!0), E(ee, null, Re(g.value.toc, (z) => (C(), E("button", {
              key: z.id,
              type: "button",
              class: me(["ttpr-toc-item", `is-level-${z.level}`]),
              title: z.text,
              onClick: (Y) => Vt(z)
            }, h(z.text), 11, Iy))), 128))
          ])
        ])) : X("", !0)
      ])
    ]));
  }
}), Ry = { class: "ttpr-recall-hit-head" }, $y = { class: "ttpr-recall-hit-loc" }, Ly = { class: "ttpr-pill ttpr-mono ttpr-recall-hit-line" }, Py = { class: "ttpr-pill ttpr-mono ttpr-recall-hit-ord" }, Oy = ["aria-expanded"], Ny = {
  key: 0,
  class: "ttpr-recall-score-rows"
}, Dy = { class: "ttpr-recall-score-q ttpr-mono" }, Fy = {
  key: 0,
  class: "ttpr-recall-score-pill is-vec ttpr-mono"
}, Uy = {
  key: 1,
  class: "ttpr-recall-score-pill is-bm25 ttpr-mono"
}, By = { class: "ttpr-recall-score-pill is-rrf ttpr-mono" }, Hy = {
  key: 2,
  class: "ttpr-recall-score-pill is-rerank ttpr-mono"
}, zy = {
  key: 3,
  class: "ttpr-recall-score-pill is-fallback"
}, Ky = {
  key: 2,
  class: "ttpr-recall-hit-body"
}, qy = {
  key: 0,
  class: "ttpr-recall-hit-ctx"
}, Vy = { class: "ttpr-recall-hit-ctx-label" }, Wy = { class: "ttpr-recall-hit-text" }, jy = {
  key: 1,
  class: "ttpr-recall-hit-ctx"
}, Gy = { class: "ttpr-recall-hit-ctx-label" }, ef = /* @__PURE__ */ ut({
  __name: "RecallHitCard",
  props: {
    hit: {},
    defaultExpanded: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ te(t.defaultExpanded);
    function r() {
      s.value = !s.value;
    }
    function l(a, i = 3) {
      return Number.isFinite(a) ? a.toFixed(i) : "—";
    }
    return (a, i) => (C(), E("article", {
      class: me(["ttpr-recall-hit", { "is-expanded": s.value }])
    }, [
      c("div", Ry, [
        c("div", $y, [
          c("span", Ly, "L" + h(e.hit.lineNo), 1),
          c("span", Py, "#" + h(e.hit.ordinal), 1),
          (C(!0), E(ee, null, Re(e.hit.matchedQueries, (o) => (C(), E("span", {
            key: o,
            class: "ttpr-pill ttpr-pill-accent ttpr-mono ttpr-recall-q-tag"
          }, " Q" + h(o + 1), 1))), 128))
        ]),
        c("button", {
          type: "button",
          class: "ttpr-chip-btn ttpr-recall-hit-toggle",
          "aria-expanded": s.value,
          onClick: r
        }, [
          oe(we, {
            name: s.value ? "chevron-down" : "chevron-right",
            size: 12
          }, null, 8, ["name"]),
          c("span", null, h(s.value ? y(n)("recall.hitCollapse") : y(n)("recall.hitExpand")), 1)
        ], 8, Oy)
      ]),
      e.hit.scores.length > 0 ? (C(), E("div", Ny, [
        (C(!0), E(ee, null, Re(e.hit.scores, (o, u) => (C(), E("div", {
          key: `${o.queryIndex}-${u}`,
          class: "ttpr-recall-score-row"
        }, [
          c("span", Dy, "Q" + h(o.queryIndex + 1), 1),
          o.cosine !== void 0 ? (C(), E("span", Fy, [
            Hn(" vec " + h(l(o.cosine, 3)), 1),
            o.vectorRank !== void 0 ? (C(), E(ee, { key: 0 }, [
              Hn(" (#" + h(o.vectorRank) + ")", 1)
            ], 64)) : X("", !0)
          ])) : X("", !0),
          o.bm25 !== void 0 ? (C(), E("span", Uy, [
            Hn(" bm25 " + h(l(o.bm25, 2)), 1),
            o.bm25Rank !== void 0 ? (C(), E(ee, { key: 0 }, [
              Hn(" (#" + h(o.bm25Rank) + ")", 1)
            ], 64)) : X("", !0)
          ])) : X("", !0),
          c("span", By, " rrf " + h(l(o.rrf, 4)), 1),
          o.rerank !== void 0 ? (C(), E("span", Hy, " rerank " + h(l(o.rerank, 3)), 1)) : X("", !0),
          o.rerankFallback ? (C(), E("span", zy, h(y(n)("recall.hitFallback")), 1)) : X("", !0)
        ]))), 128))
      ])) : X("", !0),
      s.value ? X("", !0) : (C(), E("button", {
        key: 1,
        type: "button",
        class: "ttpr-recall-hit-collapsed-hint",
        onClick: r
      }, h(y(n)("recall.hitHiddenHint")), 1)),
      s.value ? (C(), E("div", Ky, [
        e.hit.contextBefore.length > 0 ? (C(), E("div", qy, [
          c("div", Vy, h(y(n)("recall.hitContextBefore")), 1),
          (C(!0), E(ee, null, Re(e.hit.contextBefore, (o, u) => (C(), E("p", {
            key: `b-${u}`,
            class: "ttpr-recall-hit-ctx-line"
          }, h(o), 1))), 128))
        ])) : X("", !0),
        c("p", Wy, h(e.hit.text), 1),
        e.hit.contextAfter.length > 0 ? (C(), E("div", jy, [
          c("div", Gy, h(y(n)("recall.hitContextAfter")), 1),
          (C(!0), E(ee, null, Re(e.hit.contextAfter, (o, u) => (C(), E("p", {
            key: `a-${u}`,
            class: "ttpr-recall-hit-ctx-line"
          }, h(o), 1))), 128))
        ])) : X("", !0)
      ])) : X("", !0)
    ], 2));
  }
}), Yy = { class: "ttpr-recall-sandbox-scroll" }, Qy = { class: "ttpr-recall-sandbox-inner" }, Xy = { class: "ttpr-recall-card" }, Jy = { class: "ttpr-recall-card-head" }, Zy = { class: "ttpr-recall-card-title-wrap" }, ew = { class: "ttpr-recall-card-title" }, tw = { class: "ttpr-pill ttpr-mono" }, nw = { class: "ttpr-recall-card-desc" }, sw = { class: "ttpr-recall-field" }, rw = { class: "ttpr-recall-field-label" }, lw = ["placeholder", "onKeydown"], aw = { class: "ttpr-recall-num-grid ttpr-recall-sandbox-overrides" }, iw = { class: "ttpr-recall-field" }, ow = { class: "ttpr-recall-field-label" }, cw = { class: "ttpr-recall-field" }, uw = { class: "ttpr-recall-field-label" }, dw = { class: "ttpr-recall-field" }, fw = { class: "ttpr-recall-field-label" }, pw = { class: "ttpr-recall-field" }, hw = { class: "ttpr-recall-field-label" }, mw = ["placeholder"], gw = { class: "ttpr-recall-field is-span2" }, vw = { class: "ttpr-recall-field-label" }, bw = ["placeholder"], yw = { class: "ttpr-recall-check" }, ww = {
  key: 0,
  class: "ttpr-error-text",
  role: "alert"
}, kw = { class: "ttpr-recall-card-actions" }, _w = ["disabled"], xw = {
  key: 0,
  class: "ttpr-recall-card ttpr-recall-error-card",
  role: "alert"
}, Sw = { class: "ttpr-recall-card" }, Tw = { class: "ttpr-recall-block-title-row" }, Cw = { class: "ttpr-recall-block-title" }, Ew = { class: "ttpr-recall-cache-stat ttpr-mono" }, Iw = {
  class: "ttpr-recall-timing-bar",
  "aria-hidden": "true"
}, Aw = { class: "ttpr-recall-timing-legend ttpr-mono" }, Mw = { class: "ttpr-recall-timing-item is-total" }, Rw = {
  key: 0,
  class: "ttpr-recall-reason-list"
}, $w = { class: "ttpr-recall-card" }, Lw = { class: "ttpr-recall-block-title" }, Pw = {
  key: 0,
  class: "ttpr-recall-empty-inline"
}, Ow = {
  key: 1,
  class: "ttpr-recall-hit-list"
}, Nw = { class: "ttpr-recall-card" }, Dw = { class: "ttpr-recall-block-title-row" }, Fw = { class: "ttpr-recall-block-title" }, Uw = ["disabled"], Bw = { class: "ttpr-recall-preview-pre ttpr-mono" }, Hw = /* @__PURE__ */ ut({
  __name: "RecallSandbox",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ te(""), r = /* @__PURE__ */ te(t.recallUi.settings.pull.topK), l = /* @__PURE__ */ te(t.recallUi.settings.pull.excludeRecentLines), a = /* @__PURE__ */ te(t.recallUi.settings.pull.contextLines), i = /* @__PURE__ */ te(""), o = /* @__PURE__ */ te(t.recallUi.settings.rerank.enabled), u = /* @__PURE__ */ te(
      t.recallUi.settings.rerank.threshold === null ? "" : String(t.recallUi.settings.rerank.threshold)
    ), d = /* @__PURE__ */ te(null), p = /* @__PURE__ */ te(!1), f = de(
      () => s.value.split(/\r?\n/).map((_) => _.trim()).filter((_) => _.length > 0).slice(0, 6)
    ), x = de(() => t.recallUi.sandboxResult.value), b = de(() => {
      const _ = x.value?.trace.timings;
      if (!_) return [];
      const g = _.readMs + _.embeddingMs + _.bm25Ms + _.rerankMs, T = Math.max(1, g, _.totalMs);
      return [
        { key: "read", label: n("recall.timingRead"), ms: _.readMs, pct: _.readMs / T * 100 },
        {
          key: "embedding",
          label: n("recall.timingEmbedding"),
          ms: _.embeddingMs,
          pct: _.embeddingMs / T * 100
        },
        { key: "bm25", label: n("recall.timingBm25"), ms: _.bm25Ms, pct: _.bm25Ms / T * 100 },
        {
          key: "rerank",
          label: n("recall.timingRerank"),
          ms: _.rerankMs,
          pct: _.rerankMs / T * 100
        }
      ];
    });
    function m(_) {
      if (_ == null) return null;
      const g = String(_).trim();
      if (!g) return null;
      const T = Number(g);
      return Number.isFinite(T) ? T : null;
    }
    async function S() {
      if (t.recallUi.sandboxRunning.value) return;
      const _ = f.value;
      if (_.length === 0) {
        d.value = n("recall.sandboxEmptyQuery");
        return;
      }
      d.value = null, p.value = !1;
      const g = Number.isFinite(r.value) ? Math.max(1, Math.min(20, Math.floor(r.value))) : 5, T = Number.isFinite(l.value) ? Math.max(0, Math.floor(l.value)) : 0, A = Number.isFinite(a.value) ? Math.max(0, Math.min(3, Math.floor(a.value))) : 0, w = i.value.trim();
      await t.recallUi.runSandboxSearch({
        queries: _,
        topK: g,
        excludeRecentLines: T,
        contextLines: A,
        rerankEnabled: o.value,
        rerankThreshold: m(u.value),
        ...w ? { filePath: w } : {}
      });
    }
    async function k() {
      const _ = x.value?.renderedText;
      if (_)
        try {
          await navigator.clipboard.writeText(_), p.value = !0, setTimeout(() => {
            p.value = !1;
          }, 1800);
        } catch {
          p.value = !1;
        }
    }
    return (_, g) => (C(), E("div", Yy, [
      c("div", Qy, [
        c("section", Xy, [
          c("div", Jy, [
            c("div", Zy, [
              oe(we, {
                name: "search",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", ew, h(y(n)("recall.sandboxTitle")), 1)
            ]),
            c("span", tw, h(y(n)("recall.sandboxQueryCount", { n: f.value.length })), 1)
          ]),
          c("p", nw, h(y(n)("recall.sandboxDesc")), 1),
          c("label", sw, [
            c("span", rw, h(y(n)("recall.sandboxQueriesLabel")), 1),
            kt(c("textarea", {
              "onUpdate:modelValue": g[0] || (g[0] = (T) => s.value = T),
              rows: "4",
              class: "ttpr-input ttpr-recall-textarea",
              placeholder: y(n)("recall.sandboxQueriesPlaceholder"),
              onKeydown: Dn(Dt(S, ["ctrl", "prevent"]), ["enter"])
            }, null, 40, lw), [
              [$t, s.value]
            ])
          ]),
          c("div", aw, [
            c("label", iw, [
              c("span", ow, h(y(n)("recall.sandboxTopK")), 1),
              kt(c("input", {
                "onUpdate:modelValue": g[1] || (g[1] = (T) => r.value = T),
                type: "number",
                min: "1",
                max: "20",
                class: "ttpr-input ttpr-mono ttpr-sandbox-topk"
              }, null, 512), [
                [
                  $t,
                  r.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", cw, [
              c("span", uw, h(y(n)("recall.sandboxExcludeRecent")), 1),
              kt(c("input", {
                "onUpdate:modelValue": g[2] || (g[2] = (T) => l.value = T),
                type: "number",
                min: "0",
                max: "500",
                class: "ttpr-input ttpr-mono ttpr-sandbox-exclude"
              }, null, 512), [
                [
                  $t,
                  l.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", dw, [
              c("span", fw, h(y(n)("recall.sandboxContextLines")), 1),
              kt(c("input", {
                "onUpdate:modelValue": g[3] || (g[3] = (T) => a.value = T),
                type: "number",
                min: "0",
                max: "3",
                class: "ttpr-input ttpr-mono ttpr-sandbox-context"
              }, null, 512), [
                [
                  $t,
                  a.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", pw, [
              c("span", hw, h(y(n)("recall.sandboxRerankThreshold")), 1),
              kt(c("input", {
                "onUpdate:modelValue": g[4] || (g[4] = (T) => u.value = T),
                type: "number",
                step: "0.05",
                min: "0",
                max: "1",
                class: "ttpr-input ttpr-mono ttpr-sandbox-threshold",
                placeholder: y(n)("recall.thresholdPlaceholder")
              }, null, 8, mw), [
                [$t, u.value]
              ])
            ]),
            c("label", gw, [
              c("span", vw, h(y(n)("recall.sandboxFilePath")), 1),
              kt(c("input", {
                "onUpdate:modelValue": g[5] || (g[5] = (T) => i.value = T),
                type: "text",
                class: "ttpr-input ttpr-mono",
                placeholder: y(n)("recall.sandboxFilePathPlaceholder"),
                autocomplete: "off",
                spellcheck: "false"
              }, null, 8, bw), [
                [$t, i.value]
              ])
            ])
          ]),
          c("label", yw, [
            kt(c("input", {
              "onUpdate:modelValue": g[6] || (g[6] = (T) => o.value = T),
              type: "checkbox",
              class: "ttpr-sandbox-rerank-toggle"
            }, null, 512), [
              [Yh, o.value]
            ]),
            c("span", null, h(y(n)("recall.sandboxRerankToggle")), 1)
          ]),
          d.value ? (C(), E("div", ww, h(d.value), 1)) : X("", !0),
          c("div", kw, [
            c("button", {
              type: "button",
              class: "ttpr-btn ttpr-recall-btn-primary ttpr-sandbox-run-btn",
              disabled: e.recallUi.sandboxRunning.value,
              onClick: S
            }, [
              oe(we, {
                name: "play",
                size: 12
              }),
              c("span", null, h(e.recallUi.sandboxRunning.value ? y(n)("recall.sandboxRunning") : y(n)("recall.sandboxRun")), 1)
            ], 8, _w),
            e.recallUi.sandboxRunning.value ? (C(), E("button", {
              key: 0,
              type: "button",
              class: "ttpr-btn ttpr-recall-btn-warn ttpr-sandbox-cancel-btn",
              onClick: g[7] || (g[7] = (T) => e.recallUi.cancelSandboxSearch())
            }, [
              oe(we, {
                name: "stop",
                size: 12
              }),
              c("span", null, h(y(n)("recall.sandboxCancel")), 1)
            ])) : X("", !0)
          ])
        ]),
        e.recallUi.sandboxError.value ? (C(), E("div", xw, [
          oe(we, {
            name: "alert",
            size: 15
          }),
          c("span", null, h(e.recallUi.sandboxError.value), 1)
        ])) : X("", !0),
        x.value ? (C(), E(ee, { key: 1 }, [
          c("section", Sw, [
            c("div", Tw, [
              c("span", Cw, h(y(n)("recall.traceTimings")), 1),
              c("span", Ew, h(y(n)("recall.traceCacheStats", {
                hits: x.value.trace.cacheHits,
                embedded: x.value.trace.embeddedCount
              })), 1)
            ]),
            c("div", Iw, [
              (C(!0), E(ee, null, Re(b.value, (T) => (C(), E("div", {
                key: T.key,
                class: me(["ttpr-recall-timing-seg", `is-${T.key}`]),
                style: _t({ width: `${T.pct}%` })
              }, null, 6))), 128))
            ]),
            c("div", Aw, [
              (C(!0), E(ee, null, Re(b.value, (T) => (C(), E("span", {
                key: T.key,
                class: "ttpr-recall-timing-item"
              }, [
                c("span", {
                  class: me(["ttpr-recall-timing-dot", `is-${T.key}`])
                }, null, 2),
                c("span", null, h(T.label) + " " + h(Math.round(T.ms)) + "ms", 1)
              ]))), 128)),
              c("span", Mw, h(y(n)("recall.timingTotal")) + " " + h(Math.round(x.value.trace.timings.totalMs)) + "ms ", 1)
            ]),
            x.value.reasons.length > 0 ? (C(), E("ul", Rw, [
              (C(!0), E(ee, null, Re(x.value.reasons, (T, A) => (C(), E("li", {
                key: A,
                class: "ttpr-recall-reason-item"
              }, [
                oe(we, {
                  name: "alert",
                  size: 13
                }),
                c("span", null, h(T), 1)
              ]))), 128))
            ])) : X("", !0)
          ]),
          c("section", $w, [
            c("div", Lw, h(y(n)("recall.traceHits", { n: x.value.hits.length })), 1),
            x.value.hits.length === 0 ? (C(), E("div", Pw, h(y(n)("recall.sandboxNoHits")), 1)) : (C(), E("div", Ow, [
              (C(!0), E(ee, null, Re(x.value.hits, (T) => (C(), Bt(ef, {
                key: `${T.lineNo}-${T.ordinal}`,
                hit: T
              }, null, 8, ["hit"]))), 128))
            ]))
          ]),
          c("section", Nw, [
            c("div", Dw, [
              c("span", Fw, h(y(n)("recall.sandboxRenderedTitle")), 1),
              c("button", {
                type: "button",
                class: "ttpr-chip-btn",
                disabled: !x.value.renderedText,
                onClick: k
              }, [
                oe(we, {
                  name: p.value ? "check" : "copy",
                  size: 12
                }, null, 8, ["name"]),
                c("span", null, h(p.value ? y(n)("reader.copied") : y(n)("recall.sandboxCopyOutput")), 1)
              ], 8, Uw)
            ]),
            c("pre", Bw, h(x.value.renderedText), 1)
          ])
        ], 64)) : X("", !0)
      ])
    ]));
  }
}), zw = ["data-service"], Kw = { class: "ttpr-recall-card-head" }, qw = { class: "ttpr-recall-card-title-wrap" }, Vw = { class: "ttpr-recall-card-title" }, Ww = {
  key: 0,
  class: "ttpr-recall-check ttpr-recall-rerank-toggle"
}, jw = ["checked"], Gw = { class: "ttpr-recall-form-grid" }, Yw = { class: "ttpr-recall-field is-full" }, Qw = { class: "ttpr-recall-field-label" }, Xw = ["placeholder"], Jw = { class: "ttpr-recall-field-hint" }, Zw = { class: "ttpr-recall-field is-full" }, e1 = { class: "ttpr-recall-field-label" }, t1 = ["placeholder"], n1 = { class: "ttpr-recall-field" }, s1 = { class: "ttpr-recall-field-label" }, r1 = ["placeholder"], l1 = { class: "ttpr-recall-field-hint" }, a1 = { class: "ttpr-recall-field" }, i1 = { class: "ttpr-recall-field-label" }, o1 = { class: "ttpr-recall-field is-full" }, c1 = { class: "ttpr-recall-label-row" }, u1 = ["for"], d1 = ["id", "placeholder"], f1 = { class: "ttpr-recall-field-hint" }, p1 = { class: "ttpr-recall-field" }, h1 = { class: "ttpr-recall-field-label" }, m1 = ["placeholder"], g1 = { class: "ttpr-recall-field" }, v1 = { class: "ttpr-recall-field-label" }, b1 = ["value"], y1 = { class: "ttpr-recall-check" }, w1 = ["checked"], k1 = { class: "ttpr-recall-key-box" }, _1 = { class: "ttpr-recall-field-label" }, x1 = { class: "ttpr-recall-key-row" }, S1 = ["placeholder", "onKeydown"], T1 = ["disabled"], C1 = ["disabled"], E1 = { class: "ttpr-recall-card-actions" }, I1 = ["disabled"], A1 = { class: "ttpr-recall-test-head" }, M1 = {
  key: 0,
  class: "ttpr-mono"
}, R1 = {
  key: 1,
  class: "ttpr-mono"
}, $1 = {
  key: 0,
  class: "ttpr-recall-test-url ttpr-mono"
}, L1 = {
  key: 1,
  class: "ttpr-recall-test-err"
}, P1 = "Given a story scene or clue query, retrieve relevant past plot summaries, character relationships, and foreshadowing", bc = /* @__PURE__ */ ut({
  __name: "ModelConnectionForm",
  props: {
    service: {},
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = de(() => t.service === "embedding"), r = de(() => `ttpr-recall-query-instruction-${t.service}`), l = de(
      () => s.value ? t.recallUi.embeddingCredential.value : t.recallUi.rerankCredential.value
    ), a = de(
      () => s.value ? "https://dashscope.aliyuncs.com/compatible-mode/v1" : "https://api.siliconflow.cn/v1"
    ), i = de(
      () => s.value ? "qwen3.7-text-embedding-flash" : "BAAI/bge-reranker-v2-m3"
    ), o = /* @__PURE__ */ te(
      s.value ? t.recallUi.settings.embedding.endpoint : t.recallUi.settings.rerank.endpoint
    ), u = /* @__PURE__ */ te(
      s.value ? t.recallUi.settings.embedding.model : t.recallUi.settings.rerank.model
    ), d = /* @__PURE__ */ te(
      t.recallUi.settings.embedding.dimensions === null ? "" : String(t.recallUi.settings.embedding.dimensions)
    ), p = /* @__PURE__ */ te(t.recallUi.settings.embedding.batchSize), f = /* @__PURE__ */ te(
      t.recallUi.settings.embedding.queryInstruction ?? ""
    ), x = /* @__PURE__ */ te(
      t.recallUi.settings.rerank.threshold === null ? "" : String(t.recallUi.settings.rerank.threshold)
    ), b = /* @__PURE__ */ te(t.recallUi.settings.rerank.concurrency), m = /* @__PURE__ */ te(
      s.value ? t.recallUi.settings.embedding.useProxy : t.recallUi.settings.rerank.useProxy
    ), S = /* @__PURE__ */ te(t.recallUi.settings.rerank.enabled);
    Jt(
      () => t.recallUi.settings.embedding,
      (ve) => {
        s.value && (o.value = ve.endpoint, u.value = ve.model, d.value = ve.dimensions === null ? "" : String(ve.dimensions), p.value = ve.batchSize, m.value = ve.useProxy, f.value = ve.queryInstruction ?? "");
      },
      { deep: !0 }
    ), Jt(
      () => t.recallUi.settings.rerank,
      (ve) => {
        s.value || (o.value = ve.endpoint, u.value = ve.model, x.value = ve.threshold === null ? "" : String(ve.threshold), b.value = ve.concurrency, m.value = ve.useProxy, S.value = ve.enabled);
      },
      { deep: !0 }
    );
    const k = /* @__PURE__ */ te(null), _ = /* @__PURE__ */ te(!1), g = /* @__PURE__ */ te(!1), T = /* @__PURE__ */ te(null), A = /* @__PURE__ */ te(!1), w = /* @__PURE__ */ te(!1), I = /* @__PURE__ */ te(null), R = de(() => l.value.configured ? l.value.maskedPreview ? n("recall.apiKeyConfigured", { preview: l.value.maskedPreview }) : n("recall.apiKeyConfiguredNoPreview") : n("recall.apiKeyUnconfigured"));
    function D(ve) {
      if (ve == null) return null;
      const ue = String(ve).trim();
      if (!ue) return null;
      const he = Number(ue);
      return !Number.isFinite(he) || he <= 0 ? null : Math.floor(he);
    }
    function V(ve) {
      if (ve == null) return null;
      const ue = String(ve).trim();
      if (!ue) return null;
      const he = Number(ue);
      return Number.isFinite(he) ? he : null;
    }
    function H() {
      if (s.value) {
        const ve = D(d.value), ue = ve === null ? null : Math.min(65536, ve);
        d.value = ue === null ? "" : String(ue);
        const he = Number.isFinite(p.value) ? Math.max(1, Math.min(128, Math.floor(p.value))) : t.recallUi.settings.embedding.batchSize;
        p.value = he;
        const Ke = f.value.trim().slice(0, 500);
        f.value = Ke, t.recallUi.updateSettings({
          embedding: {
            ...t.recallUi.settings.embedding,
            endpoint: o.value.trim(),
            model: u.value.trim(),
            dimensions: ue,
            batchSize: he,
            useProxy: m.value,
            queryInstruction: Ke
          }
        });
      } else
        t.recallUi.updateSettings({
          rerank: {
            ...t.recallUi.settings.rerank,
            enabled: S.value,
            endpoint: o.value.trim(),
            model: u.value.trim(),
            threshold: V(x.value),
            concurrency: b.value === 3 ? 3 : 2,
            useProxy: m.value
          }
        });
    }
    function ie() {
      f.value = P1, H();
    }
    function re(ve) {
      S.value = ve.target.checked, H();
    }
    function ge(ve) {
      m.value = ve.target.checked, H();
    }
    function ne(ve) {
      const ue = Number(ve.target.value);
      b.value = ue === 3 ? 3 : 2, H();
    }
    function K() {
      _.value = !!k.value?.value.trim(), T.value = null;
    }
    async function ye() {
      const ve = k.value, ue = ve?.value.trim() ?? "";
      if (!(!ue || g.value)) {
        ve && (ve.value = ""), _.value = !1, g.value = !0, T.value = null, A.value = !1;
        try {
          await t.recallUi.saveCredential(t.service, ue), T.value = n("recall.apiKeySavedHint");
        } catch (he) {
          A.value = !0, T.value = he instanceof Error ? he.message : String(he);
        } finally {
          g.value = !1;
        }
      }
    }
    async function pe() {
      if (!g.value) {
        k.value && (k.value.value = ""), _.value = !1, g.value = !0, T.value = null, A.value = !1;
        try {
          await t.recallUi.clearCredential(t.service), T.value = n("recall.apiKeyClearedHint");
        } catch (ve) {
          A.value = !0, T.value = ve instanceof Error ? ve.message : String(ve);
        } finally {
          g.value = !1;
        }
      }
    }
    async function $e() {
      if (w.value) return;
      w.value = !0, I.value = null;
      const ve = Date.now(), ue = k.value?.value.trim() || void 0;
      try {
        const he = {
          endpoint: o.value.trim(),
          model: u.value.trim(),
          ...s.value ? { dimensions: D(d.value) } : {},
          useProxy: m.value,
          ...ue ? { ephemeralApiKey: ue } : {}
        };
        I.value = await t.recallUi.testModel(t.service, he);
      } catch (he) {
        I.value = {
          ok: !1,
          service: t.service,
          latencyMs: Math.max(0, Date.now() - ve),
          resolvedUrl: "",
          errorMessage: he instanceof Error ? he.message : String(he)
        };
      } finally {
        w.value = !1;
      }
    }
    function nt(ve) {
      return ve.map((ue) => Number.isFinite(ue) ? ue.toFixed(3) : "—").join(", ");
    }
    return (ve, ue) => (C(), E("section", {
      class: "ttpr-recall-card ttpr-recall-model-card",
      "data-service": e.service
    }, [
      c("div", Kw, [
        c("div", qw, [
          oe(we, {
            name: "plug",
            size: 15,
            class: "ttpr-recall-card-icon"
          }),
          c("h3", Vw, h(s.value ? y(n)("recall.embeddingTitle") : y(n)("recall.rerankTitle")), 1)
        ]),
        c("span", {
          class: me(["ttpr-pill ttpr-recall-cred-pill", l.value.configured ? "is-configured" : "is-unconfigured"])
        }, [
          oe(we, {
            name: "key",
            size: 11
          }),
          c("span", null, h(R.value), 1)
        ], 2)
      ]),
      s.value ? X("", !0) : (C(), E("label", Ww, [
        c("input", {
          type: "checkbox",
          checked: S.value,
          onChange: re
        }, null, 40, jw),
        c("span", null, h(y(n)("recall.rerankEnable")), 1)
      ])),
      c("div", Gw, [
        c("label", Yw, [
          c("span", Qw, h(y(n)("recall.endpointLabel")), 1),
          kt(c("input", {
            "onUpdate:modelValue": ue[0] || (ue[0] = (he) => o.value = he),
            type: "text",
            class: "ttpr-input ttpr-mono",
            placeholder: a.value,
            autocomplete: "off",
            spellcheck: "false",
            onChange: H
          }, null, 40, Xw), [
            [$t, o.value]
          ]),
          c("span", Jw, h(y(n)("recall.endpointHint")), 1)
        ]),
        c("label", Zw, [
          c("span", e1, h(y(n)("recall.modelLabel")), 1),
          kt(c("input", {
            "onUpdate:modelValue": ue[1] || (ue[1] = (he) => u.value = he),
            type: "text",
            class: "ttpr-input ttpr-mono",
            placeholder: i.value,
            autocomplete: "off",
            spellcheck: "false",
            onChange: H
          }, null, 40, t1), [
            [$t, u.value]
          ])
        ]),
        s.value ? (C(), E(ee, { key: 0 }, [
          c("label", n1, [
            c("span", s1, h(y(n)("recall.dimensionsLabel")), 1),
            kt(c("input", {
              "onUpdate:modelValue": ue[2] || (ue[2] = (he) => d.value = he),
              type: "number",
              min: "1",
              max: "65536",
              "data-embedding-field": "dimensions",
              class: "ttpr-input ttpr-mono",
              placeholder: y(n)("recall.dimensionsPlaceholder"),
              onChange: H
            }, null, 40, r1), [
              [$t, d.value]
            ]),
            c("span", l1, h(y(n)("recall.dimensionsHint")), 1)
          ]),
          c("label", a1, [
            c("span", i1, h(y(n)("recall.batchSizeLabel")), 1),
            kt(c("input", {
              "onUpdate:modelValue": ue[3] || (ue[3] = (he) => p.value = he),
              type: "number",
              min: "1",
              max: "128",
              "data-embedding-field": "batchSize",
              class: "ttpr-input ttpr-mono",
              onChange: H
            }, null, 544), [
              [
                $t,
                p.value,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          c("div", o1, [
            c("div", c1, [
              c("label", {
                for: r.value,
                class: "ttpr-recall-field-label"
              }, h(y(n)("recall.queryInstructionLabel")), 9, u1),
              c("button", {
                type: "button",
                class: "ttpr-chip-btn ttpr-recall-preset-btn",
                onClick: ie
              }, h(y(n)("recall.queryInstructionPresetBtn")), 1)
            ]),
            kt(c("textarea", {
              id: r.value,
              "onUpdate:modelValue": ue[4] || (ue[4] = (he) => f.value = he),
              rows: "2",
              maxlength: "500",
              "data-embedding-field": "queryInstruction",
              class: "ttpr-input ttpr-recall-instruction-textarea",
              placeholder: y(n)("recall.queryInstructionPlaceholder"),
              spellcheck: "false",
              onChange: H
            }, null, 40, d1), [
              [$t, f.value]
            ]),
            c("span", f1, h(y(n)("recall.queryInstructionHint")), 1)
          ])
        ], 64)) : (C(), E(ee, { key: 1 }, [
          c("label", p1, [
            c("span", h1, h(y(n)("recall.thresholdLabel")), 1),
            kt(c("input", {
              "onUpdate:modelValue": ue[5] || (ue[5] = (he) => x.value = he),
              type: "number",
              step: "0.05",
              min: "0",
              max: "1",
              class: "ttpr-input ttpr-mono",
              placeholder: y(n)("recall.thresholdPlaceholder"),
              onChange: H
            }, null, 40, m1), [
              [$t, x.value]
            ])
          ]),
          c("label", g1, [
            c("span", v1, h(y(n)("recall.concurrencyLabel")), 1),
            c("select", {
              class: "ttpr-select ttpr-mono",
              value: b.value,
              onChange: ne
            }, [...ue[6] || (ue[6] = [
              c("option", { value: 2 }, "2", -1),
              c("option", { value: 3 }, "3", -1)
            ])], 40, b1)
          ])
        ], 64))
      ]),
      c("label", y1, [
        c("input", {
          type: "checkbox",
          checked: m.value,
          onChange: ge
        }, null, 40, w1),
        c("span", null, h(y(n)("recall.useProxy")), 1)
      ]),
      c("div", k1, [
        c("div", _1, h(y(n)("recall.apiKeyLabel")), 1),
        c("div", x1, [
          c("input", {
            ref_key: "keyInputRef",
            ref: k,
            type: "password",
            class: "ttpr-input ttpr-mono ttpr-recall-key-input",
            placeholder: y(n)("recall.apiKeyPlaceholder"),
            autocomplete: "off",
            spellcheck: "false",
            onInput: K,
            onKeydown: Dn(Dt(ye, ["prevent"]), ["enter"])
          }, null, 40, S1),
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-recall-save-key-btn",
            disabled: !_.value || g.value,
            onClick: ye
          }, h(g.value ? y(n)("recall.apiKeySaving") : y(n)("recall.apiKeySave")), 9, T1),
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-btn-ghost ttpr-recall-clear-key-btn",
            disabled: !l.value.configured || g.value,
            onClick: pe
          }, h(y(n)("recall.apiKeyClear")), 9, C1)
        ]),
        T.value ? (C(), E("div", {
          key: 0,
          class: me(["ttpr-recall-key-notice", { "is-error": A.value }])
        }, h(T.value), 3)) : X("", !0)
      ]),
      c("div", E1, [
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-test-btn",
          disabled: w.value,
          onClick: $e
        }, [
          oe(we, {
            name: "plug",
            size: 13
          }),
          c("span", null, h(w.value ? y(n)("recall.testing") : y(n)("recall.testConnection")), 1)
        ], 8, I1)
      ]),
      I.value ? (C(), E("div", {
        key: 1,
        class: me(["ttpr-recall-test-result", I.value.ok ? "is-ok" : "is-err"]),
        role: "status"
      }, [
        c("div", A1, [
          c("strong", null, h(I.value.ok ? y(n)("recall.testOk", { ms: Math.round(I.value.latencyMs) }) : y(n)("recall.testFailed", { ms: Math.round(I.value.latencyMs) })), 1),
          I.value.ok && I.value.dimensions !== void 0 ? (C(), E("span", M1, h(y(n)("recall.testDimensions", { dim: I.value.dimensions })), 1)) : X("", !0),
          I.value.ok && I.value.sampleScores && I.value.sampleScores.length > 0 ? (C(), E("span", R1, h(y(n)("recall.testScores", { scores: nt(I.value.sampleScores) })), 1)) : X("", !0)
        ]),
        I.value.resolvedUrl ? (C(), E("div", $1, h(y(n)("recall.testResolvedUrl", { url: I.value.resolvedUrl })), 1)) : X("", !0),
        !I.value.ok && I.value.errorMessage ? (C(), E("div", L1, h(I.value.errorMessage), 1)) : X("", !0)
      ], 2)) : X("", !0)
    ], 8, zw));
  }
}), O1 = { class: "ttpr-recall-card ttpr-recall-index-card" }, N1 = { class: "ttpr-recall-card-head" }, D1 = { class: "ttpr-recall-card-title-wrap" }, F1 = { class: "ttpr-recall-card-title" }, U1 = ["disabled"], B1 = {
  key: 0,
  class: "ttpr-recall-empty-inline"
}, H1 = {
  key: 1,
  class: "ttpr-recall-empty-inline"
}, z1 = { class: "ttpr-recall-index-meta" }, K1 = { class: "ttpr-recall-meta-item" }, q1 = { class: "ttpr-recall-meta-label" }, V1 = { class: "ttpr-recall-meta-val ttpr-mono" }, W1 = {
  key: 0,
  class: "ttpr-pill"
}, j1 = { class: "ttpr-recall-meta-item" }, G1 = { class: "ttpr-recall-meta-label" }, Y1 = { class: "ttpr-recall-meta-val" }, Q1 = { class: "ttpr-recall-meta-item" }, X1 = { class: "ttpr-recall-meta-label" }, J1 = { class: "ttpr-recall-meta-val ttpr-mono" }, Z1 = { class: "ttpr-recall-meta-item" }, e0 = { class: "ttpr-recall-meta-label" }, t0 = { class: "ttpr-recall-meta-val ttpr-mono" }, n0 = { class: "ttpr-recall-coverage" }, s0 = { class: "ttpr-recall-coverage-head" }, r0 = { class: "ttpr-mono" }, l0 = ["aria-valuenow"], a0 = { class: "ttpr-recall-stat-grid" }, i0 = { class: "ttpr-recall-stat-box" }, o0 = { class: "ttpr-recall-stat-label" }, c0 = { class: "ttpr-recall-stat-num ttpr-mono" }, u0 = { class: "ttpr-recall-stat-box" }, d0 = { class: "ttpr-recall-stat-label" }, f0 = { class: "ttpr-recall-stat-num ttpr-mono" }, p0 = { class: "ttpr-recall-stat-label" }, h0 = { class: "ttpr-recall-stat-num ttpr-mono" }, m0 = { class: "ttpr-recall-stat-box" }, g0 = { class: "ttpr-recall-stat-label" }, v0 = { class: "ttpr-recall-stat-num ttpr-mono" }, b0 = { class: "ttpr-recall-stat-label" }, y0 = { class: "ttpr-recall-stat-num ttpr-mono" }, w0 = { class: "ttpr-recall-stat-box" }, k0 = { class: "ttpr-recall-stat-label" }, _0 = { class: "ttpr-recall-stat-num ttpr-mono" }, x0 = { class: "ttpr-recall-rebuild-head" }, S0 = {
  key: 0,
  class: "ttpr-mono"
}, T0 = {
  key: 0,
  class: "ttpr-recall-progress-track"
}, C0 = {
  key: 1,
  class: "ttpr-recall-rebuild-msg"
}, E0 = { class: "ttpr-recall-index-actions" }, I0 = ["disabled"], A0 = ["disabled"], M0 = ["disabled"], R0 = ["disabled"], $0 = {
  key: 4,
  class: "ttpr-recall-confirm-bar",
  role: "alert"
}, L0 = { class: "ttpr-recall-confirm-text" }, P0 = { class: "ttpr-recall-confirm-actions" }, O0 = ["disabled"], N0 = ["disabled"], D0 = /* @__PURE__ */ ut({
  __name: "RecallIndexPanel",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ te(!1), r = /* @__PURE__ */ te(!1), l = de(() => t.recallUi.indexStats.value), a = de(() => t.recallUi.rebuildProgress.value), i = de(
      () => a.value.phase === "scanning" || a.value.phase === "embedding" || a.value.phase === "saving"
    ), o = de(() => {
      const b = l.value;
      return !b || b.uniqueEntries <= 0 ? 0 : Math.min(100, Math.round(b.indexedUnique / b.uniqueEntries * 100));
    }), u = de(() => {
      const b = a.value;
      return b.phase === "done" ? 100 : b.totalUnique <= 0 ? 0 : Math.min(100, Math.round(b.completedUnique / b.totalUnique * 100));
    }), d = de(() => {
      const b = a.value;
      return b.phase === "embedding" ? n("recall.rebuildPhase.embedding", {
        current: b.currentBatch,
        total: Math.max(1, b.totalBatches)
      }) : b.phase === "done" ? n("recall.rebuildPhase.done", {
        cached: b.cachedUnique,
        added: b.newlyEmbedded
      }) : n(`recall.rebuildPhase.${b.phase}`);
    }), p = de(() => {
      const b = l.value?.pathSource;
      return b ? n(`recall.pathSource.${b}`) : null;
    });
    function f(b) {
      return !Number.isFinite(b) || b <= 0 ? "0 B" : b < 1024 ? `${Math.round(b)} B` : b < 1024 * 1024 ? `${(b / 1024).toFixed(1)} KB` : `${(b / (1024 * 1024)).toFixed(2)} MB`;
    }
    async function x(b) {
      if (!(r.value || i.value)) {
        r.value = !0;
        try {
          await t.recallUi.clearVectorCache(b), b === "all" && (s.value = !1);
        } finally {
          r.value = !1;
        }
      }
    }
    return (b, m) => (C(), E("section", O1, [
      c("div", N1, [
        c("div", D1, [
          oe(we, {
            name: "database",
            size: 15,
            class: "ttpr-recall-card-icon"
          }),
          c("h3", F1, h(y(n)("recall.indexTitle")), 1)
        ]),
        c("button", {
          type: "button",
          class: "ttpr-chip-btn ttpr-recall-refresh-stats-btn",
          disabled: e.recallUi.indexStatsLoading.value,
          onClick: m[0] || (m[0] = (S) => e.recallUi.refreshIndexStats())
        }, [
          oe(we, {
            name: "refresh",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexRefresh")), 1)
        ], 8, U1)
      ]),
      e.recallUi.indexStatsLoading.value && !l.value ? (C(), E("div", B1, h(y(n)("recall.indexLoading")), 1)) : l.value ? (C(), E(ee, { key: 2 }, [
        c("div", z1, [
          c("div", K1, [
            c("span", q1, h(y(n)("recall.indexPath")), 1),
            c("span", V1, [
              Hn(h(l.value.resolvedPath ?? "—") + " ", 1),
              p.value ? (C(), E("span", W1, h(p.value), 1)) : X("", !0)
            ])
          ]),
          c("div", j1, [
            c("span", G1, h(y(n)("recall.indexBaseFloor")), 1),
            c("span", Y1, h(l.value.baseMessageIndex !== null ? y(n)("versions.floor", { n: l.value.baseMessageIndex }) : "—"), 1)
          ]),
          c("div", Q1, [
            c("span", X1, h(y(n)("recall.indexModel")), 1),
            c("span", J1, h(l.value.modelFingerprint || "—"), 1)
          ]),
          c("div", Z1, [
            c("span", e0, h(y(n)("recall.indexDimensions")), 1),
            c("span", t0, h(l.value.actualDimensions !== null ? `${l.value.actualDimensions}d` : "—"), 1)
          ])
        ]),
        c("div", n0, [
          c("div", s0, [
            c("span", null, h(y(n)("recall.indexCoverage")), 1),
            c("span", r0, h(l.value.indexedUnique) + " / " + h(l.value.uniqueEntries) + " (" + h(o.value) + "%) ", 1)
          ]),
          c("div", {
            class: "ttpr-recall-progress-track",
            role: "progressbar",
            "aria-valuenow": o.value,
            "aria-valuemin": "0",
            "aria-valuemax": "100"
          }, [
            c("div", {
              class: "ttpr-recall-progress-fill",
              style: _t({ width: `${o.value}%` })
            }, null, 4)
          ], 8, l0)
        ]),
        c("div", a0, [
          c("div", i0, [
            c("span", o0, h(y(n)("recall.indexLines")), 1),
            c("strong", c0, h(l.value.totalLogicalLines), 1)
          ]),
          c("div", u0, [
            c("span", d0, h(y(n)("recall.indexUnique")), 1),
            c("strong", f0, h(l.value.uniqueEntries), 1)
          ]),
          c("div", {
            class: me(["ttpr-recall-stat-box", { "is-warn": l.value.pendingUnique > 0 }])
          }, [
            c("span", p0, h(y(n)("recall.indexPending")), 1),
            c("strong", h0, h(l.value.pendingUnique), 1)
          ], 2),
          c("div", m0, [
            c("span", g0, h(y(n)("recall.indexOtherBranch")), 1),
            c("strong", v0, h(l.value.otherBranchEntries), 1)
          ]),
          c("div", {
            class: me(["ttpr-recall-stat-box ttpr-recall-old-model-box", { "is-warn": l.value.oldModelEntries > 0 || l.value.oldModelBuckets > 0 }])
          }, [
            c("span", b0, h(y(n)("recall.indexOldModel")), 1),
            c("strong", y0, h(y(n)("recall.indexOldModelDetail", {
              entries: l.value.oldModelEntries,
              buckets: l.value.oldModelBuckets
            })), 1)
          ], 2),
          c("div", w0, [
            c("span", k0, h(y(n)("recall.indexSize")), 1),
            c("strong", _0, h(f(l.value.estimatedBytes)), 1)
          ])
        ])
      ], 64)) : (C(), E("div", H1, h(y(n)("recall.indexNoStats")), 1)),
      a.value.phase !== "idle" ? (C(), E("div", {
        key: 3,
        class: me(["ttpr-recall-rebuild-box", `is-${a.value.phase}`]),
        role: "status"
      }, [
        c("div", x0, [
          c("span", null, h(d.value), 1),
          a.value.totalUnique > 0 ? (C(), E("span", S0, h(y(n)("recall.rebuildProgressCount", {
            completed: a.value.completedUnique,
            total: a.value.totalUnique
          })), 1)) : X("", !0)
        ]),
        i.value || a.value.phase === "done" ? (C(), E("div", T0, [
          c("div", {
            class: "ttpr-recall-progress-fill",
            style: _t({ width: `${u.value}%` })
          }, null, 4)
        ])) : X("", !0),
        a.value.message ? (C(), E("div", C0, h(a.value.message), 1)) : X("", !0)
      ], 2)) : X("", !0),
      c("div", E0, [
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-primary ttpr-recall-rebuild-btn",
          disabled: i.value || r.value,
          onClick: m[1] || (m[1] = (S) => e.recallUi.startRebuild())
        }, [
          oe(we, {
            name: "play",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexRebuild")), 1)
        ], 8, I0),
        i.value ? (C(), E("button", {
          key: 0,
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-warn ttpr-recall-cancel-rebuild-btn",
          onClick: m[2] || (m[2] = (S) => e.recallUi.cancelRebuild())
        }, [
          oe(we, {
            name: "stop",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexCancel")), 1)
        ])) : X("", !0),
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-clear-old-btn",
          disabled: i.value || r.value,
          onClick: m[3] || (m[3] = (S) => x("old-models"))
        }, [
          oe(we, {
            name: "trash",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexClearOld")), 1)
        ], 8, A0),
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-clear-chat-btn",
          disabled: i.value || r.value,
          onClick: m[4] || (m[4] = (S) => x("current-chat"))
        }, [
          oe(we, {
            name: "trash",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexClearChat")), 1)
        ], 8, M0),
        s.value ? X("", !0) : (C(), E("button", {
          key: 1,
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-danger ttpr-recall-clear-all-btn",
          disabled: i.value || r.value,
          onClick: m[5] || (m[5] = (S) => s.value = !0)
        }, [
          oe(we, {
            name: "trash",
            size: 12
          }),
          c("span", null, h(y(n)("recall.indexClearAll")), 1)
        ], 8, R0))
      ]),
      s.value ? (C(), E("div", $0, [
        c("div", L0, [
          oe(we, {
            name: "alert",
            size: 14
          }),
          c("span", null, h(y(n)("recall.indexConfirmClearAll")), 1)
        ]),
        c("div", P0, [
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-recall-btn-danger ttpr-recall-confirm-clear-all-btn",
            disabled: r.value,
            onClick: m[6] || (m[6] = (S) => x("all"))
          }, h(y(n)("recall.indexConfirmYes")), 9, O0),
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-btn-ghost",
            disabled: r.value,
            onClick: m[7] || (m[7] = (S) => s.value = !1)
          }, h(y(n)("recall.indexConfirmNo")), 9, N0)
        ])
      ])) : X("", !0)
    ]));
  }
}), F0 = { class: "ttpr-recall-settings-scroll" }, U0 = { class: "ttpr-recall-settings-inner" }, B0 = { class: "ttpr-recall-card ttpr-recall-master-card" }, H0 = { class: "ttpr-recall-master-row" }, z0 = { class: "ttpr-recall-check ttpr-recall-master-check" }, K0 = ["checked"], q0 = { class: "ttpr-recall-master-title" }, V0 = { class: "ttpr-recall-status-pills" }, W0 = { class: "ttpr-pill" }, j0 = { class: "ttpr-recall-card-desc" }, G0 = {
  key: 0,
  class: "ttpr-inline-hint is-warning ttpr-recall-notice"
}, Y0 = { class: "ttpr-recall-models-grid" }, Q0 = { class: "ttpr-recall-card" }, X0 = { class: "ttpr-recall-card-head" }, J0 = { class: "ttpr-recall-card-title-wrap" }, Z0 = { class: "ttpr-recall-card-title" }, ek = { class: "ttpr-recall-two-col" }, tk = { class: "ttpr-recall-subsection" }, nk = { class: "ttpr-recall-field-label" }, sk = { class: "ttpr-pill-group" }, rk = {
  key: 0,
  class: "ttpr-recall-detected-box"
}, lk = {
  key: 0,
  class: "ttpr-mono"
}, ak = {
  key: 1,
  class: "ttpr-dim"
}, ik = {
  key: 1,
  class: "ttpr-recall-field"
}, ok = { class: "ttpr-recall-field-label" }, ck = ["placeholder"], uk = { class: "ttpr-recall-subsection" }, dk = { class: "ttpr-recall-field-label" }, fk = { class: "ttpr-pill-group" }, pk = { class: "ttpr-recall-field-hint" }, hk = { class: "ttpr-recall-card" }, mk = { class: "ttpr-recall-card-head" }, gk = { class: "ttpr-recall-card-title-wrap" }, vk = { class: "ttpr-recall-card-title" }, bk = { class: "ttpr-recall-check" }, yk = ["checked"], wk = { class: "ttpr-recall-card-desc" }, kk = { class: "ttpr-recall-num-grid" }, _k = { class: "ttpr-recall-field" }, xk = { class: "ttpr-recall-field-label" }, Sk = ["value"], Tk = { class: "ttpr-recall-field" }, Ck = { class: "ttpr-recall-field-label" }, Ek = ["value"], Ik = { class: "ttpr-recall-card" }, Ak = { class: "ttpr-recall-card-head" }, Mk = { class: "ttpr-recall-card-title-wrap" }, Rk = { class: "ttpr-recall-card-title" }, $k = { class: "ttpr-recall-check" }, Lk = ["checked"], Pk = { class: "ttpr-recall-card-desc" }, Ok = { class: "ttpr-recall-num-grid" }, Nk = { class: "ttpr-recall-field is-span2" }, Dk = { class: "ttpr-recall-field-label" }, Fk = ["value"], Uk = { value: "combined" }, Bk = { value: "tail" }, Hk = { value: "user" }, zk = { class: "ttpr-recall-field" }, Kk = { class: "ttpr-recall-field-label" }, qk = ["value"], Vk = { class: "ttpr-recall-field" }, Wk = { class: "ttpr-recall-field-label" }, jk = ["value"], Gk = { class: "ttpr-recall-field" }, Yk = { class: "ttpr-recall-field-label" }, Qk = ["value"], Xk = { class: "ttpr-recall-field" }, Jk = { class: "ttpr-recall-field-label" }, Zk = ["value"], e_ = { class: "ttpr-recall-field" }, t_ = { class: "ttpr-recall-field-label" }, n_ = ["value"], s_ = { class: "ttpr-recall-field" }, r_ = { class: "ttpr-recall-field-label" }, l_ = ["value"], a_ = { class: "ttpr-recall-field" }, i_ = { class: "ttpr-recall-field-label" }, o_ = ["value"], c_ = { class: "ttpr-recall-field-hint" }, u_ = { class: "ttpr-recall-card" }, d_ = { class: "ttpr-recall-card-head" }, f_ = { class: "ttpr-recall-card-title-wrap" }, p_ = { class: "ttpr-recall-card-title" }, h_ = { class: "ttpr-recall-check" }, m_ = ["checked"], g_ = { class: "ttpr-inline-hint ttpr-recall-notice" }, v_ = { class: "ttpr-recall-num-grid" }, b_ = { class: "ttpr-recall-field" }, y_ = { class: "ttpr-recall-field-label" }, w_ = ["value"], k_ = { class: "ttpr-recall-field" }, __ = { class: "ttpr-recall-field-label" }, x_ = ["value"], S_ = { class: "ttpr-recall-field" }, T_ = { class: "ttpr-recall-field-label" }, C_ = ["value"], E_ = { class: "ttpr-recall-field" }, I_ = { class: "ttpr-recall-field-label" }, A_ = ["value"], M_ = { class: "ttpr-recall-field" }, R_ = { class: "ttpr-recall-field-label" }, $_ = ["value"], L_ = { class: "ttpr-recall-field-hint" }, P_ = { class: "ttpr-recall-check" }, O_ = ["checked"], N_ = /* @__PURE__ */ ut({
  __name: "RecallSettings",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ te(t.recallUi.settings.manualPath);
    Jt(
      () => t.recallUi.settings.manualPath,
      (A) => {
        s.value = A;
      }
    );
    const r = de(() => {
      const A = t.recallUi.macroEngineMode.value;
      return n(A === "new" ? "recall.panelMacroNew" : A === "legacy" ? "recall.panelMacroLegacy" : "recall.panelMacroUnknown");
    }), l = de(() => {
      const A = t.recallUi.indexStats.value;
      if (!A?.resolvedPath) return null;
      const w = A.pathSource ? n(`recall.pathSource.${A.pathSource}`) : "—";
      return n("recall.detectedPathPreview", {
        path: A.resolvedPath,
        source: w
      });
    });
    function a(A, w, I) {
      const R = A.target.value.trim();
      if (!R) return null;
      const D = Number(R);
      if (!Number.isFinite(D)) return null;
      let V = Math.floor(D);
      return V < w && (V = w), I !== void 0 && V > I && (V = I), V;
    }
    async function i(A, w, I, R, D) {
      const V = A.target, H = a(A, w, I);
      if (H === null) {
        V.value = String(R());
        return;
      }
      V.value = String(H);
      try {
        await D(H);
      } finally {
        V.value = String(R());
      }
    }
    function o(A) {
      const w = A.target.checked;
      t.recallUi.updateSettings({ enabled: w });
    }
    function u(A) {
      t.recallUi.updateSettings({ pathMode: A });
    }
    function d() {
      t.recallUi.updateSettings({ manualPath: s.value.trim() });
    }
    function p(A) {
      t.recallUi.updateSettings({ credentialStorage: A });
    }
    function f(A) {
      const w = A.target.checked;
      t.recallUi.updateSettings({
        window: { ...t.recallUi.settings.window, enabled: w }
      });
    }
    function x(A) {
      i(
        A,
        1,
        500,
        () => t.recallUi.settings.window.from,
        (w) => t.recallUi.updateSettings({
          window: { ...t.recallUi.settings.window, from: w }
        })
      );
    }
    function b(A) {
      i(
        A,
        1,
        500,
        () => t.recallUi.settings.window.to,
        (w) => t.recallUi.updateSettings({
          window: { ...t.recallUi.settings.window, to: w }
        })
      );
    }
    function m(A) {
      const w = A.target.checked;
      t.recallUi.updateSettings({
        push: { ...t.recallUi.settings.push, enabled: w }
      });
    }
    function S(A) {
      const w = A.target.value;
      t.recallUi.updateSettings({
        push: { ...t.recallUi.settings.push, queryMode: w }
      });
    }
    function k(A, w, I, R) {
      i(
        A,
        I,
        R,
        () => t.recallUi.settings.push[w],
        (D) => t.recallUi.updateSettings({
          push: { ...t.recallUi.settings.push, [w]: D }
        })
      );
    }
    function _(A) {
      const w = A.target.checked;
      t.recallUi.updateSettings({
        pull: { ...t.recallUi.settings.pull, enabled: w }
      });
    }
    function g(A) {
      const w = A.target.checked;
      t.recallUi.updateSettings({
        pull: { ...t.recallUi.settings.pull, allowCustomFilePath: w }
      });
    }
    function T(A, w, I, R) {
      i(
        A,
        I,
        R,
        () => t.recallUi.settings.pull[w],
        (D) => t.recallUi.updateSettings({
          pull: { ...t.recallUi.settings.pull, [w]: D }
        })
      );
    }
    return (A, w) => (C(), E("div", F0, [
      c("div", U0, [
        c("section", B0, [
          c("div", H0, [
            c("label", z0, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.enabled,
                onChange: o
              }, null, 40, K0),
              c("span", q0, h(y(n)("recall.masterEnable")), 1)
            ]),
            c("div", V0, [
              c("span", {
                class: me(["ttpr-pill", e.recallUi.settings.enabled ? "ttpr-pill-target" : ""])
              }, h(e.recallUi.settings.enabled ? y(n)("recall.statusOn") : y(n)("recall.statusOff")), 3),
              c("span", {
                class: me(["ttpr-pill", e.recallUi.toolRegistered.value ? "ttpr-pill-accent" : ""])
              }, h(y(n)("recall.toolStatusBadge", {
                status: e.recallUi.toolRegistered.value ? y(n)("recall.panelToolReady") : y(n)("recall.panelToolOff")
              })), 3),
              c("span", W0, h(y(n)("recall.macroEngineBadge", { mode: r.value })), 1)
            ])
          ]),
          c("p", j0, h(y(n)("recall.masterDesc")), 1),
          e.recallUi.macroEngineMode.value === "legacy" ? (C(), E("div", G0, [
            oe(we, {
              name: "alert",
              size: 14
            }),
            c("span", null, h(y(n)("recall.legacyMacroNotice")), 1)
          ])) : X("", !0)
        ]),
        c("div", Y0, [
          oe(bc, {
            service: "embedding",
            "recall-ui": e.recallUi
          }, null, 8, ["recall-ui"]),
          oe(bc, {
            service: "rerank",
            "recall-ui": e.recallUi
          }, null, 8, ["recall-ui"])
        ]),
        oe(D0, { "recall-ui": e.recallUi }, null, 8, ["recall-ui"]),
        c("section", Q0, [
          c("div", X0, [
            c("div", J0, [
              oe(we, {
                name: "shield",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", Z0, h(y(n)("recall.sourceSection")), 1)
            ])
          ]),
          c("div", ek, [
            c("div", tk, [
              c("div", nk, h(y(n)("recall.pathMode")), 1),
              c("div", sk, [
                c("button", {
                  type: "button",
                  class: me(["ttpr-pill-opt", { "is-active": e.recallUi.settings.pathMode === "auto" }]),
                  onClick: w[0] || (w[0] = (I) => u("auto"))
                }, h(y(n)("recall.pathAuto")), 3),
                c("button", {
                  type: "button",
                  class: me(["ttpr-pill-opt", { "is-active": e.recallUi.settings.pathMode === "manual" }]),
                  onClick: w[1] || (w[1] = (I) => u("manual"))
                }, h(y(n)("recall.pathManual")), 3)
              ]),
              e.recallUi.settings.pathMode === "auto" ? (C(), E("div", rk, [
                l.value ? (C(), E("span", lk, h(l.value), 1)) : (C(), E("span", ak, h(y(n)("recall.detectedPathNone")), 1))
              ])) : (C(), E("label", ik, [
                c("span", ok, h(y(n)("recall.manualPathLabel")), 1),
                kt(c("input", {
                  "onUpdate:modelValue": w[2] || (w[2] = (I) => s.value = I),
                  type: "text",
                  class: "ttpr-input ttpr-mono",
                  placeholder: y(n)("recall.manualPathPlaceholder"),
                  autocomplete: "off",
                  spellcheck: "false",
                  onChange: d
                }, null, 40, ck), [
                  [$t, s.value]
                ])
              ]))
            ]),
            c("div", uk, [
              c("div", dk, h(y(n)("recall.credStorageLabel")), 1),
              c("div", fk, [
                c("button", {
                  type: "button",
                  class: me(["ttpr-pill-opt", { "is-active": e.recallUi.settings.credentialStorage === "extension-store" }]),
                  onClick: w[3] || (w[3] = (I) => p("extension-store"))
                }, h(y(n)("recall.credStorageStore")), 3),
                c("button", {
                  type: "button",
                  class: me(["ttpr-pill-opt", { "is-active": e.recallUi.settings.credentialStorage === "session" }]),
                  onClick: w[4] || (w[4] = (I) => p("session"))
                }, h(y(n)("recall.credStorageSession")), 3)
              ]),
              c("div", pk, h(y(n)("recall.credStorageHint")), 1)
            ])
          ])
        ]),
        c("section", hk, [
          c("div", mk, [
            c("div", gk, [
              oe(we, {
                name: "layers",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", vk, h(y(n)("recall.windowSection")), 1)
            ]),
            c("label", bk, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.window.enabled,
                onChange: f
              }, null, 40, yk),
              c("span", null, h(y(n)("recall.windowEnable")), 1)
            ])
          ]),
          c("p", wk, h(y(n)("recall.windowDesc")), 1),
          c("div", kk, [
            c("label", _k, [
              c("span", xk, h(y(n)("recall.windowFrom")), 1),
              c("input", {
                type: "number",
                min: "1",
                max: "500",
                "data-window-field": "from",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.window.from,
                onChange: x
              }, null, 40, Sk)
            ]),
            c("label", Tk, [
              c("span", Ck, h(y(n)("recall.windowTo")), 1),
              c("input", {
                type: "number",
                min: "1",
                max: "500",
                "data-window-field": "to",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.window.to,
                onChange: b
              }, null, 40, Ek)
            ])
          ])
        ]),
        c("section", Ik, [
          c("div", Ak, [
            c("div", Mk, [
              oe(we, {
                name: "sparkles",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", Rk, h(y(n)("recall.pushSection")), 1)
            ]),
            c("label", $k, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.push.enabled,
                onChange: m
              }, null, 40, Lk),
              c("span", null, h(y(n)("recall.pushEnable")), 1)
            ])
          ]),
          c("p", Pk, h(y(n)("recall.pushDesc")), 1),
          c("div", Ok, [
            c("label", Nk, [
              c("span", Dk, h(y(n)("recall.pushQueryMode")), 1),
              c("select", {
                class: "ttpr-select",
                value: e.recallUi.settings.push.queryMode,
                onChange: S
              }, [
                c("option", Uk, h(y(n)("recall.pushQueryMode.combined")), 1),
                c("option", Bk, h(y(n)("recall.pushQueryMode.tail")), 1),
                c("option", Hk, h(y(n)("recall.pushQueryMode.user")), 1)
              ], 40, Fk)
            ]),
            c("label", zk, [
              c("span", Kk, h(y(n)("recall.pushTailLines")), 1),
              c("input", {
                type: "number",
                min: "1",
                max: "50",
                "data-push-field": "tailLines",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.tailLines,
                onChange: w[5] || (w[5] = (I) => k(I, "tailLines", 1, 50))
              }, null, 40, qk)
            ]),
            c("label", Vk, [
              c("span", Wk, h(y(n)("recall.pushUserMaxChars")), 1),
              c("input", {
                type: "number",
                min: "50",
                max: "4000",
                "data-push-field": "userMaxChars",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.userMaxChars,
                onChange: w[6] || (w[6] = (I) => k(I, "userMaxChars", 50, 4e3))
              }, null, 40, jk)
            ]),
            c("label", Gk, [
              c("span", Yk, h(y(n)("recall.pushExcludeRecent")), 1),
              c("input", {
                type: "number",
                min: "0",
                max: "500",
                "data-push-field": "excludeRecentLines",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.excludeRecentLines,
                onChange: w[7] || (w[7] = (I) => k(I, "excludeRecentLines", 0, 500))
              }, null, 40, Qk)
            ]),
            c("label", Xk, [
              c("span", Jk, h(y(n)("recall.pushTimeoutMs")), 1),
              c("input", {
                type: "number",
                min: "500",
                max: "60000",
                step: "100",
                "data-push-field": "timeoutMs",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.timeoutMs,
                onChange: w[8] || (w[8] = (I) => k(I, "timeoutMs", 500, 6e4))
              }, null, 40, Zk)
            ]),
            c("label", e_, [
              c("span", t_, h(y(n)("recall.pushTopK")), 1),
              c("input", {
                type: "number",
                min: "1",
                max: "20",
                "data-push-field": "topK",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.topK,
                onChange: w[9] || (w[9] = (I) => k(I, "topK", 1, 20))
              }, null, 40, n_)
            ]),
            c("label", s_, [
              c("span", r_, h(y(n)("recall.pushContextLines")), 1),
              c("input", {
                type: "number",
                min: "0",
                max: "3",
                "data-push-field": "contextLines",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.contextLines,
                onChange: w[10] || (w[10] = (I) => k(I, "contextLines", 0, 3))
              }, null, 40, l_)
            ]),
            c("label", a_, [
              c("span", i_, h(y(n)("recall.pushMaxChars")), 1),
              c("input", {
                type: "number",
                min: "100",
                max: "20000",
                step: "100",
                "data-push-field": "maxChars",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.push.maxChars,
                onChange: w[11] || (w[11] = (I) => k(I, "maxChars", 100, 2e4))
              }, null, 40, o_)
            ])
          ]),
          c("div", c_, h(y(n)("recall.pushBudgetHint")), 1)
        ]),
        c("section", u_, [
          c("div", d_, [
            c("div", f_, [
              oe(we, {
                name: "terminal",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", p_, h(y(n)("recall.pullSection")), 1)
            ]),
            c("label", h_, [
              c("input", {
                type: "checkbox",
                checked: e.recallUi.settings.pull.enabled,
                onChange: _
              }, null, 40, m_),
              c("span", null, h(y(n)("recall.pullEnable")), 1)
            ])
          ]),
          c("div", g_, [
            oe(we, {
              name: "info",
              size: 14
            }),
            c("span", null, h(y(n)("recall.pullProfileHint")), 1)
          ]),
          c("div", v_, [
            c("label", b_, [
              c("span", y_, h(y(n)("recall.pullTopK")), 1),
              c("input", {
                type: "number",
                min: "1",
                max: "10",
                "data-pull-field": "topK",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.pull.topK,
                onChange: w[12] || (w[12] = (I) => T(I, "topK", 1, 10))
              }, null, 40, w_)
            ]),
            c("label", k_, [
              c("span", __, h(y(n)("recall.pullExcludeRecent")), 1),
              c("input", {
                type: "number",
                min: "0",
                max: "500",
                "data-pull-field": "excludeRecentLines",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.pull.excludeRecentLines,
                onChange: w[13] || (w[13] = (I) => T(I, "excludeRecentLines", 0, 500))
              }, null, 40, x_)
            ]),
            c("label", S_, [
              c("span", T_, h(y(n)("recall.pullContextLines")), 1),
              c("input", {
                type: "number",
                min: "0",
                max: "3",
                "data-pull-field": "contextLines",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.pull.contextLines,
                onChange: w[14] || (w[14] = (I) => T(I, "contextLines", 0, 3))
              }, null, 40, C_)
            ]),
            c("label", E_, [
              c("span", I_, h(y(n)("recall.pullMaxTotalHits")), 1),
              c("input", {
                type: "number",
                min: "1",
                max: "50",
                "data-pull-field": "maxTotalHits",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.pull.maxTotalHits,
                onChange: w[15] || (w[15] = (I) => T(I, "maxTotalHits", 1, 50))
              }, null, 40, A_)
            ]),
            c("label", M_, [
              c("span", R_, h(y(n)("recall.pullMaxTotalChars")), 1),
              c("input", {
                type: "number",
                min: "200",
                max: "40000",
                step: "200",
                "data-pull-field": "maxTotalChars",
                class: "ttpr-input ttpr-mono",
                value: e.recallUi.settings.pull.maxTotalChars,
                onChange: w[16] || (w[16] = (I) => T(I, "maxTotalChars", 200, 4e4))
              }, null, 40, $_)
            ])
          ]),
          c("div", L_, h(y(n)("recall.pullBudgetHint")), 1),
          c("label", P_, [
            c("input", {
              type: "checkbox",
              checked: e.recallUi.settings.pull.allowCustomFilePath,
              onChange: g
            }, null, 40, O_),
            c("span", null, h(y(n)("recall.pullAllowCustomPath")), 1)
          ])
        ])
      ])
    ]));
  }
}), D_ = { class: "ttpr-recall-trace-detail-pane" }, F_ = {
  key: 0,
  class: "ttpr-empty-state"
}, U_ = { class: "ttpr-dim" }, B_ = {
  key: 1,
  class: "ttpr-recall-trace-detail-scroll"
}, H_ = { class: "ttpr-recall-detail-head" }, z_ = { class: "ttpr-recall-trace-badges" }, K_ = { class: "ttpr-recall-trace-time ttpr-mono" }, q_ = { class: "ttpr-recall-total-ms ttpr-mono" }, V_ = { class: "ttpr-recall-detail-block" }, W_ = { class: "ttpr-recall-block-title" }, j_ = { class: "ttpr-recall-meta-dl" }, G_ = { class: "ttpr-mono" }, Y_ = ["title"], Q_ = ["title"], X_ = ["title"], J_ = { class: "ttpr-recall-detail-block" }, Z_ = { class: "ttpr-recall-block-title-row" }, ex = { class: "ttpr-recall-block-title" }, tx = { class: "ttpr-recall-cache-stat ttpr-mono" }, nx = {
  class: "ttpr-recall-timing-bar",
  "aria-hidden": "true"
}, sx = ["title"], rx = { class: "ttpr-recall-timing-legend ttpr-mono" }, lx = { class: "ttpr-recall-timing-item is-total" }, ax = {
  key: 0,
  class: "ttpr-recall-detail-block"
}, ix = { class: "ttpr-recall-block-title" }, ox = { class: "ttpr-recall-query-list" }, cx = { class: "ttpr-pill ttpr-pill-accent ttpr-mono" }, ux = { class: "ttpr-recall-query-text" }, dx = {
  key: 1,
  class: "ttpr-recall-detail-block"
}, fx = { class: "ttpr-recall-block-title" }, px = { class: "ttpr-recall-reason-list" }, hx = {
  key: 2,
  class: "ttpr-recall-detail-block"
}, mx = { class: "ttpr-recall-block-title" }, gx = { class: "ttpr-recall-hit-list" }, vx = {
  key: 3,
  class: "ttpr-recall-detail-block"
}, bx = { class: "ttpr-recall-block-title-row" }, yx = { class: "ttpr-recall-block-title" }, wx = {
  key: 0,
  class: "ttpr-recall-preview-pre ttpr-mono"
}, kx = /* @__PURE__ */ ut({
  __name: "RecallTraceDetail",
  props: {
    trace: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ te(!1);
    Jt(
      () => t.trace?.id,
      () => {
        s.value = !1;
      }
    );
    const r = de(() => {
      const a = t.trace?.timings;
      if (!a) return [];
      const i = a.readMs + a.embeddingMs + a.bm25Ms + a.rerankMs, o = Math.max(1, i, a.totalMs);
      return [
        { key: "read", label: n("recall.timingRead"), ms: a.readMs, pct: a.readMs / o * 100 },
        {
          key: "embedding",
          label: n("recall.timingEmbedding"),
          ms: a.embeddingMs,
          pct: a.embeddingMs / o * 100
        },
        { key: "bm25", label: n("recall.timingBm25"), ms: a.bm25Ms, pct: a.bm25Ms / o * 100 },
        {
          key: "rerank",
          label: n("recall.timingRerank"),
          ms: a.rerankMs,
          pct: a.rerankMs / o * 100
        }
      ];
    });
    function l(a) {
      const i = new Date(a);
      return Number.isNaN(i.getTime()) ? "—" : i.toLocaleTimeString([], { hour12: !1 });
    }
    return (a, i) => (C(), E("section", D_, [
      e.trace ? (C(), E("div", B_, [
        c("header", H_, [
          c("div", z_, [
            c("span", {
              class: me(["ttpr-pill ttpr-recall-kind-badge", `is-${e.trace.kind}`])
            }, h(y(n)(`recall.kind.${e.trace.kind}`)), 3),
            c("span", {
              class: me(["ttpr-pill ttpr-recall-status-badge", `is-${e.trace.status}`])
            }, h(y(n)(`recall.status.${e.trace.status}`)), 3),
            c("span", K_, h(l(e.trace.at)), 1)
          ]),
          c("span", q_, [
            oe(we, {
              name: "clock",
              size: 13
            }),
            c("span", null, h(Math.round(e.trace.timings.totalMs)) + " ms", 1)
          ])
        ]),
        c("div", V_, [
          c("div", W_, h(y(n)("recall.traceMeta")), 1),
          c("dl", j_, [
            e.trace.generationType ? (C(), E(ee, { key: 0 }, [
              c("dt", null, h(y(n)("recall.traceGenType")), 1),
              c("dd", G_, h(e.trace.generationType), 1)
            ], 64)) : X("", !0),
            e.trace.messageIndex !== void 0 ? (C(), E(ee, { key: 1 }, [
              c("dt", null, h(y(n)("recall.traceFloor")), 1),
              c("dd", null, h(y(n)("versions.floor", { n: e.trace.messageIndex })), 1)
            ], 64)) : X("", !0),
            e.trace.runId ? (C(), E(ee, { key: 2 }, [
              c("dt", null, h(y(n)("recall.traceRunId")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.runId
              }, h(e.trace.runId), 9, Y_)
            ], 64)) : X("", !0),
            e.trace.sourceRunId ? (C(), E(ee, { key: 3 }, [
              c("dt", null, h(y(n)("recall.traceSourceRunId")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.sourceRunId
              }, h(e.trace.sourceRunId), 9, Q_)
            ], 64)) : X("", !0),
            e.trace.filePath ? (C(), E(ee, { key: 4 }, [
              c("dt", null, h(y(n)("recall.traceFilePath")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.filePath
              }, h(e.trace.filePath), 9, X_)
            ], 64)) : X("", !0),
            e.trace.macroExpanded !== void 0 ? (C(), E(ee, { key: 5 }, [
              c("dt", null, h(y(n)("recall.traceMacroExpanded")), 1),
              c("dd", null, h(e.trace.macroExpanded ? y(n)("recall.traceYes") : y(n)("recall.traceNo")), 1)
            ], 64)) : X("", !0),
            e.trace.windowRange ? (C(), E(ee, { key: 6 }, [
              c("dt", null, h(y(n)("recall.traceWindowRange")), 1),
              c("dd", null, h(y(n)("recall.traceWindowValue", {
                from: e.trace.windowRange.from,
                to: e.trace.windowRange.to,
                returned: e.trace.windowRange.returnedLines,
                total: e.trace.windowRange.totalLines
              })), 1)
            ], 64)) : X("", !0)
          ])
        ]),
        c("div", J_, [
          c("div", Z_, [
            c("span", ex, h(y(n)("recall.traceTimings")), 1),
            c("span", tx, h(y(n)("recall.traceCacheStats", {
              hits: e.trace.cacheHits,
              embedded: e.trace.embeddedCount
            })), 1)
          ]),
          c("div", nx, [
            (C(!0), E(ee, null, Re(r.value, (o) => (C(), E("div", {
              key: o.key,
              class: me(["ttpr-recall-timing-seg", `is-${o.key}`]),
              style: _t({ width: `${o.pct}%` }),
              title: `${o.label}: ${Math.round(o.ms)} ms`
            }, null, 14, sx))), 128))
          ]),
          c("div", rx, [
            (C(!0), E(ee, null, Re(r.value, (o) => (C(), E("span", {
              key: o.key,
              class: "ttpr-recall-timing-item"
            }, [
              c("span", {
                class: me(["ttpr-recall-timing-dot", `is-${o.key}`])
              }, null, 2),
              c("span", null, h(o.label) + " " + h(Math.round(o.ms)) + "ms", 1)
            ]))), 128)),
            c("span", lx, h(y(n)("recall.timingTotal")) + " " + h(Math.round(e.trace.timings.totalMs)) + "ms ", 1)
          ])
        ]),
        e.trace.queries.length > 0 ? (C(), E("div", ax, [
          c("div", ix, h(y(n)("recall.traceQueries")), 1),
          c("ol", ox, [
            (C(!0), E(ee, null, Re(e.trace.queries, (o, u) => (C(), E("li", {
              key: u,
              class: "ttpr-recall-query-item"
            }, [
              c("span", cx, "Q" + h(u + 1), 1),
              c("span", ux, h(o), 1)
            ]))), 128))
          ])
        ])) : X("", !0),
        e.trace.reasons.length > 0 ? (C(), E("div", dx, [
          c("div", fx, h(y(n)("recall.traceReasons")), 1),
          c("ul", px, [
            (C(!0), E(ee, null, Re(e.trace.reasons, (o, u) => (C(), E("li", {
              key: u,
              class: "ttpr-recall-reason-item"
            }, [
              oe(we, {
                name: "alert",
                size: 13
              }),
              c("span", null, h(o), 1)
            ]))), 128))
          ])
        ])) : X("", !0),
        e.trace.hits.length > 0 ? (C(), E("div", hx, [
          c("div", mx, h(y(n)("recall.traceHits", { n: e.trace.hits.length })), 1),
          c("div", gx, [
            (C(!0), E(ee, null, Re(e.trace.hits, (o) => (C(), Bt(ef, {
              key: `${o.lineNo}-${o.ordinal}`,
              hit: o
            }, null, 8, ["hit"]))), 128))
          ])
        ])) : X("", !0),
        e.trace.renderedPreview ? (C(), E("div", vx, [
          c("div", bx, [
            c("span", yx, h(y(n)("recall.tracePreview")), 1),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: i[0] || (i[0] = (o) => s.value = !s.value)
            }, h(s.value ? y(n)("recall.tracePreviewCollapse") : y(n)("recall.tracePreviewExpand")), 1)
          ]),
          s.value ? (C(), E("pre", wx, h(e.trace.renderedPreview), 1)) : X("", !0)
        ])) : X("", !0)
      ])) : (C(), E("div", F_, [
        oe(we, {
          name: "activity",
          size: 26,
          class: "ttpr-empty-icon"
        }),
        c("p", U_, h(y(n)("recall.tracesSelectHint")), 1)
      ]))
    ]));
  }
}), _x = { class: "ttpr-recall-trace-list-pane" }, xx = { class: "ttpr-recall-trace-toolbar" }, Sx = {
  class: "ttpr-recall-filter-chips",
  role: "tablist"
}, Tx = ["data-filter", "onClick"], Cx = { class: "ttpr-chip-count" }, Ex = ["disabled"], Ix = { class: "ttpr-recall-trace-scroll" }, Ax = {
  key: 0,
  class: "ttpr-empty-small"
}, Mx = ["onClick"], Rx = { class: "ttpr-recall-trace-row-top" }, $x = { class: "ttpr-recall-trace-badges" }, Lx = { class: "ttpr-recall-trace-time ttpr-mono" }, Px = { class: "ttpr-recall-trace-preview" }, Ox = { class: "ttpr-recall-trace-row-foot ttpr-mono" }, Nx = /* @__PURE__ */ ut({
  __name: "RecallTraceList",
  props: {
    traces: {},
    selectedId: {},
    filter: {}
  },
  emits: ["select", "update:filter", "clear"],
  setup(e, { emit: t }) {
    const n = e, s = t, { t: r } = vt(), l = ["all", "window", "push", "pull", "sandbox"], a = de(() => {
      const p = {
        all: n.traces.length,
        window: 0,
        push: 0,
        pull: 0,
        sandbox: 0
      };
      for (const f of n.traces)
        p[f.kind] += 1;
      return p;
    }), i = de(() => (n.filter === "all" ? [...n.traces] : n.traces.filter((f) => f.kind === n.filter)).sort((f, x) => x.at - f.at));
    function o(p) {
      const f = new Date(p);
      if (Number.isNaN(f.getTime())) return "--:--:--";
      const x = String(f.getHours()).padStart(2, "0"), b = String(f.getMinutes()).padStart(2, "0"), m = String(f.getSeconds()).padStart(2, "0");
      return `${x}:${b}:${m}`;
    }
    function u(p) {
      if (p.queries.length > 0) {
        const f = p.queries[0].replace(/\s+/g, " ").trim(), x = p.queries.length > 1 ? ` (+${p.queries.length - 1})` : "";
        return `${f.slice(0, 72)}${f.length > 72 ? "…" : ""}${x}`;
      }
      return p.windowRange ? `${p.windowRange.from}–${p.windowRange.to} (${p.windowRange.returnedLines}/${p.windowRange.totalLines})` : p.reasons.length > 0 ? p.reasons[0] : "—";
    }
    function d(p) {
      return r(p === "all" ? "recall.filterAll" : `recall.kind.${p}`);
    }
    return (p, f) => (C(), E("aside", _x, [
      c("div", xx, [
        c("div", Sx, [
          (C(), E(ee, null, Re(l, (x) => c("button", {
            key: x,
            type: "button",
            class: me(["ttpr-chip-btn ttpr-recall-filter-chip", { "is-active": e.filter === x }]),
            "data-filter": x,
            onClick: (b) => s("update:filter", x)
          }, [
            c("span", null, h(d(x)), 1),
            c("span", Cx, h(a.value[x]), 1)
          ], 10, Tx)), 64))
        ]),
        c("button", {
          type: "button",
          class: "ttpr-chip-btn ttpr-recall-clear-traces-btn",
          disabled: e.traces.length === 0,
          onClick: f[0] || (f[0] = (x) => s("clear"))
        }, [
          oe(we, {
            name: "trash",
            size: 12
          }),
          c("span", null, h(y(r)("recall.tracesClear")), 1)
        ], 8, Ex)
      ]),
      c("div", Ix, [
        i.value.length === 0 ? (C(), E("div", Ax, h(y(r)("recall.tracesEmpty")), 1)) : X("", !0),
        (C(!0), E(ee, null, Re(i.value, (x) => (C(), E("button", {
          key: x.id,
          type: "button",
          class: me(["ttpr-recall-trace-row", { "is-selected": x.id === e.selectedId }]),
          onClick: (b) => s("select", x.id)
        }, [
          c("div", Rx, [
            c("div", $x, [
              c("span", {
                class: me(["ttpr-pill ttpr-recall-kind-badge", `is-${x.kind}`])
              }, h(y(r)(`recall.kind.${x.kind}`)), 3),
              c("span", {
                class: me(["ttpr-pill ttpr-recall-status-badge", `is-${x.status}`])
              }, h(y(r)(`recall.status.${x.status}`)), 3)
            ]),
            c("span", Lx, h(o(x.at)), 1)
          ]),
          c("div", Px, h(u(x)), 1),
          c("div", Ox, [
            c("span", null, h(x.kind === "window" && x.windowRange ? `${x.windowRange.returnedLines} lines` : y(r)("recall.traceHitsCount", { n: x.hits.length })), 1),
            c("span", null, h(Math.round(x.timings.totalMs)) + " ms", 1)
          ])
        ], 10, Mx))), 128))
      ])
    ]));
  }
}), Dx = {
  key: 0,
  class: "ttpr-recall-console"
}, Fx = { class: "ttpr-recall-topbar" }, Ux = { class: "ttpr-recall-topbar-info" }, Bx = { class: "ttpr-recall-heading" }, Hx = { class: "ttpr-recall-subheading" }, zx = ["aria-label"], Kx = ["aria-selected"], qx = ["aria-selected"], Vx = {
  key: 0,
  class: "ttpr-chip-count"
}, Wx = ["aria-selected"], jx = { class: "ttpr-recall-content" }, Gx = {
  key: 1,
  class: "ttpr-recall-traces-split"
}, Yx = /* @__PURE__ */ ut({
  __name: "RecallConsole",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, n = Zr(tl, null), s = de(() => t.recallUi ?? n), { t: r } = vt(), l = /* @__PURE__ */ te("settings"), a = /* @__PURE__ */ te("all"), i = /* @__PURE__ */ te(null), o = de(() => {
      const f = s.value;
      if (!f) return [];
      const x = f.traces.value;
      return (a.value === "all" ? [...x] : x.filter((m) => m.kind === a.value)).sort((m, S) => S.at - m.at);
    }), u = de(() => {
      const f = o.value;
      if (f.length === 0) return null;
      if (i.value) {
        const x = f.find((b) => b.id === i.value);
        if (x) return x;
      }
      return f[0];
    });
    function d(f) {
      i.value = f;
    }
    function p() {
      s.value?.clearTraces(), i.value = null;
    }
    return el(() => {
      const f = s.value;
      f && f.indexStats.value === null && !f.indexStatsLoading.value && f.refreshIndexStats();
    }), (f, x) => s.value ? (C(), E("div", Dx, [
      c("div", Fx, [
        c("div", Ux, [
          c("h2", Bx, h(y(r)("recall.title")), 1),
          c("span", Hx, h(y(r)("recall.subtitle")), 1)
        ]),
        c("nav", {
          class: "ttpr-recall-tabs",
          role: "tablist",
          "aria-label": y(r)("recall.title")
        }, [
          c("button", {
            type: "button",
            role: "tab",
            class: me(["ttpr-recall-tab-btn", { "is-active": l.value === "settings" }]),
            "aria-selected": l.value === "settings",
            "data-recall-tab": "settings",
            onClick: x[0] || (x[0] = (b) => l.value = "settings")
          }, [
            oe(we, {
              name: "sliders",
              size: 13
            }),
            c("span", null, h(y(r)("recall.tabSettings")), 1)
          ], 10, Kx),
          c("button", {
            type: "button",
            role: "tab",
            class: me(["ttpr-recall-tab-btn", { "is-active": l.value === "traces" }]),
            "aria-selected": l.value === "traces",
            "data-recall-tab": "traces",
            onClick: x[1] || (x[1] = (b) => l.value = "traces")
          }, [
            oe(we, {
              name: "activity",
              size: 13
            }),
            c("span", null, h(y(r)("recall.tabTraces")), 1),
            s.value.traces.value.length > 0 ? (C(), E("span", Vx, h(s.value.traces.value.length), 1)) : X("", !0)
          ], 10, qx),
          c("button", {
            type: "button",
            role: "tab",
            class: me(["ttpr-recall-tab-btn", { "is-active": l.value === "sandbox" }]),
            "aria-selected": l.value === "sandbox",
            "data-recall-tab": "sandbox",
            onClick: x[2] || (x[2] = (b) => l.value = "sandbox")
          }, [
            oe(we, {
              name: "search",
              size: 13
            }),
            c("span", null, h(y(r)("recall.tabSandbox")), 1)
          ], 10, Wx)
        ], 8, zx)
      ]),
      c("div", jx, [
        l.value === "settings" ? (C(), Bt(N_, {
          key: 0,
          "recall-ui": s.value
        }, null, 8, ["recall-ui"])) : l.value === "traces" ? (C(), E("div", Gx, [
          oe(Nx, {
            traces: s.value.traces.value,
            "selected-id": u.value?.id ?? null,
            filter: a.value,
            onSelect: d,
            "onUpdate:filter": x[3] || (x[3] = (b) => a.value = b),
            onClear: p
          }, null, 8, ["traces", "selected-id", "filter"]),
          oe(kx, { trace: u.value }, null, 8, ["trace"])
        ])) : (C(), Bt(Hw, {
          key: 2,
          "recall-ui": s.value
        }, null, 8, ["recall-ui"]))
      ])
    ])) : X("", !0);
  }
}), Qx = { class: "ttpr-pane ttpr-versions-pane" }, Xx = { class: "ttpr-pane-header" }, Jx = { class: "ttpr-pane-title" }, Zx = { class: "ttpr-pane-count" }, eS = { class: "ttpr-pane-scroll" }, tS = {
  key: 0,
  class: "ttpr-inline-hint"
}, nS = {
  key: 1,
  class: "ttpr-inline-hint ttpr-parent-hint"
}, sS = ["disabled"], rS = {
  key: 2,
  class: "ttpr-inline-hint is-warning ttpr-parent-hint"
}, lS = ["onClick", "onKeydown"], aS = { class: "ttpr-version-top" }, iS = { class: "ttpr-floor-label" }, oS = { class: "ttpr-version-badges" }, cS = {
  key: 0,
  class: "ttpr-pill ttpr-pill-accent"
}, uS = {
  key: 1,
  class: "ttpr-pill ttpr-pill-base"
}, dS = {
  key: 2,
  class: "ttpr-pill ttpr-pill-target"
}, fS = {
  key: 0,
  class: "ttpr-version-snippet"
}, pS = { class: "ttpr-version-foot" }, hS = ["title", "disabled", "onClick"], mS = {
  key: 1,
  class: "ttpr-swipes-wrap"
}, gS = ["onClick"], vS = {
  key: 0,
  class: "ttpr-swipe-list"
}, bS = ["onClick", "onKeydown"], yS = { class: "ttpr-swipe-row" }, wS = { class: "ttpr-mono" }, kS = {
  key: 0,
  class: "ttpr-pill"
}, _S = { class: "ttpr-dim ttpr-mono" }, xS = { class: "ttpr-swipe-row" }, SS = ["disabled", "onClick"], TS = { class: "ttpr-load-more" }, CS = ["disabled"], ES = {
  key: 1,
  class: "ttpr-dim ttpr-center-note"
}, IS = /* @__PURE__ */ ut({
  __name: "VersionList",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = /* @__PURE__ */ te(/* @__PURE__ */ new Set()), r = /* @__PURE__ */ te(null);
    function l(m) {
      return m.activeVersion?.runId ?? m.swipes[0]?.runId ?? String(m.messageIndex);
    }
    function a(m) {
      return s.value.has(l(m));
    }
    function i(m) {
      const S = l(m), k = new Set(s.value);
      k.has(S) ? k.delete(S) : k.add(S), s.value = k;
    }
    Jt(
      () => t.controller.chatEpoch?.value,
      () => {
        s.value = /* @__PURE__ */ new Set(), r.value = null;
      }
    );
    function o(m) {
      return m ? t.controller.viewMode.value === "diff" ? t.controller.compareTargetId.value === m.id || t.controller.compareBaseId.value === m.id : t.controller.selectedVersionId.value === m.id : !1;
    }
    function u(m) {
      return t.controller.viewMode.value !== "diff" ? null : t.controller.compareTargetId.value === m.id ? "target" : t.controller.compareBaseId.value === m.id ? "base" : null;
    }
    function d(m) {
      return Ur(m, t.controller.floors.value) !== null;
    }
    function p(m) {
      t.controller.mobileTab.value = t.controller.viewMode.value === "diff" ? "content" : "files", t.controller.selectVersion(m.id);
    }
    async function f(m) {
      if (r.value !== m.id) {
        if (d(m)) {
          t.controller.mobileTab.value = "content", await t.controller.compareWithParent(m.id);
          return;
        }
        if (typeof t.controller.loadParentVersion == "function") {
          r.value = m.id;
          try {
            const S = await t.controller.loadParentVersion(m.id);
            S.kind === "found" ? (t.controller.mobileTab.value = "content", await t.controller.compareWithParent(m.id)) : S.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : S.kind === "unavailable" ? t.controller.showToast(n("versions.parentUnavailable")) : S.kind === "root" && t.controller.showToast(n("versions.noParent"));
          } finally {
            r.value === m.id && (r.value = null);
          }
          return;
        }
        t.controller.mobileTab.value = "content", await t.controller.compareWithParent(m.id);
      }
    }
    async function x() {
      const m = t.controller.selectedVersionId.value ?? "__selected__";
      if (!r.value) {
        r.value = m;
        try {
          const S = await t.controller.loadParentVersion();
          S.kind === "found" ? t.controller.viewMode.value === "diff" && await t.controller.compareWithParent() : S.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : S.kind === "unavailable" && t.controller.showToast(n("versions.parentUnavailable"));
        } finally {
          r.value === m && (r.value = null);
        }
      }
    }
    function b(m) {
      return m.activeVersion ?? m.swipes[0] ?? null;
    }
    return (m, S) => (C(), E("aside", Qx, [
      c("div", Xx, [
        c("span", Jx, [
          oe(we, {
            name: "layers",
            size: 13
          }),
          c("span", null, h(y(n)("versions.title")), 1)
        ]),
        c("span", Zx, h(e.controller.floors.value.length), 1)
      ]),
      c("div", eS, [
        e.controller.hasColdSwipesAny.value ? (C(), E("div", tS, h(y(n)("versions.coldSwipeHint")), 1)) : X("", !0),
        e.controller.selectedVersion.value && e.controller.parentResolution?.value.kind === "not_loaded" ? (C(), E("div", nS, [
          c("span", null, h(y(n)("versions.parentNotLoaded")), 1),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn ttpr-load-parent-btn",
            disabled: r.value !== null || e.controller.loadingEarlier.value,
            onClick: x
          }, h(r.value !== null ? y(n)("versions.loadingEarlier") : y(n)("versions.loadParent")), 9, sS)
        ])) : e.controller.selectedVersion.value && e.controller.parentResolution?.value.kind === "unavailable" ? (C(), E("div", rS, h(y(n)("versions.parentUnavailable")), 1)) : X("", !0),
        (C(!0), E(ee, null, Re(e.controller.floors.value, (k) => (C(), E("div", {
          key: l(k),
          class: "ttpr-floor-group"
        }, [
          b(k) ? (C(), E("div", {
            key: 0,
            class: me(["ttpr-version-row", {
              "is-selected": o(b(k)),
              "is-compare-base": u(b(k)) === "base",
              "is-compare-target": u(b(k)) === "target"
            }]),
            role: "button",
            tabindex: "0",
            onClick: (_) => p(b(k)),
            onKeydown: [
              Dn(Dt((_) => p(b(k)), ["self", "prevent"]), ["enter"]),
              Dn(Dt((_) => p(b(k)), ["self", "prevent"]), ["space"])
            ]
          }, [
            c("div", aS, [
              c("span", iS, h(y(n)("versions.floor", { n: k.messageIndex })), 1),
              c("div", oS, [
                b(k).id === e.controller.latestStableVersionId.value ? (C(), E("span", cS, h(y(n)("versions.latest")), 1)) : X("", !0),
                u(b(k)) === "base" ? (C(), E("span", uS, " BASE ")) : u(b(k)) === "target" ? (C(), E("span", dS, " NEW ")) : X("", !0)
              ])
            ]),
            k.previewSnippet ? (C(), E("div", fS, h(k.previewSnippet), 1)) : X("", !0),
            c("div", pS, [
              c("span", {
                class: me(["ttpr-change-tag", { "has-changes": b(k).changeCount > 0 }])
              }, h(b(k).changeCount > 0 ? y(n)("versions.changes", { n: b(k).changeCount }) : y(n)("versions.noChanges")), 3),
              b(k).baseStateId ? (C(), E("button", {
                key: 0,
                type: "button",
                class: "ttpr-compare-quick",
                title: y(n)("versions.compareParent"),
                disabled: r.value === b(k).id,
                onClick: Dt((_) => f(b(k)), ["stop"]),
                onKeydown: S[0] || (S[0] = Dn(Dt(() => {
                }, ["stop"]), ["enter"]))
              }, [
                oe(we, {
                  name: "diff",
                  size: 12
                }),
                c("span", null, h(y(n)("reader.modeDiff")), 1)
              ], 40, hS)) : X("", !0)
            ])
          ], 42, lS)) : X("", !0),
          k.swipes.length > 1 ? (C(), E("div", mS, [
            c("button", {
              type: "button",
              class: "ttpr-swipe-toggle",
              onClick: (_) => i(k)
            }, [
              oe(we, {
                name: a(k) ? "chevron-down" : "chevron-right",
                size: 12
              }, null, 8, ["name"]),
              c("span", null, h(a(k) ? y(n)("versions.hideSwipes") : y(n)("versions.moreSwipes", { n: k.swipes.length })), 1)
            ], 8, gS),
            a(k) ? (C(), E("div", vS, [
              (C(!0), E(ee, null, Re(k.swipes, (_) => (C(), E("div", {
                key: _.id,
                class: me(["ttpr-swipe-item", {
                  "is-selected": o(_),
                  "is-compare-base": u(_) === "base",
                  "is-compare-target": u(_) === "target"
                }]),
                role: "button",
                tabindex: "0",
                onClick: (g) => p(_),
                onKeydown: [
                  Dn(Dt((g) => p(_), ["self", "prevent"]), ["enter"]),
                  Dn(Dt((g) => p(_), ["self", "prevent"]), ["space"])
                ]
              }, [
                c("div", yS, [
                  c("span", wS, h(y(n)("versions.swipe", { n: _.swipeIndex })), 1),
                  _.isActiveSwipe ? (C(), E("span", kS, h(y(n)("versions.activeSwipe")), 1)) : X("", !0),
                  c("span", _S, h(y(zi)(_.stateId, 6)), 1)
                ]),
                c("div", xS, [
                  c("span", {
                    class: me(["ttpr-change-tag", { "has-changes": _.changeCount > 0 }])
                  }, h(_.changeCount > 0 ? y(n)("versions.changes", { n: _.changeCount }) : y(n)("versions.noChanges")), 3),
                  _.baseStateId ? (C(), E("button", {
                    key: 0,
                    type: "button",
                    class: "ttpr-compare-quick",
                    disabled: r.value === _.id,
                    onClick: Dt((g) => f(_), ["stop"]),
                    onKeydown: S[1] || (S[1] = Dn(Dt(() => {
                    }, ["stop"]), ["enter"]))
                  }, [
                    oe(we, {
                      name: "diff",
                      size: 11
                    }),
                    c("span", null, h(y(n)("reader.modeDiff")), 1)
                  ], 40, SS)) : X("", !0)
                ])
              ], 42, bS))), 128))
            ])) : X("", !0)
          ])) : X("", !0)
        ]))), 128)),
        c("div", TS, [
          e.controller.hasMoreHistory.value ? (C(), E("button", {
            key: 0,
            type: "button",
            class: "ttpr-btn ttpr-btn-block",
            disabled: e.controller.loadingEarlier.value,
            onClick: S[2] || (S[2] = (k) => e.controller.loadEarlierFloors())
          }, h(e.controller.loadingEarlier.value ? y(n)("versions.loadingEarlier") : y(n)("versions.loadEarlier")), 9, CS)) : e.controller.floors.value.length > 0 ? (C(), E("div", ES, h(y(n)("versions.allLoaded")), 1)) : X("", !0)
        ])
      ])
    ]));
  }
}), AS = ["aria-label"], MS = { class: "ttpr-header" }, RS = { class: "ttpr-header-left" }, $S = ["title"], LS = {
  class: "ttpr-brand-mark",
  "aria-hidden": "true"
}, PS = { class: "ttpr-breadcrumb" }, OS = { class: "ttpr-brand-name" }, NS = { class: "ttpr-crumb-file" }, DS = { class: "ttpr-crumb-floor" }, FS = ["title"], US = ["title"], BS = { class: "ttpr-mono" }, HS = {
  key: 0,
  class: "ttpr-popover ttpr-meta-popover"
}, zS = { class: "ttpr-popover-title" }, KS = { class: "ttpr-meta-dl" }, qS = { class: "ttpr-mono" }, VS = { class: "ttpr-mono" }, WS = { class: "ttpr-mono" }, jS = { class: "ttpr-header-center" }, GS = { class: "ttpr-segmented" }, YS = { class: "ttpr-header-right" }, QS = ["title"], XS = { class: "ttpr-appearance-label" }, JS = ["title", "disabled"], ZS = ["title"], eT = {
  key: 0,
  class: "ttpr-banner is-running"
}, tT = {
  key: 1,
  class: "ttpr-banner is-new"
}, nT = { class: "ttpr-banner-actions" }, sT = {
  key: 2,
  class: "ttpr-banner is-error",
  role: "alert"
}, rT = { class: "ttpr-banner-actions" }, lT = ["disabled"], aT = {
  key: 3,
  class: "ttpr-mobile-tabs"
}, iT = { class: "ttpr-body" }, oT = {
  key: 1,
  class: "ttpr-empty-state"
}, cT = {
  key: 2,
  class: "ttpr-empty-state"
}, uT = {
  key: 3,
  class: "ttpr-empty-state"
}, dT = {
  key: 4,
  class: "ttpr-empty-state ttpr-error-text"
}, fT = {
  key: 5,
  class: "ttpr-empty-state"
}, pT = { class: "ttpr-empty-title" }, hT = { class: "ttpr-dim ttpr-empty-sub" }, mT = {
  key: 0,
  class: "ttpr-dim ttpr-small-text"
}, gT = ["disabled"], vT = ["data-mobile-tab"], bT = { class: "ttpr-content-pane" }, yT = { class: "ttpr-footer" }, wT = { class: "ttpr-dim" }, kT = {
  key: 0,
  class: "ttpr-toast"
}, _T = /* @__PURE__ */ ut({
  __name: "ReaderModal",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = Zr(tl, null), r = /* @__PURE__ */ te("reader"), l = /* @__PURE__ */ te(!1), a = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te(!1), u = /* @__PURE__ */ te(null), d = /* @__PURE__ */ te(null), p = /* @__PURE__ */ te(null);
    let f = null;
    const x = de(() => t.controller.selectedVersion.value), b = de(
      () => Xr.find((ne) => ne.id === t.settings.state.theme) ?? Xr[0]
    ), m = de(
      () => n(`appearance.theme.${b.value.id}`)
    ), S = de(() => {
      const ne = t.controller.selectedFilePath.value;
      return ne ? ne.startsWith("persist/") ? ne.slice(8) : ne : "";
    }), k = de(() => t.controller.floors.value.length === 0 ? null : t.controller.refreshError?.value || t.controller.globalError.value || null), _ = de(
      () => i.value ? null : k.value
    );
    Jt(
      [k, () => t.controller.loading.value],
      ([ne, K]) => {
        (K || ne !== null) && (i.value = !1);
      }
    ), Jt(
      () => t.controller.floors.value.length,
      (ne) => {
        ne > 0 && (o.value = !1);
      }
    );
    function g(ne) {
      const K = [
        "button:not([disabled])",
        "[href]",
        "input:not([disabled])",
        "select:not([disabled])",
        "textarea:not([disabled])",
        '[tabindex]:not([tabindex="-1"])'
      ].join(",");
      return Array.from(ne.querySelectorAll(K)).filter(
        (ye) => !ye.hasAttribute("hidden") && ye.getAttribute("aria-hidden") !== "true"
      );
    }
    function T() {
      const ne = u.value;
      ne && (ne.contains(document.activeElement) || ne.focus({ preventScroll: !0 }));
    }
    Jt(
      () => t.controller.isOpen.value,
      (ne, K) => {
        if (ne) {
          const ye = document.activeElement;
          ye instanceof HTMLElement && (!u.value || !u.value.contains(ye)) && (f = ye);
        } else
          l.value = !1, a.value = !1, o.value = !1, K && (r.value = "reader");
      }
    ), Jt(
      () => t.controller.isOpen.value,
      (ne) => {
        if (ne)
          T();
        else {
          const K = f;
          f = null, K && K.isConnected && K.focus({ preventScroll: !0 });
        }
      },
      { flush: "post" }
    );
    function A(ne) {
      r.value = "reader", t.controller.setViewMode(ne);
    }
    function w() {
      s && (r.value = "recall", a.value = !1);
    }
    function I() {
      if (r.value === "recall" && s) {
        s.refreshIndexStats();
        return;
      }
      t.controller.refresh({ force: !0 });
    }
    function R() {
      s && (r.value = "recall", a.value = !1, t.controller.isOpen.value || t.controller.open());
    }
    function D() {
      t.settings.update({ focusMode: !t.settings.state.focusMode });
    }
    function V() {
      l.value = !l.value, l.value && (a.value = !1);
    }
    function H() {
      a.value = !a.value, a.value && (l.value = !1);
    }
    async function ie() {
      o.value = !0, await t.controller.loadEarlierFloors();
    }
    function re(ne) {
      if (t.controller.isOpen.value) {
        if (ne.key === "Escape") {
          ne.preventDefault(), ne.stopPropagation(), ne.stopImmediatePropagation?.(), l.value ? l.value = !1 : a.value ? a.value = !1 : t.controller.close();
          return;
        }
        if (ne.key === "Tab" && u.value) {
          const K = g(u.value);
          if (K.length === 0) {
            ne.preventDefault(), u.value.focus({ preventScroll: !0 });
            return;
          }
          const ye = K[0], pe = K[K.length - 1], $e = document.activeElement;
          ne.shiftKey ? (!$e || $e === ye || $e === u.value || !u.value.contains($e)) && (ne.preventDefault(), pe.focus({ preventScroll: !0 })) : (!$e || $e === pe || !u.value.contains($e)) && (ne.preventDefault(), ye.focus({ preventScroll: !0 }));
        }
      }
    }
    function ge(ne) {
      const K = ne.target;
      l.value && d.value && K && !d.value.contains(K) && (l.value = !1), a.value && p.value && K && !p.value.contains(K) && (a.value = !1);
    }
    return el(() => {
      if (window.addEventListener("keydown", re, !0), window.addEventListener("ttpr:open-recall-console", R), document.addEventListener("pointerdown", ge), t.controller.isOpen.value) {
        const ne = document.activeElement;
        ne instanceof HTMLElement && (!u.value || !u.value.contains(ne)) && (f = ne), T();
      }
    }), ia(() => {
      window.removeEventListener("keydown", re, !0), window.removeEventListener("ttpr:open-recall-console", R), document.removeEventListener("pointerdown", ge), f = null;
    }), (ne, K) => e.controller.isOpen.value ? (C(), E("div", {
      key: 0,
      class: "ttpr-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": y(n)("app.title"),
      onClick: K[13] || (K[13] = Dt((ye) => e.controller.close(), ["self"]))
    }, [
      c("div", {
        ref_key: "modalEl",
        ref: u,
        class: "ttpr-modal",
        tabindex: "-1"
      }, [
        c("header", MS, [
          c("div", RS, [
            r.value === "reader" && e.controller.floors.value.length > 0 ? (C(), E("button", {
              key: 0,
              type: "button",
              class: me(["ttpr-ghost-icon-btn ttpr-focus-toggle", { "is-active": e.settings.state.focusMode }]),
              title: e.settings.state.focusMode ? y(n)("appearance.focusExit") : y(n)("appearance.focusEnter"),
              onClick: D
            }, [
              oe(we, {
                name: "panel-left",
                size: 16
              })
            ], 10, $S)) : X("", !0),
            c("span", LS, [
              oe(we, {
                name: r.value === "recall" ? "sparkles" : "book",
                size: 16
              }, null, 8, ["name"])
            ]),
            c("div", PS, [
              c("span", OS, h(y(n)("app.title")), 1),
              r.value === "recall" ? (C(), E(ee, { key: 0 }, [
                K[14] || (K[14] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                c("span", NS, h(y(n)("recall.navTab")), 1)
              ], 64)) : x.value ? (C(), E(ee, { key: 1 }, [
                K[16] || (K[16] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                c("span", DS, h(y(n)("versions.floor", { n: x.value.messageIndex })), 1),
                S.value ? (C(), E(ee, { key: 0 }, [
                  K[15] || (K[15] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                  c("span", {
                    class: "ttpr-crumb-file",
                    title: e.controller.selectedFilePath.value ?? ""
                  }, h(S.value), 9, FS)
                ], 64)) : X("", !0)
              ], 64)) : X("", !0)
            ]),
            r.value === "reader" && x.value ? (C(), E("div", {
              key: 1,
              ref_key: "metaWrapEl",
              ref: p,
              class: "ttpr-popover-anchor"
            }, [
              c("button", {
                type: "button",
                class: me(["ttpr-meta-trigger", { "is-active": a.value }]),
                title: y(n)("appearance.metaDetails"),
                onClick: H
              }, [
                oe(we, {
                  name: "info",
                  size: 13
                }),
                c("span", BS, h(y(zi)(x.value.stateId, 7)), 1)
              ], 10, US),
              a.value ? (C(), E("div", HS, [
                c("div", zS, h(y(n)("appearance.metaDetails")), 1),
                c("dl", KS, [
                  c("dt", null, h(y(n)("versions.floor", { n: x.value.messageIndex })), 1),
                  c("dd", null, h(y(n)("versions.swipe", { n: x.value.swipeIndex })), 1),
                  c("dt", null, h(y(n)("meta.stateId")), 1),
                  c("dd", qS, h(x.value.stateId), 1),
                  c("dt", null, h(y(n)("meta.baseId")), 1),
                  c("dd", VS, h(x.value.baseStateId ?? y(n)("meta.rootState")), 1),
                  c("dt", null, h(y(n)("meta.runId")), 1),
                  c("dd", WS, h(x.value.runId), 1),
                  c("dt", null, h(y(n)("meta.changeCount")), 1),
                  c("dd", null, h(x.value.changeCount), 1)
                ])
              ])) : X("", !0)
            ], 512)) : X("", !0)
          ]),
          c("div", jS, [
            c("div", GS, [
              c("button", {
                type: "button",
                class: me(["ttpr-seg-btn", { "is-active": r.value === "reader" && e.controller.viewMode.value === "rendered" }]),
                onClick: K[0] || (K[0] = (ye) => A("rendered"))
              }, [
                oe(we, {
                  name: "eye",
                  size: 13
                }),
                c("span", null, h(y(n)("reader.modeRendered")), 1)
              ], 2),
              c("button", {
                type: "button",
                class: me(["ttpr-seg-btn", { "is-active": r.value === "reader" && e.controller.viewMode.value === "raw" }]),
                onClick: K[1] || (K[1] = (ye) => A("raw"))
              }, [
                oe(we, {
                  name: "code",
                  size: 13
                }),
                c("span", null, h(y(n)("reader.modeRaw")), 1)
              ], 2),
              c("button", {
                type: "button",
                class: me(["ttpr-seg-btn", { "is-active": r.value === "reader" && e.controller.viewMode.value === "diff" }]),
                onClick: K[2] || (K[2] = (ye) => A("diff"))
              }, [
                oe(we, {
                  name: "diff",
                  size: 13
                }),
                c("span", null, h(y(n)("reader.modeDiff")), 1)
              ], 2),
              y(s) ? (C(), E("button", {
                key: 0,
                type: "button",
                class: me(["ttpr-seg-btn ttpr-seg-recall-btn", { "is-active": r.value === "recall" }]),
                onClick: w
              }, [
                oe(we, {
                  name: "sparkles",
                  size: 13
                }),
                c("span", null, h(y(n)("recall.navTab")), 1)
              ], 2)) : X("", !0)
            ])
          ]),
          c("div", YS, [
            c("div", {
              ref_key: "appearanceWrapEl",
              ref: d,
              class: "ttpr-popover-anchor"
            }, [
              c("button", {
                type: "button",
                class: me(["ttpr-appearance-btn", { "is-active": l.value }]),
                title: y(n)("appearance.title"),
                onClick: V
              }, [
                c("span", {
                  class: "ttpr-theme-dot",
                  style: _t({
                    background: b.value.swatches.canvas,
                    borderColor: b.value.swatches.accent
                  })
                }, null, 4),
                c("span", XS, h(m.value), 1),
                oe(we, {
                  name: "chevron-down",
                  size: 12
                })
              ], 10, QS),
              l.value ? (C(), Bt(hg, {
                key: 0,
                settings: e.settings,
                onClose: K[3] || (K[3] = (ye) => l.value = !1)
              }, null, 8, ["settings"])) : X("", !0)
            ], 512),
            c("button", {
              type: "button",
              class: me(["ttpr-ghost-icon-btn", {
                "is-spinning": r.value === "recall" && y(s) ? y(s).indexStatsLoading.value : e.controller.loading.value
              }]),
              title: y(n)("app.refresh"),
              disabled: r.value === "recall" && y(s) ? y(s).indexStatsLoading.value : e.controller.loading.value,
              onClick: I
            }, [
              oe(we, {
                name: "refresh",
                size: 15
              })
            ], 10, JS),
            c("button", {
              type: "button",
              class: "ttpr-ghost-icon-btn",
              title: y(n)("app.close"),
              onClick: K[4] || (K[4] = (ye) => e.controller.close())
            }, [
              oe(we, {
                name: "close",
                size: 16
              })
            ], 8, ZS)
          ])
        ]),
        e.controller.isAgentRunning.value ? (C(), E("div", eT, [
          K[17] || (K[17] = c("span", { class: "ttpr-pulse-dot" }, null, -1)),
          c("span", null, h(y(n)("app.runningBanner")), 1)
        ])) : X("", !0),
        e.controller.hasNewVersionNotice.value ? (C(), E("div", tT, [
          c("span", null, h(y(n)("app.newVersionBanner")), 1),
          c("div", nT, [
            c("button", {
              type: "button",
              class: "ttpr-chip-btn is-accent",
              onClick: K[5] || (K[5] = (ye) => e.controller.switchToLatestVersion())
            }, h(y(n)("app.switchToLatest")), 1),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: K[6] || (K[6] = (ye) => e.controller.dismissNewVersionNotice())
            }, h(y(n)("app.dismiss")), 1)
          ])
        ])) : X("", !0),
        _.value ? (C(), E("div", sT, [
          c("span", null, h(y(n)("app.refreshFailed", { message: _.value })), 1),
          c("div", rT, [
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              disabled: e.controller.loading.value,
              onClick: K[7] || (K[7] = (ye) => e.controller.refresh({ force: !0 }))
            }, h(y(n)("app.refresh")), 9, lT),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: K[8] || (K[8] = (ye) => i.value = !0)
            }, h(y(n)("app.dismiss")), 1)
          ])
        ])) : X("", !0),
        r.value === "reader" && e.controller.floors.value.length > 0 ? (C(), E("nav", aT, [
          c("button", {
            type: "button",
            class: me(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "versions" }]),
            onClick: K[9] || (K[9] = (ye) => e.controller.mobileTab.value = "versions")
          }, h(y(n)("mobile.tabVersions")) + " (" + h(e.controller.floors.value.length) + ") ", 3),
          c("button", {
            type: "button",
            class: me(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "files" }]),
            onClick: K[10] || (K[10] = (ye) => e.controller.mobileTab.value = "files")
          }, h(y(n)("mobile.tabFiles")), 3),
          c("button", {
            type: "button",
            class: me(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "content" }]),
            onClick: K[11] || (K[11] = (ye) => e.controller.mobileTab.value = "content")
          }, h(y(n)("mobile.tabContent")), 3)
        ])) : X("", !0),
        c("div", iT, [
          r.value === "recall" && y(s) ? (C(), Bt(Yx, {
            key: 0,
            "recall-ui": y(s)
          }, null, 8, ["recall-ui"])) : e.controller.hostAvailable.value ? !e.controller.hasChat.value && !e.controller.loading.value ? (C(), E("div", cT, h(y(n)("app.noChat")), 1)) : e.controller.loading.value && e.controller.floors.value.length === 0 ? (C(), E("div", uT, h(y(n)("app.loading")), 1)) : e.controller.globalError.value && e.controller.floors.value.length === 0 ? (C(), E("div", dT, [
            c("p", null, h(e.controller.globalError.value), 1),
            c("button", {
              type: "button",
              class: "ttpr-btn",
              onClick: K[12] || (K[12] = (ye) => e.controller.refresh({ force: !0 }))
            }, h(y(n)("app.refresh")), 1)
          ])) : e.controller.floors.value.length === 0 ? (C(), E("div", fT, [
            oe(we, {
              name: "book",
              size: 28,
              class: "ttpr-empty-icon"
            }),
            c("p", pT, h(y(n)("app.emptyVersions")), 1),
            c("p", hT, h(y(n)("app.emptyVersionsHint")), 1),
            o.value && !e.controller.hasMoreHistory.value && !e.controller.loadingEarlier.value ? (C(), E("p", mT, h(y(n)("reader.loadEarlierEmpty")), 1)) : X("", !0),
            e.controller.hasMoreHistory.value ? (C(), E("button", {
              key: 1,
              type: "button",
              class: "ttpr-btn ttpr-empty-load-btn",
              disabled: e.controller.loadingEarlier.value,
              onClick: ie
            }, h(e.controller.loadingEarlier.value ? y(n)("versions.loadingEarlier") : y(n)("versions.loadEarlier")), 9, gT)) : X("", !0)
          ])) : (C(), E("div", {
            key: 6,
            class: me(["ttpr-workspace", { "is-focus": e.settings.state.focusMode }]),
            "data-mobile-tab": e.controller.mobileTab.value
          }, [
            oe(IS, { controller: e.controller }, null, 8, ["controller"]),
            oe(Xb, { controller: e.controller }, null, 8, ["controller"]),
            c("main", bT, [
              e.controller.viewMode.value === "diff" ? (C(), Bt(Iv, {
                key: 0,
                controller: e.controller
              }, null, 8, ["controller"])) : (C(), Bt(My, {
                key: 1,
                controller: e.controller,
                settings: e.settings
              }, null, 8, ["controller", "settings"]))
            ])
          ], 10, vT)) : (C(), E("div", oT, h(y(n)("app.noHost")), 1))
        ]),
        c("footer", yT, [
          c("span", wT, h(y(n)("app.pruneHint")), 1),
          e.controller.toastMessage.value ? (C(), E("span", kT, h(e.controller.toastMessage.value), 1)) : X("", !0)
        ])
      ], 512)
    ], 8, AS)) : X("", !0);
  }
}), xT = ["data-ttpr-theme", "data-ttpr-font", "data-ttpr-width"], ST = /* @__PURE__ */ ut({
  __name: "App",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, n = de(() => ({
      "--ttpr-reading-size": `${t.settings.state.fontSize}px`
    }));
    return (s, r) => (C(), E("div", {
      class: "ttpr-theme-scope",
      "data-ttpr-theme": e.settings.state.theme,
      "data-ttpr-font": e.settings.state.fontPairing,
      "data-ttpr-width": e.settings.state.readingWidth,
      style: _t(n.value)
    }, [
      oe(dm, {
        controller: e.controller,
        settings: e.settings,
        host: e.host
      }, null, 8, ["controller", "settings", "host"]),
      oe(_T, {
        controller: e.controller,
        settings: e.settings
      }, null, 8, ["controller", "settings"])
    ], 12, xT));
  }
}), TT = { class: "ttpr-settings-card inline-drawer" }, CT = { class: "inline-drawer-content ttpr-settings-body" }, ET = { class: "ttpr-setting-row" }, IT = { class: "ttpr-setting-field" }, AT = ["value"], MT = ["value"], RT = { class: "ttpr-setting-field" }, $T = ["value"], LT = { value: "theme" }, PT = { value: "editorial" }, OT = { value: "serif" }, NT = { value: "sans" }, DT = { value: "system" }, FT = { value: "host" }, UT = { class: "ttpr-setting-check" }, BT = ["checked"], HT = { class: "ttpr-setting-hint" }, zT = { class: "ttpr-setting-row" }, KT = { class: "ttpr-setting-field" }, qT = ["value"], VT = { value: "gfm" }, WT = { value: "legacy" }, jT = { class: "ttpr-setting-hint" }, GT = { class: "ttpr-setting-field" }, YT = ["value"], QT = { value: "unified" }, XT = { value: "split" }, JT = { class: "ttpr-setting-field" }, ZT = ["value"], eC = {
  key: 0,
  class: "ttpr-recall-settings-section"
}, tC = { class: "ttpr-recall-panel-head" }, nC = { class: "ttpr-recall-panel-title" }, sC = { class: "ttpr-setting-check" }, rC = ["checked"], lC = { class: "ttpr-setting-hint ttpr-recall-panel-coverage" }, aC = { class: "ttpr-setting-row" }, iC = { class: "ttpr-setting-hint" }, oC = { class: "ttpr-setting-hint ttpr-setting-storage-note" }, cC = /* @__PURE__ */ ut({
  __name: "ExtensionSettingsPanel",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = vt(), s = Zr(tl, null), r = /* @__PURE__ */ te(!1), l = de(() => {
      const m = s?.indexStats.value;
      return m ? n("recall.panelIndexSummary", {
        indexed: m.indexedUnique,
        total: m.uniqueEntries
      }) : n("recall.panelIndexEmpty");
    });
    function a(m) {
      if (!s) return;
      const S = m.target.checked;
      s.updateSettings({ enabled: S });
    }
    function i() {
      s && s.openConsole();
    }
    function o(m) {
      return n(`appearance.theme.${m}`);
    }
    function u(m) {
      const S = m.target.checked;
      t.settings.update({ showFloatingBubble: S });
    }
    function d(m) {
      const S = m.target.value;
      t.settings.update({ theme: S });
    }
    function p(m) {
      const S = m.target.value;
      t.settings.update({ fontPairing: S });
    }
    function f(m) {
      const S = m.target.value;
      t.settings.update({ markdownRenderer: S });
    }
    function x(m) {
      const S = m.target.value;
      t.controller.setDiffLayout(S);
    }
    function b(m) {
      const S = Number(m.target.value);
      Number.isFinite(S) && (t.settings.update({ defaultFloorLimit: S }), (t.controller.isOpen.value || t.controller.floors.value.length > 0) && t.controller.refresh({ resetWindow: !0 }));
    }
    return (m, S) => (C(), E("div", TT, [
      c("div", {
        class: "inline-drawer-toggle inline-drawer-header ttpr-settings-header",
        role: "button",
        tabindex: "0",
        onClick: S[0] || (S[0] = (k) => r.value = !r.value),
        onKeydown: S[1] || (S[1] = Dn(Dt((k) => r.value = !r.value, ["prevent"]), ["enter"]))
      }, [
        c("b", null, h(y(n)("settings.title")), 1),
        c("div", {
          class: me(["inline-drawer-icon fa-solid interactable", r.value ? "fa-circle-chevron-up up" : "fa-circle-chevron-down down"])
        }, null, 2)
      ], 32),
      kt(c("div", CT, [
        c("div", ET, [
          c("button", {
            type: "button",
            class: "menu_button ttpr-settings-open-btn",
            onClick: S[2] || (S[2] = (k) => e.controller.open())
          }, h(y(n)("settings.openReader")), 1)
        ]),
        c("div", IT, [
          c("label", null, h(y(n)("appearance.themes")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.theme,
            onChange: d
          }, [
            (C(!0), E(ee, null, Re(y(Xr), (k) => (C(), E("option", {
              key: k.id,
              value: k.id
            }, h(o(k.id)), 9, MT))), 128))
          ], 40, AT)
        ]),
        c("div", RT, [
          c("label", null, h(y(n)("appearance.fontPairing")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.fontPairing,
            onChange: p
          }, [
            c("option", LT, h(y(n)("appearance.font.theme")), 1),
            c("option", PT, h(y(n)("appearance.font.editorial")), 1),
            c("option", OT, h(y(n)("appearance.font.serif")), 1),
            c("option", NT, h(y(n)("appearance.font.sans")), 1),
            c("option", DT, h(y(n)("appearance.font.system")), 1),
            c("option", FT, h(y(n)("appearance.font.host")), 1)
          ], 40, $T)
        ]),
        c("label", UT, [
          c("input", {
            type: "checkbox",
            checked: e.settings.state.showFloatingBubble,
            onChange: u
          }, null, 40, BT),
          c("span", null, h(y(n)("settings.showBubble")), 1)
        ]),
        c("div", HT, h(y(n)("settings.showBubbleHint")), 1),
        c("div", zT, [
          c("button", {
            type: "button",
            class: "menu_button ttpr-settings-secondary-btn",
            onClick: S[3] || (S[3] = (k) => e.settings.resetBubblePosition())
          }, h(y(n)("settings.resetBubblePos")), 1)
        ]),
        c("div", KT, [
          c("label", null, h(y(n)("settings.renderer")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.markdownRenderer,
            onChange: f
          }, [
            c("option", VT, h(y(n)("settings.rendererGfm")), 1),
            c("option", WT, h(y(n)("settings.rendererLegacy")), 1)
          ], 40, qT),
          c("div", jT, h(y(n)("settings.rendererHint")), 1)
        ]),
        c("div", GT, [
          c("label", null, h(y(n)("settings.defaultDiffLayout")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.defaultDiffLayout,
            onChange: x
          }, [
            c("option", QT, h(y(n)("diff.unified")), 1),
            c("option", XT, h(y(n)("diff.split")), 1)
          ], 40, YT)
        ]),
        c("div", JT, [
          c("label", null, h(y(n)("settings.defaultFloors")), 1),
          c("input", {
            type: "number",
            class: "text_pole",
            min: "5",
            max: "50",
            value: e.settings.state.defaultFloorLimit,
            onChange: b
          }, null, 40, ZT)
        ]),
        y(s) ? (C(), E("div", eC, [
          c("div", tC, [
            c("strong", nC, h(y(n)("recall.panelTitle")), 1),
            c("span", {
              class: me(["ttpr-recall-panel-badge", y(s).toolRegistered.value ? "is-ready" : "is-off"])
            }, h(y(s).toolRegistered.value ? y(n)("recall.panelToolReady") : y(n)("recall.panelToolOff")), 3)
          ]),
          c("label", sC, [
            c("input", {
              type: "checkbox",
              class: "ttpr-recall-master-toggle",
              checked: y(s).settings.enabled,
              onChange: a
            }, null, 40, rC),
            c("span", null, h(y(n)("recall.panelEnable")), 1)
          ]),
          c("div", lC, h(l.value), 1),
          c("div", aC, [
            c("button", {
              type: "button",
              class: "menu_button ttpr-settings-open-btn ttpr-settings-recall-btn",
              onClick: i
            }, h(y(n)("recall.openConsole")), 1)
          ]),
          c("div", iC, h(y(n)("recall.panelHint")), 1)
        ])) : X("", !0),
        c("div", oC, h(y(n)("settings.storageHint")), 1)
      ], 512), [
        [Rh, r.value]
      ])
    ]));
  }
});
/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */
function yc(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function uC(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
  if (n != null) {
    var s, r, l, a, i = [], o = !0, u = !1;
    try {
      if (l = (n = n.call(e)).next, t !== 0) for (; !(o = (s = l.call(n)).done) && (i.push(s.value), i.length !== t); o = !0) ;
    } catch (d) {
      u = !0, r = d;
    } finally {
      try {
        if (!o && n.return != null && (a = n.return(), Object(a) !== a)) return;
      } finally {
        if (u) throw r;
      }
    }
    return i;
  }
}
function dC() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function fC(e, t) {
  return uC(e, t) || pC(e, t) || dC();
}
function pC(e, t) {
  if (e) {
    if (typeof e == "string") return yc(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? yc(e, t) : void 0;
  }
}
const tf = Object.entries, hC = Object.keys, wc = Object.setPrototypeOf, mC = Object.isFrozen, nf = Object.getPrototypeOf, sf = Object.getOwnPropertyDescriptor;
let it = Object.freeze, Je = Object.seal, ns = Object.create, rf = typeof Reflect < "u" && Reflect, Yl = rf.apply, vi = rf.construct;
it || (it = function(t) {
  return t;
});
Je || (Je = function(t) {
  return t;
});
Yl || (Yl = function(t, n) {
  for (var s = arguments.length, r = new Array(s > 2 ? s - 2 : 0), l = 2; l < s; l++) r[l - 2] = arguments[l];
  return t.apply(n, r);
});
vi || (vi = function(t) {
  for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) s[r - 1] = arguments[r];
  return new t(...s);
});
const St = je(Array.prototype.forEach), gC = je(Array.prototype.lastIndexOf), kc = je(Array.prototype.pop), yr = je(Array.prototype.push), _c = je(Array.prototype.slice), vC = je(Array.prototype.splice), Ws = Array.isArray, Ba = ao(Set), Ha = je(Set.prototype.add), wr = je(Set.prototype.has), bC = je(Set.prototype.delete), yC = ao(Map), xc = je(Map.prototype.get), Sc = je(Map.prototype.set), $n = je(String.prototype.toLowerCase), za = je(String.prototype.toString), wC = je(String.prototype.match), kr = je(String.prototype.replace), Ka = je(String.prototype.indexOf), kC = je(String.prototype.trim), _C = je(Number.prototype.toString), xC = je(Boolean.prototype.toString), Tc = typeof BigInt > "u" ? null : je(BigInt.prototype.toString), Cc = typeof Symbol > "u" ? null : je(Symbol.prototype.toString), wt = je(Object.prototype.hasOwnProperty), _r = je(Object.prototype.toString), SC = RegExp.prototype.test, rt = function(t, n) {
  return t instanceof RegExp && (t.lastIndex = 0), Yl(SC, t, [n]);
}, hn = ao(TypeError);
function je(e) {
  return function(t) {
    for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) s[r - 1] = arguments[r];
    return Yl(e, t, s);
  };
}
function ao(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++) n[s] = arguments[s];
    return vi(e, n);
  };
}
function Le(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : $n;
  if (wc && wc(e, null), !Ws(t)) return e;
  let s = t.length;
  for (; s--; ) {
    let r = t[s];
    if (typeof r == "string") {
      const l = n(r);
      l !== r && (mC(t) || (t[s] = l), r = l);
    }
    e[r] = !0;
  }
  return e;
}
function TC(e) {
  for (let t = 0; t < e.length; t++) wt(e, t) || (e[t] = null);
  return e;
}
function Ql(e) {
  const t = ns(null);
  for (const s of tf(e)) {
    var n = fC(s, 2);
    const r = n[0], l = n[1];
    wt(e, r) && (Ws(l) ? t[r] = TC(l) : l && typeof l == "object" && l.constructor === Object ? t[r] = Ql(l) : t[r] = l);
  }
  return t;
}
function Ar(e) {
  const t = ns(null), n = hC(e);
  let s = n.length;
  for (; s--; ) t[n[s]] = e[n[s]];
  return t;
}
function CC(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return _C(e);
    case "boolean":
      return xC(e);
    case "bigint":
      return Tc ? Tc(e) : "0";
    case "symbol":
      return Cc ? Cc(e) : "Symbol()";
    case "undefined":
      return _r(e);
    case "function":
    case "object": {
      if (e === null) return _r(e);
      const t = e, n = Yt(t, "toString");
      if (typeof n == "function") {
        const s = n(t);
        return typeof s == "string" ? s : _r(s);
      }
      return _r(e);
    }
    default:
      return _r(e);
  }
}
function Yt(e, t) {
  for (; e !== null; ) {
    const s = sf(e, t);
    if (s) {
      if (s.get) return je(s.get);
      if (typeof s.value == "function") return je(s.value);
    }
    e = nf(e);
  }
  function n() {
    return null;
  }
  return n;
}
function EC(e, t) {
  for (; e !== null; ) {
    const n = sf(e, t);
    if (n) return n.get ? je(n.get) : null;
    e = nf(e);
  }
  return null;
}
function IC(e) {
  if (!e) return !1;
  try {
    return rt(e, ""), !0;
  } catch {
    return !1;
  }
}
const Ec = it([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), qa = it([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Va = it([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), AC = it([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), Wa = it([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), MC = it([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), Ic = it(["#text"]), Ac = it([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), ja = it([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), Mc = it([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), Cl = it([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), RC = Je(/{{[\w\W]*|^[\w\W]*}}/g), $C = Je(/<%[\w\W]*|^[\w\W]*%>/g), LC = Je(/\${[\w\W]*/g), Rc = Je(/{{|}}|\${|<%|%>/), PC = Je(/[^\t\n\f\r ]/), $c = Je(/\u0000/g), OC = Je(/^data-[\-\w.\u00B7-\uFFFF]+$/), NC = Je(/^aria-[\-\w]+$/), Lc = Je(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), DC = Je(/^(?:\w+script|data):/i), FC = Je(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), UC = Je(/^html$/i), BC = Je(/^[a-z][.\w]*(-[.\w]+)+$/i), Ga = Je(/<[/\w!]/g), HC = Je(/<[/\w]/g), zC = Je(/<[/\w]|^-?>|--!?>|<!-$/g), KC = Je(/<\/no(script|embed|frames)/i), Pc = Je(/\/>/i), qC = Je(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), VC = Je(/^[\r\n\t ]+/), Ve = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, WC = it(Le({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), jC = it(Le({}, ["textarea", "title"])), GC = it(Le({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), YC = function() {
  return typeof window > "u" ? null : window;
}, QC = function(t, n) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let s = null;
  const r = "data-tt-policy-suffix";
  n && n.hasAttribute(r) && (s = n.getAttribute(r));
  const l = "dompurify" + (s ? "#" + s : "");
  try {
    return t.createPolicy(l, {
      createHTML(a) {
        return a;
      },
      createScriptURL(a) {
        return a;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + l + " could not be created."), null;
  }
}, Oc = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, Jn = function(t, n, s, r) {
  return wt(t, n) && Ws(t[n]) ? Le(r.base ? Ar(r.base) : {}, t[n], r.transform) : s;
}, Ya = function(t, n, s) {
  const r = wt(t, n) ? t[n] : void 0;
  return r && typeof r == "object" ? Ql(r) : s;
};
function lf() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : YC();
  const t = (le) => lf(le);
  if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== Ve.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const s = n, r = s.currentScript, l = e.HTMLTemplateElement, a = e.Node, i = e.Element, o = e.NodeFilter, u = e.DOMParser, d = e.MutationObserver, p = e.trustedTypes, f = i.prototype, x = Yt(f, "remove"), b = Yt(f, "removeChild"), m = Yt(f, "removeAttributeNode"), S = Yt(f, "nextSibling"), k = Yt(f, "childNodes"), _ = Yt(f, "parentNode"), g = Yt(f, "shadowRoot"), T = Yt(f, "attributes"), A = a && a.prototype ? Yt(a.prototype, "nodeType") : null, w = a && a.prototype ? Yt(a.prototype, "nodeName") : null, I = a && a.prototype ? Yt(a.prototype, "ownerDocument") : null, R = function(v) {
    return A ? A(v) : v.nodeType;
  }, D = function(v) {
    return w ? w(v) : v.nodeName;
  }, V = EC(f, "namespaceURI"), H = function(v) {
    return V ? V(v) : v.namespaceURI;
  }, ie = function(v) {
    return R(v) === Ve.element ? T(v) : null;
  };
  if (typeof l == "function") {
    const le = n.createElement("template");
    le.content && le.content.ownerDocument && (n = le.content.ownerDocument);
  }
  let re, ge = "", ne, K = !1, ye = 0;
  const pe = function() {
    if (ye > 0) throw hn('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, $e = function(v) {
    pe(), ye++;
    try {
      return re.createHTML(v);
    } finally {
      ye--;
    }
  }, nt = function(v) {
    return re && Ls ? $e(v) : v;
  }, ve = function(v) {
    pe(), ye++;
    try {
      return re.createScriptURL(v);
    } finally {
      ye--;
    }
  }, ue = function() {
    return K || (ne = QC(p, r), K = !0), ne;
  }, he = n, Ke = he.implementation, ze = he.createNodeIterator, Qe = he.createDocumentFragment, lt = he.getElementsByTagName, pt = s.importNode;
  let Me = Oc();
  t.isSupported = typeof tf == "function" && typeof _ == "function" && Ke && Ke.createHTMLDocument !== void 0;
  const Vt = RC, M = $C, $ = LC, L = OC, U = NC, O = DC, F = FC, z = BC;
  let Y = Lc, W = null;
  const q = Le({}, [
    ...Ec,
    ...qa,
    ...Va,
    ...Wa,
    ...Ic
  ]);
  let J = null;
  const Z = Le({}, [
    ...Ac,
    ...ja,
    ...Mc,
    ...Cl
  ]);
  let ae = null, be = null, Ce = null;
  const Ee = Object.seal(ns(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let Ae = !0, Ue = !0, Xe = !1, ht = !0, Be = !1, Ze = !0, Lt = !1, st = !1, ct = null, Pt = null, bt = !1, Wt = !1, $s = !1, Ls = !1, rl = !0, ll = !1;
  const al = "user-content-";
  let rr = !0, as = !1, Zt = null, Tn = null, Yn = !1, an = null;
  const il = Le({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let ol = null;
  const cl = Le({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let ul = null;
  const is = Le({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), os = "http://www.w3.org/1998/Math/MathML", Qn = "http://www.w3.org/2000/svg", At = "http://www.w3.org/1999/xhtml";
  let on = At, Cn = !1, lr = null;
  const ma = Le({}, [
    os,
    Qn,
    At
  ], za), dl = it(Le({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let ar = null;
  const ga = it(Le({}, ["annotation-xml"]));
  let ir = null;
  const fl = it(ns(null)), pl = Le({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Xn = null;
  const va = ["application/xhtml+xml", "text/html"], ba = "text/html";
  let N = null, G = null, Q = null;
  const se = n.createElement("form"), ce = function(v) {
    return v instanceof RegExp || v instanceof Function;
  }, ke = function() {
    let v = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!v || typeof v != "object") && (v = {}), v = Ql(v), Xn = va.indexOf(v.PARSER_MEDIA_TYPE) === -1 ? ba : v.PARSER_MEDIA_TYPE, N = Xn === "application/xhtml+xml" ? za : $n, W = Jn(v, "ALLOWED_TAGS", q, { transform: N }), J = Jn(v, "ALLOWED_ATTR", Z, { transform: N }), lr = Jn(v, "ALLOWED_NAMESPACES", ma, { transform: za }), ul = Jn(v, "ADD_URI_SAFE_ATTR", is, {
      transform: N,
      base: is
    }), ol = Jn(v, "ADD_DATA_URI_TAGS", cl, {
      transform: N,
      base: cl
    }), an = Jn(v, "FORBID_CONTENTS", il, { transform: N }), be = Jn(v, "FORBID_TAGS", ns(null), { transform: N }), Ce = Jn(v, "FORBID_ATTR", ns(null), { transform: N }), Yn = wt(v, "USE_PROFILES") ? v.USE_PROFILES && typeof v.USE_PROFILES == "object" ? Ql(v.USE_PROFILES) : v.USE_PROFILES : !1, Ae = v.ALLOW_ARIA_ATTR !== !1, Ue = v.ALLOW_DATA_ATTR !== !1, Xe = v.ALLOW_UNKNOWN_PROTOCOLS || !1, ht = v.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Be = v.SAFE_FOR_TEMPLATES || !1, Ze = v.SAFE_FOR_XML !== !1, Lt = v.WHOLE_DOCUMENT || !1, Wt = v.RETURN_DOM || !1, $s = v.RETURN_DOM_FRAGMENT || !1, Ls = v.RETURN_TRUSTED_TYPE || !1, bt = v.FORCE_BODY || !1, rl = v.SANITIZE_DOM !== !1, ll = v.SANITIZE_NAMED_PROPS || !1, rr = v.KEEP_CONTENT !== !1, as = v.IN_PLACE || !1, Y = IC(v.ALLOWED_URI_REGEXP) ? v.ALLOWED_URI_REGEXP : Lc, on = typeof v.NAMESPACE == "string" ? v.NAMESPACE : At, ar = Ya(v, "MATHML_TEXT_INTEGRATION_POINTS", dl), ir = Ya(v, "HTML_INTEGRATION_POINTS", ga);
    const P = Ya(v, "CUSTOM_ELEMENT_HANDLING", fl);
    if (ae = ns(null), wt(P, "tagNameCheck") && ce(P.tagNameCheck) && (ae.tagNameCheck = P.tagNameCheck), wt(P, "attributeNameCheck") && ce(P.attributeNameCheck) && (ae.attributeNameCheck = P.attributeNameCheck), wt(P, "allowCustomizedBuiltInElements") && typeof P.allowCustomizedBuiltInElements == "boolean" && (ae.allowCustomizedBuiltInElements = P.allowCustomizedBuiltInElements), Je(ae), Be && (Ue = !1), $s && (Wt = !0), Yn && ((wt(v, "ALLOWED_TAGS") || wt(v, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), W = Le({}, Ic), J = ns(null), Yn.html === !0 && (Le(W, Ec), Le(J, Ac)), Yn.svg === !0 && (Le(W, qa), Le(J, ja), Le(J, Cl)), Yn.svgFilters === !0 && (Le(W, Va), Le(J, ja), Le(J, Cl)), Yn.mathMl === !0 && (Le(W, Wa), Le(J, Mc), Le(J, Cl))), Ee.tagCheck = null, Ee.attributeCheck = null, wt(v, "ADD_TAGS") && (typeof v.ADD_TAGS == "function" ? Ee.tagCheck = v.ADD_TAGS : Ws(v.ADD_TAGS) && (W === q && (W = Ar(W)), Le(W, v.ADD_TAGS, N))), wt(v, "ADD_ATTR") && (typeof v.ADD_ATTR == "function" ? Ee.attributeCheck = v.ADD_ATTR : Ws(v.ADD_ATTR) && (J === Z && (J = Ar(J)), Le(J, v.ADD_ATTR, N))), wt(v, "ADD_FORBID_CONTENTS") && Ws(v.ADD_FORBID_CONTENTS) && (an === il && (an = Ar(an)), Le(an, v.ADD_FORBID_CONTENTS, N)), rr && (W["#text"] = !0), Lt && Le(W, [
      "html",
      "head",
      "body"
    ]), W.table && (W.tbody = !0, delete be.tbody), v.TRUSTED_TYPES_POLICY) {
      if (typeof v.TRUSTED_TYPES_POLICY.createHTML != "function") throw hn('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof v.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw hn('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const B = re;
      re = v.TRUSTED_TYPES_POLICY;
      try {
        ge = $e("");
      } catch (j) {
        throw re = B, j;
      }
    } else v.TRUSTED_TYPES_POLICY === null ? (re = void 0, ge = "") : (re === void 0 && (re = ue()), re && typeof ge == "string" && (ge = $e("")));
    G = it(v);
  }, Se = Le({}, [
    ...qa,
    ...Va,
    ...AC
  ]), Te = Le({}, [...Wa, ...MC]), et = function(v, P, B) {
    return P === At ? v === "svg" : P === os ? v === "svg" && (B === "annotation-xml" || ar[B]) : !!Se[v];
  }, jt = function(v, P, B) {
    return P === At ? v === "math" : P === Qn ? v === "math" && ir[B] : !!Te[v];
  }, mt = function(v, P, B) {
    return P === Qn && !ir[B] || P === os && !ar[B] ? !1 : !Te[v] && (pl[v] || !Se[v]);
  }, dt = function(v) {
    const P = H(v), B = $n(D(v)), j = _(v);
    let fe = on, _e = "template";
    return j && R(j) === Ve.element && (fe = H(j), _e = $n(D(j))), lr[P] ? P === Qn ? et(B, fe, _e) : P === os ? jt(B, fe, _e) : P === At ? mt(B, fe, _e) : Xn === "application/xhtml+xml" : !1;
  }, tt = function(v) {
    yr(t.removed, { element: v }), po(v);
    try {
      _(v).removeChild(v);
    } catch {
      if (x(v), !_(v)) throw hn("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, cn = function(v, P, B) {
    try {
      m(v, P);
    } catch {
      try {
        v.removeAttribute(B);
      } catch {
      }
    }
  }, Ps = function(v) {
    Gt(v);
    const P = k(v);
    P && St(_c(P), (B) => {
      try {
        b(v, B);
      } catch {
      }
    }), R(v) === Ve.element && or(v, !1);
  }, En = function(v, P, B) {
    if (!B) try {
      B = P.getAttributeNode(v);
    } catch {
      B = null;
    }
    if (yr(t.removed, {
      attribute: B || null,
      from: P
    }), B) cn(P, B, v);
    else try {
      P.removeAttribute(v);
    } catch {
    }
    if (v === "is")
      if (Wt || $s) try {
        tt(P);
      } catch {
      }
      else try {
        P.setAttribute(v, "");
      } catch {
      }
  }, or = function(v, P) {
    const B = T(v);
    if (B)
      for (let j = B.length - 1; j >= 0; --j) {
        const fe = B[j], _e = fe && fe.name;
        typeof _e == "string" && !(P && J[N(_e)]) && cn(v, fe, _e);
      }
  }, cs = function(v, P) {
    let B = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const j = [v];
    for (; j.length > 0; ) {
      const fe = j.pop();
      if (P(fe) === !1) continue;
      if (B && R(fe) === Ve.element) {
        const xe = g(fe);
        Os(xe) && j.push(xe);
      }
      const _e = k(fe);
      if (_e) for (let xe = _e.length - 1; xe >= 0; --xe) j.push(_e[xe]);
    }
  }, Gt = function(v) {
    cs(v, (P) => {
      R(P) === Ve.element && or(P, !0);
    });
  }, In = function(v) {
    const P = [];
    return cs(v, (B) => {
      P.push(B);
    }, !0), P;
  }, hl = function(v) {
    let P = null;
    return d && St(v, (B) => {
      R(B) === Ve.element && N(D(B)) === "selectedcontent" && (P = P || new d(() => {
      }), P.observe(B, { childList: !0 }));
    }), P;
  }, cr = function(v) {
    St(v.takeRecords(), (P) => {
      St(P.addedNodes, Gt), St(P.removedNodes, Gt);
    }), v.disconnect();
  }, fo = function(v, P) {
    const B = Ba();
    St(In(v), (j) => {
      R(j) === Ve.element && Ha(B, j);
    }), St(P, (j) => {
      R(j) === Ve.element && !wr(B, j) && or(j, !0);
    });
  }, us = function(v, P) {
    let B = !1;
    return St(t.removed, (j) => {
      j.element && (B = B || j.element === v, Gt(j.element));
    }), fo(v, P), B;
  }, Ot = function(v, P) {
    Ps(v), us(v, P);
  }, ur = 8, If = function(v, P) {
    const B = Zt;
    let j = null;
    const fe = () => (j || (j = Ba(), St(P, (_e) => {
      Ha(j, _e);
    })), j);
    for (let _e = 0; ; _e++) {
      const xe = In(v), qe = [v];
      let An = !1;
      if (St(xe, (dn) => {
        R(dn) === Ve.documentFragment ? yr(qe, dn) : !An && !wr(B, dn) && (An = wr(fe(), dn));
      }), !An) return;
      if (_e >= ur) throw hn("the tree kept changing during in-place sanitization; refusing to return it");
      St(qe, (dn, fn) => {
        Af(dn, fn > 0, v, fe());
      });
    }
  }, Af = function(v, P, B, j) {
    const fe = ml(v);
    let _e;
    for (; _e = fe.nextNode(); )
      !wr(j, _e) || wr(Zt, _e) || (P && un(Me.uponSanitizeShadowNode, _e, null), ka(_e, B));
  }, Mf = function(v) {
    if (!Zt) return;
    Ha(Zt, v);
    const P = xc(Tn, v);
    if (P !== void 0) {
      if (P >= ur) throw hn("the tree kept changing during in-place sanitization; refusing to return it");
      Sc(Tn, v, P + 1);
    }
  }, po = function(v) {
    Zt && (bC(Zt, v), xc(Tn, v) === void 0 && Sc(Tn, v, 0));
  }, ho = function(v, P) {
    return Ze ? v === "patchsrc" ? !0 : v === "for" && P !== "label" && P !== "output" : !1;
  }, Rf = function(v) {
    Ze && cs(v, (P) => {
      const B = R(P);
      if (B === Ve.processingInstruction || B === Ve.comment && rt(HC, P.data)) {
        try {
          x(P);
        } catch {
        }
        return !1;
      }
      if (B === Ve.element) {
        const j = P, fe = N(D(P));
        try {
          j.hasAttribute && j.hasAttribute("patchsrc") && j.removeAttribute("patchsrc"), j.hasAttribute && j.hasAttribute("for") && ho("for", fe) && j.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, mo = function(v) {
    let P = null, B = null;
    if (bt) v = "<remove></remove>" + v;
    else {
      const _e = wC(v, VC);
      B = _e && _e[0];
    }
    Xn === "application/xhtml+xml" && on === At && (v = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + v + "</body></html>");
    const j = re ? $e(v) : v;
    if (on === At) try {
      P = new u().parseFromString(j, Xn);
    } catch {
    }
    if (!P || !P.documentElement) {
      P = Ke.createDocument(on, "template", null);
      try {
        P.documentElement.innerHTML = Cn ? ge : j;
      } catch {
      }
    }
    const fe = P.body || P.documentElement;
    return v && B && fe.insertBefore(n.createTextNode(B), fe.childNodes[0] || null), on === At ? lt.call(P, Lt ? "html" : "body")[0] : Lt ? P.documentElement : fe;
  }, ml = function(v) {
    let P = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const B = I ? I(v) : v.ownerDocument;
    return ze.call(B || v, v, (P ? 0 : o.SHOW_ELEMENT) | o.SHOW_COMMENT | o.SHOW_TEXT | o.SHOW_PROCESSING_INSTRUCTION | o.SHOW_CDATA_SECTION, null);
  }, gl = function(v) {
    return v = kr(v, Vt, " "), v = kr(v, M, " "), v = kr(v, $, " "), v;
  }, ya = function(v) {
    var P;
    wa(v);
    const B = (P = v.querySelectorAll) === null || P === void 0 ? void 0 : P.call(v, "template");
    B && St(B, (j) => {
      Os(j.content) && ya(j.content);
    });
  }, $f = "table,tbody,thead,tfoot,tr,colgroup", Lf = Le({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), Pf = function(v) {
    var P;
    if (Xn === "application/xhtml+xml") return;
    const B = (P = v.querySelectorAll) === null || P === void 0 ? void 0 : P.call(v, $f);
    !B || B.length === 0 || St(B, (j) => {
      St(_c(k(j)), (fe) => {
        const _e = R(fe);
        if (!(_e === Ve.text ? rt(PC, fe.data) : _e === Ve.element && !Lf[$n(D(fe))])) return;
        let xe = j;
        for (; xe && $n(D(xe)) !== "table"; ) xe = xe === v ? null : _(xe);
        const qe = xe && xe !== v ? _(xe) : null;
        if (qe) try {
          qe.insertBefore(fe, xe);
        } catch {
        }
      });
    });
  }, wa = function(v) {
    Pf(v), v.normalize();
    const P = ml(v, !0);
    let B = null, j = P.nextNode();
    for (; j; ) {
      let fe = j.data;
      if (rt($c, fe) && (fe = kr(fe, $c, ""), j.data = fe), rt(Rc, fe) && (fe = gl(fe), j.data = fe), fe && R(j) === Ve.text) {
        if (B) {
          const _e = B.data, xe = _e[_e.length - 1] + fe[0];
          rt(Rc, xe) && (B.data = gl(_e + fe[0]));
        }
        B = j;
      }
      j = P.nextNode();
    }
  }, vl = function(v) {
    const P = w ? w(v) : null;
    return typeof P != "string" || N(P) !== "form" ? !1 : typeof v.nodeName != "string" || typeof v.textContent != "string" || typeof v.removeChild != "function" || v.attributes !== T(v) || typeof v.removeAttribute != "function" || typeof v.removeAttributeNode != "function" || typeof v.getAttributeNode != "function" || typeof v.setAttribute != "function" || typeof v.namespaceURI != "string" || typeof v.insertBefore != "function" || typeof v.hasChildNodes != "function" || v.nodeType !== A(v) || v.childNodes !== k(v);
  }, go = function(v) {
    if (!A || typeof v != "object" || v === null) return null;
    try {
      const P = A(v);
      return typeof P == "number" ? P : null;
    } catch {
      return null;
    }
  }, Os = function(v) {
    return go(v) === Ve.documentFragment;
  }, dr = function(v) {
    return go(v) !== null;
  };
  function un(le, v, P) {
    le.length !== 0 && St(le, (B) => {
      B.call(t, v, P, G);
    });
  }
  const Of = function(v, P) {
    const B = !!GC[P], j = !!WC[P];
    return !B && !j && !jC[P] || H(v) !== At ? !1 : B ? v.hasChildNodes() : dr(v.firstElementChild) ? !0 : j && typeof v.textContent == "string" && rt(Ga, v.textContent);
  }, Nf = function(v, P, B, j) {
    return !!(Ze && B === Ve.element && !(P === "body" && _(v) === j) && v.hasChildNodes() && !dr(v.firstElementChild) && rt(Ga, v.textContent) && rt(Ga, v.innerHTML) || Ze && B === Ve.element && Of(v, P) || B === Ve.processingInstruction || Ze && B === Ve.comment && rt(zC, v.data));
  }, bl = function(v, P) {
    if (v instanceof RegExp) return rt(v, P);
    if (v instanceof Function) {
      for (var B = arguments.length, j = new Array(B > 2 ? B - 2 : 0), fe = 2; fe < B; fe++) j[fe - 2] = arguments[fe];
      return !!v(P, ...j);
    }
    return !1;
  }, Df = function(v, P, B) {
    if (!be[P] && yo(P) && bl(ae.tagNameCheck, P)) return !1;
    if (rr && !an[P] && !an[$n(P)]) {
      const j = _(v), fe = k(v);
      if (fe && j && v !== B) {
        const _e = fe.length;
        for (let xe = _e - 1; xe >= 0; --xe) j.insertBefore(fe[xe], S(v));
      }
    }
    return tt(v), !0;
  }, vo = function(v, P, B, j) {
    return v.length === 0 ? P : P === B || P === j ? Ar(P) : P;
  }, fr = function(v, P) {
    return v === P || _(v) !== null ? !1 : (as && Gt(v), po(v), !0);
  }, Ff = function(v, P) {
    if (Mf(v), un(Me.beforeSanitizeElements, v, null), fr(v, P)) return !0;
    if (vl(v))
      return tt(v), !0;
    const B = N(D(v)), j = R(v);
    if (W = vo(Me.uponSanitizeElement, W, q, ct), un(Me.uponSanitizeElement, v, {
      tagName: B,
      allowedTags: W
    }), fr(v, P)) return !0;
    if (Nf(v, B, j, P))
      return tt(v), !0;
    if ((be[B] || !(Ee.tagCheck instanceof Function && Ee.tagCheck(B)) && !W[B]) && Df(v, B, P)) return !0;
    if (j === Ve.element && !dt(v) || (B === "noscript" || B === "noembed" || B === "noframes") && rt(KC, v.innerHTML))
      return tt(v), !0;
    if (Be && j === Ve.text) {
      const fe = v.textContent, _e = gl(fe);
      fe !== _e && (yr(t.removed, { element: v.cloneNode() }), v.textContent = _e);
    }
    return un(Me.afterSanitizeElements, v, null), fr(v, P);
  }, bo = function(v, P, B) {
    if (Ce[P] || ho(P, v) || rl && (P === "id" || P === "name") && (B in n || B in se)) return !1;
    const j = J[P] || Ee.attributeCheck instanceof Function && Ee.attributeCheck(P, v);
    if (Ue && rt(L, P) || Ae && rt(U, P)) return !0;
    if (!j) return yo(v) && bl(ae.tagNameCheck, v) && bl(ae.attributeNameCheck, P, v) || P === "is" && ae.allowCustomizedBuiltInElements && bl(ae.tagNameCheck, B);
    if (ul[P]) return !0;
    const fe = kr(B, F, "");
    return rt(Y, fe) || (P === "src" || P === "xlink:href" || P === "href") && v !== "script" && Ka(B, "data:") === 0 && ol[v] || Xe && !rt(O, fe) ? !0 : !B;
  }, Uf = Le({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), yo = function(v) {
    return !Uf[$n(v)] && rt(z, v);
  }, Bf = function(v, P, B, j) {
    if (re && typeof p == "object" && typeof p.getAttributeType == "function" && !B) switch (p.getAttributeType(v, P)) {
      case "TrustedHTML":
        return $e(j);
      case "TrustedScriptURL":
        return ve(j);
    }
    return j;
  }, Hf = function(v, P, B, j) {
    try {
      return B ? v.setAttributeNS(B, P, j) : v.setAttribute(P, j), vl(v) ? (tt(v), !1) : !0;
    } catch {
      return En(P, v), !1;
    }
  }, wo = function(v, P) {
    return Ze && rt(qC, P) ? !0 : $n(v) === "attributename" && Ka(P, "href") !== -1;
  }, zf = function(v, P) {
    if (un(Me.beforeSanitizeAttributes, v, null), fr(v, P)) return;
    const B = ie(v);
    if (!B || vl(v)) return;
    J = vo(Me.uponSanitizeAttribute, J, Z, Pt);
    const j = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: J,
      forceKeepAttr: void 0
    };
    let fe = B.length;
    const _e = N(D(v));
    for (; fe--; ) {
      const xe = B[fe];
      if (!xe) continue;
      const qe = xe.name, An = xe.namespaceURI, dn = xe.value, fn = N(qe), ds = dn;
      let ft = qe === "value" ? ds : kC(ds), yt = !1;
      if (j.attrName = fn, j.attrValue = ft, j.keepAttr = !0, j.forceKeepAttr = void 0, un(Me.uponSanitizeAttribute, v, j), ft = j.attrValue, ll && (fn === "id" || fn === "name") && Ka(ft, al) !== 0 && (En(qe, v, xe), ft = al + ft, yt = !0), wo(qe, ft)) {
        En(qe, v, xe);
        continue;
      }
      if (!j.forceKeepAttr) {
        if (!j.keepAttr) {
          En(qe, v, xe);
          continue;
        }
        if (!ht && rt(Pc, ft)) {
          En(qe, v, xe);
          continue;
        }
        if (Be && (ft = gl(ft)), !bo(_e, fn, ft)) {
          En(qe, v, xe);
          continue;
        }
        ft = Bf(_e, fn, An, ft), ft !== ds && Hf(v, qe, An, ft) && yt && kc(t.removed);
      }
    }
    un(Me.afterSanitizeAttributes, v, null), fr(v, P);
  }, ka = function(v, P) {
    Ff(v, P), zf(v, P), Os(v.content) && _a(v.content);
  }, _a = function(v) {
    let P = null;
    const B = ml(v);
    for (un(Me.beforeSanitizeShadowDOM, v, null); P = B.nextNode(); )
      if (un(Me.uponSanitizeShadowNode, P, null), ka(P, v), R(P) === Ve.element) {
        const j = g(P);
        Os(j) && (xa(j), _a(j));
      }
    Be && wa(v), un(Me.afterSanitizeShadowDOM, v, null);
  }, xa = function(v) {
    const P = [{
      node: v,
      shadow: null
    }];
    for (; P.length > 0; ) {
      const B = P.pop();
      if (B.shadow) {
        _a(B.shadow);
        continue;
      }
      const j = B.node, fe = R(j) === Ve.element, _e = k(j);
      if (_e) for (let xe = _e.length - 1; xe >= 0; --xe) P.push({
        node: _e[xe],
        shadow: null
      });
      if (fe) {
        const xe = w ? w(j) : null;
        if (typeof xe == "string" && N(xe) === "template") {
          const qe = j.content;
          Os(qe) && P.push({
            node: qe,
            shadow: null
          });
        }
      }
      if (fe) {
        const xe = g(j);
        Os(xe) && P.push({
          node: null,
          shadow: xe
        }, {
          node: xe,
          shadow: null
        });
      }
    }
  }, Kf = function(v) {
    let P = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, B = null, j = null, fe = null, _e = null;
    if (Cn = !v, Cn && (v = "<!-->"), typeof v != "string" && !dr(v) && (v = CC(v), typeof v != "string"))
      throw hn("dirty is not a string, aborting");
    if (!t.isSupported) return v;
    st ? (W = ct, J = Pt) : ke(P), Q = G, t.removed = [];
    const xe = as && typeof v != "string" && dr(v);
    let qe = [];
    const An = Zt, dn = Tn;
    if (xe) {
      Rf(v), qe = In(v);
      const yt = D(v);
      if (typeof yt == "string") {
        const pr = N(yt);
        if (!W[pr] || be[pr])
          throw Ot(v, qe), hn("root node is forbidden and cannot be sanitized in-place");
      }
      if (vl(v))
        throw Ot(v, qe), hn("root node is clobbered and cannot be sanitized in-place");
      Zt = Ba(), Tn = yC();
    } else if (dr(v)) {
      B = mo("<!---->");
      const yt = B.ownerDocument;
      j = yt.importNode(v, !0);
      const pr = j.nodeType === Ve.element && H(j) === At;
      pr && yt.body && j.nodeName === "BODY" ? (yt.documentElement.replaceChild(j, yt.body), B = j) : pr && j.nodeName === "HTML" ? (yt.replaceChild(j, yt.documentElement), B = j) : B.appendChild(j), xa(B);
    } else {
      if (!Wt && !Be && !Lt && v.indexOf("<") === -1) return nt(v);
      if (B = mo(v), !B) return Wt ? null : Ls ? ge : "";
    }
    B && bt && tt(B.firstChild);
    const fn = xe ? v : B;
    let ds = null;
    try {
      xe && (ds = hl(qe), xa(v));
      const yt = ml(fn);
      for (; fe = yt.nextNode(); ) ka(fe, fn);
      xe && If(v, qe);
    } catch (yt) {
      throw xe && Ot(v, qe), yt;
    } finally {
      ds && cr(ds), Zt = An, Tn = dn;
    }
    if (xe) {
      if (us(v, qe)) throw hn("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Be && ya(v), v;
    }
    if (Wt) {
      if (Be && ya(B), $s)
        for (_e = Qe.call(B.ownerDocument); B.firstChild; ) _e.appendChild(B.firstChild);
      else _e = B;
      return (J.shadowroot || J.shadowrootmode) && (_e = pt.call(s, _e, !0)), _e;
    }
    Be && wa(B);
    let ft = Lt ? B.outerHTML : B.innerHTML;
    return Lt && W["!doctype"] && B.ownerDocument && B.ownerDocument.doctype && B.ownerDocument.doctype.name && rt(UC, B.ownerDocument.doctype.name) && (ft = "<!DOCTYPE " + B.ownerDocument.doctype.name + `>
` + ft), nt(ft);
  };
  return t.sanitize = function(le) {
    let v = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const P = Q, B = W, j = J, fe = t.removed;
    Q = null;
    try {
      return Kf(le, v);
    } finally {
      Q = P, P && (st || ke(P), W = B, J = j, t.removed = fe);
    }
  }, t.setConfig = function() {
    let le = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    ke(le), st = !0, ct = W, Pt = J;
  }, t.clearConfig = function() {
    G = null, st = !1, ct = null, Pt = null, re = ne, ge = "";
  }, t.isValidAttribute = function(le, v, P) {
    G || ke({});
    const B = N(le), j = N(v);
    return typeof P == "string" && (wo(v, P) || !ht && rt(Pc, P)) ? !1 : bo(B, j, P);
  }, t.addHook = function(le, v) {
    typeof v == "function" && wt(Me, le) && yr(Me[le], v);
  }, t.removeHook = function(le, v) {
    if (wt(Me, le)) {
      if (v !== void 0) {
        const P = gC(Me[le], v);
        return P === -1 ? void 0 : vC(Me[le], P, 1)[0];
      }
      return kc(Me[le]);
    }
  }, t.removeHooks = function(le) {
    wt(Me, le) && (Me[le] = []);
  }, t.removeAllHooks = function() {
    Me = Oc();
  }, t;
}
var Nc = lf();
const XC = 24e3;
async function JC() {
  const e = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
  e && await e;
}
function ZC() {
  return window.__TAURITAVERN__?.api ?? null;
}
function Qa() {
  try {
    return window.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}
function eE(e) {
  const t = String(e ?? "");
  return e?.status === 404 || /\b404\b|Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(t);
}
function Dc(e) {
  const t = String(e ?? "");
  return /is a directory|EISDIR/i.test(t);
}
const Fc = {
  USE_PROFILES: { html: !0 },
  FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form", "input", "textarea", "button", "meta", "link", "base"],
  FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus", "onblur", "srcdoc"],
  ADD_ATTR: ["data-ttpr-href", "data-ttpr-heading-id", "data-ttpr-fragment", "target", "rel"]
};
function Xa(e) {
  return e ? typeof window < "u" && window.DOMPurify?.sanitize ? window.DOMPurify.sanitize(e, Fc) : typeof Nc?.sanitize == "function" ? Nc.sanitize(e, Fc) : af(e) : "";
}
function af(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function tE(e) {
  const t = () => ZC();
  function n() {
    const g = t();
    return !!(g?.agent?.readWorkspaceFile && g?.chat?.current?.handle);
  }
  async function s() {
    const g = t();
    if (!g?.chat?.current)
      return { chatRef: null, stableChatId: null, handle: null };
    let T = null, A = null;
    try {
      T = g.chat.current.ref?.() ?? null;
    } catch {
      T = null;
    }
    try {
      A = g.chat.current.handle?.() ?? (T && g.chat.open ? g.chat.open(T) : null);
    } catch {
      A = null;
    }
    if (!A)
      return { chatRef: T, stableChatId: null, handle: null };
    let w = null;
    try {
      w = await A.stableId();
    } catch {
      w = null;
    }
    return { chatRef: T, stableChatId: w, handle: A };
  }
  async function r(g, T) {
    return await g.history.tail({ limit: T });
  }
  async function l(g, T, A) {
    return await g.history.before(T, { limit: A });
  }
  async function a(g, T) {
    const A = t();
    if (!A?.agent?.readWorkspaceFile)
      throw new Error("api.agent.readWorkspaceFile is unavailable");
    try {
      return await A.agent.readWorkspaceFile({ runId: g, path: T });
    } catch (w) {
      if (eE(w))
        return null;
      throw w;
    }
  }
  async function i(g) {
    const A = ((await t()?.agent?.readEvents?.(g))?.events ?? []).filter((R) => Number.isSafeInteger(R.seq) && R.seq >= 0);
    let w = null, I = null;
    for (const { seq: R } of A)
      (w === null || R < w) && (w = R), (I === null || R > I) && (I = R);
    return { events: A, minSeq: w, maxSeq: I };
  }
  async function o(g, T = 16) {
    const A = [];
    let w = 0;
    const I = Number.isSafeInteger(T) ? T : 16;
    for (let R = 0; R < I; R++) {
      const { events: D, maxSeq: V } = await i({ runId: g, afterSeq: w, limit: 500 });
      if (V === null || V <= w || (A.push(...D.filter((H) => H.seq > w)), D.length < 500)) break;
      w = V;
    }
    return A;
  }
  async function u(g) {
    const T = t();
    return T?.agent?.listRuns ? (await T.agent.listRuns({
      chatRef: g.chatRef,
      stableChatId: g.stableChatId,
      statuses: g.statuses,
      limit: g.limit ?? 50
    }))?.runs ?? [] : [];
  }
  function d(g, T, A) {
    const w = t();
    if (!w?.agent?.subscribe)
      return null;
    try {
      return w.agent.subscribe(g, T, {
        ...A,
        onError: () => {
        }
      });
    } catch {
      return null;
    }
  }
  function p(g) {
    const T = Qa();
    if (typeof T?.messageFormatting == "function") {
      const A = T.messageFormatting(g, T.name2 || "Character", !1, !1, !1);
      if (A)
        return Xa(A);
    }
    return Xa(`<pre>${af(g)}</pre>`);
  }
  function f(g, T) {
    if (!T || g.length > XC)
      return null;
    const A = typeof window < "u" ? window.hljs : void 0;
    if (!A?.highlight || !A?.getLanguage)
      return null;
    const w = T.trim().toLowerCase();
    if (!w || !A.getLanguage(w))
      return null;
    try {
      return A.highlight(g, { language: w, ignoreIllegals: !0 }).value;
    } catch {
      return null;
    }
  }
  function x(g) {
    const T = Qa(), A = T?.eventSource, w = T?.eventTypes ?? {};
    if (!A?.on)
      return () => {
      };
    const I = [], R = (D, V) => {
      if (!D || !V) return;
      const H = () => V();
      A.on?.(D, H), I.push([D, H]);
    };
    return R(w.CHAT_CHANGED ?? "chat_id_changed", g.onChatChanged), R(w.GENERATION_STARTED ?? "generation_started", g.onGenerationStarted), R(w.GENERATION_ENDED ?? "generation_ended", g.onGenerationEnded), R(w.GENERATION_STOPPED ?? "generation_stopped", g.onGenerationEnded), R(w.MESSAGE_RECEIVED ?? "message_received", g.onMessageUpdated), R(w.MESSAGE_SWIPED ?? "message_swiped", g.onMessageUpdated), R(w.MESSAGE_DELETED ?? "message_deleted", g.onMessageUpdated), R(w.MESSAGE_UPDATED ?? "message_updated", g.onMessageUpdated), () => {
      for (const [D, V] of I)
        A.off?.(D, V), A.removeListener?.(D, V);
    };
  }
  function b(g) {
    const T = Qa(), A = T?.eventSource, w = T?.eventTypes ?? {};
    if (!A?.on)
      return () => {
      };
    const I = [], R = (D, V) => {
      if (!D || !V) return;
      const H = async (...ie) => {
        try {
          await V(...ie);
        } catch (re) {
          console.warn(`[Persist Reader] Recall event handler failed (${D}):`, re);
        }
      };
      A.on?.(D, H), I.push([D, H]);
    };
    return R(w.GENERATION_STARTED ?? "generation_started", g.onGenerationStarted), R(w.GENERATION_AFTER_COMMANDS ?? "generation_after_commands", g.onGenerationAfterCommands), R(w.GENERATE_AFTER_DATA ?? "generate_after_data", g.onGenerateAfterData), R(w.GENERATION_ENDED ?? "generation_ended", g.onGenerationEnded), R(w.GENERATION_STOPPED ?? "generation_stopped", g.onGenerationStopped), R(w.CHAT_CHANGED ?? "chat_id_changed", g.onChatChanged), R(w.MESSAGE_RECEIVED ?? "message_received", g.onMessageReceived), R(w.MESSAGE_SWIPED ?? "message_swiped", g.onMessageSwiped), R(w.MESSAGE_DELETED ?? "message_deleted", g.onMessageDeleted), R(w.MESSAGE_UPDATED ?? "message_updated", g.onMessageUpdated), () => {
      for (const [D, V] of I)
        A.off?.(D, V), A.removeListener?.(D, V);
    };
  }
  function m() {
    const g = t();
    try {
      const T = g?.layout?.snapshot?.();
      if (T?.viewport?.width && T?.viewport?.height)
        return { width: T.viewport.width, height: T.viewport.height };
    } catch {
    }
    return typeof window < "u" ? { width: window.innerWidth, height: window.innerHeight } : { width: 1280, height: 800 };
  }
  async function S(g) {
    const T = t();
    if (T?.layout?.subscribe)
      try {
        const w = await T.layout.subscribe((I) => {
          I?.viewport?.width && I?.viewport?.height && g({ width: I.viewport.width, height: I.viewport.height });
        });
        return () => {
          w();
        };
      } catch {
      }
    const A = () => g(m());
    return window.addEventListener("resize", A), g(m()), () => {
      window.removeEventListener("resize", A);
    };
  }
  function k() {
    return t()?.extension?.store ?? null;
  }
  function _() {
    return t()?.agent?.tools ?? null;
  }
  return {
    isAvailable: n,
    getCurrentChatKey: s,
    readHistoryTail: r,
    readHistoryBefore: l,
    readWorkspaceFile: a,
    readRunEvents: i,
    readAllRunEvents: o,
    listRuns: u,
    subscribeRun: d,
    formatLegacyMarkdown: p,
    sanitizeHtml: Xa,
    highlightCode: f,
    subscribeHostEvents: x,
    subscribeRecallEvents: b,
    getViewport: m,
    subscribeViewport: S,
    getExtensionStore: k,
    getAgentTools: _
  };
}
const of = {
  enabled: !1,
  pathMode: "auto",
  manualPath: "persist/memory/summaries.md",
  credentialStorage: "extension-store",
  window: { enabled: !0, from: 31, to: 60 },
  push: {
    enabled: !1,
    queryMode: "combined",
    userMaxChars: 500,
    tailLines: 3,
    excludeRecentLines: 60,
    timeoutMs: 4e3,
    topK: 5,
    contextLines: 0,
    maxChars: 1e3
  },
  pull: {
    enabled: !0,
    topK: 4,
    excludeRecentLines: 0,
    contextLines: 1,
    maxTotalHits: 12,
    maxTotalChars: 3e3,
    allowCustomFilePath: !1
  },
  embedding: {
    endpoint: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    model: "qwen3.7-text-embedding-flash",
    dimensions: 1024,
    batchSize: 10,
    useProxy: !0,
    queryInstruction: ""
  },
  rerank: {
    enabled: !1,
    endpoint: "https://api.siliconflow.cn/v1",
    model: "BAAI/bge-reranker-v2-m3",
    useProxy: !0,
    threshold: null,
    concurrency: 2
  }
};
function Fn(e) {
  return e && typeof e == "object" ? e : {};
}
function Mt(e, t, n) {
  return Math.max(t, Math.min(n, Math.trunc(e)));
}
function xr(e, t) {
  const n = Fn(t), s = { ...e };
  for (const r of Object.keys(e)) {
    const l = n[r];
    typeof l == "boolean" && typeof e[r] == "boolean" && (s[r] = l), typeof l == "number" && Number.isFinite(l) && typeof e[r] == "number" && (s[r] = l);
  }
  return s;
}
function Uc(e, t) {
  return typeof e == "string" && e.trim() ? e.trim() : t;
}
function Is(e) {
  const t = Fn(e), n = of, s = xr(n.window, t.window);
  s.from = Mt(s.from, 1, 500), s.to = Mt(s.to, s.from, 500);
  const r = xr(n.push, t.push), l = Fn(t.push).queryMode;
  (l === "tail" || l === "user") && (r.queryMode = l), r.userMaxChars = Mt(r.userMaxChars, 50, 4e3), r.tailLines = Mt(r.tailLines, 1, 50), r.timeoutMs = Mt(r.timeoutMs, 500, 6e4), r.maxChars = Mt(r.maxChars, 100, 2e4);
  const a = xr(n.pull, t.pull);
  a.maxTotalHits = Mt(a.maxTotalHits, 1, 50), a.maxTotalChars = Mt(a.maxTotalChars, 200, 4e4), r.topK = Mt(r.topK, 1, 20), a.topK = Mt(a.topK, 1, 10);
  for (const f of [r, a])
    f.excludeRecentLines = Mt(f.excludeRecentLines, 0, 500), f.contextLines = Mt(f.contextLines, 0, 3);
  const i = xr(n.embedding, t.embedding), o = xr(n.rerank, t.rerank);
  for (const [f, x] of [[i, Fn(t.embedding)], [o, Fn(t.rerank)]])
    f.endpoint = Uc(x.endpoint, f.endpoint), f.model = Uc(x.model, f.model);
  const u = Fn(t.embedding);
  i.dimensions = u.dimensions === null ? null : Mt(i.dimensions ?? 1024, 1, 65536), i.batchSize = Mt(i.batchSize, 1, 128);
  const d = typeof u.queryInstruction == "string" ? u.queryInstruction.trim() : "";
  i.queryInstruction = Array.from(d).slice(0, 500).join("").trim();
  const p = Fn(t.rerank).threshold;
  return o.threshold = typeof p == "number" && Number.isFinite(p) ? Math.min(1, Math.max(0, p)) : null, o.concurrency = o.concurrency === 3 ? 3 : 2, {
    schemaVersion: 1,
    enabled: t.enabled === !0,
    pathMode: t.pathMode === "manual" ? "manual" : "auto",
    manualPath: typeof t.manualPath == "string" ? t.manualPath : n.manualPath,
    credentialStorage: t.credentialStorage === "session" ? "session" : "extension-store",
    window: s,
    push: r,
    pull: a,
    embedding: i,
    rerank: o
  };
}
function cf(e, t) {
  const n = Fn(t), s = { ...e, ...n };
  for (const r of ["window", "push", "pull", "embedding", "rerank"])
    s[r] = { ...e[r], ...Fn(n[r]) };
  return Is(s);
}
class Ne extends Error {
  constructor(t) {
    super(t), this.code = t;
  }
}
function qs(e, t) {
  return e instanceof Ne ? e.code : t;
}
function Xt({ signal: e, deadline: t }) {
  if (performance.now() >= t || Number.isNaN(t)) throw new Ne("timeout");
  if (e.aborted) throw new Ne("cancelled");
}
async function Gn(e, t) {
  Xt(e);
  const n = new AbortController();
  let s, r;
  const l = new Promise((a, i) => {
    const o = (u) => {
      i(new Ne(u)), n.abort();
    };
    r = () => o("cancelled"), e.signal.addEventListener("abort", r, { once: !0 }), Number.isFinite(e.deadline) && (s = setTimeout(() => o("timeout"), Math.ceil(e.deadline - performance.now())));
  });
  try {
    const a = await Promise.race([l, t(n.signal)]);
    return Xt(e), a;
  } finally {
    clearTimeout(s), e.signal.removeEventListener("abort", r), n.abort();
  }
}
async function uf(e, t, n) {
  let s = 0;
  async function r() {
    for (; s < e; ) await n(s++);
  }
  await Promise.all(Array.from({ length: Math.min(e, t) }, r));
}
const df = new TextEncoder(), nE = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
function mn(e, t) {
  return e >>> t | e << 32 - t;
}
function ff(e) {
  const t = new Uint32Array([
    1779033703,
    3144134277,
    1013904242,
    2773480762,
    1359893119,
    2600822924,
    528734635,
    1541459225
  ]), n = new Uint8Array(Math.ceil((e.length + 9) / 64) * 64);
  n.set(e), n[e.length] = 128;
  const s = new DataView(n.buffer);
  s.setBigUint64(n.length - 8, BigInt(e.length) * 8n);
  const r = new Uint32Array(64);
  for (let l = 0; l < n.length; l += 64) {
    for (let m = 0; m < 16; m++) r[m] = s.getUint32(l + m * 4);
    for (let m = 16; m < 64; m++) {
      const S = r[m - 15], k = r[m - 2], _ = mn(S, 7) ^ mn(S, 18) ^ S >>> 3, g = mn(k, 17) ^ mn(k, 19) ^ k >>> 10;
      r[m] = r[m - 16] + _ + r[m - 7] + g;
    }
    let [a, i, o, u, d, p, f, x] = t;
    for (let m = 0; m < 64; m++) {
      const S = mn(d, 6) ^ mn(d, 11) ^ mn(d, 25), k = mn(a, 2) ^ mn(a, 13) ^ mn(a, 22), _ = x + S + (d & p ^ ~d & f) + nE[m] + r[m], g = k + (a & i ^ a & o ^ i & o);
      x = f, f = p, p = d, d = u + _ >>> 0, u = o, o = i, i = a, a = _ + g >>> 0;
    }
    const b = [a, i, o, u, d, p, f, x];
    for (let m = 0; m < 8; m++) t[m] += b[m];
  }
  return Array.from(t, (l) => l.toString(16).padStart(8, "0")).join("");
}
function pa(e) {
  return ff(df.encode(e));
}
function* sE(e) {
  const t = Array.from(e);
  let n = 0;
  for (; n < t.length; ) {
    let s = Math.min(n + 200, t.length);
    if (s < t.length) {
      for (; s > n && !/[\p{P}\s]/u.test(t[s - 1]); ) s--;
      s === n && (s = n + 200);
    }
    const r = t.slice(n, s).join("").trim();
    r && (yield r), n = s;
  }
}
function Bc(e, t) {
  const n = [], s = [];
  return e.replace(/^\uFEFF/, "").replace(/\r\n?/g, `
`).split(`
`).forEach((l, a) => {
    const i = l.trim();
    if (!i) return;
    const o = s.length + 1, u = a + 1;
    s.push({ lineNo: u, ordinal: o, text: i });
    let d = 0;
    for (const p of sE(i)) {
      const f = df.encode(p);
      n.push({
        lineNo: u,
        ordinal: o,
        chunkIndex: d++,
        text: p,
        lineText: i,
        hash: ff(f),
        byteLength: f.length
      });
    }
  }), {
    source: t.source,
    path: t.path,
    pathSource: t.pathSource,
    sha256: t.sha256 || pa(e),
    entries: n,
    logicalLines: s
  };
}
function sl(e, t) {
  return e.trim().replace(/\/+$/, "").replace(/(?:\/(?:embeddings|rerank))+$/i, "").replace(/(?:\/v1)+$/i, "") + (t === "embedding" ? "/v1/embeddings" : "/v1/rerank");
}
function rE(e, t) {
  const n = t?.trim();
  return n ? `Instruct: ${n}
Query: ${e}` : e;
}
function io(e) {
  return pa(JSON.stringify([
    sl(e.endpoint, "embedding"),
    e.model.trim(),
    e.dimensions ?? "auto"
  ])).slice(0, 16);
}
function lE(e, t, n) {
  const s = e?.data;
  if (!Array.isArray(s) || s.length !== t) throw new Ne("invalid-embedding-count");
  const r = [];
  for (const l of s) {
    const a = l?.index;
    if (!Number.isInteger(a) || a < 0 || a >= t || r[a])
      throw new Ne("invalid-embedding-index");
    const i = l.embedding;
    if (!Array.isArray(i) || !i.length) throw new Ne("invalid-embedding");
    if (n ??= i.length, i.length !== n) throw new Ne("dimension-mismatch-rebuild");
    let o = 0;
    for (const d of i) {
      if (!Number.isFinite(d)) throw new Ne("invalid-embedding");
      o = Math.max(o, Math.abs(d));
    }
    if (!o) throw new Ne("zero-embedding");
    const u = Math.sqrt(i.reduce((d, p) => d + (p / o) ** 2, 0));
    r[a] = Float32Array.from(i, (d) => d / o / u);
  }
  return r;
}
function Hc(e) {
  const t = e;
  return t?.status === 429 || t?.statusCode === 429 || t?.code === "429" || e instanceof Error && /\b429\b|rate.limit/i.test(e.message);
}
async function aE(e, t, n) {
  const s = {
    endpoint: sl(t.endpoint, "embedding"),
    useProxy: t.useProxy,
    body: { model: t.model.trim(), input: e, ...t.dimensions === null ? {} : { dimensions: t.dimensions } },
    ...n.ephemeralApiKey ? { ephemeralApiKey: n.ephemeralApiKey } : {}
  };
  for (let r = 0; ; r++)
    try {
      const l = await Gn(n, (a) => n.requestModel("embedding", s, a));
      if (Hc(l)) throw l;
      return lE(l, e.length, t.dimensions);
    } catch (l) {
      if (!Hc(l)) throw l;
      const a = 100 * 2 ** r;
      if (r >= 2 || performance.now() + a >= n.deadline) throw new Ne("embedding-rate-limit");
      await Gn(n, (i) => new Promise((o) => {
        const u = setTimeout(o, a);
        i.addEventListener("abort", () => clearTimeout(u), { once: !0 });
      }));
    }
}
async function oo(e, t, n, s = "document") {
  const r = s === "query" ? e.map((o) => rE(o, t.queryInstruction)) : e, l = Math.max(1, Math.trunc(t.batchSize || 10)), a = [];
  let i = t.dimensions;
  return await Gn(n, (o) => uf(Math.ceil(r.length / l), 2, async (u) => {
    Xt({ ...n, signal: o });
    const d = u * l, p = await aE(r.slice(d, d + l), t, { ...n, signal: o });
    if (i ??= p[0].length, p[0].length !== i) throw new Ne("dimension-mismatch-rebuild");
    p.forEach((f, x) => {
      a[d + x] = f;
    });
  })), a;
}
function _s(e) {
  return typeof e != "string" || !/^persist[\\/]/.test(e.trim()) || e.includes(":") || e.split(/[\\/]/).some((t) => /^\.{1,2}$/.test(t.trim())) ? null : qt(e);
}
function iE(e, t) {
  if (!e || e.stateMismatch) return null;
  const n = /* @__PURE__ */ new Set();
  for (const o of e.files) {
    if (o.deletedInTarget || o.source === "manual") continue;
    const u = _s(o.path);
    u && n.add(u);
  }
  if (t.explicitFilePath != null) {
    const o = _s(t.explicitFilePath);
    return t.allowCustomFilePath && o && n.has(o) ? { path: o, pathSource: "tool-arg" } : null;
  }
  if (t.mode === "manual") {
    const o = _s(t.manualPath ?? "");
    return o && n.has(o) ? { path: o, pathSource: "manual" } : null;
  }
  const s = "persist/memory/summaries.md", r = "persist/summaries.md";
  if (n.has(s)) return { path: s, pathSource: "auto-memory" };
  if (n.has(r)) return { path: r, pathSource: "auto-root" };
  const l = _s(t.preferredPath ?? ""), a = [...n].filter((o) => o.endsWith("/summaries.md")), i = l && a.includes(l) ? l : a.sort((o, u) => o.split("/").length - u.split("/").length || (o < u ? -1 : 1))[0];
  return i ? { path: i, pathSource: "auto-manifest" } : null;
}
function ha(e) {
  return e.replace(/\{{2,}/g, (t) => "｛".repeat(t.length)).replace(/\}{2,}/g, (t) => "｝".repeat(t.length));
}
function oE(e, t = []) {
  const [n, s] = t.length ? t : [e.defaultFrom, e.defaultTo];
  function r(f) {
    return typeof f == "number" ? f : typeof f == "string" && /^\d+$/.test(f.trim()) ? Number(f) : 0;
  }
  const l = r(n), a = r(s), i = (f) => ({ text: "", range: void 0, reason: f });
  if (!e.windowEnabled) return i("window-disabled");
  if (t.length && t.length !== 2 || !Number.isInteger(l) || !Number.isInteger(a) || l < 1 || a < l || a > 500) return i("invalid-range");
  const o = e.tailLines, u = Math.max(0, o.length - a), d = Math.max(0, o.length - l + 1), p = o.slice(u, d);
  return {
    text: ha(p.join(`
`)),
    range: { from: l, to: a, returnedLines: p.length },
    reason: void 0
  };
}
const cE = /* @__PURE__ */ new Set(["的", "了", "着", "啊", "吗", "呢"]);
let zc;
function Kc(e) {
  const t = e.normalize("NFKC").toLowerCase(), n = [], s = (r) => {
    !cE.has(r) && /[\p{L}\p{N}]/u.test(r) && n.push("w:" + r);
  };
  if (typeof Intl.Segmenter == "function") {
    zc ??= new Intl.Segmenter("zh-CN", { granularity: "word" });
    for (const r of zc.segment(t))
      r.isWordLike && s(r.segment);
  } else
    for (const [r] of t.matchAll(/\p{Script=Han}|[\p{L}\p{N}]+?(?=\p{Script=Han}|[^\p{L}\p{N}]|$)/gu)) s(r);
  for (const [r] of t.matchAll(/\p{Script=Han}{2,}/gu)) {
    const l = Array.from(r);
    for (let a = 1; a < l.length; a++) n.push("g:" + l[a - 1] + l[a]);
  }
  return n;
}
function uE(e) {
  const t = /* @__PURE__ */ new Map();
  let n = 0;
  const s = e.map((l) => {
    const a = Kc(l.text), i = /* @__PURE__ */ new Map();
    for (const o of a) i.set(o, (i.get(o) ?? 0) + 1);
    for (const o of i.keys()) t.set(o, (t.get(o) ?? 0) + 1);
    return n += a.length, { entry: l, counts: i, length: a.length };
  }), r = n / s.length || 1;
  return (l, { k1: a = 1.2, b: i = 0.75 } = {}) => {
    const o = /* @__PURE__ */ new Map();
    for (const d of new Set(Kc(l))) {
      const p = t.get(d);
      if (!p) continue;
      const f = Math.log1p((s.length - p + 0.5) / (p + 0.5));
      o.set(d, f * (d.startsWith("g:") ? 0.5 : 1));
    }
    const u = [];
    for (const d of s) {
      let p = 0;
      const f = a * (1 - i + i * d.length / r);
      for (const [x, b] of o) {
        const m = d.counts.get(x);
        m && (p += b * m * (a + 1) / (m + f));
      }
      p > 0 && u.push({ entry: d.entry, score: p });
    }
    return u.sort((d, p) => p.score - d.score);
  };
}
function qc(e, t, n = 0, s = 5) {
  const r = Number.isFinite(s) ? Math.trunc(s) : 5, l = Math.min(60, Math.max(20, r * 3)), a = Math.max(40, l * 2), i = /* @__PURE__ */ new Map();
  function o(u, d) {
    u.slice(0, a).forEach(({ entry: p, score: f }, x) => {
      const b = p.ordinal + ":" + p.chunkIndex, m = i.get(b) ?? { entry: p, score: { queryIndex: n, rrf: 0, finalRank: 0 } }, S = x + 1;
      d === "vector" ? (m.score.cosine = f, m.score.vectorRank = S) : (m.score.bm25 = f, m.score.bm25Rank = S), m.score.rrf += 1 / (60 + S), i.set(b, m);
    });
  }
  return o(e, "vector"), o(t, "bm25"), [...i.values()].sort((u, d) => d.score.rrf - u.score.rrf).slice(0, l);
}
function dE(e, t, n, s = null) {
  const r = t.length - n.excludeRecentLines, l = /* @__PURE__ */ new Map(), a = e.map((f, x) => {
    const b = f.filter(({ entry: S, score: k }) => S.ordinal <= r && (s === null || k.rerank === void 0 || k.rerank >= s));
    b.sort((S, k) => (k.score.rerank ?? -1 / 0) - (S.score.rerank ?? -1 / 0) || k.score.rrf - S.score.rrf);
    const m = /* @__PURE__ */ new Set();
    for (const { entry: S, score: k } of b) {
      const { lineNo: _, ordinal: g, lineText: T } = S;
      if (m.has(g)) continue;
      m.add(g);
      const A = l.get(g) ?? {
        lineNo: _,
        ordinal: g,
        text: T,
        matchedQueries: [],
        scores: [],
        contextBefore: [],
        contextAfter: []
      };
      A.matchedQueries.push(x), A.scores.push({ ...k, queryIndex: x, finalRank: m.size }), l.set(g, A);
    }
    return [...m];
  }), i = /* @__PURE__ */ new Set(), o = [];
  let u = n.maxTotalChars;
  for (let f = 0; f < n.topK; f++) {
    let x = !1;
    for (const b of a) {
      if (o.length >= n.maxTotalHits || u <= (o.length ? 1 : 0)) break;
      for (; b.length; ) {
        const m = b.shift();
        if (i.has(m)) continue;
        const S = l.get(m), k = Array.from(S.text);
        if (o.length === 0) {
          k.length > u ? (S.text = k.slice(0, u).join(""), u = 0) : u -= k.length, o.push(S), i.add(m), x = !0;
          break;
        }
        const _ = k.length + 1;
        if (!(_ > u)) {
          u -= _, o.push(S), i.add(m), x = !0;
          break;
        }
      }
    }
    if (!x) break;
  }
  const d = o.map(() => !0), p = o.map(() => !0);
  for (let f = 1; f <= n.contextLines && u > 1; f++)
    for (let x = 0; x < o.length; x++) {
      const b = o[x], m = [];
      d[x] && m.push({ ordinal: b.ordinal - f, before: !0 }), p[x] && m.push({ ordinal: b.ordinal + f, before: !1 });
      for (const { ordinal: S, before: k } of m) {
        const _ = () => {
          k ? d[x] = !1 : p[x] = !1;
        };
        if (S < 1 || S > r || i.has(S) || u <= 1) {
          _();
          continue;
        }
        const g = t[S - 1];
        if (!g) {
          _();
          continue;
        }
        const T = Array.from(g.text).length + 1;
        if (T > u) {
          _();
          continue;
        }
        k ? b.contextBefore.unshift(g.text) : b.contextAfter.push(g.text), u -= T, i.add(S);
      }
    }
  return o;
}
function fE(e, t) {
  if (!e.length) return "";
  const n = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  for (const i of t)
    s.set(i.ordinal, i);
  for (const i of e) {
    n.set(i.ordinal, {
      ordinal: i.ordinal,
      lineNo: i.lineNo,
      text: i.text,
      isHit: !0
    });
    const o = i.contextBefore.length;
    for (let u = 0; u < o; u++) {
      const d = i.ordinal - (o - u);
      if (d < 1 || n.has(d)) continue;
      const p = s.get(d);
      n.set(d, {
        ordinal: d,
        lineNo: p?.lineNo ?? d,
        text: i.contextBefore[u],
        isHit: !1
      });
    }
    for (let u = 0; u < i.contextAfter.length; u++) {
      const d = i.ordinal + 1 + u;
      if (n.has(d)) continue;
      const p = s.get(d);
      n.set(d, {
        ordinal: d,
        lineNo: p?.lineNo ?? d,
        text: i.contextAfter[u],
        isHit: !1
      });
    }
  }
  const r = [...n.values()].sort((i, o) => i.ordinal - o.ordinal || i.lineNo - o.lineNo);
  if (!r.length) return "";
  const l = [];
  let a = [r[0]];
  for (let i = 1; i < r.length; i++) {
    const o = a[a.length - 1], u = r[i];
    u.ordinal === o.ordinal + 1 ? a.push(u) : (l.push(a), a = [u]);
  }
  return l.push(a), l.map((i) => {
    const o = i[0].lineNo, u = i[i.length - 1].lineNo;
    return [o === u ? `[L${o}]` : `[L${o}-L${u}]`, ...i.map((p) => p.text)].join(`
`);
  }).join(`

`);
}
const Fs = "recall-index-v1", Ol = /^recall-v1-([a-f0-9]{12})-([a-z0-9]{16})$/;
function bi(e) {
  return "recall-v1-" + pa(e).slice(0, 12) + "-";
}
function El(e, t) {
  const n = bi(e) + t;
  if (!Ol.test(n)) throw new Ne("invalid-vector-table");
  return n;
}
function Il() {
  let e = Promise.resolve();
  return function(n) {
    const s = e.then(n);
    return e = s.then(() => {
    }, () => {
    }), s;
  };
}
function pE(e) {
  const t = /* @__PURE__ */ new Map(), n = Il(), s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  async function l(m, S) {
    const k = await e.tryGetJson({ table: m, key: S });
    return k.found ? k.value : void 0;
  }
  async function a() {
    return await l(Fs, "epoch") ?? 0;
  }
  async function i() {
    return await l(Fs, "catalog") ?? {};
  }
  async function o(m, S) {
    if (m !== await a()) throw new Ne("cache-cleared");
    Xt(S);
  }
  async function u(m, S) {
    const k = S?.shards ?? [], _ = s.get(m), g = _ && _.shards.every((A, w) => k[w] === A);
    if (g && _.shards.length === k.length) return _.vectors;
    const T = new Map(g ? _.vectors : void 0);
    for (const A of k.slice(g ? _.shards.length : 0)) {
      if (!/^[a-z0-9-]+$/.test(A)) throw new Ne("invalid-shard");
      const w = "shard-" + A, [I, R] = await Promise.all([
        l(m, w + ".json"),
        e.getBlob({ table: m, key: w + ".bin" })
      ]);
      if (!I || !R || I.dimensions !== S?.actualDimensions || R.size !== I.hashes.length * I.dimensions * 4) throw new Ne("invalid-shard");
      const D = new Float32Array(await R.arrayBuffer());
      I.hashes.forEach((V, H) => {
        T.set(V, D.subarray(H * I.dimensions, (H + 1) * I.dimensions));
      });
    }
    if (T.size !== (S?.count ?? 0)) throw new Ne("invalid-manifest");
    return s.set(m, { shards: k, vectors: T }), T;
  }
  async function d(m, S) {
    const k = El(m, S), _ = await l(k, "manifest"), g = await u(k, _);
    return { actualDimensions: _?.actualDimensions ?? null, vectors: new Map(g) };
  }
  function p(m, S, k, _, g) {
    const T = El(m, S), A = t.get(T) ?? Il();
    return t.set(T, A), A(async () => {
      await o(k, g);
      const w = await l(T, "manifest"), I = await u(T, w), R = [..._].filter(([K]) => !I.has(K));
      if (!R.length) return 0;
      const D = w?.actualDimensions ?? R[0][1].length;
      if (!D || R.some(([, K]) => K.length !== D))
        throw new Ne("dimension-mismatch-rebuild");
      const V = R.map(([K]) => K), H = (w?.shards.length ?? 0) + "-" + pa(V.join(":")).slice(0, 16), ie = "shard-" + H, re = new Float32Array(D * R.length);
      R.forEach(([, K], ye) => re.set(K, ye * D));
      const ge = {
        count: I.size + R.length,
        actualDimensions: D,
        estimatedBytes: (w?.estimatedBytes ?? 0) + re.byteLength
      }, ne = [...w?.shards ?? [], H];
      return await o(k, g), await e.setBlob({ table: T, key: ie + ".bin", data: new Uint8Array(re.buffer, re.byteOffset, re.byteLength) }), await e.setJson({ table: T, key: ie + ".json", value: { hashes: V, dimensions: D } }), await n(async () => {
        const K = await i();
        await o(k, g), await e.setJson({ table: T, key: "manifest", value: { ...ge, shards: ne } });
        for (const [ye, pe] of R) I.set(ye, pe);
        s.set(T, { shards: ne, vectors: I }), await e.setJson({ table: Fs, key: "catalog", value: { ...K, [T]: ge } });
      }), R.length;
    });
  }
  async function f(m, S) {
    const k = El(m, S), _ = bi(m), g = await n(async () => {
      const [I, R] = await Promise.all([i(), e.listTables()]), D = { ...I };
      let V = !1;
      for (const H of /* @__PURE__ */ new Set([k, ...R, ...Object.keys(I)])) {
        if (!H.startsWith(_) || !Ol.test(H)) continue;
        const ie = await l(H, "manifest");
        if (!ie) {
          D[H] && (delete D[H], V = !0);
          continue;
        }
        const { count: re, actualDimensions: ge, estimatedBytes: ne } = ie, K = I[H];
        (K?.count !== re || K.actualDimensions !== ge || K.estimatedBytes !== ne) && (D[H] = { count: re, actualDimensions: ge, estimatedBytes: ne }, V = !0);
      }
      return V && await e.setJson({ table: Fs, key: "catalog", value: D }), D;
    });
    let T = 0, A = 0, w = 0;
    for (const [I, R] of Object.entries(g))
      !Ol.test(I) || !I.startsWith(_) || (w += R.estimatedBytes, I !== k && (T++, A += R.count));
    return { oldModelBuckets: T, oldModelEntries: A, estimatedBytes: w };
  }
  const x = Il();
  function b(m, S, k) {
    return x(async () => {
      if (m !== "all" && !S) throw new Ne("missing-chat");
      if (m === "old-models" && !k) throw new Ne("missing-model");
      await n(async () => {
        await e.setJson({ table: Fs, key: "epoch", value: await a() + 1 });
      });
      const _ = /* @__PURE__ */ new Set([...await e.listTables(), ...t.keys(), ...Object.keys(await i())]);
      for (const g of _) {
        if (!Ol.test(g) || m !== "all" && !g.startsWith(bi(S)) || m === "old-models" && g === El(S, k)) continue;
        const T = t.get(g) ?? Il();
        t.set(g, T), await T(async () => {
          await e.deleteTable({ table: g }), s.delete(g), await n(async () => {
            const A = { ...await i() };
            delete A[g], await e.setJson({ table: Fs, key: "catalog", value: A });
          });
        });
      }
    });
  }
  return { epoch: a, read: d, commit: p, stats: f, clearCache: b, flights: r };
}
const Vc = /* @__PURE__ */ new WeakMap();
function pf(e) {
  const t = Vc.get(e) ?? pE(e);
  return Vc.set(e, t), t;
}
let hE = 0;
function hf(e, t) {
  const n = Date.now();
  return {
    id: n.toString(36) + "-" + (++hE).toString(36),
    at: n,
    kind: e,
    stableChatId: t,
    status: "empty",
    queries: [],
    hits: [],
    reasons: [],
    cacheHits: 0,
    embeddedCount: 0,
    timings: { readMs: 0, embeddingMs: 0, bm25Ms: 0, rerankMs: 0, totalMs: 0 }
  };
}
function Nt(e) {
  return typeof e != "string" ? "" : e.replace(/authorization\s*[:=][^\r\n]*/gi, "[redacted]").replace(/(?:bearer\s+|(?:api[_-]?key|secret|token)["']?\s*[:=]\s*["']?)[^\s,;"']+/gi, "[redacted]").replace(/\bsk-[\w-]+/gi, "[redacted]");
}
function mE(e) {
  const { queryIndex: t, cosine: n, vectorRank: s, bm25: r, bm25Rank: l, rrf: a, rerank: i, rerankFallback: o, finalRank: u } = e;
  return { queryIndex: t, cosine: n, vectorRank: s, bm25: r, bm25Rank: l, rrf: a, rerank: i, rerankFallback: o, finalRank: u };
}
function gE(e) {
  return {
    lineNo: e.lineNo,
    ordinal: e.ordinal,
    text: Nt(e.text),
    matchedQueries: e.matchedQueries.filter(Number.isInteger),
    scores: e.scores.map(mE),
    contextBefore: e.contextBefore.map(Nt),
    contextAfter: e.contextAfter.map(Nt)
  };
}
function yi(e) {
  const { readMs: t, embeddingMs: n, bm25Ms: s, rerankMs: r, totalMs: l } = e.timings, a = e.windowRange;
  return {
    id: Nt(e.id),
    at: e.at,
    kind: e.kind,
    status: e.status,
    stableChatId: Nt(e.stableChatId),
    generationId: e.generationId && Nt(e.generationId),
    generationType: e.generationType,
    runId: e.runId && Nt(e.runId),
    sourceRunId: e.sourceRunId && Nt(e.sourceRunId),
    stateId: e.stateId && Nt(e.stateId),
    messageIndex: e.messageIndex,
    filePath: e.filePath && Nt(e.filePath),
    macroExpanded: e.macroExpanded,
    windowRange: a && { from: a.from, to: a.to, totalLines: a.totalLines, returnedLines: a.returnedLines },
    timings: { readMs: t, embeddingMs: n, bm25Ms: s, rerankMs: r, totalMs: l },
    cacheHits: e.cacheHits,
    embeddedCount: e.embeddedCount,
    hits: e.hits.map(gE),
    queries: e.queries.map(Nt),
    renderedPreview: e.renderedPreview && Nt(e.renderedPreview).slice(0, 500),
    reasons: e.reasons.filter((i) => typeof i == "string" && /^[a-z0-9-]{1,80}$/.test(i)).map(Nt)
  };
}
function vE() {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  function s() {
    for (const u of n)
      try {
        u();
      } catch {
      }
  }
  function r(u) {
    const d = t.get(u.stableChatId) ?? { entries: [], next: 0 };
    d.entries[d.next] = yi(u), d.next = (d.next + 1) % 100, t.set(u.stableChatId, d), s();
  }
  function l(u) {
    const d = [];
    for (const [p, { entries: f, next: x }] of t)
      if (!(u !== void 0 && p !== u))
        for (let b = 1; b <= f.length; b++)
          d.push(yi(f[(x - b + 100) % 100]));
    return u === void 0 ? d.sort((p, f) => f.at - p.at) : d;
  }
  function a(u) {
    return n.add(u), () => {
      n.delete(u);
    };
  }
  function i(u) {
    u === void 0 ? t.clear() : t.delete(u), s();
  }
  function o() {
    n.clear(), t.clear();
  }
  return { record: r, getTraces: l, subscribeTraces: a, clearTraces: i, dispose: o };
}
function co(e) {
  return new Map(e.map((t) => [t.hash, t]));
}
async function Wc(e, t, n, s) {
  const r = t?.stableChatId ?? "", l = io(s), a = co(n?.entries ?? []), [i, o] = e && r ? await Promise.all([
    e.read(r, l),
    e.stats(r, l)
  ]) : [null, { oldModelBuckets: 0, oldModelEntries: 0, estimatedBytes: 0 }];
  let u = 0;
  for (const d of a.keys()) i?.vectors.has(d) && u++;
  return {
    stableChatId: r,
    modelFingerprint: l,
    actualDimensions: i?.actualDimensions ?? null,
    resolvedPath: n?.path ?? null,
    pathSource: n?.pathSource ?? null,
    baseMessageIndex: t?.messageIndex ?? null,
    baseStateId: t?.stateId ?? null,
    totalLogicalLines: n?.logicalLines.length ?? 0,
    uniqueEntries: a.size,
    indexedUnique: u,
    pendingUnique: a.size - u,
    otherBranchEntries: (i?.vectors.size ?? 0) - u,
    ...o
  };
}
async function mf(e, t, n, s) {
  const r = io(s), l = await e?.read(n, r);
  return {
    store: e,
    epoch: t,
    chatId: n,
    fingerprint: r,
    vectors: l?.vectors ?? /* @__PURE__ */ new Map(),
    dimensions: l?.actualDimensions ?? s.dimensions
  };
}
async function bE(e, t, n, s) {
  const { store: r, epoch: l, chatId: a, fingerprint: i } = e, o = r?.flights ?? /* @__PURE__ */ new Map(), u = [], d = /* @__PURE__ */ new Map(), p = (f) => [l, i, f].join(":");
  for (const f of t) {
    const x = o.get(p(f.hash));
    x ? d.set(f.hash, x) : u.push(f);
  }
  if (u.length) {
    const f = oo(u.map((x) => x.text), n, s);
    u.forEach(({ hash: x }, b) => {
      const m = f.then((S) => S[b]);
      o.set(p(x), m), d.set(x, m);
    });
  }
  try {
    const f = await Gn(s, () => Promise.all(d.values()));
    if (e.dimensions ??= f[0].length, f.some((b) => b.length !== e.dimensions)) throw new Ne("dimension-mismatch-rebuild");
    const x = new Map([...d.keys()].map((b, m) => [b, f[m]]));
    r && await r.commit(a, i, l, x, s);
    for (const [b, m] of x) e.vectors.set(b, m);
    return u.length;
  } finally {
    for (const { hash: f } of u) o.delete(p(f));
  }
}
async function gf(e, t, n, s, r = 1 / 0, l) {
  const a = co(t), i = [...a.values()].filter((f) => !e.vectors.has(f.hash)), o = a.size - i.length, u = Math.min(r, Math.ceil(i.length / n.batchSize));
  let d = 0, p = o;
  for (let f = 0; f < u; f++) {
    Xt(s);
    const x = f * n.batchSize, b = i.slice(x, x + n.batchSize), m = { totalUnique: a.size, cachedUnique: o, currentBatch: f + 1, totalBatches: u };
    l?.({ ...m, phase: "embedding", completedUnique: p, newlyEmbedded: d }), d += await bE(e, b, n, s), p += b.length, l?.({ ...m, phase: "saving", completedUnique: p, newlyEmbedded: d });
  }
  return d;
}
async function vf(e, t, n, s) {
  if (!t.length) return [];
  const r = await Gn(s, (i) => s.requestModel("rerank", {
    endpoint: sl(n.endpoint, "rerank"),
    useProxy: n.useProxy,
    body: { model: n.model.trim(), query: e, documents: t, top_n: t.length, return_documents: !1 },
    ...s.ephemeralApiKey ? { ephemeralApiKey: s.ephemeralApiKey } : {}
  }, i)), l = r?.results ?? r?.data;
  if (!Array.isArray(l) || l.length !== t.length) throw new Ne("invalid-rerank-count");
  const a = [];
  for (const i of l) {
    const o = i?.index, u = i?.relevance_score ?? i?.score;
    if (!Number.isInteger(o) || o < 0 || o >= t.length || a[o] !== void 0 || !Number.isFinite(u)) throw new Ne("invalid-rerank-result");
    a[o] = u;
  }
  return a;
}
async function jc(e) {
  try {
    const t = e.getStore(), n = t ? pf(t) : null;
    return { store: n, epoch: await n?.epoch() ?? 0 };
  } catch {
    return null;
  }
}
function yE(e, t, n) {
  const s = [];
  for (const r of t) {
    const l = n.vectors.get(r.hash);
    if (!l) continue;
    let a = 0;
    for (let i = 0; i < e.length; i++) a += e[i] * l[i];
    s.push({ entry: r, score: Math.max(-1, Math.min(1, a)) });
  }
  return s.sort((r, l) => l.score - r.score);
}
function wE(e) {
  function t() {
    const s = e.getStore();
    return s ? pf(s) : null;
  }
  async function n(s, r, l, a) {
    const i = a?.started ?? performance.now(), o = s.mode === "push", u = Math.max(0, r.deadline - i), d = o ? Math.min(r.deadline, i + l.push.timeoutMs) : Math.min(r.deadline - Math.min(100, u / 10), i + 41900), { source: p } = r, f = hf(s.mode, p.stableChatId);
    f.runId = p.runId, p.kind === "committed" && (f.stateId = p.stateId, f.messageIndex = p.messageIndex), a && (f.generationId = a.frame.id, f.generationType = a.frame.type);
    const x = s.queries.map((V) => V.trim()).filter(Boolean);
    f.queries = x;
    const b = /* @__PURE__ */ new Set();
    let m = a?.document ?? null, S = [];
    const k = s.mode === "sandbox" ? s.rerankOverride : void 0, _ = { ...l.rerank };
    k?.enabled !== void 0 && (_.enabled = k.enabled), k?.threshold !== void 0 && (_.threshold = k.threshold);
    let g;
    const T = s.mode === "sandbox" || l.enabled && (o ? l.push.enabled : l.pull.enabled), A = s.filePath === void 0 ? void 0 : _s(s.filePath), w = s.filePath !== void 0 && (!A || s.mode !== "sandbox" && !l.pull.allowCustomFilePath);
    async function I(V) {
      const H = { ...r, signal: V, deadline: d }, ie = a?.snapshot ?? jc(e);
      if (m ??= await e.loadDocument(H, A ?? void 0), Xt(H), f.timings.readMs = performance.now() - i, !m) {
        b.add("no-document");
        return;
      }
      f.filePath = m.path;
      const re = m.logicalLines.length - s.excludeRecentLines, ge = m.entries.filter((ue) => ue.ordinal <= re);
      if (!ge.length) return;
      const ne = performance.now(), K = uE(ge), ye = x.map((ue) => K(ue));
      S = ye.map((ue, he) => qc([], ue, he, s.topK)), f.timings.bm25Ms = performance.now() - ne, Xt(H);
      const pe = performance.now(), $e = { requestModel: e.requestModel, signal: V, deadline: d };
      try {
        const ue = await ie;
        if (Xt(H), !ue) b.add("store-unavailable");
        else if (await e.hasCredential("embedding")) {
          const he = await mf(ue.store, ue.epoch, p.stableChatId, l.embedding);
          for (const ze of co(ge).keys()) he.vectors.has(ze) && f.cacheHits++;
          const Ke = await oo(x, l.embedding, $e, "query");
          if (he.dimensions ??= Ke[0].length, Ke[0].length !== he.dimensions) throw new Ne("dimension-mismatch-rebuild");
          try {
            const ze = Math.min(75, (d - performance.now()) / 5);
            await Gn({ signal: V, deadline: d - ze }, (Qe) => gf(
              he,
              ge,
              l.embedding,
              { ...$e, signal: Qe, deadline: d - ze },
              o ? 1 : 1 / 0,
              (lt) => {
                f.embeddedCount = lt.newlyEmbedded;
              }
            ));
          } catch (ze) {
            b.add(qs(ze, "index-incomplete"));
          }
          Xt(H), S = ye.map((ze, Qe) => qc(yE(Ke[Qe], ge, he), ze, Qe, s.topK));
        } else b.add("embedding-unconfigured");
      } catch (ue) {
        b.add(qs(ue, "embedding-failed"));
      }
      if (f.timings.embeddingMs = performance.now() - pe, Xt(H), !_.enabled || !S.some((ue) => ue.length)) return;
      const nt = performance.now(), ve = await e.hasCredential("rerank").catch(() => !1);
      await uf(x.length, _.concurrency, async (ue) => {
        const he = S[ue];
        if (he.length)
          try {
            if (!ve) throw new Ne("rerank-unconfigured");
            const Ke = await vf(x[ue], he.map((ze) => ze.entry.text), _, $e);
            he.forEach((ze, Qe) => {
              ze.score.rerank = Ke[Qe];
            });
          } catch (Ke) {
            b.add(qs(Ke, "rerank-failed"));
            for (const ze of he) ze.score.rerankFallback = !0;
          }
      }), f.timings.rerankMs = performance.now() - nt;
    }
    if (!T || !x.length || w)
      g = "skipped", b.add(T ? w ? "invalid-file-path" : "empty-query" : "disabled");
    else
      try {
        await Gn({ signal: r.signal, deadline: d }, I);
      } catch (V) {
        const H = qs(V, "search-failed");
        H === "timeout" ? g = o ? "timeout" : "partial" : g = H === "cancelled" ? "cancelled" : "error", b.add(H);
      }
    if (m && g !== "cancelled") {
      if (_.enabled)
        for (const V of S)
          for (const H of V) H.score.rerank === void 0 && (H.score.rerankFallback = !0);
      f.hits = dE(S, m.logicalLines, s, _.enabled ? _.threshold : null);
    }
    const R = ha(
      m ? fE(f.hits, m.logicalLines) : ""
    );
    f.renderedPreview = R, f.reasons = [...b];
    const D = b.size > 0 && !b.has("no-document") && g !== "skipped";
    return f.status = g ?? (D ? "partial" : f.hits.length ? "ok" : "empty"), f.timings.totalMs = performance.now() - i, { hits: f.hits, partial: D, reasons: f.reasons, traceId: f.id, trace: yi(f), renderedText: R };
  }
  return { getStore: t, search: n, snapshot: () => jc(e) };
}
function kE(e, t, n) {
  const s = [];
  return n.queryMode !== "tail" && s.push(Array.from(e.trim()).slice(0, n.userMaxChars).join("")), n.queryMode !== "user" && n.tailLines > 0 && s.push(...t.slice(-n.tailLines)), s.map((r) => r.trim()).filter(Boolean).join(`
`) || null;
}
function _E(e, t) {
  const n = "host" in e ? e.host : e;
  let s = Is("host" in e ? e.initialSettings ?? e.settings : t);
  const r = wE(n), l = vE();
  let a = 0, i = new AbortController(), o = !1, u = 0;
  function d(m) {
    return m ? AbortSignal.any([m, i.signal]) : i.signal;
  }
  function p(m, S, k = 1 / 0) {
    return { id: "recall-" + ++u, source: m, signal: S, deadline: k, cacheEpoch: 0, configRevision: a };
  }
  async function f(m) {
    const S = s;
    if (!S.enabled || !m.eligible || m.agentResume || m.dryRun || !S.window.enabled && !S.push.enabled) return null;
    const k = d(m.signal), _ = performance.now(), g = _ + S.push.timeoutMs, T = await Gn({ signal: k, deadline: g }, async (V) => {
      const H = await n.resolveBase({ ...m, signal: V });
      if (!H || H.stableChatId !== m.stableChatId) return null;
      const ie = p(H, V, g), re = S.push.enabled ? r.snapshot() : void 0;
      Xt(ie);
      const ge = await n.loadDocument(ie);
      return ge && { document: ge, source: H, task: ie, snapshot: re };
    }).catch(() => null);
    if (!T || k.aborted) return null;
    const { document: A, source: w, task: I } = T, R = A.logicalLines.slice(-500).map((V) => V.text), D = {
      schemaVersion: 1,
      generationId: m.id,
      stableChatId: m.stableChatId,
      sourceRunId: w.runId,
      sourceStateId: w.stateId,
      sourcePath: A.path,
      sourceFileSha256: A.sha256,
      tailLines: Object.freeze(R),
      totalLines: A.logicalLines.length,
      defaultFrom: S.window.from,
      defaultTo: S.window.to,
      windowEnabled: S.window.enabled,
      pushEnabled: S.push.enabled,
      pushText: ""
    };
    if (S.push.enabled) {
      const V = S.push, H = kE(m.latestUserMessage, R, V), ie = await r.search({
        mode: "push",
        queries: H ? [H] : [],
        topK: V.topK,
        excludeRecentLines: V.excludeRecentLines,
        contextLines: V.contextLines,
        maxTotalHits: V.topK,
        maxTotalChars: V.maxChars
      }, { ...I, signal: k }, S, { document: A, frame: m, started: _, snapshot: T.snapshot });
      if (k.aborted) return null;
      D.pushText = ie.renderedText, D.pushTraceId = ie.traceId, l.record(ie.trace);
    }
    return Object.freeze(D);
  }
  return {
    getSettings: () => Is(s),
    updateSettings(m) {
      o || (s = Is(m), a++, i.abort(), i = new AbortController());
    },
    getConfigRevision: () => a,
    prewarm: f,
    rebuild: async (m, S, k) => {
      const _ = s.embedding, g = p(m, d(S));
      let T = {
        phase: "scanning",
        totalUnique: 0,
        completedUnique: 0,
        cachedUnique: 0,
        newlyEmbedded: 0,
        currentBatch: 0,
        totalBatches: 0
      };
      const A = (w) => {
        T = w, k({ ...w });
      };
      A(T);
      try {
        return await Gn(g, async (w) => {
          const I = r.getStore();
          if (!I) throw new Ne("store-unavailable");
          g.cacheEpoch = await I.epoch();
          const R = await n.loadDocument({ ...g, signal: w });
          if (!R) throw new Ne("no-document");
          const D = await mf(I, g.cacheEpoch, m.stableChatId, _);
          if (R.entries.some((H) => !D.vectors.has(H.hash)) && !await n.hasCredential("embedding"))
            throw new Ne("embedding-unconfigured");
          await gf(D, R.entries, _, { ...g, signal: w, requestModel: n.requestModel }, 1 / 0, A);
          const V = await Wc(I, m, R, _);
          return Xt({ ...g, signal: w }), A({
            ...T,
            phase: "done",
            totalUnique: V.uniqueEntries,
            completedUnique: V.indexedUnique,
            cachedUnique: V.indexedUnique - T.newlyEmbedded
          }), V;
        });
      } catch (w) {
        const I = qs(w, "rebuild-failed");
        throw A({ ...T, phase: I === "cancelled" ? "cancelled" : "error", message: I }), new Ne(I);
      }
    },
    testModel: async (m, S = {}, k) => {
      const _ = performance.now(), g = cf(s, { [m]: S }), T = sl(g[m].endpoint, m), A = {
        signal: d(k),
        deadline: _ + 41900,
        requestModel: n.requestModel,
        ephemeralApiKey: S.ephemeralApiKey
      };
      try {
        const w = m === "embedding" ? { dimensions: (await oo(["连接测试"], g.embedding, A))[0].length } : { sampleScores: await vf("记忆", ["记忆召回", "天气预报"], g.rerank, A) };
        return { ok: !0, service: m, resolvedUrl: T, latencyMs: performance.now() - _, ...w };
      } catch (w) {
        return {
          ok: !1,
          service: m,
          resolvedUrl: T,
          latencyMs: performance.now() - _,
          errorMessage: qs(w, "model-request-failed")
        };
      }
    },
    async search(m, S) {
      const k = await r.search(m, { ...S, signal: d(S.signal) }, s);
      return o || l.record(k.trace), k;
    },
    async inspectIndex(m) {
      const S = s.embedding, k = m ? await n.loadDocument(p(m, i.signal)) : null;
      return Wc(r.getStore(), m, k, S);
    },
    async clearCache(m, S) {
      const k = r.getStore();
      if (!k) throw new Ne("store-unavailable");
      const _ = m === "all" ? void 0 : S ?? (await n.resolveCurrentChatBase())?.stableChatId;
      await k.clearCache(m, _, io(s.embedding));
    },
    getTraces: l.getTraces,
    subscribeTraces: l.subscribeTraces,
    clearTraces: l.clearTraces,
    recordWindowExpansion(m, S) {
      if (o) return;
      const k = hf("window", m.stableChatId);
      k.generationId = m.generationId, k.sourceRunId = m.sourceRunId, k.stateId = m.sourceStateId, k.filePath = m.sourcePath, k.windowRange = { ...S, totalLines: m.totalLines }, k.macroExpanded = !0, k.status = S.returnedLines ? "ok" : "empty", l.record(k);
    },
    dispose() {
      o = !0, i.abort(), l.dispose();
    }
  };
}
function xE(e) {
  if (e?.status === 404) return !0;
  const n = String(e ?? "");
  return /\b404\b|Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(n);
}
const Ja = "tt-persist-reader", Za = "recall-secrets-v1", Gc = ["embedding", "rerank"];
function Us(e) {
  const t = e.trim();
  if (!t) return "";
  if (t.length < 8)
    return "****";
  const n = t.match(/^[A-Za-z]{2,4}-/);
  return n && t.length >= 10 ? `${n[0]}***${t.slice(-4)}` : `***${t.slice(-4)}`;
}
function SE(e) {
  if (!e || typeof e != "object") return null;
  const t = e.apiKey;
  if (typeof t != "string") return null;
  const n = t.trim();
  return n.length > 0 ? n : null;
}
function TE(e, t = "extension-store") {
  let n = t;
  const s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  async function l(k) {
    if (r.has(k))
      return r.get(k) ?? null;
    const _ = e();
    if (!_?.tryGetJson)
      return null;
    try {
      const g = await _.tryGetJson({
        namespace: Ja,
        table: Za,
        key: k
      }), T = g?.found ? SE(g.value) : null;
      return r.set(k, T), T;
    } catch {
      return null;
    }
  }
  async function a(k) {
    r.set(k, null);
    const _ = e();
    if (_?.deleteJson)
      try {
        await _.deleteJson({
          namespace: Ja,
          table: Za,
          key: k
        });
      } catch (g) {
        xE(g);
      }
  }
  async function i(k, _) {
    const g = e();
    if (!g?.setJson)
      return !1;
    try {
      return await g.setJson({
        namespace: Ja,
        table: Za,
        key: k,
        value: { apiKey: _ }
      }), r.set(k, _), !0;
    } catch {
      return !1;
    }
  }
  function o() {
    return n;
  }
  function u(k) {
    n = k;
  }
  async function d(k) {
    if (k === n) return;
    const _ = n;
    if (n = k, _ === "extension-store" && k === "session") {
      for (const g of Gc) {
        const T = await l(g);
        T && !s.has(g) && s.set(g, T), await a(g);
      }
      return;
    }
    if (_ === "session" && k === "extension-store")
      for (const g of Gc) {
        const T = s.get(g);
        T && await i(g, T) && s.delete(g);
      }
  }
  async function p(k) {
    if (n === "session")
      return s.get(k) ?? null;
    const _ = await l(k);
    return _ || (s.get(k) ?? null);
  }
  async function f(k) {
    return !!await p(k);
  }
  async function x(k) {
    if (n === "session") {
      const T = s.get(k);
      return T ? {
        configured: !0,
        storage: "session",
        maskedPreview: Us(T)
      } : { configured: !1, storage: "none" };
    }
    const _ = await l(k);
    if (_)
      return {
        configured: !0,
        storage: "extension-store",
        maskedPreview: Us(_)
      };
    const g = s.get(k);
    return g ? {
      configured: !0,
      storage: "session",
      maskedPreview: Us(g)
    } : { configured: !1, storage: "none" };
  }
  async function b(k, _) {
    const g = typeof _ == "string" ? _.trim() : "";
    return g ? n === "session" ? (s.set(k, g), await a(k), {
      configured: !0,
      storage: "session",
      maskedPreview: Us(g)
    }) : await i(k, g) ? (s.delete(k), {
      configured: !0,
      storage: "extension-store",
      maskedPreview: Us(g)
    }) : (s.set(k, g), {
      configured: !0,
      storage: "session",
      maskedPreview: Us(g)
    }) : await m(k);
  }
  async function m(k) {
    return s.delete(k), await a(k), { configured: !1, storage: "none" };
  }
  function S() {
    s.clear(), r.clear();
  }
  return {
    getStorageMode: o,
    initStorageMode: u,
    switchStorageMode: d,
    getApiKey: p,
    has: f,
    save: b,
    clear: m,
    getStatus: x,
    dispose: S
  };
}
function CE() {
  try {
    return typeof window < "u" ? window.SillyTavern?.getContext?.() ?? null : null;
  } catch {
    return null;
  }
}
const Yc = Symbol.for("tt-persist-reader.recall.bridge.v1"), bf = {
  ok: !1,
  filePath: null,
  hits: [],
  partial: !1,
  reasons: ["extension_inactive"],
  renderedText: ""
};
function EE() {
  let e = null;
  return {
    version: 1,
    getFrozenExtra: () => e,
    setFrozenExtra: (t) => {
      e = t ? uo(t) : null;
    },
    recordWindowExpansion: () => {
    },
    onGenerateInterceptor: () => {
    },
    executeSearchTool: async () => ({ ...bf }),
    registeredProviders: /* @__PURE__ */ new WeakSet(),
    registeredNewMacros: /* @__PURE__ */ new WeakSet(),
    registeredLegacyMacros: /* @__PURE__ */ new WeakSet(),
    registeredToolsApis: /* @__PURE__ */ new WeakSet(),
    toolRegisteredState: /* @__PURE__ */ new WeakMap()
  };
}
function sr() {
  const e = globalThis, t = e[Yc];
  if (t && t.version === 1)
    return t;
  const n = EE();
  return e[Yc] = n, n;
}
function IE() {
  const e = sr();
  e.setFrozenExtra(null), e.recordWindowExpansion = () => {
  }, e.onGenerateInterceptor = () => {
  }, e.executeSearchTool = async () => ({ ...bf });
}
function uo(e) {
  const t = {
    schemaVersion: 1,
    generationId: String(e.generationId),
    stableChatId: String(e.stableChatId),
    sourceRunId: String(e.sourceRunId),
    sourceStateId: String(e.sourceStateId),
    sourcePath: String(e.sourcePath),
    sourceFileSha256: String(e.sourceFileSha256),
    tailLines: Array.isArray(e.tailLines) ? e.tailLines.map((n) => String(n)) : [],
    totalLines: Number.isFinite(e.totalLines) ? Number(e.totalLines) : 0,
    defaultFrom: Number.isFinite(e.defaultFrom) ? Number(e.defaultFrom) : 1,
    defaultTo: Number.isFinite(e.defaultTo) ? Number(e.defaultTo) : 1,
    pushText: typeof e.pushText == "string" ? e.pushText : "",
    windowEnabled: !!e.windowEnabled,
    pushEnabled: !!e.pushEnabled
  };
  return typeof e.pushTraceId == "string" && e.pushTraceId && (t.pushTraceId = e.pushTraceId), t;
}
function yf(e) {
  if (!e || typeof e != "object") return null;
  const t = e.extra;
  if (!t || typeof t != "object") return null;
  const n = t.ttPersistReaderRecall;
  if (!n || typeof n != "object") return null;
  const s = n;
  return s.schemaVersion !== 1 ? null : s;
}
function AE(e) {
  if (!e || typeof e != "object") return [];
  const t = e.unnamedArgs ?? e.args ?? e.list;
  if (!Array.isArray(t)) return [];
  const n = t.map(
    (s) => s == null ? "" : String(s).trim()
  );
  for (; n.length > 0 && n[n.length - 1] === ""; )
    n.pop();
  return n;
}
function Qc(e, t) {
  const n = yf(e);
  if (!n || !n.windowEnabled)
    return "";
  try {
    const s = oE(n, t), r = s.range ?? (typeof s.from == "number" && typeof s.to == "number" && typeof s.returnedLines == "number" && !s.reason ? {
      from: s.from,
      to: s.to,
      returnedLines: s.returnedLines
    } : void 0);
    if (r)
      try {
        sr().recordWindowExpansion(n, r);
      } catch {
      }
    return ha(s.text);
  } catch {
    return "";
  }
}
function Xc(e) {
  const t = yf(e);
  if (!t || !t.pushEnabled || !t.pushText)
    return "";
  try {
    return ha(t.pushText);
  } catch {
    return "";
  }
}
function ME(e) {
  if (!e) return "unknown";
  const t = typeof e.macros?.register == "function", n = typeof e.registerMacro == "function", s = e.powerUserSettings?.experimental_macro_engine;
  return s === !0 ? t ? "new" : "unknown" : s === !1 ? n ? "legacy" : t ? "new" : "unknown" : t ? "new" : n ? "legacy" : "unknown";
}
function RE(e) {
  const t = sr();
  t.recordWindowExpansion = e.recordWindowExpansion;
  const n = (e.getContext ?? CE)(), s = ME(n);
  if (!n)
    return { mode: "unknown", registered: !1 };
  const r = n.macros?.envBuilder?.registerProvider;
  if (typeof r == "function" && !t.registeredProviders.has(r))
    try {
      r.call(n.macros.envBuilder, (l) => {
        if (!l || typeof l != "object") return;
        (!l.extra || typeof l.extra != "object") && (l.extra = {});
        const a = t.getFrozenExtra();
        l.extra.ttPersistReaderRecall = a ? uo(a) : null;
      }), t.registeredProviders.add(r);
    } catch (l) {
      console.warn("[Persist Reader] Failed to register macro env provider:", l);
    }
  if (s === "new") {
    const l = n.macros?.register;
    if (typeof l != "function")
      return { mode: "unknown", registered: !1 };
    if (!t.registeredNewMacros.has(l))
      try {
        l.call(n.macros, "persist_summaries", {
          description: "Render a chronological window of recent summary lines from persist/summaries.md.",
          unnamedArgs: [
            { name: "from", type: "string", optional: !0 },
            { name: "to", type: "string", optional: !0 }
          ],
          strictArgs: !1,
          handler: (a) => Qc(a?.env, AE(a))
        }), l.call(n.macros, "persist_recall", {
          description: "Render semantic push-recalled summary lines from persist/summaries.md.",
          unnamedArgs: [],
          strictArgs: !1,
          handler: (a) => Xc(a?.env)
        }), t.registeredNewMacros.add(l);
      } catch (a) {
        return console.warn("[Persist Reader] Failed to register native recall macros:", a), { mode: s, registered: !1 };
      }
    return { mode: "new", registered: !0 };
  }
  if (s === "legacy") {
    const l = n.registerMacro;
    if (typeof l != "function")
      return { mode: "unknown", registered: !1 };
    if (!t.registeredLegacyMacros.has(l))
      try {
        l.call(
          n,
          "persist_summaries",
          (a, i) => Qc(i, []),
          "Render the configured window of recent summary lines from persist/summaries.md."
        ), l.call(
          n,
          "persist_recall",
          (a, i) => Xc(i),
          "Render semantic push-recalled summary lines from persist/summaries.md."
        ), t.registeredLegacyMacros.add(l);
      } catch (a) {
        return console.warn("[Persist Reader] Failed to register legacy recall macros:", a), { mode: s, registered: !1 };
      }
    return { mode: "legacy", registered: !0 };
  }
  return { mode: "unknown", registered: !1 };
}
const Xl = 40, wi = 20, $E = 3, LE = 16;
function PE(e = "Operation aborted") {
  const t = new Error(e);
  return t.name = "AbortError", t;
}
function Rt(e) {
  if (e?.aborted)
    throw PE();
}
function wf(e) {
  if (!e || e.is_user === !0 || e.is_system === !0)
    return null;
  const t = e.extra?.tauritavern?.agent;
  if (!t || typeof t != "object")
    return null;
  const n = typeof t.runId == "string" ? t.runId.trim() : "", s = typeof t.persistStateId == "string" ? t.persistStateId.trim() : "";
  if (!n || !s || typeof t.persistStateStatus == "string" && t.persistStateStatus.length > 0 && t.persistStateStatus !== "committed")
    return null;
  const r = typeof e.swipe_id == "number" && Number.isInteger(e.swipe_id) && e.swipe_id >= 0 ? e.swipe_id : 0;
  return { runId: n, stateId: s, swipeIndex: r };
}
function OE(e, t, n, s) {
  return !e || s || e.type !== "regenerate" && e.type !== "swipe" || e.originalLastIndex === null || e.originalLastRunId === null || e.originalLastStateId === null ? !1 : t === e.originalLastIndex && n.runId === e.originalLastRunId && n.stateId === e.originalLastStateId;
}
async function Jc(e, t, n, s) {
  let r = await e.readHistoryTail(t, Xl), l = !1;
  for (let a = 0; a < wi; a++) {
    if (s?.signal.aborted)
      return null;
    for (let o = r.messages.length - 1; o >= 0; o--) {
      const u = r.startIndex + o, d = wf(r.messages[o]);
      if (d) {
        if (OE(s, u, d, l)) {
          l = !0;
          continue;
        }
        return {
          kind: "committed",
          stableChatId: n,
          runId: d.runId,
          stateId: d.stateId,
          messageIndex: u,
          swipeIndex: d.swipeIndex
        };
      }
    }
    if (!r.hasMoreBefore || a + 1 >= wi)
      break;
    const i = await e.readHistoryBefore(t, r, Xl);
    if (i.startIndex >= r.startIndex)
      break;
    r = i;
  }
  return null;
}
function NE(e) {
  const t = e.lastIndexOf("/");
  return t >= 0 ? e.slice(t + 1) : e;
}
function DE(e, t, n, s) {
  const r = [];
  for (const [a, i] of n.files) {
    const o = s.has(a);
    r.push({
      path: a,
      name: NE(a),
      changeKind: o ? "modified" : "unchanged",
      sha256: i.sha256,
      bytes: i.bytes,
      deletedInTarget: !1,
      source: o ? "events" : "snapshot"
    });
  }
  r.sort((a, i) => a.path.localeCompare(i.path));
  const l = [...new Set(r.map((a) => a.source))];
  return {
    versionId: `running:${e.runId}:${e.invocationId}`,
    runId: e.runId,
    stateId: `running:${e.runId}`,
    baseStateId: t,
    source: "snapshot",
    issues: [],
    stateMismatch: !1,
    files: r,
    byPath: new Map(r.map((a) => [a.path, a])),
    sourcesUsed: l,
    mayBeIncomplete: !1
  };
}
async function FE(e, t, n) {
  const s = [];
  let r = 0;
  for (let l = 0; l < LE; l++) {
    Rt(n);
    const a = await e.readRunEvents({ runId: t, afterSeq: r, limit: 500 });
    Rt(n);
    const i = a.events.filter((o) => o.seq > r);
    if (i.length === 0 || a.maxSeq === null || a.maxSeq <= r || (s.push(...i), a.events.length < 500))
      break;
    r = a.maxSeq;
  }
  return s.sort((l, a) => l.seq - a.seq), s;
}
function Zc(e, t, n, s) {
  if (e.stateMismatch)
    return null;
  if (s) {
    if (!n)
      return null;
    const a = _s(s);
    if (!a)
      return null;
    const i = e.byPath.get(a);
    return !i || i.source === "manual" || i.deletedInTarget ? null : { path: a, pathSource: "tool-arg" };
  }
  const r = iE(e, {
    mode: t.pathMode,
    manualPath: t.manualPath
  });
  if (!r)
    return null;
  const l = e.byPath.get(r.path);
  return !l || l.source === "manual" || l.deletedInTarget ? null : r;
}
function UE(e) {
  const { host: t, getSettings: n } = e;
  async function s(o) {
    if (o.signal.aborted || typeof t.getCurrentChatKey != "function") return null;
    const { stableChatId: u, handle: d } = await t.getCurrentChatKey();
    return o.signal.aborted || !d || !u || o.stableChatId && u !== o.stableChatId ? null : await Jc(t, d, u, o);
  }
  async function r() {
    if (typeof t.getCurrentChatKey != "function") return null;
    const { stableChatId: o, handle: u } = await t.getCurrentChatKey();
    return !u || !o ? null : await Jc(t, u, o, null);
  }
  async function l(o, u, d) {
    if (Rt(u.signal), typeof t.getCurrentChatKey != "function") return null;
    const { stableChatId: p, handle: f } = await t.getCurrentChatKey();
    if (Rt(u.signal), !f || !p || p !== o.stableChatId)
      return null;
    let x = await t.readHistoryTail(f, Xl);
    Rt(u.signal);
    let b = Fr(x.messages, x.startIndex), m = x.startIndex <= o.messageIndex ? 1 : 0;
    for (let A = 1; A < wi && !(!x.hasMoreBefore || m >= $E); A++) {
      const w = await t.readHistoryBefore(f, x, Xl);
      if (Rt(u.signal), w.startIndex >= x.startIndex) break;
      x = w, b = fi(
        b,
        Fr(x.messages, x.startIndex)
      ), x.startIndex <= o.messageIndex && (m += 1);
    }
    let S = null;
    for (const A of b) {
      if (A.messageIndex !== o.messageIndex) continue;
      const w = A.swipes.find(
        (I) => I.swipeIndex === o.swipeIndex && I.runId === o.runId && I.stateId === o.stateId
      );
      if (w) {
        S = w;
        break;
      }
    }
    S || (S = {
      id: Ad(o.messageIndex, o.swipeIndex, o.runId, o.stateId),
      messageIndex: o.messageIndex,
      swipeIndex: o.swipeIndex,
      isActiveSwipe: !0,
      runId: o.runId,
      stateId: o.stateId,
      baseStateId: null,
      changeCount: 0,
      status: "committed",
      characterName: "Assistant",
      previewSnippet: ""
    }), Rt(u.signal);
    const k = await Vd(
      S,
      b,
      {
        readRunEvents: (A) => t.readRunEvents(A),
        readWorkspaceFile: (A, w) => t.readWorkspaceFile(A, w)
      },
      []
    );
    Rt(u.signal);
    const _ = n(), g = Zc(k, _, !0, d);
    if (!g)
      return null;
    Rt(u.signal);
    const T = await t.readWorkspaceFile(o.runId, g.path);
    return Rt(u.signal), T ? Bc(T.text, {
      source: o,
      path: g.path,
      pathSource: g.pathSource,
      sha256: T.sha256
    }) : null;
  }
  async function a(o, u, d) {
    Rt(u.signal);
    const p = await t.readWorkspaceFile(o.runId, "input/persist_snapshot.json");
    Rt(u.signal);
    let f = null, x = { files: /* @__PURE__ */ new Map(), directories: /* @__PURE__ */ new Set() };
    if (p) {
      const w = to(p.text);
      w.ok && (f = w.snapshot.baseStateId, x = {
        files: new Map(
          w.snapshot.files.map((I) => [
            I.path,
            { sha256: I.sha256, bytes: I.bytes }
          ])
        ),
        directories: new Set(w.snapshot.directories)
      });
    }
    let b = [];
    try {
      b = await FE(t, o.runId, u.signal);
    } catch (w) {
      if (u.signal.aborted)
        throw w;
      b = [];
    }
    const m = [], S = /* @__PURE__ */ new Set();
    for (const w of b) {
      const I = w.payload;
      if (!(!I || typeof I != "object")) {
        if (w.type === "workspace_file_written" || w.type === "workspace_patch_applied") {
          const R = qt(String(I.path ?? ""));
          R && (m.push({ kind: "modified", path: R }), S.add(R));
        } else if (w.type === "workspace_file_deleted") {
          const R = qt(String(I.path ?? ""));
          R && (m.push({ kind: "deleted", path: R }), S.delete(R));
        } else if (w.type === "persistent_changes_committed") {
          const R = no(I.changes);
          if (R)
            for (const D of R)
              m.push(D), D.kind === "deleted" || D.kind === "directory_deleted" ? S.delete(D.path) : (D.kind === "added" || D.kind === "modified") && S.add(D.path);
        }
      }
    }
    const k = qd(x, m);
    if (k.files.size === 0)
      return null;
    const _ = DE(o, f, k, S), g = n(), T = Zc(
      _,
      g,
      g.pull.allowCustomFilePath,
      d
    );
    if (!T)
      return null;
    Rt(u.signal);
    const A = await t.readWorkspaceFile(o.runId, T.path);
    return Rt(u.signal), A ? Bc(A.text, {
      source: o,
      path: T.path,
      pathSource: T.pathSource,
      sha256: A.sha256
    }) : null;
  }
  async function i(o, u) {
    return o.source.kind === "running" ? await a(o.source, o, u) : await l(o.source, o, u);
  }
  return {
    resolveBase: s,
    resolveCurrentChatBase: r,
    loadDocument: i
  };
}
function BE() {
  try {
    return typeof window < "u" ? window.SillyTavern?.getContext?.() ?? null : null;
  } catch {
    return null;
  }
}
const HE = "ttPersistReaderRecallInterceptor", eu = /* @__PURE__ */ new Set(["normal", "regenerate", "swipe"]), tu = 2e3;
let nu = 0;
function zE() {
  return nu += 1, `gen_${Date.now()}_${nu}`;
}
function KE(e) {
  if (e == null || e === "")
    return "normal";
  if (typeof e != "string")
    return "unknown";
  const t = e.trim().toLowerCase();
  return !t || t === "normal" ? "normal" : t === "regenerate" ? "regenerate" : t === "swipe" ? "swipe" : t === "continue" ? "continue" : t === "quiet" ? "quiet" : t === "impersonate" ? "impersonate" : "unknown";
}
function qE(e, t) {
  const n = e.replace(/\r\n?/g, `
`).trim();
  if (!n || t <= 0) return "";
  if (n.length <= t) return n;
  const s = Array.from(n);
  return s.length <= t ? n : s.slice(0, t).join("").trimEnd();
}
function su(e, t) {
  if (!Array.isArray(e) || e.length === 0) return "";
  for (let n = e.length - 1; n >= 0; n--) {
    const s = e[n];
    if (!s || s.is_user !== !0 || s.is_system === !0 || typeof s.mes != "string") continue;
    const r = s.mes.trim();
    if (r)
      return qE(r, t);
  }
  return "";
}
function VE(e) {
  if (!Array.isArray(e) || e.length === 0)
    return {
      originalLastIndex: null,
      originalLastRunId: null,
      originalLastStateId: null
    };
  const t = e.length - 1, n = e[t];
  if (!n || n.is_user === !0 || n.is_system === !0)
    return {
      originalLastIndex: null,
      originalLastRunId: null,
      originalLastStateId: null
    };
  const s = wf(n);
  return {
    originalLastIndex: t,
    originalLastRunId: s?.runId ?? null,
    originalLastStateId: s?.stateId ?? null
  };
}
async function WE(e) {
  const t = e.getExtensionStore?.();
  if (!t?.tryGetJson)
    return !1;
  try {
    const n = await t.tryGetJson({
      namespace: "agent-system",
      key: "settings"
    });
    return !n?.found || !n.value || typeof n.value != "object" ? !1 : n.value.agentModeEnabled === !0;
  } catch {
    return !1;
  }
}
function jE() {
  if (typeof window > "u") return;
  const e = sr();
  window[HE] = (t, n, s, r) => e.onGenerateInterceptor(t, n, s, r);
}
function GE(e) {
  const { host: t, runtime: n, onChatChanged: s, onMessagesMutated: r } = e, l = e.getContext ?? BE, a = sr();
  let i = null, o = !1;
  function u(m) {
    (!m || i === m) && a.setFrozenExtra(null);
  }
  function d() {
    i && (i.controller.abort(), i = null), a.setFrozenExtra(null);
  }
  function p(m, S, k) {
    d();
    const _ = l(), g = KE(m), T = !!k || !!S?.dryRun, A = !!S?.agentResume, w = VE(_?.chat), I = new AbortController(), R = n.getSettings(), D = Math.max(R.push.userMaxChars || 400, tu), V = su(_?.chat, D), H = {
      id: zE(),
      stableChatId: "",
      type: g,
      dryRun: T,
      agentResume: A,
      eligible: !1,
      signal: I.signal,
      startedAt: Date.now(),
      originalLastIndex: w.originalLastIndex,
      originalLastRunId: w.originalLastRunId,
      originalLastStateId: w.originalLastStateId,
      latestUserMessage: V
    }, ie = R.enabled && !T && !A && eu.has(g) && !_?.groupId, re = (async () => {
      if (!ie || o || I.signal.aborted) {
        H.eligible = !1;
        return;
      }
      const [ne, K] = await Promise.all([
        WE(t),
        typeof t.getCurrentChatKey == "function" ? t.getCurrentChatKey().catch(() => ({ chatRef: null, stableChatId: null, handle: null })) : Promise.resolve({ chatRef: null, stableChatId: null, handle: null })
      ]);
      if (o || I.signal.aborted) {
        H.eligible = !1;
        return;
      }
      const pe = !!l()?.groupId || K.chatRef?.kind === "group", $e = K.stableChatId ?? "";
      H.stableChatId = $e;
      const nt = n.getSettings();
      H.eligible = !!(nt.enabled && ne && !pe && $e.length > 0 && !H.dryRun && !H.agentResume && eu.has(H.type));
    })().catch(() => {
      H.eligible = !1;
    }), ge = {
      frame: H,
      controller: I,
      readyPromise: re,
      prewarmPromise: null
    };
    return i = ge, ge;
  }
  function f(m) {
    if (m.prewarmPromise)
      return m.prewarmPromise;
    const S = (async () => {
      if (await m.readyPromise, o || m.controller.signal.aborted || i !== m)
        return null;
      if (!m.frame.eligible)
        return u(m), null;
      const k = await n.prewarm(m.frame);
      return o || m.controller.signal.aborted || i !== m ? null : (a.setFrozenExtra(k ? uo(k) : null), k);
    })().catch(() => (u(m), null));
    return m.prewarmPromise = S, S;
  }
  a.onGenerateInterceptor = async (m, S, k, _) => {
    if (o) return;
    const g = l(), T = Array.isArray(g?.chat) ? g.chat : Array.isArray(m) ? m : [], A = n.getSettings(), w = Math.max(A.push.userMaxChars || 400, tu), I = su(T, w);
    let R = i;
    if (R || (R = p(_, void 0, !1)), R.frame.latestUserMessage = I, R.frame.dryRun || R.frame.agentResume) {
      u(R);
      return;
    }
    await f(R);
  }, jE();
  const x = t.subscribeRecallEvents?.({
    onGenerationStarted: async (m, S, k) => {
      if (o) return;
      await p(m, S, k).readyPromise;
    },
    onGenerationAfterCommands: () => {
    },
    onGenerateAfterData: async (m, S) => {
      if (o) return;
      const k = i;
      if (!k) {
        S && a.setFrozenExtra(null);
        return;
      }
      if (k.frame.dryRun) {
        u(k);
        return;
      }
      if (k.prewarmPromise) {
        await k.prewarmPromise;
        return;
      }
      S || await f(k);
    },
    onGenerationEnded: () => {
      o || (i = null, a.setFrozenExtra(null));
    },
    onGenerationStopped: () => {
      o || d();
    },
    onChatChanged: () => {
      o || (d(), s?.());
    },
    onMessageReceived: () => {
      o || r?.();
    },
    onMessageSwiped: () => {
      o || r?.();
    },
    onMessageDeleted: () => {
      o || r?.();
    },
    onMessageUpdated: () => {
      o || r?.();
    }
  }) ?? (() => {
  });
  function b() {
    o || (o = !0, d(), x(), a.onGenerateInterceptor = () => {
    });
  }
  return {
    dispose: b
  };
}
const ru = "tt-persist-reader", lu = "recall-config-v1", au = "settings", YE = 120;
function iu(e) {
  return {
    schemaVersion: 1,
    enabled: e.enabled,
    pathMode: e.pathMode,
    manualPath: e.manualPath,
    credentialStorage: e.credentialStorage,
    window: { ...e.window },
    push: { ...e.push },
    pull: { ...e.pull },
    embedding: { ...e.embedding },
    rerank: { ...e.rerank }
  };
}
function ou(e, t) {
  e.schemaVersion = t.schemaVersion, e.enabled = t.enabled, e.pathMode = t.pathMode, e.manualPath = t.manualPath, e.credentialStorage = t.credentialStorage, Object.assign(e.window, t.window), Object.assign(e.push, t.push), Object.assign(e.pull, t.pull), Object.assign(e.embedding, t.embedding), Object.assign(e.rerank, t.rerank);
}
function QE(e) {
  const t = /* @__PURE__ */ ra(iu(of));
  let n = null, s = 0, r = 0, l = null, a = !1, i = [];
  function o() {
    return Is(iu(t));
  }
  function u(_) {
    if (i.length === 0) return;
    const g = [];
    for (const T of i)
      T.targetRev <= _ ? T.resolve() : g.push(T);
    i = g;
  }
  function d(_) {
    return r >= _ ? Promise.resolve() : new Promise((g) => {
      i.push({ targetRev: _, resolve: g });
    });
  }
  async function p(_) {
    const g = e();
    if (g?.setJson)
      try {
        await g.setJson({
          namespace: ru,
          table: lu,
          key: au,
          value: _
        });
      } catch (T) {
        console.warn("[Persist Reader] Failed to persist recall settings to api.extension.store.", T);
      }
  }
  function f() {
    return l ? (a = !0, l) : (l = (async () => {
      try {
        for (; ; ) {
          n !== null && (clearTimeout(n), n = null), a = !1;
          const g = s;
          if (g <= r) {
            u(r);
            break;
          }
          const T = o();
          if (await p(T), r = Math.max(r, g), u(r), !(a && s > r))
            break;
        }
      } finally {
        l = null, a && s > r && f();
      }
    })(), l);
  }
  function x(_) {
    const g = d(_);
    return n !== null && clearTimeout(n), n = setTimeout(() => {
      n = null, f();
    }, YE), g;
  }
  async function b() {
    const _ = s, g = e();
    if (g?.tryGetJson)
      try {
        const T = await g.tryGetJson({
          namespace: ru,
          table: lu,
          key: au
        });
        if (s !== _)
          return o();
        if (T?.found && T.value && typeof T.value == "object") {
          const A = Is(T.value);
          ou(t, A);
        }
      } catch (T) {
        console.warn("[Persist Reader] Failed to load recall settings from api.extension.store.", T);
      }
    return o();
  }
  async function m(_) {
    const g = cf(o(), _), T = Is(g);
    return ou(t, T), s += 1, await x(s), o();
  }
  async function S() {
    n !== null && (clearTimeout(n), n = null);
    const _ = s;
    if (_ > r) {
      const g = d(_);
      f(), await g;
      return;
    }
    l && await l;
  }
  async function k() {
    await S(), n !== null && (clearTimeout(n), n = null);
  }
  return {
    state: t,
    getSnapshot: o,
    load: b,
    update: m,
    flush: S,
    dispose: k
  };
}
const gn = "tt-persist-reader";
function ms(e) {
  if (e?.status === 404) return !0;
  const n = String(e ?? "");
  return /\b404\b|os error 2|ENOENT|cannot find the file|找不到指定的文件|not[\s_-]?found|missing|does not exist|no such|blob.*empty|key.*not.*found/i.test(n);
}
function XE(e) {
  if (e == null) return null;
  if (typeof Blob < "u" && e instanceof Blob)
    return e;
  if (e instanceof Uint8Array) {
    const t = new Uint8Array(e.byteLength);
    return t.set(e), new Blob([t]);
  }
  return e instanceof ArrayBuffer ? new Blob([e]) : null;
}
const cu = /* @__PURE__ */ new WeakMap();
function JE(e) {
  const t = cu.get(e);
  if (t)
    return t;
  const n = {
    async tryGetJson({ table: s, key: r }) {
      const l = await e.tryGetJson({
        namespace: gn,
        table: s,
        key: r
      });
      return l && typeof l == "object" && l.found ? { found: !0, value: l.value } : { found: !1 };
    },
    async setJson({ table: s, key: r, value: l }) {
      await e.setJson({
        namespace: gn,
        table: s,
        key: r,
        value: l
      });
    },
    async deleteJson({ table: s, key: r }) {
      if (e.deleteJson)
        try {
          await e.deleteJson({
            namespace: gn,
            table: s,
            key: r
          });
        } catch (l) {
          if (!ms(l))
            throw l;
        }
    },
    async listKeys({ table: s }) {
      if (!e.listKeys) return [];
      try {
        const r = await e.listKeys({
          namespace: gn,
          table: s
        });
        return Array.isArray(r) ? r.map(String) : [];
      } catch (r) {
        if (ms(r))
          return [];
        throw r;
      }
    },
    async getBlob({ table: s, key: r }) {
      if (!e.getBlob) return null;
      try {
        const l = await e.getBlob({
          namespace: gn,
          table: s,
          key: r
        });
        return XE(l);
      } catch (l) {
        if (ms(l))
          return null;
        throw l;
      }
    },
    async setBlob({ table: s, key: r, data: l }) {
      if (!e.setBlob)
        throw new Error("Extension store does not support setBlob");
      await e.setBlob({
        namespace: gn,
        table: s,
        key: r,
        data: l
      });
    },
    async deleteBlob({ table: s, key: r }) {
      if (e.deleteBlob)
        try {
          await e.deleteBlob({
            namespace: gn,
            table: s,
            key: r
          });
        } catch (l) {
          if (!ms(l))
            throw l;
        }
    },
    async listBlobKeys({ table: s }) {
      if (!e.listBlobKeys) return [];
      try {
        const r = await e.listBlobKeys({
          namespace: gn,
          table: s
        });
        return Array.isArray(r) ? r.map(String) : [];
      } catch (r) {
        if (ms(r))
          return [];
        throw r;
      }
    },
    async listTables() {
      if (!e.listTables) return [];
      try {
        const s = await e.listTables({
          namespace: gn
        });
        return Array.isArray(s) ? s.map(String) : [];
      } catch (s) {
        if (ms(s))
          return [];
        throw s;
      }
    },
    async deleteTable({ table: s }) {
      if (e.deleteTable)
        try {
          await e.deleteTable({
            namespace: gn,
            table: s
          });
        } catch (r) {
          if (!ms(r))
            throw r;
        }
    }
  };
  return cu.set(e, n), n;
}
const kf = "tt-persist-reader", _f = "search_summaries", xf = `extension/${kf}:${_f}`, Sf = 42e3, ZE = /* @__PURE__ */ new Set([
  "queries",
  "topK",
  "excludeRecentLines",
  "contextLines",
  "filePath"
]), e2 = {
  type: "object",
  additionalProperties: !1,
  required: ["queries"],
  properties: {
    queries: {
      type: "array",
      minItems: 1,
      maxItems: 6,
      items: {
        type: "string",
        minLength: 1
      },
      description: "One to six concise search queries describing past plot points, characters, promises, or events to recall from summaries.md."
    },
    topK: {
      type: "integer",
      minimum: 1,
      maximum: 10,
      description: "Maximum number of hits to return per query (1-10)."
    },
    excludeRecentLines: {
      type: "integer",
      minimum: 0,
      description: "Number of most recent logical summary lines to exclude from search results."
    },
    contextLines: {
      type: "integer",
      minimum: 0,
      maximum: 3,
      description: "Number of neighboring summary lines to include before and after each hit (0-3)."
    },
    filePath: {
      type: "string",
      minLength: 1,
      description: "Optional persist/ summary file path override (only honored when custom file paths are enabled in settings)."
    }
  }
};
let uu = 0;
function t2() {
  return uu += 1, `pull_${Date.now()}_${uu}`;
}
function Zn(e) {
  return {
    ok: !1,
    filePath: null,
    hits: [],
    partial: !1,
    reasons: [e],
    renderedText: ""
  };
}
function n2(e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    return { ok: !1, reason: "invalid_arguments" };
  const t = e;
  for (const i of Object.keys(t))
    if (!ZE.has(i))
      return { ok: !1, reason: "unexpected_argument" };
  if (!Array.isArray(t.queries) || t.queries.length < 1 || t.queries.length > 6)
    return { ok: !1, reason: "invalid_queries" };
  const n = [];
  for (const i of t.queries) {
    if (typeof i != "string")
      return { ok: !1, reason: "invalid_queries" };
    const o = i.trim();
    if (!o)
      return { ok: !1, reason: "invalid_queries" };
    n.push(o);
  }
  let s;
  if (t.topK !== void 0) {
    if (typeof t.topK != "number" || !Number.isInteger(t.topK) || t.topK < 1 || t.topK > 10)
      return { ok: !1, reason: "invalid_top_k" };
    s = t.topK;
  }
  let r;
  if (t.excludeRecentLines !== void 0) {
    if (typeof t.excludeRecentLines != "number" || !Number.isInteger(t.excludeRecentLines) || t.excludeRecentLines < 0)
      return { ok: !1, reason: "invalid_exclude_recent_lines" };
    r = t.excludeRecentLines;
  }
  let l;
  if (t.contextLines !== void 0) {
    if (typeof t.contextLines != "number" || !Number.isInteger(t.contextLines) || t.contextLines < 0 || t.contextLines > 3)
      return { ok: !1, reason: "invalid_context_lines" };
    l = t.contextLines;
  }
  let a;
  if (t.filePath !== void 0) {
    if (typeof t.filePath != "string" || !t.filePath.trim())
      return { ok: !1, reason: "invalid_file_path" };
    const i = _s(t.filePath);
    if (!i)
      return { ok: !1, reason: "invalid_file_path" };
    a = i;
  }
  return {
    ok: !0,
    value: {
      queries: n,
      topK: s,
      excludeRecentLines: r,
      contextLines: l,
      filePath: a
    }
  };
}
function s2(e, t = Sf) {
  return async (n, s) => {
    if (!s || typeof s != "object" || s.target?.kind !== "chat")
      return Zn("unsupported_context");
    const r = typeof s.runId == "string" ? s.runId.trim() : "";
    if (!r)
      return Zn("missing_run_id");
    const l = e.getSettings();
    if (!l.enabled || !l.pull.enabled)
      return Zn("pull_disabled");
    const a = n2(n);
    if (!a.ok)
      return Zn(a.reason);
    if (s.signal?.aborted)
      return Zn("cancelled");
    const i = typeof s.target?.stableChatId == "string" && s.target.stableChatId.trim() ? s.target.stableChatId.trim() : typeof s.stableChatId == "string" && s.stableChatId.trim() ? s.stableChatId.trim() : "", o = typeof s.invocationId == "string" && s.invocationId.trim() ? s.invocationId.trim() : "root", u = new AbortController();
    let d = !1;
    const p = () => {
      u.abort(new Error("cancelled"));
    };
    s.signal && s.signal.addEventListener("abort", p, { once: !0 });
    const f = setTimeout(() => {
      d = !0, u.abort(new Error("timeout"));
    }, t);
    try {
      const x = {
        kind: "running",
        stableChatId: i,
        runId: r,
        invocationId: o
      }, b = {
        id: t2(),
        source: x,
        signal: u.signal,
        deadline: performance.now() + t,
        configRevision: e.getConfigRevision(),
        cacheEpoch: 0
      }, m = {
        mode: "pull",
        queries: a.value.queries,
        topK: a.value.topK ?? l.pull.topK,
        excludeRecentLines: a.value.excludeRecentLines ?? l.pull.excludeRecentLines,
        contextLines: a.value.contextLines ?? l.pull.contextLines,
        maxTotalHits: l.pull.maxTotalHits,
        maxTotalChars: l.pull.maxTotalChars,
        filePath: a.value.filePath
      }, S = await e.search(m, b);
      return {
        ok: S.trace.status === "ok" || S.trace.status === "empty" || S.trace.status === "partial",
        filePath: S.trace.filePath ?? null,
        hits: S.hits.map((_) => ({
          lineNo: _.lineNo,
          ordinal: _.ordinal,
          text: _.text,
          matchedQueries: [..._.matchedQueries],
          contextBefore: [..._.contextBefore],
          contextAfter: [..._.contextAfter]
        })),
        partial: !!S.partial,
        reasons: [...S.reasons],
        renderedText: typeof S.renderedText == "string" ? S.renderedText : ""
      };
    } catch {
      return s.signal?.aborted ? Zn("cancelled") : d || u.signal.aborted ? Zn("timeout") : Zn("search_failed");
    } finally {
      clearTimeout(f), s.signal && s.signal.removeEventListener("abort", p);
    }
  };
}
async function r2(e) {
  if (typeof e.list != "function") return !1;
  try {
    const t = await e.list({ context: "chat" });
    return (Array.isArray(t) ? t : Array.isArray(t?.tools) ? t.tools : []).some((s) => s?.id === xf);
  } catch {
    return !1;
  }
}
async function l2(e) {
  const { toolsApi: t, runtime: n, deadlineMs: s = Sf } = e, r = sr();
  if (r.executeSearchTool = s2(n, s), !t || typeof t.register != "function")
    return { registered: !1 };
  const l = n.getSettings(), a = !!(l.enabled && l.pull.enabled);
  if (r.registeredToolsApis.has(t))
    return await ki(t, a), { registered: r.toolRegisteredState.get(t) ?? !0 };
  try {
    return await t.register(
      {
        extensionId: kf,
        name: _f,
        description: "Search past summary entries in the current chat persist/summaries.md workspace file using hybrid semantic and keyword retrieval.",
        inputSchema: e2,
        contexts: ["chat"],
        enabled: a,
        returnsImages: !1
      },
      (i, o) => r.executeSearchTool(i, o)
    ), r.registeredToolsApis.add(t), r.toolRegisteredState.set(t, !0), { registered: !0 };
  } catch (i) {
    return await r2(t) ? (r.registeredToolsApis.add(t), r.toolRegisteredState.set(t, !0), await ki(t, a), { registered: !0 }) : (console.warn("[Persist Reader] Failed to register search_summaries tool:", i), { registered: !1 });
  }
}
async function ki(e, t) {
  if (!e || typeof e.setEnabled != "function")
    return !1;
  try {
    return await e.setEnabled(xf, t), !0;
  } catch (n) {
    return console.warn("[Persist Reader] Failed to toggle search_summaries tool state:", n), !1;
  }
}
const du = 240, Tf = 512;
class xs extends Error {
  status;
  constructor(t, n) {
    super(t), this.name = "RecallTransportError", this.status = n;
  }
}
function js(e, t = []) {
  let n = String(e ?? "");
  for (const s of t) {
    const r = typeof s == "string" ? s.trim() : "";
    r.length >= 4 && (n = n.split(r).join("[REDACTED]"));
  }
  return n = n.replace(/authorization\s*:\s*[^\r\n,;]+/gi, "Authorization: [REDACTED]").replace(/\bbearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/\b(api[_-]?key|token|secret)\s*[:=]\s*["']?[^\s"'&,;]+["']?/gi, "$1=[REDACTED]").replace(/\bsk-[A-Za-z0-9_-]{6,}\b/g, "sk-[REDACTED]").replace(/(https?:\/\/)([^/\s@]+)@/gi, "$1[REDACTED]@").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim(), n.length > du && (n = `${n.slice(0, du - 1)}…`), n;
}
function ei(e = "Request aborted") {
  const t = new Error(e);
  return t.name = "AbortError", t;
}
function fu(e, t) {
  return t?.aborted ? !0 : !e || typeof e != "object" ? !1 : e.name === "AbortError";
}
function a2(e) {
  const t = e.trim();
  if (!t) return "";
  try {
    const n = JSON.parse(t);
    if (n && typeof n == "object") {
      const s = n.error;
      if (s && typeof s == "object" && typeof s.message == "string")
        return s.message;
      if (typeof s == "string") return s;
      if (typeof n.message == "string") return n.message;
      if (typeof n.detail == "string") return n.detail;
    }
  } catch {
  }
  return t.slice(0, Tf);
}
function i2(e, t) {
  return t ? `/proxy/${encodeURIComponent(e)}` : e;
}
function o2(e) {
  const t = e.trim();
  if (!t)
    throw new xs("Model endpoint is not configured");
  let n;
  try {
    n = new URL(t);
  } catch {
    throw new xs("Model endpoint URL is invalid");
  }
  if (n.protocol !== "http:" && n.protocol !== "https:")
    throw new xs("Model endpoint must use http or https");
  return n.toString();
}
function c2(e) {
  const { credentials: t } = e;
  async function n(s, r, l) {
    if (l.aborted)
      throw ei();
    const a = sl(r.endpoint, s), i = o2(a), o = i2(i, r.useProxy), u = typeof r.ephemeralApiKey == "string" ? r.ephemeralApiKey.trim() : "", d = u ? null : await t.getApiKey(s), p = u || d || "", f = [p, u, d], x = {
      "Content-Type": "application/json"
    };
    p && (x.Authorization = `Bearer ${p}`);
    const b = e.fetchImpl ?? globalThis.fetch;
    if (typeof b != "function")
      throw new xs("Fetch API is unavailable");
    let m;
    try {
      m = await b(o, {
        method: "POST",
        headers: x,
        body: JSON.stringify(r.body),
        credentials: "omit",
        signal: l
      });
    } catch (S) {
      if (fu(S, l))
        throw ei();
      const k = S instanceof Error ? S.message : String(S ?? "Network error"), _ = js(k, f) || "Network request failed";
      throw new xs(_);
    }
    if (!m.ok) {
      let S = "";
      try {
        S = (await m.text()).slice(0, Tf);
      } catch {
        S = "";
      }
      const k = js(a2(S), f), _ = js(m.statusText || "", f), g = k || _ || "Request failed";
      throw new xs(`HTTP ${m.status}: ${g}`, m.status);
    }
    try {
      return await m.json();
    } catch (S) {
      throw fu(S, l) ? ei() : new xs("Invalid JSON response from model endpoint", m.status);
    }
  }
  return {
    requestModel: n
  };
}
const u2 = "ttpr:open-recall-console", pu = 3e4, d2 = 2e4;
function ti() {
  return {
    phase: "idle",
    totalUnique: 0,
    completedUnique: 0,
    cachedUnique: 0,
    newlyEmbedded: 0,
    currentBatch: 0,
    totalBatches: 0
  };
}
let hu = 0;
function f2() {
  return hu += 1, `sandbox_${Date.now()}_${hu}`;
}
function p2(e) {
  const { host: t, readerController: n, runtimeFactory: s = _E, fetchImpl: r } = e, l = () => t.getExtensionStore?.() ?? null, a = () => t.getAgentTools?.() ?? null, i = QE(l), o = TE(l, i.state.credentialStorage), u = c2({ credentials: o, fetchImpl: r }), d = UE({
    host: t,
    getSettings: () => i.getSnapshot()
  }), p = {
    resolveBase: (L) => d.resolveBase(L),
    resolveCurrentChatBase: () => d.resolveCurrentChatBase(),
    loadDocument: (L, U) => d.loadDocument(L, U),
    getStore: () => {
      const L = l();
      return L ? JE(L) : null;
    },
    requestModel: (L, U, O) => u.requestModel(L, U, O),
    hasCredential: (L) => o.has(L)
  }, f = s(p, i.getSnapshot()), x = /* @__PURE__ */ te({ configured: !1, storage: "none" }), b = /* @__PURE__ */ te({ configured: !1, storage: "none" }), m = /* @__PURE__ */ te(null), S = /* @__PURE__ */ te(!1), k = /* @__PURE__ */ te(ti()), _ = /* @__PURE__ */ Ln([]), g = /* @__PURE__ */ te(!1), T = /* @__PURE__ */ Ln(null), A = /* @__PURE__ */ te(null), w = /* @__PURE__ */ te(!1), I = /* @__PURE__ */ te("unknown");
  let R = !1, D = 0, V = null, H = null, ie = null;
  function re() {
    R || (_.value = [...f.getTraces()]);
  }
  const ge = f.subscribeTraces(re);
  async function ne() {
    const [L, U] = await Promise.all([
      o.getStatus("embedding"),
      o.getStatus("rerank")
    ]);
    R || (x.value = L, b.value = U);
  }
  async function K() {
    if (R) return;
    const L = ++D;
    S.value = !0;
    try {
      const U = await p.resolveCurrentChatBase();
      if (R || L !== D) return;
      const O = await f.inspectIndex(U);
      if (R || L !== D) return;
      m.value = O;
    } catch {
      !R && L === D && (m.value = null);
    } finally {
      !R && L === D && (S.value = !1);
    }
  }
  async function ye() {
    if (R) return;
    const L = RE({
      recordWindowExpansion: (O, F) => {
        f.recordWindowExpansion(O, F);
      }
    });
    I.value = L.mode;
    const U = await l2({
      toolsApi: a(),
      runtime: f
    });
    R || (w.value = U.registered);
  }
  async function pe() {
    if (R) return;
    const L = await i.load();
    R || (f.updateSettings(L), o.initStorageMode(L.credentialStorage), await ne(), !R && (await ye(), !R && (ie?.dispose(), ie = GE({
      host: t,
      runtime: f,
      onChatChanged: () => {
        D += 1, m.value = null, T.value = null, A.value = null, re();
      }
    }), re())));
  }
  async function $e(L) {
    if (R) return;
    const U = i.getSnapshot(), O = await i.update(L);
    if (R) return;
    f.updateSettings(O), O.credentialStorage !== U.credentialStorage && (await o.switchStorageMode(O.credentialStorage), await ne());
    const F = U.enabled && U.pull.enabled, z = O.enabled && O.pull.enabled;
    F !== z && (w.value ? await ki(a(), z) : await ye()), (O.pathMode !== U.pathMode || O.manualPath !== U.manualPath || O.embedding.endpoint !== U.embedding.endpoint || O.embedding.model !== U.embedding.model || O.embedding.dimensions !== U.embedding.dimensions) && m.value !== null && K();
  }
  async function nt(L, U) {
    if (R) return;
    const O = await o.save(L, U);
    R || (L === "embedding" ? x.value = O : b.value = O);
  }
  async function ve(L) {
    if (R) return;
    const U = await o.clear(L);
    R || (L === "embedding" ? x.value = U : b.value = U);
  }
  async function ue(L, U) {
    const O = performance.now(), F = new AbortController(), z = setTimeout(() => F.abort(), d2);
    try {
      return await f.testModel(L, U, F.signal);
    } catch (Y) {
      const W = js(
        Y instanceof Error ? Y.message : String(Y ?? "Connection test failed"),
        [U?.ephemeralApiKey]
      );
      return {
        ok: !1,
        service: L,
        latencyMs: Math.max(0, Math.round(performance.now() - O)),
        resolvedUrl: "",
        errorMessage: W || "Connection test failed"
      };
    } finally {
      clearTimeout(z);
    }
  }
  function he() {
    V?.abort();
  }
  async function Ke() {
    if (R) return;
    V?.abort();
    const L = new AbortController();
    V = L, k.value = {
      ...ti(),
      phase: "scanning"
    };
    try {
      const U = await p.resolveCurrentChatBase();
      if (R || L.signal.aborted) {
        R || (k.value = { ...k.value, phase: "cancelled" });
        return;
      }
      if (!U) {
        k.value = {
          ...ti(),
          phase: "error",
          message: "No committed persist state found in the current chat."
        };
        return;
      }
      const O = await f.rebuild(U, L.signal, (F) => {
        !R && V === L && (k.value = { ...F });
      });
      !R && V === L && (m.value = O, k.value.phase !== "done" && k.value.phase !== "cancelled" && (k.value = { ...k.value, phase: "done" }));
    } catch (U) {
      if (R || V !== L) return;
      if (L.signal.aborted)
        k.value = { ...k.value, phase: "cancelled" };
      else {
        const O = js(
          U instanceof Error ? U.message : String(U ?? "Rebuild failed")
        );
        k.value = {
          ...k.value,
          phase: "error",
          message: O || "Rebuild failed"
        };
      }
    } finally {
      V === L && (V = null);
    }
  }
  async function ze(L) {
    if (R) return;
    L !== "old-models" && he();
    let U;
    L === "current-chat" && (U = m.value?.stableChatId || void 0, !U && typeof t.getCurrentChatKey == "function" && (U = (await t.getCurrentChatKey().catch(() => ({ stableChatId: null }))).stableChatId ?? void 0)), await f.clearCache(L, U), R || await K();
  }
  function Qe() {
    H?.abort();
  }
  async function lt(L) {
    if (R) return null;
    H?.abort();
    const U = new AbortController();
    H = U, g.value = !0, A.value = null;
    const O = setTimeout(() => U.abort(), pu);
    try {
      const F = L.queries.map((Z) => typeof Z == "string" ? Z.trim() : "").filter((Z) => Z.length > 0).slice(0, 6);
      if (F.length === 0)
        return T.value = null, A.value = "Please provide at least one search query.", null;
      const z = await p.resolveCurrentChatBase();
      if (R || H !== U) return null;
      if (!z)
        return T.value = null, A.value = "No committed persist state found in the current chat.", null;
      const Y = i.getSnapshot(), W = {
        id: f2(),
        source: z,
        signal: U.signal,
        deadline: performance.now() + pu,
        configRevision: f.getConfigRevision(),
        cacheEpoch: 0
      }, q = {
        mode: "sandbox",
        queries: F,
        topK: Math.max(1, Math.min(10, Math.round(L.topK || Y.pull.topK))),
        excludeRecentLines: Math.max(0, Math.round(L.excludeRecentLines ?? Y.pull.excludeRecentLines)),
        contextLines: Math.max(0, Math.min(3, Math.round(L.contextLines ?? Y.pull.contextLines))),
        maxTotalHits: Y.pull.maxTotalHits,
        maxTotalChars: Y.pull.maxTotalChars,
        filePath: L.filePath?.trim() || void 0,
        rerankOverride: L.rerankEnabled !== void 0 || L.rerankThreshold !== void 0 ? {
          enabled: L.rerankEnabled,
          threshold: L.rerankThreshold
        } : void 0
      }, J = await f.search(q, W);
      return R || H !== U ? null : (T.value = J, J);
    } catch (F) {
      return R || H !== U || (U.signal.aborted ? A.value = "Search cancelled." : A.value = js(F instanceof Error ? F.message : String(F ?? "Search failed")) || "Search failed."), null;
    } finally {
      clearTimeout(O), H === U && (H = null, R || (g.value = !1));
    }
  }
  function pt() {
    f.clearTraces(), re();
  }
  async function Me() {
    if (R) return;
    const L = n.open();
    typeof window < "u" && window.dispatchEvent(new CustomEvent(u2)), await L, K();
  }
  async function Vt() {
    await i.flush();
  }
  function M() {
    R || (R = !0, D += 1, V?.abort(), V = null, H?.abort(), H = null, ge(), ie?.dispose(), ie = null, IE(), f.dispose(), o.dispose(), i.dispose());
  }
  return {
    ui: {
      settings: i.state,
      embeddingCredential: x,
      rerankCredential: b,
      indexStats: m,
      indexStatsLoading: S,
      rebuildProgress: k,
      traces: _,
      sandboxRunning: g,
      sandboxResult: T,
      sandboxError: A,
      toolRegistered: w,
      macroEngineMode: I,
      updateSettings: $e,
      saveCredential: nt,
      clearCredential: ve,
      testModel: ue,
      refreshIndexStats: K,
      startRebuild: Ke,
      cancelRebuild: he,
      clearVectorCache: ze,
      runSandboxSearch: lt,
      cancelSandboxSearch: Qe,
      clearTraces: pt,
      openConsole: Me
    },
    runtime: f,
    initialize: pe,
    ensureHostBindings: ye,
    flush: Vt,
    dispose: M
  };
}
class h2 {
  counters = { history: 0, selection: 0, running: 0 };
  chatEpoch = 0;
  disposed = !1;
  get active() {
    return !this.disposed;
  }
  begin(t) {
    const n = ++this.counters[t], s = this.chatEpoch;
    return () => !this.disposed && s === this.chatEpoch && n === this.counters[t];
  }
  changeChat() {
    return ++this.chatEpoch;
  }
  dispose() {
    this.disposed = !0;
  }
}
class Sr {
  maxEntries;
  map = /* @__PURE__ */ new Map();
  constructor(t) {
    this.maxEntries = Math.max(1, t);
  }
  get(t) {
    if (!this.map.has(t))
      return;
    const n = this.map.get(t);
    return this.map.delete(t), this.map.set(t, n), n;
  }
  has(t) {
    return this.map.has(t);
  }
  set(t, n) {
    for (this.map.has(t) && this.map.delete(t), this.map.set(t, n); this.map.size > this.maxEntries; ) {
      const s = this.map.keys().next().value;
      if (s === void 0) break;
      this.map.delete(s);
    }
  }
  delete(t) {
    return this.map.delete(t);
  }
  deleteWhere(t) {
    for (const [n, s] of this.map)
      t(n, s) && this.map.delete(n);
  }
  clear() {
    this.map.clear();
  }
  get size() {
    return this.map.size;
  }
}
const m2 = [
  "created",
  "initializing_workspace",
  "assembling_context",
  "calling_model",
  "compacting_context",
  "dispatching_tool",
  "applying_workspace_patch",
  "awaiting_host_commit",
  "finishing",
  "cancelling"
];
function mu() {
  return {
    runStates: /* @__PURE__ */ new Map(),
    pendingCommits: /* @__PURE__ */ new Map(),
    events: new Sr(80),
    files: new Sr(120),
    hashes: new Sr(120),
    manifests: new Sr(40),
    snapshots: new Sr(16),
    snapshotInflight: /* @__PURE__ */ new Map(),
    artifacts: /* @__PURE__ */ new Map(),
    manualPaths: /* @__PURE__ */ new Map(),
    renderedChunks: /* @__PURE__ */ new WeakMap()
  };
}
function gs(e) {
  return { status: e, basePresence: "unknown", targetPresence: "unknown", baseFile: null, targetFile: null, result: null };
}
function Al(e) {
  return e instanceof Error ? e.message : String(e);
}
const ni = 24, g2 = 5;
function v2(e, t) {
  return t ? `stable:${t}` : e ? e.kind === "group" ? `group:${e.chatId}` : `char:${e.characterId}:${e.fileName}` : "none";
}
function b2(e, t) {
  const n = /* @__PURE__ */ te(0), s = /* @__PURE__ */ te(!1), r = /* @__PURE__ */ te(e.isAvailable()), l = /* @__PURE__ */ te(!1), a = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te(!1), u = /* @__PURE__ */ te(!1), d = /* @__PURE__ */ te(!1), p = /* @__PURE__ */ te(null), f = /* @__PURE__ */ te(null), x = /* @__PURE__ */ te(null), b = /* @__PURE__ */ te("rendered"), m = /* @__PURE__ */ te(t.state.defaultDiffLayout), S = /* @__PURE__ */ te("content"), k = /* @__PURE__ */ te(t.state.showChangedFilesOnly), _ = /* @__PURE__ */ te(t.state.showToc && e.getViewport().width > 1060), g = /* @__PURE__ */ Ln([]), T = /* @__PURE__ */ te(null), A = /* @__PURE__ */ te(null), w = /* @__PURE__ */ te(null), I = /* @__PURE__ */ te(null), R = /* @__PURE__ */ Ln(null), D = /* @__PURE__ */ Ln(null), V = /* @__PURE__ */ Ln(null), H = /* @__PURE__ */ Ln(null), ie = /* @__PURE__ */ te(!1), re = /* @__PURE__ */ te(null), ge = /* @__PURE__ */ Ln({ path: "", status: "idle" }), ne = /* @__PURE__ */ Ln(gs("idle")), K = new h2(), { t: ye } = Bi();
  let pe = mu(), $e = 0, nt = /* @__PURE__ */ new Set(), ve = "", ue = null, he = null, Ke = null, ze = null, Qe = 0, lt = null, pt = null;
  const Me = de(() => Hi(g.value)), Vt = de(() => {
    const N = [];
    for (const G of g.value)
      for (const Q of G.swipes)
        N.push(Q);
    return N;
  }), M = de(() => hs(g.value, T.value)), $ = de(() => {
    const N = M.value;
    return N ? Ur(N, g.value, Me.value) : null;
  }), L = de(() => hs(g.value, w.value)), U = de(() => hs(g.value, I.value)), O = de(() => g.value.some((N) => N.hasColdSwipes)), F = de(() => {
    if (b.value === "diff" && D.value && V.value) {
      const G = /* @__PURE__ */ new Map(), Q = [];
      for (const se of D.value.files)
        !se.deletedInTarget && !G.has(se.path) && (G.set(se.path, se), Q.push(se));
      for (const se of V.value.files)
        !se.deletedInTarget && !G.has(se.path) && (G.set(se.path, se), Q.push(se));
      return hc(Q, H.value ?? void 0, k.value);
    }
    const N = R.value;
    return N ? hc(N.files, void 0, k.value) : [];
  });
  function z(N) {
    K.active && (x.value = N, lt !== null && clearTimeout(lt), lt = setTimeout(() => {
      x.value = null, lt = null;
    }, 3200));
  }
  const Y = /* @__PURE__ */ te("unknown"), W = de(() => Y.value), q = de(() => J(M.value));
  function J(N) {
    if (!N) return { kind: "unavailable" };
    if (!N.baseStateId) return { kind: "root" };
    const G = Ur(N, g.value, Me.value);
    return G ? { kind: "found", version: G } : { kind: o.value ? "not_loaded" : "unavailable" };
  }
  function Z() {
    Qe++;
    const N = Ke;
    if (Ke = null, ze = null, N)
      try {
        Promise.resolve(N()).catch(() => {
        });
      } catch {
      }
  }
  function ae() {
    D.value = null, V.value = null, H.value = null, ne.value = gs("idle");
  }
  function be() {
    K.begin("selection"), ie.value = !1, T.value = null, w.value = null, I.value = null, R.value = null, ae(), re.value = null, ge.value = { path: "", status: "idle" }, Y.value = "unknown", d.value = !1;
  }
  function Ce() {
    n.value = K.changeChat(), Z(), lt !== null && clearTimeout(lt), pt !== null && clearTimeout(pt), x.value = null, ve = "", ue = null, pe = mu(), he = null, $e = 0, nt = /* @__PURE__ */ new Set(), u.value = !1, i.value = a.value = l.value = o.value = !1, g.value = [], A.value = null, be(), f.value = p.value = null;
  }
  function Ee(N) {
    return pe.artifacts.get(N) ?? { workspace: "unknown", snapshot: "unknown" };
  }
  function Ae(N, G) {
    const Q = { ...Ee(N), ...G };
    pe.artifacts.set(N, Q), M.value?.runId === N && (Y.value = Q.workspace);
  }
  function Ue(N) {
    const G = encodeURIComponent(N) + ":";
    pe.events.deleteWhere((Q) => Q.startsWith(G)), pe.files.deleteWhere((Q) => Q.startsWith(G)), pe.manifests.clear(), pe.artifacts.delete(N), pe.snapshots.delete(N), pe.snapshotInflight.delete(N);
  }
  function Xe(N) {
    const G = /* @__PURE__ */ new Set();
    for (const { runId: Q, stateId: se } of N) {
      if (G.has(Q)) continue;
      G.add(Q);
      const ce = pe.runStates.get(Q);
      ce && ce !== se && Ue(Q), (pe.pendingCommits.get(Q) === se || ce !== se) && pe.pendingCommits.delete(Q), pe.runStates.set(Q, se);
    }
  }
  async function ht(N, G) {
    if (!G()) return null;
    const Q = Ee(N);
    if (Q.snapshot === "missing" || Q.snapshot === "invalid") return null;
    const se = pe.snapshots.get(N);
    if (se) return se;
    const ce = pe.snapshotInflight, ke = ce.get(N) ?? e.readWorkspaceFile(N, "input/persist_snapshot.json");
    ce.set(N, ke);
    try {
      const Se = await ke;
      if (!G()) return null;
      if (!Se)
        return Ae(N, { snapshot: "missing", workspace: "suspected_slim" }), null;
      const Te = to(Se.text);
      return Te.ok ? (Ae(N, { snapshot: "available", workspace: "available" }), pe.snapshots.set(N, Te.snapshot), Te.snapshot) : (Ae(N, { snapshot: "invalid" }), null);
    } finally {
      ce.get(N) === ke && ce.delete(N);
    }
  }
  async function Be(N, G) {
    const Q = pe.manifests.get(N.id);
    if (Q) return Q;
    const se = await Vd(N, g.value, {
      readRunEvents: async (ce) => {
        if (!G()) return { events: [], minSeq: null, maxSeq: null };
        const ke = encodeURIComponent(ce.runId) + ":" + ce.beforeSeq, Se = pe.events.get(ke);
        if (Se) return Se;
        const Te = await e.readRunEvents(ce);
        return G() && pe.events.set(ke, Te), Te;
      },
      getCachedManifest: (ce) => G() ? pe.manifests.get(ce) : void 0,
      readWorkspaceFile: e.readWorkspaceFile,
      readSnapshot: (ce) => ht(ce, G)
    }, [...pe.manualPaths.get(es(N)) ?? []]);
    return G() && pe.manifests.set(N.id, Tr(se)), se;
  }
  async function Ze(N, G, Q, se, ce) {
    const ke = G.byPath.get(Q);
    if (ke?.deletedInTarget) return null;
    const Se = es(N) + ":" + Q, Te = pe.pendingCommits.get(N.runId);
    if (G.stateMismatch || Te && Te !== N.stateId) {
      const dt = ke?.sha256;
      return dt ? pe.hashes.get(JSON.stringify([dt, Q])) ?? "unavailable" : "unavailable";
    }
    const et = pe.files.get(Se);
    if (et) return et;
    const jt = Ee(N.runId).workspace;
    if (!ce && (jt === "suspected_slim" || jt === "unavailable" || ke?.source === "events"))
      return "unavailable";
    const mt = await e.readWorkspaceFile(N.runId, Q);
    if (!se()) return null;
    if (mt)
      Ae(N.runId, { workspace: "available" }), pe.files.set(Se, mt), mt.sha256 && pe.hashes.set(JSON.stringify([mt.sha256, Q]), mt);
    else if (ke && ke.source !== "events")
      return Ae(N.runId, { workspace: "unavailable" }), "unavailable";
    return mt;
  }
  function Lt(N, G) {
    const Q = Tr(Xd(N, G.text));
    ge.value = { path: N, status: "ready", file: G, document: Q };
  }
  async function st(N, G, Q, se, ce = !1) {
    if (re.value = Q, G.byPath.get(Q)?.deletedInTarget) {
      ge.value = { path: Q, status: "deleted" };
      return;
    }
    ge.value = { path: Q, status: "loading" };
    try {
      const ke = await Ze(N, G, Q, se, ce);
      if (!se()) return;
      ke === "unavailable" ? ge.value = { path: Q, status: "unavailable" } : ke ? Lt(Q, ke) : ge.value = { path: Q, status: "missing" };
    } catch (ke) {
      if (!se()) return;
      ge.value = { path: Q, status: Dc(ke) ? "directory" : "error", errorMessage: Al(ke) };
    }
  }
  async function ct(N, G = !1, Q = !1) {
    const se = L.value, ce = U.value, ke = re.value, Se = D.value, Te = V.value;
    if (!se || !ce || !Se || !Te || se.id === ce.id) {
      ne.value = gs("need_pair");
      return;
    }
    if (!ke) {
      ne.value = gs("idle");
      return;
    }
    const et = jl(Se, ke), jt = jl(Te, ke), mt = { ...gs("loading"), basePresence: et, targetPresence: jt };
    if (et === "unknown" || jt === "unknown") {
      ne.value = { ...mt, status: "unavailable" };
      return;
    }
    ne.value = mt;
    try {
      const [dt, tt] = await Promise.all([
        et === "present" ? Ze(se, Se, ke, N, G) : null,
        jt === "present" ? Ze(ce, Te, ke, N, G) : null
      ]);
      if (!N()) return;
      if (dt === "unavailable" || tt === "unavailable") {
        ne.value = { ...mt, status: "unavailable" };
        return;
      }
      if (!dt && !tt) {
        ne.value = { ...mt, status: "both_missing" };
        return;
      }
      let cn;
      dt ? tt ? cn = (dt.sha256 && tt.sha256 ? dt.sha256 === tt.sha256 : dt.text === tt.text) ? "unchanged" : "modified" : cn = "deleted" : cn = "added", H.value = new Map(H.value).set(ke, cn);
      const Ps = Cg(dt?.text ?? "", tt?.text ?? "", { force: Q });
      et !== jt && (Ps.identical = !1), ne.value = { ...mt, status: "ready", baseFile: dt, targetFile: tt, result: Ps };
    } catch (dt) {
      N() && (ne.value = { ...mt, status: "error", errorMessage: Al(dt) });
    }
  }
  async function Pt(N, G = !1) {
    const Q = L.value, se = U.value;
    if (ae(), !Q || !se || Q.id === se.id) {
      ne.value = gs("need_pair");
      return;
    }
    ie.value = !0;
    try {
      const [ce, ke] = await Promise.all([Be(Q, N), Be(se, N)]);
      if (!N()) return;
      D.value = ce, V.value = ke, R.value = ke;
      const Se = gb(ce, ke);
      if (H.value = new Map(Se.map((Te) => [Te.path, Te.status])), !re.value || !H.value.has(re.value)) {
        const Te = Se.find((et) => et.status !== "unchanged");
        re.value = Te?.path ?? Se[0]?.path ?? null;
      }
      await ct(N, G);
    } finally {
      N() && (ie.value = !1);
    }
  }
  function bt() {
    return ie.value = !1, K.begin("selection");
  }
  async function Wt(N) {
    const G = hs(g.value, N);
    if (!G || !K.active) return;
    const Q = bt();
    if (T.value = G.id, Y.value = Ee(G.runId).workspace, R.value = null, ge.value = { path: "", status: "idle" }, G.id === A.value && (d.value = !1), b.value === "diff") {
      I.value = G.id, w.value === G.id && (w.value = $.value?.id ?? null), await Pt(Q);
      return;
    }
    ie.value = !0;
    try {
      const se = await Be(G, Q);
      if (!Q()) return;
      R.value = se;
      const ce = vb(se.files, re.value);
      re.value = ce, ce ? await st(G, se, ce, Q) : se.stateMismatch && (ge.value = { path: "", status: "unavailable" });
    } finally {
      Q() && (ie.value = !1);
    }
  }
  async function $s(N) {
    const G = qt(N), Q = M.value;
    if (!G || !Q || !K.active) return;
    const se = bt();
    if (re.value = G, S.value = "content", b.value === "diff") {
      !D.value || !V.value ? await Pt(se, !0) : await ct(se, !0);
      return;
    }
    const ce = R.value ?? await Be(Q, se);
    se() && (R.value = ce, await st(Q, ce, G, se, !0));
  }
  async function Ls(N) {
    if (!K.active || b.value === N) return;
    const G = b.value;
    if (b.value = N, N === "diff") {
      const Q = T.value;
      (I.value !== Q || !w.value || w.value === Q) && (w.value = $.value?.id ?? null), I.value = Q, await Pt(bt());
    } else G === "diff" && T.value && (ae(), await Wt(T.value));
  }
  function rl(N) {
    m.value = N, t.update({ defaultDiffLayout: N });
  }
  function ll(N) {
    k.value = N, t.update({ showChangedFilesOnly: N });
  }
  function al() {
    _.value = !_.value, t.update({ showToc: _.value });
  }
  async function rr(N = T.value) {
    const G = hs(g.value, N);
    if (!G || !K.active) return;
    const Q = bt(), se = await dl(G, Q);
    if (Q()) {
      if (se.kind !== "found") {
        const ce = se.kind === "root" ? "versions.noParent" : se.kind === "not_loaded" ? "versions.parentNotLoaded" : "versions.parentUnavailable";
        z(ye(ce));
        return;
      }
      await as(se.version.id, G.id);
    }
  }
  async function as(N, G) {
    if (!K.active) return;
    const Q = bt();
    w.value = N, I.value = G, G && (T.value = G, R.value = null, Y.value = M.value ? Ee(M.value.runId).workspace : "unknown"), b.value = "diff", await Pt(Q);
  }
  async function Zt() {
    await as(I.value, w.value);
  }
  async function Tn() {
    await Ls("rendered");
  }
  async function Yn() {
    K.active && await ct(bt(), !0, !0);
  }
  async function an(N, G) {
    if (!N) return { kind: "invalid" };
    const Q = M.value;
    if (!Q || !K.active) return { kind: "cancelled" };
    const se = bt();
    try {
      let ce = R.value ?? await Be(Q, se);
      if (!se()) return { kind: "cancelled" };
      if (ce.files.some((Te) => !Te.deletedInTarget && Te.path.startsWith(N + "/")))
        return { kind: "directory" };
      const ke = await Ze(Q, ce, N, se, !0);
      if (!se()) return { kind: "cancelled" };
      if (ke === "unavailable") return { kind: "unavailable" };
      if (!ke) return { kind: "missing" };
      const Se = ce.byPath.get(N);
      if (!Se || Se.source === "events") {
        const Te = es(Q), et = pe.manualPaths.get(Te) ?? /* @__PURE__ */ new Set();
        if (et.add(N), pe.manualPaths.set(Te, et), pe.manifests.delete(Q.id), ce = await Be(Q, se), !se()) return { kind: "cancelled" };
      }
      if (R.value = ce, re.value = N, S.value = "content", b.value === "diff") {
        if (await Pt(se, !0), !se()) return { kind: "cancelled" };
      } else
        Lt(N, ke);
      return G === void 0 ? { kind: "opened", path: N } : { kind: "opened", path: N, fragment: G };
    } catch (ce) {
      return se() ? Dc(ce) ? { kind: "directory" } : { kind: "error", message: Al(ce) } : { kind: "cancelled" };
    }
  }
  function il(N) {
    return an(ub(N));
  }
  function ol(N, G) {
    return an(qt(N), G);
  }
  function cl(N) {
    const G = ge.value;
    if (G.status !== "ready" || !G.document || !G.file) return "";
    const Q = G.document.chunks[N];
    if (!Q) return "";
    const ce = (G.document.isMarkdown ? t.state.markdownRenderer : "plain") + ":" + N, ke = pe.renderedChunks.get(G.document) ?? /* @__PURE__ */ new Map(), Se = ke.get(ce);
    if (Se !== void 0) return Se;
    let Te = "";
    if (!G.document.isMarkdown)
      Te = Zd(
        Q.text,
        G.document.language,
        e.sanitizeHtml,
        e.highlightCode
      );
    else if (t.state.markdownRenderer === "legacy")
      Te = e.formatLegacyMarkdown(Q.text);
    else {
      const et = {
        currentFilePath: G.path,
        headingIds: Q.headingIds,
        sanitizeHtml: e.sanitizeHtml,
        highlightCode: e.highlightCode
      };
      Te = Eb.renderPreparedChunk?.(Q, et) ?? lo(Q.text, et);
    }
    return ke.set(ce, Te), pe.renderedChunks.set(G.document, ke), Te;
  }
  async function ul(N, G) {
    if (ze === N) return;
    Z();
    const Q = await e.readRunEvents({ runId: N, beforeSeq: Number.MAX_SAFE_INTEGER, limit: 1 });
    if (!G()) return;
    const se = Qe;
    ze = N;
    const ce = e.subscribeRun(N, (ke) => {
      if (!(!K.active || se !== Qe || ze !== N)) {
        if (ke.type === "persistent_changes_committed") {
          const Se = ke.payload?.stateId;
          if (typeof Se != "string" || !Se || Se === pe.runStates.get(N)) return;
          pe.pendingCommits.set(N, Se), Ue(N);
          const Te = b.value === "diff" && L.value?.runId === N;
          (M.value?.runId === N || Te) && (bt(), R.value = null, ge.value = { path: re.value ?? "", status: "unavailable" }, ae(), b.value === "diff" && (ne.value = gs("unavailable"))), is();
          return;
        }
        ["run_completed", "persistent_state_metadata_updated", "run_failed", "run_cancelled", "run_partial_success"].includes(ke.type) && (Z(), Ue(N), is());
      }
    }, { afterSeq: Q.maxSeq ?? 0 });
    if (se !== Qe) {
      ce?.();
      return;
    }
    Ke = ce, ce || Z();
  }
  function is() {
    K.active && (pt !== null && clearTimeout(pt), pt = setTimeout(() => {
      pt = null, s.value ? Cn({ jumpToLatest: !1 }) : Qn();
    }, 350));
  }
  async function os(N, G, Q) {
    const se = await e.listRuns({
      chatRef: N ?? void 0,
      stableChatId: G ?? void 0,
      statuses: m2,
      limit: 5
    });
    Q() && (nt = new Set(se.map((ce) => ce.runId)), u.value = se.length > 0, se[0] ? await ul(se[0].runId, Q) : Z());
  }
  async function Qn() {
    if (!K.active || !e.isAvailable()) return;
    const N = K.begin("running");
    try {
      const { chatRef: G, stableChatId: Q } = await e.getCurrentChatKey();
      if (!N()) return;
      if (!G && !Q) {
        u.value = !1, Z();
        return;
      }
      await os(G, Q, N);
    } catch {
    }
  }
  function At(N) {
    const G = g.value.length ? p : f;
    G.value = Al(N);
  }
  function on(N, G) {
    if (!N) return null;
    const Q = es(N);
    return G.find((se) => se.id === N.id) ?? G.find((se) => es(se) === Q) ?? null;
  }
  async function Cn(N = {}) {
    if (!K.active) return;
    let G = K.begin("history");
    if (i.value = !1, r.value = e.isAvailable(), !r.value) {
      Ce();
      return;
    }
    a.value = !0, f.value = p.value = null;
    try {
      const { chatRef: Q, stableChatId: se, handle: ce } = await e.getCurrentChatKey();
      if (!G()) return;
      if (!ce) {
        Ce();
        return;
      }
      const ke = v2(Q, se);
      if (ve && ke !== ve && (Ce(), G = K.begin("history"), a.value = !0), ve = ke, l.value = !0, await os(Q, se, K.begin("running")).catch(() => {
      }), !G()) return;
      let Se = await e.readHistoryTail(ce, ni);
      if (!G()) return;
      let Te = Fr(Se.messages, Se.startIndex), et = 1;
      const jt = N.resetWindow ? 1 : $e, mt = [M.value, L.value, U.value], dt = N.resetWindow || N.jumpToLatest ? void 0 : Math.min(...mt.map((Ot) => Ot?.messageIndex ?? 1 / 0));
      for (; Se.hasMoreBefore && (et < jt || dt !== void 0 && Se.startIndex > dt || et < g2 && Te.length < t.state.defaultFloorLimit); ) {
        const Ot = await e.readHistoryBefore(ce, Se, ni);
        if (!G()) return;
        if (Ot.startIndex >= Se.startIndex) break;
        Se = Ot, Te = fi(Te, Fr(Se.messages, Se.startIndex)), et++;
      }
      const tt = hs(g.value, A.value), cn = M.value, Ps = L.value, En = U.value, or = b.value !== "diff" && tt && tt.id === cn?.id, cs = Vt.value, Gt = Te.flatMap((Ot) => Ot.swipes);
      Xe(Gt), N.force && (pe.events.clear(), pe.files.clear(), pe.artifacts.clear(), pe.snapshots.clear(), pe.snapshotInflight.clear()), (N.force || cs.length !== Gt.length || Gt.some((Ot, ur) => Ot.id !== cs[ur].id || Ot.baseStateId !== cs[ur].baseStateId)) && pe.manifests.clear(), ue = ce, he = Se, $e = et, o.value = Se.hasMoreBefore, g.value = Tr(Te);
      const In = Jo(Te, nt);
      if (A.value = In?.id ?? null, !In) {
        be();
        return;
      }
      const hl = tt && es(In) !== es(tt), cr = on(cn, Gt), us = N.jumpToLatest || !cr || nt.has(cr.runId) || or && hl ? In : cr;
      hl && (d.value = us.id !== In.id), w.value = on(Ps, Gt)?.id ?? null, I.value = on(En, Gt)?.id ?? null, (b.value === "diff" || us.id !== T.value || !R.value || !pe.manifests.has(us.id)) && await Wt(us.id);
    } catch (Q) {
      G() && At(Q);
    } finally {
      G() && (a.value = !1);
    }
  }
  async function lr(N, G) {
    const Q = ue;
    if (!K.active || a.value || !Q || !he?.hasMoreBefore) return null;
    const se = K.begin("history");
    i.value = !0, f.value = p.value = null;
    try {
      let ce = he, ke = g.value, Se = 0;
      for (; ce.hasMoreBefore && Se < 3; ) {
        const Te = await e.readHistoryBefore(Q, ce, ni);
        if (!se() || G && !G()) return null;
        if (Te.startIndex >= ce.startIndex || (ce = Te, Se++, ke = fi(ke, Fr(ce.messages, ce.startIndex)), N ? Ur(N, ke) : ke.length - g.value.length >= 5)) break;
      }
      return he = ce, $e += Se, o.value = ce.hasMoreBefore, g.value = Tr(ke), Xe(Vt.value), pe.manifests.clear(), A.value = Jo(ke, nt)?.id ?? null, se;
    } catch (ce) {
      return se() && (!G || G()) && At(ce), null;
    } finally {
      se() && (i.value = !1);
    }
  }
  async function ma() {
    if (i.value) return;
    const N = await lr();
    if (!N || !N()) return;
    const G = T.value ?? A.value;
    G && await Wt(G);
  }
  async function dl(N, G) {
    const Q = J(N);
    if (Q.kind !== "not_loaded") return Q;
    const se = await lr(N, G);
    if (!G()) return { kind: "unavailable" };
    if (se?.() && M.value?.id === N.id) {
      const ce = await Be(N, G);
      if (!G()) return { kind: "unavailable" };
      R.value = ce;
    }
    return J(N);
  }
  async function ar(N = T.value) {
    const G = hs(g.value, N);
    if (!G || !K.active) return { kind: "unavailable" };
    const Q = J(G);
    return Q.kind !== "not_loaded" ? Q : dl(G, bt());
  }
  async function ga() {
    d.value = !1, b.value === "diff" && (b.value = "rendered"), A.value ? await Wt(A.value) : await Cn({ jumpToLatest: !0 });
  }
  function ir() {
    d.value = !1;
  }
  async function fl() {
    K.active && (s.value = !0, await Cn());
  }
  function pl() {
    s.value = !1;
  }
  async function Xn() {
    s.value ? pl() : await fl();
  }
  const va = e.subscribeHostEvents({
    onChatChanged: () => {
      K.active && (Ce(), s.value ? Cn({ jumpToLatest: !0 }) : Qn());
    },
    onGenerationStarted: () => {
      Qn();
    },
    onGenerationEnded: () => {
      is();
    },
    onMessageUpdated: () => {
      is();
    }
  });
  function ba() {
    K.active && (K.dispose(), s.value = !1, va(), Ce());
  }
  return {
    chatEpoch: n,
    isOpen: s,
    hostAvailable: r,
    hasChat: l,
    loading: a,
    loadingEarlier: i,
    hasMoreHistory: o,
    isAgentRunning: u,
    hasNewVersionNotice: d,
    globalError: f,
    refreshError: p,
    workspaceAvailability: W,
    parentResolution: q,
    loadParentVersion: ar,
    toastMessage: x,
    viewMode: b,
    diffLayout: m,
    mobileTab: S,
    onlyChangedFiles: k,
    showToc: _,
    floors: g,
    allVersions: Vt,
    selectedVersionId: T,
    selectedVersion: M,
    selectedParentVersion: $,
    latestStableVersionId: A,
    hasColdSwipesAny: O,
    compareBaseId: w,
    compareTargetId: I,
    compareBaseVersion: L,
    compareTargetVersion: U,
    currentManifest: R,
    manifestLoading: ie,
    fileTree: F,
    selectedFilePath: re,
    activeFile: ge,
    diffState: ne,
    open: fl,
    close: pl,
    toggle: Xn,
    refresh: Cn,
    loadEarlierFloors: ma,
    selectVersion: Wt,
    selectFile: $s,
    setViewMode: Ls,
    setDiffLayout: rl,
    setOnlyChangedFiles: ll,
    toggleToc: al,
    compareWithParent: rr,
    setComparePair: as,
    swapCompareVersions: Zt,
    exitCompareMode: Tn,
    forceComputeDiff: Yn,
    openManualPath: il,
    navigateInternalLink: ol,
    switchToLatestVersion: ga,
    dismissNewVersionNotice: ir,
    renderChunkHtml: cl,
    showToast: z,
    dispose: ba
  };
}
const gu = "tt-persist-reader-root", vu = "tt-persist-reader-settings-root", bu = "tt-persist-reader-wand-item", y2 = 50;
let Ss = null, _i = null, Qt = null, kn = null, Bn = null, Hr = null, Gs = null, Ys = null, Qs = null, As = null, zr = null, Kr = !1, zs = null, Ks = 0, qr = null, Vr = null;
function w2() {
  return document.readyState !== "loading" ? Promise.resolve() : new Promise((e) => {
    document.addEventListener("DOMContentLoaded", () => e(), { once: !0 });
  });
}
function k2(e, t) {
  const n = document.getElementById("extensionsMenu");
  if (!n) return !1;
  if (Bn && Bn.isConnected && Bn.parentElement === n)
    return !0;
  Bn?.remove(), document.getElementById(bu)?.remove();
  const s = document.createElement("div");
  s.id = bu, s.className = "list-group-item flex-container flexGap5 interactable", s.setAttribute("role", "button"), s.setAttribute("tabindex", "0");
  const r = document.createElement("div");
  r.className = "fa-fw fa-solid fa-book-open extensionsMenuExtensionButton";
  const l = document.createElement("span");
  l.textContent = t.t("app.menuLabel"), s.append(r, l);
  const a = () => {
    const i = document.getElementById("extensionsMenuButton");
    n.style.display !== "none" && i && getComputedStyle(n).display !== "none" && i.click(), e.open();
  };
  return s.addEventListener("click", a), s.addEventListener("keydown", (i) => {
    (i.key === "Enter" || i.key === " ") && (i.preventDefault(), a());
  }), n.appendChild(s), Bn = s, !0;
}
function _2(e, t, n, s) {
  const r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
  if (!r) return !1;
  if (Qt && kn && kn.isConnected && kn.parentElement === r)
    return !0;
  if (Qt) {
    try {
      Qt.unmount();
    } catch {
    }
    Qt = null;
  }
  kn?.remove(), kn = null, document.getElementById(vu)?.remove();
  const l = document.createElement("div");
  return l.id = vu, l.className = "extension_container", r.appendChild(l), kn = l, Qt = Ed(cC, {
    controller: e,
    settings: t
  }), Qt.provide(Ui, n), s && Qt.provide(tl, s), Qt.mount(l), !0;
}
function x2() {
  const e = !Bn || !Bn.isConnected, t = !Qt || !kn || !kn.isConnected;
  return e || t;
}
function xi() {
  !Kr || !Ys || !As || !zr || (k2(Ys, zr), _2(Ys, As, zr, Qs?.ui ?? null));
}
function S2() {
  if (Hr?.disconnect(), Hr = null, typeof MutationObserver > "u" || !document.body) return;
  const e = new MutationObserver(() => {
    x2() && Gs === null && (Gs = setTimeout(() => {
      Gs = null, xi();
    }, y2));
  });
  e.observe(document.body, { childList: !0, subtree: !0 }), Hr = e;
}
function Cf() {
  qr && (window.removeEventListener("pagehide", qr), qr = null), Vr && (window.removeEventListener("pageshow", Vr), Vr = null);
}
function yu() {
  if (Ks += 1, Kr = !1, zs = null, Cf(), Gs !== null && (clearTimeout(Gs), Gs = null), Hr?.disconnect(), Hr = null, Bn?.remove(), Bn = null, Qt) {
    try {
      Qt.unmount();
    } catch {
    }
    Qt = null;
  }
  if (kn?.remove(), kn = null, Ss) {
    try {
      Ss.unmount();
    } catch {
    }
    Ss = null;
  }
  if (_i?.remove(), _i = null, Qs?.dispose(), Qs = null, Ys?.dispose(), Ys = null, As) {
    const e = As;
    As = null, e.dispose();
  }
  zr = null, delete window.__TT_PERSIST_READER__;
}
async function Ef() {
  if (Kr) return;
  if (zs) return zs;
  const e = Ks, n = (async () => {
    try {
      if (await w2(), e !== Ks || (await JC(), e !== Ks)) return;
      const s = tE(), r = xm(() => s.getExtensionStore());
      if (await r.load(), e !== Ks) return;
      const l = Bi(), a = b2(s, r), i = p2({
        host: s,
        readerController: a
      });
      Ys = a, Qs = i, As = r, zr = l, document.getElementById(gu)?.remove();
      const o = document.createElement("div");
      o.id = gu, document.body.appendChild(o), _i = o, Ss = Ed(ST, {
        controller: a,
        settings: r,
        host: s
      }), Ss.provide(Ui, l), Ss.provide(tl, i.ui), Ss.mount(o), Kr = !0, xi(), S2(), window.__TT_PERSIST_READER__ = {
        open: () => a.open(),
        openRecall: () => i.ui.openConsole(),
        close: () => a.close(),
        toggle: () => a.toggle()
      }, Cf(), qr = (u) => {
        As?.flush(), Qs?.flush(), u.persisted || yu();
      }, Vr = (u) => {
        u.persisted && (Kr ? (xi(), Qs?.ensureHostBindings()) : Ef());
      }, window.addEventListener("pagehide", qr), window.addEventListener("pageshow", Vr);
      try {
        await i.initialize();
      } catch (u) {
        console.warn("[Persist Reader] Failed to initialize recall subsystem:", u);
      }
    } catch (s) {
      console.error("[Persist Reader] Failed to initialize extension:", s), e === Ks && yu();
    } finally {
      zs === n && (zs = null);
    }
  })();
  return zs = n, n;
}
Ef();
export {
  Ef as bootstrap,
  yu as dispose
};
//# sourceMappingURL=index.js.map
