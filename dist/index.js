/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function oo(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ot = {}, $r = [], Dr = () => {
}, rd = () => !1, Ta = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ca = (e) => e.startsWith("onUpdate:"), rn = Object.assign, sd = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, xp = Object.prototype.hasOwnProperty, Je = (e, t) => xp.call(e, t), We = Array.isArray, br = (e) => Kr(e) === "[object Map]", aa = (e) => Kr(e) === "[object Set]", rc = (e) => Kr(e) === "[object Date]", kp = (e) => Kr(e) === "[object RegExp]", et = (e) => typeof e == "function", mt = (e) => typeof e == "string", yn = (e) => typeof e == "symbol", ct = (e) => e !== null && typeof e == "object", ld = (e) => (ct(e) || et(e)) && et(e.then) && et(e.catch), ad = Object.prototype.toString, Kr = (e) => ad.call(e), _p = (e) => Kr(e).slice(8, -1), id = (e) => Kr(e) === "[object Object]", co = (e) => mt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Js = /* @__PURE__ */ oo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Sp = 1e4, Ea = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((r) => {
    const s = t[r];
    return s !== void 0 ? s : (++n > Sp && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r));
  });
}, Tp = /-\w/g, jt = /* @__PURE__ */ Ea((e) => e.replace(Tp, (t) => t.slice(1).toUpperCase())), Cp = /\B([A-Z])/g, xr = /* @__PURE__ */ Ea(
  (e) => e.replace(Cp, "-$1").toLowerCase()
), Ra = /* @__PURE__ */ Ea((e) => e.charAt(0).toUpperCase() + e.slice(1)), Za = /* @__PURE__ */ Ea((e) => e ? `on${Ra(e)}` : ""), Pn = (e, t) => !Object.is(e, t), fs = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, od = (e, t, n, r = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, uo = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let sc;
const Ia = () => sc || (sc = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Pt(e) {
  if (We(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n], s = mt(r) ? Mp(r) : Pt(r);
      if (s)
        for (const l in s)
          t[l] = s[l];
    }
    return t;
  } else if (mt(e) || ct(e))
    return e;
}
const Ep = /;(?![^(]*\))/g, Rp = /:([^]+)/, Ip = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Mp(e) {
  const t = {};
  return e.replace(Ip, (n) => n.startsWith("/*") ? "" : n).split(Ep).forEach((n) => {
    if (n) {
      const r = n.split(Rp);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function xe(e) {
  let t = "";
  if (mt(e))
    t = e;
  else if (We(e))
    for (let n = 0; n < e.length; n++) {
      const r = xe(e[n]);
      r && (t += r + " ");
    }
  else if (ct(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Ap = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Lp = /* @__PURE__ */ oo(Ap);
function cd(e) {
  return !!e || e === "";
}
function $p(e, t, n) {
  if (e.length !== t.length) return !1;
  let r = !0;
  for (let s = 0; r && s < e.length; s++)
    r = Ma(e[s], t[s], n);
  return r;
}
function lc(e, t, n) {
  if (e.size !== t.size) return !1;
  const r = Array.from(t), s = new Uint8Array(r.length);
  for (const l of e) {
    let a = -1;
    for (let i = 0; i < r.length; i++)
      if (!s[i] && Ma(l, r[i], n)) {
        a = i;
        break;
      }
    if (a < 0) return !1;
    s[a] = 1;
  }
  return !0;
}
function Pp(e, t, n) {
  let r = br(e), s = br(t);
  if (r || s || (r = aa(e), s = aa(t), r || s))
    return r && s ? lc(e, t, n) : !1;
  const l = Object.keys(e).length, a = Object.keys(t).length;
  if (l !== a)
    return !1;
  for (const i in e) {
    const o = Je(e, i), u = Je(t, i);
    if (o && !u || !o && u || !Ma(e[i], t[i], n))
      return !1;
  }
  return ic(e) === ic(t);
}
function ac(e, t, n, r) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, l] = n;
  if (s.has(e) || l.has(t))
    return s.get(e) === t && l.get(t) === e;
  s.set(e, t), l.set(t, e);
  const a = r(e, t, n);
  return s.delete(e), l.delete(t), a;
}
function Ma(e, t, n) {
  if (e === t) return !0;
  let r = rc(e), s = rc(t);
  return r || s ? r && s ? e.getTime() === t.getTime() : !1 : (r = yn(e), s = yn(t), r || s ? e === t : (r = We(e), s = We(t), r || s ? r && s ? ac(e, t, n, $p) : !1 : (r = ct(e), s = ct(t), r || s ? !r || !s ? !1 : ac(e, t, n, Pp) : String(e) === String(t))));
}
function ic(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Kr(e) : String(e);
}
const ud = (e) => !!(e && e.__v_isRef === !0), g = (e) => mt(e) ? e : e == null ? "" : We(e) || ct(e) && (e.toString === ad || !et(e.toString)) ? ud(e) ? g(e.value) : JSON.stringify(e, dd, 2) : String(e), dd = (e, t) => ud(t) ? dd(e, t.value) : br(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [r, s], l) => (n[ei(r, l) + " =>"] = s, n),
    {}
  )
} : aa(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ei(n))
} : yn(t) ? ei(t) : ct(t) && !We(t) && !id(t) ? String(t) : t, ei = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    yn(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let bt;
class fd {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && bt && (bt.active ? (this.parent = bt, this.index = (bt.scopes || (bt.scopes = [])).push(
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
        const r = this.scopes.slice();
        for (t = 0, n = r.length; t < n; t++)
          r[t].pause();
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
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].resume();
      }
      const r = this.effects.slice();
      for (t = 0, n = r.length; t < n; t++)
        r[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = bt;
      try {
        return bt = this, t();
      } finally {
        bt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = bt, bt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (bt === this)
        bt = this.prevScope;
      else {
        let t = bt;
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
      let n, r;
      for (n = 0, r = this.effects.length; n < r; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, r = this.cleanups.length; n < r; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const s = this.scopes.slice();
        for (n = 0, r = s.length; n < r; n++)
          s[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function pd() {
  return bt;
}
function Op(e, t = !1) {
  bt && (bt.active ? bt.cleanups.push(e) : e());
}
let lt;
const ti = /* @__PURE__ */ new WeakSet();
class hd {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, bt && (bt.active ? bt.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ti.has(this) && (ti.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || gd(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, oc(this), vd(this);
    const t = lt, n = bn;
    lt = this, bn = !0;
    try {
      return this.fn();
    } finally {
      bd(this), lt = t, bn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ho(t);
      this.deps = this.depsTail = void 0, oc(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ti.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ui(this) && this.run();
  }
  get dirty() {
    return Ui(this);
  }
}
let md = 0, Zs, el;
function gd(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = el, el = e;
    return;
  }
  e.next = Zs, Zs = e;
}
function fo() {
  md++;
}
function po() {
  if (--md > 0)
    return;
  if (el) {
    let t = el;
    for (el = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Zs; ) {
    let t = Zs;
    for (Zs = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (r) {
          e || (e = r);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function vd(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function bd(e) {
  let t, n = e.depsTail, r = n;
  for (; r; ) {
    const s = r.prevDep;
    r.version === -1 ? (r === n && (n = s), ho(r), Dp(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = s;
  }
  e.deps = t, e.depsTail = n;
}
function Ui(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (yd(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function yd(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === hl) || (e.globalVersion = hl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ui(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = lt, r = bn;
  lt = e, bn = !0;
  try {
    vd(e);
    const s = e.fn(e._value);
    (t.version === 0 || Pn(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    lt = n, bn = r, bd(e), e.flags &= -3;
  }
}
function ho(e, t = !1) {
  const { dep: n, prevSub: r, nextSub: s } = e;
  if (r && (r.nextSub = s, e.prevSub = void 0), s && (s.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let l = n.computed.deps; l; l = l.nextDep)
      ho(l, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Dp(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let bn = !0;
const wd = [];
function rr() {
  wd.push(bn), bn = !1;
}
function sr() {
  const e = wd.pop();
  bn = e === void 0 ? !0 : e;
}
function oc(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = lt;
    lt = void 0;
    try {
      t();
    } finally {
      lt = n;
    }
  }
}
let hl = 0;
class Np {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class mo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!lt || !bn || lt === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== lt)
      n = this.activeLink = new Np(lt, this), lt.deps ? (n.prevDep = lt.depsTail, lt.depsTail.nextDep = n, lt.depsTail = n) : lt.deps = lt.depsTail = n, xd(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = lt.depsTail, n.nextDep = void 0, lt.depsTail.nextDep = n, lt.depsTail = n, lt.deps === n && (lt.deps = r);
    }
    return n;
  }
  trigger(t) {
    this.version++, hl++, this.notify(t);
  }
  notify(t) {
    fo();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      po();
    }
  }
}
function xd(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let r = t.deps; r; r = r.nextDep)
        xd(r);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Bi = /* @__PURE__ */ new WeakMap(), Nr = /* @__PURE__ */ Symbol(
  ""
), Hi = /* @__PURE__ */ Symbol(
  ""
), ys = /* @__PURE__ */ Symbol(
  ""
);
function Tt(e, t, n) {
  if (bn && lt) {
    let r = Bi.get(e);
    r || Bi.set(e, r = /* @__PURE__ */ new Map());
    let s = r.get(n);
    s || (r.set(n, s = new mo()), s.map = r, s.key = n), s.track();
  }
}
function Xn(e, t, n, r, s, l) {
  const a = Bi.get(e);
  if (!a) {
    hl++;
    return;
  }
  const i = (o) => {
    o && o.trigger();
  };
  if (fo(), t === "clear")
    a.forEach(i);
  else {
    const o = We(e), u = o && co(n);
    if (o && n === "length") {
      const d = Number(r);
      a.forEach((v, h) => {
        (h === "length" || h === ys || !yn(h) && h >= d) && i(v);
      });
    } else
      switch ((n !== void 0 || a.has(void 0)) && i(a.get(n)), u && i(a.get(ys)), t) {
        case "add":
          o ? u && i(a.get("length")) : (i(a.get(Nr)), br(e) && i(a.get(Hi)));
          break;
        case "delete":
          o || (i(a.get(Nr)), br(e) && i(a.get(Hi)));
          break;
        case "set":
          br(e) && i(a.get(Nr));
          break;
      }
  }
  po();
}
function Jr(e) {
  const t = /* @__PURE__ */ Xe(e);
  return t === e || (Tt(t, "iterate", ys), /* @__PURE__ */ nn(e)) ? t : /* @__PURE__ */ wn(e) ? /* @__PURE__ */ tr(e) ? t.map((n) => wr(sn(n))) : t.map(wr) : t.map(sn);
}
function Aa(e) {
  return Tt(e = /* @__PURE__ */ Xe(e), "iterate", ys), e;
}
const Fp = (e) => wr(sn(e));
function jn(e) {
  return /* @__PURE__ */ wn(e) ? /* @__PURE__ */ tr(e) ? Fp : wr : sn;
}
const Up = {
  __proto__: null,
  [Symbol.iterator]() {
    return ni(this, Symbol.iterator, jn(this));
  },
  concat(...e) {
    return Jr(this).concat(
      ...e.map((t) => We(t) ? Jr(t) : t)
    );
  },
  entries() {
    const e = jn(this);
    return ni(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return zn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return zn(
      this,
      "filter",
      e,
      t,
      (n) => n.map(jn(this)),
      arguments
    );
  },
  find(e, t) {
    return zn(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => jn(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return zn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return zn(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => jn(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return zn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return zn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ri(this, "includes", e);
  },
  indexOf(...e) {
    return ri(this, "indexOf", e);
  },
  join(e) {
    return Jr(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ri(this, "lastIndexOf", e);
  },
  map(e, t) {
    return zn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Os(this, "pop");
  },
  push(...e) {
    return Os(this, "push", e);
  },
  reduce(e, ...t) {
    return uc(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return uc(this, "reduceRight", e, t);
  },
  shift() {
    return Os(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return zn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Os(this, "splice", e);
  },
  toReversed() {
    return Jr(this).toReversed();
  },
  toSorted(e) {
    return Jr(this).toSorted(e);
  },
  toSpliced(...e) {
    return Jr(this).toSpliced(...e);
  },
  unshift(...e) {
    return Os(this, "unshift", e);
  },
  values() {
    return ni(this, "values", jn(this));
  }
};
function ni(e, t, n) {
  const r = Aa(e), s = r[t], l = s.call(r);
  if (r !== e && !/* @__PURE__ */ nn(e)) {
    if (l[Symbol.toStringTag] === "Array Iterator") {
      const a = Object.create(Object.getPrototypeOf(l));
      return a.next = () => cc(l.next(), n), s !== kd[t] && Object.defineProperties(a, {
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
    l._next = l.next, l.next = () => cc(l._next(), n);
  }
  return l;
}
function cc(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const kd = Array.prototype;
function zn(e, t, n, r, s, l) {
  const a = Aa(e), i = a !== e && !/* @__PURE__ */ nn(e), o = a[t];
  if (o !== kd[t]) {
    const v = o.apply(e, l);
    return i ? sn(v) : v;
  }
  let u = n;
  if (a !== e)
    if (i) {
      const v = jn(e);
      u = function(h, x) {
        return n.call(this, v(h), x, e);
      };
    } else n.length > 2 && (u = function(v, h) {
      return n.call(this, v, h, e);
    });
  const d = o.call(a, u, r);
  return i && s ? s(d) : d;
}
function uc(e, t, n, r) {
  const s = Aa(e), l = s !== e && !/* @__PURE__ */ nn(e);
  let a = n, i = !1;
  if (s !== e)
    if (l) {
      const u = jn(e);
      i = r.length === 0, a = function(d, v, h) {
        return i && (i = !1, d = u(d)), n.call(this, d, u(v), h, e);
      };
    } else n.length > 3 && (a = function(u, d, v) {
      return n.call(this, u, d, v, e);
    });
  const o = s[t](a, ...r);
  return i ? jn(e)(o) : o;
}
function ri(e, t, n) {
  const r = /* @__PURE__ */ Xe(e);
  Tt(r, "iterate", ys);
  const s = r[t](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ bo(n[0]) ? (n[0] = /* @__PURE__ */ Xe(n[0]), r[t](...n)) : s;
}
function Os(e, t, n = []) {
  rr(), fo();
  const r = (/* @__PURE__ */ Xe(e))[t].apply(e, n);
  return po(), sr(), r;
}
const Bp = /* @__PURE__ */ oo("__proto__,__v_isRef,__isVue"), _d = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(yn)
);
function Hp(e) {
  yn(e) || (e = String(e));
  const t = /* @__PURE__ */ Xe(this);
  return Tt(t, "has", e), t.hasOwnProperty(e);
}
class Sd {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, r) {
    if (n === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, l = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return l;
    if (n === "__v_raw")
      return r === (s ? l ? Xp : Rd : l ? Ed : Cd).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
    const a = We(t);
    if (!s) {
      let o;
      if (a && (o = Up[n]))
        return o;
      if (n === "hasOwnProperty")
        return Hp;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ot(t) ? t : r
    );
    if ((yn(n) ? _d.has(n) : Bp(n)) || (s || Tt(t, "get", n), l))
      return i;
    if (/* @__PURE__ */ Ot(i)) {
      const o = a && co(n) ? i : i.value;
      return s && ct(o) ? /* @__PURE__ */ Ki(o) : o;
    }
    return ct(i) ? s ? /* @__PURE__ */ Ki(i) : /* @__PURE__ */ xl(i) : i;
  }
}
class Td extends Sd {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, r, s) {
    let l = t[n];
    const a = We(t) && co(n);
    if (!this._isShallow) {
      const u = /* @__PURE__ */ wn(l);
      if (!/* @__PURE__ */ nn(r) && !/* @__PURE__ */ wn(r) && (l = /* @__PURE__ */ Xe(l), r = /* @__PURE__ */ Xe(r)), !a && /* @__PURE__ */ Ot(l) && !/* @__PURE__ */ Ot(r))
        return u || (l.value = r), !0;
    }
    const i = a ? Number(n) < t.length : Je(t, n), o = Reflect.set(
      t,
      n,
      r,
      /* @__PURE__ */ Ot(t) ? t : s
    );
    return t === /* @__PURE__ */ Xe(s) && o && (i ? Pn(r, l) && Xn(t, "set", n, r) : Xn(t, "add", n, r)), o;
  }
  deleteProperty(t, n) {
    const r = Je(t, n);
    t[n];
    const s = Reflect.deleteProperty(t, n);
    return s && r && Xn(t, "delete", n, void 0), s;
  }
  has(t, n) {
    const r = Reflect.has(t, n);
    return (!yn(n) || !_d.has(n)) && Tt(t, "has", n), r;
  }
  ownKeys(t) {
    return Tt(
      t,
      "iterate",
      We(t) ? "length" : Nr
    ), Reflect.ownKeys(t);
  }
}
class zp extends Sd {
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
const Kp = /* @__PURE__ */ new Td(), qp = /* @__PURE__ */ new zp(), Wp = /* @__PURE__ */ new Td(!0);
const zi = (e) => e, Fl = (e) => Reflect.getPrototypeOf(e);
function Vp(e, t, n) {
  return function(...r) {
    const s = this.__v_raw, l = /* @__PURE__ */ Xe(s), a = br(l), i = e === "entries" || e === Symbol.iterator && a, o = e === "keys" && a, u = s[e](...r), d = n ? zi : t ? wr : sn;
    return !t && Tt(
      l,
      "iterate",
      o ? Hi : Nr
    ), rn(
      // inheriting all iterator properties
      Object.create(u),
      {
        // iterator protocol
        next() {
          const { value: v, done: h } = u.next();
          return h ? { value: v, done: h } : {
            value: i ? [d(v[0]), d(v[1])] : d(v),
            done: h
          };
        }
      }
    );
  };
}
function Ul(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function jp(e, t) {
  const n = {
    get(s) {
      const l = this.__v_raw, a = /* @__PURE__ */ Xe(l), i = /* @__PURE__ */ Xe(s);
      e || (Pn(s, i) && Tt(a, "get", s), Tt(a, "get", i));
      const { has: o } = Fl(a), u = t ? zi : e ? wr : sn;
      if (o.call(a, s))
        return u(l.get(s));
      if (o.call(a, i))
        return u(l.get(i));
      l !== a && l.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && Tt(/* @__PURE__ */ Xe(s), "iterate", Nr), s.size;
    },
    has(s) {
      const l = this.__v_raw, a = /* @__PURE__ */ Xe(l), i = /* @__PURE__ */ Xe(s);
      return e || (Pn(s, i) && Tt(a, "has", s), Tt(a, "has", i)), s === i ? l.has(s) : l.has(s) || l.has(i);
    },
    forEach(s, l) {
      const a = this, i = a.__v_raw, o = /* @__PURE__ */ Xe(i), u = t ? zi : e ? wr : sn;
      return !e && Tt(o, "iterate", Nr), i.forEach((d, v) => s.call(l, u(d), u(v), a));
    }
  };
  return rn(
    n,
    e ? {
      add: Ul("add"),
      set: Ul("set"),
      delete: Ul("delete"),
      clear: Ul("clear")
    } : {
      add(s) {
        const l = /* @__PURE__ */ Xe(this), a = Fl(l), i = /* @__PURE__ */ Xe(s), o = !t && !/* @__PURE__ */ nn(s) && !/* @__PURE__ */ wn(s) ? i : s;
        return a.has.call(l, o) || Pn(s, o) && a.has.call(l, s) || Pn(i, o) && a.has.call(l, i) || (l.add(o), Xn(l, "add", o, o)), this;
      },
      set(s, l) {
        !t && !/* @__PURE__ */ nn(l) && !/* @__PURE__ */ wn(l) && (l = /* @__PURE__ */ Xe(l));
        const a = /* @__PURE__ */ Xe(this), { has: i, get: o } = Fl(a);
        let u = i.call(a, s);
        u || (s = /* @__PURE__ */ Xe(s), u = i.call(a, s));
        const d = o.call(a, s);
        return a.set(s, l), u ? Pn(l, d) && Xn(a, "set", s, l) : Xn(a, "add", s, l), this;
      },
      delete(s) {
        const l = /* @__PURE__ */ Xe(this), { has: a, get: i } = Fl(l);
        let o = a.call(l, s);
        o || (s = /* @__PURE__ */ Xe(s), o = a.call(l, s)), i && i.call(l, s);
        const u = l.delete(s);
        return o && Xn(l, "delete", s, void 0), u;
      },
      clear() {
        const s = /* @__PURE__ */ Xe(this), l = s.size !== 0, a = s.clear();
        return l && Xn(
          s,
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
  ].forEach((s) => {
    n[s] = Vp(s, e, t);
  }), n;
}
function go(e, t) {
  const n = jp(e, t);
  return (r, s, l) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_isShallow" ? t : s === "__v_raw" ? r : Reflect.get(
    Je(n, s) && s in r ? n : r,
    s,
    l
  );
}
const Gp = {
  get: /* @__PURE__ */ go(!1, !1)
}, Yp = {
  get: /* @__PURE__ */ go(!1, !0)
}, Qp = {
  get: /* @__PURE__ */ go(!0, !1)
};
const Cd = /* @__PURE__ */ new WeakMap(), Ed = /* @__PURE__ */ new WeakMap(), Rd = /* @__PURE__ */ new WeakMap(), Xp = /* @__PURE__ */ new WeakMap();
function Jp(e) {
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
function xl(e) {
  return /* @__PURE__ */ wn(e) ? e : vo(
    e,
    !1,
    Kp,
    Gp,
    Cd
  );
}
// @__NO_SIDE_EFFECTS__
function Zp(e) {
  return vo(
    e,
    !1,
    Wp,
    Yp,
    Ed
  );
}
// @__NO_SIDE_EFFECTS__
function Ki(e) {
  return vo(
    e,
    !0,
    qp,
    Qp,
    Rd
  );
}
function vo(e, t, n, r, s) {
  if (!ct(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const l = s.get(e);
  if (l)
    return l;
  const a = Jp(_p(e));
  if (a === 0)
    return e;
  const i = new Proxy(
    e,
    a === 2 ? r : n
  );
  return s.set(e, i), i;
}
// @__NO_SIDE_EFFECTS__
function tr(e) {
  return /* @__PURE__ */ wn(e) ? /* @__PURE__ */ tr(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function wn(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function nn(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function bo(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Xe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ Xe(t) : e;
}
function Vs(e) {
  return !Je(e, "__v_skip") && Object.isExtensible(e) && od(e, "__v_skip", !0), e;
}
const sn = (e) => ct(e) ? /* @__PURE__ */ xl(e) : e, wr = (e) => ct(e) ? /* @__PURE__ */ Ki(e) : e;
// @__NO_SIDE_EFFECTS__
function Ot(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function oe(e) {
  return Id(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Wn(e) {
  return Id(e, !0);
}
function Id(e, t) {
  return /* @__PURE__ */ Ot(e) ? e : new eh(e, t);
}
class eh {
  constructor(t, n) {
    this.dep = new mo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ Xe(t), this._value = n ? t : sn(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ nn(t) || /* @__PURE__ */ wn(t);
    t = r ? t : /* @__PURE__ */ Xe(t), Pn(t, n) && (this._rawValue = t, this._value = r ? t : sn(t), this.dep.trigger());
  }
}
function f(e) {
  return /* @__PURE__ */ Ot(e) ? e.value : e;
}
const th = {
  get: (e, t, n) => t === "__v_raw" ? e : f(Reflect.get(e, t, n)),
  set: (e, t, n, r) => {
    const s = e[t];
    return /* @__PURE__ */ Ot(s) && !/* @__PURE__ */ Ot(n) ? (s.value = n, !0) : Reflect.set(e, t, n, r);
  }
};
function Md(e) {
  return /* @__PURE__ */ tr(e) ? e : new Proxy(e, th);
}
class nh {
  constructor(t, n, r) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new mo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = hl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    lt !== this)
      return gd(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return yd(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function rh(e, t, n = !1) {
  let r, s;
  return et(e) ? r = e : (r = e.get, s = e.set), new nh(r, s, n);
}
const Bl = {}, ia = /* @__PURE__ */ new WeakMap();
let Lr;
function sh(e, t = !1, n = Lr) {
  if (n) {
    let r = ia.get(n);
    r || ia.set(n, r = []), r.push(e);
  }
}
function lh(e, t, n = ot) {
  const { immediate: r, deep: s, once: l, scheduler: a, augmentJob: i, call: o, onStop: u } = n, d = (k) => s ? k : /* @__PURE__ */ nn(k) || s === !1 || s === 0 ? In(k, 1) : In(k);
  let v, h, x, y, E = !1, L = !1;
  if (/* @__PURE__ */ Ot(e) ? (h = () => e.value, E = /* @__PURE__ */ nn(e)) : /* @__PURE__ */ tr(e) ? (h = () => d(e), E = !0) : We(e) ? (L = !0, E = e.some((k) => /* @__PURE__ */ tr(k) || /* @__PURE__ */ nn(k)), h = () => e.map((k) => {
    if (/* @__PURE__ */ Ot(k))
      return k.value;
    if (/* @__PURE__ */ tr(k))
      return d(k);
    if (et(k))
      return o ? o(k, 2) : k();
  })) : et(e) ? t ? h = o ? () => o(e, 2) : e : h = () => {
    if (x) {
      rr();
      try {
        x();
      } finally {
        sr();
      }
    }
    const k = Lr;
    Lr = v;
    try {
      return o ? o(e, 3, [y]) : e(y);
    } finally {
      Lr = k;
    }
  } : h = Dr, t && s) {
    const k = h, A = s === !0 ? 1 / 0 : s;
    h = () => In(k(), L ? A + 1 : A);
  }
  const m = pd(), b = () => {
    v.stop(), m && m.active && sd(m.effects, v);
  };
  let p = !1;
  if (l && t) {
    const k = t;
    t = (...A) => {
      p = !0;
      try {
        return k(...A);
      } finally {
        b();
      }
    };
  }
  let _ = L ? new Array(e.length).fill(Bl) : Bl;
  const T = (k) => {
    if (!(p || !(v.flags & 1) || !v.dirty && !k))
      if (t) {
        const A = v.run();
        if (k || s || E || (L ? A.some((R, I) => Pn(R, _[I])) : Pn(A, _))) {
          const R = Lr;
          rr();
          try {
            x && x(), Lr = v;
            const I = [
              A,
              // pass undefined as the old value when it's changed for the first time
              _ === Bl ? void 0 : L && _[0] === Bl ? [] : _,
              y
            ];
            _ = A, o ? o(t, 3, I) : (
              // @ts-expect-error
              t(...I)
            );
          } finally {
            Lr = R, sr();
          }
        }
      } else
        v.run();
  };
  return i && i(T), v = new hd(h), v.scheduler = a ? () => a(T, !1) : T, y = (k) => sh(k, !1, v), x = v.onStop = () => {
    const k = ia.get(v);
    if (k) {
      if (o)
        o(k, 4);
      else
        for (const A of k) A();
      ia.delete(v);
    }
  }, u && (v.onStop = () => {
    x(), u();
  }), t ? r ? T(!0) : _ = v.run() : a ? a(T.bind(null, !0), !0) : v.run(), b.pause = v.pause.bind(v), b.resume = v.resume.bind(v), b.stop = b, b;
}
function In(e, t = 1 / 0, n) {
  if (t <= 0 || !ct(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Ot(e))
    In(e.value, t, n);
  else if (We(e))
    if (/* @__PURE__ */ tr(e) && !/* @__PURE__ */ wn(e) && !/* @__PURE__ */ nn(e)) {
      const r = /* @__PURE__ */ Xe(e);
      Tt(r, "iterate", ys);
      for (let s = 0; s < r.length; s++) {
        const l = r[s];
        In(/* @__PURE__ */ Ot(l) ? l : sn(l), t, n);
      }
    } else
      for (let r = 0; r < e.length; r++)
        In(e[r], t, n);
  else if (aa(e) || br(e))
    e.forEach((r) => {
      In(r, t, n);
    });
  else if (id(e)) {
    for (const s in e)
      In(e[s], t, n);
    const r = /* @__PURE__ */ Xe(e);
    for (const s of Object.getOwnPropertySymbols(r))
      Object.prototype.propertyIsEnumerable.call(r, s) && In(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function kl(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (s) {
    La(s, t, n);
  }
}
function Fn(e, t, n, r) {
  if (et(e)) {
    const s = kl(e, t, n, r);
    return s && ld(s) && s.catch((l) => {
      La(l, t, n, void 0, !0);
    }), s;
  }
  if (We(e)) {
    const s = [];
    for (let l = 0; l < e.length; l++)
      s.push(Fn(e[l], t, n, r));
    return s;
  }
}
function La(e, t, n, r = !0, s = !1) {
  const l = t ? t.vnode : null, { errorHandler: a, throwUnhandledErrorInProduction: i } = t && t.appContext.config || ot;
  if (t) {
    let o = t.parent;
    const u = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const v = o.ec;
      if (v && !o.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!s || o.scope.active)) {
        for (let h = 0; h < v.length; h++)
          if (v[h](e, u, d) === !1)
            return;
      }
      o = o.parent;
    }
    if (a) {
      rr(), kl(a, null, 10, [
        e,
        u,
        d
      ]), sr();
      return;
    }
  }
  ah(e, n, l, r, i);
}
function ah(e, t, n, r = !0, s = !1) {
  if (s)
    throw e;
  console.error(e);
}
const zt = [];
let gn = -1;
const Mn = [];
let mr = null, ss = 0;
const Ad = /* @__PURE__ */ Promise.resolve();
let oa = null;
function ls(e) {
  const t = oa || Ad;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function ih(e) {
  let t = gn + 1, n = zt.length;
  for (; t < n; ) {
    const r = t + n >>> 1, s = zt[r], l = ml(s);
    l < e || l === e && s.flags & 2 ? t = r + 1 : n = r;
  }
  return t;
}
function yo(e) {
  if (!(e.flags & 1)) {
    const t = ml(e), n = zt[zt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ml(n) ? zt.push(e) : zt.splice(ih(t), 0, e), e.flags |= 1, Ld();
  }
}
function Ld() {
  oa || (oa = Ad.then(Od));
}
function oh(e) {
  if (!We(e))
    mr && e.id === -1 ? mr.splice(ss + 1, 0, e) : e.flags & 1 || (Mn.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Mn.push(e[t]);
  Ld();
}
function $d(e, t, n, r = gn + 1) {
  for (; r < zt.length; r++) {
    const s = zt[r];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid || t !== void 0 && !(s.id >= t))
        continue;
      zt.splice(r, 1), r = e ? r - 1 : gn, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Pd(e, t, n = 0) {
  if (Mn.length) {
    let r = Mn, s = 0;
    if (t) {
      r = [];
      for (let a = 0; a < Mn.length; a++) {
        const i = Mn[a];
        (i.i !== void 0 ? !i.i || i.i.uid < n : t.has(i)) ? Mn[s++] = i : r.push(i);
      }
    }
    const l = [...new Set(r)].sort((a, i) => ml(a) - ml(i));
    if (Mn.length = s, mr) {
      for (let a = 0; a < l.length; a++)
        mr.push(l[a]);
      return;
    }
    for (mr = l, ss = 0; ss < mr.length; ss++) {
      const a = mr[ss];
      a.flags & 4 && (a.flags &= -2), a.flags & 8 || a(), a.flags &= -2;
    }
    mr = null, ss = 0;
  }
}
let si = !1;
function ch(e, t) {
  if (si) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(Mn);
  e(), si = !0;
  try {
    $d(void 0, t), Pd(void 0, n, t);
  } finally {
    si = !1;
  }
}
const ml = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Od(e) {
  try {
    for (gn = 0; gn < zt.length; gn++) {
      const t = zt[gn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), kl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; gn < zt.length; gn++) {
      const t = zt[gn];
      t && (t.flags &= -2);
    }
    gn = -1, zt.length = 0, Pd(), oa = null, (zt.length || Mn.length) && Od();
  }
}
let Ct = null, Dd = null;
function ca(e) {
  const t = Ct;
  return Ct = e, Dd = e && e.type.__scopeId || null, t;
}
function Nd(e, t = Ct, n) {
  if (!t || e._n)
    return e;
  const r = (...s) => {
    r._d && bc(-1);
    const l = ca(t), a = nr.length;
    let i;
    try {
      i = e(...s);
    } finally {
      for (let o = nr.length; o > a; o--) ko();
      ca(l), r._d && bc(1);
    }
    return i;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function Kt(e, t) {
  if (Ct === null)
    return e;
  const n = Na(Ct), r = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [l, a, i, o = ot] = t[s];
    l && (et(l) && (l = {
      mounted: l,
      updated: l
    }), l.deep && In(a), r.push({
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
function Er(e, t, n, r) {
  let s = e;
  if (r === "beforeMount")
    e._mount = e;
  else if (r === "beforeUpdate") {
    const i = t && t._mount;
    i && (i._latest = e, e._mount = i);
  } else if (r === "mounted") {
    const i = e._latest;
    e._mount = e._latest = void 0, i && (s = i, i._mount = void 0);
  }
  const l = s.dirs, a = t && t.dirs;
  for (let i = 0; i < l.length; i++) {
    let o = l[i];
    a ? o.oldValue = a[i].value : r === "mounted" && o.oldValue !== void 0 && (o = rn({}, o, { oldValue: void 0 }));
    let u = o.dir[r];
    u && (rr(), Fn(u, n, 8, [
      e.el,
      o,
      s,
      t
    ]), sr());
  }
}
function uh(e, t) {
  if (Yt) {
    let n = Yt.provides;
    const r = Yt.parent && Yt.parent.provides;
    r === n && (n = Yt.provides = Object.create(r)), n[e] = t;
  }
}
function kr(e, t, n = !1) {
  const r = nf();
  if (r || hs) {
    let s = hs ? hs._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && et(t) ? t.call(r && r.proxy) : t;
  }
}
const dh = /* @__PURE__ */ Symbol.for("v-scx"), fh = () => kr(dh);
function Wt(e, t, n) {
  return ph(e, t, n);
}
function ph(e, t, n = ot) {
  const { immediate: r, deep: s, flush: l, once: a } = n, i = rn({}, n), o = t && r || !t && l !== "post";
  let u;
  if (bl) {
    if (l === "sync") {
      const y = fh();
      u = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!o) {
      const y = () => {
      };
      return y.stop = Dr, y.resume = Dr, y.pause = Dr, y;
    }
  }
  let d = Yt, v;
  if (d && pd() !== d.scope)
    if (d.scope.active) {
      const y = d.scope.run(() => new fd());
      y.run(
        () => Op(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              d = null, v && (v.i = null);
            })
          )
        )
      ), i.onStop = () => y.stop();
    } else
      d = null;
  i.call = (y, E, L) => Fn(y, d, E, L);
  let h = !1;
  l === "post" ? i.scheduler = (y) => {
    y.i = d, xt(y, d && d.suspense);
  } : l !== "sync" && (h = !0, i.scheduler = (y, E) => {
    E ? y() : yo(y);
  }), i.augmentJob = (y) => {
    v = y, t && (y.flags |= 4), h && (y.flags |= 2, d && (y.id = d.uid, y.i = d));
  };
  const x = lh(e, t, i);
  return bl && (u ? u.push(x) : o && x()), x;
}
const hh = /* @__PURE__ */ Symbol("_vte"), $a = (e) => e.__isTeleport, li = /* @__PURE__ */ Symbol("_leaveCb");
function mh(e) {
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
function Fd(e) {
  if (!Ud(e))
    return $a(e.type) && e.children ? mh(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && et(n.default))
      return n.default();
  }
}
function ps(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    ps(
      $a(n.type) && Fd(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const r = n.isHydrating ? n.pendingBranch : n.activeBranch;
      r && ps(r, t.clone(r));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === fe && We(e.children)) {
    const n = zd(e.children, !1);
    n && ps(n, t);
  }
}
function qi(e) {
  if (e.component)
    return qi(e.component.subTree);
  if (e.type === fe) {
    const t = We(e.children) && zd(e.children, !1);
    return t ? qi(t) : void 0;
  }
  if (e.type !== ln)
    return e;
}
// @__NO_SIDE_EFFECTS__
function wt(e, t) {
  return et(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    rn({ name: e.name }, t, { setup: e })
  ) : e;
}
function gh(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function dc(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const ua = /* @__PURE__ */ new WeakMap();
function tl(e, t, n, r, s = !1) {
  if (We(e)) {
    e.forEach(
      (E, L) => tl(
        E,
        t && (We(t) ? t[L] : t),
        n,
        r,
        s
      )
    );
    return;
  }
  if (yr(r) && !s) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && tl(e, t, n, r.component.subTree);
    return;
  }
  const l = r.shapeFlag & 4 ? Na(r.component) : r.el, a = s ? null : l, { i, r: o } = e, u = t && t.r, d = i.refs === ot ? i.refs = {} : i.refs, v = i.setupState, h = /* @__PURE__ */ Xe(v), x = v === ot ? rd : (E) => dc(d, E) ? !1 : Je(h, E), y = (E, L) => !(L && dc(d, L));
  if (u != null && u !== o) {
    if (fc(t), mt(u))
      d[u] = null, x(u) && (v[u] = null);
    else if (/* @__PURE__ */ Ot(u)) {
      const E = t;
      y(u, E.k) && (u.value = null), E.k && (d[E.k] = null);
    }
  }
  if (et(o))
    kl(o, i, 12, [a, d]);
  else {
    const E = mt(o), L = /* @__PURE__ */ Ot(o);
    if (E || L) {
      const m = () => {
        if (e.f) {
          const b = E ? x(o) ? v[o] : d[o] : y() || !e.k ? o.value : d[e.k];
          if (s)
            We(b) && sd(b, l);
          else if (We(b))
            b.includes(l) || b.push(l);
          else if (E)
            d[o] = [l], x(o) && (v[o] = d[o]);
          else {
            const p = [l];
            y(o, e.k) && (o.value = p), e.k && (d[e.k] = p);
          }
        } else E ? (d[o] = a, x(o) && (v[o] = a)) : L && (y(o, e.k) && (o.value = a), e.k && (d[e.k] = a));
      };
      if (a) {
        const b = () => {
          m(), ua.delete(e);
        };
        b.id = -1, ua.set(e, b), xt(b, n);
      } else
        fc(e), m();
    }
  }
}
function fc(e) {
  const t = ua.get(e);
  t && (t.flags |= 8, ua.delete(e));
}
Ia().requestIdleCallback;
Ia().cancelIdleCallback;
const yr = (e) => !!e.type.__asyncLoader, Ud = (e) => e.type.__isKeepAlive, vh = {
  name: "KeepAlive",
  // Marker for special handling inside the renderer. We are not using a ===
  // check directly on KeepAlive in the renderer, because importing it directly
  // would prevent it from being tree-shaken.
  __isKeepAlive: !0,
  props: {
    include: [String, RegExp, Array],
    exclude: [String, RegExp, Array],
    max: [String, Number]
  },
  setup(e, { slots: t }) {
    const n = nf(), r = n.ctx;
    if (!r.renderer)
      return () => {
        const b = t.default && t.default();
        return b && b.length === 1 ? b[0] : b;
      };
    const s = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
    let a = null;
    const i = n.suspense, {
      renderer: {
        p: o,
        m: u,
        um: d,
        o: { createElement: v }
      }
    } = r, h = v("div");
    r.activate = (b, p, _, T, k) => {
      const A = b.component;
      u(b, p, _, 0, i), o(
        A.vnode,
        b,
        p,
        _,
        A,
        i,
        T,
        b.slotScopeIds,
        k
      ), xt(() => {
        A.isDeactivated = !1, A.a && fs(A.a);
        const R = b.props && b.props.onVnodeMounted;
        R && un(R, A.parent, b);
      }, i);
    }, r.deactivate = (b) => {
      const p = s.get(
        b.key == null ? b.type : b.key
      );
      if (!p || p.component !== b.component)
        return !1;
      const _ = b.component;
      return da(_.m), da(_.a), u(b, h, null, 1, i), xt(() => {
        _.da && fs(_.da);
        const T = b.props && b.props.onVnodeUnmounted;
        T && un(T, _.parent, b), _.isDeactivated = !0;
      }, i), !0;
    };
    function x(b) {
      Hl(b), d(b, n, i, !0);
    }
    function y(b) {
      s.forEach((p, _) => {
        const T = ji(
          yr(p) ? p.type.__asyncResolved || {} : p.type
        );
        T && !b(T) && E(_);
      });
    }
    function E(b) {
      const p = s.get(b);
      p && (!a || !as(p, a)) ? x(p) : a && (a.key == null ? a.type : a.key) === b && (Hl(a), p && Hl(p)), s.delete(b), l.delete(b);
    }
    Wt(
      () => [e.include, e.exclude],
      ([b, p]) => {
        b && y((_) => js(b, _)), p && y((_) => !js(p, _));
      },
      // prune post-render after `current` has been updated
      { flush: "post", deep: !0 }
    );
    let L = null;
    const m = () => {
      if (L != null)
        if (fa(n.subTree.type)) {
          const b = () => {
            const p = zl(n.subTree);
            p.component && s.set(L, p);
          };
          n.subTree.suspense.pendingBranch ? xt(b, n.subTree.suspense) : b();
        } else
          s.set(L, zl(n.subTree));
    };
    return xs(m), wh(m), xh(() => {
      s.forEach((b) => {
        const { subTree: p, suspense: _ } = n, T = zl(p);
        if (b.type === T.type && b.key === T.key) {
          Hl(T);
          const k = T.component.da;
          k && xt(k, _);
          return;
        }
        x(b);
      });
    }), () => {
      if (L = null, !t.default)
        return a = null;
      const b = t.default(), p = b[0];
      if (b.length > 1)
        return a = null, b;
      if (!_l(p) || !(p.shapeFlag & 4) && !(p.shapeFlag & 128))
        return a = null, p;
      let _ = zl(p);
      if (_.type === ln)
        return a = null, _;
      const T = _.type, k = ji(
        yr(_) ? _.type.__asyncResolved || {} : T
      ), { include: A, exclude: R, max: I } = e;
      if (A && (!k || !js(A, k)) || R && k && js(R, k))
        return _.shapeFlag &= -257, a = _, p;
      const K = _.key == null ? T : _.key, q = s.get(K);
      return _.el && (_ = Br(_), p.shapeFlag & 128 && (p.ssContent = _)), L = K, q ? (_.el = q.el, _.component = q.component, _.transition && ps(_, _.transition), _.shapeFlag |= 512, l.delete(K), l.add(K)) : (l.add(K), I && l.size > parseInt(I, 10) && E(l.values().next().value)), _.shapeFlag |= 256, a = _, fa(p.type) ? p : _;
    };
  }
}, bh = vh;
function js(e, t) {
  return We(e) ? e.some((n) => js(n, t)) : mt(e) ? e.split(",").includes(t) : kp(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function Hl(e) {
  e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function zl(e) {
  return e.shapeFlag & 128 ? e.ssContent : e;
}
function yh(e, t, n = Yt, r = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), l = t.__weh || (t.__weh = (...a) => {
      rr();
      const i = _o(n), o = Fn(t, n, e, a);
      return i(), sr(), o;
    });
    return r ? s.unshift(l) : s.push(l), l;
  }
}
const Pa = (e) => (t, n = Yt) => {
  (!bl || e === "sp") && yh(e, (...r) => t(...r), n);
}, xs = Pa("m"), wh = Pa("u"), xh = Pa(
  "bum"
), ks = Pa("um"), kh = "components";
function _h(e, t) {
  return Th(kh, e, !0, t) || e;
}
const Sh = /* @__PURE__ */ Symbol.for("v-ndc");
function Th(e, t, n = !0, r = !1) {
  const s = Ct || Yt;
  if (s) {
    const l = s.type;
    {
      const i = ji(
        l,
        !1
      );
      if (i && (i === t || i === jt(t) || i === Ra(jt(t))))
        return l;
    }
    const a = (
      // local registration
      // check instance[type] first which is resolved for options API
      pc(s[e] || l[e], t) || // global registration
      pc(s.appContext[e], t)
    );
    return !a && r ? l : a;
  }
}
function pc(e, t) {
  return e && (e[t] || e[jt(t)] || e[Ra(jt(t))]);
}
function je(e, t, n, r) {
  let s;
  const l = n, a = We(e);
  if (a || mt(e)) {
    const i = a && /* @__PURE__ */ tr(e);
    let o = !1, u = !1;
    i && (o = !/* @__PURE__ */ nn(e), u = /* @__PURE__ */ wn(e), e = Aa(e)), s = new Array(e.length);
    for (let d = 0, v = e.length; d < v; d++)
      s[d] = t(
        o ? u ? wr(sn(e[d])) : sn(e[d]) : e[d],
        d,
        void 0,
        l
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      s = [];
    else {
      s = new Array(e);
      for (let i = 0; i < e; i++)
        s[i] = t(i + 1, i, void 0, l);
    }
  else if (ct(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (i, o) => t(i, o, void 0, l)
      );
    else {
      const i = Object.keys(e);
      s = new Array(i.length);
      for (let o = 0, u = i.length; o < u; o++) {
        const d = i[o];
        s[o] = t(e[d], d, o, l);
      }
    }
  else
    s = [];
  return s;
}
function hc(e, t, n, r, s, l) {
  if (n == null && (n = {}), Ct.ce || Ct.parent && yr(Ct.parent) && Ct.parent.ce) {
    const u = n, d = Object.keys(u).length > 0;
    return S(), Et(
      fe,
      null,
      [de("slot", u, r && r())],
      d ? -2 : 64
    );
  }
  let a = e[t];
  a && a._c && (a._d = !1);
  const i = nr.length;
  S();
  let o;
  try {
    const u = a && Bd(a(n)), d = n.key || l || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    u && u.key;
    o = Et(
      fe,
      {
        key: (d && !yn(d) ? d : `_${t}`) + // #7256 force differentiate fallback content from actual content
        (!u && r ? "_fb" : "")
      },
      u || (r ? r() : []),
      u && e._ === 1 ? 64 : -2
    );
  } catch (u) {
    for (let d = nr.length; d > i; d--) ko();
    throw u;
  } finally {
    a && a._c && (a._d = !0);
  }
  return o.scopeId && (o.slotScopeIds = [o.scopeId + "-s"]), o;
}
function Bd(e) {
  return e.some((t) => _l(t) ? !(t.type === ln || t.type === fe && !Bd(t.children)) : !0) ? e : null;
}
const Wi = (e) => e ? rf(e) ? Na(e) : Wi(e.parent) : null, nl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ rn(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Wi(e.parent),
    $root: (e) => Wi(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      yo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = ls.bind(e.proxy)),
    $watch: (e) => Dr
  })
), ai = (e, t) => e !== ot && !e.__isScriptSetup && Je(e, t), Ch = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: s, props: l, accessCache: a, type: i, appContext: o } = e;
    if (t[0] !== "$") {
      const h = a[t];
      if (h !== void 0)
        switch (h) {
          case 1:
            return r[t];
          case 2:
            return s[t];
          case 4:
            return n[t];
          case 3:
            return l[t];
        }
      else {
        if (ai(r, t))
          return a[t] = 1, r[t];
        if (Je(l, t))
          return a[t] = 3, l[t];
        if (n !== ot && Je(n, t))
          return a[t] = 4, n[t];
        a[t] = 0;
      }
    }
    const u = nl[t];
    let d, v;
    if (u)
      return t === "$attrs" && Tt(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = i.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== ot && Je(n, t))
      return a[t] = 4, n[t];
    if (
      // global properties
      v = o.config.globalProperties, Je(v, t)
    )
      return v[t];
  },
  set({ _: e }, t, n) {
    const { data: r, setupState: s, ctx: l } = e;
    return ai(s, t) ? (s[t] = n, !0) : Je(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (l[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: s, props: l, type: a }
  }, i) {
    let o;
    return !!(n[i] || ai(t, i) || Je(l, i) || Je(r, i) || Je(nl, i) || Je(s.config.globalProperties, i) || (o = a.__cssModules) && o[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Je(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Hd() {
  return {
    app: null,
    config: {
      isNativeTag: rd,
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
let Eh = 0;
function Rh(e, t) {
  return function(r, s = null) {
    et(r) || (r = rn({}, r)), s != null && !ct(s) && (s = null);
    const l = Hd(), a = /* @__PURE__ */ new WeakSet(), i = [];
    let o = !1;
    const u = l.app = {
      _uid: Eh++,
      _component: r,
      _props: s,
      _container: null,
      _context: l,
      _instance: null,
      version: lm,
      get config() {
        return l.config;
      },
      set config(d) {
      },
      use(d, ...v) {
        return a.has(d) || (d && et(d.install) ? (a.add(d), d.install(u, ...v)) : et(d) && (a.add(d), d(u, ...v))), u;
      },
      mixin(d) {
        return u;
      },
      component(d, v) {
        return v ? (l.components[d] = v, u) : l.components[d];
      },
      directive(d, v) {
        return v ? (l.directives[d] = v, u) : l.directives[d];
      },
      mount(d, v, h) {
        if (!o) {
          const x = u._ceVNode || de(r, s);
          return x.appContext = l, h === !0 ? h = "svg" : h === !1 && (h = void 0), e(x, d, h), o = !0, u._container = d, d.__vue_app__ = u, Na(x.component);
        }
      },
      onUnmount(d) {
        i.push(d);
      },
      unmount() {
        o && (Fn(
          i,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(d, v) {
        return l.provides[d] = v, u;
      },
      runWithContext(d) {
        const v = hs;
        hs = u;
        try {
          return d();
        } finally {
          hs = v;
        }
      }
    };
    return u;
  };
}
let hs = null;
const Ih = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${jt(t)}Modifiers`] || e[`${xr(t)}Modifiers`];
function Mh(e, t, ...n) {
  if (e.isUnmounted) return;
  const r = e.vnode.props || ot;
  let s = n;
  const l = t.startsWith("update:"), a = l && Ih(r, t.slice(7));
  a && (a.trim && (s = n.map((d) => mt(d) ? d.trim() : d)), a.number && (s = s.map(uo)));
  let i, o = r[i = Za(t)] || // also try camelCase event handler (#2249)
  r[i = Za(jt(t))];
  !o && l && (o = r[i = Za(xr(t))]), o && Fn(
    o,
    e,
    6,
    s
  );
  const u = r[i + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[i])
      return;
    e.emitted[i] = !0, Fn(
      u,
      e,
      6,
      s
    );
  }
}
function Ah(e, t, n = !1) {
  const r = t.emitsCache, s = r.get(e);
  if (s !== void 0)
    return s;
  const l = e.emits;
  let a = {};
  return l ? (We(l) ? l.forEach((i) => a[i] = null) : rn(a, l), ct(e) && r.set(e, a), a) : (ct(e) && r.set(e, null), null);
}
function Oa(e, t) {
  return !e || !Ta(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), Je(e, t[0].toLowerCase() + t.slice(1)) || Je(e, xr(t)) || Je(e, t));
}
function mc(e) {
  const {
    type: t,
    vnode: n,
    proxy: r,
    withProxy: s,
    propsOptions: [l],
    slots: a,
    attrs: i,
    emit: o,
    render: u,
    renderCache: d,
    props: v,
    data: h,
    setupState: x,
    ctx: y,
    inheritAttrs: E
  } = e, L = ca(e);
  let m, b;
  try {
    if (n.shapeFlag & 4) {
      const _ = s || r, T = _;
      m = An(
        u.call(
          T,
          _,
          d,
          v,
          x,
          h,
          y
        )
      ), b = i;
    } else {
      const _ = t;
      m = An(
        _.length > 1 ? _(
          v,
          { attrs: i, slots: a, emit: o }
        ) : _(
          v,
          null
        )
      ), b = t.props ? i : Lh(i);
    }
  } catch (_) {
    nr.length = 0, La(_, e, 1), m = de(ln);
  }
  let p = m;
  if (b && E !== !1) {
    const _ = Object.keys(b), { shapeFlag: T } = p;
    _.length && T & 7 && (l && _.some(Ca) && (b = $h(
      b,
      l
    )), p = Br(p, b, !1, !0));
  }
  if (n.dirs && (p = Br(p, null, !1, !0), p.dirs = p.dirs ? p.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const _ = $a(p.type) && Fd(p) || p;
    ps(_, n.transition);
  }
  return m = p, ca(L), m;
}
function zd(e, t = !0) {
  let n;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (_l(s)) {
      if (s.type !== ln || s.children === "v-if") {
        if (n)
          return;
        n = s;
      }
    } else
      return;
  }
  return n;
}
const Lh = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Ta(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, $h = (e, t) => {
  const n = {};
  for (const r in e)
    (!Ca(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
  return n;
};
function Ph(e, t, n) {
  const { props: r, children: s, component: l } = e, { props: a, children: i, patchFlag: o } = t, u = l.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && o >= 0) {
    if (o & 1024)
      return !0;
    if (o & 16)
      return r ? gc(r, a, u) : !!a;
    if (o & 8) {
      const d = t.dynamicProps;
      for (let v = 0; v < d.length; v++) {
        const h = d[v];
        if (Kd(a, r, h) && !Oa(u, h))
          return !0;
      }
    }
  } else
    return (s || i) && (!i || !i.$stable) ? !0 : r === a ? !1 : r ? a ? gc(r, a, u) : !0 : !!a;
  return !1;
}
function gc(e, t, n) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < r.length; s++) {
    const l = r[s];
    if (!Je(e, l) || Kd(t, e, l) && !Oa(n, l))
      return !0;
  }
  return !1;
}
function Kd(e, t, n) {
  const r = e[n], s = t[n];
  return n === "style" && ct(r) && ct(s) ? !Ma(r, s) : r !== s;
}
function Oh({ vnode: e, parent: t, suspense: n }, r) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.suspense.vnode.el = s.el = r, e = s), s === e)
      (e = t.vnode).el = r, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = r);
}
const qd = {}, Wd = () => Object.create(qd), Vd = (e) => Object.getPrototypeOf(e) === qd;
function Dh(e, t, n, r = !1) {
  const s = {}, l = Wd();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), jd(e, t, s, l);
  for (const a in e.propsOptions[0])
    a in s || (s[a] = void 0);
  n ? e.props = r ? s : /* @__PURE__ */ Zp(s) : e.type.props ? e.props = s : e.props = l, e.attrs = l;
}
function Nh(e, t, n, r) {
  const {
    props: s,
    attrs: l,
    vnode: { patchFlag: a }
  } = e, i = /* @__PURE__ */ Xe(s), [o] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || a > 0) && !(a & 16)
  ) {
    if (a & 8) {
      const d = e.vnode.dynamicProps;
      for (let v = 0; v < d.length; v++) {
        let h = d[v];
        if (Oa(e.emitsOptions, h))
          continue;
        const x = t[h];
        if (o)
          if (Je(l, h))
            x !== l[h] && (l[h] = x, u = !0);
          else {
            const y = jt(h);
            s[y] = Vi(
              o,
              i,
              y,
              x,
              e,
              !1
            );
          }
        else
          x !== l[h] && (l[h] = x, u = !0);
      }
    }
  } else {
    jd(e, t, s, l) && (u = !0);
    let d;
    for (const v in i)
      (!t || // for camelCase
      !Je(t, v) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = xr(v)) === v || !Je(t, d))) && (o ? n && // for camelCase
      (n[v] !== void 0 || // for kebab-case
      n[d] !== void 0) && (s[v] = Vi(
        o,
        i,
        v,
        void 0,
        e,
        !0
      )) : delete s[v]);
    if (l !== i)
      for (const v in l)
        (!t || !Je(t, v)) && (delete l[v], u = !0);
  }
  u && Xn(e.attrs, "set", "");
}
function jd(e, t, n, r) {
  const [s, l] = e.propsOptions;
  let a = !1, i;
  if (t)
    for (let o in t) {
      if (Js(o))
        continue;
      const u = t[o];
      let d;
      s && Je(s, d = jt(o)) ? !l || !l.includes(d) ? n[d] = u : (i || (i = {}))[d] = u : Oa(e.emitsOptions, o) || (!(o in r) || u !== r[o]) && (r[o] = u, a = !0);
    }
  if (l) {
    const o = /* @__PURE__ */ Xe(n), u = i || ot;
    for (let d = 0; d < l.length; d++) {
      const v = l[d];
      n[v] = Vi(
        s,
        o,
        v,
        u[v],
        e,
        !Je(u, v)
      );
    }
  }
  return a;
}
function Vi(e, t, n, r, s, l) {
  const a = e[n];
  if (a != null) {
    const i = Je(a, "default");
    if (i && r === void 0) {
      const o = a.default;
      if (a.type !== Function && !a.skipFactory && et(o)) {
        const { propsDefaults: u } = s;
        if (n in u)
          r = u[n];
        else {
          const d = _o(s);
          r = u[n] = o.call(
            null,
            t
          ), d();
        }
      } else
        r = o;
      s.ce && s.ce._setProp(n, r);
    }
    a[
      0
      /* shouldCast */
    ] && (l && !i ? r = !1 : a[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === xr(n)) && (r = !0));
  }
  return r;
}
function Fh(e, t, n = !1) {
  const r = t.propsCache, s = r.get(e);
  if (s)
    return s;
  const l = e.props, a = {}, i = [];
  if (!l)
    return ct(e) && r.set(e, $r), $r;
  if (We(l))
    for (let u = 0; u < l.length; u++) {
      const d = jt(l[u]);
      vc(d) && (a[d] = ot);
    }
  else if (l)
    for (const u in l) {
      const d = jt(u);
      if (vc(d)) {
        const v = l[u], h = a[d] = We(v) || et(v) ? { type: v } : rn({}, v), x = h.type;
        let y = !1, E = !0;
        if (We(x))
          for (let L = 0; L < x.length; ++L) {
            const m = x[L], b = et(m) && m.name;
            if (b === "Boolean") {
              y = !0;
              break;
            } else b === "String" && (E = !1);
          }
        else
          y = et(x) && x.name === "Boolean";
        h[
          0
          /* shouldCast */
        ] = y, h[
          1
          /* shouldCastTrue */
        ] = E, (y || Je(h, "default")) && i.push(d);
      }
    }
  const o = [a, i];
  return ct(e) && r.set(e, o), o;
}
function vc(e) {
  return e[0] !== "$" && !Js(e);
}
const wo = (e) => e === "_" || e === "_ctx" || e === "$stable", xo = (e) => We(e) ? e.map(An) : [An(e)], Uh = (e, t, n) => {
  if (t._n)
    return t;
  const r = Nd((...s) => xo(t(...s)), n);
  return r._c = !1, r;
}, Gd = (e, t, n) => {
  const r = e._ctx;
  for (const s in e) {
    if (wo(s)) continue;
    const l = e[s];
    if (et(l))
      t[s] = Uh(s, l, r);
    else if (l != null) {
      const a = xo(l);
      t[s] = () => a;
    }
  }
}, Yd = (e, t) => {
  const n = xo(t);
  e.slots.default = () => n;
}, Qd = (e, t, n) => {
  for (const r in t)
    (n || !wo(r)) && (e[r] = t[r]);
}, Bh = (e, t, n) => {
  const r = e.slots = Wd();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (Qd(r, t, n), n && od(r, "_", s, !0)) : Gd(t, r);
  } else t && Yd(e, t);
}, Hh = (e, t, n) => {
  const { vnode: r, slots: s } = e;
  let l = !0, a = ot;
  if (r.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? l = !1 : Qd(s, t, n) : (l = !t.$stable, Gd(t, s)), a = t;
  } else t && (Yd(e, t), a = { default: 1 });
  if (l)
    for (const i in s)
      !wo(i) && a[i] == null && delete s[i];
}, xt = jh;
function zh(e) {
  return Kh(e);
}
function Kh(e, t) {
  const n = Ia();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: s,
    patchProp: l,
    createElement: a,
    createText: i,
    createComment: o,
    setText: u,
    setElementText: d,
    parentNode: v,
    nextSibling: h,
    setScopeId: x = Dr,
    insertStaticContent: y
  } = e, E = (M, P, Y, ee = null, H = null, V = null, J = void 0, ue = null, D = !!P.dynamicChildren) => {
    if (M === P)
      return;
    M && !as(M, P) && (ee = He(M), O(M, H, V, !0), M = null), P.patchFlag === -2 && (D = !1, P.dynamicChildren = null), P.dynamicChildren && M && M.dynamicChildren && M.dynamicChildren.hasOnce && (P.dynamicChildren === $r && (P.dynamicChildren = []), P.dynamicChildren.hasOnce = !0);
    const { type: z, ref: Q, shapeFlag: pe } = P;
    switch (z) {
      case Da:
        L(M, P, Y, ee);
        break;
      case ln:
        m(M, P, Y, ee);
        break;
      case ea:
        M == null && b(P, Y, ee, J);
        break;
      case fe:
        G(
          M,
          P,
          Y,
          ee,
          H,
          V,
          J,
          ue,
          D
        );
        break;
      default:
        pe & 1 ? T(
          M,
          P,
          Y,
          ee,
          H,
          V,
          J,
          ue,
          D
        ) : pe & 6 ? $(
          M,
          P,
          Y,
          ee,
          H,
          V,
          J,
          ue,
          D
        ) : (pe & 64 || pe & 128) && z.process(
          M,
          P,
          Y,
          ee,
          H,
          V,
          J,
          ue,
          D,
          Ce
        );
    }
    Q != null && H ? tl(Q, M && M.ref, V, P || M, !P) : Q == null && M && M.ref != null && tl(M.ref, null, V, M, !0);
  }, L = (M, P, Y, ee) => {
    if (M == null)
      r(
        P.el = i(P.children),
        Y,
        ee
      );
    else {
      const H = P.el = M.el;
      P.children !== M.children && u(H, P.children);
    }
  }, m = (M, P, Y, ee) => {
    M == null ? r(
      P.el = o(P.children || ""),
      Y,
      ee
    ) : P.el = M.el;
  }, b = (M, P, Y, ee) => {
    [M.el, M.anchor] = y(
      M.children,
      P,
      Y,
      ee,
      M.el,
      M.anchor
    );
  }, p = ({ el: M, anchor: P }, Y, ee) => {
    let H;
    for (; M && M !== P; )
      H = h(M), r(M, Y, ee), M = H;
    r(P, Y, ee);
  }, _ = ({ el: M, anchor: P }) => {
    let Y;
    for (; M && M !== P; )
      Y = h(M), s(M), M = Y;
    s(P);
  }, T = (M, P, Y, ee, H, V, J, ue, D) => {
    if (P.type === "svg" ? J = "svg" : P.type === "math" && (J = "mathml"), M == null)
      k(
        P,
        Y,
        ee,
        H,
        V,
        J,
        ue,
        D
      );
    else {
      const z = M.el && M.el._isVueCE ? M.el : null;
      try {
        z && z._beginPatch(), I(
          M,
          P,
          H,
          V,
          J,
          ue,
          D
        );
      } finally {
        z && z._endPatch();
      }
    }
  }, k = (M, P, Y, ee, H, V, J, ue) => {
    let D, z;
    const { props: Q, shapeFlag: pe, transition: ve, dirs: Ee } = M;
    if (D = M.el = a(
      M.type,
      V,
      Q && Q.is,
      Q
    ), pe & 8 ? d(D, M.children) : pe & 16 && R(
      M.children,
      D,
      null,
      ee,
      H,
      ii(M, V),
      J,
      ue
    ), Ee && Er(M, null, ee, "created"), A(D, M, M.scopeId, J, ee), Q) {
      for (const Ne in Q)
        Ne !== "value" && !Js(Ne) && l(D, Ne, null, Q[Ne], V, ee);
      "value" in Q && l(D, "value", null, Q.value, V), (z = Q.onVnodeBeforeMount) && un(z, ee, M);
    }
    Ee && Er(M, null, ee, "beforeMount");
    const Pe = qh(H, ve);
    Pe ? ve.beforeEnter(D) : ve && !ve.persisted && (D[Vh] = !0), r(D, P, Y), ((z = Q && Q.onVnodeMounted) || Pe || Ee) && xt(() => {
      try {
        z && un(z, ee, M), Pe && ve.enter(D), Ee && Er(M, null, ee, "mounted");
      } finally {
      }
    }, H);
  }, A = (M, P, Y, ee, H) => {
    if (Y && x(M, Y), ee)
      for (let V = 0; V < ee.length; V++)
        x(M, ee[V]);
    if (H) {
      let V = H.subTree;
      if (P === V || fa(V.type) && (V.ssContent === P || V.ssFallback === P)) {
        const J = H.vnode;
        A(
          M,
          J,
          J.scopeId,
          J.slotScopeIds,
          H.parent
        );
      }
    }
  }, R = (M, P, Y, ee, H, V, J, ue, D = 0) => {
    for (let z = D; z < M.length; z++) {
      const Q = M[z] = ue ? Gn(M[z]) : An(M[z]);
      E(
        null,
        Q,
        P,
        Y,
        ee,
        H,
        V,
        J,
        ue
      );
    }
  }, I = (M, P, Y, ee, H, V, J) => {
    const ue = P.el = M.el;
    let { patchFlag: D, dynamicChildren: z, dirs: Q } = P;
    D |= M.patchFlag & 16;
    const pe = M.props || ot, ve = P.props || ot;
    let Ee;
    if (Y && Rr(Y, !1), (Ee = ve.onVnodeBeforeUpdate) && un(Ee, Y, P, M), Q && Er(P, M, Y, "beforeUpdate"), Y && Rr(Y, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    z && (!M.dynamicChildren || M.dynamicChildren.length !== z.length) && (D = 0, J = !1, z = null), (pe.innerHTML && ve.innerHTML == null || pe.textContent && ve.textContent == null) && d(ue, ""), z ? K(
      M.dynamicChildren,
      z,
      ue,
      Y,
      ee,
      ii(P, H),
      V
    ) : J || re(
      M,
      P,
      ue,
      null,
      Y,
      ee,
      ii(P, H),
      V,
      !1
    ), D > 0) {
      if (D & 16)
        q(ue, pe, ve, Y, H);
      else if (D & 2 && pe.class !== ve.class && l(ue, "class", null, ve.class, H), D & 4 && l(ue, "style", pe.style, ve.style, H), D & 8) {
        const Pe = P.dynamicProps;
        for (let Ne = 0; Ne < Pe.length; Ne++) {
          const qe = Pe[Ne], Ge = pe[qe], Ve = ve[qe];
          (Ve !== Ge || qe === "value") && l(ue, qe, Ge, Ve, H, Y);
        }
      }
      D & 1 && M.children !== P.children && d(ue, P.children);
    } else !J && z == null && q(ue, pe, ve, Y, H);
    ((Ee = ve.onVnodeUpdated) || Q) && xt(() => {
      Ee && un(Ee, Y, P, M), Q && Er(P, M, Y, "updated");
    }, ee);
  }, K = (M, P, Y, ee, H, V, J) => {
    for (let ue = 0; ue < P.length; ue++) {
      const D = M[ue], z = P[ue], Q = D.el || rl(D), pe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        Q && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (D.type === fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !as(D, z) || // - In the case of a component, it could contain anything.
        D.shapeFlag & 198) ? v(Q) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          Y
        )
      );
      E(
        D,
        z,
        pe,
        null,
        ee,
        H,
        V,
        J,
        !0
      );
    }
  }, q = (M, P, Y, ee, H) => {
    if (P !== Y) {
      if (P !== ot)
        for (const V in P)
          !Js(V) && !(V in Y) && l(
            M,
            V,
            P[V],
            null,
            H,
            ee
          );
      for (const V in Y) {
        if (Js(V)) continue;
        const J = Y[V], ue = P[V];
        J !== ue && V !== "value" && l(M, V, ue, J, H, ee);
      }
      "value" in Y && l(M, "value", P.value, Y.value, H);
    }
  }, G = (M, P, Y, ee, H, V, J, ue, D) => {
    const z = P.el = M ? M.el : i(""), Q = P.anchor = M ? M.anchor : i("");
    let { patchFlag: pe, dynamicChildren: ve, slotScopeIds: Ee } = P;
    Ee && (ue = ue ? ue.concat(Ee) : Ee), M == null ? (r(z, Y, ee), r(Q, Y, ee), R(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      P.children || [],
      Y,
      Q,
      H,
      V,
      J,
      ue,
      D
    )) : pe > 0 && pe & 64 && ve && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    M.dynamicChildren && M.dynamicChildren.length === ve.length ? (K(
      M.dynamicChildren,
      ve,
      Y,
      H,
      V,
      J,
      ue
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (P.key != null || H && P === H.subTree) && Xd(
      M,
      P,
      !0
      /* shallow */
    )) : re(
      M,
      P,
      Y,
      Q,
      H,
      V,
      J,
      ue,
      D
    );
  }, $ = (M, P, Y, ee, H, V, J, ue, D) => {
    P.slotScopeIds = ue, M == null ? P.shapeFlag & 512 ? H.ctx.activate(
      P,
      Y,
      ee,
      J,
      D
    ) : U(
      P,
      Y,
      ee,
      H,
      V,
      J,
      D
    ) : Z(M, P, D);
  }, U = (M, P, Y, ee, H, V, J) => {
    const ue = M.component = Zh(
      M,
      ee,
      H
    );
    if (Ud(M) && (ue.ctx.renderer = Ce), em(ue, !1, J), ue.asyncDep) {
      if (H && H.registerDep(
        ue,
        ne,
        J,
        V
      ), !M.el) {
        const D = ue.subTree = de(ln);
        m(null, D, P, Y), M.placeholder = D.el;
      }
    } else
      ne(
        ue,
        M,
        P,
        Y,
        H,
        V,
        J
      );
  }, Z = (M, P, Y) => {
    const ee = P.component = M.component;
    if (Ph(M, P, Y))
      if (ee.asyncDep && !ee.asyncResolved) {
        P.el = M.el, P.placeholder = M.placeholder, ge(ee, P, Y);
        return;
      } else
        ee.next = P, ee.update();
    else
      P.el = M.el, P.placeholder = M.placeholder, ee.vnode = P;
  }, ne = (M, P, Y, ee, H, V, J) => {
    const ue = () => {
      if (M.isMounted) {
        let { next: pe, bu: ve, u: Ee, parent: Pe, vnode: Ne } = M;
        {
          const me = Jd(M);
          if (me) {
            pe && (pe.el = Ne.el, ge(M, pe, J)), me.asyncDep.then(() => {
              const we = () => {
                M.job.flags & 8 || (H && H.pendingBranch ? xt(we, H) : z());
              };
              we.flags = 48, xt(we, H);
            });
            return;
          }
        }
        let qe = pe, Ge;
        Rr(M, !1), pe ? (pe.el = Ne.el, ge(M, pe, J)) : pe = Ne, ve && fs(ve), (Ge = pe.props && pe.props.onVnodeBeforeUpdate) && un(Ge, Pe, pe, Ne), Rr(M, !0);
        const Ve = mc(M), se = M.subTree;
        M.subTree = Ve, E(
          se,
          Ve,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          v(
            se.el || rl(se)
          ),
          // anchor may have changed if it's in a fragment
          He(se),
          M,
          H,
          V
        ), pe.el = Ve.el, qe === null && Oh(M, Ve.el), Ee && xt(Ee, H), (Ge = pe.props && pe.props.onVnodeUpdated) && xt(
          () => un(Ge, Pe, pe, Ne),
          H
        );
      } else {
        let pe;
        const { el: ve, props: Ee } = P, { bm: Pe, m: Ne, parent: qe, root: Ge, type: Ve } = M, se = yr(P);
        Rr(M, !1), Pe && fs(Pe), !se && (pe = Ee && Ee.onVnodeBeforeMount) && un(pe, qe, P), Rr(M, !0);
        {
          Ge.ce && Ge.ce._hasShadowRoot() && Ge.ce._injectChildStyle(
            Ve,
            M.parent ? M.parent.type : void 0
          );
          const me = M.subTree = mc(M);
          E(
            null,
            me,
            Y,
            ee,
            M,
            H,
            V
          ), P.el = me.el;
        }
        if (Ne && xt(Ne, H), !se && (pe = Ee && Ee.onVnodeMounted)) {
          const me = P;
          xt(
            () => un(pe, qe, me),
            H
          );
        }
        (P.shapeFlag & 256 || qe && yr(qe.vnode) && qe.vnode.shapeFlag & 256) && M.a && xt(M.a, H), M.isMounted = !0, P = Y = ee = null;
      }
    };
    M.scope.on();
    const D = M.effect = new hd(ue);
    M.scope.off();
    const z = M.update = D.run.bind(D), Q = M.job = D.runIfDirty.bind(D);
    Q.i = M, Q.id = M.uid, D.scheduler = () => yo(Q), Rr(M, !0), z();
  }, ge = (M, P, Y) => {
    P.component = M;
    const ee = M.vnode.props;
    M.vnode = P, M.next = null, Nh(M, P.props, ee, Y), Hh(M, P.children, Y), rr(), $d(M), sr();
  }, re = (M, P, Y, ee, H, V, J, ue, D = !1) => {
    const z = M && M.children, Q = M ? M.shapeFlag : 0, pe = P.children, { patchFlag: ve, shapeFlag: Ee } = P;
    if (ve > 0) {
      if (ve & 128) {
        he(
          z,
          pe,
          Y,
          ee,
          H,
          V,
          J,
          ue,
          D
        );
        return;
      } else if (ve & 256) {
        ce(
          z,
          pe,
          Y,
          ee,
          H,
          V,
          J,
          ue,
          D
        );
        return;
      }
    }
    Ee & 8 ? (Q & 16 && Ie(z, H, V), pe !== z && d(Y, pe)) : Q & 16 ? Ee & 16 ? he(
      z,
      pe,
      Y,
      ee,
      H,
      V,
      J,
      ue,
      D
    ) : Ie(z, H, V, !0) : (Q & 8 && d(Y, ""), Ee & 16 && R(
      pe,
      Y,
      ee,
      H,
      V,
      J,
      ue,
      D
    ));
  }, ce = (M, P, Y, ee, H, V, J, ue, D) => {
    M = M || $r, P = P || $r;
    const z = M.length, Q = P.length, pe = Math.min(z, Q);
    let ve;
    for (ve = 0; ve < pe; ve++) {
      const Ee = P[ve] = D ? Gn(P[ve]) : An(P[ve]);
      E(
        M[ve],
        Ee,
        Y,
        null,
        H,
        V,
        J,
        ue,
        D
      );
    }
    z > Q ? Ie(
      M,
      H,
      V,
      !0,
      !1,
      pe
    ) : R(
      P,
      Y,
      ee,
      H,
      V,
      J,
      ue,
      D,
      pe
    );
  }, he = (M, P, Y, ee, H, V, J, ue, D) => {
    let z = 0;
    const Q = P.length;
    let pe = M.length - 1, ve = Q - 1;
    for (; z <= pe && z <= ve; ) {
      const Ee = M[z], Pe = P[z] = D ? Gn(P[z]) : An(P[z]);
      if (as(Ee, Pe))
        E(
          Ee,
          Pe,
          Y,
          null,
          H,
          V,
          J,
          ue,
          D
        );
      else
        break;
      z++;
    }
    for (; z <= pe && z <= ve; ) {
      const Ee = M[pe], Pe = P[ve] = D ? Gn(P[ve]) : An(P[ve]);
      if (as(Ee, Pe))
        E(
          Ee,
          Pe,
          Y,
          null,
          H,
          V,
          J,
          ue,
          D
        );
      else
        break;
      pe--, ve--;
    }
    if (z > pe) {
      if (z <= ve) {
        const Ee = ve + 1, Pe = Ee < Q ? P[Ee].el : ee;
        for (; z <= ve; )
          E(
            null,
            P[z] = D ? Gn(P[z]) : An(P[z]),
            Y,
            Pe,
            H,
            V,
            J,
            ue,
            D
          ), z++;
      }
    } else if (z > ve)
      for (; z <= pe; )
        O(M[z], H, V, !0), z++;
    else {
      const Ee = z, Pe = z, Ne = /* @__PURE__ */ new Map();
      for (z = Pe; z <= ve; z++) {
        const Fe = P[z] = D ? Gn(P[z]) : An(P[z]);
        Fe.key != null && Ne.set(Fe.key, z);
      }
      let qe, Ge = 0;
      const Ve = ve - Pe + 1;
      let se = !1, me = 0;
      const we = new Array(Ve);
      for (z = 0; z < Ve; z++) we[z] = 0;
      for (z = Ee; z <= pe; z++) {
        const Fe = M[z];
        if (Ge >= Ve) {
          O(Fe, H, V, !0);
          continue;
        }
        let Be;
        if (Fe.key != null)
          Be = Ne.get(Fe.key);
        else
          for (qe = Pe; qe <= ve; qe++)
            if (we[qe - Pe] === 0 && as(Fe, P[qe])) {
              Be = qe;
              break;
            }
        Be === void 0 ? O(Fe, H, V, !0) : (we[Be - Pe] = z + 1, Be >= me ? me = Be : se = !0, E(
          Fe,
          P[Be],
          Y,
          null,
          H,
          V,
          J,
          ue,
          D
        ), Ge++);
      }
      const Ae = se ? Wh(we) : $r;
      for (qe = Ae.length - 1, z = Ve - 1; z >= 0; z--) {
        const Fe = Pe + z, Be = P[Fe], pt = P[Fe + 1], kt = Fe + 1 < Q ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          pt.el || rl(pt)
        ) : ee;
        we[z] === 0 ? E(
          null,
          Be,
          Y,
          kt,
          H,
          V,
          J,
          ue,
          D
        ) : se && (qe < 0 || z !== Ae[qe] ? B(Be, Y, kt, 2) : qe--);
      }
    }
  }, B = (M, P, Y, ee, H = null) => {
    const { el: V, type: J, transition: ue, children: D, shapeFlag: z } = M;
    if (z & 6) {
      B(M.component.subTree, P, Y, ee);
      return;
    }
    if (z & 128) {
      M.suspense.move(P, Y, ee);
      return;
    }
    if (z & 64) {
      J.move(M, P, Y, Ce);
      return;
    }
    if (J === fe) {
      r(V, P, Y);
      for (let pe = 0; pe < D.length; pe++)
        B(D[pe], P, Y, ee);
      r(M.anchor, P, Y);
      return;
    }
    if (J === ea) {
      p(M, P, Y);
      return;
    }
    if (ee !== 2 && z & 1 && ue)
      if (ee === 0)
        ue.persisted && !V[li] ? r(V, P, Y) : (ue.beforeEnter(V), r(V, P, Y), xt(() => ue.enter(V), H));
      else {
        const { leave: pe, delayLeave: ve, afterLeave: Ee } = ue, Pe = () => {
          M.ctx.isUnmounted ? s(V) : r(V, P, Y);
        }, Ne = () => {
          const qe = V._isLeaving || !!V[li];
          V._isLeaving && V[li](
            !0
            /* cancelled */
          ), ue.persisted && !qe ? Pe() : pe(V, () => {
            Pe(), Ee && Ee();
          });
        };
        ve ? ve(V, Pe, Ne) : Ne();
      }
    else
      r(V, P, Y);
  }, O = (M, P, Y, ee = !1, H = !1) => {
    const {
      type: V,
      props: J,
      ref: ue,
      children: D,
      dynamicChildren: z,
      shapeFlag: Q,
      patchFlag: pe,
      dirs: ve,
      cacheIndex: Ee,
      memo: Pe
    } = M;
    if ((pe === -2 || z && z.hasOnce) && (H = !1), ue != null && (rr(), tl(ue, null, Y, M, !0), sr()), Ee != null && (!M.ctx || M.ctx === P) && (P.renderCache[Ee] = void 0), Q & 256 && P.ctx.deactivate(M))
      return;
    const Ne = Q & 1 && ve, qe = !yr(M);
    let Ge;
    if (qe && (Ge = J && J.onVnodeBeforeUnmount) && un(Ge, P, M), Q & 6)
      $e(M.component, Y, ee);
    else {
      if (Q & 128) {
        M.suspense.unmount(Y, ee);
        return;
      }
      Ne && Er(M, null, P, "beforeUnmount"), Q & 64 ? M.type.remove(
        M,
        P,
        Y,
        Ce,
        ee
      ) : z && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !z.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (V !== fe || pe > 0 && pe & 64) ? Ie(
        z,
        P,
        Y,
        !1,
        !0
      ) : (V === fe && pe & 384 || !H && Q & 16) && Ie(D, P, Y), ee && W(M);
    }
    const Ve = Pe != null && Ee == null;
    (qe && (Ge = J && J.onVnodeUnmounted) || Ne || Ve) && xt(() => {
      Ge && un(Ge, P, M), Ne && Er(M, null, P, "unmounted"), Ve && (M.el = null);
    }, Y);
  }, W = (M) => {
    const { type: P, el: Y, anchor: ee, transition: H } = M, V = P === fe;
    if (V && !H) {
      Te(Y, ee);
      return;
    }
    if (P === ea) {
      _(M), H && !H.persisted && H.afterLeave && H.afterLeave();
      return;
    }
    const J = V ? qi(M) : M, ue = () => {
      V ? v(Y) && Te(Y, ee) : s(Y), H && !H.persisted && H.afterLeave && H.afterLeave();
    };
    if (J && J.shapeFlag & 1 && H && !H.persisted) {
      const { leave: D, delayLeave: z } = H, Q = J.el, pe = () => D(Q, ue);
      z ? z(Q, ue, pe) : pe();
    } else
      ue();
  }, Te = (M, P) => {
    let Y;
    for (; M !== P; )
      Y = h(M), s(M), M = Y;
    s(P);
  }, $e = (M, P, Y) => {
    const { bum: ee, scope: H, job: V, subTree: J, um: ue, m: D, a: z } = M;
    da(D), da(z), ee && fs(ee), H.stop(), V ? (V.flags |= 8, O(J, M, P, Y)) : J && (J.transition = M.vnode.transition, O(J, M, P, Y)), ue && xt(ue, P);
    const Q = () => {
      M.isUnmounted = !0;
    };
    Q.flags = 16, xt(Q, P);
  }, Ie = (M, P, Y, ee = !1, H = !1, V = 0) => {
    for (let J = V; J < M.length; J++)
      O(M[J], P, Y, ee, H);
  }, He = (M) => {
    if (M.shapeFlag & 6)
      return He(M.component.subTree);
    if (M.shapeFlag & 128)
      return M.suspense.next();
    const P = h(M.anchor || M.el), Y = P && P[hh];
    return Y ? h(Y) : P;
  }, Ke = (M, P, Y) => {
    const ee = M && P._vnode ? void 0 : M && M.component ? M.component.uid : Jh();
    ch(() => {
      M == null ? P._vnode && O(P._vnode, null, null, !0) : E(
        P._vnode || null,
        M,
        P,
        null,
        null,
        null,
        Y
      ), P._vnode = M;
    }, ee);
  }, Ce = {
    p: E,
    um: O,
    m: B,
    r: W,
    mt: U,
    mc: R,
    pc: re,
    pbc: K,
    n: He,
    o: e
  };
  return {
    render: Ke,
    hydrate: void 0,
    createApp: Rh(Ke)
  };
}
function ii({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Rr({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function qh(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Xd(e, t, n = !1) {
  const r = e.children, s = t.children;
  if (We(r) && We(s))
    for (let l = 0; l < r.length; l++) {
      const a = r[l];
      let i = s[l];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = s[l] = Gn(s[l]), i.el = a.el), !n && i.patchFlag !== -2 && Xd(a, i)), i.type === Da && (i.patchFlag === -1 && (i = s[l] = Gn(i)), i.el = a.el), i.type === ln && !i.el && (i.el = a.el);
    }
}
function Wh(e) {
  const t = e.slice(), n = [0];
  let r, s, l, a, i;
  const o = e.length;
  for (r = 0; r < o; r++) {
    const u = e[r];
    if (u !== 0) {
      if (s = n[n.length - 1], e[s] < u) {
        t[r] = s, n.push(r);
        continue;
      }
      for (l = 0, a = n.length - 1; l < a; )
        i = l + a >> 1, e[n[i]] < u ? l = i + 1 : a = i;
      u < e[n[l]] && (l > 0 && (t[r] = n[l - 1]), n[l] = r);
    }
  }
  for (l = n.length, a = n[l - 1]; l-- > 0; )
    n[l] = a, a = t[a];
  return n;
}
function Jd(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Jd(t);
}
function da(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function rl(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return rl(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? rl(n.activeBranch) : null;
}
const fa = (e) => e.__isSuspense, Vh = /* @__PURE__ */ Symbol("_deferredEnter");
function jh(e, t) {
  t && t.pendingBranch ? We(e) ? t.effects.push(...e) : t.effects.push(e) : oh(e);
}
const fe = /* @__PURE__ */ Symbol.for("v-fgt"), Da = /* @__PURE__ */ Symbol.for("v-txt"), ln = /* @__PURE__ */ Symbol.for("v-cmt"), ea = /* @__PURE__ */ Symbol.for("v-stc"), nr = [];
let tn = null;
function S(e = !1) {
  nr.push(tn = e ? null : []);
}
function ko() {
  nr.pop(), tn = nr[nr.length - 1] || null;
}
let gl = 1;
function bc(e, t = !1) {
  gl += e, e < 0 && tn && t && (tn.hasOnce = !0);
}
function Zd(e) {
  return e.dynamicChildren = gl > 0 ? tn || $r : null, ko(), gl > 0 && tn && tn.push(e), e;
}
function C(e, t, n, r, s, l) {
  return Zd(
    c(
      e,
      t,
      n,
      r,
      s,
      l,
      !0
    )
  );
}
function Et(e, t, n, r, s) {
  return Zd(
    de(
      e,
      t,
      n,
      r,
      s,
      !0
    )
  );
}
function _l(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function as(e, t) {
  return e.type === t.type && e.key === t.key;
}
const ef = ({ key: e }) => e ?? null, ta = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? mt(e) || /* @__PURE__ */ Ot(e) || et(e) ? { i: Ct, r: e, k: t, f: !!n } : e : null);
function c(e, t = null, n = null, r = 0, s = null, l = e === fe ? 0 : 1, a = !1, i = !1) {
  const o = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && ef(t),
    ref: t && ta(t),
    scopeId: Dd,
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
    patchFlag: r,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: Ct
  };
  return i ? (pa(o, n), l & 128 && e.normalize(o)) : n && (o.shapeFlag |= mt(n) ? 8 : 16), gl > 0 && // avoid a block node from tracking itself
  !a && // has current parent block
  tn && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (o.patchFlag > 0 || l & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  o.patchFlag !== 32 && tn.push(o), o;
}
const de = Gh;
function Gh(e, t = null, n = null, r = 0, s = null, l = !1) {
  if ((!e || e === Sh) && (e = ln), _l(e)) {
    const i = Br(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && pa(i, n), gl > 0 && !l && tn && (i.shapeFlag & 6 ? tn[tn.indexOf(e)] = i : tn.push(i)), i.patchFlag = -2, i;
  }
  if (sm(e) && (e = e.__vccOpts), t) {
    t = Yh(t);
    let { class: i, style: o } = t;
    i && !mt(i) && (t.class = xe(i)), ct(o) && (/* @__PURE__ */ bo(o) && !We(o) && (o = rn({}, o)), t.style = Pt(o));
  }
  const a = mt(e) ? 1 : fa(e) ? 128 : $a(e) ? 64 : ct(e) ? 4 : et(e) ? 2 : 0;
  return c(
    e,
    t,
    n,
    r,
    s,
    a,
    l,
    !0
  );
}
function Yh(e) {
  return e ? /* @__PURE__ */ bo(e) ? rn({}, e) : Vd(e) ? rn({}, e[lf] || e) : e : null;
}
function Br(e, t, n = !1, r = !1) {
  const { props: s, ref: l, patchFlag: a, children: i, transition: o } = e, u = t ? Qh(s || {}, t) : s, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && ef(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && l ? We(l) ? l.concat(ta(t)) : [l, ta(t)] : ta(t)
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
    patchFlag: t && e.type !== fe ? a === -1 ? 16 : a | 16 : a,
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
    ssContent: e.ssContent && Br(e.ssContent),
    ssFallback: e.ssFallback && Br(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return o && r && ps(
    d,
    o.clone(d)
  ), d;
}
function Dn(e = " ", t = 0) {
  return de(Da, null, e, t);
}
function Gs(e, t) {
  const n = de(ea, null, e);
  return n.staticCount = t, n;
}
function te(e = "", t = !1) {
  return t ? (S(), Et(ln, null, e)) : de(ln, null, e);
}
function An(e) {
  return e == null || typeof e == "boolean" ? de(ln) : We(e) ? de(
    fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : _l(e) ? Gn(e) : de(Da, null, String(e));
}
function Gn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Br(e);
}
function pa(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (We(t))
    n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), pa(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = t._;
      !s && !Vd(t) ? t._ctx = Ct : s === 3 && Ct && (Ct.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (et(t)) {
    if (r & 65) {
      pa(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ct }, n = 32;
  } else
    t = String(t), r & 64 ? (n = 16, t = [Dn(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Qh(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const s in r)
      if (s === "class")
        t.class !== r.class && (t.class = xe([t.class, r.class]));
      else if (s === "style")
        t.style = Pt([t.style, r.style]);
      else if (Ta(s)) {
        const l = t[s], a = r[s];
        a && l !== a && !(We(l) && l.includes(a)) ? t[s] = l ? [].concat(l, a) : a : a == null && l == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Ca(s) && (t[s] = a);
      } else s !== "" && (t[s] = r[s]);
  }
  return t;
}
function un(e, t, n, r = null) {
  Fn(e, t, 7, [
    n,
    r
  ]);
}
const Xh = /* @__PURE__ */ Hd();
let tf = 0;
function Jh() {
  return tf;
}
function Zh(e, t, n) {
  const r = e.type, s = (t ? t.appContext : e.appContext) || Xh, l = {
    uid: tf++,
    vnode: e,
    type: r,
    parent: t,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new fd(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(s.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Fh(r, s),
    emitsOptions: Ah(r, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ot,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: ot,
    data: ot,
    props: ot,
    attrs: ot,
    slots: ot,
    refs: ot,
    setupState: ot,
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
  return l.ctx = { _: l }, l.root = t ? t.root : l, l.emit = Mh.bind(null, l), e.ce && e.ce(l), l;
}
let Yt = null;
const nf = () => Yt || Ct;
let ha, vl;
{
  const e = Ia(), t = (n, r) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(r), (l) => {
      s.length > 1 ? s.forEach((a) => a(l)) : s[0](l);
    };
  };
  ha = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Yt = n
  ), vl = t(
    "__VUE_SSR_SETTERS__",
    (n) => bl = n
  );
}
const _o = (e) => {
  const t = Yt;
  return ha(e), e.scope.on(), () => {
    e.scope.off(), ha(t);
  };
}, yc = () => {
  Yt && Yt.scope.off(), ha(null);
};
function rf(e) {
  return e.vnode.shapeFlag & 4;
}
let bl = !1;
function em(e, t = !1, n = !1) {
  t && vl(t);
  const { props: r, children: s } = e.vnode, l = rf(e);
  Dh(e, r, l, t), Bh(e, s, n || t);
  const a = l ? tm(e, t) : void 0;
  return t && vl(!1), a;
}
function tm(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ch);
  const { setup: r } = n;
  if (r) {
    rr();
    const s = e.setupContext = r.length > 1 ? rm(e) : null, l = _o(e), a = kl(
      r,
      e,
      0,
      [
        e.props,
        s
      ]
    ), i = ld(a);
    if (sr(), l(), (i || e.sp) && !yr(e) && gh(e), i) {
      if (a.then(yc, yc), t)
        return a.then((o) => {
          vl(!0);
          try {
            wc(e, o, t);
          } finally {
            vl(!1);
          }
        }).catch((o) => {
          La(o, e, 0, void 0, !0), e.ssrRender = (u, d) => d("<!---->");
        });
      e.asyncDep = a;
    } else
      wc(e, a);
  } else
    sf(e);
}
function wc(e, t, n) {
  et(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ct(t) && (e.setupState = Md(t)), sf(e);
}
function sf(e, t, n) {
  const r = e.type;
  e.render || (e.render = r.render || Dr);
}
const lf = /* @__PURE__ */ Symbol(), nm = {
  get(e, t) {
    return Tt(e, "get", ""), t === lf ? e : e[t];
  }
};
function rm(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, nm),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Na(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Md(Vs(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in nl)
        return nl[n](e);
    },
    has(t, n) {
      return n in t || n in nl;
    }
  })) : e.proxy;
}
function ji(e, t = !0) {
  return et(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function sm(e) {
  return et(e) && "__vccOpts" in e;
}
const ye = (e, t) => /* @__PURE__ */ rh(e, t, bl), lm = "3.5.47";
/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Gi;
const xc = typeof window < "u" && window.trustedTypes;
if (xc)
  try {
    Gi = /* @__PURE__ */ xc.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const af = Gi ? (e) => Gi.createHTML(e) : (e) => e, am = "http://www.w3.org/2000/svg", im = "http://www.w3.org/1998/Math/MathML", Vn = typeof document < "u" ? document : null, kc = Vn && /* @__PURE__ */ Vn.createElement("template"), om = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, r) => {
    const s = t === "svg" ? Vn.createElementNS(am, e) : t === "mathml" ? Vn.createElementNS(im, e) : n ? Vn.createElement(e, { is: n }) : Vn.createElement(e);
    return e === "select" && r && r.multiple != null && s.setAttribute("multiple", r.multiple), s;
  },
  createText: (e) => Vn.createTextNode(e),
  createComment: (e) => Vn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Vn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, r, s, l) {
    const a = n ? n.previousSibling : t.lastChild;
    if (s && (s === l || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), n), !(s === l || !(s = s.nextSibling)); )
        ;
    else {
      kc.innerHTML = af(
        r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e
      );
      const i = kc.content;
      if (r === "svg" || r === "mathml") {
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
}, cm = /* @__PURE__ */ Symbol("_vtc");
function um(e, t, n) {
  const r = e[cm];
  r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ma = /* @__PURE__ */ Symbol("_vod"), of = /* @__PURE__ */ Symbol("_vsh"), dm = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[ma] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ds(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: r }) {
    !t != !n && (r ? t ? (r.beforeEnter(e), Ds(e, !0), r.enter(e)) : r.leave(e, () => {
      Ds(e, !1);
    }) : Ds(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Ds(e, t);
  }
};
function Ds(e, t) {
  e.style.display = t ? e[ma] : "none", e[of] = !t;
}
const fm = /* @__PURE__ */ Symbol(""), pm = /(?:^|;)\s*display\s*:/;
function hm(e, t, n) {
  const r = e.style, s = mt(n);
  let l = !1;
  if (n && !s) {
    if (t)
      if (mt(t))
        for (const a of t.split(";")) {
          const i = a.slice(0, a.indexOf(":")).trim();
          n[i] == null && Ys(r, i, "");
        }
      else
        for (const a in t)
          n[a] == null && Ys(r, a, "");
    for (const a in n) {
      a === "display" && (l = !0);
      const i = n[a];
      i != null ? gm(
        e,
        a,
        !mt(t) && t ? t[a] : void 0,
        i
      ) || Ys(r, a, i) : Ys(r, a, "");
    }
  } else if (s) {
    if (t !== n) {
      const a = r[fm];
      a && (n += ";" + a), r.cssText = n, l = pm.test(n);
    }
  } else t && e.removeAttribute("style");
  ma in e && ((!s || t !== n) && (e[ma] = l ? r.display : ""), e[of] && (r.display = "none"));
}
const Kl = /\s*!important$/;
function Ys(e, t, n) {
  if (We(n))
    n.forEach((r) => Ys(e, t, r));
  else if (n == null && (n = ""), t.startsWith("--"))
    Kl.test(n) ? e.setProperty(t, n.replace(Kl, ""), "important") : e.setProperty(t, n);
  else {
    const r = mm(e, t);
    Kl.test(n) ? e.setProperty(
      xr(r),
      n.replace(Kl, ""),
      "important"
    ) : e[r] = n;
  }
}
const _c = ["Webkit", "Moz", "ms"], oi = {};
function mm(e, t) {
  const n = oi[t];
  if (n)
    return n;
  let r = jt(t);
  if (r !== "filter" && r in e)
    return oi[t] = r;
  r = Ra(r);
  for (let s = 0; s < _c.length; s++) {
    const l = _c[s] + r;
    if (l in e)
      return oi[t] = l;
  }
  return t;
}
function gm(e, t, n, r) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && mt(r) && n === r;
}
const Sc = "http://www.w3.org/1999/xlink";
function Tc(e, t, n, r, s, l = Lp(t)) {
  r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Sc, t.slice(6, t.length)) : e.setAttributeNS(Sc, t, n) : n == null || l && !cd(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    l ? "" : yn(n) ? String(n) : n
  );
}
function Cc(e, t, n, r, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? af(n) : n);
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
    i === "boolean" ? n = cd(n) : n == null && i === "string" ? (n = "", a = !0) : i === "number" && (n = 0, a = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  a && e.removeAttribute(s || t);
}
function is(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function vm(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
const Ec = /* @__PURE__ */ Symbol("_vei");
function bm(e, t, n, r, s = null) {
  const l = e[Ec] || (e[Ec] = {}), a = l[t];
  if (r && a)
    a.value = r;
  else {
    const [i, o] = xm(t);
    if (r) {
      const u = l[t] = Sm(
        r,
        s
      );
      is(e, i, u, o);
    } else a && (vm(e, i, a, o), l[t] = void 0);
  }
}
const ym = /(Once|Passive|Capture)$/, wm = /^on:?(?:Once|Passive|Capture)$/;
function xm(e) {
  let t, n;
  for (; (n = e.match(ym)) && !wm.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : xr(e.slice(2)), t];
}
let ci = 0;
const km = /* @__PURE__ */ Promise.resolve(), _m = () => ci || (km.then(() => ci = 0), ci = Date.now());
function Sm(e, t) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    const s = n.value;
    if (We(s)) {
      const l = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        l.call(r), r._stopped = !0;
      };
      const a = s.slice(), i = [r];
      for (let o = 0; o < a.length && !r._stopped; o++) {
        const u = a[o];
        u && Fn(
          u,
          t,
          5,
          i
        );
      }
    } else
      Fn(
        s,
        t,
        5,
        [r]
      );
  };
  return n.value = e, n.attached = _m(), n;
}
const Rc = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Tm = (e, t, n, r, s, l) => {
  const a = s === "svg";
  t === "class" ? um(e, r, a) : t === "style" ? hm(e, n, r) : Ta(t) ? Ca(t) || bm(e, t, n, r, l) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Cm(e, t, r, a)) ? (Cc(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Tc(e, t, r, a, l, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Em(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !mt(r))) ? Cc(e, jt(t), r, l, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Tc(e, t, r, a));
};
function Cm(e, t, n, r) {
  if (r)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Rc(t) && et(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return Rc(t) && mt(n) ? !1 : t in e;
}
function Em(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const r = jt(t);
  return Array.isArray(n) ? n.some((s) => jt(s) === r) : Object.keys(n).some((s) => jt(s) === r);
}
const Ic = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return We(t) ? (n) => fs(t, n) : t;
};
function Rm(e) {
  e.target.composing = !0;
}
function Mc(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ql = /* @__PURE__ */ Symbol("_assign"), Wl = /* @__PURE__ */ Symbol("_initialValue");
function ui(e, t, n) {
  return t && (e = e.trim()), n && (e = uo(e)), e;
}
const Gt = {
  created(e, { modifiers: { lazy: t, trim: n, number: r } }, s) {
    e.parentNode && (e.type === "text" ? e[Wl] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Wl] = e.defaultValue.replace(/\r\n?/g, `
`))), e[ql] = Ic(s);
    const l = r || s.props && s.props.type === "number";
    is(e, t ? "change" : "input", (a) => {
      a.target.composing || e[ql](ui(e.value, n, l));
    }), (n || l) && is(e, "change", () => {
      e.value = ui(e.value, n, l);
    }), t || (is(e, "compositionstart", Rm), is(e, "compositionend", Mc), is(e, "change", Mc));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
    const s = t ?? "", l = e[Wl];
    delete e[Wl], l !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== l ? e[ql](ui(e.value, n, r)) : e.value = s;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: s, number: l } }, a) {
    if (e[ql] = Ic(a), e.composing) return;
    const i = (l || e.type === "number") && !/^0\d/.test(e.value) ? uo(e.value) : e.value, o = t ?? "";
    if (i === o)
      return;
    const u = e.getRootNode();
    (u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (r && t === n || s && e.value.trim() === o) || (e.value = o);
  }
}, Im = ["ctrl", "shift", "alt", "meta"], Mm = {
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
  exact: (e, t) => Im.some((n) => e[`${n}Key`] && !t.includes(n))
}, en = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), r = t.join(".");
  return n[r] || (n[r] = ((s, ...l) => {
    for (let a = 0; a < t.length; a++) {
      const i = Mm[t[a]];
      if (i && i(s, t)) return;
    }
    return e(s, ...l);
  }));
}, Am = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Yn = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), r = t.join("."), s = n[r];
  if (s) return s;
  const l = t.some((a) => a === "left" || a === "right");
  return n[r] = ((a) => {
    if (!("key" in a))
      return l ? e(a) : void 0;
    const i = xr(a.key);
    if (t.some(
      (o) => o === i || Am[o] === i
    ))
      return e(a);
  });
}, Lm = /* @__PURE__ */ rn({ patchProp: Tm }, om);
let Ac;
function $m() {
  return Ac || (Ac = zh(Lm));
}
const cf = ((...e) => {
  const t = $m().createApp(...e), { mount: n } = t;
  return t.mount = (r) => {
    const s = Om(r);
    if (!s) return;
    const l = t._component;
    !et(l) && !l.render && !l.template && (l.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const a = n(s, !1, Pm(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), a;
  }, t;
});
function Pm(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Om(e) {
  return mt(e) ? document.querySelector(e) : e;
}
const uf = {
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
  "recall.subtitle": "Configure semantic vector indexing, reranking pipelines, and narrative recall macros.",
  "recall.tabSettings": "Models & Index",
  "recall.tabTraces": "Recall Traces",
  "recall.tabSandbox": "Search Sandbox",
  "recall.openConsole": "Open Memory Recall Console",
  "recall.panelTitle": "Memory Recall",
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
  "recall.settingsSaveError": "Failed to save settings: {message}",
  "recall.settingsRetrySave": "Retry Save",
  "recall.settingsRetryingSave": "Retrying…",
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
  "recall.credBusyHint": "Updating or migrating credential storage, please wait…",
  "recall.credErrorBanner": "Credential storage error: {message}",
  "recall.windowSection": "Sliding Window Macro",
  "recall.windowEnable": "Enable window macro expansion",
  "recall.windowDesc": "Slices a reverse-indexed range of logical lines from summaries.md (supports {{persist_summaries::from::to}} overrides).",
  "recall.windowFrom": "From (tail offset)",
  "recall.windowTo": "To (tail offset)",
  "recall.pushSection": "Passive Push Recall",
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
  "recall.pullSection": "On-Demand Agent Tool",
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
  "recall.rerankEnableShort": "Enable",
  "recall.rerankHelperCallout": "Cross-encoder reranking scores candidate summaries against the active query; falls back to vector + BM25 RRF fusion when off.",
  "recall.endpointLabel": "Endpoint URL",
  "recall.endpointHint": "Enter a base URL (e.g. .../v1) or full endpoint path; normalized automatically.",
  "recall.modelLabel": "Model ID",
  "recall.dimensionsLabel": "Dimensions (optional)",
  "recall.dimensionsPlaceholder": "Leave blank for default",
  "recall.dimensionsHint": "Leave blank to use the model’s native dimension automatically; only set for dynamic-dimension (MRL) models like qwen3.7-text-embedding-flash (256/512/768/1024).",
  "recall.dimensionsGuardrailWarn": "Warning: {model} supports dimensions {allowed}; {current} may be rejected by the provider.",
  "recall.queryInstructionLabel": "Query Instruction (optional)",
  "recall.queryInstructionPresetBtn": "Use novel recall preset",
  "recall.queryInstructionPlaceholder": "Leave blank to send raw queries; recommended for instruction-aware models like Qwen3 / BGE",
  "recall.queryInstructionHint": "Applied only to search queries as Instruct: ...\\nQuery: ...; document vectors are untouched, so editing this never requires rebuilding existing vectors.",
  "recall.queryInstructionCount": "{count} / {max} chars",
  "recall.queryInstructionOverLimit": "Exceeds {max} character limit; will be truncated by Unicode code points on save.",
  "recall.batchSizeLabel": "Batch size",
  "recall.batchSizeGuardrailWarn": "Warning: {model} max batch size is {max} (currently {current}); runtime will safely cap batches.",
  "recall.thresholdLabel": "Score threshold (optional)",
  "recall.thresholdPlaceholder": "Leave blank for none, e.g. 0.35",
  "recall.concurrencyLabel": "Concurrency",
  "recall.useProxy": "Route via TauriTavern /proxy/ (avoids browser CORS)",
  "recall.apiKeyLabel": "API Key",
  "recall.apiKeyConfigured": "Configured ({preview})",
  "recall.apiKeyConfiguredNoPreview": "Configured",
  "recall.apiKeyUnconfigured": "Not configured",
  "recall.apiKeyStatusError": "Credential error",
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
  "recall.testWithInstruction": "Tested with instruction",
  "recall.testErrorCode": "Code: {code}",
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
  "recall.indexForceRebuild": "Force Full Rebuild",
  "recall.indexForceRebuildHint": 'Incremental rebuild only embeds uncached entries; "Force Full Rebuild" discards and re-indexes the current model bucket (e.g. after auto-dimension changes).',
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
  "recall.tracesClearCurrentChat": "Clear Current Chat",
  "recall.tracesClearAll": "Clear All Traces",
  "recall.traceScopeCurrentChat": "Current Chat",
  "recall.traceScopeAllChats": "All Chats",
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
  "recall.traceWindowLinesCount": "{n} lines",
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
  "recall.reason.http-401": "Authentication failed (HTTP 401) — check your API key",
  "recall.reason.http-404": "Endpoint or model not found (HTTP 404) — verify URL and model ID",
  "recall.reason.http-429": "Rate limited or quota exceeded (HTTP 429) — retry later",
  "recall.reason.network-error": "Network error — verify endpoint, connectivity, or /proxy/ setting",
  "recall.reason.index-incomplete": "Vector index is incomplete; unindexed entries fell back to BM25",
  "recall.reason.events-truncated": "Running event stream was truncated; recall results may be partial",
  "recall.reason.late-prewarm": "Ran late prewarm fallback using refreshed latest user message",
  "recall.reason.dimension-mismatch-rebuild": "Vector dimension mismatch detected — run Force Full Rebuild to refresh bucket",
  "recall.reason.no-document": "No readable summary document found for the current chat",
  "recall.reason.timeout": "Recall timed out; returned partial results or skipped",
  "recall.reason.cancelled": "Recall cancelled",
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
  "recall.sandboxQueryLimitWarn": "Entered {total} non-empty queries, exceeding the maximum of {max}; the extra {dropped} will be ignored.",
  "recall.sandboxTopK": "Top K",
  "recall.sandboxExcludeRecent": "Exclude recent",
  "recall.sandboxContextLines": "Context lines",
  "recall.sandboxFilePath": "File path override (optional)",
  "recall.sandboxFilePathPlaceholder": "Leave empty for auto/default",
  "recall.sandboxRerankToggle": "Enable Rerank for this run (override)",
  "recall.sandboxRerankThreshold": "Temp rerank threshold",
  "recall.sandboxMaxTotalHitsHint": "Active effective max total hits: {maxHits} (higher of Pull cap {pullMaxHits} and topK, up to {limitMax}).",
  "recall.sandboxAppliedTitle": "Executed Parameters Snapshot",
  "recall.sandboxAppliedTopK": "topK {n}",
  "recall.sandboxAppliedExclude": "Exclude {n}",
  "recall.sandboxAppliedContext": "Context ±{n}",
  "recall.sandboxAppliedMaxHits": "Max hits {n}",
  "recall.sandboxAppliedRerankOn": "Rerank: On",
  "recall.sandboxAppliedRerankOnThreshold": "Rerank: On (threshold {threshold})",
  "recall.sandboxAppliedRerankOff": "Rerank: Off",
  "recall.sandboxAppliedFilePath": "Path: {path}",
  "recall.sandboxRun": "Run Search",
  "recall.sandboxRunning": "Searching…",
  "recall.sandboxCancel": "Cancel",
  "recall.sandboxEmptyQuery": "Enter at least one non-empty query.",
  "recall.sandboxNoHits": "No matching summary entries found.",
  "recall.sandboxRenderedTitle": "Timeline Output Sent to Model (renderedText)",
  "recall.sandboxRenderedHint": "This chronological renderedText is the sole summary text sent to the model (no duplicate hit-text JSON is injected).",
  "recall.sandboxCopyOutput": "Copy Output"
}, Dm = {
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
  "recall.subtitle": "配置语义向量索引、重排管线与叙事召回宏",
  "recall.tabSettings": "模型与索引",
  "recall.tabTraces": "召回日志",
  "recall.tabSandbox": "在线试搜",
  "recall.openConsole": "打开记忆召回与调试台",
  "recall.panelTitle": "记忆召回",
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
  "recall.settingsSaveError": "设置保存失败：{message}",
  "recall.settingsRetrySave": "重试保存",
  "recall.settingsRetryingSave": "正在重试…",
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
  "recall.credBusyHint": "正在更新或迁移密钥存储，请稍候…",
  "recall.credErrorBanner": "密钥存储错误：{message}",
  "recall.windowSection": "滑窗宏",
  "recall.windowEnable": "启用滑窗宏展开",
  "recall.windowDesc": "从 summaries.md 末尾倒数截取指定范围的逻辑行注入提示词（支持 {{persist_summaries::from::to}} 参数覆盖）。",
  "recall.windowFrom": "起始倒数行 (from)",
  "recall.windowTo": "结束倒数行 (to)",
  "recall.pushSection": "既视感推送",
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
  "recall.pullSection": "按需检索工具",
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
  "recall.rerankEnableShort": "启用精排",
  "recall.rerankHelperCallout": "启用后将对候选摘要执行交叉编码精排，关闭时自动使用向量 + BM25 的 RRF 融合排序。",
  "recall.endpointLabel": "接口地址 (Endpoint URL)",
  "recall.endpointHint": "支持填写基础路径（如 .../v1）或完整接口路径，请求时将自动规范化。",
  "recall.modelLabel": "模型 ID",
  "recall.dimensionsLabel": "向量维度（可选）",
  "recall.dimensionsPlaceholder": "留空使用模型默认",
  "recall.dimensionsHint": "留空将自动使用模型原生维度；仅支持动态维度（MRL）的模型（如 qwen3.7-text-embedding-flash 的 256/512/768/1024）需手动指定。",
  "recall.dimensionsGuardrailWarn": "提示：{model} 常见支持维度为 {allowed}，当前值 {current} 可能被接口拒绝。",
  "recall.queryInstructionLabel": "查询任务指令（可选）",
  "recall.queryInstructionPresetBtn": "填入小说摘要推荐指令",
  "recall.queryInstructionPlaceholder": "留空直接发送原查询；适配 Qwen3 / BGE 等指令型 Embedding 模型",
  "recall.queryInstructionHint": "仅在检索查询时自动拼装为 Instruct: ...\\nQuery: ...，不影响已存文档向量，随时修改均无需重建向量索引。",
  "recall.queryInstructionCount": "{count} / {max} 字符",
  "recall.queryInstructionOverLimit": "超出 {max} 字符上限，保存时将按 Unicode 码点自动截断。",
  "recall.batchSizeLabel": "批处理大小 (batchSize)",
  "recall.batchSizeGuardrailWarn": "提示：{model} 单批上限为 {max}（当前 {current}）；运行时会自动按上限安全分批。",
  "recall.thresholdLabel": "重排阈值（可选）",
  "recall.thresholdPlaceholder": "留空不过滤，如 0.35",
  "recall.concurrencyLabel": "并发请求数",
  "recall.useProxy": "通过 TauriTavern /proxy/ 转发（避免浏览器跨域 CORS）",
  "recall.apiKeyLabel": "API Key",
  "recall.apiKeyConfigured": "已配置 ({preview})",
  "recall.apiKeyConfiguredNoPreview": "已配置",
  "recall.apiKeyUnconfigured": "未配置",
  "recall.apiKeyStatusError": "读取/存储异常",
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
  "recall.testWithInstruction": "已验证查询指令",
  "recall.testErrorCode": "错误码：{code}",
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
  "recall.indexForceRebuild": "强制全量重建",
  "recall.indexForceRebuildHint": "增量重建仅嵌入未缓存条目；“强制全量重建”会丢弃当前聊天当前模型桶的旧向量并重新索引（如默认维度变化后）。",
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
  "recall.tracesClearCurrentChat": "清空当前聊天",
  "recall.tracesClearAll": "清空全部日志",
  "recall.traceScopeCurrentChat": "当前聊天",
  "recall.traceScopeAllChats": "全部聊天",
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
  "recall.traceWindowLinesCount": "{n} 行",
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
  "recall.reason.http-401": "认证失败 (HTTP 401)，请检查 API Key 是否有效",
  "recall.reason.http-404": "接口路径或模型不存在 (HTTP 404)，请检查接口地址与模型 ID",
  "recall.reason.http-429": "请求频率超限或配额不足 (HTTP 429)，请稍后重试",
  "recall.reason.network-error": "网络请求失败，请检查接口地址、网络连接或 /proxy/ 转发设置",
  "recall.reason.index-incomplete": "向量索引未完整覆盖当前摘要，未索引条目已降级使用 BM25",
  "recall.reason.events-truncated": "运行中事件流读取被截断，本次检索结果可能不完整",
  "recall.reason.late-prewarm": "生成后置阶段执行了延迟预热（使用最新用户消息补检）",
  "recall.reason.dimension-mismatch-rebuild": "检测到向量维度不匹配，请执行强制全量重建以刷新当前模型桶",
  "recall.reason.no-document": "当前聊天未找到可读取的摘要文件",
  "recall.reason.timeout": "检索超时，已按预算返回部分结果或跳过",
  "recall.reason.cancelled": "检索已取消",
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
  "recall.sandboxQueryLimitWarn": "已输入 {total} 条非空查询，超出单次最多 {max} 条上限；超出部分的 {dropped} 条将被忽略。",
  "recall.sandboxTopK": "每查 topK",
  "recall.sandboxExcludeRecent": "排除末尾行数",
  "recall.sandboxContextLines": "上下文邻行",
  "recall.sandboxFilePath": "指定文件路径（可选）",
  "recall.sandboxFilePathPlaceholder": "留空按默认路径探测",
  "recall.sandboxRerankToggle": "本次启用 Rerank（临时覆盖）",
  "recall.sandboxRerankThreshold": "临时重排阈值",
  "recall.sandboxMaxTotalHitsHint": "当前生效总命中上限：{maxHits} 条（取按需工具上限 {pullMaxHits} 与本次 topK 的较大值，最高 {limitMax} 条）。",
  "recall.sandboxAppliedTitle": "本次结果执行参数快照",
  "recall.sandboxAppliedTopK": "topK {n}",
  "recall.sandboxAppliedExclude": "排除末尾 {n}",
  "recall.sandboxAppliedContext": "邻行 ±{n}",
  "recall.sandboxAppliedMaxHits": "总命中上限 {n}",
  "recall.sandboxAppliedRerankOn": "重排：开启",
  "recall.sandboxAppliedRerankOnThreshold": "重排：开启（阈值 {threshold}）",
  "recall.sandboxAppliedRerankOff": "重排：关闭",
  "recall.sandboxAppliedFilePath": "路径：{path}",
  "recall.sandboxRun": "开始试搜",
  "recall.sandboxRunning": "检索中…",
  "recall.sandboxCancel": "取消检索",
  "recall.sandboxEmptyQuery": "请至少输入一条非空查询。",
  "recall.sandboxNoHits": "未命中符合条件的摘要条目。",
  "recall.sandboxRenderedTitle": "模型实际收到的时间线输出 (renderedText)",
  "recall.sandboxRenderedHint": "以下按时间线合并的 renderedText 即为模型实际收到的唯一摘要正文，不会重复注入冗余的命中 JSON 副本。",
  "recall.sandboxCopyOutput": "复制输出"
}, Nm = {
  "zh-Hans": Dm,
  en: uf
}, So = Symbol("tt-persist-reader-i18n");
function Fm(e) {
  return (typeof navigator < "u" ? navigator.language : "en").toLowerCase().startsWith("zh") ? "zh-Hans" : "en";
}
function To(e) {
  const t = Fm(), n = Nm[t];
  function r(s, l) {
    let a = n[s] ?? uf[s] ?? s;
    if (l)
      for (const [i, o] of Object.entries(l))
        a = a.replaceAll(`{${i}}`, String(o));
    return a;
  }
  return { locale: t, t: r };
}
function Rt() {
  const e = kr(So);
  return e || To();
}
const Um = ["title", "aria-label"], Bm = {
  key: 0,
  class: "ttpr-bubble-dot is-running",
  "aria-hidden": "true"
}, Hm = {
  key: 1,
  class: "ttpr-bubble-dot is-new",
  "aria-hidden": "true"
}, Vl = 46, Zr = 14, zm = 6, Km = /* @__PURE__ */ wt({
  __name: "FloatingBubble",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, { t: n } = Rt(), r = /* @__PURE__ */ oe(t.host.getViewport()), s = /* @__PURE__ */ oe(!1), l = /* @__PURE__ */ oe(null);
    let a = null, i = { x: 0, y: 0, originX: 0, originY: 0 }, o = !1, u = !1, d = null, v = !1, h = null;
    function x(A, R) {
      const I = Math.max(Zr, r.value.width - Vl - Zr), K = Math.max(Zr, r.value.height - Vl - Zr);
      return {
        x: Math.min(Math.max(Zr, Math.round(A)), I),
        y: Math.min(Math.max(Zr, Math.round(R)), K)
      };
    }
    const y = ye(() => {
      if (l.value)
        return x(l.value.x, l.value.y);
      const A = t.settings.state.bubbleX, R = t.settings.state.bubbleY;
      return A !== null && R !== null ? x(A, R) : x(r.value.width - Vl - 18, r.value.height - Vl - 110);
    }), E = ye(() => ({
      left: `${y.value.x}px`,
      top: `${y.value.y}px`
    }));
    function L() {
      u = !1, d !== null && (clearTimeout(d), d = null);
    }
    function m() {
      L(), u = !0, d = setTimeout(() => {
        u = !1, d = null;
      }, 350);
    }
    function b(A) {
      if (a !== null || A.button !== 0 && A.pointerType === "mouse") return;
      a = A.pointerId;
      const R = A.currentTarget;
      try {
        R?.setPointerCapture?.(A.pointerId);
      } catch {
      }
      const I = y.value;
      i = { x: A.clientX, y: A.clientY, originX: I.x, originY: I.y }, o = !1, s.value = !0;
    }
    function p(A) {
      if (!s.value || A.pointerId !== a) return;
      const R = A.clientX - i.x, I = A.clientY - i.y;
      !o && Math.hypot(R, I) >= zm && (o = !0), o && (l.value = x(i.originX + R, i.originY + I));
    }
    function _(A) {
      if (!s.value || A.pointerId !== a) return;
      const R = A.currentTarget;
      try {
        R?.releasePointerCapture?.(A.pointerId);
      } catch {
      }
      const I = o, K = l.value;
      if (a = null, s.value = !1, l.value = null, o = !1, I && K) {
        m();
        const q = x(K.x, K.y);
        t.settings.update({ bubbleX: q.x, bubbleY: q.y });
      }
    }
    function T(A) {
      a !== null && A.pointerId !== a || a === null && !s.value || (o && m(), a = null, s.value = !1, l.value = null, o = !1);
    }
    function k() {
      if (u) {
        L();
        return;
      }
      t.controller.toggle();
    }
    return xs(async () => {
      const A = await t.host.subscribeViewport((R) => {
        v || (r.value = R);
      });
      if (v) {
        A();
        return;
      }
      h = A;
    }), ks(() => {
      v = !0, h?.(), h = null, L();
    }), (A, R) => e.settings.state.showFloatingBubble ? (S(), C("button", {
      key: 0,
      type: "button",
      class: xe(["ttpr-bubble", {
        "is-dragging": s.value,
        "is-open": e.controller.isOpen.value,
        "is-running": e.controller.isAgentRunning.value
      }]),
      style: Pt(E.value),
      title: f(n)("app.bubbleTitle"),
      "aria-label": f(n)("app.bubbleTitle"),
      onPointerdown: b,
      onPointermove: p,
      onPointerup: _,
      onPointercancel: T,
      onLostpointercapture: T,
      onClick: k
    }, [
      R[0] || (R[0] = Gs('<span class="ttpr-bubble-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path><path d="M8 7h8"></path><path d="M8 11h6"></path></svg></span>', 1)),
      e.controller.isAgentRunning.value ? (S(), C("span", Bm)) : e.controller.hasNewVersionNotice.value ? (S(), C("span", Hm)) : te("", !0)
    ], 46, Um)) : te("", !0);
  }
});
function hr(e) {
  return [e.runId, e.stateId].map(encodeURIComponent).join(":");
}
function qm(e, t, n, r) {
  return [e, t, hr({ runId: n, stateId: r })].join(":");
}
function Lc(e) {
  return !(!e || typeof e != "object" || typeof e.runId != "string" || !e.runId.trim() || typeof e.persistStateId != "string" || !e.persistStateId.trim() || typeof e.persistStateStatus == "string" && e.persistStateStatus.length > 0 && e.persistStateStatus !== "committed");
}
function $c(e, t = 72) {
  if (typeof e != "string") return "";
  const n = e.replace(/\s+/g, " ").trim();
  return n.length <= t ? n : `${n.slice(0, t - 1)}…`;
}
function Wm(e) {
  const t = e.swipe_info;
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t)) {
    const r = [];
    for (let s = 0; s < t.length; s++) {
      const l = t[s];
      l && typeof l == "object" && r.push([s, l]);
    }
    return r;
  }
  const n = [];
  for (const [r, s] of Object.entries(t)) {
    const l = Number(r);
    Number.isInteger(l) && l >= 0 && s && typeof s == "object" && n.push([l, s]);
  }
  return n.sort((r, s) => r[0] - s[0]), n;
}
function Vm(e, t) {
  return !!(e.extra?.tt_swipe_cold === !0 || Array.isArray(e.swipes) && (e.swipes.some((n) => n === null) || e.swipes.length > 1 && t < e.swipes.length));
}
function jm(e, t) {
  if (!e || e.is_user === !0 || e.is_system === !0)
    return null;
  const n = typeof e.swipe_id == "number" && Number.isInteger(e.swipe_id) && e.swipe_id >= 0 ? e.swipe_id : 0, r = typeof e.name == "string" && e.name.trim() ? e.name.trim() : "Assistant", s = Wm(e), l = new Map(s), a = e.extra?.tauritavern?.agent;
  l.has(n) || l.set(n, {});
  const i = [];
  for (const [u, d] of l) {
    const v = u === n;
    let h = d.extra?.tauritavern?.agent;
    if (v && a) {
      if (Lc(a)) h = a;
      else if (a.runId === h?.runId && a.persistStateStatus) continue;
    }
    if (!Lc(h)) continue;
    const x = Array.isArray(e.swipes) ? e.swipes[u] : void 0;
    i.push({
      id: qm(t, u, h.runId, h.persistStateId),
      messageIndex: t,
      swipeIndex: u,
      isActiveSwipe: u === n,
      runId: h.runId,
      stateId: h.persistStateId,
      baseStateId: typeof h.persistBaseStateId == "string" && h.persistBaseStateId.trim() ? h.persistBaseStateId.trim() : null,
      changeCount: typeof h.persistChangeCount == "number" ? h.persistChangeCount : 0,
      status: h.persistStateStatus ?? "committed",
      characterName: r,
      previewSnippet: $c(x ?? (u === n ? e.mes : "")),
      timestamp: d.gen_finished ?? d.send_date ?? e.send_date
    });
  }
  i.sort((u, d) => u.swipeIndex - d.swipeIndex);
  const o = i.find((u) => u.isActiveSwipe) ?? null;
  return {
    messageIndex: t,
    activeSwipeIndex: n,
    characterName: r,
    swipes: i,
    activeVersion: o,
    hasColdSwipes: Vm(e, s.length),
    hasAnyPersist: i.length > 0,
    previewSnippet: o?.previewSnippet || $c(e.mes)
  };
}
function sl(e, t, n) {
  const r = [];
  for (let s = e.length - 1; s >= 0; s--) {
    const l = jm(e[s], t + s);
    l && l.hasAnyPersist && r.push(l);
  }
  return r;
}
function Yi(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    n.set(r.messageIndex, r);
  for (const r of t)
    n.set(r.messageIndex, r);
  return [...n.values()].sort((r, s) => s.messageIndex - r.messageIndex);
}
function Co(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e].sort((r, s) => r.messageIndex - s.messageIndex);
  for (const r of n)
    for (const s of r.swipes) {
      const l = t.get(s.stateId) ?? [];
      l.push(s), t.set(s.stateId, l);
    }
  return t;
}
function Ir(e, t) {
  if (!t) return null;
  for (const n of e)
    for (const r of n.swipes)
      if (r.id === t) return r;
  return null;
}
function ll(e, t, n = Co(t)) {
  if (!e.baseStateId) return null;
  const r = n.get(e.baseStateId) ?? [];
  for (let s = r.length - 1; s >= 0; s--) {
    const l = r[s];
    if (l.id !== e.id && (l.messageIndex < e.messageIndex || l.messageIndex === e.messageIndex && l.swipeIndex < e.swipeIndex))
      return l;
  }
  return null;
}
function Pc(e, t) {
  for (const n of e) {
    const r = n.activeVersion;
    if (r && (!t || !t.has(r.runId)))
      return r;
    for (let s = n.swipes.length - 1; s >= 0; s--) {
      const l = n.swipes[s];
      if (!t || !t.has(l.runId))
        return l;
    }
  }
  return null;
}
function Eo(e, t = 8) {
  if (!e) return "—";
  const n = e.startsWith("run_") ? e.slice(4) : e;
  return n.length <= t ? n : n.slice(0, t);
}
const yl = [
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
], Gm = new Set(yl.map((e) => e.id)), Ym = /* @__PURE__ */ new Set(["theme", "editorial", "serif", "sans", "system", "host"]), Qm = /* @__PURE__ */ new Set(["narrow", "comfortable", "wide"]), vn = {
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
}, Oc = "tt-persist-reader", Dc = "settings", df = "tt-persist-reader:settings", Xm = 150;
function Jm(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(5, Math.min(50, Math.round(t))) : vn.defaultFloorLimit;
}
function Zm(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(13, Math.min(22, Math.round(t))) : vn.fontSize;
}
function Nc(e) {
  if (!e || typeof e != "object")
    return { ...vn };
  const t = e;
  return {
    showFloatingBubble: typeof t.showFloatingBubble == "boolean" ? t.showFloatingBubble : vn.showFloatingBubble,
    bubbleX: typeof t.bubbleX == "number" && Number.isFinite(t.bubbleX) ? t.bubbleX : null,
    bubbleY: typeof t.bubbleY == "number" && Number.isFinite(t.bubbleY) ? t.bubbleY : null,
    theme: typeof t.theme == "string" && Gm.has(t.theme) ? t.theme : vn.theme,
    fontPairing: typeof t.fontPairing == "string" && Ym.has(t.fontPairing) ? t.fontPairing : vn.fontPairing,
    fontSize: Zm(t.fontSize),
    readingWidth: typeof t.readingWidth == "string" && Qm.has(t.readingWidth) ? t.readingWidth : vn.readingWidth,
    focusMode: typeof t.focusMode == "boolean" ? t.focusMode : vn.focusMode,
    markdownRenderer: t.markdownRenderer === "legacy" ? "legacy" : "gfm",
    defaultDiffLayout: t.defaultDiffLayout === "split" ? "split" : "unified",
    defaultFloorLimit: Jm(t.defaultFloorLimit),
    showChangedFilesOnly: typeof t.showChangedFilesOnly == "boolean" ? t.showChangedFilesOnly : vn.showChangedFilesOnly,
    showToc: typeof t.showToc == "boolean" ? t.showToc : vn.showToc
  };
}
function di(e) {
  if (!e || typeof e != "object")
    return { hasMeta: !1, updatedAt: 0, rev: 0 };
  const t = e, n = typeof t._updatedAt == "number" && Number.isFinite(t._updatedAt) && t._updatedAt > 0 ? t._updatedAt : 0, r = typeof t._rev == "number" && Number.isFinite(t._rev) && t._rev > 0 ? t._rev : 0;
  return {
    hasMeta: n > 0 || r > 0,
    updatedAt: n,
    rev: r
  };
}
function eg(e, t) {
  return t.hasMeta ? e.hasMeta ? t.updatedAt !== e.updatedAt ? t.updatedAt > e.updatedAt : t.rev > e.rev : !0 : !1;
}
function tg() {
  if (typeof localStorage > "u") return null;
  try {
    const e = localStorage.getItem(df);
    if (!e) return null;
    const t = JSON.parse(e);
    return t && typeof t == "object" ? t : null;
  } catch {
    return null;
  }
}
function fi(e) {
  if (!(typeof localStorage > "u"))
    try {
      localStorage.setItem(df, JSON.stringify(e));
    } catch {
    }
}
function ng(e) {
  const t = /* @__PURE__ */ xl({ ...vn });
  let n = null, r = 0, s = 0, l = 0, a = null, i = !1, o = [];
  function u(T, k) {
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
      _updatedAt: k,
      _rev: T
    };
  }
  function d() {
    const T = Date.now();
    return s = T > s ? T : s + 1, r += 1, { rev: r, updatedAt: s };
  }
  function v(T) {
    if (o.length === 0) return;
    const k = [];
    for (const A of o)
      A.targetRev <= T ? A.resolve() : k.push(A);
    o = k;
  }
  function h(T) {
    return l >= T ? Promise.resolve() : new Promise((k) => {
      o.push({ targetRev: T, resolve: k });
    });
  }
  async function x(T) {
    const k = e();
    if (k?.setJson)
      try {
        await k.setJson({
          namespace: Oc,
          key: Dc,
          value: T
        }), fi(T);
        return;
      } catch (A) {
        console.warn("[Persist Reader] Failed to persist to api.extension.store, using local fallback.", A);
      }
    fi(T);
  }
  function y() {
    return a ? (i = !0, a) : (a = (async () => {
      try {
        for (; ; ) {
          n !== null && (clearTimeout(n), n = null), i = !1;
          const k = r;
          if (k <= l) {
            v(l);
            break;
          }
          const A = u(k, s);
          if (await x(A), l = Math.max(l, k), v(l), !(i && r > l))
            break;
        }
      } finally {
        a = null, i && r > l && y();
      }
    })(), a);
  }
  function E(T) {
    const k = h(T);
    return n !== null && clearTimeout(n), n = setTimeout(() => {
      n = null, y();
    }, Xm), k;
  }
  async function L() {
    const T = r;
    let k = null;
    const A = e();
    if (A?.tryGetJson)
      try {
        const K = await A.tryGetJson({ namespace: Oc, key: Dc });
        K?.found && K.value && typeof K.value == "object" && (k = K.value);
      } catch (K) {
        console.warn("[Persist Reader] Failed to read from api.extension.store.", K);
      }
    const R = tg();
    if (r !== T)
      return;
    let I = null;
    if (k && R) {
      const K = di(k), q = di(R);
      I = eg(K, q) ? R : k;
    } else
      I = k ?? R;
    if (I) {
      const K = di(I);
      Object.assign(t, Nc(I)), s = Math.max(s, K.updatedAt), r = Math.max(r, K.rev), l = r;
    }
  }
  async function m(T) {
    const k = Nc({ ...t, ...T });
    Object.assign(t, k);
    const { rev: A } = d();
    await E(A);
  }
  async function b() {
    await m({ bubbleX: null, bubbleY: null });
  }
  async function p() {
    n !== null && (clearTimeout(n), n = null);
    const T = r;
    if (T > l) {
      fi(u(T, s));
      const k = h(T);
      y(), await k;
      return;
    }
    a && await a;
  }
  async function _() {
    await p(), n !== null && (clearTimeout(n), n = null);
  }
  return {
    state: t,
    load: L,
    update: m,
    resetBubblePosition: b,
    flush: p,
    dispose: _
  };
}
const ff = [
  {
    match: "qwen3.7-text-embedding-flash",
    label: "qwen3.7-text-embedding-flash",
    allowedDimensions: [256, 512, 768, 1024],
    maxBatchSize: 20
  },
  {
    match: "text-embedding-v4",
    label: "text-embedding-v4",
    allowedDimensions: [64, 128, 256, 512, 768, 1024, 1536, 2048],
    maxBatchSize: 10
  },
  {
    match: "text-embedding-v3",
    label: "text-embedding-v3",
    allowedDimensions: [64, 128, 256, 512, 768, 1024],
    maxBatchSize: 10
  }
], F = {
  windowFrom: { min: 1, max: 500 },
  windowTo: { min: 1, max: 500 },
  pushUserMaxChars: { min: 50, max: 4e3 },
  pushTailLines: { min: 1, max: 50 },
  pushTimeoutMs: { min: 500, max: 6e4 },
  pushMaxChars: { min: 100, max: 2e4 },
  pushTopK: { min: 1, max: 20 },
  pullTopK: { min: 1, max: 10 },
  sandboxTopK: { min: 1, max: 20 },
  excludeRecentLines: { min: 0, max: 500 },
  contextLines: { min: 0, max: 3 },
  maxTotalHits: { min: 1, max: 50 },
  pullMaxTotalChars: { min: 200, max: 4e4 },
  embeddingDimensions: { min: 1, max: 65536 },
  embeddingBatchSize: { min: 1, max: 128 },
  queryInstructionMaxCodePoints: 500,
  queryTotalMaxCodePoints: 2400,
  rerankThreshold: { min: 0, max: 1 }
}, Sl = Symbol("tt-persist-reader-recall-ui"), rg = ["width", "height"], sg = {
  key: 3,
  d: "m9 18 6-6-6-6"
}, lg = {
  key: 4,
  d: "m6 9 6 6 6-6"
}, ag = {
  key: 5,
  d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"
}, ig = {
  key: 6,
  d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"
}, og = {
  key: 13,
  d: "M20 6 9 17l-5-5"
}, cg = {
  key: 15,
  d: "m18 15-6-6-6 6"
}, ug = {
  key: 16,
  d: "m6 9 6 6 6-6"
}, dg = {
  key: 24,
  d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
}, fg = {
  key: 28,
  d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
}, pg = {
  key: 30,
  points: "6 3 20 12 6 21 6 3"
}, hg = {
  key: 31,
  width: "14",
  height: "14",
  x: "5",
  y: "5",
  rx: "2"
}, Se = /* @__PURE__ */ wt({
  __name: "Icon",
  props: {
    name: {},
    size: { default: 15 }
  },
  setup(e) {
    return (t, n) => (S(), C("svg", {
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
      e.name === "book" ? (S(), C(fe, { key: 0 }, [
        n[0] || (n[0] = c("path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" }, null, -1)),
        n[1] || (n[1] = c("path", { d: "M8 7h8" }, null, -1)),
        n[2] || (n[2] = c("path", { d: "M8 11h5" }, null, -1))
      ], 64)) : e.name === "refresh" ? (S(), C(fe, { key: 1 }, [
        n[3] || (n[3] = c("path", { d: "M21 12a9 9 0 1 1-2.64-6.36" }, null, -1)),
        n[4] || (n[4] = c("path", { d: "M21 3v6h-6" }, null, -1))
      ], 64)) : e.name === "close" ? (S(), C(fe, { key: 2 }, [
        n[5] || (n[5] = c("path", { d: "M18 6 6 18" }, null, -1)),
        n[6] || (n[6] = c("path", { d: "m6 6 12 12" }, null, -1))
      ], 64)) : e.name === "chevron-right" ? (S(), C("path", sg)) : e.name === "chevron-down" ? (S(), C("path", lg)) : e.name === "folder" ? (S(), C("path", ag)) : e.name === "folder-open" ? (S(), C("path", ig)) : e.name === "file-text" ? (S(), C(fe, { key: 7 }, [
        n[7] || (n[7] = Gs('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path>', 5))
      ], 64)) : e.name === "file-code" ? (S(), C(fe, { key: 8 }, [
        n[8] || (n[8] = c("path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }, null, -1)),
        n[9] || (n[9] = c("path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }, null, -1)),
        n[10] || (n[10] = c("path", { d: "m10 13-2 2 2 2" }, null, -1)),
        n[11] || (n[11] = c("path", { d: "m14 17 2-2-2-2" }, null, -1))
      ], 64)) : e.name === "diff" ? (S(), C(fe, { key: 9 }, [
        n[12] || (n[12] = c("path", { d: "M12 3v14" }, null, -1)),
        n[13] || (n[13] = c("path", { d: "M5 10h14" }, null, -1)),
        n[14] || (n[14] = c("path", { d: "M5 21h14" }, null, -1))
      ], 64)) : e.name === "code" ? (S(), C(fe, { key: 10 }, [
        n[15] || (n[15] = c("path", { d: "m16 18 6-6-6-6" }, null, -1)),
        n[16] || (n[16] = c("path", { d: "m8 6-6 6 6 6" }, null, -1))
      ], 64)) : e.name === "eye" ? (S(), C(fe, { key: 11 }, [
        n[17] || (n[17] = c("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }, null, -1)),
        n[18] || (n[18] = c("circle", {
          cx: "12",
          cy: "12",
          r: "3"
        }, null, -1))
      ], 64)) : e.name === "copy" ? (S(), C(fe, { key: 12 }, [
        n[19] || (n[19] = c("rect", {
          width: "14",
          height: "14",
          x: "8",
          y: "8",
          rx: "2",
          ry: "2"
        }, null, -1)),
        n[20] || (n[20] = c("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }, null, -1))
      ], 64)) : e.name === "check" ? (S(), C("path", og)) : e.name === "toc" ? (S(), C(fe, { key: 14 }, [
        n[21] || (n[21] = Gs('<path d="M3 5h1"></path><path d="M3 12h1"></path><path d="M3 19h1"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h9"></path>', 6))
      ], 64)) : e.name === "arrow-up" ? (S(), C("path", cg)) : e.name === "arrow-down" ? (S(), C("path", ug)) : e.name === "palette" ? (S(), C(fe, { key: 17 }, [
        n[22] || (n[22] = Gs('<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"></path>', 5))
      ], 64)) : e.name === "panel-left" ? (S(), C(fe, { key: 18 }, [
        n[23] || (n[23] = c("rect", {
          width: "18",
          height: "18",
          x: "3",
          y: "3",
          rx: "2"
        }, null, -1)),
        n[24] || (n[24] = c("path", { d: "M9 3v18" }, null, -1))
      ], 64)) : e.name === "swap" ? (S(), C(fe, { key: 19 }, [
        n[25] || (n[25] = c("path", { d: "m16 3 4 4-4 4" }, null, -1)),
        n[26] || (n[26] = c("path", { d: "M20 7H4" }, null, -1)),
        n[27] || (n[27] = c("path", { d: "m8 21-4-4 4-4" }, null, -1)),
        n[28] || (n[28] = c("path", { d: "M4 17h16" }, null, -1))
      ], 64)) : e.name === "info" ? (S(), C(fe, { key: 20 }, [
        n[29] || (n[29] = c("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }, null, -1)),
        n[30] || (n[30] = c("path", { d: "M12 16v-4" }, null, -1)),
        n[31] || (n[31] = c("path", { d: "M12 8h.01" }, null, -1))
      ], 64)) : e.name === "layers" ? (S(), C(fe, { key: 21 }, [
        n[32] || (n[32] = c("path", { d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" }, null, -1)),
        n[33] || (n[33] = c("path", { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" }, null, -1)),
        n[34] || (n[34] = c("path", { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" }, null, -1))
      ], 64)) : e.name === "sparkles" ? (S(), C(fe, { key: 22 }, [
        n[35] || (n[35] = c("path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }, null, -1)),
        n[36] || (n[36] = c("path", { d: "M20 3v4" }, null, -1)),
        n[37] || (n[37] = c("path", { d: "M22 5h-4" }, null, -1))
      ], 64)) : e.name === "sliders" ? (S(), C(fe, { key: 23 }, [
        n[38] || (n[38] = Gs('<line x1="21" x2="14" y1="4" y2="4"></line><line x1="10" x2="3" y1="4" y2="4"></line><line x1="21" x2="12" y1="12" y2="12"></line><line x1="8" x2="3" y1="12" y2="12"></line><line x1="21" x2="16" y1="20" y2="20"></line><line x1="12" x2="3" y1="20" y2="20"></line><line x1="14" x2="14" y1="2" y2="6"></line><line x1="8" x2="8" y1="10" y2="14"></line><line x1="16" x2="16" y1="18" y2="22"></line>', 9))
      ], 64)) : e.name === "activity" ? (S(), C("path", dg)) : e.name === "search" ? (S(), C(fe, { key: 25 }, [
        n[39] || (n[39] = c("circle", {
          cx: "11",
          cy: "11",
          r: "8"
        }, null, -1)),
        n[40] || (n[40] = c("path", { d: "m21 21-4.3-4.3" }, null, -1))
      ], 64)) : e.name === "database" ? (S(), C(fe, { key: 26 }, [
        n[41] || (n[41] = c("ellipse", {
          cx: "12",
          cy: "5",
          rx: "9",
          ry: "3"
        }, null, -1)),
        n[42] || (n[42] = c("path", { d: "M3 5v14a9 3 0 0 0 18 0V5" }, null, -1)),
        n[43] || (n[43] = c("path", { d: "M3 12a9 3 0 0 0 18 0" }, null, -1))
      ], 64)) : e.name === "key" ? (S(), C(fe, { key: 27 }, [
        n[44] || (n[44] = c("path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" }, null, -1)),
        n[45] || (n[45] = c("path", { d: "m21 2-9.6 9.6" }, null, -1)),
        n[46] || (n[46] = c("circle", {
          cx: "7.5",
          cy: "15.5",
          r: "5.5"
        }, null, -1))
      ], 64)) : e.name === "shield" ? (S(), C("path", fg)) : e.name === "trash" ? (S(), C(fe, { key: 29 }, [
        n[47] || (n[47] = c("path", { d: "M3 6h18" }, null, -1)),
        n[48] || (n[48] = c("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }, null, -1)),
        n[49] || (n[49] = c("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }, null, -1))
      ], 64)) : e.name === "play" ? (S(), C("polygon", pg)) : e.name === "stop" ? (S(), C("rect", hg)) : e.name === "alert" ? (S(), C(fe, { key: 32 }, [
        n[50] || (n[50] = c("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }, null, -1)),
        n[51] || (n[51] = c("path", { d: "M12 9v4" }, null, -1)),
        n[52] || (n[52] = c("path", { d: "M12 17h.01" }, null, -1))
      ], 64)) : e.name === "clock" ? (S(), C(fe, { key: 33 }, [
        n[53] || (n[53] = c("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }, null, -1)),
        n[54] || (n[54] = c("polyline", { points: "12 6 12 12 16 14" }, null, -1))
      ], 64)) : e.name === "terminal" ? (S(), C(fe, { key: 34 }, [
        n[55] || (n[55] = c("polyline", { points: "4 17 10 11 4 5" }, null, -1)),
        n[56] || (n[56] = c("line", {
          x1: "12",
          x2: "20",
          y1: "19",
          y2: "19"
        }, null, -1))
      ], 64)) : e.name === "plug" ? (S(), C(fe, { key: 35 }, [
        n[57] || (n[57] = c("path", { d: "M12 22v-5" }, null, -1)),
        n[58] || (n[58] = c("path", { d: "M9 8V2" }, null, -1)),
        n[59] || (n[59] = c("path", { d: "M15 8V2" }, null, -1)),
        n[60] || (n[60] = c("path", { d: "M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" }, null, -1))
      ], 64)) : te("", !0)
    ], 8, rg));
  }
}), mg = ["aria-label"], gg = { class: "ttpr-popover-head" }, vg = { class: "ttpr-popover-title" }, bg = ["aria-label"], yg = { class: "ttpr-popover-section" }, wg = { class: "ttpr-popover-label" }, xg = { class: "ttpr-theme-grid" }, kg = ["onClick"], _g = { class: "ttpr-swatch-lines" }, Sg = { class: "ttpr-theme-text" }, Tg = { class: "ttpr-theme-name" }, Cg = { class: "ttpr-theme-desc" }, Eg = { class: "ttpr-popover-section" }, Rg = { class: "ttpr-popover-label-row" }, Ig = { class: "ttpr-popover-label" }, Mg = { class: "ttpr-popover-subhint" }, Ag = { class: "ttpr-pill-group is-wrap" }, Lg = ["onClick"], $g = { class: "ttpr-popover-row" }, Pg = { class: "ttpr-popover-half" }, Og = { class: "ttpr-popover-label" }, Dg = { class: "ttpr-stepper" }, Ng = ["disabled"], Fg = { class: "ttpr-step-val" }, Ug = ["disabled"], Bg = { class: "ttpr-popover-half" }, Hg = { class: "ttpr-popover-label" }, zg = { class: "ttpr-pill-group" }, Kg = ["onClick"], qg = { class: "ttpr-popover-section ttpr-popover-footer-sec" }, Wg = { class: "ttpr-popover-label" }, Vg = { class: "ttpr-pill-group" }, jg = /* @__PURE__ */ wt({
  __name: "AppearancePopover",
  props: {
    settings: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, r = t, { t: s } = Rt(), l = ["theme", "editorial", "serif", "sans", "system", "host"], a = ["narrow", "comfortable", "wide"], i = ye(() => {
      const m = n.settings.state.fontPairing;
      if (m !== "theme")
        return s(`appearance.fontHint.${m}`);
      const b = n.settings.state.theme;
      return s(b === "parchment" ? "appearance.fontHint.serif" : b === "notion" || b === "obsidian" ? "appearance.fontHint.sans" : "appearance.fontHint.editorial");
    });
    function o(m) {
      return s(`appearance.theme.${m}`);
    }
    function u(m) {
      return s(`appearance.theme.${m}.desc`);
    }
    function d(m) {
      return s(`appearance.font.${m}`);
    }
    function v(m) {
      return s(`appearance.width.${m}`);
    }
    function h(m) {
      n.settings.update({ theme: m });
    }
    function x(m) {
      n.settings.update({ fontPairing: m });
    }
    function y(m) {
      n.settings.update({ readingWidth: m });
    }
    function E(m) {
      n.settings.update({ fontSize: n.settings.state.fontSize + m });
    }
    function L(m) {
      n.settings.update({ markdownRenderer: m });
    }
    return (m, b) => (S(), C("div", {
      class: "ttpr-popover ttpr-appearance-popover",
      role: "dialog",
      "aria-label": f(s)("appearance.title")
    }, [
      c("div", gg, [
        c("span", vg, g(f(s)("appearance.title")), 1),
        c("button", {
          type: "button",
          class: "ttpr-ghost-icon-btn",
          "aria-label": f(s)("app.close"),
          onClick: b[0] || (b[0] = (p) => r("close"))
        }, [
          de(Se, {
            name: "close",
            size: 14
          })
        ], 8, bg)
      ]),
      c("div", yg, [
        c("div", wg, g(f(s)("appearance.themes")), 1),
        c("div", xg, [
          (S(!0), C(fe, null, je(f(yl), (p) => (S(), C("button", {
            key: p.id,
            type: "button",
            class: xe(["ttpr-theme-option", { "is-active": e.settings.state.theme === p.id }]),
            onClick: (_) => h(p.id)
          }, [
            c("span", {
              class: "ttpr-swatch",
              style: Pt({ background: p.swatches.canvas, borderColor: p.swatches.ink + "24" }),
              "aria-hidden": "true"
            }, [
              c("span", {
                class: "ttpr-swatch-rail",
                style: Pt({ background: p.swatches.sidebar })
              }, null, 4),
              c("span", _g, [
                c("span", {
                  class: "ttpr-swatch-bar is-title",
                  style: Pt({ background: p.swatches.ink })
                }, null, 4),
                c("span", {
                  class: "ttpr-swatch-bar",
                  style: Pt({ background: p.swatches.ink + "55" })
                }, null, 4),
                c("span", {
                  class: "ttpr-swatch-accent",
                  style: Pt({ background: p.swatches.accent })
                }, null, 4)
              ])
            ], 4),
            c("span", Sg, [
              c("span", Tg, g(o(p.id)), 1),
              c("span", Cg, g(u(p.id)), 1)
            ]),
            e.settings.state.theme === p.id ? (S(), Et(Se, {
              key: 0,
              name: "check",
              size: 14,
              class: "ttpr-theme-check"
            })) : te("", !0)
          ], 10, kg))), 128))
        ])
      ]),
      c("div", Eg, [
        c("div", Rg, [
          c("span", Ig, g(f(s)("appearance.fontPairing")), 1),
          c("span", Mg, g(i.value), 1)
        ]),
        c("div", Ag, [
          (S(), C(fe, null, je(l, (p) => c("button", {
            key: p,
            type: "button",
            class: xe(["ttpr-pill-opt", { "is-active": e.settings.state.fontPairing === p }]),
            onClick: (_) => x(p)
          }, g(d(p)), 11, Lg)), 64))
        ])
      ]),
      c("div", $g, [
        c("div", Pg, [
          c("div", Og, g(f(s)("appearance.fontSize")), 1),
          c("div", Dg, [
            c("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize <= 13,
              onClick: b[1] || (b[1] = (p) => E(-1))
            }, " A− ", 8, Ng),
            c("span", Fg, g(e.settings.state.fontSize) + "px", 1),
            c("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize >= 22,
              onClick: b[2] || (b[2] = (p) => E(1))
            }, " A+ ", 8, Ug)
          ])
        ]),
        c("div", Bg, [
          c("div", Hg, g(f(s)("appearance.width")), 1),
          c("div", zg, [
            (S(), C(fe, null, je(a, (p) => c("button", {
              key: p,
              type: "button",
              class: xe(["ttpr-pill-opt", { "is-active": e.settings.state.readingWidth === p }]),
              onClick: (_) => y(p)
            }, g(v(p)), 11, Kg)), 64))
          ])
        ])
      ]),
      c("div", qg, [
        c("div", Wg, g(f(s)("settings.renderer")), 1),
        c("div", Vg, [
          c("button", {
            type: "button",
            class: xe(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "gfm" }]),
            onClick: b[3] || (b[3] = (p) => L("gfm"))
          }, g(f(s)("reader.rendererGfm")), 3),
          c("button", {
            type: "button",
            class: xe(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "legacy" }]),
            onClick: b[4] || (b[4] = (p) => L("legacy"))
          }, g(f(s)("reader.rendererLegacy")), 3)
        ])
      ])
    ], 8, mg));
  }
});
class pf {
  diff(t, n, r = {}) {
    let s;
    typeof r == "function" ? (s = r, r = {}) : "callback" in r && (s = r.callback);
    const l = this.castInput(t, r), a = this.castInput(n, r), i = this.removeEmpty(this.tokenize(l, r)), o = this.removeEmpty(this.tokenize(a, r));
    return this.diffWithOptionsObj(i, o, r, s);
  }
  diffWithOptionsObj(t, n, r, s) {
    var l;
    const a = (b) => {
      if (b = this.postProcess(b, r), s) {
        setTimeout(function() {
          s(b);
        }, 0);
        return;
      } else
        return b;
    }, i = n.length, o = t.length;
    let u = 1, d = i + o;
    r.maxEditLength != null && (d = Math.min(d, r.maxEditLength));
    const v = (l = r.timeout) !== null && l !== void 0 ? l : 1 / 0, h = Date.now() + v, x = [{ oldPos: -1, lastComponent: void 0 }];
    let y = this.extractCommon(x[0], n, t, 0, r);
    if (x[0].oldPos + 1 >= o && y + 1 >= i)
      return a(this.buildValues(x[0].lastComponent, n, t));
    let E = -1 / 0, L = 1 / 0;
    const m = () => {
      for (let b = Math.max(E, -u); b <= Math.min(L, u); b += 2) {
        let p;
        const _ = x[b - 1], T = x[b + 1];
        _ && (x[b - 1] = void 0);
        let k = !1;
        if (T) {
          const R = T.oldPos - b;
          k = T && 0 <= R && R < i;
        }
        const A = _ && _.oldPos + 1 < o;
        if (!k && !A) {
          x[b] = void 0;
          continue;
        }
        if (!A || k && _.oldPos < T.oldPos ? p = this.addToPath(T, !0, !1, 0, r) : p = this.addToPath(_, !1, !0, 1, r), y = this.extractCommon(p, n, t, b, r), p.oldPos + 1 >= o && y + 1 >= i)
          return a(this.buildValues(p.lastComponent, n, t)) || !0;
        x[b] = p, p.oldPos + 1 >= o && (L = Math.min(L, b - 1)), y + 1 >= i && (E = Math.max(E, b + 1));
      }
      u++;
    };
    if (s)
      (function b() {
        setTimeout(function() {
          if (u > d || Date.now() > h)
            return s(void 0);
          m() || b();
        }, 0);
      })();
    else
      for (; u <= d && Date.now() <= h; ) {
        const b = m();
        if (b)
          return b;
      }
  }
  addToPath(t, n, r, s, l) {
    const a = t.lastComponent;
    return a && !l.oneChangePerToken && a.added === n && a.removed === r ? {
      oldPos: t.oldPos + s,
      lastComponent: { count: a.count + 1, added: n, removed: r, previousComponent: a.previousComponent }
    } : {
      oldPos: t.oldPos + s,
      lastComponent: { count: 1, added: n, removed: r, previousComponent: a }
    };
  }
  extractCommon(t, n, r, s, l) {
    const a = n.length, i = r.length;
    let o = t.oldPos, u = o - s, d = 0;
    for (; u + 1 < a && o + 1 < i && this.equals(r[o + 1], n[u + 1], l); )
      u++, o++, d++, l.oneChangePerToken && (t.lastComponent = { count: 1, previousComponent: t.lastComponent, added: !1, removed: !1 });
    return d && !l.oneChangePerToken && (t.lastComponent = { count: d, previousComponent: t.lastComponent, added: !1, removed: !1 }), t.oldPos = o, u;
  }
  equals(t, n, r) {
    return r.comparator ? r.comparator(t, n) : t === n || !!r.ignoreCase && t.toLowerCase() === n.toLowerCase();
  }
  removeEmpty(t) {
    const n = [];
    for (let r = 0; r < t.length; r++)
      t[r] && n.push(t[r]);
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
  buildValues(t, n, r) {
    const s = [];
    let l;
    for (; t; )
      s.push(t), l = t.previousComponent, delete t.previousComponent, t = l;
    s.reverse();
    const a = s.length;
    let i = 0, o = 0, u = 0;
    for (; i < a; i++) {
      const d = s[i];
      if (d.removed)
        d.value = this.join(r.slice(u, u + d.count)), u += d.count;
      else {
        if (!d.added && this.useLongestToken) {
          let v = n.slice(o, o + d.count);
          v = v.map(function(h, x) {
            const y = r[u + x];
            return y.length > h.length ? y : h;
          }), d.value = this.join(v);
        } else
          d.value = this.join(n.slice(o, o + d.count));
        o += d.count, d.added || (u += d.count);
      }
    }
    return s;
  }
}
const Fc = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
class Gg extends pf {
  tokenize(t) {
    const n = new RegExp(`(\\r?\\n)|[${Fc}]+|[^\\S\\n\\r]+|[^${Fc}]`, "ug");
    return t.match(n) || [];
  }
}
const Yg = new Gg();
function Qg(e, t, n) {
  return Yg.diff(e, t, n);
}
class Xg extends pf {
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
const Jg = new Xg();
function Zg(e, t, n) {
  return Jg.diff(e, t, n);
}
const ev = 4, tv = 8e3, nv = 4e5, Uc = 40, Bc = 1500;
function Hc(e) {
  return e.replace(/\r\n?/g, `
`);
}
function zc(e) {
  if (!e) return [];
  const t = e.split(`
`);
  return t.length > 1 && t[t.length - 1] === "" && t.pop(), t;
}
function rv(e) {
  let t = 0;
  for (; t < e.length; ) {
    if (e[t].kind !== "removed") {
      t++;
      continue;
    }
    const n = t;
    for (; t < e.length && e[t].kind === "removed"; ) t++;
    const r = t;
    for (; t < e.length && e[t].kind === "added"; ) t++;
    const s = r - n, l = t - r;
    if (s === 0 || l === 0 || s > Uc || l > Uc)
      continue;
    const a = Math.min(s, l);
    for (let i = 0; i < a; i++) {
      const o = e[n + i], u = e[r + i];
      if (o.text.length > Bc || u.text.length > Bc)
        continue;
      const d = Qg(o.text, u.text), v = [], h = [];
      for (const x of d)
        x.added ? h.push({ text: x.value, kind: "added" }) : x.removed ? v.push({ text: x.value, kind: "removed" }) : (v.push({ text: x.value, kind: "same" }), h.push({ text: x.value, kind: "same" }));
      o.inlineTokens = v, u.inlineTokens = h;
    }
  }
}
function sv(e, t) {
  const n = [];
  let r = [], s = 0;
  const l = () => {
    r.length !== 0 && (rv(r), n.push({
      kind: "hunk",
      id: `hunk-${s++}`,
      rows: r
    }), r = []);
  };
  for (let a = 0; a < e.length; a++) {
    const i = e[a];
    if (i.kind === "added") {
      for (let y = 0; y < i.lines.length; y++)
        r.push({
          kind: "added",
          oldLine: null,
          newLine: i.newStart + y,
          text: i.lines[y]
        });
      continue;
    }
    if (i.kind === "removed") {
      for (let y = 0; y < i.lines.length; y++)
        r.push({
          kind: "removed",
          oldLine: i.oldStart + y,
          newLine: null,
          text: i.lines[y]
        });
      continue;
    }
    const o = a > 0, u = a < e.length - 1, d = i.lines.length, v = o ? Math.min(t, d) : 0, h = u ? Math.min(t, d - v) : 0, x = d - v - h;
    if (x <= 2) {
      for (let y = 0; y < d; y++)
        r.push({
          kind: "context",
          oldLine: i.oldStart + y,
          newLine: i.newStart + y,
          text: i.lines[y]
        });
      continue;
    }
    for (let y = 0; y < v; y++)
      r.push({
        kind: "context",
        oldLine: i.oldStart + y,
        newLine: i.newStart + y,
        text: i.lines[y]
      });
    l(), n.push({
      kind: "collapsed",
      id: `fold-${s++}`,
      hiddenCount: x,
      oldStart: i.oldStart + v,
      newStart: i.newStart + v,
      lines: i.lines.slice(v, d - h)
    });
    for (let y = d - h; y < d; y++)
      r.push({
        kind: "context",
        oldLine: i.oldStart + y,
        newLine: i.newStart + y,
        text: i.lines[y]
      });
  }
  return l(), n;
}
function lv(e, t, n) {
  const r = n?.contextLines ?? ev, s = n?.maxMiddleLines ?? tv, l = n?.maxMiddleChars ?? nv, a = n?.force ?? !1, i = Hc(e), o = Hc(t), u = i.endsWith(`
`), d = o.endsWith(`
`), v = zc(i), h = zc(o), x = v.length > 0 && h.length > 0 && u !== d;
  let y = 0;
  const E = Math.min(v.length, h.length);
  for (; y < E && v[y] === h[y]; )
    y++;
  if (y === v.length && y === h.length) {
    const q = !x && e !== t;
    return {
      identical: !x && !q,
      tooLarge: !1,
      oldEndsWithNewline: u,
      newEndsWithNewline: d,
      trailingNewlineChanged: x,
      lineEndingOnlyChanged: q,
      middleLines: 0,
      middleChars: 0,
      skippedCommonLines: y,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  }
  let L = 0;
  for (; L < v.length - y && L < h.length - y && v[v.length - 1 - L] === h[h.length - 1 - L]; )
    L++;
  const m = v.slice(y, v.length - L), b = h.slice(y, h.length - L), p = m.length + b.length;
  let _ = 0;
  for (const q of m) _ += q.length + 1;
  for (const q of b) _ += q.length + 1;
  if (!a && (p > s || _ > l))
    return {
      identical: !1,
      tooLarge: !0,
      oldEndsWithNewline: u,
      newEndsWithNewline: d,
      trailingNewlineChanged: x,
      lineEndingOnlyChanged: !1,
      middleLines: p,
      middleChars: _,
      skippedCommonLines: y + L,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  const T = [];
  let k = 1, A = 1;
  y > 0 && (T.push({
    kind: "same",
    lines: v.slice(0, y),
    oldStart: k,
    newStart: A
  }), k += y, A += y);
  let R = 0, I = 0;
  if (m.length === 0 && b.length > 0)
    T.push({
      kind: "added",
      lines: b,
      oldStart: k,
      newStart: A
    }), R += b.length, A += b.length;
  else if (b.length === 0 && m.length > 0)
    T.push({
      kind: "removed",
      lines: m,
      oldStart: k,
      newStart: A
    }), I += m.length, k += m.length;
  else if (m.length > 0 && b.length > 0) {
    const q = Zg(m, b);
    for (const G of q) {
      const $ = G.value;
      G.added ? (T.push({ kind: "added", lines: $, oldStart: k, newStart: A }), R += $.length, A += $.length) : G.removed ? (T.push({ kind: "removed", lines: $, oldStart: k, newStart: A }), I += $.length, k += $.length) : (T.push({ kind: "same", lines: $, oldStart: k, newStart: A }), k += $.length, A += $.length);
    }
  }
  L > 0 && T.push({
    kind: "same",
    lines: v.slice(v.length - L),
    oldStart: k,
    newStart: A
  });
  const K = sv(T, r);
  return {
    identical: !1,
    tooLarge: !1,
    oldEndsWithNewline: u,
    newEndsWithNewline: d,
    trailingNewlineChanged: x,
    lineEndingOnlyChanged: !1,
    middleLines: p,
    middleChars: _,
    skippedCommonLines: y + L,
    addedCount: R,
    removedCount: I,
    segments: K
  };
}
function av(e) {
  return e.lines.map((t, n) => ({
    kind: "context",
    oldLine: e.oldStart + n,
    newLine: e.newStart + n,
    text: t
  }));
}
function iv(e) {
  const t = [];
  let n = 0;
  for (; n < e.length; ) {
    const r = e[n];
    if (r.kind === "context") {
      t.push({ left: r, right: r }), n++;
      continue;
    }
    if (r.kind === "removed") {
      const s = [];
      for (; n < e.length && e[n].kind === "removed"; )
        s.push(e[n]), n++;
      const l = [];
      for (; n < e.length && e[n].kind === "added"; )
        l.push(e[n]), n++;
      const a = Math.max(s.length, l.length);
      for (let i = 0; i < a; i++)
        t.push({
          left: s[i] ?? null,
          right: l[i] ?? null
        });
      continue;
    }
    t.push({ left: null, right: r }), n++;
  }
  return t;
}
const ov = { class: "ttpr-diff-shell" }, cv = { class: "ttpr-diff-bar" }, uv = { class: "ttpr-diff-selectors" }, dv = { class: "ttpr-diff-select-wrap" }, fv = { class: "ttpr-dim" }, pv = ["value"], hv = ["value"], mv = ["title"], gv = { class: "ttpr-diff-select-wrap" }, vv = { class: "ttpr-dim" }, bv = ["value"], yv = ["value"], wv = { class: "ttpr-diff-actions" }, xv = {
  key: 0,
  class: "ttpr-diff-stat-group"
}, kv = { class: "ttpr-stat-add" }, _v = { class: "ttpr-stat-del" }, Sv = { class: "ttpr-segmented" }, Tv = {
  key: 0,
  class: "ttpr-diff-file-bar"
}, Cv = { class: "ttpr-mono" }, Ev = { class: "ttpr-diff-file-right" }, Rv = {
  key: 0,
  class: "ttpr-dim ttpr-small-text"
}, Iv = { class: "ttpr-diff-scroll" }, Mv = {
  key: 0,
  class: "ttpr-empty-state"
}, Av = {
  key: 1,
  class: "ttpr-empty-state"
}, Lv = {
  key: 2,
  class: "ttpr-empty-state"
}, $v = {
  key: 3,
  class: "ttpr-empty-state"
}, Pv = {
  key: 4,
  class: "ttpr-empty-state"
}, Ov = {
  key: 5,
  class: "ttpr-empty-state ttpr-error-text"
}, Dv = {
  key: 0,
  class: "ttpr-inline-banner is-warning"
}, Nv = {
  key: 1,
  class: "ttpr-inline-banner is-added"
}, Fv = {
  key: 2,
  class: "ttpr-inline-banner is-deleted"
}, Uv = {
  key: 3,
  class: "ttpr-inline-banner is-info"
}, Bv = {
  key: 4,
  class: "ttpr-inline-banner is-info"
}, Hv = {
  key: 5,
  class: "ttpr-empty-state"
}, zv = {
  key: 7,
  class: "ttpr-empty-state"
}, Kv = {
  key: 8,
  class: "ttpr-diff-table ttpr-diff-unified"
}, qv = {
  key: 0,
  class: "ttpr-diff-fold"
}, Wv = ["onClick"], Vv = {
  key: 1,
  class: "ttpr-diff-hunk"
}, jv = { class: "ttpr-ln" }, Gv = { class: "ttpr-ln" }, Yv = { class: "ttpr-sign" }, Qv = { class: "ttpr-code-line" }, Xv = {
  key: 9,
  class: "ttpr-diff-table ttpr-diff-split"
}, Jv = {
  key: 0,
  class: "ttpr-diff-fold"
}, Zv = ["onClick"], eb = {
  key: 1,
  class: "ttpr-diff-hunk"
}, tb = { class: "ttpr-ln" }, nb = { class: "ttpr-sign" }, rb = { class: "ttpr-code-line" }, sb = { class: "ttpr-ln" }, lb = { class: "ttpr-sign" }, ab = { class: "ttpr-code-line" }, Kc = 860, ib = /* @__PURE__ */ wt({
  __name: "DiffViewer",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = Rt(), r = /* @__PURE__ */ oe(/* @__PURE__ */ new Set()), s = /* @__PURE__ */ oe(
      typeof window < "u" ? window.innerWidth <= Kc : !1
    ), l = ye(() => t.controller.diffState.value), a = ye(() => l.value.result), i = ye(
      () => s.value ? "unified" : t.controller.diffLayout.value
    ), o = ye(
      () => l.value.basePresence === "unknown" || l.value.targetPresence === "unknown"
    ), u = ye(() => o.value ? !1 : l.value.basePresence === "absent" && l.value.targetPresence === "present" ? !0 : !l.value.baseFile && !!l.value.targetFile), d = ye(() => o.value ? !1 : l.value.basePresence === "present" && l.value.targetPresence === "absent" ? !0 : !!l.value.baseFile && !l.value.targetFile), v = ye(() => {
      const k = a.value;
      return k?.trailingNewlineChanged ? k.newEndsWithNewline && !k.oldEndsWithNewline ? n("diff.trailingNewlineAdded") : !k.newEndsWithNewline && k.oldEndsWithNewline ? n("diff.trailingNewlineRemoved") : null : null;
    }), h = ye(() => l.value.status !== "ready" || !a.value || a.value.tooLarge ? !1 : !a.value.identical || a.value.addedCount > 0 || a.value.removedCount > 0), x = ye(() => {
      const k = a.value;
      if (!k || k.tooLarge) return [];
      const A = r.value, R = i.value === "split";
      return k.segments.map((I) => {
        if (I.kind === "collapsed" && !A.has(I.id))
          return {
            kind: "collapsed",
            id: I.id,
            hiddenCount: I.hiddenCount
          };
        const K = I.kind === "hunk" ? I.rows : av(I);
        return {
          kind: "rows",
          id: I.id,
          rows: K,
          splitRows: R ? iv(K) : []
        };
      });
    });
    Wt(
      () => `${t.controller.compareBaseId.value}::${t.controller.compareTargetId.value}::${t.controller.selectedFilePath.value}`,
      () => {
        r.value = /* @__PURE__ */ new Set();
      }
    );
    function y() {
      s.value = window.innerWidth <= Kc;
    }
    xs(() => {
      typeof window < "u" && (y(), window.addEventListener("resize", y));
    }), ks(() => {
      typeof window < "u" && window.removeEventListener("resize", y);
    });
    function E(k) {
      const A = n("versions.floor", { n: k.messageIndex }), R = n("versions.swipe", { n: k.swipeIndex });
      return `${A} · ${R} (${Eo(k.stateId, 6)})`;
    }
    function L(k) {
      const A = k.target.value || null;
      t.controller.setComparePair(A, t.controller.compareTargetId.value);
    }
    function m(k) {
      const A = k.target.value || null;
      t.controller.setComparePair(t.controller.compareBaseId.value, A);
    }
    function b(k) {
      const A = new Set(r.value);
      A.add(k), r.value = A;
    }
    function p() {
      if (!a.value) return;
      const k = new Set(r.value);
      for (const A of a.value.segments)
        A.kind === "collapsed" && k.add(A.id);
      r.value = k;
    }
    const _ = ye(() => a.value ? a.value.segments.some(
      (k) => k.kind === "collapsed" && !r.value.has(k.id)
    ) : !1);
    function T(k) {
      return k === "added" ? "+" : k === "removed" ? "-" : " ";
    }
    return (k, A) => (S(), C("section", ov, [
      c("div", cv, [
        c("div", uv, [
          c("label", dv, [
            c("span", fv, g(f(n)("diff.baseLabel")), 1),
            c("select", {
              class: "ttpr-select",
              value: e.controller.compareBaseId.value ?? "",
              onChange: L
            }, [
              A[5] || (A[5] = c("option", { value: "" }, "—", -1)),
              (S(!0), C(fe, null, je(e.controller.allVersions.value, (R) => (S(), C("option", {
                key: `base-${R.id}`,
                value: R.id
              }, g(E(R)), 9, hv))), 128))
            ], 40, pv)
          ]),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn",
            title: f(n)("diff.swap"),
            onClick: A[0] || (A[0] = (R) => e.controller.swapCompareVersions())
          }, [
            de(Se, {
              name: "swap",
              size: 12
            }),
            c("span", null, g(f(n)("diff.swap")), 1)
          ], 8, mv),
          c("label", gv, [
            c("span", vv, g(f(n)("diff.targetLabel")), 1),
            c("select", {
              class: "ttpr-select",
              value: e.controller.compareTargetId.value ?? "",
              onChange: m
            }, [
              A[6] || (A[6] = c("option", { value: "" }, "—", -1)),
              (S(!0), C(fe, null, je(e.controller.allVersions.value, (R) => (S(), C("option", {
                key: `target-${R.id}`,
                value: R.id
              }, g(E(R)), 9, yv))), 128))
            ], 40, bv)
          ])
        ]),
        c("div", wv, [
          h.value && a.value ? (S(), C("span", xv, [
            c("span", kv, g(f(n)("diff.addedLines", { n: a.value.addedCount })), 1),
            c("span", _v, g(f(n)("diff.removedLines", { n: a.value.removedCount })), 1)
          ])) : te("", !0),
          c("div", Sv, [
            c("button", {
              type: "button",
              class: xe(["ttpr-seg-btn", { "is-active": i.value === "unified" }]),
              onClick: A[1] || (A[1] = (R) => e.controller.setDiffLayout("unified"))
            }, g(f(n)("diff.unified")), 3),
            s.value ? te("", !0) : (S(), C("button", {
              key: 0,
              type: "button",
              class: xe(["ttpr-seg-btn ttpr-split-toggle", { "is-active": i.value === "split" }]),
              onClick: A[2] || (A[2] = (R) => e.controller.setDiffLayout("split"))
            }, g(f(n)("diff.split")), 3))
          ]),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn",
            onClick: A[3] || (A[3] = (R) => e.controller.exitCompareMode())
          }, g(f(n)("diff.backToRead")), 1)
        ])
      ]),
      e.controller.selectedFilePath.value ? (S(), C("div", Tv, [
        c("span", Cv, g(e.controller.selectedFilePath.value), 1),
        c("div", Ev, [
          a.value && a.value.skippedCommonLines > 50 && !a.value.identical ? (S(), C("span", Rv, g(f(n)("diff.fastPathHint", { n: a.value.skippedCommonLines })), 1)) : te("", !0),
          _.value ? (S(), C("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: p
          }, g(f(n)("diff.expandAllHidden")), 1)) : te("", !0)
        ])
      ])) : te("", !0),
      c("div", Iv, [
        l.value.status === "idle" ? (S(), C("div", Mv, g(f(n)("diff.selectFile")), 1)) : l.value.status === "need_pair" ? (S(), C("div", Av, g(f(n)("diff.selectTwoVersions")), 1)) : l.value.status === "loading" ? (S(), C("div", Lv, g(f(n)("app.loading")), 1)) : l.value.status === "unavailable" ? (S(), C("div", $v, g(f(n)("diff.contentUnavailable")), 1)) : l.value.status === "both_missing" ? (S(), C("div", Pv, g(f(n)("diff.bothMissing")), 1)) : l.value.status === "error" ? (S(), C("div", Ov, g(f(n)("reader.readError", { message: l.value.errorMessage ?? "" })), 1)) : l.value.status === "ready" && a.value ? (S(), C(fe, { key: 6 }, [
          o.value ? (S(), C("div", Dv, g(f(n)("diff.unknownPresence")), 1)) : u.value ? (S(), C("div", Nv, g(f(n)("diff.fileAddedOnly")), 1)) : d.value ? (S(), C("div", Fv, g(f(n)("diff.fileDeletedOnly")), 1)) : te("", !0),
          a.value.lineEndingOnlyChanged ? (S(), C("div", Uv, g(f(n)("diff.lineEndingOnly")), 1)) : te("", !0),
          v.value ? (S(), C("div", Bv, g(v.value), 1)) : te("", !0),
          a.value.tooLarge ? (S(), C("div", Hv, [
            c("p", null, g(f(n)("diff.tooLargeNotice", {
              lines: a.value.middleLines,
              kb: Math.max(1, Math.round(a.value.middleChars / 1024))
            })), 1),
            c("button", {
              type: "button",
              class: "ttpr-btn",
              onClick: A[4] || (A[4] = (R) => e.controller.forceComputeDiff())
            }, g(f(n)("diff.diffForce")), 1)
          ])) : (u.value || d.value || o.value && (!l.value.baseFile || !l.value.targetFile) || a.value.lineEndingOnlyChanged || v.value) && x.value.length === 0 ? (S(), C(fe, { key: 6 }, [], 64)) : a.value.identical ? (S(), C("div", zv, g(f(n)("diff.identical")), 1)) : i.value === "unified" ? (S(), C("div", Kv, [
            (S(!0), C(fe, null, je(x.value, (R) => (S(), C(fe, {
              key: R.id
            }, [
              R.kind === "collapsed" ? (S(), C("div", qv, [
                c("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (I) => b(R.id)
                }, g(f(n)("diff.expandHidden", { n: R.hiddenCount })), 9, Wv)
              ])) : (S(), C("div", Vv, [
                (S(!0), C(fe, null, je(R.rows, (I, K) => (S(), C("div", {
                  key: `${R.id}-${K}`,
                  class: xe(["ttpr-diff-row", `is-${I.kind}`])
                }, [
                  c("span", jv, g(I.oldLine ?? ""), 1),
                  c("span", Gv, g(I.newLine ?? ""), 1),
                  c("span", Yv, g(T(I.kind)), 1),
                  c("span", Qv, [
                    I.inlineTokens ? (S(!0), C(fe, { key: 0 }, je(I.inlineTokens, (q, G) => (S(), C("span", {
                      key: G,
                      class: xe(q.kind !== "same" ? `ttpr-tok-${q.kind}` : "")
                    }, g(q.text), 3))), 128)) : (S(), C(fe, { key: 1 }, [
                      Dn(g(I.text), 1)
                    ], 64))
                  ])
                ], 2))), 128))
              ]))
            ], 64))), 128))
          ])) : (S(), C("div", Xv, [
            (S(!0), C(fe, null, je(x.value, (R) => (S(), C(fe, {
              key: R.id
            }, [
              R.kind === "collapsed" ? (S(), C("div", Jv, [
                c("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (I) => b(R.id)
                }, g(f(n)("diff.expandHidden", { n: R.hiddenCount })), 9, Zv)
              ])) : (S(), C("div", eb, [
                (S(!0), C(fe, null, je(R.splitRows, (I, K) => (S(), C("div", {
                  key: `${R.id}-sp-${K}`,
                  class: "ttpr-split-row"
                }, [
                  c("div", {
                    class: xe(["ttpr-split-cell", I.left ? `is-${I.left.kind}` : "is-empty"])
                  }, [
                    c("span", tb, g(I.left?.oldLine ?? ""), 1),
                    c("span", nb, g(I.left ? T(I.left.kind) : ""), 1),
                    c("span", rb, [
                      I.left?.inlineTokens ? (S(!0), C(fe, { key: 0 }, je(I.left.inlineTokens, (q, G) => (S(), C("span", {
                        key: G,
                        class: xe(q.kind !== "same" ? `ttpr-tok-${q.kind}` : "")
                      }, g(q.text), 3))), 128)) : (S(), C(fe, { key: 1 }, [
                        Dn(g(I.left?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2),
                  c("div", {
                    class: xe(["ttpr-split-cell", I.right ? `is-${I.right.kind}` : "is-empty"])
                  }, [
                    c("span", sb, g(I.right?.newLine ?? ""), 1),
                    c("span", lb, g(I.right ? T(I.right.kind) : ""), 1),
                    c("span", ab, [
                      I.right?.inlineTokens ? (S(!0), C(fe, { key: 0 }, je(I.right.inlineTokens, (q, G) => (S(), C("span", {
                        key: G,
                        class: xe(q.kind !== "same" ? `ttpr-tok-${q.kind}` : "")
                      }, g(q.text), 3))), 128)) : (S(), C(fe, { key: 1 }, [
                        Dn(g(I.right?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2)
                ]))), 128))
              ]))
            ], 64))), 128))
          ]))
        ], 64)) : te("", !0)
      ])
    ]));
  }
});
function Ro() {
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
var qr = Ro();
function hf(e) {
  qr = e;
}
var al = { exec: () => null };
function Ze(e, t = "") {
  let n = typeof e == "string" ? e : e.source;
  const r = {
    replace: (s, l) => {
      let a = typeof l == "string" ? l : l.source;
      return a = a.replace(Vt.caret, "$1"), n = n.replace(s, a), r;
    },
    getRegex: () => new RegExp(n, t)
  };
  return r;
}
var Vt = {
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
}, ob = /^(?:[ \t]*(?:\n|$))+/, cb = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, ub = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, Tl = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, db = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Io = /(?:[*+-]|\d{1,9}[.)])/, mf = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, gf = Ze(mf).replace(/bull/g, Io).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), fb = Ze(mf).replace(/bull/g, Io).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Mo = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, pb = /^[^\n]+/, Ao = /(?!\s*\])(?:\\.|[^\[\]\\])+/, hb = Ze(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Ao).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), mb = Ze(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Io).getRegex(), Fa = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Lo = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, gb = Ze(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", Lo).replace("tag", Fa).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), vf = Ze(Mo).replace("hr", Tl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Fa).getRegex(), vb = Ze(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", vf).getRegex(), $o = {
  blockquote: vb,
  code: cb,
  def: hb,
  fences: ub,
  heading: db,
  hr: Tl,
  html: gb,
  lheading: gf,
  list: mb,
  newline: ob,
  paragraph: vf,
  table: al,
  text: pb
}, qc = Ze(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", Tl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Fa).getRegex(), bb = {
  ...$o,
  lheading: fb,
  table: qc,
  paragraph: Ze(Mo).replace("hr", Tl).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", qc).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Fa).getRegex()
}, yb = {
  ...$o,
  html: Ze(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", Lo).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: al,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: Ze(Mo).replace("hr", Tl).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", gf).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, wb = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, xb = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, bf = /^( {2,}|\\)\n(?!\s*$)/, kb = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, Ua = /[\p{P}\p{S}]/u, Po = /[\s\p{P}\p{S}]/u, yf = /[^\s\p{P}\p{S}]/u, _b = Ze(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Po).getRegex(), wf = /(?!~)[\p{P}\p{S}]/u, Sb = /(?!~)[\s\p{P}\p{S}]/u, Tb = /(?:[^\s\p{P}\p{S}]|~)/u, Cb = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, xf = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Eb = Ze(xf, "u").replace(/punct/g, Ua).getRegex(), Rb = Ze(xf, "u").replace(/punct/g, wf).getRegex(), kf = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", Ib = Ze(kf, "gu").replace(/notPunctSpace/g, yf).replace(/punctSpace/g, Po).replace(/punct/g, Ua).getRegex(), Mb = Ze(kf, "gu").replace(/notPunctSpace/g, Tb).replace(/punctSpace/g, Sb).replace(/punct/g, wf).getRegex(), Ab = Ze(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, yf).replace(/punctSpace/g, Po).replace(/punct/g, Ua).getRegex(), Lb = Ze(/\\(punct)/, "gu").replace(/punct/g, Ua).getRegex(), $b = Ze(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), Pb = Ze(Lo).replace("(?:-->|$)", "-->").getRegex(), Ob = Ze(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", Pb).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), ga = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, Db = Ze(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", ga).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), _f = Ze(/^!?\[(label)\]\[(ref)\]/).replace("label", ga).replace("ref", Ao).getRegex(), Sf = Ze(/^!?\[(ref)\](?:\[\])?/).replace("ref", Ao).getRegex(), Nb = Ze("reflink|nolink(?!\\()", "g").replace("reflink", _f).replace("nolink", Sf).getRegex(), Oo = {
  _backpedal: al,
  // only used for GFM url
  anyPunctuation: Lb,
  autolink: $b,
  blockSkip: Cb,
  br: bf,
  code: xb,
  del: al,
  emStrongLDelim: Eb,
  emStrongRDelimAst: Ib,
  emStrongRDelimUnd: Ab,
  escape: wb,
  link: Db,
  nolink: Sf,
  punctuation: _b,
  reflink: _f,
  reflinkSearch: Nb,
  tag: Ob,
  text: kb,
  url: al
}, Fb = {
  ...Oo,
  link: Ze(/^!?\[(label)\]\((.*?)\)/).replace("label", ga).getRegex(),
  reflink: Ze(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", ga).getRegex()
}, Qi = {
  ...Oo,
  emStrongRDelimAst: Mb,
  emStrongLDelim: Rb,
  url: Ze(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, Ub = {
  ...Qi,
  br: Ze(bf).replace("{2,}", "*").getRegex(),
  text: Ze(Qi.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, jl = {
  normal: $o,
  gfm: bb,
  pedantic: yb
}, Ns = {
  normal: Oo,
  gfm: Qi,
  breaks: Ub,
  pedantic: Fb
}, Bb = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, Wc = (e) => Bb[e];
function En(e, t) {
  if (t) {
    if (Vt.escapeTest.test(e))
      return e.replace(Vt.escapeReplace, Wc);
  } else if (Vt.escapeTestNoEncode.test(e))
    return e.replace(Vt.escapeReplaceNoEncode, Wc);
  return e;
}
function Vc(e) {
  try {
    e = encodeURI(e).replace(Vt.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function jc(e, t) {
  const n = e.replace(Vt.findPipe, (l, a, i) => {
    let o = !1, u = a;
    for (; --u >= 0 && i[u] === "\\"; ) o = !o;
    return o ? "|" : " |";
  }), r = n.split(Vt.splitPipe);
  let s = 0;
  if (r[0].trim() || r.shift(), r.length > 0 && !r.at(-1)?.trim() && r.pop(), t)
    if (r.length > t)
      r.splice(t);
    else
      for (; r.length < t; ) r.push("");
  for (; s < r.length; s++)
    r[s] = r[s].trim().replace(Vt.slashPipe, "|");
  return r;
}
function Fs(e, t, n) {
  const r = e.length;
  if (r === 0)
    return "";
  let s = 0;
  for (; s < r && e.charAt(r - s - 1) === t; )
    s++;
  return e.slice(0, r - s);
}
function Hb(e, t) {
  if (e.indexOf(t[1]) === -1)
    return -1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    if (e[r] === "\\")
      r++;
    else if (e[r] === t[0])
      n++;
    else if (e[r] === t[1] && (n--, n < 0))
      return r;
  return n > 0 ? -2 : -1;
}
function Gc(e, t, n, r, s) {
  const l = t.href, a = t.title || null, i = e[1].replace(s.other.outputLinkReplace, "$1");
  r.state.inLink = !0;
  const o = {
    type: e[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: l,
    title: a,
    text: i,
    tokens: r.inlineTokens(i)
  };
  return r.state.inLink = !1, o;
}
function zb(e, t, n) {
  const r = e.match(n.other.indentCodeCompensation);
  if (r === null)
    return t;
  const s = r[1];
  return t.split(`
`).map((l) => {
    const a = l.match(n.other.beginningSpace);
    if (a === null)
      return l;
    const [i] = a;
    return i.length >= s.length ? l.slice(s.length) : l;
  }).join(`
`);
}
var va = class {
  options;
  rules;
  // set by the lexer
  lexer;
  // set by the lexer
  constructor(e) {
    this.options = e || qr;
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
        text: this.options.pedantic ? n : Fs(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], r = zb(n, t[3] || "", this.rules);
      return {
        type: "code",
        raw: n,
        lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
        text: r
      };
    }
  }
  heading(e) {
    const t = this.rules.block.heading.exec(e);
    if (t) {
      let n = t[2].trim();
      if (this.rules.other.endingHash.test(n)) {
        const r = Fs(n, "#");
        (this.options.pedantic || !r || this.rules.other.endingSpaceChar.test(r)) && (n = r.trim());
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
        raw: Fs(t[0], `
`)
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = Fs(t[0], `
`).split(`
`), r = "", s = "";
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
        r = r ? `${r}
${u}` : u, s = s ? `${s}
${d}` : d;
        const v = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(d, l, !0), this.lexer.state.top = v, n.length === 0)
          break;
        const h = l.at(-1);
        if (h?.type === "code")
          break;
        if (h?.type === "blockquote") {
          const x = h, y = x.raw + `
` + n.join(`
`), E = this.blockquote(y);
          l[l.length - 1] = E, r = r.substring(0, r.length - x.raw.length) + E.raw, s = s.substring(0, s.length - x.text.length) + E.text;
          break;
        } else if (h?.type === "list") {
          const x = h, y = x.raw + `
` + n.join(`
`), E = this.list(y);
          l[l.length - 1] = E, r = r.substring(0, r.length - h.raw.length) + E.raw, s = s.substring(0, s.length - x.raw.length) + E.raw, n = y.substring(l.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: r,
        tokens: l,
        text: s
      };
    }
  }
  list(e) {
    let t = this.rules.block.list.exec(e);
    if (t) {
      let n = t[1].trim();
      const r = n.length > 1, s = {
        type: "list",
        raw: "",
        ordered: r,
        start: r ? +n.slice(0, -1) : "",
        loose: !1,
        items: []
      };
      n = r ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = r ? n : "[*+-]");
      const l = this.rules.other.listItemRegex(n);
      let a = !1;
      for (; e; ) {
        let o = !1, u = "", d = "";
        if (!(t = l.exec(e)) || this.rules.block.hr.test(e))
          break;
        u = t[0], e = e.substring(u.length);
        let v = t[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (m) => " ".repeat(3 * m.length)), h = e.split(`
`, 1)[0], x = !v.trim(), y = 0;
        if (this.options.pedantic ? (y = 2, d = v.trimStart()) : x ? y = t[1].length + 1 : (y = t[2].search(this.rules.other.nonSpaceChar), y = y > 4 ? 1 : y, d = v.slice(y), y += t[1].length), x && this.rules.other.blankLine.test(h) && (u += h + `
`, e = e.substring(h.length + 1), o = !0), !o) {
          const m = this.rules.other.nextBulletRegex(y), b = this.rules.other.hrRegex(y), p = this.rules.other.fencesBeginRegex(y), _ = this.rules.other.headingBeginRegex(y), T = this.rules.other.htmlBeginRegex(y);
          for (; e; ) {
            const k = e.split(`
`, 1)[0];
            let A;
            if (h = k, this.options.pedantic ? (h = h.replace(this.rules.other.listReplaceNesting, "  "), A = h) : A = h.replace(this.rules.other.tabCharGlobal, "    "), p.test(h) || _.test(h) || T.test(h) || m.test(h) || b.test(h))
              break;
            if (A.search(this.rules.other.nonSpaceChar) >= y || !h.trim())
              d += `
` + A.slice(y);
            else {
              if (x || v.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || p.test(v) || _.test(v) || b.test(v))
                break;
              d += `
` + h;
            }
            !x && !h.trim() && (x = !0), u += k + `
`, e = e.substring(k.length + 1), v = A.slice(y);
          }
        }
        s.loose || (a ? s.loose = !0 : this.rules.other.doubleBlankLine.test(u) && (a = !0));
        let E = null, L;
        this.options.gfm && (E = this.rules.other.listIsTask.exec(d), E && (L = E[0] !== "[ ] ", d = d.replace(this.rules.other.listReplaceTask, ""))), s.items.push({
          type: "list_item",
          raw: u,
          task: !!E,
          checked: L,
          loose: !1,
          text: d,
          tokens: []
        }), s.raw += u;
      }
      const i = s.items.at(-1);
      if (i)
        i.raw = i.raw.trimEnd(), i.text = i.text.trimEnd();
      else
        return;
      s.raw = s.raw.trimEnd();
      for (let o = 0; o < s.items.length; o++)
        if (this.lexer.state.top = !1, s.items[o].tokens = this.lexer.blockTokens(s.items[o].text, []), !s.loose) {
          const u = s.items[o].tokens.filter((v) => v.type === "space"), d = u.length > 0 && u.some((v) => this.rules.other.anyLine.test(v.raw));
          s.loose = d;
        }
      if (s.loose)
        for (let o = 0; o < s.items.length; o++)
          s.items[o].loose = !0;
      return s;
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
      const n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), r = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", s = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
      return {
        type: "def",
        tag: n,
        raw: t[0],
        href: r,
        title: s
      };
    }
  }
  table(e) {
    const t = this.rules.block.table.exec(e);
    if (!t || !this.rules.other.tableDelimiter.test(t[2]))
      return;
    const n = jc(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), s = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], l = {
      type: "table",
      raw: t[0],
      header: [],
      align: [],
      rows: []
    };
    if (n.length === r.length) {
      for (const a of r)
        this.rules.other.tableAlignRight.test(a) ? l.align.push("right") : this.rules.other.tableAlignCenter.test(a) ? l.align.push("center") : this.rules.other.tableAlignLeft.test(a) ? l.align.push("left") : l.align.push(null);
      for (let a = 0; a < n.length; a++)
        l.header.push({
          text: n[a],
          tokens: this.lexer.inline(n[a]),
          header: !0,
          align: l.align[a]
        });
      for (const a of s)
        l.rows.push(jc(a, l.header.length).map((i, o) => ({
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
        const l = Fs(n.slice(0, -1), "\\");
        if ((n.length - l.length) % 2 === 0)
          return;
      } else {
        const l = Hb(t[2], "()");
        if (l === -2)
          return;
        if (l > -1) {
          const i = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + l;
          t[2] = t[2].substring(0, l), t[0] = t[0].substring(0, i).trim(), t[3] = "";
        }
      }
      let r = t[2], s = "";
      if (this.options.pedantic) {
        const l = this.rules.other.pedanticHrefTitle.exec(r);
        l && (r = l[1], s = l[3]);
      } else
        s = t[3] ? t[3].slice(1, -1) : "";
      return r = r.trim(), this.rules.other.startAngleBracket.test(r) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? r = r.slice(1) : r = r.slice(1, -1)), Gc(t, {
        href: r && r.replace(this.rules.inline.anyPunctuation, "$1"),
        title: s && s.replace(this.rules.inline.anyPunctuation, "$1")
      }, t[0], this.lexer, this.rules);
    }
  }
  reflink(e, t) {
    let n;
    if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
      const r = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "), s = t[r.toLowerCase()];
      if (!s) {
        const l = n[0].charAt(0);
        return {
          type: "text",
          raw: l,
          text: l
        };
      }
      return Gc(n, s, n[0], this.lexer, this.rules);
    }
  }
  emStrong(e, t, n = "") {
    let r = this.rules.inline.emStrongLDelim.exec(e);
    if (!r || r[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
    if (!(r[1] || r[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      const l = [...r[0]].length - 1;
      let a, i, o = l, u = 0;
      const d = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (d.lastIndex = 0, t = t.slice(-1 * e.length + l); (r = d.exec(t)) != null; ) {
        if (a = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !a) continue;
        if (i = [...a].length, r[3] || r[4]) {
          o += i;
          continue;
        } else if ((r[5] || r[6]) && l % 3 && !((l + i) % 3)) {
          u += i;
          continue;
        }
        if (o -= i, o > 0) continue;
        i = Math.min(i, i + o + u);
        const v = [...r[0]][0].length, h = e.slice(0, l + r.index + v + i);
        if (Math.min(l, i) % 2) {
          const y = h.slice(1, -1);
          return {
            type: "em",
            raw: h,
            text: y,
            tokens: this.lexer.inlineTokens(y)
          };
        }
        const x = h.slice(2, -2);
        return {
          type: "strong",
          raw: h,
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
      const r = this.rules.other.nonSpaceChar.test(n), s = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
      return r && s && (n = n.substring(1, n.length - 1)), {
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
      let n, r;
      return t[2] === "@" ? (n = t[1], r = "mailto:" + n) : (n = t[1], r = n), {
        type: "link",
        raw: t[0],
        text: n,
        href: r,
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
      let n, r;
      if (t[2] === "@")
        n = t[0], r = "mailto:" + n;
      else {
        let s;
        do
          s = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
        while (s !== t[0]);
        n = t[0], t[1] === "www." ? r = "http://" + t[0] : r = t[0];
      }
      return {
        type: "link",
        raw: t[0],
        text: n,
        href: r,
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
}, Zn = class Xi {
  tokens;
  options;
  state;
  tokenizer;
  inlineQueue;
  constructor(t) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || qr, this.options.tokenizer = this.options.tokenizer || new va(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: Vt,
      block: jl.normal,
      inline: Ns.normal
    };
    this.options.pedantic ? (n.block = jl.pedantic, n.inline = Ns.pedantic) : this.options.gfm && (n.block = jl.gfm, this.options.breaks ? n.inline = Ns.breaks : n.inline = Ns.gfm), this.tokenizer.rules = n;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: jl,
      inline: Ns
    };
  }
  /**
   * Static Lex Method
   */
  static lex(t, n) {
    return new Xi(n).lex(t);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(t, n) {
    return new Xi(n).inlineTokens(t);
  }
  /**
   * Preprocessing
   */
  lex(t) {
    t = t.replace(Vt.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let n = 0; n < this.inlineQueue.length; n++) {
      const r = this.inlineQueue[n];
      this.inlineTokens(r.src, r.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, n = [], r = !1) {
    for (this.options.pedantic && (t = t.replace(Vt.tabCharGlobal, "    ").replace(Vt.spaceLine, "")); t; ) {
      let s;
      if (this.options.extensions?.block?.some((a) => (s = a.call({ lexer: this }, t, n)) ? (t = t.substring(s.raw.length), n.push(s), !0) : !1))
        continue;
      if (s = this.tokenizer.space(t)) {
        t = t.substring(s.raw.length);
        const a = n.at(-1);
        s.raw.length === 1 && a !== void 0 ? a.raw += `
` : n.push(s);
        continue;
      }
      if (s = this.tokenizer.code(t)) {
        t = t.substring(s.raw.length);
        const a = n.at(-1);
        a?.type === "paragraph" || a?.type === "text" ? (a.raw += `
` + s.raw, a.text += `
` + s.text, this.inlineQueue.at(-1).src = a.text) : n.push(s);
        continue;
      }
      if (s = this.tokenizer.fences(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.heading(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.hr(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.blockquote(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.list(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.html(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.def(t)) {
        t = t.substring(s.raw.length);
        const a = n.at(-1);
        a?.type === "paragraph" || a?.type === "text" ? (a.raw += `
` + s.raw, a.text += `
` + s.raw, this.inlineQueue.at(-1).src = a.text) : this.tokens.links[s.tag] || (this.tokens.links[s.tag] = {
          href: s.href,
          title: s.title
        });
        continue;
      }
      if (s = this.tokenizer.table(t)) {
        t = t.substring(s.raw.length), n.push(s);
        continue;
      }
      if (s = this.tokenizer.lheading(t)) {
        t = t.substring(s.raw.length), n.push(s);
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
      if (this.state.top && (s = this.tokenizer.paragraph(l))) {
        const a = n.at(-1);
        r && a?.type === "paragraph" ? (a.raw += `
` + s.raw, a.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : n.push(s), r = l.length !== t.length, t = t.substring(s.raw.length);
        continue;
      }
      if (s = this.tokenizer.text(t)) {
        t = t.substring(s.raw.length);
        const a = n.at(-1);
        a?.type === "text" ? (a.raw += `
` + s.raw, a.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : n.push(s);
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
    let r = t, s = null;
    if (this.tokens.links) {
      const i = Object.keys(this.tokens.links);
      if (i.length > 0)
        for (; (s = this.tokenizer.rules.inline.reflinkSearch.exec(r)) != null; )
          i.includes(s[0].slice(s[0].lastIndexOf("[") + 1, -1)) && (r = r.slice(0, s.index) + "[" + "a".repeat(s[0].length - 2) + "]" + r.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (s = this.tokenizer.rules.inline.anyPunctuation.exec(r)) != null; )
      r = r.slice(0, s.index) + "++" + r.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    for (; (s = this.tokenizer.rules.inline.blockSkip.exec(r)) != null; )
      r = r.slice(0, s.index) + "[" + "a".repeat(s[0].length - 2) + "]" + r.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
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
      if (i = this.tokenizer.emStrong(t, r, a)) {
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
        let v;
        this.options.extensions.startInline.forEach((h) => {
          v = h.call({ lexer: this }, d), typeof v == "number" && v >= 0 && (u = Math.min(u, v));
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
}, ba = class {
  options;
  parser;
  // set by the parser
  constructor(e) {
    this.options = e || qr;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    const r = (t || "").match(Vt.notSpaceStart)?.[0], s = e.replace(Vt.endingNewline, "") + `
`;
    return r ? '<pre><code class="language-' + En(r) + '">' + (n ? s : En(s, !0)) + `</code></pre>
` : "<pre><code>" + (n ? s : En(s, !0)) + `</code></pre>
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
    let r = "";
    for (let a = 0; a < e.items.length; a++) {
      const i = e.items[a];
      r += this.listitem(i);
    }
    const s = t ? "ol" : "ul", l = t && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + s + l + `>
` + r + "</" + s + `>
`;
  }
  listitem(e) {
    let t = "";
    if (e.task) {
      const n = this.checkbox({ checked: !!e.checked });
      e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + En(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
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
    for (let s = 0; s < e.header.length; s++)
      n += this.tablecell(e.header[s]);
    t += this.tablerow({ text: n });
    let r = "";
    for (let s = 0; s < e.rows.length; s++) {
      const l = e.rows[s];
      n = "";
      for (let a = 0; a < l.length; a++)
        n += this.tablecell(l[a]);
      r += this.tablerow({ text: n });
    }
    return r && (r = `<tbody>${r}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + r + `</table>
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
    return `<code>${En(e, !0)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: t, tokens: n }) {
    const r = this.parser.parseInline(n), s = Vc(e);
    if (s === null)
      return r;
    e = s;
    let l = '<a href="' + e + '"';
    return t && (l += ' title="' + En(t) + '"'), l += ">" + r + "</a>", l;
  }
  image({ href: e, title: t, text: n, tokens: r }) {
    r && (n = this.parser.parseInline(r, this.parser.textRenderer));
    const s = Vc(e);
    if (s === null)
      return En(n);
    e = s;
    let l = `<img src="${e}" alt="${n}"`;
    return t && (l += ` title="${En(t)}"`), l += ">", l;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : En(e.text);
  }
}, Do = class {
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
}, er = class Ji {
  options;
  renderer;
  textRenderer;
  constructor(t) {
    this.options = t || qr, this.options.renderer = this.options.renderer || new ba(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Do();
  }
  /**
   * Static Parse Method
   */
  static parse(t, n) {
    return new Ji(n).parse(t);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(t, n) {
    return new Ji(n).parseInline(t);
  }
  /**
   * Parse Loop
   */
  parse(t, n = !0) {
    let r = "";
    for (let s = 0; s < t.length; s++) {
      const l = t[s];
      if (this.options.extensions?.renderers?.[l.type]) {
        const i = l, o = this.options.extensions.renderers[i.type].call({ parser: this }, i);
        if (o !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(i.type)) {
          r += o || "";
          continue;
        }
      }
      const a = l;
      switch (a.type) {
        case "space": {
          r += this.renderer.space(a);
          continue;
        }
        case "hr": {
          r += this.renderer.hr(a);
          continue;
        }
        case "heading": {
          r += this.renderer.heading(a);
          continue;
        }
        case "code": {
          r += this.renderer.code(a);
          continue;
        }
        case "table": {
          r += this.renderer.table(a);
          continue;
        }
        case "blockquote": {
          r += this.renderer.blockquote(a);
          continue;
        }
        case "list": {
          r += this.renderer.list(a);
          continue;
        }
        case "html": {
          r += this.renderer.html(a);
          continue;
        }
        case "paragraph": {
          r += this.renderer.paragraph(a);
          continue;
        }
        case "text": {
          let i = a, o = this.renderer.text(i);
          for (; s + 1 < t.length && t[s + 1].type === "text"; )
            i = t[++s], o += `
` + this.renderer.text(i);
          n ? r += this.renderer.paragraph({
            type: "paragraph",
            raw: o,
            text: o,
            tokens: [{ type: "text", raw: o, text: o, escaped: !0 }]
          }) : r += o;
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
    return r;
  }
  /**
   * Parse Inline Tokens
   */
  parseInline(t, n = this.renderer) {
    let r = "";
    for (let s = 0; s < t.length; s++) {
      const l = t[s];
      if (this.options.extensions?.renderers?.[l.type]) {
        const i = this.options.extensions.renderers[l.type].call({ parser: this }, l);
        if (i !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(l.type)) {
          r += i || "";
          continue;
        }
      }
      const a = l;
      switch (a.type) {
        case "escape": {
          r += n.text(a);
          break;
        }
        case "html": {
          r += n.html(a);
          break;
        }
        case "link": {
          r += n.link(a);
          break;
        }
        case "image": {
          r += n.image(a);
          break;
        }
        case "strong": {
          r += n.strong(a);
          break;
        }
        case "em": {
          r += n.em(a);
          break;
        }
        case "codespan": {
          r += n.codespan(a);
          break;
        }
        case "br": {
          r += n.br(a);
          break;
        }
        case "del": {
          r += n.del(a);
          break;
        }
        case "text": {
          r += n.text(a);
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
    return r;
  }
}, na = class {
  options;
  block;
  constructor(e) {
    this.options = e || qr;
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
    return this.block ? Zn.lex : Zn.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? er.parse : er.parseInline;
  }
}, No = class {
  defaults = Ro();
  options = this.setOptions;
  parse = this.parseMarkdown(!0);
  parseInline = this.parseMarkdown(!1);
  Parser = er;
  Renderer = ba;
  TextRenderer = Do;
  Lexer = Zn;
  Tokenizer = va;
  Hooks = na;
  constructor(...e) {
    this.use(...e);
  }
  /**
   * Run callback for every token
   */
  walkTokens(e, t) {
    let n = [];
    for (const r of e)
      switch (n = n.concat(t.call(this, r)), r.type) {
        case "table": {
          const s = r;
          for (const l of s.header)
            n = n.concat(this.walkTokens(l.tokens, t));
          for (const l of s.rows)
            for (const a of l)
              n = n.concat(this.walkTokens(a.tokens, t));
          break;
        }
        case "list": {
          const s = r;
          n = n.concat(this.walkTokens(s.items, t));
          break;
        }
        default: {
          const s = r;
          this.defaults.extensions?.childTokens?.[s.type] ? this.defaults.extensions.childTokens[s.type].forEach((l) => {
            const a = s[l].flat(1 / 0);
            n = n.concat(this.walkTokens(a, t));
          }) : s.tokens && (n = n.concat(this.walkTokens(s.tokens, t)));
        }
      }
    return n;
  }
  use(...e) {
    const t = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return e.forEach((n) => {
      const r = { ...n };
      if (r.async = this.defaults.async || r.async || !1, n.extensions && (n.extensions.forEach((s) => {
        if (!s.name)
          throw new Error("extension name required");
        if ("renderer" in s) {
          const l = t.renderers[s.name];
          l ? t.renderers[s.name] = function(...a) {
            let i = s.renderer.apply(this, a);
            return i === !1 && (i = l.apply(this, a)), i;
          } : t.renderers[s.name] = s.renderer;
        }
        if ("tokenizer" in s) {
          if (!s.level || s.level !== "block" && s.level !== "inline")
            throw new Error("extension level must be 'block' or 'inline'");
          const l = t[s.level];
          l ? l.unshift(s.tokenizer) : t[s.level] = [s.tokenizer], s.start && (s.level === "block" ? t.startBlock ? t.startBlock.push(s.start) : t.startBlock = [s.start] : s.level === "inline" && (t.startInline ? t.startInline.push(s.start) : t.startInline = [s.start]));
        }
        "childTokens" in s && s.childTokens && (t.childTokens[s.name] = s.childTokens);
      }), r.extensions = t), n.renderer) {
        const s = this.defaults.renderer || new ba(this.defaults);
        for (const l in n.renderer) {
          if (!(l in s))
            throw new Error(`renderer '${l}' does not exist`);
          if (["options", "parser"].includes(l))
            continue;
          const a = l, i = n.renderer[a], o = s[a];
          s[a] = (...u) => {
            let d = i.apply(s, u);
            return d === !1 && (d = o.apply(s, u)), d || "";
          };
        }
        r.renderer = s;
      }
      if (n.tokenizer) {
        const s = this.defaults.tokenizer || new va(this.defaults);
        for (const l in n.tokenizer) {
          if (!(l in s))
            throw new Error(`tokenizer '${l}' does not exist`);
          if (["options", "rules", "lexer"].includes(l))
            continue;
          const a = l, i = n.tokenizer[a], o = s[a];
          s[a] = (...u) => {
            let d = i.apply(s, u);
            return d === !1 && (d = o.apply(s, u)), d;
          };
        }
        r.tokenizer = s;
      }
      if (n.hooks) {
        const s = this.defaults.hooks || new na();
        for (const l in n.hooks) {
          if (!(l in s))
            throw new Error(`hook '${l}' does not exist`);
          if (["options", "block"].includes(l))
            continue;
          const a = l, i = n.hooks[a], o = s[a];
          na.passThroughHooks.has(l) ? s[a] = (u) => {
            if (this.defaults.async)
              return Promise.resolve(i.call(s, u)).then((v) => o.call(s, v));
            const d = i.call(s, u);
            return o.call(s, d);
          } : s[a] = (...u) => {
            let d = i.apply(s, u);
            return d === !1 && (d = o.apply(s, u)), d;
          };
        }
        r.hooks = s;
      }
      if (n.walkTokens) {
        const s = this.defaults.walkTokens, l = n.walkTokens;
        r.walkTokens = function(a) {
          let i = [];
          return i.push(l.call(this, a)), s && (i = i.concat(s.call(this, a))), i;
        };
      }
      this.defaults = { ...this.defaults, ...r };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t) {
    return Zn.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return er.parse(e, t ?? this.defaults);
  }
  parseMarkdown(e) {
    return (n, r) => {
      const s = { ...r }, l = { ...this.defaults, ...s }, a = this.onError(!!l.silent, !!l.async);
      if (this.defaults.async === !0 && s.async === !1)
        return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof n > "u" || n === null)
        return a(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string")
        return a(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      l.hooks && (l.hooks.options = l, l.hooks.block = e);
      const i = l.hooks ? l.hooks.provideLexer() : e ? Zn.lex : Zn.lexInline, o = l.hooks ? l.hooks.provideParser() : e ? er.parse : er.parseInline;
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
        const r = "<p>An error occurred:</p><pre>" + En(n.message + "", !0) + "</pre>";
        return t ? Promise.resolve(r) : r;
      }
      if (t)
        return Promise.reject(n);
      throw n;
    };
  }
}, Hr = new No();
function nt(e, t) {
  return Hr.parse(e, t);
}
nt.options = nt.setOptions = function(e) {
  return Hr.setOptions(e), nt.defaults = Hr.defaults, hf(nt.defaults), nt;
};
nt.getDefaults = Ro;
nt.defaults = qr;
nt.use = function(...e) {
  return Hr.use(...e), nt.defaults = Hr.defaults, hf(nt.defaults), nt;
};
nt.walkTokens = function(e, t) {
  return Hr.walkTokens(e, t);
};
nt.parseInline = Hr.parseInline;
nt.Parser = er;
nt.parser = er.parse;
nt.Renderer = ba;
nt.TextRenderer = Do;
nt.Lexer = Zn;
nt.lexer = Zn.lex;
nt.Tokenizer = va;
nt.Hooks = na;
nt.parse = nt;
nt.options;
nt.setOptions;
nt.use;
nt.walkTokens;
nt.parseInline;
er.parse;
Zn.lex;
function Fo(e) {
  return typeof e != "string" || /[\u0000-\u001f\u007f-\u009f]/.test(e) ? "" : e.trim().replaceAll("\\", "/").replace(/\/+/g, "/").replace(/^(?:\.\/|\/)+/, "");
}
function an(e) {
  const t = Fo(e);
  return t.startsWith("persist/") ? t.split("/").some((r) => !r || r === "." || r === "..") ? null : t : null;
}
function Tf(e) {
  return an(Fo(e).replace(/\/$/, ""));
}
function Kb(e) {
  const t = Fo(e);
  return !t || t === "persist" || /^[a-z]:\//i.test(t) ? null : an(t.startsWith("persist/") ? t : "persist/" + t);
}
function ws(e) {
  return typeof e == "string" && !!e.trim();
}
function Uo(e) {
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0;
}
function* Zi(e) {
  for (let t = e.lastIndexOf("/"); t > 7; t = e.lastIndexOf("/", t - 1))
    yield e.slice(0, t);
}
function Bo(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return { ok: !1, reason: "invalid_json" };
  }
  if (!t || !Array.isArray(t.files) || t.baseStateId !== null && !ws(t.baseStateId) || t.directories !== void 0 && !Array.isArray(t.directories))
    return { ok: !1, reason: "invalid_snapshot" };
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
  for (const s of t.directories ?? []) {
    const l = Tf(s);
    if (!l) return { ok: !1, reason: "invalid_directory" };
    r.add(l);
  }
  for (const s of t.files) {
    const l = an(s?.path);
    if (!l || !ws(s.sha256) || !Uo(s.bytes))
      return { ok: !1, reason: "invalid_file" };
    if (n.has(l) || r.has(l)) return { ok: !1, reason: "duplicate_path" };
    n.set(l, { path: l, sha256: s.sha256.trim(), bytes: s.bytes });
  }
  for (const s of [...n.keys(), ...r])
    for (const l of Zi(s))
      if (n.has(l)) return { ok: !1, reason: "file_as_directory" };
  return { ok: !0, snapshot: { baseStateId: t.baseStateId, files: [...n.values()], directories: [...r] } };
}
function qb(e) {
  if (!ws(e)) return null;
  const t = e.trim().toLowerCase().replaceAll("-", "_");
  return ["added", "add", "created"].includes(t) ? "added" : ["modified", "modify", "updated"].includes(t) ? "modified" : ["deleted", "delete", "removed"].includes(t) ? "deleted" : t === "directory_added" || t === "directoryadded" ? "directory_added" : t === "directory_deleted" || t === "directorydeleted" ? "directory_deleted" : null;
}
function Ho(e) {
  if (!Array.isArray(e)) return null;
  const t = [];
  for (const n of e) {
    const r = qb(n?.kind ?? n?.type);
    if (!r) return null;
    const s = r.startsWith("directory_") ? Tf(n.path) : an(n.path);
    if (!s) return null;
    const l = { kind: r, path: s };
    ws(n.sha256) && (l.sha256 = n.sha256.trim()), Uo(n.bytes) && (l.bytes = n.bytes), t.push(l);
  }
  return t;
}
function Yc(e, t) {
  let n = null, r = null;
  for (const s of e) {
    if (s.type !== "persistent_changes_committed" || !Uo(s.seq)) continue;
    const { stateId: l, baseStateId: a, changes: i } = s.payload ?? {};
    if (!ws(l) || a != null && !ws(a)) continue;
    const o = Ho(i);
    if (!o) continue;
    const u = { seq: s.seq, stateId: l, baseStateId: a ?? null, changes: o };
    (!r || s.seq > r.seq) && (r = u), l === t && (!n || s.seq > n.seq) && (n = u);
  }
  return { target: n, latest: r };
}
function Cf(e, t) {
  const n = new Map(e.files), r = new Set(e.directories);
  for (const l of [...n.keys(), ...r])
    for (const a of Zi(l)) r.add(a);
  function s(l) {
    if (!r.delete(l)) return;
    const a = l + "/";
    for (const i of n.keys()) i.startsWith(a) && n.delete(i);
    for (const i of r) i.startsWith(a) && r.delete(i);
  }
  for (const { path: l, kind: a, sha256: i, bytes: o } of t)
    if (a === "directory_deleted")
      s(l);
    else if (a === "deleted")
      n.delete(l);
    else {
      for (const u of Zi(l))
        n.delete(u), r.add(u);
      a === "directory_added" ? (n.delete(l), r.add(l)) : (s(l), n.set(l, { sha256: i, bytes: o }));
    }
  return { files: n, directories: r };
}
const Wb = /* @__PURE__ */ new Set([
  "workspace.read_file",
  "builtin:workspace.read_file",
  "workspace.write_file",
  "builtin:workspace.write_file",
  "workspace.apply_patch",
  "builtin:workspace.apply_patch",
  "workspace.commit",
  "builtin:workspace.commit"
]);
function zo(e, t) {
  let n = e.lastIndexOf("/");
  for (; n > 7; )
    t.add(e.slice(0, n)), n = e.lastIndexOf("/", n - 1);
}
function Vb(e) {
  const t = /* @__PURE__ */ new Set();
  for (const { payload: r, type: s } of e)
    if (r) {
      if (s === "workspace_file_written" || s === "workspace_patch_applied") {
        const l = an(String(r.path ?? ""));
        l && t.add(l);
      } else if (s === "tool_call_completed" && Wb.has(String(r.name ?? r.toolId)) && Array.isArray(r.resourceRefs))
        for (const l of r.resourceRefs) {
          const a = an(l);
          a && t.add(a);
        }
    }
  const n = /* @__PURE__ */ new Set();
  for (const r of t) zo(r, n);
  return [...t].filter((r) => !n.has(r)).map((r) => ({ kind: "added", path: r }));
}
function jb(e = "Operation aborted") {
  const t = new Error(e);
  return t.name = "AbortError", t;
}
function Ln(e) {
  if (e?.aborted)
    throw jb();
}
async function Gb(e, t, n, r) {
  Ln(r);
  const s = [], { runId: l, stateId: a } = e;
  try {
    if (t.readRunEvents) {
      let E = Number.MAX_SAFE_INTEGER;
      for (let L = 0; L < 4; L++) {
        Ln(r);
        const m = await t.readRunEvents({ runId: l, beforeSeq: E, limit: 500 });
        if (Ln(r), s.push(...m.events), Yc(m.events, a).target || m.events.length < 500) break;
        if (m.minSeq === null || m.minSeq >= E || L === 3) {
          n.add("history_truncated");
          break;
        }
        E = m.minSeq;
      }
    } else t.getRunEvents && (s.push(...await t.getRunEvents(l)), Ln(r));
  } catch (E) {
    if (r?.aborted || E instanceof Error && E.name === "AbortError")
      throw E;
    n.add("missing_events");
  }
  const { target: i, latest: o } = Yc(s, a), u = s.filter((E) => E.type === "persistent_changes_committed").sort((E, L) => L.seq - E.seq), d = u[0], v = d?.payload?.stateId ?? o?.stateId, h = typeof v == "string" && v !== a;
  let x = i;
  const y = u.find((E) => E.payload?.stateId === a);
  if (y && y.seq !== i?.seq)
    x = null, n.add("invalid_commit");
  else if (x && y?.payload?.baseStateId === void 0)
    n.add("legacy_metadata"), x.baseStateId = e.baseStateId;
  else if (!x && d && !o && d.payload?.stateId === void 0) {
    const E = Ho(d.payload?.changes);
    E && (n.add("legacy_metadata"), x = { seq: d.seq, stateId: a, baseStateId: e.baseStateId, changes: E });
  }
  return !x && !h && n.add(d ? "invalid_commit" : "missing_events"), { commit: x, mismatch: h, changes: x?.changes ?? (h ? [] : Vb(s)) };
}
async function Yb(e, t) {
  if (t.readSnapshot) return t.readSnapshot(e);
  const n = await t.readWorkspaceFile(e, "input/persist_snapshot.json");
  if (!n) return null;
  const r = Bo(n.text);
  return r.ok ? r.snapshot : null;
}
function ra(e) {
  return e.slice(e.lastIndexOf("/") + 1);
}
async function Ef(e, t, n, r = [], s) {
  Ln(s);
  const l = Co(t), a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), o = [];
  let u = { files: /* @__PURE__ */ new Map(), directories: /* @__PURE__ */ new Set() }, d = e, v = !1;
  for (; ; ) {
    if (Ln(s), a.has(d.id)) {
      i.add("cycle");
      break;
    }
    if (a.add(d.id), d !== e) {
      const A = n.getCachedManifest?.(d.id);
      if (A && !A.mayBeIncomplete && A.stateId === d.stateId) {
        for (const R of A.files)
          !R.deletedInTarget && R.source !== "manual" && u.files.set(R.path, R);
        v = !0;
        break;
      }
    }
    const _ = await Gb(d, n, i, s);
    Ln(s), o.push(_);
    const T = _.commit ? _.commit.baseStateId : d.baseStateId;
    if (T === null) {
      v = !0;
      break;
    }
    const k = ll({ ...d, baseStateId: T }, t, l);
    if (!k) {
      const A = T !== d.stateId && l.get(T)?.some((R) => a.has(R.id));
      i.add(A ? "cycle" : "missing_ancestor");
      break;
    }
    d = k;
  }
  Ln(s);
  const h = o[0];
  h.mismatch && i.add("state_mismatch");
  let x = v && o.every((_) => _.commit) ? "replay" : "partial";
  if (x === "partial" && h.commit && !i.has("cycle") && h.commit.baseStateId !== null) {
    Ln(s);
    const _ = await Yb(e.runId, n).catch(() => null);
    Ln(s), _ && _.baseStateId === h.commit.baseStateId && (u = { files: new Map(_.files.map((T) => [T.path, T])), directories: new Set(_.directories) }, x = "snapshot");
  }
  const y = /* @__PURE__ */ new Set(), E = [];
  if (x !== "snapshot")
    for (let _ = o.length - 1; _ >= 0; _--) {
      const T = o[_];
      for (const k of T.changes)
        T.commit ? y.delete(k.path) : y.add(k.path), E.push(k);
    }
  const L = Cf(u, x === "snapshot" ? h.changes : E), m = /* @__PURE__ */ new Map();
  if (h.commit)
    for (const { path: _, kind: T } of h.changes)
      (T === "added" || T === "modified" || T === "deleted") && m.set(_, T);
  const b = [];
  for (const [_, { sha256: T, bytes: k }] of L.files) {
    const A = x === "snapshot" && !m.has(_) ? "snapshot" : "replay";
    b.push({
      path: _,
      name: ra(_),
      sha256: T,
      bytes: k,
      deletedInTarget: !1,
      changeKind: m.get(_) ?? "unchanged",
      source: y.has(_) ? "events" : A
    });
  }
  for (const [_, T] of m) {
    if (T !== "deleted" || L.files.has(_) || L.directories.has(_)) continue;
    const k = /* @__PURE__ */ new Set();
    zo(_, k), ![...k].some((A) => L.files.has(A)) && b.push({ path: _, name: ra(_), changeKind: T, deletedInTarget: !0, source: "replay" });
  }
  for (const _ of new Set(r)) {
    const T = an(_);
    if (!T || L.directories.has(T)) continue;
    const k = b.find((A) => A.path === T);
    k?.source === "events" && (k.source = "manual"), !k && b.push({ path: T, name: ra(T), changeKind: "unchanged", deletedInTarget: !1, source: "manual" });
  }
  b.sort((_, T) => _.path.localeCompare(T.path));
  const p = new Set(b.map((_) => _.source));
  return h.commit && p.add("replay"), x === "snapshot" && p.add("snapshot"), {
    versionId: e.id,
    runId: e.runId,
    stateId: e.stateId,
    baseStateId: h.commit ? h.commit.baseStateId : e.baseStateId,
    source: x,
    issues: [...i],
    stateMismatch: h.mismatch,
    mayBeIncomplete: x === "partial",
    files: b,
    byPath: new Map(b.map((_) => [_.path, _])),
    sourcesUsed: [...p]
  };
}
function ya(e, t) {
  const n = e.byPath.get(t);
  return n?.deletedInTarget ? "absent" : n?.source === "events" ? "unknown" : n ? "present" : e.mayBeIncomplete ? "unknown" : "absent";
}
function Qb(e, t, n) {
  const r = /* @__PURE__ */ new Set();
  for (const s of [...e.files, ...t.files])
    s.deletedInTarget || r.add(s.path);
  return [...r].sort((s, l) => s.localeCompare(l)).map((s) => {
    const l = ya(e, s), a = ya(t, s), i = l === "present", o = a === "present";
    let u = "unknown";
    if (l === "absent" && o && (u = "added"), a === "absent" && i && (u = "deleted"), i && o) {
      const d = e.byPath.get(s)?.sha256, v = t.byPath.get(s)?.sha256;
      d && v && (u = d === v ? "unchanged" : "modified");
    }
    return { path: s, name: ra(s), status: u, inBase: i, inTarget: o, basePresence: l, targetPresence: a };
  });
}
function Xb(e, t, n = !1) {
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  for (const u of e)
    zo(u.path, s);
  const l = e.filter((u) => {
    if (s.has(u.path)) return !1;
    const d = u.changeKind;
    return n ? d !== "unchanged" : !0;
  });
  function a(u, d, v) {
    let h = u.get(v);
    return (!h || h.kind !== "directory") && (h = {
      path: d,
      name: v,
      kind: "directory",
      children: [],
      changedDescendants: 0
    }, u.set(v, h)), h;
  }
  const i = /* @__PURE__ */ new WeakMap();
  for (const u of l) {
    const v = (u.path.startsWith("persist/") ? u.path.slice(8) : u.path).split("/");
    let h = r, x = "persist";
    for (let y = 0; y < v.length; y++) {
      const E = v[y];
      if (x = `${x}/${E}`, y === v.length - 1) {
        const m = u.changeKind;
        h.set(E, {
          path: u.path,
          name: E,
          kind: "file",
          children: [],
          entry: u,
          diffKind: m,
          changedDescendants: m !== "unchanged" ? 1 : 0
        });
      } else {
        const m = a(h, x, E);
        let b = i.get(m);
        b || (b = /* @__PURE__ */ new Map(), i.set(m, b)), h = b;
      }
    }
  }
  function o(u) {
    const d = [...u.values()];
    for (const v of d)
      if (v.kind === "directory") {
        const h = i.get(v);
        v.children = h ? o(h) : [], v.changedDescendants = v.children.reduce((x, y) => x + y.changedDescendants, 0);
      }
    return d.sort((v, h) => v.kind !== h.kind ? v.kind === "directory" ? -1 : 1 : v.name.localeCompare(h.name)), d;
  }
  return o(r);
}
function Jb(e, t) {
  const n = e.filter((s) => !s.deletedInTarget);
  if (t && n.some((s) => s.path === t))
    return t;
  for (const s of ["persist/index.md", "persist/state.md", "persist/summaries.md"])
    if (n.some((l) => l.path === s))
      return s;
  const r = n.find((s) => s.path.toLowerCase().endsWith(".md"));
  return r ? r.path : n[0]?.path ?? e[0]?.path ?? null;
}
const Rf = 400, If = 28e3, Pr = 220, Zb = 140, ey = 24e3, ty = 14e3, ny = new TextEncoder(), ry = {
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
function Ko(e) {
  const t = e.toLowerCase();
  return t.endsWith(".md") || t.endsWith(".markdown") || t.endsWith(".mdx");
}
function Mf(e) {
  const t = e.lastIndexOf(".");
  if (t < 0) return "plaintext";
  const n = e.slice(t + 1).toLowerCase();
  return ry[n] ?? "plaintext";
}
function pi(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function Af(e) {
  const n = (e.startsWith("\uFEFF") ? e.slice(1) : e).replace(/\r\n?/g, `
`), r = n.match(/^---[ \t]*\n/);
  if (!r)
    return { frontmatter: null, body: n };
  const s = n.slice(r[0].length), l = s.match(/^---[ \t]*(?:\n|$)/m);
  if (!l || l.index === void 0)
    return { frontmatter: null, body: n };
  const a = s.slice(0, l.index).trim(), i = s.slice(l.index + l[0].length);
  return {
    frontmatter: a || null,
    body: i
  };
}
function Lf(e, t) {
  const n = (t ?? "").trim();
  if (!n || /[\u0000-\u001f]/.test(n))
    return { kind: "blocked", target: n };
  if (n.startsWith("#"))
    return { kind: "anchor", target: pi(n.slice(1)) };
  if (n.startsWith("//") || n.startsWith("\\\\"))
    return { kind: "blocked", target: n };
  if (/^https?:\/\//i.test(n))
    return { kind: "external", target: n };
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n))
    return { kind: "blocked", target: n };
  const r = n.indexOf("#"), s = r >= 0 ? n.slice(0, r) : n, l = r >= 0 ? n.slice(r + 1) : "", a = l ? pi(l) : void 0, i = s.indexOf("?"), o = i >= 0 ? s.slice(0, i) : s;
  if (!o)
    return { kind: "blocked", target: n };
  const u = pi(o);
  if (u.startsWith("//") || u.startsWith("\\\\"))
    return { kind: "blocked", target: n };
  const d = e.replaceAll("\\", "/"), v = d.includes("/") ? d.slice(0, d.lastIndexOf("/")) : "persist", x = (u.startsWith("/") ? u.slice(1) : u.startsWith("persist/") ? u : `${v}/${u}`).replaceAll("\\", "/").split("/"), y = [];
  for (const L of x)
    if (!(!L || L === "."))
      if (L === "..") {
        if (y.length <= 1)
          return { kind: "blocked", target: n };
        y.pop();
      } else
        y.push(L);
  const E = an(y.join("/"));
  return E ? a ? { kind: "internal", target: E, fragment: a } : { kind: "internal", target: E } : { kind: "blocked", target: n };
}
function sy(e, t) {
  const n = e.toLowerCase().replace(/[`*_~[\]()<>!]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-").slice(0, 48) || "section";
  let r = `ttpr-h-${n}`;
  if (!t.has(r))
    return t.add(r), r;
  let s = 2;
  for (; t.has(`ttpr-h-${n}-${s}`); )
    s++;
  return r = `ttpr-h-${n}-${s}`, t.add(r), r;
}
function Qs(e, t) {
  if (!e || e.length === 0)
    return t.replace(/\s+/g, " ").trim();
  let n = "";
  for (const s of e)
    switch (s.type) {
      case "text": {
        const l = s;
        l.tokens && l.tokens.length > 0 ? n += Qs(l.tokens, l.text) : n += l.text;
        break;
      }
      case "escape":
      case "codespan": {
        n += s.text;
        break;
      }
      case "strong":
      case "em":
      case "del":
      case "link": {
        const l = s;
        l.tokens && l.tokens.length > 0 ? n += Qs(l.tokens, l.text) : n += l.text;
        break;
      }
      case "image": {
        const l = s;
        l.tokens && l.tokens.length > 0 ? n += Qs(l.tokens, l.text) : n += l.text;
        break;
      }
      case "br": {
        n += " ";
        break;
      }
      case "html": {
        n += s.text.replace(/<[^>]*>/g, "");
        break;
      }
      default: {
        "tokens" in s && Array.isArray(s.tokens) ? n += Qs(s.tokens, "") : "text" in s && typeof s.text == "string" && (n += s.text);
        break;
      }
    }
  return n.replace(/\s+/g, " ").trim() || t.replace(/\s+/g, " ").trim();
}
function Kn(e, t = 0, n = e.length) {
  let r = 0;
  for (let s = t; s < n; s++)
    e.charCodeAt(s) === 10 && r++;
  return r;
}
function ly(e, t) {
  const n = t.indexOf(`
`), r = (n >= 0 ? t.slice(0, n) : t).trim();
  if (!r) return e.parentStartLine;
  const s = e.parentRaw.indexOf(r, e.searchOffset);
  return s < 0 ? e.parentStartLine : (e.searchOffset = s + r.length, e.parentStartLine + Kn(e.parentRaw, 0, s));
}
function wa(e, t, n) {
  if (e.type === "heading") {
    const r = e;
    if (r.depth > 4) return;
    const s = Qs(r.tokens, r.text), l = sy(s, t.usedIds);
    if (t.chunkHeadingIds.push(l), s) {
      const a = n ? t.parentStartLine : ly(t, r.raw ?? r.text);
      t.toc.push({
        id: l,
        level: r.depth,
        text: s,
        line: a,
        chunkIndex: t.chunkIndex
      });
    }
    return;
  }
  if (e.type === "blockquote") {
    const r = e;
    for (const s of r.tokens)
      wa(s, t, !1);
    return;
  }
  if (e.type === "list") {
    const r = e;
    for (const s of r.items)
      for (const l of s.tokens)
        wa(l, t, !1);
  }
}
function ay(e, t) {
  if (!e)
    return [{ index: 0, startLine: 1, endLine: 1, text: "" }];
  const n = e.split(`
`);
  if (!t || n.length <= Pr)
    return [
      {
        index: 0,
        startLine: 1,
        endLine: n.length,
        text: e
      }
    ];
  const r = [];
  for (let s = 0; s < n.length; s += Pr) {
    const l = Math.min(n.length, s + Pr);
    r.push({
      index: r.length,
      startLine: s + 1,
      endLine: l,
      text: n.slice(s, l).join(`
`)
    });
  }
  return r;
}
function $f(e, t) {
  const n = Ko(e), r = n ? "markdown" : Mf(e), s = t.replace(/\r\n?/g, `
`), l = ny.encode(t).length, a = t.length, i = t.length === 0 ? 0 : Kn(s) + 1, o = i > Rf || a > If, { frontmatter: u, body: d } = n ? Af(t) : { frontmatter: null, body: s }, v = ay(s, o);
  if (!n) {
    const q = d.split(`
`), G = [];
    if (!o || q.length <= Pr)
      G.push({
        index: 0,
        startLine: 1,
        endLine: q.length,
        text: d,
        headingIds: []
      });
    else
      for (let $ = 0; $ < q.length; $ += Pr) {
        const U = Math.min(q.length, $ + Pr);
        G.push({
          index: G.length,
          startLine: $ + 1,
          endLine: U,
          text: q.slice($, U).join(`
`),
          headingIds: []
        });
      }
    return {
      isMarkdown: !1,
      language: r,
      frontmatter: null,
      rawText: t,
      bodyText: d,
      totalLines: i,
      totalChars: a,
      totalBytes: l,
      isLarge: o,
      chunks: G,
      rawChunks: v,
      toc: []
    };
  }
  const x = new No({ gfm: !0, breaks: !0 }).lexer(d), y = x.links, E = /* @__PURE__ */ new Set(), L = [], m = [], b = d.length === 0 ? 1 : Kn(d) + 1;
  if (!o) {
    const q = [];
    let G = 0, $ = 1;
    for (const U of x) {
      const Z = U.raw ?? "";
      let ne = $;
      if (Z)
        if (d.startsWith(Z, G))
          G += Z.length, $ += Kn(Z);
        else {
          const ge = d.indexOf(Z, G);
          ge >= G && ($ += Kn(d, G, ge), ne = $, G = ge + Z.length), $ += Kn(Z);
        }
      wa(
        U,
        {
          chunkIndex: 0,
          usedIds: E,
          toc: L,
          chunkHeadingIds: q,
          parentRaw: Z,
          parentStartLine: ne,
          searchOffset: 0
        },
        !0
      );
    }
    return m.push({
      index: 0,
      startLine: 1,
      endLine: b,
      text: d,
      headingIds: q,
      tokens: [...x],
      links: y
    }), {
      isMarkdown: !0,
      language: r,
      frontmatter: u,
      rawText: t,
      bodyText: d,
      totalLines: i,
      totalChars: a,
      totalBytes: l,
      isLarge: !1,
      chunks: m,
      rawChunks: v,
      toc: L,
      links: y
    };
  }
  let p = [], _ = [], T = 1, k = 1, A = 0, R = 0, I = 1;
  const K = () => {
    if (p.length === 0) return;
    let q = "";
    for (const G of p)
      q += G.raw ?? "";
    m.push({
      index: m.length,
      startLine: T,
      endLine: Math.max(T, k),
      text: q,
      headingIds: _,
      tokens: p,
      links: y
    }), p = [], _ = [], A = 0;
  };
  for (const q of x) {
    const G = q.raw ?? "";
    let $ = I, U = 0;
    if (G)
      if (U = Kn(G), d.startsWith(G, R))
        R += G.length, I += U;
      else {
        const ne = d.indexOf(G, R);
        ne >= R && (I += Kn(d, R, ne), $ = I, R = ne + G.length), I += U;
      }
    const Z = G.endsWith(`
`) ? Math.max($, I - 1) : I;
    if (p.length > 0) {
      const ne = Math.max(1, $ - T);
      (q.type === "heading" && (ne >= Zb || A >= ty) || q.type !== "space" && (ne >= Pr || A >= ey)) && K();
    }
    p.length === 0 ? (T = $, k = Z) : Z > k && (k = Z), p.push(q), A += G.length, wa(
      q,
      {
        chunkIndex: m.length,
        usedIds: E,
        toc: L,
        chunkHeadingIds: _,
        parentRaw: G,
        parentStartLine: $,
        searchOffset: 0
      },
      !0
    );
  }
  return K(), m.length === 0 && m.push({
    index: 0,
    startLine: 1,
    endLine: b,
    text: d,
    headingIds: [],
    tokens: [],
    links: y
  }), {
    isMarkdown: !0,
    language: r,
    frontmatter: u,
    rawText: t,
    bodyText: d,
    totalLines: i,
    totalChars: a,
    totalBytes: l,
    isLarge: !0,
    chunks: m,
    rawChunks: v,
    toc: L,
    links: y
  };
}
function mn(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function Qc(e) {
  return e ? '<span class="ttpr-task-box is-checked" aria-hidden="true">☑</span>' : '<span class="ttpr-task-box" aria-hidden="true">☐</span>';
}
function Pf(e, t) {
  let n = 0;
  const r = new No({
    gfm: !0,
    breaks: !0
  });
  return r.use({
    renderer: {
      heading({ tokens: s, depth: l }) {
        const a = this.parser.parseInline(s), i = l <= 4 ? t[n++] : void 0, o = i ? ` id="${mn(i)}" data-ttpr-heading-id="${mn(i)}"` : "";
        return `<h${l}${o}>${a}</h${l}>
`;
      },
      link({ href: s, title: l, tokens: a }) {
        const i = this.parser.parseInline(a), o = Lf(e.currentFilePath, s ?? ""), u = l ? ` title="${mn(l)}"` : "";
        if (o.kind === "internal") {
          const d = o.fragment ? ` data-ttpr-fragment="${mn(o.fragment)}"` : "";
          return `<a href="#ttpr-nav" class="ttpr-internal-link" data-ttpr-href="${mn(o.target)}"${d}${u}>${i}</a>`;
        }
        return o.kind === "anchor" ? `<a href="#${mn(o.target)}" class="ttpr-anchor-link"${u}>${i}</a>` : o.kind === "external" ? `<a href="${mn(o.target)}" target="_blank" rel="noopener noreferrer"${u}>${i}</a>` : `<span class="ttpr-blocked-link"${u}>${i}</span>`;
      },
      checkbox({ checked: s }) {
        return Qc(!!s);
      },
      listitem(s) {
        if (!s.task)
          return `<li>${this.parser.parse(s.tokens, !!s.loose)}</li>
`;
        const l = Qc(!!s.checked);
        let a = "";
        if (s.loose) {
          const i = s.tokens[0];
          if (i && i.type === "paragraph") {
            const o = i;
            a += `<p>${l} ${this.parser.parseInline(o.tokens)}</p>
`, s.tokens.length > 1 && (a += this.parser.parse(s.tokens.slice(1), !0));
          } else if (i && i.type === "text") {
            let o = 0, u = "";
            for (; o < s.tokens.length && s.tokens[o].type === "text"; ) {
              const d = this.text(s.tokens[o]);
              u = o === 0 ? d : `${u}
${d}`, o++;
            }
            a += `<p>${l} ${u}</p>
`, o < s.tokens.length && (a += this.parser.parse(s.tokens.slice(o), !0));
          } else
            a += `${l} ${this.parser.parse(s.tokens, !0)}`;
        } else
          a += `${l} ${this.parser.parse(s.tokens, !1)}`;
        return `<li class="ttpr-task-item">${a}</li>
`;
      },
      code({ text: s, lang: l }) {
        const a = (l ?? "").trim().split(/\s+/)[0] ?? "", i = e.highlightCode?.(s, a), o = a ? ` class="language-${mn(a)} hljs"` : ' class="hljs"', u = i ?? mn(s);
        return `<pre class="ttpr-code-block"><code${o}>${u}</code></pre>
`;
      },
      table(s) {
        const l = s.header.map((i, o) => `<th${s.align[o] ? ` style="text-align:${s.align[o]}"` : ""}>${this.parser.parseInline(i.tokens)}</th>`).join(""), a = s.rows.map((i) => `<tr>${i.map((u, d) => `<td${s.align[d] ? ` style="text-align:${s.align[d]}"` : ""}>${this.parser.parseInline(u.tokens)}</td>`).join("")}</tr>`).join(`
`);
        return `<div class="ttpr-table-wrap"><table><thead><tr>${l}</tr></thead><tbody>${a}</tbody></table></div>
`;
      }
    }
  }), r;
}
function iy(e, t) {
  const n = t.headingIds ?? e.headingIds;
  if (e.tokens) {
    const s = Pf(t, n).parser([...e.tokens]);
    return t.sanitizeHtml(typeof s == "string" ? s : "");
  }
  return qo(e.text, {
    ...t,
    headingIds: n,
    links: t.links ?? e.links
  });
}
function qo(e, t) {
  const n = t.headingIds ?? [], r = Pf(t, n);
  if (t.links && Object.keys(t.links).length > 0) {
    const l = new r.Lexer(r.defaults);
    Object.assign(l.tokens.links, t.links);
    const a = l.lex(e), i = r.parser(a);
    return t.sanitizeHtml(typeof i == "string" ? i : "");
  }
  const s = r.parse(e, { async: !1 });
  return t.sanitizeHtml(typeof s == "string" ? s : "");
}
function Of(e, t, n, r) {
  const l = r?.(e, t) ?? mn(e), a = t ? ` class="language-${mn(t)} hljs"` : ' class="hljs"';
  return n(`<pre class="ttpr-code-block ttpr-plain-file"><code${a}>${l}</code></pre>`);
}
const oy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LARGE_DOC_CHAR_THRESHOLD: If,
  LARGE_DOC_LINE_THRESHOLD: Rf,
  detectLanguageFromPath: Mf,
  extractFrontmatter: Af,
  isMarkdownPath: Ko,
  prepareDocument: $f,
  renderGfmChunk: qo,
  renderPlainCodeChunk: Of,
  renderPreparedChunk: iy,
  resolvePersistLink: Lf
}, Symbol.toStringTag, { value: "Module" })), cy = { class: "ttpr-tree-item-wrap" }, uy = ["title"], dy = {
  class: "ttpr-tree-caret",
  "aria-hidden": "true"
}, fy = { class: "ttpr-tree-name" }, py = {
  key: 0,
  class: "ttpr-dir-count"
}, hy = ["title"], my = {
  key: 0,
  class: "ttpr-tree-children"
}, gy = /* @__PURE__ */ wt({
  __name: "FileTreeNode",
  props: {
    node: {},
    depth: {},
    selectedPath: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, r = t, { t: s } = Rt(), l = /* @__PURE__ */ oe(!0), a = ye(() => n.node.diffKind), i = ye(
      () => Ko(n.node.name) ? "file-text" : "file-code"
    );
    function o(d) {
      return d === "added" ? s("files.badgeAdded") : d === "modified" ? s("files.badgeModified") : d === "deleted" ? s("files.badgeDeleted") : d === "unknown" ? s("files.badgeUnknown") : "";
    }
    function u() {
      n.node.kind === "directory" ? l.value = !l.value : r("select", n.node.path);
    }
    return (d, v) => {
      const h = _h("FileTreeNode", !0);
      return S(), C("div", cy, [
        c("button", {
          type: "button",
          class: xe(["ttpr-tree-row", {
            "is-dir": e.node.kind === "directory",
            "is-file": e.node.kind === "file",
            "is-selected": e.node.kind === "file" && e.node.path === e.selectedPath,
            "is-deleted": e.node.kind === "file" && a.value === "deleted"
          }]),
          style: Pt({ paddingLeft: `${8 + e.depth * 15}px` }),
          title: e.node.path,
          onClick: u
        }, [
          c("span", dy, [
            e.node.kind === "directory" ? (S(), Et(Se, {
              key: 0,
              name: l.value ? "chevron-down" : "chevron-right",
              size: 12
            }, null, 8, ["name"])) : te("", !0)
          ]),
          de(Se, {
            class: "ttpr-tree-icon",
            name: e.node.kind === "directory" ? l.value ? "folder-open" : "folder" : i.value,
            size: 14
          }, null, 8, ["name"]),
          c("span", fy, g(e.node.name), 1),
          e.node.kind === "directory" && e.node.changedDescendants > 0 ? (S(), C("span", py, g(e.node.changedDescendants), 1)) : e.node.kind === "file" && a.value && a.value !== "unchanged" ? (S(), C("span", {
            key: 1,
            class: xe(["ttpr-file-badge", `is-${a.value}`]),
            title: a.value === "unknown" ? f(s)("diff.unknownPresence") : void 0
          }, g(o(a.value)), 11, hy)) : te("", !0)
        ], 14, uy),
        e.node.kind === "directory" && l.value && e.node.children.length > 0 ? (S(), C("div", my, [
          (S(!0), C(fe, null, je(e.node.children, (x) => (S(), Et(h, {
            key: `${x.kind}:${x.path}`,
            node: x,
            depth: e.depth + 1,
            "selected-path": e.selectedPath,
            onSelect: v[0] || (v[0] = (y) => r("select", y))
          }, null, 8, ["node", "depth", "selected-path"]))), 128))
        ])) : te("", !0)
      ]);
    };
  }
}), vy = { class: "ttpr-pane ttpr-files-pane" }, by = { class: "ttpr-pane-header" }, yy = { class: "ttpr-pane-title" }, wy = { class: "ttpr-filter-toggle" }, xy = ["checked"], ky = { class: "ttpr-pane-scroll" }, _y = {
  key: 0,
  class: "ttpr-empty-small"
}, Sy = {
  key: 0,
  class: "ttpr-inline-hint is-warning ttpr-workspace-notice"
}, Ty = {
  key: 1,
  class: "ttpr-inline-hint"
}, Cy = {
  key: 2,
  class: "ttpr-tree-root"
}, Ey = {
  key: 3,
  class: "ttpr-empty-small"
}, Ry = { class: "ttpr-manual-row" }, Iy = ["placeholder"], My = {
  type: "submit",
  class: "ttpr-chip-btn"
}, Ay = {
  key: 0,
  class: "ttpr-error-text"
}, Ly = /* @__PURE__ */ wt({
  __name: "FileTree",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = Rt(), r = /* @__PURE__ */ oe(""), s = /* @__PURE__ */ oe(null), l = ye(() => {
      const i = t.controller.workspaceAvailability?.value;
      return i === "unavailable" ? n("files.workspaceUnavailable") : i === "suspected_slim" ? n("files.workspaceSuspectedSlim") : null;
    });
    async function a() {
      s.value = null;
      const i = r.value.trim();
      if (!i) return;
      const o = await t.controller.openManualPath(i);
      if (o.kind === "opened") {
        r.value = "";
        return;
      }
      if (o.kind !== "cancelled") {
        if (o.kind === "invalid") {
          s.value = n("files.manualInvalid");
          return;
        }
        o.kind === "missing" ? t.controller.showToast(n("reader.fileNotFound", { path: i })) : o.kind === "directory" ? t.controller.showToast(n("reader.directoryError", { path: i })) : o.kind === "unavailable" ? t.controller.showToast(n("reader.fileUnavailable", { path: i })) : o.kind === "error" && t.controller.showToast(n("reader.readError", { message: o.message }));
      }
    }
    return (i, o) => (S(), C("aside", vy, [
      c("div", by, [
        c("span", yy, [
          de(Se, {
            name: "folder",
            size: 13
          }),
          c("span", null, g(f(n)("files.title")), 1)
        ]),
        c("label", wy, [
          c("input", {
            type: "checkbox",
            checked: e.controller.onlyChangedFiles.value,
            onChange: o[0] || (o[0] = (u) => e.controller.setOnlyChangedFiles(u.target.checked))
          }, null, 40, xy),
          c("span", null, g(e.controller.viewMode.value === "diff" ? f(n)("files.diffOnly") : f(n)("files.changedOnly")), 1)
        ])
      ]),
      c("div", ky, [
        e.controller.manifestLoading.value ? (S(), C("div", _y, g(f(n)("app.loading")), 1)) : (S(), C(fe, { key: 1 }, [
          l.value ? (S(), C("div", Sy, g(l.value), 1)) : te("", !0),
          e.controller.currentManifest.value?.mayBeIncomplete && e.controller.viewMode.value !== "diff" ? (S(), C("div", Ty, g(f(n)("files.manifestIncomplete")), 1)) : te("", !0),
          e.controller.fileTree.value.length > 0 ? (S(), C("div", Cy, [
            (S(!0), C(fe, null, je(e.controller.fileTree.value, (u) => (S(), Et(gy, {
              key: `${u.kind}:${u.path}`,
              node: u,
              depth: 0,
              "selected-path": e.controller.selectedFilePath.value,
              onSelect: o[1] || (o[1] = (d) => e.controller.selectFile(d))
            }, null, 8, ["node", "selected-path"]))), 128))
          ])) : (S(), C("div", Ey, g(e.controller.onlyChangedFiles.value ? f(n)("files.emptyFiltered") : f(n)("files.empty")), 1))
        ], 64))
      ]),
      c("form", {
        class: "ttpr-manual-form",
        onSubmit: en(a, ["prevent"])
      }, [
        c("div", Ry, [
          Kt(c("input", {
            "onUpdate:modelValue": o[2] || (o[2] = (u) => r.value = u),
            type: "text",
            class: "ttpr-input",
            placeholder: f(n)("files.manualPlaceholder"),
            autocomplete: "off",
            spellcheck: "false",
            onInput: o[3] || (o[3] = (u) => s.value = null)
          }, null, 40, Iy), [
            [Gt, r.value]
          ]),
          c("button", My, g(f(n)("files.manualOpen")), 1)
        ]),
        s.value ? (S(), C("div", Ay, g(s.value), 1)) : te("", !0)
      ], 32)
    ]));
  }
}), $y = { class: "ttpr-reader-shell" }, Py = {
  key: 0,
  class: "ttpr-reader-toolbar"
}, Oy = { class: "ttpr-reader-path-group" }, Dy = ["title"], Ny = {
  key: 0,
  class: "ttpr-dim ttpr-stats-pill"
}, Fy = { class: "ttpr-reader-tools" }, Uy = { class: "ttpr-chip-count" }, By = {
  key: 1,
  class: "ttpr-large-notice"
}, Hy = ["disabled"], zy = { class: "ttpr-reader-body-wrap" }, Ky = {
  key: 0,
  class: "ttpr-empty-state"
}, qy = {
  key: 1,
  class: "ttpr-empty-state"
}, Wy = {
  key: 2,
  class: "ttpr-empty-state"
}, Vy = ["disabled"], jy = {
  key: 3,
  class: "ttpr-empty-state"
}, Gy = {
  key: 4,
  class: "ttpr-empty-state"
}, Yy = {
  key: 5,
  class: "ttpr-empty-state"
}, Qy = {
  key: 6,
  class: "ttpr-empty-state ttpr-error-text"
}, Xy = {
  key: 7,
  class: "ttpr-reading-column"
}, Jy = {
  key: 0,
  class: "ttpr-frontmatter"
}, Zy = {
  key: 0,
  class: "ttpr-frontmatter-body"
}, ew = {
  key: 1,
  class: "ttpr-raw-doc"
}, tw = {
  key: 0,
  class: "ttpr-chunk-line-tag"
}, nw = { class: "ttpr-raw-pre" }, rw = ["innerHTML"], sw = ["disabled"], lw = {
  key: 0,
  class: "ttpr-toc-pane"
}, aw = { class: "ttpr-toc-header" }, iw = ["aria-label"], ow = { class: "ttpr-toc-list" }, cw = ["title", "onClick"], Xc = 3, uw = 3, hi = 420, Jc = 1060, dw = /* @__PURE__ */ wt({
  __name: "MarkdownReader",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = Rt(), r = /* @__PURE__ */ oe(null), s = /* @__PURE__ */ oe(null), l = /* @__PURE__ */ oe(Xc), a = /* @__PURE__ */ oe(!1), i = /* @__PURE__ */ oe(!1), o = /* @__PURE__ */ oe(!1), u = /* @__PURE__ */ oe(!1), d = /* @__PURE__ */ oe(!1), v = /* @__PURE__ */ oe(
      typeof window < "u" ? window.innerWidth <= Jc : !1
    );
    let h = null, x = null, y = null, E = null, L = 0, m = !1;
    const b = ye(() => t.controller.activeFile.value), p = ye(() => b.value.document ?? null), _ = ye(() => t.controller.viewMode.value === "raw"), T = ye(() => t.settings.state.markdownRenderer === "legacy"), k = ye(() => p.value ? _.value ? p.value.rawChunks ?? p.value.chunks : p.value.chunks : []), A = ye(() => k.value.length), R = ye(() => {
      const H = Math.min(l.value, k.value.length);
      return k.value.slice(0, H);
    }), I = ye(() => Math.max(0, A.value - R.value.length)), K = ye(
      () => b.value.status === "ready" && !!p.value?.isMarkdown && !_.value && !T.value && (p.value?.toc.length ?? 0) > 0
    ), q = ye(
      () => v.value ? d.value : t.controller.showToc.value
    ), G = ye(() => (t.settings.state.markdownRenderer, _.value || !p.value ? [] : R.value.map((H) => ({
      index: H.index,
      startLine: H.startLine,
      endLine: H.endLine,
      html: t.controller.renderChunkHtml(H.index)
    })))), $ = ye(() => {
      const H = p.value?.totalBytes ?? p.value?.totalChars ?? 0;
      return Math.max(1, Math.round(H / 1024));
    });
    function U() {
      const H = window.innerWidth <= Jc;
      H !== v.value && (v.value = H, H || (d.value = !1));
    }
    function Z() {
      v.value ? d.value = !d.value : t.controller.toggleToc();
    }
    function ne() {
      y !== null && (cancelAnimationFrame(y), y = null), o.value = !1;
    }
    function ge() {
      E !== null && (cancelAnimationFrame(E), E = null);
    }
    function re() {
      i.value = !1, x !== null && (clearTimeout(x), x = null);
    }
    function ce() {
      L += 1, ne(), ge(), re(), a.value = !1, d.value = !1, l.value = Xc, r.value && (r.value.scrollTop = 0);
    }
    Wt(
      () => `${t.controller.selectedVersionId.value ?? ""}::${b.value.path}::${b.value.file?.sha256 ?? ""}::${t.controller.viewMode.value}`,
      () => {
        ce();
      }
    );
    function he() {
      const H = r.value, V = s.value;
      if (!H || !V) return !1;
      const J = H.getBoundingClientRect(), ue = V.getBoundingClientRect();
      return J.height <= 0 && J.width <= 0 ? !1 : ue.top <= J.bottom + hi && ue.bottom >= J.top - hi;
    }
    function B() {
      if (m || I.value <= 0 || o.value) return;
      ge();
      const H = L;
      ls(() => {
        m || H !== L || I.value <= 0 || o.value || (E = requestAnimationFrame(() => {
          E = null, !(m || H !== L || I.value <= 0 || o.value) && he() && O();
        }));
      });
    }
    function O() {
      I.value <= 0 || (l.value = Math.min(A.value, l.value + uw), B());
    }
    function W(H, V) {
      ne(), ge();
      const J = Math.min(A.value, H + 1);
      if (l.value >= J) {
        V?.();
        return;
      }
      if (J - l.value <= 6) {
        l.value = J, ls(() => V?.());
        return;
      }
      const D = L;
      o.value = !0;
      const z = () => {
        if (m || D !== L) {
          y = null, o.value = !1;
          return;
        }
        l.value = Math.min(J, l.value + 4), l.value < J ? y = requestAnimationFrame(z) : (y = null, o.value = !1, ls(() => {
          !m && D === L && V?.();
        }));
      };
      y = requestAnimationFrame(z);
    }
    function Te() {
      A.value <= 0 || W(A.value - 1);
    }
    function $e() {
      r.value && (typeof r.value.scrollTo == "function" ? r.value.scrollTo({ top: 0, behavior: "smooth" }) : r.value.scrollTop = 0);
    }
    function Ie() {
      A.value <= 0 || W(A.value - 1, () => {
        r.value && (typeof r.value.scrollTo == "function" ? r.value.scrollTo({ top: r.value.scrollHeight, behavior: "smooth" }) : r.value.scrollTop = r.value.scrollHeight);
      });
    }
    function He(H) {
      try {
        return decodeURIComponent(H);
      } catch {
        return H;
      }
    }
    function Ke(H) {
      return H.toLowerCase().replace(/[`*_~[\]()<>!]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
    }
    function Ce(H) {
      const V = p.value?.toc;
      if (!V || V.length === 0) return;
      const J = H.replace(/^#/, "");
      if (!J) return;
      const ue = He(J), D = /* @__PURE__ */ new Set([
        J.toLowerCase(),
        ue.toLowerCase(),
        Ke(J),
        Ke(ue)
      ]);
      return V.find((z) => {
        const Q = z.id.toLowerCase(), pe = Q.startsWith("ttpr-h-") ? Q.slice(7) : Q, ve = z.text.toLowerCase(), Ee = Ke(z.text);
        return D.has(Q) || D.has(pe) || D.has(ve) || D.has(Ee);
      });
    }
    function ze(H) {
      v.value && (d.value = !1), W(H.chunkIndex, () => {
        const V = r.value;
        if (!V) return;
        const J = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(H.id) : H.id, ue = V.querySelector(`[data-ttpr-heading-id="${J}"]`) ?? V.querySelector(`#${J}`);
        ue && ue.scrollIntoView?.({ behavior: "smooth", block: "start" });
      });
    }
    async function M() {
      const H = p.value?.rawText ?? b.value.file?.text;
      if (H === void 0) return;
      let V = !1;
      try {
        navigator.clipboard?.writeText && (await navigator.clipboard.writeText(H), V = !0);
      } catch {
        V = !1;
      }
      if (!V) {
        const J = document.createElement("textarea");
        J.value = H, J.style.position = "fixed", J.style.opacity = "0", document.body.appendChild(J);
        try {
          J.select(), V = !!(typeof document.execCommand == "function" && document.execCommand("copy"));
        } catch {
          V = !1;
        } finally {
          J.remove();
        }
      }
      V ? (i.value = !0, x !== null && clearTimeout(x), x = setTimeout(() => {
        i.value = !1, x = null;
      }, 1600)) : (re(), t.controller.showToast(n("reader.copyFailed")));
    }
    async function P() {
      if (!u.value) {
        u.value = !0;
        try {
          const H = await t.controller.loadParentVersion();
          H.kind === "found" ? await t.controller.compareWithParent() : H.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : H.kind === "unavailable" && t.controller.showToast(n("versions.parentUnavailable"));
        } finally {
          u.value = !1;
        }
      }
    }
    async function Y(H) {
      const J = H.target?.closest("a");
      if (!J) return;
      const ue = J.getAttribute("data-ttpr-href");
      if (ue) {
        H.preventDefault();
        const z = J.getAttribute("data-ttpr-fragment") ?? void 0, Q = await t.controller.navigateInternalLink(ue, z);
        if (Q.kind === "opened") {
          const pe = Q.fragment ?? z;
          if (pe && (await ls(), b.value.path === Q.path && b.value.status === "ready" && !T.value)) {
            const ve = Ce(pe);
            ve && ze(ve);
          }
          return;
        }
        if (Q.kind === "cancelled") return;
        Q.kind === "missing" ? t.controller.showToast(n("reader.linkNotFound", { path: ue })) : Q.kind === "directory" ? t.controller.showToast(n("reader.directoryError", { path: ue })) : Q.kind === "unavailable" ? t.controller.showToast(n("reader.linkUnconfirmed", { path: ue })) : Q.kind === "invalid" ? t.controller.showToast(n("reader.externalLinkBlocked", { href: ue })) : Q.kind === "error" && t.controller.showToast(n("reader.readError", { message: Q.message }));
        return;
      }
      const D = J.getAttribute("href") ?? "";
      if (D.startsWith("#") && D.length > 1) {
        H.preventDefault();
        const z = D.slice(1);
        if (!T.value) {
          const ve = Ce(z);
          ve && ze(ve);
          return;
        }
        const Q = He(z), pe = r.value;
        if (pe) {
          const ve = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(Q) : Q, Ee = pe.querySelector(`#${ve}`);
          if (Ee) {
            Ee.scrollIntoView?.({ behavior: "smooth", block: "start" });
            return;
          }
        }
        t.controller.showToast(n("reader.legacyTocUnavailable"));
      }
    }
    function ee() {
      h?.disconnect(), h = null, !(typeof IntersectionObserver > "u" || !r.value || !s.value) && (h = new IntersectionObserver(
        (H) => {
          H.some((V) => V.isIntersecting) && O();
        },
        {
          root: r.value,
          rootMargin: `${hi}px 0px`
        }
      ), h.observe(s.value));
    }
    return Wt(
      [r, s, () => I.value > 0],
      () => {
        ls(() => ee());
      },
      { flush: "post" }
    ), xs(() => {
      typeof window < "u" && (U(), window.addEventListener("resize", U)), ee();
    }), ks(() => {
      m = !0, typeof window < "u" && window.removeEventListener("resize", U), h?.disconnect(), h = null, ne(), ge(), re();
    }), (H, V) => (S(), C("section", $y, [
      b.value.path ? (S(), C("div", Py, [
        c("div", Oy, [
          c("span", {
            class: "ttpr-mono ttpr-reader-path",
            title: b.value.path
          }, g(b.value.path), 9, Dy),
          p.value ? (S(), C("span", Ny, g(f(n)("reader.linesStats", { lines: p.value.totalLines, chars: p.value.totalChars })), 1)) : te("", !0)
        ]),
        c("div", Fy, [
          p.value?.isLarge ? (S(), C("button", {
            key: 0,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: $e
          }, [
            de(Se, {
              name: "arrow-up",
              size: 12
            }),
            c("span", null, g(f(n)("reader.jumpTop")), 1)
          ])) : te("", !0),
          p.value?.isLarge ? (S(), C("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn is-accent",
            onClick: Ie
          }, [
            de(Se, {
              name: "arrow-down",
              size: 12
            }),
            c("span", null, g(f(n)("reader.jumpBottom")), 1)
          ])) : te("", !0),
          K.value ? (S(), C("button", {
            key: 2,
            type: "button",
            class: xe(["ttpr-chip-btn ttpr-toc-toggle-btn", { "is-active": q.value }]),
            onClick: Z
          }, [
            de(Se, {
              name: "toc",
              size: 12
            }),
            c("span", null, g(f(n)("reader.toc")), 1),
            c("span", Uy, g(p.value.toc.length), 1)
          ], 2)) : te("", !0),
          b.value.status === "ready" ? (S(), C("button", {
            key: 3,
            type: "button",
            class: "ttpr-chip-btn ttpr-copy-btn",
            onClick: M
          }, [
            de(Se, {
              name: i.value ? "check" : "copy",
              size: 12
            }, null, 8, ["name"]),
            c("span", null, g(i.value ? f(n)("reader.copied") : f(n)("reader.copy")), 1)
          ])) : te("", !0)
        ])
      ])) : te("", !0),
      b.value.status === "ready" && p.value?.isLarge ? (S(), C("div", By, [
        c("span", null, g(f(n)("reader.largeFileNotice", { lines: p.value.totalLines, kb: $.value })) + " · " + g(f(n)("reader.chunkProgress", {
          loaded: R.value.length,
          total: A.value,
          lines: p.value.totalLines
        })), 1),
        I.value > 0 ? (S(), C("button", {
          key: 0,
          type: "button",
          class: "ttpr-chip-btn",
          disabled: o.value,
          onClick: Te
        }, g(f(n)("reader.loadAllChunks")), 9, Hy)) : te("", !0)
      ])) : te("", !0),
      c("div", zy, [
        c("div", {
          ref_key: "scrollEl",
          ref: r,
          class: "ttpr-reader-scroll"
        }, [
          b.value.status === "idle" ? (S(), C("div", Ky, [
            de(Se, {
              name: "file-text",
              size: 26,
              class: "ttpr-empty-icon"
            }),
            c("span", null, g(f(n)("reader.selectFile")), 1)
          ])) : b.value.status === "loading" ? (S(), C("div", qy, g(f(n)("app.loading")), 1)) : b.value.status === "deleted" ? (S(), C("div", Wy, [
            c("p", null, g(f(n)("reader.fileDeletedInVersion", { path: b.value.path })), 1),
            e.controller.selectedParentVersion.value ? (S(), C("button", {
              key: 0,
              type: "button",
              class: "ttpr-btn",
              onClick: V[0] || (V[0] = (J) => e.controller.compareWithParent())
            }, g(f(n)("versions.compareParent")), 1)) : e.controller.parentResolution?.value.kind === "not_loaded" ? (S(), C("button", {
              key: 1,
              type: "button",
              class: "ttpr-btn",
              disabled: u.value,
              onClick: P
            }, g(u.value ? f(n)("versions.loadingEarlier") : f(n)("versions.loadParent")), 9, Vy)) : te("", !0)
          ])) : b.value.status === "missing" ? (S(), C("div", jy, g(f(n)("reader.fileNotFound", { path: b.value.path })), 1)) : b.value.status === "unavailable" ? (S(), C("div", Gy, g(f(n)("reader.fileUnavailable", { path: b.value.path })), 1)) : b.value.status === "directory" ? (S(), C("div", Yy, g(f(n)("reader.directoryError", { path: b.value.path })), 1)) : b.value.status === "error" ? (S(), C("div", Qy, g(f(n)("reader.readError", { message: b.value.errorMessage ?? "" })), 1)) : b.value.status === "ready" && p.value ? (S(), C("div", Xy, [
            p.value.frontmatter && !_.value ? (S(), C("div", Jy, [
              c("button", {
                type: "button",
                class: "ttpr-frontmatter-toggle",
                onClick: V[1] || (V[1] = (J) => a.value = !a.value)
              }, [
                de(Se, {
                  name: a.value ? "chevron-down" : "chevron-right",
                  size: 13
                }, null, 8, ["name"]),
                c("span", null, g(f(n)("reader.frontmatter")), 1)
              ]),
              a.value ? (S(), C("pre", Zy, g(p.value.frontmatter), 1)) : te("", !0)
            ])) : te("", !0),
            _.value ? (S(), C("div", ew, [
              (S(!0), C(fe, null, je(R.value, (J) => (S(), C("div", {
                key: `raw-${J.index}`,
                class: "ttpr-chunk-block ttpr-raw-chunk"
              }, [
                A.value > 1 ? (S(), C("div", tw, " L" + g(J.startLine) + "–" + g(J.endLine), 1)) : te("", !0),
                c("pre", nw, g(J.text), 1)
              ]))), 128))
            ])) : (S(), C("article", {
              key: 2,
              class: "ttpr-markdown-body",
              onClick: Y
            }, [
              (S(!0), C(fe, null, je(G.value, (J) => (S(), C("section", {
                key: `md-${J.index}`,
                class: "ttpr-chunk-block",
                innerHTML: J.html
              }, null, 8, rw))), 128))
            ])),
            I.value > 0 ? (S(), C("div", {
              key: 3,
              ref_key: "sentinelEl",
              ref: s,
              class: "ttpr-chunk-footer"
            }, [
              c("button", {
                type: "button",
                class: "ttpr-btn",
                onClick: O
              }, g(f(n)("reader.loadMoreChunks", { n: I.value })), 1),
              c("button", {
                type: "button",
                class: "ttpr-btn ttpr-btn-ghost",
                disabled: o.value,
                onClick: Te
              }, g(f(n)("reader.loadAllChunks")), 9, sw)
            ], 512)) : te("", !0)
          ])) : te("", !0)
        ], 512),
        K.value && q.value ? (S(), C("aside", lw, [
          c("div", aw, [
            c("span", null, g(f(n)("reader.toc")), 1),
            v.value ? (S(), C("button", {
              key: 0,
              type: "button",
              class: "ttpr-ghost-icon-btn ttpr-toc-close-btn",
              "aria-label": f(n)("app.close"),
              onClick: V[2] || (V[2] = (J) => d.value = !1)
            }, [
              de(Se, {
                name: "close",
                size: 13
              })
            ], 8, iw)) : te("", !0)
          ]),
          c("nav", ow, [
            (S(!0), C(fe, null, je(p.value.toc, (J) => (S(), C("button", {
              key: J.id,
              type: "button",
              class: xe(["ttpr-toc-item", `is-level-${J.level}`]),
              title: J.text,
              onClick: (ue) => ze(J)
            }, g(J.text), 11, cw))), 128))
          ])
        ])) : te("", !0)
      ])
    ]));
  }
}), Ba = Symbol(
  "tt-persist-reader-recall-draft-registry"
), fw = { class: "ttpr-recall-hit-head" }, pw = { class: "ttpr-recall-hit-loc" }, hw = { class: "ttpr-pill ttpr-mono ttpr-recall-hit-line" }, mw = { class: "ttpr-pill ttpr-mono ttpr-recall-hit-ord" }, gw = ["aria-expanded"], vw = {
  key: 0,
  class: "ttpr-recall-score-rows"
}, bw = { class: "ttpr-recall-score-q ttpr-mono" }, yw = {
  key: 0,
  class: "ttpr-recall-score-pill is-vec ttpr-mono"
}, ww = {
  key: 1,
  class: "ttpr-recall-score-pill is-bm25 ttpr-mono"
}, xw = { class: "ttpr-recall-score-pill is-rrf ttpr-mono" }, kw = {
  key: 2,
  class: "ttpr-recall-score-pill is-rerank ttpr-mono"
}, _w = {
  key: 3,
  class: "ttpr-recall-score-pill is-fallback"
}, Sw = {
  key: 2,
  class: "ttpr-recall-hit-body"
}, Tw = {
  key: 0,
  class: "ttpr-recall-hit-ctx"
}, Cw = { class: "ttpr-recall-hit-ctx-label" }, Ew = { class: "ttpr-recall-hit-text" }, Rw = {
  key: 1,
  class: "ttpr-recall-hit-ctx"
}, Iw = { class: "ttpr-recall-hit-ctx-label" }, Df = /* @__PURE__ */ wt({
  __name: "RecallHitCard",
  props: {
    hit: {},
    defaultExpanded: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, { t: n } = Rt(), r = /* @__PURE__ */ oe(t.defaultExpanded);
    function s() {
      r.value = !r.value;
    }
    function l(a, i = 3) {
      return Number.isFinite(a) ? a.toFixed(i) : "—";
    }
    return (a, i) => (S(), C("article", {
      class: xe(["ttpr-recall-hit", { "is-expanded": r.value }])
    }, [
      c("div", fw, [
        c("div", pw, [
          c("span", hw, "L" + g(e.hit.lineNo), 1),
          c("span", mw, "#" + g(e.hit.ordinal), 1),
          (S(!0), C(fe, null, je(e.hit.matchedQueries, (o) => (S(), C("span", {
            key: o,
            class: "ttpr-pill ttpr-pill-accent ttpr-mono ttpr-recall-q-tag"
          }, " Q" + g(o + 1), 1))), 128))
        ]),
        c("button", {
          type: "button",
          class: "ttpr-chip-btn ttpr-recall-hit-toggle",
          "aria-expanded": r.value,
          onClick: s
        }, [
          de(Se, {
            name: r.value ? "chevron-down" : "chevron-right",
            size: 12
          }, null, 8, ["name"]),
          c("span", null, g(r.value ? f(n)("recall.hitCollapse") : f(n)("recall.hitExpand")), 1)
        ], 8, gw)
      ]),
      e.hit.scores.length > 0 ? (S(), C("div", vw, [
        (S(!0), C(fe, null, je(e.hit.scores, (o, u) => (S(), C("div", {
          key: `${o.queryIndex}-${u}`,
          class: "ttpr-recall-score-row"
        }, [
          c("span", bw, "Q" + g(o.queryIndex + 1), 1),
          o.cosine !== void 0 ? (S(), C("span", yw, [
            Dn(" vec " + g(l(o.cosine, 3)), 1),
            o.vectorRank !== void 0 ? (S(), C(fe, { key: 0 }, [
              Dn(" (#" + g(o.vectorRank) + ")", 1)
            ], 64)) : te("", !0)
          ])) : te("", !0),
          o.bm25 !== void 0 ? (S(), C("span", ww, [
            Dn(" bm25 " + g(l(o.bm25, 2)), 1),
            o.bm25Rank !== void 0 ? (S(), C(fe, { key: 0 }, [
              Dn(" (#" + g(o.bm25Rank) + ")", 1)
            ], 64)) : te("", !0)
          ])) : te("", !0),
          c("span", xw, " rrf " + g(l(o.rrf, 4)), 1),
          o.rerank !== void 0 ? (S(), C("span", kw, " rerank " + g(l(o.rerank, 3)), 1)) : te("", !0),
          o.rerankFallback ? (S(), C("span", _w, g(f(n)("recall.hitFallback")), 1)) : te("", !0)
        ]))), 128))
      ])) : te("", !0),
      r.value ? te("", !0) : (S(), C("button", {
        key: 1,
        type: "button",
        class: "ttpr-recall-hit-collapsed-hint",
        onClick: s
      }, g(f(n)("recall.hitHiddenHint")), 1)),
      r.value ? (S(), C("div", Sw, [
        e.hit.contextBefore.length > 0 ? (S(), C("div", Tw, [
          c("div", Cw, g(f(n)("recall.hitContextBefore")), 1),
          (S(!0), C(fe, null, je(e.hit.contextBefore, (o, u) => (S(), C("p", {
            key: `b-${u}`,
            class: "ttpr-recall-hit-ctx-line"
          }, g(o), 1))), 128))
        ])) : te("", !0),
        c("p", Ew, g(e.hit.text), 1),
        e.hit.contextAfter.length > 0 ? (S(), C("div", Rw, [
          c("div", Iw, g(f(n)("recall.hitContextAfter")), 1),
          (S(!0), C(fe, null, je(e.hit.contextAfter, (o, u) => (S(), C("p", {
            key: `a-${u}`,
            class: "ttpr-recall-hit-ctx-line"
          }, g(o), 1))), 128))
        ])) : te("", !0)
      ])) : te("", !0)
    ], 2));
  }
}), Nf = {
  "http-401": "recall.reason.http-401",
  "http-404": "recall.reason.http-404",
  "http-429": "recall.reason.http-429",
  "network-error": "recall.reason.network-error",
  "index-incomplete": "recall.reason.index-incomplete",
  "events-truncated": "recall.reason.events-truncated",
  "late-prewarm": "recall.reason.late-prewarm",
  "dimension-mismatch-rebuild": "recall.reason.dimension-mismatch-rebuild",
  "no-document": "recall.reason.no-document",
  timeout: "recall.reason.timeout",
  cancelled: "recall.reason.cancelled"
};
function Ha(e, t) {
  const n = e.trim(), r = Nf[n];
  return r ? t(r) : e;
}
const Mw = {
  key: 0,
  class: "ttpr-switch-label"
}, Aw = { class: "ttpr-switch-control" }, Lw = ["checked", "aria-checked", "aria-label", "disabled"], $w = {
  key: 1,
  class: "ttpr-switch-label"
}, On = /* @__PURE__ */ wt({
  __name: "ToggleSwitch",
  props: {
    checked: { type: Boolean },
    size: { default: "md" },
    label: { default: "" },
    labelPosition: { default: "right" },
    disabled: { type: Boolean, default: !1 },
    inputClass: { default: "" },
    ariaLabel: { default: void 0 }
  },
  emits: ["change"],
  setup(e, { emit: t }) {
    const n = t;
    function r(s) {
      n("change", s);
    }
    return (s, l) => (S(), C("label", {
      class: xe(["ttpr-switch", [
        `is-${e.size}`,
        `is-label-${e.labelPosition}`,
        { "is-checked": e.checked, "is-disabled": e.disabled }
      ]])
    }, [
      e.labelPosition === "left" && (e.label || s.$slots.default) ? (S(), C("span", Mw, [
        hc(s.$slots, "default", {}, () => [
          Dn(g(e.label), 1)
        ])
      ])) : te("", !0),
      c("span", Aw, [
        c("input", {
          type: "checkbox",
          role: "switch",
          class: xe(["ttpr-switch-input", e.inputClass]),
          checked: e.checked,
          "aria-checked": e.checked,
          "aria-label": e.ariaLabel,
          disabled: e.disabled,
          onChange: r
        }, null, 42, Lw),
        l[0] || (l[0] = c("span", {
          class: "ttpr-switch-track",
          "aria-hidden": "true"
        }, [
          c("span", { class: "ttpr-switch-thumb" })
        ], -1))
      ]),
      e.labelPosition === "right" && (e.label || s.$slots.default) ? (S(), C("span", $w, [
        hc(s.$slots, "default", {}, () => [
          Dn(g(e.label), 1)
        ])
      ])) : te("", !0)
    ], 2));
  }
}), Pw = { class: "ttpr-recall-sandbox-scroll" }, Ow = { class: "ttpr-recall-sandbox-inner" }, Dw = { class: "ttpr-recall-card" }, Nw = { class: "ttpr-recall-card-head" }, Fw = { class: "ttpr-recall-card-title-wrap" }, Uw = { class: "ttpr-recall-card-title" }, Bw = { class: "ttpr-recall-card-desc" }, Hw = { class: "ttpr-recall-field" }, zw = { class: "ttpr-recall-field-label" }, Kw = ["placeholder", "onKeydown"], qw = {
  key: 0,
  class: "ttpr-recall-guardrail-warn ttpr-sandbox-query-limit-warn",
  role: "alert"
}, Ww = { class: "ttpr-recall-num-grid ttpr-recall-sandbox-overrides" }, Vw = { class: "ttpr-recall-field" }, jw = { class: "ttpr-recall-field-label" }, Gw = ["min", "max"], Yw = { class: "ttpr-recall-field" }, Qw = { class: "ttpr-recall-field-label" }, Xw = ["min", "max"], Jw = { class: "ttpr-recall-field" }, Zw = { class: "ttpr-recall-field-label" }, ex = ["min", "max"], tx = { class: "ttpr-recall-field" }, nx = { class: "ttpr-recall-field-label" }, rx = ["min", "max", "placeholder"], sx = { class: "ttpr-recall-field is-span2" }, lx = { class: "ttpr-recall-field-label" }, ax = ["placeholder"], ix = { class: "ttpr-recall-switch-row" }, ox = { class: "ttpr-recall-field-hint ttpr-sandbox-max-hits-hint" }, cx = {
  key: 0,
  class: "ttpr-error-text",
  role: "alert"
}, ux = { class: "ttpr-recall-card-actions" }, dx = ["disabled"], fx = {
  key: 0,
  class: "ttpr-recall-card ttpr-recall-error-card",
  role: "alert"
}, px = { class: "ttpr-recall-card" }, hx = {
  key: 0,
  class: "ttpr-sandbox-applied-params"
}, mx = { class: "ttpr-sandbox-applied-title" }, gx = { class: "ttpr-sandbox-applied-pills ttpr-mono" }, vx = { class: "ttpr-pill" }, bx = { class: "ttpr-pill" }, yx = { class: "ttpr-pill" }, wx = { class: "ttpr-pill ttpr-pill-accent" }, xx = { class: "ttpr-pill" }, kx = {
  key: 0,
  class: "ttpr-pill"
}, _x = { class: "ttpr-recall-block-title-row" }, Sx = { class: "ttpr-recall-block-title" }, Tx = { class: "ttpr-recall-cache-stat ttpr-mono" }, Cx = {
  class: "ttpr-recall-timing-bar",
  "aria-hidden": "true"
}, Ex = { class: "ttpr-recall-timing-legend ttpr-mono" }, Rx = { class: "ttpr-recall-timing-item is-total" }, Ix = {
  key: 1,
  class: "ttpr-recall-reason-list"
}, Mx = { class: "ttpr-recall-card" }, Ax = { class: "ttpr-recall-block-title" }, Lx = {
  key: 0,
  class: "ttpr-recall-empty-inline"
}, $x = {
  key: 1,
  class: "ttpr-recall-hit-list"
}, Px = { class: "ttpr-recall-card" }, Ox = { class: "ttpr-recall-block-title-row" }, Dx = { class: "ttpr-recall-block-title" }, Nx = ["disabled"], Fx = { class: "ttpr-recall-field-hint ttpr-sandbox-rendered-hint" }, Ux = { class: "ttpr-recall-preview-pre ttpr-mono" }, mi = 6, Bx = /* @__PURE__ */ wt({
  __name: "RecallSandbox",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = Rt(), r = /* @__PURE__ */ oe(null), s = /* @__PURE__ */ oe(null), l = /* @__PURE__ */ oe(null), a = /* @__PURE__ */ oe(null), i = /* @__PURE__ */ oe(""), o = /* @__PURE__ */ oe(
      m(
        t.recallUi.settings.pull.topK,
        F.sandboxTopK.min,
        F.sandboxTopK.max,
        5
      )
    ), u = /* @__PURE__ */ oe(
      m(
        t.recallUi.settings.pull.excludeRecentLines,
        F.excludeRecentLines.min,
        F.excludeRecentLines.max,
        0
      )
    ), d = /* @__PURE__ */ oe(
      m(
        t.recallUi.settings.pull.contextLines,
        F.contextLines.min,
        F.contextLines.max,
        0
      )
    ), v = /* @__PURE__ */ oe(""), h = /* @__PURE__ */ oe(t.recallUi.settings.rerank.enabled), x = /* @__PURE__ */ oe(
      t.recallUi.settings.rerank.threshold === null ? "" : String(
        b(
          t.recallUi.settings.rerank.threshold,
          F.rerankThreshold.min,
          F.rerankThreshold.max
        )
      )
    ), y = /* @__PURE__ */ oe(null), E = /* @__PURE__ */ oe(!1), L = /* @__PURE__ */ oe(null);
    function m(B, O, W, Te) {
      if (B == null) return Te;
      const $e = String(B).trim();
      if (!$e) return Te;
      const Ie = Number($e);
      return Number.isFinite(Ie) ? Math.max(O, Math.min(W, Math.floor(Ie))) : Te;
    }
    function b(B, O, W) {
      return Math.max(O, Math.min(W, B));
    }
    function p(B) {
      if (B == null) return null;
      const O = String(B).trim();
      if (!O) return null;
      const W = Number(O);
      return Number.isFinite(W) ? b(W, F.rerankThreshold.min, F.rerankThreshold.max) : null;
    }
    const _ = ye(
      () => i.value.split(/\r?\n/).map((B) => B.trim()).filter((B) => B.length > 0)
    ), T = ye(() => _.value.slice(0, mi)), k = ye(
      () => Math.max(0, _.value.length - mi)
    ), A = ye(
      () => m(
        o.value,
        F.sandboxTopK.min,
        F.sandboxTopK.max,
        t.recallUi.settings.pull.topK
      )
    ), R = ye(() => {
      const B = m(
        t.recallUi.settings.pull.maxTotalHits,
        F.maxTotalHits.min,
        F.maxTotalHits.max,
        12
      );
      return Math.max(
        F.maxTotalHits.min,
        Math.min(F.maxTotalHits.max, Math.max(B, A.value))
      );
    }), I = ye(() => t.recallUi.sandboxResult.value);
    Wt(I, (B) => {
      B || (L.value = null);
    });
    const K = ye(() => {
      const B = I.value;
      if (!B) return null;
      if (B.appliedParams)
        return {
          traceId: B.traceId,
          topK: B.appliedParams.topK,
          excludeRecentLines: B.appliedParams.excludeRecentLines,
          contextLines: B.appliedParams.contextLines,
          maxTotalHits: B.appliedParams.maxTotalHits,
          rerankEnabled: B.appliedParams.rerankEnabled,
          rerankThreshold: B.appliedParams.rerankThreshold,
          filePath: B.appliedParams.filePath
        };
      const O = L.value;
      return O && (!O.traceId || O.traceId === B.traceId) ? O : null;
    }), q = ye(() => {
      const B = K.value;
      return B ? B.rerankEnabled ? B.rerankThreshold !== null ? n("recall.sandboxAppliedRerankOnThreshold", { threshold: B.rerankThreshold }) : n("recall.sandboxAppliedRerankOn") : n("recall.sandboxAppliedRerankOff") : "";
    }), G = ye(() => {
      const B = I.value?.trace.timings;
      if (!B) return [];
      const O = B.readMs + B.embeddingMs + B.bm25Ms + B.rerankMs, W = Math.max(1, O, B.totalMs);
      return [
        { key: "read", label: n("recall.timingRead"), ms: B.readMs, pct: B.readMs / W * 100 },
        {
          key: "embedding",
          label: n("recall.timingEmbedding"),
          ms: B.embeddingMs,
          pct: B.embeddingMs / W * 100
        },
        { key: "bm25", label: n("recall.timingBm25"), ms: B.bm25Ms, pct: B.bm25Ms / W * 100 },
        {
          key: "rerank",
          label: n("recall.timingRerank"),
          ms: B.rerankMs,
          pct: B.rerankMs / W * 100
        }
      ];
    });
    function $(B) {
      const O = B.target, W = m(
        t.recallUi.settings.pull.topK,
        F.sandboxTopK.min,
        F.sandboxTopK.max,
        5
      ), Te = m(
        O.value,
        F.sandboxTopK.min,
        F.sandboxTopK.max,
        W
      );
      o.value = Te, O.value = String(Te);
    }
    function U(B) {
      const O = B.target, W = m(
        t.recallUi.settings.pull.excludeRecentLines,
        F.excludeRecentLines.min,
        F.excludeRecentLines.max,
        0
      ), Te = m(
        O.value,
        F.excludeRecentLines.min,
        F.excludeRecentLines.max,
        W
      );
      u.value = Te, O.value = String(Te);
    }
    function Z(B) {
      const O = B.target, W = m(
        t.recallUi.settings.pull.contextLines,
        F.contextLines.min,
        F.contextLines.max,
        0
      ), Te = m(
        O.value,
        F.contextLines.min,
        F.contextLines.max,
        W
      );
      d.value = Te, O.value = String(Te);
    }
    function ne(B) {
      const O = B.target, W = p(O.value), Te = W === null ? "" : String(W);
      x.value = Te, O.value = Te;
    }
    function ge(B) {
      h.value = B.target.checked;
    }
    function re() {
      const B = m(
        r.value ? r.value.value : o.value,
        F.sandboxTopK.min,
        F.sandboxTopK.max,
        m(
          t.recallUi.settings.pull.topK,
          F.sandboxTopK.min,
          F.sandboxTopK.max,
          5
        )
      );
      o.value = B, r.value && (r.value.value = String(B));
      const O = m(
        s.value ? s.value.value : u.value,
        F.excludeRecentLines.min,
        F.excludeRecentLines.max,
        m(
          t.recallUi.settings.pull.excludeRecentLines,
          F.excludeRecentLines.min,
          F.excludeRecentLines.max,
          0
        )
      );
      u.value = O, s.value && (s.value.value = String(O));
      const W = m(
        l.value ? l.value.value : d.value,
        F.contextLines.min,
        F.contextLines.max,
        m(
          t.recallUi.settings.pull.contextLines,
          F.contextLines.min,
          F.contextLines.max,
          0
        )
      );
      d.value = W, l.value && (l.value.value = String(W));
      const Te = p(
        a.value ? a.value.value : x.value
      ), $e = Te === null ? "" : String(Te);
      x.value = $e, a.value && (a.value.value = $e);
      const Ie = v.value.trim();
      return { safeTopK: B, safeExclude: O, safeCtx: W, safeThreshold: Te, trimmedPath: Ie };
    }
    async function ce() {
      if (t.recallUi.sandboxRunning.value) return;
      const B = T.value;
      if (B.length === 0) {
        y.value = n("recall.sandboxEmptyQuery");
        return;
      }
      y.value = null, E.value = !1;
      const { safeTopK: O, safeExclude: W, safeCtx: Te, safeThreshold: $e, trimmedPath: Ie } = re(), He = Math.max(
        F.maxTotalHits.min,
        Math.min(
          F.maxTotalHits.max,
          Math.max(t.recallUi.settings.pull.maxTotalHits, O)
        )
      ), Ke = {
        topK: O,
        excludeRecentLines: W,
        contextLines: Te,
        maxTotalHits: He,
        rerankEnabled: h.value,
        rerankThreshold: $e,
        ...Ie ? { filePath: Ie } : {}
      }, ze = await t.recallUi.runSandboxSearch({
        queries: B,
        topK: O,
        excludeRecentLines: W,
        contextLines: Te,
        rerankEnabled: h.value,
        rerankThreshold: $e,
        ...Ie ? { filePath: Ie } : {}
      }) ?? t.recallUi.sandboxResult.value;
      ze && (L.value = {
        ...Ke,
        traceId: ze.traceId
      });
    }
    async function he() {
      const B = I.value?.renderedText;
      if (B)
        try {
          await navigator.clipboard.writeText(B), E.value = !0, setTimeout(() => {
            E.value = !1;
          }, 1800);
        } catch {
          E.value = !1;
        }
    }
    return (B, O) => (S(), C("div", Pw, [
      c("div", Ow, [
        c("section", Dw, [
          c("div", Nw, [
            c("div", Fw, [
              de(Se, {
                name: "search",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", Uw, g(f(n)("recall.sandboxTitle")), 1)
            ]),
            c("span", {
              class: xe(["ttpr-pill ttpr-mono ttpr-sandbox-query-count", { "is-over": k.value > 0 }])
            }, g(f(n)("recall.sandboxQueryCount", { n: _.value.length })), 3)
          ]),
          c("p", Bw, g(f(n)("recall.sandboxDesc")), 1),
          c("label", Hw, [
            c("span", zw, g(f(n)("recall.sandboxQueriesLabel")), 1),
            Kt(c("textarea", {
              "onUpdate:modelValue": O[0] || (O[0] = (W) => i.value = W),
              rows: "4",
              class: "ttpr-input ttpr-recall-textarea",
              placeholder: f(n)("recall.sandboxQueriesPlaceholder"),
              onKeydown: Yn(en(ce, ["ctrl", "prevent"]), ["enter"])
            }, null, 40, Kw), [
              [Gt, i.value]
            ]),
            k.value > 0 ? (S(), C("span", qw, [
              de(Se, {
                name: "alert",
                size: 12
              }),
              c("span", null, g(f(n)("recall.sandboxQueryLimitWarn", {
                total: _.value.length,
                max: mi,
                dropped: k.value
              })), 1)
            ])) : te("", !0)
          ]),
          c("div", Ww, [
            c("label", Vw, [
              c("span", jw, g(f(n)("recall.sandboxTopK")), 1),
              Kt(c("input", {
                ref_key: "topKInputRef",
                ref: r,
                "onUpdate:modelValue": O[1] || (O[1] = (W) => o.value = W),
                type: "number",
                min: f(F).sandboxTopK.min,
                max: f(F).sandboxTopK.max,
                class: "ttpr-input ttpr-mono ttpr-sandbox-topk",
                onChange: $
              }, null, 40, Gw), [
                [
                  Gt,
                  o.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", Yw, [
              c("span", Qw, g(f(n)("recall.sandboxExcludeRecent")), 1),
              Kt(c("input", {
                ref_key: "excludeInputRef",
                ref: s,
                "onUpdate:modelValue": O[2] || (O[2] = (W) => u.value = W),
                type: "number",
                min: f(F).excludeRecentLines.min,
                max: f(F).excludeRecentLines.max,
                class: "ttpr-input ttpr-mono ttpr-sandbox-exclude",
                onChange: U
              }, null, 40, Xw), [
                [
                  Gt,
                  u.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", Jw, [
              c("span", Zw, g(f(n)("recall.sandboxContextLines")), 1),
              Kt(c("input", {
                ref_key: "contextInputRef",
                ref: l,
                "onUpdate:modelValue": O[3] || (O[3] = (W) => d.value = W),
                type: "number",
                min: f(F).contextLines.min,
                max: f(F).contextLines.max,
                class: "ttpr-input ttpr-mono ttpr-sandbox-context",
                onChange: Z
              }, null, 40, ex), [
                [
                  Gt,
                  d.value,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            c("label", tx, [
              c("span", nx, g(f(n)("recall.sandboxRerankThreshold")), 1),
              Kt(c("input", {
                ref_key: "thresholdInputRef",
                ref: a,
                "onUpdate:modelValue": O[4] || (O[4] = (W) => x.value = W),
                type: "number",
                step: "0.05",
                min: f(F).rerankThreshold.min,
                max: f(F).rerankThreshold.max,
                class: "ttpr-input ttpr-mono ttpr-sandbox-threshold",
                placeholder: f(n)("recall.thresholdPlaceholder"),
                onChange: ne
              }, null, 40, rx), [
                [Gt, x.value]
              ])
            ]),
            c("label", sx, [
              c("span", lx, g(f(n)("recall.sandboxFilePath")), 1),
              Kt(c("input", {
                "onUpdate:modelValue": O[5] || (O[5] = (W) => v.value = W),
                type: "text",
                class: "ttpr-input ttpr-mono ttpr-sandbox-filepath",
                placeholder: f(n)("recall.sandboxFilePathPlaceholder"),
                autocomplete: "off",
                spellcheck: "false"
              }, null, 8, ax), [
                [Gt, v.value]
              ])
            ])
          ]),
          c("div", ix, [
            de(On, {
              size: "md",
              "label-position": "left",
              class: "ttpr-switch-row-full",
              checked: h.value,
              label: f(n)("recall.sandboxRerankToggle"),
              "input-class": "ttpr-sandbox-rerank-toggle",
              onChange: ge
            }, null, 8, ["checked", "label"])
          ]),
          c("div", ox, [
            de(Se, {
              name: "info",
              size: 12
            }),
            c("span", null, g(f(n)("recall.sandboxMaxTotalHitsHint", {
              maxHits: R.value,
              pullMaxHits: e.recallUi.settings.pull.maxTotalHits,
              limitMax: f(F).maxTotalHits.max
            })), 1)
          ]),
          y.value ? (S(), C("div", cx, g(y.value), 1)) : te("", !0),
          c("div", ux, [
            c("button", {
              type: "button",
              class: "ttpr-btn ttpr-recall-btn-primary ttpr-sandbox-run-btn",
              disabled: e.recallUi.sandboxRunning.value,
              onClick: ce
            }, [
              de(Se, {
                name: "play",
                size: 12
              }),
              c("span", null, g(e.recallUi.sandboxRunning.value ? f(n)("recall.sandboxRunning") : f(n)("recall.sandboxRun")), 1)
            ], 8, dx),
            e.recallUi.sandboxRunning.value ? (S(), C("button", {
              key: 0,
              type: "button",
              class: "ttpr-btn ttpr-recall-btn-warn ttpr-sandbox-cancel-btn",
              onClick: O[6] || (O[6] = (W) => e.recallUi.cancelSandboxSearch())
            }, [
              de(Se, {
                name: "stop",
                size: 12
              }),
              c("span", null, g(f(n)("recall.sandboxCancel")), 1)
            ])) : te("", !0)
          ])
        ]),
        e.recallUi.sandboxError.value ? (S(), C("div", fx, [
          de(Se, {
            name: "alert",
            size: 15
          }),
          c("span", null, g(e.recallUi.sandboxError.value), 1)
        ])) : te("", !0),
        I.value ? (S(), C(fe, { key: 1 }, [
          c("section", px, [
            K.value ? (S(), C("div", hx, [
              c("span", mx, g(f(n)("recall.sandboxAppliedTitle")), 1),
              c("div", gx, [
                c("span", vx, g(f(n)("recall.sandboxAppliedTopK", { n: K.value.topK })), 1),
                c("span", bx, g(f(n)("recall.sandboxAppliedExclude", { n: K.value.excludeRecentLines })), 1),
                c("span", yx, g(f(n)("recall.sandboxAppliedContext", { n: K.value.contextLines })), 1),
                c("span", wx, g(f(n)("recall.sandboxAppliedMaxHits", { n: K.value.maxTotalHits })), 1),
                c("span", xx, g(q.value), 1),
                K.value.filePath ? (S(), C("span", kx, g(f(n)("recall.sandboxAppliedFilePath", { path: K.value.filePath })), 1)) : te("", !0)
              ])
            ])) : te("", !0),
            c("div", _x, [
              c("span", Sx, g(f(n)("recall.traceTimings")), 1),
              c("span", Tx, g(f(n)("recall.traceCacheStats", {
                hits: I.value.trace.cacheHits,
                embedded: I.value.trace.embeddedCount
              })), 1)
            ]),
            c("div", Cx, [
              (S(!0), C(fe, null, je(G.value, (W) => (S(), C("div", {
                key: W.key,
                class: xe(["ttpr-recall-timing-seg", `is-${W.key}`]),
                style: Pt({ width: `${W.pct}%` })
              }, null, 6))), 128))
            ]),
            c("div", Ex, [
              (S(!0), C(fe, null, je(G.value, (W) => (S(), C("span", {
                key: W.key,
                class: "ttpr-recall-timing-item"
              }, [
                c("span", {
                  class: xe(["ttpr-recall-timing-dot", `is-${W.key}`])
                }, null, 2),
                c("span", null, g(W.label) + " " + g(Math.round(W.ms)) + "ms", 1)
              ]))), 128)),
              c("span", Rx, g(f(n)("recall.timingTotal")) + " " + g(Math.round(I.value.trace.timings.totalMs)) + "ms ", 1)
            ]),
            I.value.reasons.length > 0 ? (S(), C("ul", Ix, [
              (S(!0), C(fe, null, je(I.value.reasons, (W, Te) => (S(), C("li", {
                key: Te,
                class: "ttpr-recall-reason-item"
              }, [
                de(Se, {
                  name: "alert",
                  size: 13
                }),
                c("span", null, g(f(Ha)(W, f(n))), 1)
              ]))), 128))
            ])) : te("", !0)
          ]),
          c("section", Mx, [
            c("div", Ax, g(f(n)("recall.traceHits", { n: I.value.hits.length })), 1),
            I.value.hits.length === 0 ? (S(), C("div", Lx, g(f(n)("recall.sandboxNoHits")), 1)) : (S(), C("div", $x, [
              (S(!0), C(fe, null, je(I.value.hits, (W) => (S(), Et(Df, {
                key: `${I.value.traceId}-${W.lineNo}-${W.ordinal}`,
                hit: W
              }, null, 8, ["hit"]))), 128))
            ]))
          ]),
          c("section", Px, [
            c("div", Ox, [
              c("span", Dx, g(f(n)("recall.sandboxRenderedTitle")), 1),
              c("button", {
                type: "button",
                class: "ttpr-chip-btn",
                disabled: !I.value.renderedText,
                onClick: he
              }, [
                de(Se, {
                  name: E.value ? "check" : "copy",
                  size: 12
                }, null, 8, ["name"]),
                c("span", null, g(E.value ? f(n)("reader.copied") : f(n)("recall.sandboxCopyOutput")), 1)
              ], 8, Nx)
            ]),
            c("div", Fx, g(f(n)("recall.sandboxRenderedHint")), 1),
            c("pre", Ux, g(I.value.renderedText), 1)
          ])
        ], 64)) : te("", !0)
      ])
    ]));
  }
}), Hx = ["data-service"], zx = { class: "ttpr-recall-card-head ttpr-recall-model-head" }, Kx = { class: "ttpr-recall-card-title-wrap" }, qx = { class: "ttpr-recall-card-title" }, Wx = { class: "ttpr-recall-form-grid" }, Vx = { class: "ttpr-recall-field is-full" }, jx = { class: "ttpr-recall-field-label" }, Gx = ["data-model-field", "placeholder"], Yx = { class: "ttpr-recall-field-hint" }, Qx = { class: "ttpr-recall-field is-full" }, Xx = { class: "ttpr-recall-field-label" }, Jx = ["data-model-field", "placeholder"], Zx = { class: "ttpr-recall-field" }, e1 = { class: "ttpr-recall-field-label" }, t1 = ["min", "max", "placeholder"], n1 = { class: "ttpr-recall-field-hint" }, r1 = {
  key: 0,
  class: "ttpr-recall-guardrail-warn ttpr-recall-dim-warn",
  role: "note"
}, s1 = { class: "ttpr-recall-field" }, l1 = { class: "ttpr-recall-field-label" }, a1 = ["min", "max"], i1 = {
  key: 0,
  class: "ttpr-recall-guardrail-warn ttpr-recall-batch-warn",
  role: "note"
}, o1 = { class: "ttpr-recall-field is-full" }, c1 = { class: "ttpr-recall-label-row" }, u1 = ["for"], d1 = { class: "ttpr-recall-label-tools" }, f1 = ["id", "placeholder"], p1 = {
  key: 0,
  class: "ttpr-recall-guardrail-warn ttpr-recall-instruction-over-warn",
  role: "note"
}, h1 = { class: "ttpr-recall-field-hint" }, m1 = { class: "ttpr-recall-field" }, g1 = { class: "ttpr-recall-field-label" }, v1 = ["min", "max", "placeholder"], b1 = { class: "ttpr-recall-field" }, y1 = { class: "ttpr-recall-field-label" }, w1 = ["value"], x1 = { class: "ttpr-recall-field is-full" }, k1 = { class: "ttpr-recall-helper-callout" }, _1 = { class: "ttpr-recall-model-footer" }, S1 = { class: "ttpr-recall-switch-row" }, T1 = { class: "ttpr-recall-key-box" }, C1 = { class: "ttpr-recall-key-head" }, E1 = { class: "ttpr-recall-field-label" }, R1 = ["placeholder", "disabled", "onKeydown"], I1 = { class: "ttpr-recall-key-actions" }, M1 = ["disabled"], A1 = ["disabled"], L1 = {
  key: 0,
  class: "ttpr-recall-cred-error",
  role: "alert"
}, $1 = { class: "ttpr-recall-card-actions" }, P1 = ["disabled"], O1 = { class: "ttpr-recall-test-head" }, D1 = {
  key: 0,
  class: "ttpr-pill ttpr-mono ttpr-recall-test-error-code"
}, N1 = {
  key: 1,
  class: "ttpr-mono"
}, F1 = {
  key: 2,
  class: "ttpr-pill ttpr-pill-accent ttpr-recall-test-instruction-badge"
}, U1 = {
  key: 3,
  class: "ttpr-mono"
}, B1 = {
  key: 0,
  class: "ttpr-recall-test-url ttpr-mono"
}, H1 = {
  key: 1,
  class: "ttpr-recall-test-err"
}, z1 = "Given a story scene or clue query, retrieve relevant past plot summaries, character relationships, and foreshadowing", Zc = /* @__PURE__ */ wt({
  __name: "ModelConnectionForm",
  props: {
    service: {},
    recallUi: {}
  },
  setup(e, { expose: t }) {
    const n = e, { t: r } = Rt(), s = kr(Ba, null), l = ye(() => n.service === "embedding"), a = ye(() => `ttpr-recall-query-instruction-${n.service}`), i = ye(
      () => l.value ? n.recallUi.embeddingCredential.value : n.recallUi.rerankCredential.value
    ), o = ye(
      () => l.value ? "https://dashscope.aliyuncs.com/compatible-mode/v1" : "https://api.siliconflow.cn/v1"
    ), u = ye(
      () => l.value ? "qwen3.7-text-embedding-flash" : "BAAI/bge-reranker-v2-m3"
    ), d = /* @__PURE__ */ oe(
      l.value ? n.recallUi.settings.embedding.endpoint : n.recallUi.settings.rerank.endpoint
    ), v = /* @__PURE__ */ oe(
      l.value ? n.recallUi.settings.embedding.model : n.recallUi.settings.rerank.model
    ), h = /* @__PURE__ */ oe(
      n.recallUi.settings.embedding.dimensions === null ? "" : String(n.recallUi.settings.embedding.dimensions)
    ), x = /* @__PURE__ */ oe(n.recallUi.settings.embedding.batchSize), y = /* @__PURE__ */ oe(
      n.recallUi.settings.embedding.queryInstruction ?? ""
    ), E = /* @__PURE__ */ oe(
      n.recallUi.settings.rerank.threshold === null ? "" : String(n.recallUi.settings.rerank.threshold)
    ), L = /* @__PURE__ */ oe(n.recallUi.settings.rerank.concurrency), m = /* @__PURE__ */ oe(
      l.value ? n.recallUi.settings.embedding.useProxy : n.recallUi.settings.rerank.useProxy
    ), b = /* @__PURE__ */ oe(n.recallUi.settings.rerank.enabled);
    Wt(
      () => n.recallUi.settings.embedding,
      (D) => {
        l.value && (d.value = D.endpoint, v.value = D.model, h.value = D.dimensions === null ? "" : String(D.dimensions), x.value = D.batchSize, m.value = D.useProxy, y.value = D.queryInstruction ?? "");
      },
      { deep: !0 }
    ), Wt(
      () => n.recallUi.settings.rerank,
      (D) => {
        l.value || (d.value = D.endpoint, v.value = D.model, E.value = D.threshold === null ? "" : String(D.threshold), L.value = D.concurrency, m.value = D.useProxy, b.value = D.enabled);
      },
      { deep: !0 }
    );
    const p = /* @__PURE__ */ oe(null), _ = /* @__PURE__ */ oe(!1), T = /* @__PURE__ */ oe(!1), k = /* @__PURE__ */ oe(null), A = /* @__PURE__ */ oe(!1), R = /* @__PURE__ */ oe(!1), I = /* @__PURE__ */ oe(null);
    let K = !1;
    Wt(
      [
        d,
        v,
        h,
        x,
        y,
        E,
        L,
        m,
        b,
        () => i.value.configured,
        () => i.value.maskedPreview,
        () => i.value.storage
      ],
      () => {
        K || (I.value = null);
      },
      { flush: "sync" }
    );
    const q = ye(() => {
      const D = I.value;
      if (!D || D.ok) return null;
      if (D.errorCode && Nf[D.errorCode.trim()]) {
        const z = Ha(D.errorCode, r);
        return D.errorMessage && D.errorMessage.trim() && D.errorMessage.trim() !== D.errorCode.trim() ? `${z} (${D.errorMessage})` : z;
      }
      return D.errorMessage ?? null;
    }), G = ye(() => T.value || n.recallUi.credentialBusy.value), $ = ye(() => !!i.value.error), U = ye(() => $.value ? "is-error" : i.value.configured ? "is-configured" : "is-unconfigured"), Z = ye(() => $.value ? r("recall.apiKeyStatusError") : i.value.configured ? i.value.maskedPreview ? r("recall.apiKeyConfigured", { preview: i.value.maskedPreview }) : r("recall.apiKeyConfiguredNoPreview") : r("recall.apiKeyUnconfigured"));
    function ne(D) {
      return Array.from(D).length;
    }
    function ge(D, z) {
      const Q = Array.from(D);
      return Q.length <= z ? D : Q.slice(0, z).join("");
    }
    function re(D) {
      if (D == null) return null;
      const z = String(D).trim();
      if (!z) return null;
      const Q = Number(z);
      return !Number.isFinite(Q) || Q <= 0 ? null : Math.floor(Q);
    }
    function ce(D) {
      if (D == null) return null;
      const z = String(D).trim();
      if (!z) return null;
      const Q = Number(z);
      return Number.isFinite(Q) ? Math.max(
        F.rerankThreshold.min,
        Math.min(F.rerankThreshold.max, Q)
      ) : null;
    }
    function he() {
      const D = x.value;
      if (D === "" || D === null || D === void 0)
        return n.recallUi.settings.embedding.batchSize;
      const z = Number(D);
      return Number.isFinite(z) ? Math.max(
        F.embeddingBatchSize.min,
        Math.min(F.embeddingBatchSize.max, Math.floor(z))
      ) : n.recallUi.settings.embedding.batchSize;
    }
    const B = ye(() => ne(y.value)), O = ye(
      () => B.value > F.queryInstructionMaxCodePoints
    ), W = ye(() => {
      if (!l.value) return null;
      const D = v.value.trim().toLowerCase();
      return D ? ff.find((z) => D.includes(z.match)) ?? null : null;
    }), Te = ye(() => {
      const D = W.value;
      if (!D) return null;
      const z = re(h.value);
      return z === null || D.allowedDimensions.includes(z) ? null : r("recall.dimensionsGuardrailWarn", {
        model: D.label,
        allowed: D.allowedDimensions.join("/"),
        current: z
      });
    }), $e = ye(() => {
      const D = W.value;
      if (!D) return null;
      const z = re(x.value);
      return z === null || z <= D.maxBatchSize ? null : r("recall.batchSizeGuardrailWarn", {
        model: D.label,
        max: D.maxBatchSize,
        current: z
      });
    });
    function Ie(D) {
      const z = D?.onlyIfDirty ?? !1;
      if (l.value) {
        const Ve = n.recallUi.settings.embedding, se = d.value.trim(), me = v.value.trim(), we = re(h.value), Ae = we === null ? null : Math.max(
          F.embeddingDimensions.min,
          Math.min(F.embeddingDimensions.max, we)
        ), Fe = he(), Be = ge(
          y.value.trim(),
          F.queryInstructionMaxCodePoints
        ), pt = m.value;
        d.value = se, v.value = me, h.value = Ae === null ? "" : String(Ae), x.value = Fe, y.value = Be;
        const kt = se !== Ve.endpoint || me !== Ve.model || Ae !== Ve.dimensions || Fe !== Ve.batchSize || pt !== Ve.useProxy || Be !== (Ve.queryInstruction ?? "");
        return z && !kt ? void 0 : n.recallUi.updateSettings({
          embedding: {
            ...Ve,
            endpoint: se,
            model: me,
            dimensions: Ae,
            batchSize: Fe,
            useProxy: pt,
            queryInstruction: Be
          }
        });
      }
      const Q = n.recallUi.settings.rerank, pe = b.value, ve = d.value.trim(), Ee = v.value.trim(), Pe = ce(E.value), Ne = L.value === 3 ? 3 : 2, qe = m.value;
      d.value = ve, v.value = Ee, E.value = Pe === null ? "" : String(Pe), L.value = Ne;
      const Ge = pe !== Q.enabled || ve !== Q.endpoint || Ee !== Q.model || Pe !== Q.threshold || Ne !== Q.concurrency || qe !== Q.useProxy;
      if (!(z && !Ge))
        return n.recallUi.updateSettings({
          rerank: {
            ...Q,
            enabled: pe,
            endpoint: ve,
            model: Ee,
            threshold: Pe,
            concurrency: Ne,
            useProxy: qe
          }
        });
    }
    function He() {
      return Ie({ onlyIfDirty: !0 });
    }
    const Ke = s?.register(He);
    ks(() => {
      Ke?.();
    }), t({ flushDrafts: He });
    function Ce() {
      Ie();
    }
    function ze() {
      y.value = z1, Ie();
    }
    function M(D) {
      b.value = D.target.checked, Ie();
    }
    function P(D) {
      m.value = D.target.checked, Ie();
    }
    function Y(D) {
      const z = Number(D.target.value);
      L.value = z === 3 ? 3 : 2, Ie();
    }
    function ee() {
      _.value = !!p.value?.value.trim(), k.value = null, I.value = null;
    }
    async function H() {
      const D = p.value, z = D?.value.trim() ?? "";
      if (!(!z || G.value)) {
        D && (D.value = ""), _.value = !1, T.value = !0, k.value = null, A.value = !1, I.value = null;
        try {
          await n.recallUi.saveCredential(n.service, z), !i.value.error && !n.recallUi.credentialError.value && (k.value = r("recall.apiKeySavedHint"));
        } catch (Q) {
          A.value = !0, k.value = Q instanceof Error ? Q.message : String(Q);
        } finally {
          T.value = !1;
        }
      }
    }
    async function V() {
      if (!G.value) {
        p.value && (p.value.value = ""), _.value = !1, T.value = !0, k.value = null, A.value = !1, I.value = null;
        try {
          await n.recallUi.clearCredential(n.service), !i.value.error && !n.recallUi.credentialError.value && (k.value = r("recall.apiKeyClearedHint"));
        } catch (D) {
          A.value = !0, k.value = D instanceof Error ? D.message : String(D);
        } finally {
          T.value = !1;
        }
      }
    }
    async function J() {
      if (R.value) return;
      R.value = !0, I.value = null;
      const D = Date.now(), z = p.value?.value.trim() || void 0;
      try {
        K = !0;
        try {
          const Ne = s ? s.flushAll() : He();
          Ne && await Ne;
        } finally {
          K = !1;
        }
        const Q = re(h.value), pe = Q === null ? null : Math.max(
          F.embeddingDimensions.min,
          Math.min(F.embeddingDimensions.max, Q)
        ), ve = he(), Ee = ge(
          y.value.trim(),
          F.queryInstructionMaxCodePoints
        ), Pe = {
          endpoint: d.value.trim(),
          model: v.value.trim(),
          ...l.value ? {
            dimensions: pe,
            batchSize: ve,
            queryInstruction: Ee
          } : {},
          useProxy: m.value,
          ...z ? { ephemeralApiKey: z } : {}
        };
        I.value = await n.recallUi.testModel(n.service, Pe);
      } catch (Q) {
        I.value = {
          ok: !1,
          service: n.service,
          latencyMs: Math.max(0, Date.now() - D),
          resolvedUrl: "",
          errorMessage: Q instanceof Error ? Q.message : String(Q)
        };
      } finally {
        R.value = !1;
      }
    }
    function ue(D) {
      return D.map((z) => Number.isFinite(z) ? z.toFixed(3) : "—").join(", ");
    }
    return (D, z) => (S(), C("section", {
      class: "ttpr-recall-card ttpr-recall-model-card",
      "data-service": e.service
    }, [
      c("div", zx, [
        c("div", Kx, [
          de(Se, {
            name: "plug",
            size: 15,
            class: "ttpr-recall-card-icon"
          }),
          c("h3", qx, g(l.value ? f(r)("recall.embeddingTitle") : f(r)("recall.rerankTitle")), 1),
          l.value ? te("", !0) : (S(), C("span", {
            key: 0,
            class: xe(["ttpr-pill ttpr-recall-cred-pill", U.value])
          }, [
            de(Se, {
              name: $.value ? "alert" : "key",
              size: 11
            }, null, 8, ["name"]),
            c("span", null, g(Z.value), 1)
          ], 2))
        ]),
        l.value ? (S(), C("span", {
          key: 0,
          class: xe(["ttpr-pill ttpr-recall-cred-pill", U.value])
        }, [
          de(Se, {
            name: $.value ? "alert" : "key",
            size: 11
          }, null, 8, ["name"]),
          c("span", null, g(Z.value), 1)
        ], 2)) : (S(), Et(On, {
          key: 1,
          size: "md",
          "label-position": "left",
          class: "ttpr-recall-rerank-toggle",
          checked: b.value,
          label: f(r)("recall.rerankEnableShort"),
          "aria-label": f(r)("recall.rerankEnable"),
          "input-class": "ttpr-recall-rerank-toggle-input",
          onChange: M
        }, null, 8, ["checked", "label", "aria-label"]))
      ]),
      c("div", Wx, [
        c("label", Vx, [
          c("span", jx, g(f(r)("recall.endpointLabel")), 1),
          Kt(c("input", {
            "onUpdate:modelValue": z[0] || (z[0] = (Q) => d.value = Q),
            type: "text",
            "data-model-field": `${e.service}-endpoint`,
            class: "ttpr-input ttpr-mono",
            placeholder: o.value,
            autocomplete: "off",
            spellcheck: "false",
            onChange: Ce
          }, null, 40, Gx), [
            [Gt, d.value]
          ]),
          c("span", Yx, g(f(r)("recall.endpointHint")), 1)
        ]),
        c("label", Qx, [
          c("span", Xx, g(f(r)("recall.modelLabel")), 1),
          Kt(c("input", {
            "onUpdate:modelValue": z[1] || (z[1] = (Q) => v.value = Q),
            type: "text",
            "data-model-field": `${e.service}-model`,
            class: "ttpr-input ttpr-mono",
            placeholder: u.value,
            autocomplete: "off",
            spellcheck: "false",
            onChange: Ce
          }, null, 40, Jx), [
            [Gt, v.value]
          ])
        ]),
        l.value ? (S(), C(fe, { key: 0 }, [
          c("label", Zx, [
            c("span", e1, g(f(r)("recall.dimensionsLabel")), 1),
            Kt(c("input", {
              "onUpdate:modelValue": z[2] || (z[2] = (Q) => h.value = Q),
              type: "number",
              min: f(F).embeddingDimensions.min,
              max: f(F).embeddingDimensions.max,
              "data-embedding-field": "dimensions",
              class: "ttpr-input ttpr-mono",
              placeholder: f(r)("recall.dimensionsPlaceholder"),
              onChange: Ce
            }, null, 40, t1), [
              [Gt, h.value]
            ]),
            c("span", n1, g(f(r)("recall.dimensionsHint")), 1),
            Te.value ? (S(), C("span", r1, [
              de(Se, {
                name: "alert",
                size: 12
              }),
              c("span", null, g(Te.value), 1)
            ])) : te("", !0)
          ]),
          c("label", s1, [
            c("span", l1, g(f(r)("recall.batchSizeLabel")), 1),
            Kt(c("input", {
              "onUpdate:modelValue": z[3] || (z[3] = (Q) => x.value = Q),
              type: "number",
              min: f(F).embeddingBatchSize.min,
              max: f(F).embeddingBatchSize.max,
              "data-embedding-field": "batchSize",
              class: "ttpr-input ttpr-mono",
              onChange: Ce
            }, null, 40, a1), [
              [
                Gt,
                x.value,
                void 0,
                { number: !0 }
              ]
            ]),
            $e.value ? (S(), C("span", i1, [
              de(Se, {
                name: "alert",
                size: 12
              }),
              c("span", null, g($e.value), 1)
            ])) : te("", !0)
          ]),
          c("div", o1, [
            c("div", c1, [
              c("label", {
                for: a.value,
                class: "ttpr-recall-field-label"
              }, g(f(r)("recall.queryInstructionLabel")), 9, u1),
              c("div", d1, [
                c("span", {
                  class: xe(["ttpr-recall-char-count ttpr-mono", { "is-over": O.value }])
                }, g(f(r)("recall.queryInstructionCount", {
                  count: B.value,
                  max: f(F).queryInstructionMaxCodePoints
                })), 3),
                c("button", {
                  type: "button",
                  class: "ttpr-chip-btn ttpr-recall-preset-btn",
                  onClick: ze
                }, g(f(r)("recall.queryInstructionPresetBtn")), 1)
              ])
            ]),
            Kt(c("textarea", {
              id: a.value,
              "onUpdate:modelValue": z[4] || (z[4] = (Q) => y.value = Q),
              rows: "2",
              "data-embedding-field": "queryInstruction",
              class: "ttpr-input ttpr-recall-instruction-textarea",
              placeholder: f(r)("recall.queryInstructionPlaceholder"),
              spellcheck: "false",
              onChange: Ce
            }, null, 40, f1), [
              [Gt, y.value]
            ]),
            O.value ? (S(), C("span", p1, [
              de(Se, {
                name: "alert",
                size: 12
              }),
              c("span", null, g(f(r)("recall.queryInstructionOverLimit", {
                max: f(F).queryInstructionMaxCodePoints
              })), 1)
            ])) : te("", !0),
            c("span", h1, g(f(r)("recall.queryInstructionHint")), 1)
          ])
        ], 64)) : (S(), C(fe, { key: 1 }, [
          c("label", m1, [
            c("span", g1, g(f(r)("recall.thresholdLabel")), 1),
            Kt(c("input", {
              "onUpdate:modelValue": z[5] || (z[5] = (Q) => E.value = Q),
              type: "number",
              step: "0.05",
              min: f(F).rerankThreshold.min,
              max: f(F).rerankThreshold.max,
              "data-rerank-field": "threshold",
              class: "ttpr-input ttpr-mono",
              placeholder: f(r)("recall.thresholdPlaceholder"),
              onChange: Ce
            }, null, 40, v1), [
              [Gt, E.value]
            ])
          ]),
          c("label", b1, [
            c("span", y1, g(f(r)("recall.concurrencyLabel")), 1),
            c("select", {
              class: "ttpr-select ttpr-mono",
              value: L.value,
              onChange: Y
            }, [...z[6] || (z[6] = [
              c("option", { value: 2 }, "2", -1),
              c("option", { value: 3 }, "3", -1)
            ])], 40, w1)
          ]),
          c("div", x1, [
            c("div", k1, [
              de(Se, {
                name: "info",
                size: 13
              }),
              c("span", null, g(f(r)("recall.rerankHelperCallout")), 1)
            ])
          ])
        ], 64))
      ]),
      c("div", _1, [
        c("div", S1, [
          de(On, {
            size: "md",
            "label-position": "left",
            class: "ttpr-switch-row-full",
            checked: m.value,
            label: f(r)("recall.useProxy"),
            "input-class": `ttpr-recall-proxy-toggle-${e.service}`,
            onChange: P
          }, null, 8, ["checked", "label", "input-class"])
        ]),
        c("div", T1, [
          c("div", C1, [
            c("span", E1, g(f(r)("recall.apiKeyLabel")), 1)
          ]),
          c("input", {
            ref_key: "keyInputRef",
            ref: p,
            type: "password",
            class: "ttpr-input ttpr-mono ttpr-recall-key-input",
            placeholder: f(r)("recall.apiKeyPlaceholder"),
            disabled: G.value,
            autocomplete: "off",
            spellcheck: "false",
            onInput: ee,
            onKeydown: Yn(en(H, ["prevent"]), ["enter"])
          }, null, 40, R1),
          c("div", I1, [
            c("button", {
              type: "button",
              class: "ttpr-btn ttpr-btn-ghost ttpr-recall-clear-key-btn",
              disabled: !i.value.configured || G.value,
              onClick: V
            }, g(f(r)("recall.apiKeyClear")), 9, M1),
            c("button", {
              type: "button",
              class: "ttpr-btn ttpr-recall-btn-primary ttpr-recall-save-key-btn",
              disabled: !_.value || G.value,
              onClick: H
            }, g(G.value ? f(r)("recall.apiKeySaving") : f(r)("recall.apiKeySave")), 9, A1)
          ]),
          i.value.error ? (S(), C("div", L1, [
            de(Se, {
              name: "alert",
              size: 13
            }),
            c("span", null, g(i.value.error), 1)
          ])) : te("", !0),
          k.value ? (S(), C("div", {
            key: 1,
            class: xe(["ttpr-recall-key-notice", { "is-error": A.value }])
          }, g(k.value), 3)) : te("", !0)
        ]),
        c("div", $1, [
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-btn-block ttpr-recall-test-btn",
            disabled: R.value,
            onClick: J
          }, [
            de(Se, {
              name: "plug",
              size: 13
            }),
            c("span", null, g(R.value ? f(r)("recall.testing") : f(r)("recall.testConnection")), 1)
          ], 8, P1)
        ]),
        I.value ? (S(), C("div", {
          key: 0,
          class: xe(["ttpr-recall-test-result", I.value.ok ? "is-ok" : "is-err"]),
          role: "status"
        }, [
          c("div", O1, [
            c("strong", null, g(I.value.ok ? f(r)("recall.testOk", { ms: Math.round(I.value.latencyMs) }) : f(r)("recall.testFailed", { ms: Math.round(I.value.latencyMs) })), 1),
            !I.value.ok && I.value.errorCode ? (S(), C("span", D1, g(f(r)("recall.testErrorCode", { code: I.value.errorCode })), 1)) : te("", !0),
            I.value.ok && I.value.dimensions !== void 0 ? (S(), C("span", N1, g(f(r)("recall.testDimensions", { dim: I.value.dimensions })), 1)) : te("", !0),
            I.value.testedWithInstruction ? (S(), C("span", F1, g(f(r)("recall.testWithInstruction")), 1)) : te("", !0),
            I.value.ok && I.value.sampleScores && I.value.sampleScores.length > 0 ? (S(), C("span", U1, g(f(r)("recall.testScores", { scores: ue(I.value.sampleScores) })), 1)) : te("", !0)
          ]),
          I.value.resolvedUrl ? (S(), C("div", B1, g(f(r)("recall.testResolvedUrl", { url: I.value.resolvedUrl })), 1)) : te("", !0),
          !I.value.ok && q.value ? (S(), C("div", H1, g(q.value), 1)) : te("", !0)
        ], 2)) : te("", !0)
      ])
    ], 8, Hx));
  }
}), K1 = { class: "ttpr-recall-card ttpr-recall-index-card" }, q1 = { class: "ttpr-recall-card-head" }, W1 = { class: "ttpr-recall-card-title-wrap" }, V1 = { class: "ttpr-recall-card-title" }, j1 = ["disabled"], G1 = {
  key: 0,
  class: "ttpr-recall-empty-inline"
}, Y1 = {
  key: 1,
  class: "ttpr-recall-empty-inline"
}, Q1 = { class: "ttpr-recall-index-meta" }, X1 = { class: "ttpr-recall-meta-item" }, J1 = { class: "ttpr-recall-meta-label" }, Z1 = { class: "ttpr-recall-meta-val ttpr-mono" }, ek = { class: "ttpr-recall-meta-path" }, tk = {
  key: 0,
  class: "ttpr-pill ttpr-recall-source-pill"
}, nk = { class: "ttpr-recall-meta-item" }, rk = { class: "ttpr-recall-meta-label" }, sk = { class: "ttpr-recall-meta-val" }, lk = { class: "ttpr-recall-meta-item" }, ak = { class: "ttpr-recall-meta-label" }, ik = { class: "ttpr-recall-meta-val ttpr-mono" }, ok = { class: "ttpr-recall-meta-item" }, ck = { class: "ttpr-recall-meta-label" }, uk = { class: "ttpr-recall-meta-val ttpr-mono" }, dk = { class: "ttpr-recall-coverage" }, fk = { class: "ttpr-recall-coverage-head" }, pk = { class: "ttpr-mono" }, hk = ["aria-valuenow"], mk = { class: "ttpr-recall-stat-grid" }, gk = { class: "ttpr-recall-stat-box" }, vk = { class: "ttpr-recall-stat-label" }, bk = { class: "ttpr-recall-stat-num ttpr-mono" }, yk = { class: "ttpr-recall-stat-box" }, wk = { class: "ttpr-recall-stat-label" }, xk = { class: "ttpr-recall-stat-num ttpr-mono" }, kk = { class: "ttpr-recall-stat-label" }, _k = { class: "ttpr-recall-stat-num ttpr-mono" }, Sk = { class: "ttpr-recall-stat-box" }, Tk = { class: "ttpr-recall-stat-label" }, Ck = { class: "ttpr-recall-stat-num ttpr-mono" }, Ek = { class: "ttpr-recall-stat-label" }, Rk = { class: "ttpr-recall-stat-num ttpr-mono" }, Ik = { class: "ttpr-recall-stat-box" }, Mk = { class: "ttpr-recall-stat-label" }, Ak = { class: "ttpr-recall-stat-num ttpr-mono" }, Lk = { class: "ttpr-recall-rebuild-head" }, $k = {
  key: 0,
  class: "ttpr-mono"
}, Pk = {
  key: 0,
  class: "ttpr-recall-progress-track"
}, Ok = {
  key: 1,
  class: "ttpr-recall-rebuild-msg"
}, Dk = { class: "ttpr-recall-index-actions" }, Nk = ["disabled"], Fk = ["disabled"], Uk = ["disabled"], Bk = ["disabled"], Hk = ["disabled"], zk = { class: "ttpr-recall-field-hint ttpr-recall-force-rebuild-hint" }, Kk = {
  key: 4,
  class: "ttpr-recall-confirm-bar",
  role: "alert"
}, qk = { class: "ttpr-recall-confirm-text" }, Wk = { class: "ttpr-recall-confirm-actions" }, Vk = ["disabled"], jk = ["disabled"], Gk = /* @__PURE__ */ wt({
  __name: "RecallIndexPanel",
  props: {
    recallUi: {}
  },
  setup(e) {
    const t = e, { t: n } = Rt(), r = kr(Ba, null), s = /* @__PURE__ */ oe(!1), l = /* @__PURE__ */ oe(!1), a = ye(() => t.recallUi.indexStats.value), i = ye(() => t.recallUi.rebuildProgress.value), o = ye(
      () => i.value.phase === "scanning" || i.value.phase === "embedding" || i.value.phase === "saving"
    ), u = ye(() => {
      const L = a.value;
      return !L || L.uniqueEntries <= 0 ? 0 : Math.min(100, Math.round(L.indexedUnique / L.uniqueEntries * 100));
    }), d = ye(() => {
      const L = i.value;
      return L.phase === "done" ? 100 : L.totalUnique <= 0 ? 0 : Math.min(100, Math.round(L.completedUnique / L.totalUnique * 100));
    }), v = ye(() => {
      const L = i.value;
      return L.phase === "embedding" ? n("recall.rebuildPhase.embedding", {
        current: L.currentBatch,
        total: Math.max(1, L.totalBatches)
      }) : L.phase === "done" ? n("recall.rebuildPhase.done", {
        cached: L.cachedUnique,
        added: L.newlyEmbedded
      }) : n(`recall.rebuildPhase.${L.phase}`);
    }), h = ye(() => {
      const L = a.value?.pathSource;
      return L ? n(`recall.pathSource.${L}`) : null;
    });
    function x(L) {
      return !Number.isFinite(L) || L <= 0 ? "0 B" : L < 1024 ? `${Math.round(L)} B` : L < 1024 * 1024 ? `${(L / 1024).toFixed(1)} KB` : `${(L / (1024 * 1024)).toFixed(2)} MB`;
    }
    async function y(L = !1) {
      if (o.value || l.value) return;
      const m = r?.flushAll();
      m && await m, L ? await t.recallUi.startRebuild({ force: !0 }) : await t.recallUi.startRebuild();
    }
    async function E(L) {
      if (!(l.value || o.value)) {
        l.value = !0;
        try {
          await t.recallUi.clearVectorCache(L), L === "all" && (s.value = !1);
        } finally {
          l.value = !1;
        }
      }
    }
    return (L, m) => (S(), C("section", K1, [
      c("div", q1, [
        c("div", W1, [
          de(Se, {
            name: "database",
            size: 15,
            class: "ttpr-recall-card-icon"
          }),
          c("h3", V1, g(f(n)("recall.indexTitle")), 1),
          a.value ? (S(), C("span", {
            key: 0,
            class: xe(["ttpr-pill ttpr-mono", u.value === 100 ? "ttpr-pill-target" : "ttpr-pill-accent"])
          }, g(u.value) + "% ", 3)) : te("", !0)
        ]),
        c("button", {
          type: "button",
          class: "ttpr-chip-btn ttpr-recall-refresh-stats-btn",
          disabled: e.recallUi.indexStatsLoading.value,
          onClick: m[0] || (m[0] = (b) => e.recallUi.refreshIndexStats())
        }, [
          de(Se, {
            name: "refresh",
            size: 12
          }),
          c("span", null, g(f(n)("recall.indexRefresh")), 1)
        ], 8, j1)
      ]),
      e.recallUi.indexStatsLoading.value && !a.value ? (S(), C("div", G1, g(f(n)("recall.indexLoading")), 1)) : a.value ? (S(), C(fe, { key: 2 }, [
        c("div", Q1, [
          c("div", X1, [
            c("span", J1, g(f(n)("recall.indexPath")), 1),
            c("span", Z1, [
              c("span", ek, g(a.value.resolvedPath ?? "—"), 1),
              h.value ? (S(), C("span", tk, g(h.value), 1)) : te("", !0)
            ])
          ]),
          c("div", nk, [
            c("span", rk, g(f(n)("recall.indexBaseFloor")), 1),
            c("span", sk, g(a.value.baseMessageIndex !== null ? f(n)("versions.floor", { n: a.value.baseMessageIndex }) : "—"), 1)
          ]),
          c("div", lk, [
            c("span", ak, g(f(n)("recall.indexModel")), 1),
            c("span", ik, g(a.value.modelFingerprint || "—"), 1)
          ]),
          c("div", ok, [
            c("span", ck, g(f(n)("recall.indexDimensions")), 1),
            c("span", uk, g(a.value.actualDimensions !== null ? `${a.value.actualDimensions}d` : "—"), 1)
          ])
        ]),
        c("div", dk, [
          c("div", fk, [
            c("span", null, g(f(n)("recall.indexCoverage")), 1),
            c("span", pk, g(a.value.indexedUnique) + " / " + g(a.value.uniqueEntries) + " (" + g(u.value) + "%) ", 1)
          ]),
          c("div", {
            class: "ttpr-recall-progress-track",
            role: "progressbar",
            "aria-valuenow": u.value,
            "aria-valuemin": "0",
            "aria-valuemax": "100"
          }, [
            c("div", {
              class: "ttpr-recall-progress-fill",
              style: Pt({ width: `${u.value}%` })
            }, null, 4)
          ], 8, hk)
        ]),
        c("div", mk, [
          c("div", gk, [
            c("span", vk, g(f(n)("recall.indexLines")), 1),
            c("strong", bk, g(a.value.totalLogicalLines), 1)
          ]),
          c("div", yk, [
            c("span", wk, g(f(n)("recall.indexUnique")), 1),
            c("strong", xk, g(a.value.uniqueEntries), 1)
          ]),
          c("div", {
            class: xe(["ttpr-recall-stat-box", { "is-warn": a.value.pendingUnique > 0 }])
          }, [
            c("span", kk, g(f(n)("recall.indexPending")), 1),
            c("strong", _k, g(a.value.pendingUnique), 1)
          ], 2),
          c("div", Sk, [
            c("span", Tk, g(f(n)("recall.indexOtherBranch")), 1),
            c("strong", Ck, g(a.value.otherBranchEntries), 1)
          ]),
          c("div", {
            class: xe(["ttpr-recall-stat-box ttpr-recall-old-model-box", { "is-warn": a.value.oldModelEntries > 0 || a.value.oldModelBuckets > 0 }])
          }, [
            c("span", Ek, g(f(n)("recall.indexOldModel")), 1),
            c("strong", Rk, g(f(n)("recall.indexOldModelDetail", {
              entries: a.value.oldModelEntries,
              buckets: a.value.oldModelBuckets
            })), 1)
          ], 2),
          c("div", Ik, [
            c("span", Mk, g(f(n)("recall.indexSize")), 1),
            c("strong", Ak, g(x(a.value.estimatedBytes)), 1)
          ])
        ])
      ], 64)) : (S(), C("div", Y1, g(f(n)("recall.indexNoStats")), 1)),
      i.value.phase !== "idle" ? (S(), C("div", {
        key: 3,
        class: xe(["ttpr-recall-rebuild-box", `is-${i.value.phase}`]),
        role: "status"
      }, [
        c("div", Lk, [
          c("span", null, g(v.value), 1),
          i.value.totalUnique > 0 ? (S(), C("span", $k, g(f(n)("recall.rebuildProgressCount", {
            completed: i.value.completedUnique,
            total: i.value.totalUnique
          })), 1)) : te("", !0)
        ]),
        o.value || i.value.phase === "done" ? (S(), C("div", Pk, [
          c("div", {
            class: "ttpr-recall-progress-fill",
            style: Pt({ width: `${d.value}%` })
          }, null, 4)
        ])) : te("", !0),
        i.value.message ? (S(), C("div", Ok, g(i.value.message), 1)) : te("", !0)
      ], 2)) : te("", !0),
      c("div", Dk, [
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-primary ttpr-recall-rebuild-btn",
          disabled: o.value || l.value,
          onClick: m[1] || (m[1] = (b) => y(!1))
        }, [
          de(Se, {
            name: "play",
            size: 12
          }),
          c("span", null, g(f(n)("recall.indexRebuild")), 1)
        ], 8, Nk),
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-warn ttpr-recall-force-rebuild-btn",
          disabled: o.value || l.value,
          onClick: m[2] || (m[2] = (b) => y(!0))
        }, [
          de(Se, {
            name: "refresh",
            size: 12
          }),
          c("span", null, g(f(n)("recall.indexForceRebuild")), 1)
        ], 8, Fk),
        o.value ? (S(), C("button", {
          key: 0,
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-warn ttpr-recall-cancel-rebuild-btn",
          onClick: m[3] || (m[3] = (b) => e.recallUi.cancelRebuild())
        }, [
          de(Se, {
            name: "stop",
            size: 12
          }),
          c("span", null, g(f(n)("recall.indexCancel")), 1)
        ])) : te("", !0),
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-clear-old-btn",
          disabled: o.value || l.value,
          onClick: m[4] || (m[4] = (b) => E("old-models"))
        }, [
          de(Se, {
            name: "trash",
            size: 12
          }),
          c("span", null, g(f(n)("recall.indexClearOld")), 1)
        ], 8, Uk),
        c("button", {
          type: "button",
          class: "ttpr-btn ttpr-recall-clear-chat-btn",
          disabled: o.value || l.value,
          onClick: m[5] || (m[5] = (b) => E("current-chat"))
        }, [
          de(Se, {
            name: "trash",
            size: 12
          }),
          c("span", null, g(f(n)("recall.indexClearChat")), 1)
        ], 8, Bk),
        s.value ? te("", !0) : (S(), C("button", {
          key: 1,
          type: "button",
          class: "ttpr-btn ttpr-recall-btn-danger ttpr-recall-clear-all-btn",
          disabled: o.value || l.value,
          onClick: m[6] || (m[6] = (b) => s.value = !0)
        }, [
          de(Se, {
            name: "trash",
            size: 12
          }),
          c("span", null, g(f(n)("recall.indexClearAll")), 1)
        ], 8, Hk))
      ]),
      c("div", zk, g(f(n)("recall.indexForceRebuildHint")), 1),
      s.value ? (S(), C("div", Kk, [
        c("div", qk, [
          de(Se, {
            name: "alert",
            size: 14
          }),
          c("span", null, g(f(n)("recall.indexConfirmClearAll")), 1)
        ]),
        c("div", Wk, [
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-recall-btn-danger ttpr-recall-confirm-clear-all-btn",
            disabled: l.value,
            onClick: m[7] || (m[7] = (b) => E("all"))
          }, g(f(n)("recall.indexConfirmYes")), 9, Vk),
          c("button", {
            type: "button",
            class: "ttpr-btn ttpr-btn-ghost",
            disabled: l.value,
            onClick: m[8] || (m[8] = (b) => s.value = !1)
          }, g(f(n)("recall.indexConfirmNo")), 9, jk)
        ])
      ])) : te("", !0)
    ]));
  }
}), Yk = { class: "ttpr-recall-settings-inner" }, Qk = { class: "ttpr-recall-card ttpr-recall-master-card" }, Xk = { class: "ttpr-recall-master-row" }, Jk = { class: "ttpr-recall-master-copy" }, Zk = { class: "ttpr-recall-master-title" }, e0 = { class: "ttpr-recall-card-desc" }, t0 = { class: "ttpr-recall-status-pills" }, n0 = { class: "ttpr-pill ttpr-recall-neutral-pill" }, r0 = {
  key: 0,
  class: "ttpr-inline-hint is-warning ttpr-recall-notice"
}, s0 = { class: "ttpr-recall-models-grid" }, l0 = { class: "ttpr-recall-card" }, a0 = { class: "ttpr-recall-card-head" }, i0 = { class: "ttpr-recall-card-title-wrap" }, o0 = { class: "ttpr-recall-card-title" }, c0 = { class: "ttpr-recall-two-col" }, u0 = { class: "ttpr-recall-subsection" }, d0 = { class: "ttpr-recall-field-label" }, f0 = { class: "ttpr-pill-group" }, p0 = {
  key: 0,
  class: "ttpr-recall-detected-box"
}, h0 = {
  key: 0,
  class: "ttpr-mono"
}, m0 = {
  key: 1,
  class: "ttpr-dim"
}, g0 = {
  key: 1,
  class: "ttpr-recall-field"
}, v0 = { class: "ttpr-recall-field-label" }, b0 = ["placeholder"], y0 = { class: "ttpr-recall-subsection" }, w0 = { class: "ttpr-recall-field-label" }, x0 = { class: "ttpr-pill-group" }, k0 = ["disabled"], _0 = ["disabled"], S0 = {
  key: 0,
  class: "ttpr-recall-field-hint ttpr-recall-cred-busy-hint",
  role: "status"
}, T0 = {
  key: 1,
  class: "ttpr-recall-cred-error ttpr-recall-storage-cred-error",
  role: "alert"
}, C0 = { class: "ttpr-recall-field-hint" }, E0 = { class: "ttpr-recall-card ttpr-recall-strategy-card" }, R0 = { class: "ttpr-recall-card-head" }, I0 = { class: "ttpr-recall-card-title-wrap" }, M0 = { class: "ttpr-recall-card-title" }, A0 = { class: "ttpr-recall-card-desc" }, L0 = { class: "ttpr-recall-strategy-grid is-window" }, $0 = { class: "ttpr-recall-field" }, P0 = { class: "ttpr-recall-field-label" }, O0 = ["min", "max", "value"], D0 = { class: "ttpr-recall-field" }, N0 = { class: "ttpr-recall-field-label" }, F0 = ["min", "max", "value"], U0 = { class: "ttpr-recall-card ttpr-recall-strategy-card" }, B0 = { class: "ttpr-recall-card-head" }, H0 = { class: "ttpr-recall-card-title-wrap" }, z0 = { class: "ttpr-recall-card-title" }, K0 = { class: "ttpr-recall-card-desc" }, q0 = { class: "ttpr-recall-strategy-grid is-push" }, W0 = { class: "ttpr-recall-field" }, V0 = { class: "ttpr-recall-field-label" }, j0 = ["value"], G0 = { value: "combined" }, Y0 = { value: "tail" }, Q0 = { value: "user" }, X0 = { class: "ttpr-recall-field" }, J0 = { class: "ttpr-recall-field-label" }, Z0 = ["min", "max", "value"], e_ = { class: "ttpr-recall-field" }, t_ = { class: "ttpr-recall-field-label" }, n_ = ["min", "max", "value"], r_ = { class: "ttpr-recall-field" }, s_ = { class: "ttpr-recall-field-label" }, l_ = ["min", "max", "value"], a_ = { class: "ttpr-recall-field" }, i_ = { class: "ttpr-recall-field-label" }, o_ = ["min", "max", "value"], c_ = { class: "ttpr-recall-field" }, u_ = { class: "ttpr-recall-field-label" }, d_ = ["min", "max", "value"], f_ = { class: "ttpr-recall-field" }, p_ = { class: "ttpr-recall-field-label" }, h_ = ["min", "max", "value"], m_ = { class: "ttpr-recall-field" }, g_ = { class: "ttpr-recall-field-label" }, v_ = ["min", "max", "value"], b_ = { class: "ttpr-recall-field-hint" }, y_ = { class: "ttpr-recall-card ttpr-recall-strategy-card" }, w_ = { class: "ttpr-recall-card-head" }, x_ = { class: "ttpr-recall-card-title-wrap" }, k_ = { class: "ttpr-recall-card-title" }, __ = { class: "ttpr-inline-hint ttpr-recall-notice" }, S_ = { class: "ttpr-recall-strategy-grid is-pull" }, T_ = { class: "ttpr-recall-field" }, C_ = { class: "ttpr-recall-field-label" }, E_ = ["min", "max", "value"], R_ = { class: "ttpr-recall-field" }, I_ = { class: "ttpr-recall-field-label" }, M_ = ["min", "max", "value"], A_ = { class: "ttpr-recall-field" }, L_ = { class: "ttpr-recall-field-label" }, $_ = ["min", "max", "value"], P_ = { class: "ttpr-recall-field" }, O_ = { class: "ttpr-recall-field-label" }, D_ = ["min", "max", "value"], N_ = { class: "ttpr-recall-field" }, F_ = { class: "ttpr-recall-field-label" }, U_ = ["min", "max", "value"], B_ = { class: "ttpr-recall-field-hint" }, H_ = { class: "ttpr-recall-switch-row" }, z_ = /* @__PURE__ */ wt({
  __name: "RecallSettings",
  props: {
    recallUi: {}
  },
  setup(e, { expose: t }) {
    const n = e, { t: r } = Rt(), s = kr(Ba, null), l = /* @__PURE__ */ oe(null), a = /* @__PURE__ */ oe(null), i = /* @__PURE__ */ oe(n.recallUi.settings.manualPath);
    Wt(
      () => n.recallUi.settings.manualPath,
      (B) => {
        i.value = B;
      }
    );
    const o = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ xl({});
    function d(B) {
      const O = (o.get(B) ?? 0) + 1;
      return o.set(B, O), O;
    }
    function v(B) {
      return o.get(B) ?? 0;
    }
    function h(B, O) {
      return B in u ? u[B] : O;
    }
    function x(B, O) {
      d(O), u[O] = B.target.value;
    }
    const y = ye(() => {
      const B = n.recallUi.macroEngineMode.value;
      return r(B === "new" ? "recall.panelMacroNew" : B === "legacy" ? "recall.panelMacroLegacy" : "recall.panelMacroUnknown");
    }), E = ye(() => {
      const B = n.recallUi.indexStats.value;
      if (!B?.resolvedPath) return null;
      const O = B.pathSource ? r(`recall.pathSource.${B.pathSource}`) : "—";
      return r("recall.detectedPathPreview", {
        path: B.resolvedPath,
        source: O
      });
    }), L = [
      ["from", F.windowFrom],
      ["to", F.windowTo]
    ], m = [
      ["tailLines", F.pushTailLines],
      ["userMaxChars", F.pushUserMaxChars],
      ["excludeRecentLines", F.excludeRecentLines],
      ["timeoutMs", F.pushTimeoutMs],
      ["topK", F.pushTopK],
      ["contextLines", F.contextLines],
      ["maxChars", F.pushMaxChars]
    ], b = [
      ["topK", F.pullTopK],
      ["excludeRecentLines", F.excludeRecentLines],
      ["contextLines", F.contextLines],
      ["maxTotalHits", F.maxTotalHits],
      ["maxTotalChars", F.pullMaxTotalChars]
    ];
    function p(B, O, W) {
      const Te = B.trim();
      if (!Te) return null;
      const $e = Number(Te);
      if (!Number.isFinite($e)) return null;
      let Ie = Math.floor($e);
      return Ie < O && (Ie = O), W !== void 0 && Ie > W && (Ie = W), Ie;
    }
    function _(B, O, W) {
      return p(B.target.value, O, W);
    }
    async function T(B, O, W, Te, $e, Ie) {
      const He = B.target, Ke = d(O), Ce = _(B, W, Te);
      if (Ce === null) {
        delete u[O], He.value = String($e());
        return;
      }
      u[O] = String(Ce), He.value = String(Ce);
      try {
        await Ie(Ce);
      } finally {
        v(O) === Ke && (delete u[O], He.value = String($e()));
      }
    }
    function k() {
      const B = {}, O = [], Te = (a.value ? a.value.value : i.value).trim();
      Te !== n.recallUi.settings.manualPath && (i.value = Te, a.value && (a.value.value = Te), B.manualPath = Te);
      const $e = l.value;
      if ($e) {
        const Ie = { ...n.recallUi.settings.window };
        let He = !1;
        for (const [P, Y] of L) {
          const ee = $e.querySelector(`input[data-window-field="${P}"]`);
          if (!ee) continue;
          const H = `window.${P}`, V = p(ee.value, Y.min, Y.max);
          if (V === null)
            delete u[H], ee.value = String(Ie[P]);
          else if (ee.value = String(V), V !== Ie[P]) {
            Ie[P] = V, He = !0;
            const J = d(H);
            u[H] = String(V), O.push({
              key: H,
              version: J,
              input: ee,
              readCurrent: () => n.recallUi.settings.window[P]
            });
          } else
            delete u[H];
        }
        He && (B.window = Ie);
        const Ke = { ...n.recallUi.settings.push };
        let Ce = !1;
        for (const [P, Y] of m) {
          const ee = $e.querySelector(`input[data-push-field="${P}"]`);
          if (!ee) continue;
          const H = `push.${P}`, V = p(ee.value, Y.min, Y.max);
          if (V === null)
            delete u[H], ee.value = String(Ke[P]);
          else if (ee.value = String(V), V !== Ke[P]) {
            Ke[P] = V, Ce = !0;
            const J = d(H);
            u[H] = String(V), O.push({
              key: H,
              version: J,
              input: ee,
              readCurrent: () => n.recallUi.settings.push[P]
            });
          } else
            delete u[H];
        }
        Ce && (B.push = Ke);
        const ze = { ...n.recallUi.settings.pull };
        let M = !1;
        for (const [P, Y] of b) {
          const ee = $e.querySelector(`input[data-pull-field="${P}"]`);
          if (!ee) continue;
          const H = `pull.${P}`, V = p(ee.value, Y.min, Y.max);
          if (V === null)
            delete u[H], ee.value = String(ze[P]);
          else if (ee.value = String(V), V !== ze[P]) {
            ze[P] = V, M = !0;
            const J = d(H);
            u[H] = String(V), O.push({
              key: H,
              version: J,
              input: ee,
              readCurrent: () => n.recallUi.settings.pull[P]
            });
          } else
            delete u[H];
        }
        M && (B.pull = ze);
      }
      if (Object.keys(B).length > 0)
        return n.recallUi.updateSettings(B).finally(() => {
          for (const Ie of O)
            v(Ie.key) === Ie.version && (delete u[Ie.key], Ie.input.value = String(Ie.readCurrent()));
        });
    }
    const A = s?.register(k);
    ks(() => {
      A?.();
    }), t({ flushDrafts: k });
    function R(B) {
      const O = B.target.checked;
      n.recallUi.updateSettings({ enabled: O });
    }
    function I(B) {
      n.recallUi.updateSettings({ pathMode: B });
    }
    function K() {
      const B = i.value.trim();
      i.value = B, n.recallUi.updateSettings({ manualPath: B });
    }
    function q(B) {
      n.recallUi.credentialBusy.value || n.recallUi.updateSettings({ credentialStorage: B });
    }
    function G(B) {
      const O = B.target.checked;
      n.recallUi.updateSettings({
        window: { ...n.recallUi.settings.window, enabled: O }
      });
    }
    function $(B) {
      T(
        B,
        "window.from",
        F.windowFrom.min,
        F.windowFrom.max,
        () => n.recallUi.settings.window.from,
        (O) => n.recallUi.updateSettings({
          window: { ...n.recallUi.settings.window, from: O }
        })
      );
    }
    function U(B) {
      T(
        B,
        "window.to",
        F.windowTo.min,
        F.windowTo.max,
        () => n.recallUi.settings.window.to,
        (O) => n.recallUi.updateSettings({
          window: { ...n.recallUi.settings.window, to: O }
        })
      );
    }
    function Z(B) {
      const O = B.target.checked;
      n.recallUi.updateSettings({
        push: { ...n.recallUi.settings.push, enabled: O }
      });
    }
    function ne(B) {
      const O = B.target.value;
      n.recallUi.updateSettings({
        push: { ...n.recallUi.settings.push, queryMode: O }
      });
    }
    function ge(B, O, W, Te) {
      T(
        B,
        `push.${O}`,
        W,
        Te,
        () => n.recallUi.settings.push[O],
        ($e) => n.recallUi.updateSettings({
          push: { ...n.recallUi.settings.push, [O]: $e }
        })
      );
    }
    function re(B) {
      const O = B.target.checked;
      n.recallUi.updateSettings({
        pull: { ...n.recallUi.settings.pull, enabled: O }
      });
    }
    function ce(B) {
      const O = B.target.checked;
      n.recallUi.updateSettings({
        pull: { ...n.recallUi.settings.pull, allowCustomFilePath: O }
      });
    }
    function he(B, O, W, Te) {
      T(
        B,
        `pull.${O}`,
        W,
        Te,
        () => n.recallUi.settings.pull[O],
        ($e) => n.recallUi.updateSettings({
          pull: { ...n.recallUi.settings.pull, [O]: $e }
        })
      );
    }
    return (B, O) => (S(), C("div", {
      ref_key: "settingsRootRef",
      ref: l,
      class: "ttpr-recall-settings-scroll"
    }, [
      c("div", Yk, [
        c("section", Qk, [
          c("div", Xk, [
            de(On, {
              size: "lg",
              checked: e.recallUi.settings.enabled,
              "input-class": "ttpr-recall-master-toggle-input",
              class: "ttpr-recall-master-switch",
              onChange: R
            }, {
              default: Nd(() => [
                c("span", Jk, [
                  c("span", Zk, g(f(r)("recall.masterEnable")), 1),
                  c("span", e0, g(f(r)("recall.masterDesc")), 1)
                ])
              ]),
              _: 1
            }, 8, ["checked"]),
            c("div", t0, [
              c("span", {
                class: xe(["ttpr-pill ttpr-recall-status-pill", e.recallUi.settings.enabled ? "ttpr-pill-target" : ""])
              }, [
                c("span", {
                  class: xe(["ttpr-status-dot", { "is-live": e.recallUi.settings.enabled }]),
                  "aria-hidden": "true"
                }, null, 2),
                c("span", null, g(e.recallUi.settings.enabled ? f(r)("recall.statusOn") : f(r)("recall.statusOff")), 1)
              ], 2),
              c("span", {
                class: xe([
                  "ttpr-pill",
                  e.recallUi.toolRegistered.value ? "ttpr-recall-neutral-pill" : e.recallUi.settings.enabled ? "ttpr-pill-base" : "ttpr-recall-neutral-pill"
                ])
              }, g(f(r)("recall.toolStatusBadge", {
                status: e.recallUi.toolRegistered.value ? f(r)("recall.panelToolReady") : f(r)("recall.panelToolOff")
              })), 3),
              c("span", n0, g(f(r)("recall.macroEngineBadge", { mode: y.value })), 1)
            ])
          ]),
          e.recallUi.macroEngineMode.value === "legacy" ? (S(), C("div", r0, [
            de(Se, {
              name: "alert",
              size: 14
            }),
            c("span", null, g(f(r)("recall.legacyMacroNotice")), 1)
          ])) : te("", !0)
        ]),
        c("div", s0, [
          de(Zc, {
            service: "embedding",
            "recall-ui": e.recallUi
          }, null, 8, ["recall-ui"]),
          de(Zc, {
            service: "rerank",
            "recall-ui": e.recallUi
          }, null, 8, ["recall-ui"])
        ]),
        de(Gk, { "recall-ui": e.recallUi }, null, 8, ["recall-ui"]),
        c("section", l0, [
          c("div", a0, [
            c("div", i0, [
              de(Se, {
                name: "shield",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", o0, g(f(r)("recall.sourceSection")), 1)
            ])
          ]),
          c("div", c0, [
            c("div", u0, [
              c("div", d0, g(f(r)("recall.pathMode")), 1),
              c("div", f0, [
                c("button", {
                  type: "button",
                  class: xe(["ttpr-pill-opt", { "is-active": e.recallUi.settings.pathMode === "auto" }]),
                  onClick: O[0] || (O[0] = (W) => I("auto"))
                }, g(f(r)("recall.pathAuto")), 3),
                c("button", {
                  type: "button",
                  class: xe(["ttpr-pill-opt", { "is-active": e.recallUi.settings.pathMode === "manual" }]),
                  onClick: O[1] || (O[1] = (W) => I("manual"))
                }, g(f(r)("recall.pathManual")), 3)
              ]),
              e.recallUi.settings.pathMode === "auto" ? (S(), C("div", p0, [
                E.value ? (S(), C("span", h0, g(E.value), 1)) : (S(), C("span", m0, g(f(r)("recall.detectedPathNone")), 1))
              ])) : (S(), C("label", g0, [
                c("span", v0, g(f(r)("recall.manualPathLabel")), 1),
                Kt(c("input", {
                  ref_key: "manualPathInputRef",
                  ref: a,
                  "onUpdate:modelValue": O[2] || (O[2] = (W) => i.value = W),
                  type: "text",
                  "data-recall-field": "manualPath",
                  class: "ttpr-input ttpr-mono",
                  placeholder: f(r)("recall.manualPathPlaceholder"),
                  autocomplete: "off",
                  spellcheck: "false",
                  onChange: K
                }, null, 40, b0), [
                  [Gt, i.value]
                ])
              ]))
            ]),
            c("div", y0, [
              c("div", w0, g(f(r)("recall.credStorageLabel")), 1),
              c("div", x0, [
                c("button", {
                  type: "button",
                  class: xe(["ttpr-pill-opt ttpr-recall-cred-storage-btn", { "is-active": e.recallUi.settings.credentialStorage === "extension-store" }]),
                  "data-cred-storage": "extension-store",
                  disabled: e.recallUi.credentialBusy.value,
                  onClick: O[3] || (O[3] = (W) => q("extension-store"))
                }, g(f(r)("recall.credStorageStore")), 11, k0),
                c("button", {
                  type: "button",
                  class: xe(["ttpr-pill-opt ttpr-recall-cred-storage-btn", { "is-active": e.recallUi.settings.credentialStorage === "session" }]),
                  "data-cred-storage": "session",
                  disabled: e.recallUi.credentialBusy.value,
                  onClick: O[4] || (O[4] = (W) => q("session"))
                }, g(f(r)("recall.credStorageSession")), 11, _0)
              ]),
              e.recallUi.credentialBusy.value ? (S(), C("div", S0, g(f(r)("recall.credBusyHint")), 1)) : te("", !0),
              e.recallUi.credentialError.value ? (S(), C("div", T0, [
                de(Se, {
                  name: "alert",
                  size: 13
                }),
                c("span", null, g(f(r)("recall.credErrorBanner", { message: e.recallUi.credentialError.value })), 1)
              ])) : te("", !0),
              c("div", C0, g(f(r)("recall.credStorageHint")), 1)
            ])
          ])
        ]),
        c("section", E0, [
          c("div", R0, [
            c("div", I0, [
              de(Se, {
                name: "layers",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", M0, g(f(r)("recall.windowSection")), 1),
              O[31] || (O[31] = c("code", { class: "ttpr-recall-code-pill ttpr-mono" }, "{{persist_summaries}}", -1))
            ]),
            de(On, {
              size: "md",
              "label-position": "left",
              checked: e.recallUi.settings.window.enabled,
              label: f(r)("recall.windowEnable"),
              "input-class": "ttpr-recall-window-toggle",
              onChange: G
            }, null, 8, ["checked", "label"])
          ]),
          c("p", A0, g(f(r)("recall.windowDesc")), 1),
          c("div", L0, [
            c("label", $0, [
              c("span", P0, g(f(r)("recall.windowFrom")), 1),
              c("input", {
                type: "number",
                min: f(F).windowFrom.min,
                max: f(F).windowFrom.max,
                "data-window-field": "from",
                class: "ttpr-input ttpr-mono",
                value: h("window.from", e.recallUi.settings.window.from),
                onInput: O[5] || (O[5] = (W) => x(W, "window.from")),
                onChange: $
              }, null, 40, O0)
            ]),
            c("label", D0, [
              c("span", N0, g(f(r)("recall.windowTo")), 1),
              c("input", {
                type: "number",
                min: f(F).windowTo.min,
                max: f(F).windowTo.max,
                "data-window-field": "to",
                class: "ttpr-input ttpr-mono",
                value: h("window.to", e.recallUi.settings.window.to),
                onInput: O[6] || (O[6] = (W) => x(W, "window.to")),
                onChange: U
              }, null, 40, F0)
            ])
          ])
        ]),
        c("section", U0, [
          c("div", B0, [
            c("div", H0, [
              de(Se, {
                name: "sparkles",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", z0, g(f(r)("recall.pushSection")), 1),
              O[32] || (O[32] = c("code", { class: "ttpr-recall-code-pill ttpr-mono" }, "{{persist_recall}}", -1))
            ]),
            de(On, {
              size: "md",
              "label-position": "left",
              checked: e.recallUi.settings.push.enabled,
              label: f(r)("recall.pushEnable"),
              "input-class": "ttpr-recall-push-toggle",
              onChange: Z
            }, null, 8, ["checked", "label"])
          ]),
          c("p", K0, g(f(r)("recall.pushDesc")), 1),
          c("div", q0, [
            c("label", W0, [
              c("span", V0, g(f(r)("recall.pushQueryMode")), 1),
              c("select", {
                class: "ttpr-select",
                value: e.recallUi.settings.push.queryMode,
                onChange: ne
              }, [
                c("option", G0, g(f(r)("recall.pushQueryMode.combined")), 1),
                c("option", Y0, g(f(r)("recall.pushQueryMode.tail")), 1),
                c("option", Q0, g(f(r)("recall.pushQueryMode.user")), 1)
              ], 40, j0)
            ]),
            c("label", X0, [
              c("span", J0, g(f(r)("recall.pushTailLines")), 1),
              c("input", {
                type: "number",
                min: f(F).pushTailLines.min,
                max: f(F).pushTailLines.max,
                "data-push-field": "tailLines",
                class: "ttpr-input ttpr-mono",
                value: h("push.tailLines", e.recallUi.settings.push.tailLines),
                onInput: O[7] || (O[7] = (W) => x(W, "push.tailLines")),
                onChange: O[8] || (O[8] = (W) => ge(
                  W,
                  "tailLines",
                  f(F).pushTailLines.min,
                  f(F).pushTailLines.max
                ))
              }, null, 40, Z0)
            ]),
            c("label", e_, [
              c("span", t_, g(f(r)("recall.pushUserMaxChars")), 1),
              c("input", {
                type: "number",
                min: f(F).pushUserMaxChars.min,
                max: f(F).pushUserMaxChars.max,
                "data-push-field": "userMaxChars",
                class: "ttpr-input ttpr-mono",
                value: h("push.userMaxChars", e.recallUi.settings.push.userMaxChars),
                onInput: O[9] || (O[9] = (W) => x(W, "push.userMaxChars")),
                onChange: O[10] || (O[10] = (W) => ge(
                  W,
                  "userMaxChars",
                  f(F).pushUserMaxChars.min,
                  f(F).pushUserMaxChars.max
                ))
              }, null, 40, n_)
            ]),
            c("label", r_, [
              c("span", s_, g(f(r)("recall.pushExcludeRecent")), 1),
              c("input", {
                type: "number",
                min: f(F).excludeRecentLines.min,
                max: f(F).excludeRecentLines.max,
                "data-push-field": "excludeRecentLines",
                class: "ttpr-input ttpr-mono",
                value: h(
                  "push.excludeRecentLines",
                  e.recallUi.settings.push.excludeRecentLines
                ),
                onInput: O[11] || (O[11] = (W) => x(W, "push.excludeRecentLines")),
                onChange: O[12] || (O[12] = (W) => ge(
                  W,
                  "excludeRecentLines",
                  f(F).excludeRecentLines.min,
                  f(F).excludeRecentLines.max
                ))
              }, null, 40, l_)
            ]),
            c("label", a_, [
              c("span", i_, g(f(r)("recall.pushTimeoutMs")), 1),
              c("input", {
                type: "number",
                min: f(F).pushTimeoutMs.min,
                max: f(F).pushTimeoutMs.max,
                step: "100",
                "data-push-field": "timeoutMs",
                class: "ttpr-input ttpr-mono",
                value: h("push.timeoutMs", e.recallUi.settings.push.timeoutMs),
                onInput: O[13] || (O[13] = (W) => x(W, "push.timeoutMs")),
                onChange: O[14] || (O[14] = (W) => ge(
                  W,
                  "timeoutMs",
                  f(F).pushTimeoutMs.min,
                  f(F).pushTimeoutMs.max
                ))
              }, null, 40, o_)
            ]),
            c("label", c_, [
              c("span", u_, g(f(r)("recall.pushTopK")), 1),
              c("input", {
                type: "number",
                min: f(F).pushTopK.min,
                max: f(F).pushTopK.max,
                "data-push-field": "topK",
                class: "ttpr-input ttpr-mono",
                value: h("push.topK", e.recallUi.settings.push.topK),
                onInput: O[15] || (O[15] = (W) => x(W, "push.topK")),
                onChange: O[16] || (O[16] = (W) => ge(
                  W,
                  "topK",
                  f(F).pushTopK.min,
                  f(F).pushTopK.max
                ))
              }, null, 40, d_)
            ]),
            c("label", f_, [
              c("span", p_, g(f(r)("recall.pushContextLines")), 1),
              c("input", {
                type: "number",
                min: f(F).contextLines.min,
                max: f(F).contextLines.max,
                "data-push-field": "contextLines",
                class: "ttpr-input ttpr-mono",
                value: h("push.contextLines", e.recallUi.settings.push.contextLines),
                onInput: O[17] || (O[17] = (W) => x(W, "push.contextLines")),
                onChange: O[18] || (O[18] = (W) => ge(
                  W,
                  "contextLines",
                  f(F).contextLines.min,
                  f(F).contextLines.max
                ))
              }, null, 40, h_)
            ]),
            c("label", m_, [
              c("span", g_, g(f(r)("recall.pushMaxChars")), 1),
              c("input", {
                type: "number",
                min: f(F).pushMaxChars.min,
                max: f(F).pushMaxChars.max,
                step: "100",
                "data-push-field": "maxChars",
                class: "ttpr-input ttpr-mono",
                value: h("push.maxChars", e.recallUi.settings.push.maxChars),
                onInput: O[19] || (O[19] = (W) => x(W, "push.maxChars")),
                onChange: O[20] || (O[20] = (W) => ge(
                  W,
                  "maxChars",
                  f(F).pushMaxChars.min,
                  f(F).pushMaxChars.max
                ))
              }, null, 40, v_)
            ])
          ]),
          c("div", b_, g(f(r)("recall.pushBudgetHint")), 1)
        ]),
        c("section", y_, [
          c("div", w_, [
            c("div", x_, [
              de(Se, {
                name: "terminal",
                size: 15,
                class: "ttpr-recall-card-icon"
              }),
              c("h3", k_, g(f(r)("recall.pullSection")), 1),
              O[33] || (O[33] = c("code", { class: "ttpr-recall-code-pill ttpr-mono" }, "search_summaries", -1))
            ]),
            de(On, {
              size: "md",
              "label-position": "left",
              checked: e.recallUi.settings.pull.enabled,
              label: f(r)("recall.pullEnable"),
              "input-class": "ttpr-recall-pull-toggle",
              onChange: re
            }, null, 8, ["checked", "label"])
          ]),
          c("div", __, [
            de(Se, {
              name: "info",
              size: 14
            }),
            c("span", null, g(f(r)("recall.pullProfileHint")), 1)
          ]),
          c("div", S_, [
            c("label", T_, [
              c("span", C_, g(f(r)("recall.pullTopK")), 1),
              c("input", {
                type: "number",
                min: f(F).pullTopK.min,
                max: f(F).pullTopK.max,
                "data-pull-field": "topK",
                class: "ttpr-input ttpr-mono",
                value: h("pull.topK", e.recallUi.settings.pull.topK),
                onInput: O[21] || (O[21] = (W) => x(W, "pull.topK")),
                onChange: O[22] || (O[22] = (W) => he(
                  W,
                  "topK",
                  f(F).pullTopK.min,
                  f(F).pullTopK.max
                ))
              }, null, 40, E_)
            ]),
            c("label", R_, [
              c("span", I_, g(f(r)("recall.pullExcludeRecent")), 1),
              c("input", {
                type: "number",
                min: f(F).excludeRecentLines.min,
                max: f(F).excludeRecentLines.max,
                "data-pull-field": "excludeRecentLines",
                class: "ttpr-input ttpr-mono",
                value: h(
                  "pull.excludeRecentLines",
                  e.recallUi.settings.pull.excludeRecentLines
                ),
                onInput: O[23] || (O[23] = (W) => x(W, "pull.excludeRecentLines")),
                onChange: O[24] || (O[24] = (W) => he(
                  W,
                  "excludeRecentLines",
                  f(F).excludeRecentLines.min,
                  f(F).excludeRecentLines.max
                ))
              }, null, 40, M_)
            ]),
            c("label", A_, [
              c("span", L_, g(f(r)("recall.pullContextLines")), 1),
              c("input", {
                type: "number",
                min: f(F).contextLines.min,
                max: f(F).contextLines.max,
                "data-pull-field": "contextLines",
                class: "ttpr-input ttpr-mono",
                value: h("pull.contextLines", e.recallUi.settings.pull.contextLines),
                onInput: O[25] || (O[25] = (W) => x(W, "pull.contextLines")),
                onChange: O[26] || (O[26] = (W) => he(
                  W,
                  "contextLines",
                  f(F).contextLines.min,
                  f(F).contextLines.max
                ))
              }, null, 40, $_)
            ]),
            c("label", P_, [
              c("span", O_, g(f(r)("recall.pullMaxTotalHits")), 1),
              c("input", {
                type: "number",
                min: f(F).maxTotalHits.min,
                max: f(F).maxTotalHits.max,
                "data-pull-field": "maxTotalHits",
                class: "ttpr-input ttpr-mono",
                value: h("pull.maxTotalHits", e.recallUi.settings.pull.maxTotalHits),
                onInput: O[27] || (O[27] = (W) => x(W, "pull.maxTotalHits")),
                onChange: O[28] || (O[28] = (W) => he(
                  W,
                  "maxTotalHits",
                  f(F).maxTotalHits.min,
                  f(F).maxTotalHits.max
                ))
              }, null, 40, D_)
            ]),
            c("label", N_, [
              c("span", F_, g(f(r)("recall.pullMaxTotalChars")), 1),
              c("input", {
                type: "number",
                min: f(F).pullMaxTotalChars.min,
                max: f(F).pullMaxTotalChars.max,
                step: "200",
                "data-pull-field": "maxTotalChars",
                class: "ttpr-input ttpr-mono",
                value: h("pull.maxTotalChars", e.recallUi.settings.pull.maxTotalChars),
                onInput: O[29] || (O[29] = (W) => x(W, "pull.maxTotalChars")),
                onChange: O[30] || (O[30] = (W) => he(
                  W,
                  "maxTotalChars",
                  f(F).pullMaxTotalChars.min,
                  f(F).pullMaxTotalChars.max
                ))
              }, null, 40, U_)
            ])
          ]),
          c("div", B_, g(f(r)("recall.pullBudgetHint")), 1),
          c("div", H_, [
            de(On, {
              size: "md",
              "label-position": "left",
              class: "ttpr-switch-row-full",
              checked: e.recallUi.settings.pull.allowCustomFilePath,
              label: f(r)("recall.pullAllowCustomPath"),
              "input-class": "ttpr-recall-custom-path-toggle",
              onChange: ce
            }, null, 8, ["checked", "label"])
          ])
        ])
      ])
    ], 512));
  }
}), K_ = { class: "ttpr-recall-trace-detail-pane" }, q_ = {
  key: 0,
  class: "ttpr-empty-state"
}, W_ = { class: "ttpr-dim" }, V_ = {
  key: 1,
  class: "ttpr-recall-trace-detail-scroll"
}, j_ = { class: "ttpr-recall-detail-head" }, G_ = { class: "ttpr-recall-trace-badges" }, Y_ = { class: "ttpr-recall-trace-time ttpr-mono" }, Q_ = { class: "ttpr-recall-total-ms ttpr-mono" }, X_ = { class: "ttpr-recall-detail-block" }, J_ = { class: "ttpr-recall-block-title" }, Z_ = { class: "ttpr-recall-meta-dl" }, eS = { class: "ttpr-mono" }, tS = ["title"], nS = ["title"], rS = ["title"], sS = { class: "ttpr-recall-detail-block" }, lS = { class: "ttpr-recall-block-title-row" }, aS = { class: "ttpr-recall-block-title" }, iS = { class: "ttpr-recall-cache-stat ttpr-mono" }, oS = {
  class: "ttpr-recall-timing-bar",
  "aria-hidden": "true"
}, cS = ["title"], uS = { class: "ttpr-recall-timing-legend ttpr-mono" }, dS = { class: "ttpr-recall-timing-item is-total" }, fS = {
  key: 0,
  class: "ttpr-recall-detail-block"
}, pS = { class: "ttpr-recall-block-title" }, hS = { class: "ttpr-recall-query-list" }, mS = { class: "ttpr-pill ttpr-pill-accent ttpr-mono" }, gS = { class: "ttpr-recall-query-text" }, vS = {
  key: 1,
  class: "ttpr-recall-detail-block"
}, bS = { class: "ttpr-recall-block-title" }, yS = { class: "ttpr-recall-reason-list" }, wS = {
  key: 2,
  class: "ttpr-recall-detail-block"
}, xS = { class: "ttpr-recall-block-title" }, kS = { class: "ttpr-recall-hit-list" }, _S = {
  key: 3,
  class: "ttpr-recall-detail-block"
}, SS = { class: "ttpr-recall-block-title-row" }, TS = { class: "ttpr-recall-block-title" }, CS = {
  key: 0,
  class: "ttpr-recall-preview-pre ttpr-mono"
}, ES = /* @__PURE__ */ wt({
  __name: "RecallTraceDetail",
  props: {
    trace: {}
  },
  setup(e) {
    const t = e, { t: n } = Rt(), r = /* @__PURE__ */ oe(!1);
    Wt(
      () => t.trace?.id,
      () => {
        r.value = !1;
      }
    );
    const s = ye(() => {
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
    return (a, i) => (S(), C("section", K_, [
      e.trace ? (S(), C("div", V_, [
        c("header", j_, [
          c("div", G_, [
            c("span", {
              class: xe(["ttpr-pill ttpr-recall-kind-badge", `is-${e.trace.kind}`])
            }, g(f(n)(`recall.kind.${e.trace.kind}`)), 3),
            c("span", {
              class: xe(["ttpr-pill ttpr-recall-status-badge", `is-${e.trace.status}`])
            }, g(f(n)(`recall.status.${e.trace.status}`)), 3),
            c("span", Y_, g(l(e.trace.at)), 1)
          ]),
          c("span", Q_, [
            de(Se, {
              name: "clock",
              size: 13
            }),
            c("span", null, g(Math.round(e.trace.timings.totalMs)) + " ms", 1)
          ])
        ]),
        c("div", X_, [
          c("div", J_, g(f(n)("recall.traceMeta")), 1),
          c("dl", Z_, [
            e.trace.generationType ? (S(), C(fe, { key: 0 }, [
              c("dt", null, g(f(n)("recall.traceGenType")), 1),
              c("dd", eS, g(e.trace.generationType), 1)
            ], 64)) : te("", !0),
            e.trace.messageIndex !== void 0 ? (S(), C(fe, { key: 1 }, [
              c("dt", null, g(f(n)("recall.traceFloor")), 1),
              c("dd", null, g(f(n)("versions.floor", { n: e.trace.messageIndex })), 1)
            ], 64)) : te("", !0),
            e.trace.runId ? (S(), C(fe, { key: 2 }, [
              c("dt", null, g(f(n)("recall.traceRunId")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.runId
              }, g(e.trace.runId), 9, tS)
            ], 64)) : te("", !0),
            e.trace.sourceRunId ? (S(), C(fe, { key: 3 }, [
              c("dt", null, g(f(n)("recall.traceSourceRunId")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.sourceRunId
              }, g(e.trace.sourceRunId), 9, nS)
            ], 64)) : te("", !0),
            e.trace.filePath ? (S(), C(fe, { key: 4 }, [
              c("dt", null, g(f(n)("recall.traceFilePath")), 1),
              c("dd", {
                class: "ttpr-mono",
                title: e.trace.filePath
              }, g(e.trace.filePath), 9, rS)
            ], 64)) : te("", !0),
            e.trace.macroExpanded !== void 0 ? (S(), C(fe, { key: 5 }, [
              c("dt", null, g(f(n)("recall.traceMacroExpanded")), 1),
              c("dd", null, g(e.trace.macroExpanded ? f(n)("recall.traceYes") : f(n)("recall.traceNo")), 1)
            ], 64)) : te("", !0),
            e.trace.windowRange ? (S(), C(fe, { key: 6 }, [
              c("dt", null, g(f(n)("recall.traceWindowRange")), 1),
              c("dd", null, g(f(n)("recall.traceWindowValue", {
                from: e.trace.windowRange.from,
                to: e.trace.windowRange.to,
                returned: e.trace.windowRange.returnedLines,
                total: e.trace.windowRange.totalLines
              })), 1)
            ], 64)) : te("", !0)
          ])
        ]),
        c("div", sS, [
          c("div", lS, [
            c("span", aS, g(f(n)("recall.traceTimings")), 1),
            c("span", iS, g(f(n)("recall.traceCacheStats", {
              hits: e.trace.cacheHits,
              embedded: e.trace.embeddedCount
            })), 1)
          ]),
          c("div", oS, [
            (S(!0), C(fe, null, je(s.value, (o) => (S(), C("div", {
              key: o.key,
              class: xe(["ttpr-recall-timing-seg", `is-${o.key}`]),
              style: Pt({ width: `${o.pct}%` }),
              title: `${o.label}: ${Math.round(o.ms)} ms`
            }, null, 14, cS))), 128))
          ]),
          c("div", uS, [
            (S(!0), C(fe, null, je(s.value, (o) => (S(), C("span", {
              key: o.key,
              class: "ttpr-recall-timing-item"
            }, [
              c("span", {
                class: xe(["ttpr-recall-timing-dot", `is-${o.key}`])
              }, null, 2),
              c("span", null, g(o.label) + " " + g(Math.round(o.ms)) + "ms", 1)
            ]))), 128)),
            c("span", dS, g(f(n)("recall.timingTotal")) + " " + g(Math.round(e.trace.timings.totalMs)) + "ms ", 1)
          ])
        ]),
        e.trace.queries.length > 0 ? (S(), C("div", fS, [
          c("div", pS, g(f(n)("recall.traceQueries")), 1),
          c("ol", hS, [
            (S(!0), C(fe, null, je(e.trace.queries, (o, u) => (S(), C("li", {
              key: u,
              class: "ttpr-recall-query-item"
            }, [
              c("span", mS, "Q" + g(u + 1), 1),
              c("span", gS, g(o), 1)
            ]))), 128))
          ])
        ])) : te("", !0),
        e.trace.reasons.length > 0 ? (S(), C("div", vS, [
          c("div", bS, g(f(n)("recall.traceReasons")), 1),
          c("ul", yS, [
            (S(!0), C(fe, null, je(e.trace.reasons, (o, u) => (S(), C("li", {
              key: u,
              class: "ttpr-recall-reason-item"
            }, [
              de(Se, {
                name: "alert",
                size: 13
              }),
              c("span", null, g(f(Ha)(o, f(n))), 1)
            ]))), 128))
          ])
        ])) : te("", !0),
        e.trace.hits.length > 0 ? (S(), C("div", wS, [
          c("div", xS, g(f(n)("recall.traceHits", { n: e.trace.hits.length })), 1),
          c("div", kS, [
            (S(!0), C(fe, null, je(e.trace.hits, (o) => (S(), Et(Df, {
              key: `${e.trace.id}-${o.lineNo}-${o.ordinal}`,
              hit: o
            }, null, 8, ["hit"]))), 128))
          ])
        ])) : te("", !0),
        e.trace.renderedPreview ? (S(), C("div", _S, [
          c("div", SS, [
            c("span", TS, g(f(n)("recall.tracePreview")), 1),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: i[0] || (i[0] = (o) => r.value = !r.value)
            }, g(r.value ? f(n)("recall.tracePreviewCollapse") : f(n)("recall.tracePreviewExpand")), 1)
          ]),
          r.value ? (S(), C("pre", CS, g(e.trace.renderedPreview), 1)) : te("", !0)
        ])) : te("", !0)
      ])) : (S(), C("div", q_, [
        de(Se, {
          name: "activity",
          size: 26,
          class: "ttpr-empty-icon"
        }),
        c("p", W_, g(f(n)("recall.tracesSelectHint")), 1)
      ]))
    ]));
  }
}), RS = { class: "ttpr-recall-trace-list-pane" }, IS = { class: "ttpr-recall-trace-toolbar" }, MS = { class: "ttpr-recall-trace-scope-row" }, AS = {
  class: "ttpr-pill-group ttpr-recall-trace-scope-group",
  role: "group"
}, LS = ["aria-pressed"], $S = ["aria-pressed"], PS = ["disabled"], OS = {
  class: "ttpr-recall-filter-chips",
  role: "tablist"
}, DS = ["data-filter", "onClick"], NS = { class: "ttpr-chip-count" }, FS = { class: "ttpr-recall-trace-scroll" }, US = {
  key: 0,
  class: "ttpr-empty-small"
}, BS = ["onClick"], HS = { class: "ttpr-recall-trace-row-top" }, zS = { class: "ttpr-recall-trace-badges" }, KS = { class: "ttpr-recall-trace-time ttpr-mono" }, qS = { class: "ttpr-recall-trace-preview" }, WS = { class: "ttpr-recall-trace-row-foot ttpr-mono" }, VS = /* @__PURE__ */ wt({
  __name: "RecallTraceList",
  props: {
    traces: {},
    selectedId: {},
    filter: {},
    traceScope: { default: "current-chat" },
    currentChatId: { default: null }
  },
  emits: ["select", "update:filter", "update:trace-scope", "clear"],
  setup(e, { emit: t }) {
    const n = e, r = t, { t: s } = Rt(), l = ["all", "window", "push", "pull", "sandbox"], a = ye(() => {
      const h = {
        all: n.traces.length,
        window: 0,
        push: 0,
        pull: 0,
        sandbox: 0
      };
      for (const x of n.traces)
        h[x.kind] += 1;
      return h;
    }), i = ye(() => (n.filter === "all" ? [...n.traces] : n.traces.filter((x) => x.kind === n.filter)).sort((x, y) => y.at - x.at)), o = ye(
      () => n.traceScope === "current-chat" ? s("recall.tracesClearCurrentChat") : s("recall.tracesClearAll")
    );
    function u(h) {
      const x = new Date(h);
      if (Number.isNaN(x.getTime())) return "--:--:--";
      const y = String(x.getHours()).padStart(2, "0"), E = String(x.getMinutes()).padStart(2, "0"), L = String(x.getSeconds()).padStart(2, "0");
      return `${y}:${E}:${L}`;
    }
    function d(h) {
      if (h.queries.length > 0) {
        const x = h.queries[0].replace(/\s+/g, " ").trim(), y = h.queries.length > 1 ? ` (+${h.queries.length - 1})` : "";
        return `${x.slice(0, 72)}${x.length > 72 ? "…" : ""}${y}`;
      }
      return h.windowRange ? `${h.windowRange.from}–${h.windowRange.to} (${h.windowRange.returnedLines}/${h.windowRange.totalLines})` : h.reasons.length > 0 ? Ha(h.reasons[0], s) : "—";
    }
    function v(h) {
      return s(h === "all" ? "recall.filterAll" : `recall.kind.${h}`);
    }
    return (h, x) => (S(), C("aside", RS, [
      c("div", IS, [
        c("div", MS, [
          c("div", AS, [
            c("button", {
              type: "button",
              class: xe(["ttpr-pill-opt ttpr-recall-trace-scope-btn", { "is-active": e.traceScope === "current-chat" }]),
              "data-trace-scope": "current-chat",
              "aria-pressed": e.traceScope === "current-chat",
              onClick: x[0] || (x[0] = (y) => r("update:trace-scope", "current-chat"))
            }, g(f(s)("recall.traceScopeCurrentChat")), 11, LS),
            c("button", {
              type: "button",
              class: xe(["ttpr-pill-opt ttpr-recall-trace-scope-btn", { "is-active": e.traceScope === "all" }]),
              "data-trace-scope": "all",
              "aria-pressed": e.traceScope === "all",
              onClick: x[1] || (x[1] = (y) => r("update:trace-scope", "all"))
            }, g(f(s)("recall.traceScopeAllChats")), 11, $S)
          ]),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn ttpr-recall-clear-traces-btn",
            disabled: e.traces.length === 0,
            onClick: x[2] || (x[2] = (y) => r("clear"))
          }, [
            de(Se, {
              name: "trash",
              size: 12
            }),
            c("span", null, g(o.value), 1)
          ], 8, PS)
        ]),
        c("div", OS, [
          (S(), C(fe, null, je(l, (y) => c("button", {
            key: y,
            type: "button",
            class: xe(["ttpr-chip-btn ttpr-recall-filter-chip", { "is-active": e.filter === y }]),
            "data-filter": y,
            onClick: (E) => r("update:filter", y)
          }, [
            c("span", null, g(v(y)), 1),
            c("span", NS, g(a.value[y]), 1)
          ], 10, DS)), 64))
        ])
      ]),
      c("div", FS, [
        i.value.length === 0 ? (S(), C("div", US, g(f(s)("recall.tracesEmpty")), 1)) : te("", !0),
        (S(!0), C(fe, null, je(i.value, (y) => (S(), C("button", {
          key: y.id,
          type: "button",
          class: xe(["ttpr-recall-trace-row", { "is-selected": y.id === e.selectedId }]),
          onClick: (E) => r("select", y.id)
        }, [
          c("div", HS, [
            c("div", zS, [
              c("span", {
                class: xe(["ttpr-pill ttpr-recall-kind-badge", `is-${y.kind}`])
              }, g(f(s)(`recall.kind.${y.kind}`)), 3),
              c("span", {
                class: xe(["ttpr-pill ttpr-recall-status-badge", `is-${y.status}`])
              }, g(f(s)(`recall.status.${y.status}`)), 3)
            ]),
            c("span", KS, g(u(y.at)), 1)
          ]),
          c("div", qS, g(d(y)), 1),
          c("div", WS, [
            c("span", null, g(y.kind === "window" && y.windowRange ? f(s)("recall.traceWindowLinesCount", { n: y.windowRange.returnedLines }) : f(s)("recall.traceHitsCount", { n: y.hits.length })), 1),
            c("span", null, g(Math.round(y.timings.totalMs)) + " ms", 1)
          ])
        ], 10, BS))), 128))
      ])
    ]));
  }
}), jS = {
  key: 0,
  class: "ttpr-recall-console"
}, GS = { class: "ttpr-recall-topbar" }, YS = { class: "ttpr-recall-topbar-info" }, QS = { class: "ttpr-recall-heading" }, XS = { class: "ttpr-recall-subheading" }, JS = ["aria-label"], ZS = ["aria-selected"], eT = ["aria-selected"], tT = {
  key: 0,
  class: "ttpr-chip-count"
}, nT = ["aria-selected"], rT = {
  key: 0,
  class: "ttpr-banner is-error ttpr-recall-save-error-banner",
  role: "alert"
}, sT = { class: "ttpr-recall-banner-msg" }, lT = { class: "ttpr-banner-actions" }, aT = ["disabled"], iT = {
  key: 1,
  class: "ttpr-banner is-error ttpr-recall-cred-error-banner",
  role: "alert"
}, oT = { class: "ttpr-recall-banner-msg" }, cT = { class: "ttpr-recall-content" }, uT = {
  key: 1,
  class: "ttpr-recall-traces-split"
}, dT = /* @__PURE__ */ wt({
  __name: "RecallConsole",
  props: {
    recallUi: {}
  },
  setup(e, { expose: t }) {
    const n = e, r = kr(Sl, null), s = ye(() => n.recallUi ?? r), { t: l } = Rt(), a = /* @__PURE__ */ oe("settings"), i = /* @__PURE__ */ oe("all"), o = /* @__PURE__ */ oe(null), u = /* @__PURE__ */ oe(!1), d = /* @__PURE__ */ new Set();
    function v() {
      const p = [];
      for (const _ of Array.from(d)) {
        const T = _();
        T && typeof T.then == "function" && p.push(T);
      }
      return p.length > 0 ? Promise.allSettled(p).then(() => {
      }) : null;
    }
    uh(Ba, {
      register(p) {
        return d.add(p), () => {
          d.delete(p);
        };
      },
      flushAll: v
    }), t({ flushDrafts: v });
    const h = ye(() => {
      const p = s.value;
      if (!p) return [];
      const _ = p.traces.value;
      return (i.value === "all" ? [..._] : _.filter((k) => k.kind === i.value)).sort((k, A) => A.at - k.at);
    }), x = ye(() => {
      const p = h.value;
      if (p.length === 0) return null;
      if (o.value) {
        const _ = p.find((T) => T.id === o.value);
        if (_) return _;
      }
      return p[0];
    });
    function y(p) {
      a.value !== p && (v(), a.value = p);
    }
    function E(p) {
      o.value = p;
    }
    function L(p) {
      s.value?.setTraceScope(p), o.value = null;
    }
    function m() {
      const p = s.value;
      p && (p.clearTraces(p.traceScope.value), o.value = null);
    }
    async function b() {
      const p = s.value;
      if (!(!p || u.value)) {
        u.value = !0;
        try {
          await p.retrySaveSettings();
        } finally {
          u.value = !1;
        }
      }
    }
    return xs(() => {
      const p = s.value;
      p && p.indexStats.value === null && !p.indexStatsLoading.value && p.refreshIndexStats();
    }), (p, _) => s.value ? (S(), C("div", jS, [
      c("div", GS, [
        c("div", YS, [
          c("h2", QS, g(f(l)("recall.title")), 1),
          c("span", XS, g(f(l)("recall.subtitle")), 1)
        ]),
        c("nav", {
          class: "ttpr-recall-tabs",
          role: "tablist",
          "aria-label": f(l)("recall.title")
        }, [
          c("button", {
            type: "button",
            role: "tab",
            class: xe(["ttpr-recall-tab-btn", { "is-active": a.value === "settings" }]),
            "aria-selected": a.value === "settings",
            "data-recall-tab": "settings",
            onClick: _[0] || (_[0] = (T) => y("settings"))
          }, [
            de(Se, {
              name: "sliders",
              size: 13
            }),
            c("span", null, g(f(l)("recall.tabSettings")), 1)
          ], 10, ZS),
          c("button", {
            type: "button",
            role: "tab",
            class: xe(["ttpr-recall-tab-btn", { "is-active": a.value === "traces" }]),
            "aria-selected": a.value === "traces",
            "data-recall-tab": "traces",
            onClick: _[1] || (_[1] = (T) => y("traces"))
          }, [
            de(Se, {
              name: "activity",
              size: 13
            }),
            c("span", null, g(f(l)("recall.tabTraces")), 1),
            s.value.traces.value.length > 0 ? (S(), C("span", tT, g(s.value.traces.value.length), 1)) : te("", !0)
          ], 10, eT),
          c("button", {
            type: "button",
            role: "tab",
            class: xe(["ttpr-recall-tab-btn", { "is-active": a.value === "sandbox" }]),
            "aria-selected": a.value === "sandbox",
            "data-recall-tab": "sandbox",
            onClick: _[2] || (_[2] = (T) => y("sandbox"))
          }, [
            de(Se, {
              name: "search",
              size: 13
            }),
            c("span", null, g(f(l)("recall.tabSandbox")), 1)
          ], 10, nT)
        ], 8, JS)
      ]),
      s.value.settingsSaveError.value ? (S(), C("div", rT, [
        c("span", sT, [
          de(Se, {
            name: "alert",
            size: 14
          }),
          c("span", null, g(f(l)("recall.settingsSaveError", { message: s.value.settingsSaveError.value })), 1)
        ]),
        c("div", lT, [
          c("button", {
            type: "button",
            class: "ttpr-chip-btn ttpr-recall-retry-save-btn",
            disabled: u.value,
            onClick: b
          }, [
            de(Se, {
              name: "refresh",
              size: 12
            }),
            c("span", null, g(u.value ? f(l)("recall.settingsRetryingSave") : f(l)("recall.settingsRetrySave")), 1)
          ], 8, aT)
        ])
      ])) : te("", !0),
      s.value.credentialError.value && a.value !== "settings" ? (S(), C("div", iT, [
        c("span", oT, [
          de(Se, {
            name: "alert",
            size: 14
          }),
          c("span", null, g(f(l)("recall.credErrorBanner", { message: s.value.credentialError.value })), 1)
        ])
      ])) : te("", !0),
      c("div", cT, [
        a.value === "settings" ? (S(), Et(z_, {
          key: 0,
          "recall-ui": s.value
        }, null, 8, ["recall-ui"])) : a.value === "traces" ? (S(), C("div", uT, [
          de(VS, {
            traces: s.value.traces.value,
            "selected-id": x.value?.id ?? null,
            filter: i.value,
            "trace-scope": s.value.traceScope.value,
            "current-chat-id": s.value.currentChatId.value,
            onSelect: E,
            "onUpdate:filter": _[3] || (_[3] = (T) => i.value = T),
            "onUpdate:traceScope": L,
            onClear: m
          }, null, 8, ["traces", "selected-id", "filter", "trace-scope", "current-chat-id"]),
          de(ES, { trace: x.value }, null, 8, ["trace"])
        ])) : te("", !0),
        (S(), Et(bh, null, [
          a.value === "sandbox" ? (S(), Et(Bx, {
            key: 0,
            "recall-ui": s.value
          }, null, 8, ["recall-ui"])) : te("", !0)
        ], 1024))
      ])
    ])) : te("", !0);
  }
}), fT = { class: "ttpr-pane ttpr-versions-pane" }, pT = { class: "ttpr-pane-header" }, hT = { class: "ttpr-pane-title" }, mT = { class: "ttpr-pane-count" }, gT = { class: "ttpr-pane-scroll" }, vT = {
  key: 0,
  class: "ttpr-inline-hint"
}, bT = {
  key: 1,
  class: "ttpr-inline-hint ttpr-parent-hint"
}, yT = ["disabled"], wT = {
  key: 2,
  class: "ttpr-inline-hint is-warning ttpr-parent-hint"
}, xT = ["onClick", "onKeydown"], kT = { class: "ttpr-version-top" }, _T = { class: "ttpr-floor-label" }, ST = { class: "ttpr-version-badges" }, TT = {
  key: 0,
  class: "ttpr-pill ttpr-pill-accent"
}, CT = {
  key: 1,
  class: "ttpr-pill ttpr-pill-base"
}, ET = {
  key: 2,
  class: "ttpr-pill ttpr-pill-target"
}, RT = {
  key: 0,
  class: "ttpr-version-snippet"
}, IT = { class: "ttpr-version-foot" }, MT = ["title", "disabled", "onClick"], AT = {
  key: 1,
  class: "ttpr-swipes-wrap"
}, LT = ["onClick"], $T = {
  key: 0,
  class: "ttpr-swipe-list"
}, PT = ["onClick", "onKeydown"], OT = { class: "ttpr-swipe-row" }, DT = { class: "ttpr-mono" }, NT = {
  key: 0,
  class: "ttpr-pill"
}, FT = { class: "ttpr-dim ttpr-mono" }, UT = { class: "ttpr-swipe-row" }, BT = ["disabled", "onClick"], HT = { class: "ttpr-load-more" }, zT = ["disabled"], KT = {
  key: 1,
  class: "ttpr-dim ttpr-center-note"
}, qT = /* @__PURE__ */ wt({
  __name: "VersionList",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = Rt(), r = /* @__PURE__ */ oe(/* @__PURE__ */ new Set()), s = /* @__PURE__ */ oe(null);
    function l(E) {
      return E.activeVersion?.runId ?? E.swipes[0]?.runId ?? String(E.messageIndex);
    }
    function a(E) {
      return r.value.has(l(E));
    }
    function i(E) {
      const L = l(E), m = new Set(r.value);
      m.has(L) ? m.delete(L) : m.add(L), r.value = m;
    }
    Wt(
      () => t.controller.chatEpoch?.value,
      () => {
        r.value = /* @__PURE__ */ new Set(), s.value = null;
      }
    );
    function o(E) {
      return E ? t.controller.viewMode.value === "diff" ? t.controller.compareTargetId.value === E.id || t.controller.compareBaseId.value === E.id : t.controller.selectedVersionId.value === E.id : !1;
    }
    function u(E) {
      return t.controller.viewMode.value !== "diff" ? null : t.controller.compareTargetId.value === E.id ? "target" : t.controller.compareBaseId.value === E.id ? "base" : null;
    }
    function d(E) {
      return ll(E, t.controller.floors.value) !== null;
    }
    function v(E) {
      t.controller.mobileTab.value = t.controller.viewMode.value === "diff" ? "content" : "files", t.controller.selectVersion(E.id);
    }
    async function h(E) {
      if (s.value !== E.id) {
        if (d(E)) {
          t.controller.mobileTab.value = "content", await t.controller.compareWithParent(E.id);
          return;
        }
        if (typeof t.controller.loadParentVersion == "function") {
          s.value = E.id;
          try {
            const L = await t.controller.loadParentVersion(E.id);
            L.kind === "found" ? (t.controller.mobileTab.value = "content", await t.controller.compareWithParent(E.id)) : L.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : L.kind === "unavailable" ? t.controller.showToast(n("versions.parentUnavailable")) : L.kind === "root" && t.controller.showToast(n("versions.noParent"));
          } finally {
            s.value === E.id && (s.value = null);
          }
          return;
        }
        t.controller.mobileTab.value = "content", await t.controller.compareWithParent(E.id);
      }
    }
    async function x() {
      const E = t.controller.selectedVersionId.value ?? "__selected__";
      if (!s.value) {
        s.value = E;
        try {
          const L = await t.controller.loadParentVersion();
          L.kind === "found" ? t.controller.viewMode.value === "diff" && await t.controller.compareWithParent() : L.kind === "not_loaded" ? t.controller.showToast(n("versions.parentNotLoaded")) : L.kind === "unavailable" && t.controller.showToast(n("versions.parentUnavailable"));
        } finally {
          s.value === E && (s.value = null);
        }
      }
    }
    function y(E) {
      return E.activeVersion ?? E.swipes[0] ?? null;
    }
    return (E, L) => (S(), C("aside", fT, [
      c("div", pT, [
        c("span", hT, [
          de(Se, {
            name: "layers",
            size: 13
          }),
          c("span", null, g(f(n)("versions.title")), 1)
        ]),
        c("span", mT, g(e.controller.floors.value.length), 1)
      ]),
      c("div", gT, [
        e.controller.hasColdSwipesAny.value ? (S(), C("div", vT, g(f(n)("versions.coldSwipeHint")), 1)) : te("", !0),
        e.controller.selectedVersion.value && e.controller.parentResolution?.value.kind === "not_loaded" ? (S(), C("div", bT, [
          c("span", null, g(f(n)("versions.parentNotLoaded")), 1),
          c("button", {
            type: "button",
            class: "ttpr-chip-btn ttpr-load-parent-btn",
            disabled: s.value !== null || e.controller.loadingEarlier.value,
            onClick: x
          }, g(s.value !== null ? f(n)("versions.loadingEarlier") : f(n)("versions.loadParent")), 9, yT)
        ])) : e.controller.selectedVersion.value && e.controller.parentResolution?.value.kind === "unavailable" ? (S(), C("div", wT, g(f(n)("versions.parentUnavailable")), 1)) : te("", !0),
        (S(!0), C(fe, null, je(e.controller.floors.value, (m) => (S(), C("div", {
          key: l(m),
          class: "ttpr-floor-group"
        }, [
          y(m) ? (S(), C("div", {
            key: 0,
            class: xe(["ttpr-version-row", {
              "is-selected": o(y(m)),
              "is-compare-base": u(y(m)) === "base",
              "is-compare-target": u(y(m)) === "target"
            }]),
            role: "button",
            tabindex: "0",
            onClick: (b) => v(y(m)),
            onKeydown: [
              Yn(en((b) => v(y(m)), ["self", "prevent"]), ["enter"]),
              Yn(en((b) => v(y(m)), ["self", "prevent"]), ["space"])
            ]
          }, [
            c("div", kT, [
              c("span", _T, g(f(n)("versions.floor", { n: m.messageIndex })), 1),
              c("div", ST, [
                y(m).id === e.controller.latestStableVersionId.value ? (S(), C("span", TT, g(f(n)("versions.latest")), 1)) : te("", !0),
                u(y(m)) === "base" ? (S(), C("span", CT, " BASE ")) : u(y(m)) === "target" ? (S(), C("span", ET, " NEW ")) : te("", !0)
              ])
            ]),
            m.previewSnippet ? (S(), C("div", RT, g(m.previewSnippet), 1)) : te("", !0),
            c("div", IT, [
              c("span", {
                class: xe(["ttpr-change-tag", { "has-changes": y(m).changeCount > 0 }])
              }, g(y(m).changeCount > 0 ? f(n)("versions.changes", { n: y(m).changeCount }) : f(n)("versions.noChanges")), 3),
              y(m).baseStateId ? (S(), C("button", {
                key: 0,
                type: "button",
                class: "ttpr-compare-quick",
                title: f(n)("versions.compareParent"),
                disabled: s.value === y(m).id,
                onClick: en((b) => h(y(m)), ["stop"]),
                onKeydown: L[0] || (L[0] = Yn(en(() => {
                }, ["stop"]), ["enter"]))
              }, [
                de(Se, {
                  name: "diff",
                  size: 12
                }),
                c("span", null, g(f(n)("reader.modeDiff")), 1)
              ], 40, MT)) : te("", !0)
            ])
          ], 42, xT)) : te("", !0),
          m.swipes.length > 1 ? (S(), C("div", AT, [
            c("button", {
              type: "button",
              class: "ttpr-swipe-toggle",
              onClick: (b) => i(m)
            }, [
              de(Se, {
                name: a(m) ? "chevron-down" : "chevron-right",
                size: 12
              }, null, 8, ["name"]),
              c("span", null, g(a(m) ? f(n)("versions.hideSwipes") : f(n)("versions.moreSwipes", { n: m.swipes.length })), 1)
            ], 8, LT),
            a(m) ? (S(), C("div", $T, [
              (S(!0), C(fe, null, je(m.swipes, (b) => (S(), C("div", {
                key: b.id,
                class: xe(["ttpr-swipe-item", {
                  "is-selected": o(b),
                  "is-compare-base": u(b) === "base",
                  "is-compare-target": u(b) === "target"
                }]),
                role: "button",
                tabindex: "0",
                onClick: (p) => v(b),
                onKeydown: [
                  Yn(en((p) => v(b), ["self", "prevent"]), ["enter"]),
                  Yn(en((p) => v(b), ["self", "prevent"]), ["space"])
                ]
              }, [
                c("div", OT, [
                  c("span", DT, g(f(n)("versions.swipe", { n: b.swipeIndex })), 1),
                  b.isActiveSwipe ? (S(), C("span", NT, g(f(n)("versions.activeSwipe")), 1)) : te("", !0),
                  c("span", FT, g(f(Eo)(b.stateId, 6)), 1)
                ]),
                c("div", UT, [
                  c("span", {
                    class: xe(["ttpr-change-tag", { "has-changes": b.changeCount > 0 }])
                  }, g(b.changeCount > 0 ? f(n)("versions.changes", { n: b.changeCount }) : f(n)("versions.noChanges")), 3),
                  b.baseStateId ? (S(), C("button", {
                    key: 0,
                    type: "button",
                    class: "ttpr-compare-quick",
                    disabled: s.value === b.id,
                    onClick: en((p) => h(b), ["stop"]),
                    onKeydown: L[1] || (L[1] = Yn(en(() => {
                    }, ["stop"]), ["enter"]))
                  }, [
                    de(Se, {
                      name: "diff",
                      size: 11
                    }),
                    c("span", null, g(f(n)("reader.modeDiff")), 1)
                  ], 40, BT)) : te("", !0)
                ])
              ], 42, PT))), 128))
            ])) : te("", !0)
          ])) : te("", !0)
        ]))), 128)),
        c("div", HT, [
          e.controller.hasMoreHistory.value ? (S(), C("button", {
            key: 0,
            type: "button",
            class: "ttpr-btn ttpr-btn-block",
            disabled: e.controller.loadingEarlier.value,
            onClick: L[2] || (L[2] = (m) => e.controller.loadEarlierFloors())
          }, g(e.controller.loadingEarlier.value ? f(n)("versions.loadingEarlier") : f(n)("versions.loadEarlier")), 9, zT)) : e.controller.floors.value.length > 0 ? (S(), C("div", KT, g(f(n)("versions.allLoaded")), 1)) : te("", !0)
        ])
      ])
    ]));
  }
}), WT = ["aria-label"], VT = { class: "ttpr-header" }, jT = { class: "ttpr-header-left" }, GT = ["title"], YT = {
  class: "ttpr-brand-mark",
  "aria-hidden": "true"
}, QT = { class: "ttpr-breadcrumb" }, XT = { class: "ttpr-brand-name" }, JT = { class: "ttpr-crumb-file" }, ZT = { class: "ttpr-crumb-floor" }, eC = ["title"], tC = ["title"], nC = { class: "ttpr-mono" }, rC = {
  key: 0,
  class: "ttpr-popover ttpr-meta-popover"
}, sC = { class: "ttpr-popover-title" }, lC = { class: "ttpr-meta-dl" }, aC = { class: "ttpr-mono" }, iC = { class: "ttpr-mono" }, oC = { class: "ttpr-mono" }, cC = { class: "ttpr-header-center" }, uC = { class: "ttpr-segmented" }, dC = { class: "ttpr-header-right" }, fC = ["title"], pC = { class: "ttpr-appearance-label" }, hC = ["title", "disabled"], mC = ["title"], gC = {
  key: 0,
  class: "ttpr-banner is-running"
}, vC = {
  key: 1,
  class: "ttpr-banner is-new"
}, bC = { class: "ttpr-banner-actions" }, yC = {
  key: 2,
  class: "ttpr-banner is-error",
  role: "alert"
}, wC = { class: "ttpr-banner-actions" }, xC = ["disabled"], kC = {
  key: 3,
  class: "ttpr-mobile-tabs"
}, _C = { class: "ttpr-body" }, SC = {
  key: 1,
  class: "ttpr-empty-state"
}, TC = {
  key: 2,
  class: "ttpr-empty-state"
}, CC = {
  key: 3,
  class: "ttpr-empty-state"
}, EC = {
  key: 4,
  class: "ttpr-empty-state ttpr-error-text"
}, RC = {
  key: 5,
  class: "ttpr-empty-state"
}, IC = { class: "ttpr-empty-title" }, MC = { class: "ttpr-dim ttpr-empty-sub" }, AC = {
  key: 0,
  class: "ttpr-dim ttpr-small-text"
}, LC = ["disabled"], $C = ["data-mobile-tab"], PC = { class: "ttpr-content-pane" }, OC = {
  key: 4,
  class: "ttpr-footer"
}, DC = {
  key: 0,
  class: "ttpr-dim"
}, NC = {
  key: 1,
  class: "ttpr-toast"
}, FC = /* @__PURE__ */ wt({
  __name: "ReaderModal",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = Rt(), r = kr(Sl, null), s = /* @__PURE__ */ oe("reader"), l = /* @__PURE__ */ oe(!1), a = /* @__PURE__ */ oe(!1), i = /* @__PURE__ */ oe(!1), o = /* @__PURE__ */ oe(!1), u = /* @__PURE__ */ oe(null), d = /* @__PURE__ */ oe(null), v = /* @__PURE__ */ oe(null), h = /* @__PURE__ */ oe(null);
    let x = null;
    const y = ye(() => t.controller.selectedVersion.value), E = ye(
      () => yl.find((re) => re.id === t.settings.state.theme) ?? yl[0]
    ), L = ye(
      () => n(`appearance.theme.${E.value.id}`)
    ), m = ye(() => {
      const re = t.controller.selectedFilePath.value;
      return re ? re.startsWith("persist/") ? re.slice(8) : re : "";
    }), b = ye(() => t.controller.floors.value.length === 0 ? null : t.controller.refreshError?.value || t.controller.globalError.value || null), p = ye(
      () => i.value ? null : b.value
    );
    Wt(
      [b, () => t.controller.loading.value],
      ([re, ce]) => {
        (ce || re !== null) && (i.value = !1);
      }
    ), Wt(
      () => t.controller.floors.value.length,
      (re) => {
        re > 0 && (o.value = !1);
      }
    );
    function _(re) {
      const ce = [
        "button:not([disabled])",
        "[href]",
        "input:not([disabled])",
        "select:not([disabled])",
        "textarea:not([disabled])",
        '[tabindex]:not([tabindex="-1"])'
      ].join(",");
      return Array.from(re.querySelectorAll(ce)).filter(
        (he) => !he.hasAttribute("hidden") && he.getAttribute("aria-hidden") !== "true"
      );
    }
    function T() {
      const re = u.value;
      re && (re.contains(document.activeElement) || re.focus({ preventScroll: !0 }));
    }
    Wt(
      () => t.controller.isOpen.value,
      (re, ce) => {
        if (re) {
          const he = document.activeElement;
          he instanceof HTMLElement && (!u.value || !u.value.contains(he)) && (x = he);
        } else
          l.value = !1, a.value = !1, o.value = !1, ce && (k(), s.value = "reader");
      }
    ), Wt(
      () => t.controller.isOpen.value,
      (re) => {
        if (re)
          T();
        else {
          const ce = x;
          x = null, ce && ce.isConnected && ce.focus({ preventScroll: !0 });
        }
      },
      { flush: "post" }
    );
    function k() {
      s.value === "recall" && h.value?.flushDrafts();
    }
    function A() {
      k(), t.controller.close();
    }
    function R(re) {
      k(), s.value = "reader", t.controller.setViewMode(re);
    }
    function I() {
      r && (s.value = "recall", a.value = !1);
    }
    function K() {
      if (s.value === "recall" && r) {
        k(), r.refreshIndexStats();
        return;
      }
      t.controller.refresh({ force: !0 });
    }
    function q() {
      r && (s.value = "recall", a.value = !1, t.controller.isOpen.value || t.controller.open());
    }
    function G() {
      t.settings.update({ focusMode: !t.settings.state.focusMode });
    }
    function $() {
      l.value = !l.value, l.value && (a.value = !1);
    }
    function U() {
      a.value = !a.value, a.value && (l.value = !1);
    }
    async function Z() {
      o.value = !0, await t.controller.loadEarlierFloors();
    }
    function ne(re) {
      if (t.controller.isOpen.value) {
        if (re.key === "Escape") {
          re.preventDefault(), re.stopPropagation(), re.stopImmediatePropagation?.(), l.value ? l.value = !1 : a.value ? a.value = !1 : A();
          return;
        }
        if (re.key === "Tab" && u.value) {
          const ce = _(u.value);
          if (ce.length === 0) {
            re.preventDefault(), u.value.focus({ preventScroll: !0 });
            return;
          }
          const he = ce[0], B = ce[ce.length - 1], O = document.activeElement;
          re.shiftKey ? (!O || O === he || O === u.value || !u.value.contains(O)) && (re.preventDefault(), B.focus({ preventScroll: !0 })) : (!O || O === B || !u.value.contains(O)) && (re.preventDefault(), he.focus({ preventScroll: !0 }));
        }
      }
    }
    function ge(re) {
      const ce = re.target;
      l.value && d.value && ce && !d.value.contains(ce) && (l.value = !1), a.value && v.value && ce && !v.value.contains(ce) && (a.value = !1);
    }
    return xs(() => {
      if (window.addEventListener("keydown", ne, !0), window.addEventListener("ttpr:open-recall-console", q), document.addEventListener("pointerdown", ge), t.controller.isOpen.value) {
        const re = document.activeElement;
        re instanceof HTMLElement && (!u.value || !u.value.contains(re)) && (x = re), T();
      }
    }), ks(() => {
      window.removeEventListener("keydown", ne, !0), window.removeEventListener("ttpr:open-recall-console", q), document.removeEventListener("pointerdown", ge), x = null;
    }), (re, ce) => e.controller.isOpen.value ? (S(), C("div", {
      key: 0,
      class: "ttpr-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": f(n)("app.title"),
      onClick: en(A, ["self"])
    }, [
      c("div", {
        ref_key: "modalEl",
        ref: u,
        class: "ttpr-modal",
        tabindex: "-1"
      }, [
        c("header", VT, [
          c("div", jT, [
            s.value === "reader" && e.controller.floors.value.length > 0 ? (S(), C("button", {
              key: 0,
              type: "button",
              class: xe(["ttpr-ghost-icon-btn ttpr-focus-toggle", { "is-active": e.settings.state.focusMode }]),
              title: e.settings.state.focusMode ? f(n)("appearance.focusExit") : f(n)("appearance.focusEnter"),
              onClick: G
            }, [
              de(Se, {
                name: "panel-left",
                size: 16
              })
            ], 10, GT)) : te("", !0),
            c("span", YT, [
              de(Se, {
                name: s.value === "recall" ? "sparkles" : "book",
                size: 16
              }, null, 8, ["name"])
            ]),
            c("div", QT, [
              c("span", XT, g(f(n)("app.title")), 1),
              s.value === "recall" ? (S(), C(fe, { key: 0 }, [
                ce[12] || (ce[12] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                c("span", JT, g(f(n)("recall.navTab")), 1)
              ], 64)) : y.value ? (S(), C(fe, { key: 1 }, [
                ce[14] || (ce[14] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                c("span", ZT, g(f(n)("versions.floor", { n: y.value.messageIndex })), 1),
                m.value ? (S(), C(fe, { key: 0 }, [
                  ce[13] || (ce[13] = c("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                  c("span", {
                    class: "ttpr-crumb-file",
                    title: e.controller.selectedFilePath.value ?? ""
                  }, g(m.value), 9, eC)
                ], 64)) : te("", !0)
              ], 64)) : te("", !0)
            ]),
            s.value === "reader" && y.value ? (S(), C("div", {
              key: 1,
              ref_key: "metaWrapEl",
              ref: v,
              class: "ttpr-popover-anchor"
            }, [
              c("button", {
                type: "button",
                class: xe(["ttpr-meta-trigger", { "is-active": a.value }]),
                title: f(n)("appearance.metaDetails"),
                onClick: U
              }, [
                de(Se, {
                  name: "info",
                  size: 13
                }),
                c("span", nC, g(f(Eo)(y.value.stateId, 7)), 1)
              ], 10, tC),
              a.value ? (S(), C("div", rC, [
                c("div", sC, g(f(n)("appearance.metaDetails")), 1),
                c("dl", lC, [
                  c("dt", null, g(f(n)("versions.floor", { n: y.value.messageIndex })), 1),
                  c("dd", null, g(f(n)("versions.swipe", { n: y.value.swipeIndex })), 1),
                  c("dt", null, g(f(n)("meta.stateId")), 1),
                  c("dd", aC, g(y.value.stateId), 1),
                  c("dt", null, g(f(n)("meta.baseId")), 1),
                  c("dd", iC, g(y.value.baseStateId ?? f(n)("meta.rootState")), 1),
                  c("dt", null, g(f(n)("meta.runId")), 1),
                  c("dd", oC, g(y.value.runId), 1),
                  c("dt", null, g(f(n)("meta.changeCount")), 1),
                  c("dd", null, g(y.value.changeCount), 1)
                ])
              ])) : te("", !0)
            ], 512)) : te("", !0)
          ]),
          c("div", cC, [
            c("div", uC, [
              c("button", {
                type: "button",
                class: xe(["ttpr-seg-btn", { "is-active": s.value === "reader" && e.controller.viewMode.value === "rendered" }]),
                onClick: ce[0] || (ce[0] = (he) => R("rendered"))
              }, [
                de(Se, {
                  name: "eye",
                  size: 13
                }),
                c("span", null, g(f(n)("reader.modeRendered")), 1)
              ], 2),
              c("button", {
                type: "button",
                class: xe(["ttpr-seg-btn", { "is-active": s.value === "reader" && e.controller.viewMode.value === "raw" }]),
                onClick: ce[1] || (ce[1] = (he) => R("raw"))
              }, [
                de(Se, {
                  name: "code",
                  size: 13
                }),
                c("span", null, g(f(n)("reader.modeRaw")), 1)
              ], 2),
              c("button", {
                type: "button",
                class: xe(["ttpr-seg-btn", { "is-active": s.value === "reader" && e.controller.viewMode.value === "diff" }]),
                onClick: ce[2] || (ce[2] = (he) => R("diff"))
              }, [
                de(Se, {
                  name: "diff",
                  size: 13
                }),
                c("span", null, g(f(n)("reader.modeDiff")), 1)
              ], 2),
              f(r) ? (S(), C("button", {
                key: 0,
                type: "button",
                class: xe(["ttpr-seg-btn ttpr-seg-recall-btn", { "is-active": s.value === "recall" }]),
                onClick: I
              }, [
                de(Se, {
                  name: "sparkles",
                  size: 13
                }),
                c("span", null, g(f(n)("recall.navTab")), 1)
              ], 2)) : te("", !0)
            ])
          ]),
          c("div", dC, [
            c("div", {
              ref_key: "appearanceWrapEl",
              ref: d,
              class: "ttpr-popover-anchor"
            }, [
              c("button", {
                type: "button",
                class: xe(["ttpr-appearance-btn", { "is-active": l.value }]),
                title: f(n)("appearance.title"),
                onClick: $
              }, [
                c("span", {
                  class: "ttpr-theme-dot",
                  style: Pt({
                    background: E.value.swatches.canvas,
                    borderColor: E.value.swatches.accent
                  })
                }, null, 4),
                c("span", pC, g(L.value), 1),
                de(Se, {
                  name: "chevron-down",
                  size: 12
                })
              ], 10, fC),
              l.value ? (S(), Et(jg, {
                key: 0,
                settings: e.settings,
                onClose: ce[3] || (ce[3] = (he) => l.value = !1)
              }, null, 8, ["settings"])) : te("", !0)
            ], 512),
            c("button", {
              type: "button",
              class: xe(["ttpr-ghost-icon-btn", {
                "is-spinning": s.value === "recall" && f(r) ? f(r).indexStatsLoading.value : e.controller.loading.value
              }]),
              title: f(n)("app.refresh"),
              disabled: s.value === "recall" && f(r) ? f(r).indexStatsLoading.value : e.controller.loading.value,
              onClick: K
            }, [
              de(Se, {
                name: "refresh",
                size: 15
              })
            ], 10, hC),
            c("button", {
              type: "button",
              class: "ttpr-ghost-icon-btn",
              title: f(n)("app.close"),
              onClick: A
            }, [
              de(Se, {
                name: "close",
                size: 16
              })
            ], 8, mC)
          ])
        ]),
        e.controller.isAgentRunning.value ? (S(), C("div", gC, [
          ce[15] || (ce[15] = c("span", { class: "ttpr-pulse-dot" }, null, -1)),
          c("span", null, g(f(n)("app.runningBanner")), 1)
        ])) : te("", !0),
        e.controller.hasNewVersionNotice.value ? (S(), C("div", vC, [
          c("span", null, g(f(n)("app.newVersionBanner")), 1),
          c("div", bC, [
            c("button", {
              type: "button",
              class: "ttpr-chip-btn is-accent",
              onClick: ce[4] || (ce[4] = (he) => e.controller.switchToLatestVersion())
            }, g(f(n)("app.switchToLatest")), 1),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: ce[5] || (ce[5] = (he) => e.controller.dismissNewVersionNotice())
            }, g(f(n)("app.dismiss")), 1)
          ])
        ])) : te("", !0),
        p.value ? (S(), C("div", yC, [
          c("span", null, g(f(n)("app.refreshFailed", { message: p.value })), 1),
          c("div", wC, [
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              disabled: e.controller.loading.value,
              onClick: ce[6] || (ce[6] = (he) => e.controller.refresh({ force: !0 }))
            }, g(f(n)("app.refresh")), 9, xC),
            c("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: ce[7] || (ce[7] = (he) => i.value = !0)
            }, g(f(n)("app.dismiss")), 1)
          ])
        ])) : te("", !0),
        s.value === "reader" && e.controller.floors.value.length > 0 ? (S(), C("nav", kC, [
          c("button", {
            type: "button",
            class: xe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "versions" }]),
            onClick: ce[8] || (ce[8] = (he) => e.controller.mobileTab.value = "versions")
          }, g(f(n)("mobile.tabVersions")) + " (" + g(e.controller.floors.value.length) + ") ", 3),
          c("button", {
            type: "button",
            class: xe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "files" }]),
            onClick: ce[9] || (ce[9] = (he) => e.controller.mobileTab.value = "files")
          }, g(f(n)("mobile.tabFiles")), 3),
          c("button", {
            type: "button",
            class: xe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "content" }]),
            onClick: ce[10] || (ce[10] = (he) => e.controller.mobileTab.value = "content")
          }, g(f(n)("mobile.tabContent")), 3)
        ])) : te("", !0),
        c("div", _C, [
          s.value === "recall" && f(r) ? (S(), Et(dT, {
            key: 0,
            ref_key: "recallConsoleRef",
            ref: h,
            "recall-ui": f(r)
          }, null, 8, ["recall-ui"])) : e.controller.hostAvailable.value ? !e.controller.hasChat.value && !e.controller.loading.value ? (S(), C("div", TC, g(f(n)("app.noChat")), 1)) : e.controller.loading.value && e.controller.floors.value.length === 0 ? (S(), C("div", CC, g(f(n)("app.loading")), 1)) : e.controller.globalError.value && e.controller.floors.value.length === 0 ? (S(), C("div", EC, [
            c("p", null, g(e.controller.globalError.value), 1),
            c("button", {
              type: "button",
              class: "ttpr-btn",
              onClick: ce[11] || (ce[11] = (he) => e.controller.refresh({ force: !0 }))
            }, g(f(n)("app.refresh")), 1)
          ])) : e.controller.floors.value.length === 0 ? (S(), C("div", RC, [
            de(Se, {
              name: "book",
              size: 28,
              class: "ttpr-empty-icon"
            }),
            c("p", IC, g(f(n)("app.emptyVersions")), 1),
            c("p", MC, g(f(n)("app.emptyVersionsHint")), 1),
            o.value && !e.controller.hasMoreHistory.value && !e.controller.loadingEarlier.value ? (S(), C("p", AC, g(f(n)("reader.loadEarlierEmpty")), 1)) : te("", !0),
            e.controller.hasMoreHistory.value ? (S(), C("button", {
              key: 1,
              type: "button",
              class: "ttpr-btn ttpr-empty-load-btn",
              disabled: e.controller.loadingEarlier.value,
              onClick: Z
            }, g(e.controller.loadingEarlier.value ? f(n)("versions.loadingEarlier") : f(n)("versions.loadEarlier")), 9, LC)) : te("", !0)
          ])) : (S(), C("div", {
            key: 6,
            class: xe(["ttpr-workspace", { "is-focus": e.settings.state.focusMode }]),
            "data-mobile-tab": e.controller.mobileTab.value
          }, [
            de(qT, { controller: e.controller }, null, 8, ["controller"]),
            de(Ly, { controller: e.controller }, null, 8, ["controller"]),
            c("main", PC, [
              e.controller.viewMode.value === "diff" ? (S(), Et(ib, {
                key: 0,
                controller: e.controller
              }, null, 8, ["controller"])) : (S(), Et(dw, {
                key: 1,
                controller: e.controller,
                settings: e.settings
              }, null, 8, ["controller", "settings"]))
            ])
          ], 10, $C)) : (S(), C("div", SC, g(f(n)("app.noHost")), 1))
        ]),
        s.value === "reader" || e.controller.toastMessage.value ? (S(), C("footer", OC, [
          s.value === "reader" ? (S(), C("span", DC, g(f(n)("app.pruneHint")), 1)) : te("", !0),
          e.controller.toastMessage.value ? (S(), C("span", NC, g(e.controller.toastMessage.value), 1)) : te("", !0)
        ])) : te("", !0)
      ], 512)
    ], 8, WT)) : te("", !0);
  }
}), UC = ["data-ttpr-theme", "data-ttpr-font", "data-ttpr-width"], BC = /* @__PURE__ */ wt({
  __name: "App",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, n = ye(() => ({
      "--ttpr-reading-size": `${t.settings.state.fontSize}px`
    }));
    return (r, s) => (S(), C("div", {
      class: "ttpr-theme-scope",
      "data-ttpr-theme": e.settings.state.theme,
      "data-ttpr-font": e.settings.state.fontPairing,
      "data-ttpr-width": e.settings.state.readingWidth,
      style: Pt(n.value)
    }, [
      de(Km, {
        controller: e.controller,
        settings: e.settings,
        host: e.host
      }, null, 8, ["controller", "settings", "host"]),
      de(FC, {
        controller: e.controller,
        settings: e.settings
      }, null, 8, ["controller", "settings"])
    ], 12, UC));
  }
}), HC = ["data-ttpr-theme"], zC = { class: "inline-drawer-content ttpr-settings-body" }, KC = { class: "ttpr-setting-row" }, qC = { class: "ttpr-setting-field" }, WC = ["value"], VC = ["value"], jC = { class: "ttpr-setting-field" }, GC = ["value"], YC = { value: "theme" }, QC = { value: "editorial" }, XC = { value: "serif" }, JC = { value: "sans" }, ZC = { value: "system" }, eE = { value: "host" }, tE = { class: "ttpr-setting-switch-row" }, nE = { class: "ttpr-setting-hint" }, rE = { class: "ttpr-setting-row" }, sE = { class: "ttpr-setting-field" }, lE = ["value"], aE = { value: "gfm" }, iE = { value: "legacy" }, oE = { class: "ttpr-setting-hint" }, cE = { class: "ttpr-setting-field" }, uE = ["value"], dE = { value: "unified" }, fE = { value: "split" }, pE = { class: "ttpr-setting-field" }, hE = ["value"], mE = {
  key: 0,
  class: "ttpr-recall-settings-section"
}, gE = { class: "ttpr-recall-panel-head" }, vE = { class: "ttpr-recall-panel-title" }, bE = { class: "ttpr-setting-switch-row is-hero" }, yE = { class: "ttpr-setting-hint ttpr-recall-panel-coverage" }, wE = {
  key: 0,
  class: "ttpr-setting-hint ttpr-recall-panel-error",
  role: "alert"
}, xE = ["disabled"], kE = { class: "ttpr-setting-row" }, _E = { class: "ttpr-setting-hint" }, SE = { class: "ttpr-setting-hint ttpr-setting-storage-note" }, TE = /* @__PURE__ */ wt({
  __name: "ExtensionSettingsPanel",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = Rt(), r = kr(Sl, null), s = /* @__PURE__ */ oe(!1), l = /* @__PURE__ */ oe(!1), a = ye(() => {
      const m = r?.indexStats.value;
      return m ? n("recall.panelIndexSummary", {
        indexed: m.indexedUnique,
        total: m.uniqueEntries
      }) : n("recall.panelIndexEmpty");
    });
    function i(m) {
      if (!r) return;
      const b = m.target.checked;
      r.updateSettings({ enabled: b });
    }
    function o() {
      r && r.openConsole();
    }
    async function u() {
      if (!(!r || l.value)) {
        l.value = !0;
        try {
          await r.retrySaveSettings();
        } finally {
          l.value = !1;
        }
      }
    }
    function d(m) {
      return n(`appearance.theme.${m}`);
    }
    function v(m) {
      const b = m.target.checked;
      t.settings.update({ showFloatingBubble: b });
    }
    function h(m) {
      const b = m.target.value;
      t.settings.update({ theme: b });
    }
    function x(m) {
      const b = m.target.value;
      t.settings.update({ fontPairing: b });
    }
    function y(m) {
      const b = m.target.value;
      t.settings.update({ markdownRenderer: b });
    }
    function E(m) {
      const b = m.target.value;
      t.controller.setDiffLayout(b);
    }
    function L(m) {
      const b = Number(m.target.value);
      Number.isFinite(b) && (t.settings.update({ defaultFloorLimit: b }), (t.controller.isOpen.value || t.controller.floors.value.length > 0) && t.controller.refresh({ resetWindow: !0 }));
    }
    return (m, b) => (S(), C("div", {
      class: "ttpr-settings-card inline-drawer",
      "data-ttpr-theme": e.settings.state.theme
    }, [
      c("div", {
        class: "inline-drawer-toggle inline-drawer-header ttpr-settings-header",
        role: "button",
        tabindex: "0",
        onClick: b[0] || (b[0] = (p) => s.value = !s.value),
        onKeydown: b[1] || (b[1] = Yn(en((p) => s.value = !s.value, ["prevent"]), ["enter"]))
      }, [
        c("b", null, g(f(n)("settings.title")), 1),
        c("div", {
          class: xe(["inline-drawer-icon fa-solid interactable", s.value ? "fa-circle-chevron-up up" : "fa-circle-chevron-down down"])
        }, null, 2)
      ], 32),
      Kt(c("div", zC, [
        c("div", KC, [
          c("button", {
            type: "button",
            class: "menu_button ttpr-settings-open-btn",
            onClick: b[2] || (b[2] = (p) => e.controller.open())
          }, g(f(n)("settings.openReader")), 1)
        ]),
        c("div", qC, [
          c("label", null, g(f(n)("appearance.themes")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.theme,
            onChange: h
          }, [
            (S(!0), C(fe, null, je(f(yl), (p) => (S(), C("option", {
              key: p.id,
              value: p.id
            }, g(d(p.id)), 9, VC))), 128))
          ], 40, WC)
        ]),
        c("div", jC, [
          c("label", null, g(f(n)("appearance.fontPairing")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.fontPairing,
            onChange: x
          }, [
            c("option", YC, g(f(n)("appearance.font.theme")), 1),
            c("option", QC, g(f(n)("appearance.font.editorial")), 1),
            c("option", XC, g(f(n)("appearance.font.serif")), 1),
            c("option", JC, g(f(n)("appearance.font.sans")), 1),
            c("option", ZC, g(f(n)("appearance.font.system")), 1),
            c("option", eE, g(f(n)("appearance.font.host")), 1)
          ], 40, GC)
        ]),
        c("div", tE, [
          de(On, {
            size: "md",
            checked: e.settings.state.showFloatingBubble,
            label: f(n)("settings.showBubble"),
            onChange: v
          }, null, 8, ["checked", "label"])
        ]),
        c("div", nE, g(f(n)("settings.showBubbleHint")), 1),
        c("div", rE, [
          c("button", {
            type: "button",
            class: "menu_button ttpr-settings-secondary-btn",
            onClick: b[3] || (b[3] = (p) => e.settings.resetBubblePosition())
          }, g(f(n)("settings.resetBubblePos")), 1)
        ]),
        c("div", sE, [
          c("label", null, g(f(n)("settings.renderer")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.markdownRenderer,
            onChange: y
          }, [
            c("option", aE, g(f(n)("settings.rendererGfm")), 1),
            c("option", iE, g(f(n)("settings.rendererLegacy")), 1)
          ], 40, lE),
          c("div", oE, g(f(n)("settings.rendererHint")), 1)
        ]),
        c("div", cE, [
          c("label", null, g(f(n)("settings.defaultDiffLayout")), 1),
          c("select", {
            class: "text_pole",
            value: e.settings.state.defaultDiffLayout,
            onChange: E
          }, [
            c("option", dE, g(f(n)("diff.unified")), 1),
            c("option", fE, g(f(n)("diff.split")), 1)
          ], 40, uE)
        ]),
        c("div", pE, [
          c("label", null, g(f(n)("settings.defaultFloors")), 1),
          c("input", {
            type: "number",
            class: "text_pole",
            min: "5",
            max: "50",
            value: e.settings.state.defaultFloorLimit,
            onChange: L
          }, null, 40, hE)
        ]),
        f(r) ? (S(), C("div", mE, [
          c("div", gE, [
            c("strong", vE, g(f(n)("recall.panelTitle")), 1),
            c("span", {
              class: xe(["ttpr-recall-panel-badge", f(r).toolRegistered.value ? "is-ready" : "is-off"])
            }, g(f(r).toolRegistered.value ? f(n)("recall.panelToolReady") : f(n)("recall.panelToolOff")), 3)
          ]),
          c("div", bE, [
            de(On, {
              size: "lg",
              checked: f(r).settings.enabled,
              "input-class": "ttpr-recall-master-toggle",
              label: f(n)("recall.panelEnable"),
              onChange: i
            }, null, 8, ["checked", "label"])
          ]),
          c("div", yE, g(a.value), 1),
          f(r).settingsSaveError.value ? (S(), C("div", wE, [
            c("span", null, g(f(n)("recall.settingsSaveError", { message: f(r).settingsSaveError.value })), 1),
            c("button", {
              type: "button",
              class: "menu_button ttpr-recall-panel-retry-btn",
              disabled: l.value,
              onClick: u
            }, g(l.value ? f(n)("recall.settingsRetryingSave") : f(n)("recall.settingsRetrySave")), 9, xE)
          ])) : te("", !0),
          c("div", kE, [
            c("button", {
              type: "button",
              class: "menu_button ttpr-settings-open-btn ttpr-settings-recall-btn",
              onClick: o
            }, g(f(n)("recall.openConsole")), 1)
          ]),
          c("div", _E, g(f(n)("recall.panelHint")), 1)
        ])) : te("", !0),
        c("div", SE, g(f(n)("settings.storageHint")), 1)
      ], 512), [
        [dm, s.value]
      ])
    ], 8, HC));
  }
});
/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */
function eu(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function CE(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
  if (n != null) {
    var r, s, l, a, i = [], o = !0, u = !1;
    try {
      if (l = (n = n.call(e)).next, t !== 0) for (; !(o = (r = l.call(n)).done) && (i.push(r.value), i.length !== t); o = !0) ;
    } catch (d) {
      u = !0, s = d;
    } finally {
      try {
        if (!o && n.return != null && (a = n.return(), Object(a) !== a)) return;
      } finally {
        if (u) throw s;
      }
    }
    return i;
  }
}
function EE() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function RE(e, t) {
  return CE(e, t) || IE(e, t) || EE();
}
function IE(e, t) {
  if (e) {
    if (typeof e == "string") return eu(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? eu(e, t) : void 0;
  }
}
const Ff = Object.entries, ME = Object.keys, tu = Object.setPrototypeOf, AE = Object.isFrozen, Uf = Object.getPrototypeOf, Bf = Object.getOwnPropertyDescriptor;
let yt = Object.freeze, ft = Object.seal, gr = Object.create, Hf = typeof Reflect < "u" && Reflect, xa = Hf.apply, eo = Hf.construct;
yt || (yt = function(t) {
  return t;
});
ft || (ft = function(t) {
  return t;
});
xa || (xa = function(t, n) {
  for (var r = arguments.length, s = new Array(r > 2 ? r - 2 : 0), l = 2; l < r; l++) s[l - 2] = arguments[l];
  return t.apply(n, s);
});
eo || (eo = function(t) {
  for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), s = 1; s < n; s++) r[s - 1] = arguments[s];
  return new t(...r);
});
const Ht = at(Array.prototype.forEach), LE = at(Array.prototype.lastIndexOf), nu = at(Array.prototype.pop), Us = at(Array.prototype.push), ru = at(Array.prototype.slice), $E = at(Array.prototype.splice), ms = Array.isArray, gi = Wo(Set), vi = at(Set.prototype.add), Bs = at(Set.prototype.has), PE = at(Set.prototype.delete), OE = Wo(Map), su = at(Map.prototype.get), lu = at(Map.prototype.set), qn = at(String.prototype.toLowerCase), bi = at(String.prototype.toString), DE = at(String.prototype.match), Hs = at(String.prototype.replace), yi = at(String.prototype.indexOf), NE = at(String.prototype.trim), FE = at(Number.prototype.toString), UE = at(Boolean.prototype.toString), au = typeof BigInt > "u" ? null : at(BigInt.prototype.toString), iu = typeof Symbol > "u" ? null : at(Symbol.prototype.toString), $t = at(Object.prototype.hasOwnProperty), zs = at(Object.prototype.toString), BE = RegExp.prototype.test, ht = function(t, n) {
  return t instanceof RegExp && (t.lastIndex = 0), xa(BE, t, [n]);
}, Sn = Wo(TypeError);
function at(e) {
  return function(t) {
    for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), s = 1; s < n; s++) r[s - 1] = arguments[s];
    return xa(e, t, r);
  };
}
function Wo(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return eo(e, n);
  };
}
function Ye(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : qn;
  if (tu && tu(e, null), !ms(t)) return e;
  let r = t.length;
  for (; r--; ) {
    let s = t[r];
    if (typeof s == "string") {
      const l = n(s);
      l !== s && (AE(t) || (t[r] = l), s = l);
    }
    e[s] = !0;
  }
  return e;
}
function HE(e) {
  for (let t = 0; t < e.length; t++) $t(e, t) || (e[t] = null);
  return e;
}
function ka(e) {
  const t = gr(null);
  for (const r of Ff(e)) {
    var n = RE(r, 2);
    const s = n[0], l = n[1];
    $t(e, s) && (ms(l) ? t[s] = HE(l) : l && typeof l == "object" && l.constructor === Object ? t[s] = ka(l) : t[s] = l);
  }
  return t;
}
function Xs(e) {
  const t = gr(null), n = ME(e);
  let r = n.length;
  for (; r--; ) t[n[r]] = e[n[r]];
  return t;
}
function zE(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return FE(e);
    case "boolean":
      return UE(e);
    case "bigint":
      return au ? au(e) : "0";
    case "symbol":
      return iu ? iu(e) : "Symbol()";
    case "undefined":
      return zs(e);
    case "function":
    case "object": {
      if (e === null) return zs(e);
      const t = e, n = cn(t, "toString");
      if (typeof n == "function") {
        const r = n(t);
        return typeof r == "string" ? r : zs(r);
      }
      return zs(e);
    }
    default:
      return zs(e);
  }
}
function cn(e, t) {
  for (; e !== null; ) {
    const r = Bf(e, t);
    if (r) {
      if (r.get) return at(r.get);
      if (typeof r.value == "function") return at(r.value);
    }
    e = Uf(e);
  }
  function n() {
    return null;
  }
  return n;
}
function KE(e, t) {
  for (; e !== null; ) {
    const n = Bf(e, t);
    if (n) return n.get ? at(n.get) : null;
    e = Uf(e);
  }
  return null;
}
function qE(e) {
  if (!e) return !1;
  try {
    return ht(e, ""), !0;
  } catch {
    return !1;
  }
}
const ou = yt([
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
]), wi = yt([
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
]), xi = yt([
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
]), WE = yt([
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
]), ki = yt([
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
]), VE = yt([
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
]), cu = yt(["#text"]), uu = yt([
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
]), _i = yt([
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
]), du = yt([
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
]), Gl = yt([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), jE = ft(/{{[\w\W]*|^[\w\W]*}}/g), GE = ft(/<%[\w\W]*|^[\w\W]*%>/g), YE = ft(/\${[\w\W]*/g), fu = ft(/{{|}}|\${|<%|%>/), QE = ft(/[^\t\n\f\r ]/), pu = ft(/\u0000/g), XE = ft(/^data-[\-\w.\u00B7-\uFFFF]+$/), JE = ft(/^aria-[\-\w]+$/), hu = ft(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), ZE = ft(/^(?:\w+script|data):/i), eR = ft(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), tR = ft(/^html$/i), nR = ft(/^[a-z][.\w]*(-[.\w]+)+$/i), Si = ft(/<[/\w!]/g), rR = ft(/<[/\w]/g), sR = ft(/<[/\w]|^-?>|--!?>|<!-$/g), lR = ft(/<\/no(script|embed|frames)/i), mu = ft(/\/>/i), aR = ft(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), iR = ft(/^[\r\n\t ]+/), st = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, oR = yt(Ye({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), cR = yt(Ye({}, ["textarea", "title"])), uR = yt(Ye({}, [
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
])), dR = function() {
  return typeof window > "u" ? null : window;
}, fR = function(t, n) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let r = null;
  const s = "data-tt-policy-suffix";
  n && n.hasAttribute(s) && (r = n.getAttribute(s));
  const l = "dompurify" + (r ? "#" + r : "");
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
}, gu = function() {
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
}, dr = function(t, n, r, s) {
  return $t(t, n) && ms(t[n]) ? Ye(s.base ? Xs(s.base) : {}, t[n], s.transform) : r;
}, Ti = function(t, n, r) {
  const s = $t(t, n) ? t[n] : void 0;
  return s && typeof s == "object" ? ka(s) : r;
};
function zf() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : dR();
  const t = (be) => zf(be);
  if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== st.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const r = n, s = r.currentScript, l = e.HTMLTemplateElement, a = e.Node, i = e.Element, o = e.NodeFilter, u = e.DOMParser, d = e.MutationObserver, v = e.trustedTypes, h = i.prototype, x = cn(h, "remove"), y = cn(h, "removeChild"), E = cn(h, "removeAttributeNode"), L = cn(h, "nextSibling"), m = cn(h, "childNodes"), b = cn(h, "parentNode"), p = cn(h, "shadowRoot"), _ = cn(h, "attributes"), T = a && a.prototype ? cn(a.prototype, "nodeType") : null, k = a && a.prototype ? cn(a.prototype, "nodeName") : null, A = a && a.prototype ? cn(a.prototype, "ownerDocument") : null, R = function(w) {
    return T ? T(w) : w.nodeType;
  }, I = function(w) {
    return k ? k(w) : w.nodeName;
  }, K = KE(h, "namespaceURI"), q = function(w) {
    return K ? K(w) : w.namespaceURI;
  }, G = function(w) {
    return R(w) === st.element ? _(w) : null;
  };
  if (typeof l == "function") {
    const be = n.createElement("template");
    be.content && be.content.ownerDocument && (n = be.content.ownerDocument);
  }
  let $, U = "", Z, ne = !1, ge = 0;
  const re = function() {
    if (ge > 0) throw Sn('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, ce = function(w) {
    re(), ge++;
    try {
      return $.createHTML(w);
    } finally {
      ge--;
    }
  }, he = function(w) {
    return $ && Nt ? ce(w) : w;
  }, B = function(w) {
    re(), ge++;
    try {
      return $.createScriptURL(w);
    } finally {
      ge--;
    }
  }, O = function() {
    return ne || (Z = fR(v, s), ne = !0), Z;
  }, W = n, Te = W.implementation, $e = W.createNodeIterator, Ie = W.createDocumentFragment, He = W.getElementsByTagName, Ke = r.importNode;
  let Ce = gu();
  t.isSupported = typeof Ff == "function" && typeof b == "function" && Te && Te.createHTMLDocument !== void 0;
  const ze = jE, M = GE, P = YE, Y = XE, ee = JE, H = ZE, V = eR, J = nR;
  let ue = hu, D = null;
  const z = Ye({}, [
    ...ou,
    ...wi,
    ...xi,
    ...ki,
    ...cu
  ]);
  let Q = null;
  const pe = Ye({}, [
    ...uu,
    ..._i,
    ...du,
    ...Gl
  ]);
  let ve = null, Ee = null, Pe = null;
  const Ne = Object.seal(gr(null, {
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
  let qe = !0, Ge = !0, Ve = !1, se = !0, me = !1, we = !0, Ae = !1, Fe = !1, Be = null, pt = null, kt = !1, Dt = !1, It = !1, Nt = !1, _r = !0, Ft = !1;
  const Ut = "user-content-";
  let fn = !0, pn = !1, Bt = null, Qt = null, hn = !1, gt = null;
  const Wr = Ye({}, [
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
  let El = null;
  const Rl = Ye({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let Il = null;
  const Ts = Ye({}, [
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
  ]), Vr = "http://www.w3.org/1998/Math/MathML", jr = "http://www.w3.org/2000/svg", Xt = "http://www.w3.org/1999/xhtml";
  let ar = Xt, ir = !1, Cs = null;
  const Es = Ye({}, [
    Vr,
    jr,
    Xt
  ], bi), Ml = yt(Ye({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Sr = null;
  const Tr = yt(Ye({}, ["annotation-xml"]));
  let Gr = null;
  const Ka = yt(gr(null)), Al = Ye({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let or = null;
  const qa = ["application/xhtml+xml", "text/html"], Wa = "text/html";
  let it = null, cr = null, Yr = null;
  const Va = n.createElement("form"), Ll = function(w) {
    return w instanceof RegExp || w instanceof Function;
  }, j = function() {
    let w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!w || typeof w != "object") && (w = {}), w = ka(w), or = qa.indexOf(w.PARSER_MEDIA_TYPE) === -1 ? Wa : w.PARSER_MEDIA_TYPE, it = or === "application/xhtml+xml" ? bi : qn, D = dr(w, "ALLOWED_TAGS", z, { transform: it }), Q = dr(w, "ALLOWED_ATTR", pe, { transform: it }), Cs = dr(w, "ALLOWED_NAMESPACES", Es, { transform: bi }), Il = dr(w, "ADD_URI_SAFE_ATTR", Ts, {
      transform: it,
      base: Ts
    }), El = dr(w, "ADD_DATA_URI_TAGS", Rl, {
      transform: it,
      base: Rl
    }), gt = dr(w, "FORBID_CONTENTS", Wr, { transform: it }), Ee = dr(w, "FORBID_TAGS", gr(null), { transform: it }), Pe = dr(w, "FORBID_ATTR", gr(null), { transform: it }), hn = $t(w, "USE_PROFILES") ? w.USE_PROFILES && typeof w.USE_PROFILES == "object" ? ka(w.USE_PROFILES) : w.USE_PROFILES : !1, qe = w.ALLOW_ARIA_ATTR !== !1, Ge = w.ALLOW_DATA_ATTR !== !1, Ve = w.ALLOW_UNKNOWN_PROTOCOLS || !1, se = w.ALLOW_SELF_CLOSE_IN_ATTR !== !1, me = w.SAFE_FOR_TEMPLATES || !1, we = w.SAFE_FOR_XML !== !1, Ae = w.WHOLE_DOCUMENT || !1, Dt = w.RETURN_DOM || !1, It = w.RETURN_DOM_FRAGMENT || !1, Nt = w.RETURN_TRUSTED_TYPE || !1, kt = w.FORCE_BODY || !1, _r = w.SANITIZE_DOM !== !1, Ft = w.SANITIZE_NAMED_PROPS || !1, fn = w.KEEP_CONTENT !== !1, pn = w.IN_PLACE || !1, ue = qE(w.ALLOWED_URI_REGEXP) ? w.ALLOWED_URI_REGEXP : hu, ar = typeof w.NAMESPACE == "string" ? w.NAMESPACE : Xt, Sr = Ti(w, "MATHML_TEXT_INTEGRATION_POINTS", Ml), Gr = Ti(w, "HTML_INTEGRATION_POINTS", Tr);
    const N = Ti(w, "CUSTOM_ELEMENT_HANDLING", Ka);
    if (ve = gr(null), $t(N, "tagNameCheck") && Ll(N.tagNameCheck) && (ve.tagNameCheck = N.tagNameCheck), $t(N, "attributeNameCheck") && Ll(N.attributeNameCheck) && (ve.attributeNameCheck = N.attributeNameCheck), $t(N, "allowCustomizedBuiltInElements") && typeof N.allowCustomizedBuiltInElements == "boolean" && (ve.allowCustomizedBuiltInElements = N.allowCustomizedBuiltInElements), ft(ve), me && (Ge = !1), It && (Dt = !0), hn && (($t(w, "ALLOWED_TAGS") || $t(w, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), D = Ye({}, cu), Q = gr(null), hn.html === !0 && (Ye(D, ou), Ye(Q, uu)), hn.svg === !0 && (Ye(D, wi), Ye(Q, _i), Ye(Q, Gl)), hn.svgFilters === !0 && (Ye(D, xi), Ye(Q, _i), Ye(Q, Gl)), hn.mathMl === !0 && (Ye(D, ki), Ye(Q, du), Ye(Q, Gl))), Ne.tagCheck = null, Ne.attributeCheck = null, $t(w, "ADD_TAGS") && (typeof w.ADD_TAGS == "function" ? Ne.tagCheck = w.ADD_TAGS : ms(w.ADD_TAGS) && (D === z && (D = Xs(D)), Ye(D, w.ADD_TAGS, it))), $t(w, "ADD_ATTR") && (typeof w.ADD_ATTR == "function" ? Ne.attributeCheck = w.ADD_ATTR : ms(w.ADD_ATTR) && (Q === pe && (Q = Xs(Q)), Ye(Q, w.ADD_ATTR, it))), $t(w, "ADD_FORBID_CONTENTS") && ms(w.ADD_FORBID_CONTENTS) && (gt === Wr && (gt = Xs(gt)), Ye(gt, w.ADD_FORBID_CONTENTS, it)), fn && (D["#text"] = !0), Ae && Ye(D, [
      "html",
      "head",
      "body"
    ]), D.table && (D.tbody = !0, delete Ee.tbody), w.TRUSTED_TYPES_POLICY) {
      if (typeof w.TRUSTED_TYPES_POLICY.createHTML != "function") throw Sn('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof w.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Sn('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const X = $;
      $ = w.TRUSTED_TYPES_POLICY;
      try {
        U = ce("");
      } catch (le) {
        throw $ = X, le;
      }
    } else w.TRUSTED_TYPES_POLICY === null ? ($ = void 0, U = "") : ($ === void 0 && ($ = O()), $ && typeof U == "string" && (U = ce("")));
    cr = yt(w);
  }, ae = Ye({}, [
    ...wi,
    ...xi,
    ...WE
  ]), ie = Ye({}, [...ki, ...VE]), ke = function(w, N, X) {
    return N === Xt ? w === "svg" : N === Vr ? w === "svg" && (X === "annotation-xml" || Sr[X]) : !!ae[w];
  }, _e = function(w, N, X) {
    return N === Xt ? w === "math" : N === jr ? w === "math" && Gr[X] : !!ie[w];
  }, Le = function(w, N, X) {
    return N === jr && !Gr[X] || N === Vr && !Sr[X] ? !1 : !ie[w] && (Al[w] || !ae[w]);
  }, De = function(w) {
    const N = q(w), X = qn(I(w)), le = b(w);
    let Re = ar, Me = "template";
    return le && R(le) === st.element && (Re = q(le), Me = qn(I(le))), Cs[N] ? N === jr ? ke(X, Re, Me) : N === Vr ? _e(X, Re, Me) : N === Xt ? Le(X, Re, Me) : or === "application/xhtml+xml" : !1;
  }, Ue = function(w) {
    Us(t.removed, { element: w }), on(w);
    try {
      b(w).removeChild(w);
    } catch {
      if (x(w), !b(w)) throw Sn("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, ut = function(w, N, X) {
    try {
      E(w, N);
    } catch {
      try {
        w.removeAttribute(X);
      } catch {
      }
    }
  }, Mt = function(w) {
    Jt(w);
    const N = m(w);
    N && Ht(ru(N), (X) => {
      try {
        y(w, X);
      } catch {
      }
    }), R(w) === st.element && dt(w, !1);
  }, tt = function(w, N, X) {
    if (!X) try {
      X = N.getAttributeNode(w);
    } catch {
      X = null;
    }
    if (Us(t.removed, {
      attribute: X || null,
      from: N
    }), X) ut(N, X, w);
    else try {
      N.removeAttribute(w);
    } catch {
    }
    if (w === "is")
      if (Dt || It) try {
        Ue(N);
      } catch {
      }
      else try {
        N.setAttribute(w, "");
      } catch {
      }
  }, dt = function(w, N) {
    const X = _(w);
    if (X)
      for (let le = X.length - 1; le >= 0; --le) {
        const Re = X[le], Me = Re && Re.name;
        typeof Me == "string" && !(N && Q[it(Me)]) && ut(w, Re, Me);
      }
  }, St = function(w, N) {
    let X = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const le = [w];
    for (; le.length > 0; ) {
      const Re = le.pop();
      if (N(Re) === !1) continue;
      if (X && R(Re) === st.element) {
        const Oe = p(Re);
        Xr(Oe) && le.push(Oe);
      }
      const Me = m(Re);
      if (Me) for (let Oe = Me.length - 1; Oe >= 0; --Oe) le.push(Me[Oe]);
    }
  }, Jt = function(w) {
    St(w, (N) => {
      R(N) === st.element && dt(N, !0);
    });
  }, ur = function(w) {
    const N = [];
    return St(w, (X) => {
      N.push(X);
    }, !0), N;
  }, $l = function(w) {
    let N = null;
    return d && Ht(w, (X) => {
      R(X) === st.element && it(I(X)) === "selectedcontent" && (N = N || new d(() => {
      }), N.observe(X, { childList: !0 }));
    }), N;
  }, ja = function(w) {
    Ht(w.takeRecords(), (N) => {
      Ht(N.addedNodes, Jt), Ht(N.removedNodes, Jt);
    }), w.disconnect();
  }, Rs = function(w, N) {
    const X = gi();
    Ht(ur(w), (le) => {
      R(le) === st.element && vi(X, le);
    }), Ht(N, (le) => {
      R(le) === st.element && !Bs(X, le) && dt(le, !0);
    });
  }, Un = function(w, N) {
    let X = !1;
    return Ht(t.removed, (le) => {
      le.element && (X = X || le.element === w, Jt(le.element));
    }), Rs(w, N), X;
  }, Bn = function(w, N) {
    Mt(w), Un(w, N);
  }, Is = 8, Ms = function(w, N) {
    const X = Bt;
    let le = null;
    const Re = () => (le || (le = gi(), Ht(N, (Me) => {
      vi(le, Me);
    })), le);
    for (let Me = 0; ; Me++) {
      const Oe = ur(w), rt = [w];
      let Hn = !1;
      if (Ht(Oe, (kn) => {
        R(kn) === st.documentFragment ? Us(rt, kn) : !Hn && !Bs(X, kn) && (Hn = Bs(Re(), kn));
      }), !Hn) return;
      if (Me >= Is) throw Sn("the tree kept changing during in-place sanitization; refusing to return it");
      Ht(rt, (kn, _n) => {
        Qo(kn, _n > 0, w, Re());
      });
    }
  }, Qo = function(w, N, X, le) {
    const Re = Pl(w);
    let Me;
    for (; Me = Re.nextNode(); )
      !Bs(le, Me) || Bs(Bt, Me) || (N && xn(Ce.uponSanitizeShadowNode, Me, null), Qa(Me, X));
  }, Qr = function(w) {
    if (!Bt) return;
    vi(Bt, w);
    const N = su(Qt, w);
    if (N !== void 0) {
      if (N >= Is) throw Sn("the tree kept changing during in-place sanitization; refusing to return it");
      lu(Qt, w, N + 1);
    }
  }, on = function(w) {
    Bt && (PE(Bt, w), su(Qt, w) === void 0 && lu(Qt, w, 0));
  }, As = function(w, N) {
    return we ? w === "patchsrc" ? !0 : w === "for" && N !== "label" && N !== "output" : !1;
  }, op = function(w) {
    we && St(w, (N) => {
      const X = R(N);
      if (X === st.processingInstruction || X === st.comment && ht(rR, N.data)) {
        try {
          x(N);
        } catch {
        }
        return !1;
      }
      if (X === st.element) {
        const le = N, Re = it(I(N));
        try {
          le.hasAttribute && le.hasAttribute("patchsrc") && le.removeAttribute("patchsrc"), le.hasAttribute && le.hasAttribute("for") && As("for", Re) && le.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, Xo = function(w) {
    let N = null, X = null;
    if (kt) w = "<remove></remove>" + w;
    else {
      const Me = DE(w, iR);
      X = Me && Me[0];
    }
    or === "application/xhtml+xml" && ar === Xt && (w = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + w + "</body></html>");
    const le = $ ? ce(w) : w;
    if (ar === Xt) try {
      N = new u().parseFromString(le, or);
    } catch {
    }
    if (!N || !N.documentElement) {
      N = Te.createDocument(ar, "template", null);
      try {
        N.documentElement.innerHTML = ir ? U : le;
      } catch {
      }
    }
    const Re = N.body || N.documentElement;
    return w && X && Re.insertBefore(n.createTextNode(X), Re.childNodes[0] || null), ar === Xt ? He.call(N, Ae ? "html" : "body")[0] : Ae ? N.documentElement : Re;
  }, Pl = function(w) {
    let N = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const X = A ? A(w) : w.ownerDocument;
    return $e.call(X || w, w, (N ? 0 : o.SHOW_ELEMENT) | o.SHOW_COMMENT | o.SHOW_TEXT | o.SHOW_PROCESSING_INSTRUCTION | o.SHOW_CDATA_SECTION, null);
  }, Ol = function(w) {
    return w = Hs(w, ze, " "), w = Hs(w, M, " "), w = Hs(w, P, " "), w;
  }, Ga = function(w) {
    var N;
    Ya(w);
    const X = (N = w.querySelectorAll) === null || N === void 0 ? void 0 : N.call(w, "template");
    X && Ht(X, (le) => {
      Xr(le.content) && Ga(le.content);
    });
  }, cp = "table,tbody,thead,tfoot,tr,colgroup", up = Ye({}, [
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
  ]), dp = function(w) {
    var N;
    if (or === "application/xhtml+xml") return;
    const X = (N = w.querySelectorAll) === null || N === void 0 ? void 0 : N.call(w, cp);
    !X || X.length === 0 || Ht(X, (le) => {
      Ht(ru(m(le)), (Re) => {
        const Me = R(Re);
        if (!(Me === st.text ? ht(QE, Re.data) : Me === st.element && !up[qn(I(Re))])) return;
        let Oe = le;
        for (; Oe && qn(I(Oe)) !== "table"; ) Oe = Oe === w ? null : b(Oe);
        const rt = Oe && Oe !== w ? b(Oe) : null;
        if (rt) try {
          rt.insertBefore(Re, Oe);
        } catch {
        }
      });
    });
  }, Ya = function(w) {
    dp(w), w.normalize();
    const N = Pl(w, !0);
    let X = null, le = N.nextNode();
    for (; le; ) {
      let Re = le.data;
      if (ht(pu, Re) && (Re = Hs(Re, pu, ""), le.data = Re), ht(fu, Re) && (Re = Ol(Re), le.data = Re), Re && R(le) === st.text) {
        if (X) {
          const Me = X.data, Oe = Me[Me.length - 1] + Re[0];
          ht(fu, Oe) && (X.data = Ol(Me + Re[0]));
        }
        X = le;
      }
      le = N.nextNode();
    }
  }, Dl = function(w) {
    const N = k ? k(w) : null;
    return typeof N != "string" || it(N) !== "form" ? !1 : typeof w.nodeName != "string" || typeof w.textContent != "string" || typeof w.removeChild != "function" || w.attributes !== _(w) || typeof w.removeAttribute != "function" || typeof w.removeAttributeNode != "function" || typeof w.getAttributeNode != "function" || typeof w.setAttribute != "function" || typeof w.namespaceURI != "string" || typeof w.insertBefore != "function" || typeof w.hasChildNodes != "function" || w.nodeType !== T(w) || w.childNodes !== m(w);
  }, Jo = function(w) {
    if (!T || typeof w != "object" || w === null) return null;
    try {
      const N = T(w);
      return typeof N == "number" ? N : null;
    } catch {
      return null;
    }
  }, Xr = function(w) {
    return Jo(w) === st.documentFragment;
  }, Ls = function(w) {
    return Jo(w) !== null;
  };
  function xn(be, w, N) {
    be.length !== 0 && Ht(be, (X) => {
      X.call(t, w, N, cr);
    });
  }
  const fp = function(w, N) {
    const X = !!uR[N], le = !!oR[N];
    return !X && !le && !cR[N] || q(w) !== Xt ? !1 : X ? w.hasChildNodes() : Ls(w.firstElementChild) ? !0 : le && typeof w.textContent == "string" && ht(Si, w.textContent);
  }, pp = function(w, N, X, le) {
    return !!(we && X === st.element && !(N === "body" && b(w) === le) && w.hasChildNodes() && !Ls(w.firstElementChild) && ht(Si, w.textContent) && ht(Si, w.innerHTML) || we && X === st.element && fp(w, N) || X === st.processingInstruction || we && X === st.comment && ht(sR, w.data));
  }, Nl = function(w, N) {
    if (w instanceof RegExp) return ht(w, N);
    if (w instanceof Function) {
      for (var X = arguments.length, le = new Array(X > 2 ? X - 2 : 0), Re = 2; Re < X; Re++) le[Re - 2] = arguments[Re];
      return !!w(N, ...le);
    }
    return !1;
  }, hp = function(w, N, X) {
    if (!Ee[N] && tc(N) && Nl(ve.tagNameCheck, N)) return !1;
    if (fn && !gt[N] && !gt[qn(N)]) {
      const le = b(w), Re = m(w);
      if (Re && le && w !== X) {
        const Me = Re.length;
        for (let Oe = Me - 1; Oe >= 0; --Oe) le.insertBefore(Re[Oe], L(w));
      }
    }
    return Ue(w), !0;
  }, Zo = function(w, N, X, le) {
    return w.length === 0 ? N : N === X || N === le ? Xs(N) : N;
  }, $s = function(w, N) {
    return w === N || b(w) !== null ? !1 : (pn && Jt(w), on(w), !0);
  }, mp = function(w, N) {
    if (Qr(w), xn(Ce.beforeSanitizeElements, w, null), $s(w, N)) return !0;
    if (Dl(w))
      return Ue(w), !0;
    const X = it(I(w)), le = R(w);
    if (D = Zo(Ce.uponSanitizeElement, D, z, Be), xn(Ce.uponSanitizeElement, w, {
      tagName: X,
      allowedTags: D
    }), $s(w, N)) return !0;
    if (pp(w, X, le, N))
      return Ue(w), !0;
    if ((Ee[X] || !(Ne.tagCheck instanceof Function && Ne.tagCheck(X)) && !D[X]) && hp(w, X, N)) return !0;
    if (le === st.element && !De(w) || (X === "noscript" || X === "noembed" || X === "noframes") && ht(lR, w.innerHTML))
      return Ue(w), !0;
    if (me && le === st.text) {
      const Re = w.textContent, Me = Ol(Re);
      Re !== Me && (Us(t.removed, { element: w.cloneNode() }), w.textContent = Me);
    }
    return xn(Ce.afterSanitizeElements, w, null), $s(w, N);
  }, ec = function(w, N, X) {
    if (Pe[N] || As(N, w) || _r && (N === "id" || N === "name") && (X in n || X in Va)) return !1;
    const le = Q[N] || Ne.attributeCheck instanceof Function && Ne.attributeCheck(N, w);
    if (Ge && ht(Y, N) || qe && ht(ee, N)) return !0;
    if (!le) return tc(w) && Nl(ve.tagNameCheck, w) && Nl(ve.attributeNameCheck, N, w) || N === "is" && ve.allowCustomizedBuiltInElements && Nl(ve.tagNameCheck, X);
    if (Il[N]) return !0;
    const Re = Hs(X, V, "");
    return ht(ue, Re) || (N === "src" || N === "xlink:href" || N === "href") && w !== "script" && yi(X, "data:") === 0 && El[w] || Ve && !ht(H, Re) ? !0 : !X;
  }, gp = Ye({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), tc = function(w) {
    return !gp[qn(w)] && ht(J, w);
  }, vp = function(w, N, X, le) {
    if ($ && typeof v == "object" && typeof v.getAttributeType == "function" && !X) switch (v.getAttributeType(w, N)) {
      case "TrustedHTML":
        return ce(le);
      case "TrustedScriptURL":
        return B(le);
    }
    return le;
  }, bp = function(w, N, X, le) {
    try {
      return X ? w.setAttributeNS(X, N, le) : w.setAttribute(N, le), Dl(w) ? (Ue(w), !1) : !0;
    } catch {
      return tt(N, w), !1;
    }
  }, nc = function(w, N) {
    return we && ht(aR, N) ? !0 : qn(w) === "attributename" && yi(N, "href") !== -1;
  }, yp = function(w, N) {
    if (xn(Ce.beforeSanitizeAttributes, w, null), $s(w, N)) return;
    const X = G(w);
    if (!X || Dl(w)) return;
    Q = Zo(Ce.uponSanitizeAttribute, Q, pe, pt);
    const le = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Q,
      forceKeepAttr: void 0
    };
    let Re = X.length;
    const Me = it(I(w));
    for (; Re--; ) {
      const Oe = X[Re];
      if (!Oe) continue;
      const rt = Oe.name, Hn = Oe.namespaceURI, kn = Oe.value, _n = it(rt), Cr = kn;
      let _t = rt === "value" ? Cr : NE(Cr), At = !1;
      if (le.attrName = _n, le.attrValue = _t, le.keepAttr = !0, le.forceKeepAttr = void 0, xn(Ce.uponSanitizeAttribute, w, le), _t = le.attrValue, Ft && (_n === "id" || _n === "name") && yi(_t, Ut) !== 0 && (tt(rt, w, Oe), _t = Ut + _t, At = !0), nc(rt, _t)) {
        tt(rt, w, Oe);
        continue;
      }
      if (!le.forceKeepAttr) {
        if (!le.keepAttr) {
          tt(rt, w, Oe);
          continue;
        }
        if (!se && ht(mu, _t)) {
          tt(rt, w, Oe);
          continue;
        }
        if (me && (_t = Ol(_t)), !ec(Me, _n, _t)) {
          tt(rt, w, Oe);
          continue;
        }
        _t = vp(Me, _n, Hn, _t), _t !== Cr && bp(w, rt, Hn, _t) && At && nu(t.removed);
      }
    }
    xn(Ce.afterSanitizeAttributes, w, null), $s(w, N);
  }, Qa = function(w, N) {
    mp(w, N), yp(w, N), Xr(w.content) && Xa(w.content);
  }, Xa = function(w) {
    let N = null;
    const X = Pl(w);
    for (xn(Ce.beforeSanitizeShadowDOM, w, null); N = X.nextNode(); )
      if (xn(Ce.uponSanitizeShadowNode, N, null), Qa(N, w), R(N) === st.element) {
        const le = p(N);
        Xr(le) && (Ja(le), Xa(le));
      }
    me && Ya(w), xn(Ce.afterSanitizeShadowDOM, w, null);
  }, Ja = function(w) {
    const N = [{
      node: w,
      shadow: null
    }];
    for (; N.length > 0; ) {
      const X = N.pop();
      if (X.shadow) {
        Xa(X.shadow);
        continue;
      }
      const le = X.node, Re = R(le) === st.element, Me = m(le);
      if (Me) for (let Oe = Me.length - 1; Oe >= 0; --Oe) N.push({
        node: Me[Oe],
        shadow: null
      });
      if (Re) {
        const Oe = k ? k(le) : null;
        if (typeof Oe == "string" && it(Oe) === "template") {
          const rt = le.content;
          Xr(rt) && N.push({
            node: rt,
            shadow: null
          });
        }
      }
      if (Re) {
        const Oe = p(le);
        Xr(Oe) && N.push({
          node: null,
          shadow: Oe
        }, {
          node: Oe,
          shadow: null
        });
      }
    }
  }, wp = function(w) {
    let N = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, X = null, le = null, Re = null, Me = null;
    if (ir = !w, ir && (w = "<!-->"), typeof w != "string" && !Ls(w) && (w = zE(w), typeof w != "string"))
      throw Sn("dirty is not a string, aborting");
    if (!t.isSupported) return w;
    Fe ? (D = Be, Q = pt) : j(N), Yr = cr, t.removed = [];
    const Oe = pn && typeof w != "string" && Ls(w);
    let rt = [];
    const Hn = Bt, kn = Qt;
    if (Oe) {
      op(w), rt = ur(w);
      const At = I(w);
      if (typeof At == "string") {
        const Ps = it(At);
        if (!D[Ps] || Ee[Ps])
          throw Bn(w, rt), Sn("root node is forbidden and cannot be sanitized in-place");
      }
      if (Dl(w))
        throw Bn(w, rt), Sn("root node is clobbered and cannot be sanitized in-place");
      Bt = gi(), Qt = OE();
    } else if (Ls(w)) {
      X = Xo("<!---->");
      const At = X.ownerDocument;
      le = At.importNode(w, !0);
      const Ps = le.nodeType === st.element && q(le) === Xt;
      Ps && At.body && le.nodeName === "BODY" ? (At.documentElement.replaceChild(le, At.body), X = le) : Ps && le.nodeName === "HTML" ? (At.replaceChild(le, At.documentElement), X = le) : X.appendChild(le), Ja(X);
    } else {
      if (!Dt && !me && !Ae && w.indexOf("<") === -1) return he(w);
      if (X = Xo(w), !X) return Dt ? null : Nt ? U : "";
    }
    X && kt && Ue(X.firstChild);
    const _n = Oe ? w : X;
    let Cr = null;
    try {
      Oe && (Cr = $l(rt), Ja(w));
      const At = Pl(_n);
      for (; Re = At.nextNode(); ) Qa(Re, _n);
      Oe && Ms(w, rt);
    } catch (At) {
      throw Oe && Bn(w, rt), At;
    } finally {
      Cr && ja(Cr), Bt = Hn, Qt = kn;
    }
    if (Oe) {
      if (Un(w, rt)) throw Sn("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return me && Ga(w), w;
    }
    if (Dt) {
      if (me && Ga(X), It)
        for (Me = Ie.call(X.ownerDocument); X.firstChild; ) Me.appendChild(X.firstChild);
      else Me = X;
      return (Q.shadowroot || Q.shadowrootmode) && (Me = Ke.call(r, Me, !0)), Me;
    }
    me && Ya(X);
    let _t = Ae ? X.outerHTML : X.innerHTML;
    return Ae && D["!doctype"] && X.ownerDocument && X.ownerDocument.doctype && X.ownerDocument.doctype.name && ht(tR, X.ownerDocument.doctype.name) && (_t = "<!DOCTYPE " + X.ownerDocument.doctype.name + `>
` + _t), he(_t);
  };
  return t.sanitize = function(be) {
    let w = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const N = Yr, X = D, le = Q, Re = t.removed;
    Yr = null;
    try {
      return wp(be, w);
    } finally {
      Yr = N, N && (Fe || j(N), D = X, Q = le, t.removed = Re);
    }
  }, t.setConfig = function() {
    let be = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    j(be), Fe = !0, Be = D, pt = Q;
  }, t.clearConfig = function() {
    cr = null, Fe = !1, Be = null, pt = null, $ = Z, U = "";
  }, t.isValidAttribute = function(be, w, N) {
    cr || j({});
    const X = it(be), le = it(w);
    return typeof N == "string" && (nc(w, N) || !se && ht(mu, N)) ? !1 : ec(X, le, N);
  }, t.addHook = function(be, w) {
    typeof w == "function" && $t(Ce, be) && Us(Ce[be], w);
  }, t.removeHook = function(be, w) {
    if ($t(Ce, be)) {
      if (w !== void 0) {
        const N = LE(Ce[be], w);
        return N === -1 ? void 0 : $E(Ce[be], N, 1)[0];
      }
      return nu(Ce[be]);
    }
  }, t.removeHooks = function(be) {
    $t(Ce, be) && (Ce[be] = []);
  }, t.removeAllHooks = function() {
    Ce = gu();
  }, t;
}
var vu = zf();
const pR = 24e3;
async function hR() {
  const e = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
  e && await e;
}
function mR() {
  return window.__TAURITAVERN__?.api ?? null;
}
function Ci() {
  try {
    return window.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}
function gR(e) {
  const t = String(e ?? "");
  return e?.status === 404 || /\b404\b|Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(t);
}
function bu(e) {
  const t = String(e ?? "");
  return /is a directory|EISDIR/i.test(t);
}
const yu = {
  USE_PROFILES: { html: !0 },
  FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form", "input", "textarea", "button", "meta", "link", "base"],
  FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus", "onblur", "srcdoc"],
  ADD_ATTR: ["data-ttpr-href", "data-ttpr-heading-id", "data-ttpr-fragment", "target", "rel"]
};
function Ei(e) {
  return e ? typeof window < "u" && window.DOMPurify?.sanitize ? window.DOMPurify.sanitize(e, yu) : typeof vu?.sanitize == "function" ? vu.sanitize(e, yu) : Kf(e) : "";
}
function Kf(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function vR(e) {
  const t = () => mR();
  function n() {
    const p = t();
    return !!(p?.agent?.readWorkspaceFile && p?.chat?.current?.handle);
  }
  async function r() {
    const p = t();
    if (!p?.chat?.current)
      return { chatRef: null, stableChatId: null, handle: null };
    let _ = null, T = null;
    try {
      _ = p.chat.current.ref?.() ?? null;
    } catch {
      _ = null;
    }
    try {
      T = p.chat.current.handle?.() ?? (_ && p.chat.open ? p.chat.open(_) : null);
    } catch {
      T = null;
    }
    if (!T)
      return { chatRef: _, stableChatId: null, handle: null };
    let k = null;
    try {
      k = await T.stableId();
    } catch {
      k = null;
    }
    return { chatRef: _, stableChatId: k, handle: T };
  }
  async function s(p, _) {
    return await p.history.tail({ limit: _ });
  }
  async function l(p, _, T) {
    return await p.history.before(_, { limit: T });
  }
  async function a(p, _) {
    const T = t();
    if (!T?.agent?.readWorkspaceFile)
      throw new Error("api.agent.readWorkspaceFile is unavailable");
    try {
      return await T.agent.readWorkspaceFile({ runId: p, path: _ });
    } catch (k) {
      if (gR(k))
        return null;
      throw k;
    }
  }
  async function i(p) {
    const T = ((await t()?.agent?.readEvents?.(p))?.events ?? []).filter((R) => Number.isSafeInteger(R.seq) && R.seq >= 0);
    let k = null, A = null;
    for (const { seq: R } of T)
      (k === null || R < k) && (k = R), (A === null || R > A) && (A = R);
    return { events: T, minSeq: k, maxSeq: A };
  }
  async function o(p, _ = 16) {
    const T = [];
    let k = 0;
    const A = Number.isSafeInteger(_) ? _ : 16;
    for (let R = 0; R < A; R++) {
      const { events: I, maxSeq: K } = await i({ runId: p, afterSeq: k, limit: 500 });
      if (K === null || K <= k || (T.push(...I.filter((q) => q.seq > k)), I.length < 500)) break;
      k = K;
    }
    return T;
  }
  async function u(p) {
    const _ = t();
    return _?.agent?.listRuns ? (await _.agent.listRuns({
      chatRef: p.chatRef,
      stableChatId: p.stableChatId,
      statuses: p.statuses,
      limit: p.limit ?? 50
    }))?.runs ?? [] : [];
  }
  function d(p, _, T) {
    const k = t();
    if (!k?.agent?.subscribe)
      return null;
    try {
      return k.agent.subscribe(p, _, {
        ...T,
        onError: () => {
        }
      });
    } catch {
      return null;
    }
  }
  function v(p) {
    const _ = Ci();
    if (typeof _?.messageFormatting == "function") {
      const T = _.messageFormatting(p, _.name2 || "Character", !1, !1, !1);
      if (T)
        return Ei(T);
    }
    return Ei(`<pre>${Kf(p)}</pre>`);
  }
  function h(p, _) {
    if (!_ || p.length > pR)
      return null;
    const T = typeof window < "u" ? window.hljs : void 0;
    if (!T?.highlight || !T?.getLanguage)
      return null;
    const k = _.trim().toLowerCase();
    if (!k || !T.getLanguage(k))
      return null;
    try {
      return T.highlight(p, { language: k, ignoreIllegals: !0 }).value;
    } catch {
      return null;
    }
  }
  function x(p) {
    const _ = Ci(), T = _?.eventSource, k = _?.eventTypes ?? {};
    if (!T?.on)
      return () => {
      };
    const A = [], R = (I, K) => {
      if (!I || !K) return;
      const q = () => K();
      T.on?.(I, q), A.push([I, q]);
    };
    return R(k.CHAT_CHANGED ?? "chat_id_changed", p.onChatChanged), R(k.GENERATION_STARTED ?? "generation_started", p.onGenerationStarted), R(k.GENERATION_ENDED ?? "generation_ended", p.onGenerationEnded), R(k.GENERATION_STOPPED ?? "generation_stopped", p.onGenerationEnded), R(k.MESSAGE_RECEIVED ?? "message_received", p.onMessageUpdated), R(k.MESSAGE_SWIPED ?? "message_swiped", p.onMessageUpdated), R(k.MESSAGE_DELETED ?? "message_deleted", p.onMessageUpdated), R(k.MESSAGE_UPDATED ?? "message_updated", p.onMessageUpdated), () => {
      for (const [I, K] of A)
        T.off?.(I, K), T.removeListener?.(I, K);
    };
  }
  function y(p) {
    const _ = Ci(), T = _?.eventSource, k = _?.eventTypes ?? {};
    if (!T?.on)
      return () => {
      };
    const A = [], R = (I, K) => {
      if (!I || !K) return;
      const q = async (...G) => {
        try {
          await K(...G);
        } catch ($) {
          console.warn(`[Persist Reader] Recall event handler failed (${I}):`, $);
        }
      };
      T.on?.(I, q), A.push([I, q]);
    };
    return R(k.GENERATION_STARTED ?? "generation_started", p.onGenerationStarted), R(k.GENERATION_AFTER_COMMANDS ?? "generation_after_commands", p.onGenerationAfterCommands), R(k.GENERATE_AFTER_DATA ?? "generate_after_data", p.onGenerateAfterData), R(k.GENERATION_ENDED ?? "generation_ended", p.onGenerationEnded), R(k.GENERATION_STOPPED ?? "generation_stopped", p.onGenerationStopped), R(k.CHAT_CHANGED ?? "chat_id_changed", p.onChatChanged), R(k.MESSAGE_RECEIVED ?? "message_received", p.onMessageReceived), R(k.MESSAGE_SWIPED ?? "message_swiped", p.onMessageSwiped), R(k.MESSAGE_DELETED ?? "message_deleted", p.onMessageDeleted), R(k.MESSAGE_UPDATED ?? "message_updated", p.onMessageUpdated), () => {
      for (const [I, K] of A)
        T.off?.(I, K), T.removeListener?.(I, K);
    };
  }
  function E() {
    const p = t();
    try {
      const _ = p?.layout?.snapshot?.();
      if (_?.viewport?.width && _?.viewport?.height)
        return { width: _.viewport.width, height: _.viewport.height };
    } catch {
    }
    return typeof window < "u" ? { width: window.innerWidth, height: window.innerHeight } : { width: 1280, height: 800 };
  }
  async function L(p) {
    const _ = t();
    if (_?.layout?.subscribe)
      try {
        const k = await _.layout.subscribe((A) => {
          A?.viewport?.width && A?.viewport?.height && p({ width: A.viewport.width, height: A.viewport.height });
        });
        return () => {
          k();
        };
      } catch {
      }
    const T = () => p(E());
    return window.addEventListener("resize", T), p(E()), () => {
      window.removeEventListener("resize", T);
    };
  }
  function m() {
    return t()?.extension?.store ?? null;
  }
  function b() {
    return t()?.agent?.tools ?? null;
  }
  return {
    isAvailable: n,
    getCurrentChatKey: r,
    readHistoryTail: s,
    readHistoryBefore: l,
    readWorkspaceFile: a,
    readRunEvents: i,
    readAllRunEvents: o,
    listRuns: u,
    subscribeRun: d,
    formatLegacyMarkdown: v,
    sanitizeHtml: Ei,
    highlightCode: h,
    subscribeHostEvents: x,
    subscribeRecallEvents: y,
    getViewport: E,
    subscribeViewport: L,
    getExtensionStore: m,
    getAgentTools: b
  };
}
const Vo = {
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
function Qn(e) {
  return e && typeof e == "object" ? e : {};
}
function vt(e, { min: t, max: n }, r = t) {
  return Number.isFinite(e) ? Math.max(t, Math.min(n, Math.trunc(e))) : r;
}
function bR(e) {
  const t = e.trim().toLowerCase();
  return ff.find((n) => t.includes(n.match));
}
function qf(e) {
  const t = vt(e.batchSize, F.embeddingBatchSize, Vo.embedding.batchSize);
  return Math.min(t, bR(e.model)?.maxBatchSize ?? t);
}
function Wf(e) {
  return typeof e == "string" ? Array.from(e.trim()).slice(0, F.queryInstructionMaxCodePoints).join("").trimEnd() : "";
}
function Vf(e) {
  const { min: t, max: n } = F.rerankThreshold;
  return typeof e == "number" && Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : null;
}
function Ks(e, t) {
  const n = Qn(t), r = { ...e };
  for (const s of Object.keys(e)) {
    const l = n[s];
    typeof l == "boolean" && typeof e[s] == "boolean" && (r[s] = l), typeof l == "number" && Number.isFinite(l) && typeof e[s] == "number" && (r[s] = l);
  }
  return r;
}
function wu(e, t) {
  return typeof e == "string" && e.trim() ? e.trim() : t;
}
function Fr(e) {
  const t = Qn(e), n = Vo, r = Ks(n.window, t.window);
  r.from = vt(r.from, F.windowFrom), r.to = Math.max(r.from, vt(r.to, F.windowTo));
  const s = Ks(n.push, t.push), l = Qn(t.push).queryMode;
  (l === "tail" || l === "user") && (s.queryMode = l), s.userMaxChars = vt(s.userMaxChars, F.pushUserMaxChars), s.tailLines = vt(s.tailLines, F.pushTailLines), s.timeoutMs = vt(s.timeoutMs, F.pushTimeoutMs), s.maxChars = vt(s.maxChars, F.pushMaxChars);
  const a = Ks(n.pull, t.pull);
  a.maxTotalHits = vt(a.maxTotalHits, F.maxTotalHits), a.maxTotalChars = vt(a.maxTotalChars, F.pullMaxTotalChars), s.topK = vt(s.topK, F.pushTopK), a.topK = vt(a.topK, F.pullTopK);
  for (const d of [s, a])
    d.excludeRecentLines = vt(d.excludeRecentLines, F.excludeRecentLines), d.contextLines = vt(d.contextLines, F.contextLines);
  const i = Ks(n.embedding, t.embedding), o = Ks(n.rerank, t.rerank);
  for (const [d, v] of [[i, Qn(t.embedding)], [o, Qn(t.rerank)]])
    d.endpoint = wu(v.endpoint, d.endpoint), d.model = wu(v.model, d.model);
  const u = Qn(t.embedding);
  return i.dimensions = u.dimensions === null ? null : vt(i.dimensions ?? 1024, F.embeddingDimensions), i.batchSize = vt(i.batchSize, F.embeddingBatchSize), i.queryInstruction = Wf(u.queryInstruction), o.threshold = Vf(Qn(t.rerank).threshold), o.concurrency = o.concurrency === 3 ? 3 : 2, {
    schemaVersion: 1,
    enabled: t.enabled === !0,
    pathMode: t.pathMode === "manual" ? "manual" : "auto",
    manualPath: typeof t.manualPath == "string" ? t.manualPath : n.manualPath,
    credentialStorage: t.credentialStorage === "session" ? "session" : "extension-store",
    window: r,
    push: s,
    pull: a,
    embedding: i,
    rerank: o
  };
}
function to(e, t) {
  const n = Qn(t), r = { ...e, ...n };
  for (const s of ["window", "push", "pull", "embedding", "rerank"])
    r[s] = { ...e[s], ...Qn(n[s]) };
  return Fr(r);
}
class Qe extends Error {
  constructor(t) {
    super(t), this.code = t;
  }
}
function vr(e, t = "model-request-failed") {
  if (e instanceof Qe) return e.code;
  const n = e?.code;
  return typeof n == "string" && /^(?:http-\d{3}|network-error|timeout|aborted|proxy-blocked|invalid-endpoint|missing-credential|invalid-response)$/.test(n) ? n : t;
}
function qt({ signal: e, deadline: t }) {
  if (performance.now() >= t || Number.isNaN(t)) throw new Qe("timeout");
  if (e.aborted) throw new Qe("cancelled");
}
async function lr(e, t) {
  qt(e);
  const n = new AbortController();
  let r, s;
  const l = new Promise((a, i) => {
    const o = (u) => {
      i(new Qe(u)), n.abort();
    };
    s = () => o("cancelled"), e.signal.addEventListener("abort", s, { once: !0 }), Number.isFinite(e.deadline) && (r = setTimeout(() => o("timeout"), Math.ceil(e.deadline - performance.now())));
  });
  try {
    const a = await Promise.race([l, t(n.signal)]);
    return qt(e), a;
  } finally {
    clearTimeout(r), e.signal.removeEventListener("abort", s), n.abort();
  }
}
async function jf(e, t, n) {
  let r = 0;
  async function s() {
    for (; r < e; ) await n(r++);
  }
  await Promise.all(Array.from({ length: Math.min(e, t) }, s));
}
function jo(e, t = "") {
  const n = F.queryTotalMaxCodePoints - Array.from(t).length;
  return Array.from(e).slice(0, Math.max(0, n)).join("");
}
function yR(e, t, n) {
  const r = [];
  return n.queryMode !== "tail" && r.push(Array.from(e.trim()).slice(0, n.userMaxChars).join("")), n.queryMode !== "user" && n.tailLines > 0 && r.push(...t.slice(-n.tailLines)), jo(r.map((s) => s.trim()).filter(Boolean).join(`
`)).trimEnd() || null;
}
const Gf = new TextEncoder(), wR = new Uint32Array([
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
function Tn(e, t) {
  return e >>> t | e << 32 - t;
}
function Yf(e) {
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
  const r = new DataView(n.buffer);
  r.setBigUint64(n.length - 8, BigInt(e.length) * 8n);
  const s = new Uint32Array(64);
  for (let l = 0; l < n.length; l += 64) {
    for (let E = 0; E < 16; E++) s[E] = r.getUint32(l + E * 4);
    for (let E = 16; E < 64; E++) {
      const L = s[E - 15], m = s[E - 2], b = Tn(L, 7) ^ Tn(L, 18) ^ L >>> 3, p = Tn(m, 17) ^ Tn(m, 19) ^ m >>> 10;
      s[E] = s[E - 16] + b + s[E - 7] + p;
    }
    let [a, i, o, u, d, v, h, x] = t;
    for (let E = 0; E < 64; E++) {
      const L = Tn(d, 6) ^ Tn(d, 11) ^ Tn(d, 25), m = Tn(a, 2) ^ Tn(a, 13) ^ Tn(a, 22), b = x + L + (d & v ^ ~d & h) + wR[E] + s[E], p = m + (a & i ^ a & o ^ i & o);
      x = h, h = v, v = d, d = u + b >>> 0, u = o, o = i, i = a, a = b + p >>> 0;
    }
    const y = [a, i, o, u, d, v, h, x];
    for (let E = 0; E < 8; E++) t[E] += y[E];
  }
  return Array.from(t, (l) => l.toString(16).padStart(8, "0")).join("");
}
function _s(e) {
  return Yf(Gf.encode(e));
}
function* xR(e) {
  const t = Array.from(e);
  let n = 0, r = 0;
  for (; n < t.length; ) {
    let s = Math.min(n + 200, t.length);
    if (s < t.length) {
      for (; s > n && !/[\p{P}\s]/u.test(t[s - 1]); ) s--;
      s === n && (s = n + 200);
    }
    const l = t.slice(n, s).join(""), a = l.trim();
    if (a) {
      const i = r + l.indexOf(a);
      yield { text: a, charStart: i, charEnd: i + a.length };
    }
    r += l.length, n = s;
  }
}
function xu(e, t) {
  const n = [], r = [];
  return e.replace(/^\uFEFF/, "").replace(/\r\n?/g, `
`).split(`
`).forEach((l, a) => {
    const i = l.trim();
    if (!i) return;
    const o = r.length + 1, u = a + 1;
    r.push({ lineNo: u, ordinal: o, text: i });
    let d = 0;
    for (const v of xR(i)) {
      const h = Gf.encode(v.text);
      n.push({
        lineNo: u,
        ordinal: o,
        chunkIndex: d++,
        ...v,
        lineText: i,
        hash: Yf(h),
        byteLength: h.length
      });
    }
  }), {
    source: t.source,
    path: t.path,
    pathSource: t.pathSource,
    sha256: t.sha256 || _s(e),
    entries: n,
    logicalLines: r
  };
}
function Cl(e, t) {
  return e.trim().replace(/\/+$/, "").replace(/(?:\/(?:embeddings|rerank))+$/i, "").replace(/(?:\/v1)+$/i, "") + (t === "embedding" ? "/v1/embeddings" : "/v1/rerank");
}
function kR(e, t) {
  const n = Wf(t), r = n ? "Instruct: " + n + `
Query: ` : "";
  return r + jo(e, r);
}
function wl(e) {
  return _s(JSON.stringify([
    Cl(e.endpoint, "embedding"),
    e.model.trim(),
    e.dimensions ?? "auto"
  ])).slice(0, 16);
}
function _R(e, t, n) {
  const r = e?.data;
  if (!Array.isArray(r) || r.length !== t) throw new Qe("invalid-embedding-count");
  const s = [];
  for (const l of r) {
    const a = l?.index;
    if (!Number.isInteger(a) || a < 0 || a >= t || s[a])
      throw new Qe("invalid-embedding-index");
    const i = l.embedding;
    if (!Array.isArray(i) || !i.length) throw new Qe("invalid-embedding");
    if (n ??= i.length, i.length !== n) throw new Qe("dimension-mismatch-rebuild");
    let o = 0;
    for (const d of i) {
      if (!Number.isFinite(d)) throw new Qe("invalid-embedding");
      o = Math.max(o, Math.abs(d));
    }
    if (!o) throw new Qe("zero-embedding");
    const u = Math.sqrt(i.reduce((d, v) => d + (v / o) ** 2, 0));
    s[a] = Float32Array.from(i, (d) => d / o / u);
  }
  return s;
}
function ku(e) {
  const t = e;
  return t?.status === 429 || t?.statusCode === 429 || t?.code === "429" || t?.code === "http-429" || e instanceof Error && /\b429\b|rate.limit/i.test(e.message);
}
async function SR(e, t, n) {
  const r = {
    endpoint: Cl(t.endpoint, "embedding"),
    useProxy: t.useProxy,
    body: { model: t.model.trim(), input: e, ...t.dimensions === null ? {} : { dimensions: t.dimensions } },
    ...n.ephemeralApiKey ? { ephemeralApiKey: n.ephemeralApiKey } : {}
  };
  for (let s = 0; ; s++)
    try {
      const l = await lr(n, (a) => n.requestModel("embedding", r, a));
      if (ku(l)) throw l;
      return _R(l, e.length, t.dimensions);
    } catch (l) {
      if (!ku(l)) throw l;
      const a = 100 * 2 ** s;
      if (s >= 2 || performance.now() + a >= n.deadline)
        throw new Qe(vr(l, "embedding-rate-limit"));
      await lr(n, (i) => new Promise((o) => {
        const u = setTimeout(o, a);
        i.addEventListener("abort", () => clearTimeout(u), { once: !0 });
      }));
    }
}
async function _a(e, t, n, r = "document") {
  const s = r === "query" ? e.map((o) => kR(o, t.queryInstruction)) : e, l = qf(t), a = [];
  let i = t.dimensions;
  return await lr(n, (o) => jf(Math.ceil(s.length / l), 2, async (u) => {
    qt({ ...n, signal: o });
    const d = u * l, v = await SR(s.slice(d, d + l), t, { ...n, signal: o });
    if (i ??= v[0].length, v[0].length !== i) throw new Qe("dimension-mismatch-rebuild");
    v.forEach((h, x) => {
      a[d + x] = h;
    });
  })), a;
}
function Nn(e) {
  return typeof e != "string" || !/^persist[\\/]/.test(e.trim()) || e.includes(":") || e.split(/[\\/]/).some((t) => /^\.{1,2}$/.test(t.trim())) ? null : an(e);
}
function TR(e, t) {
  if (!e || e.stateMismatch) return null;
  const n = /* @__PURE__ */ new Set();
  for (const o of e.files) {
    if (o.deletedInTarget || o.source === "manual") continue;
    const u = Nn(o.path);
    u && n.add(u);
  }
  if (t.explicitFilePath != null) {
    const o = Nn(t.explicitFilePath);
    return t.allowCustomFilePath && o && n.has(o) ? { path: o, pathSource: "tool-arg" } : null;
  }
  if (t.mode === "manual") {
    const o = Nn(t.manualPath ?? "");
    return o && n.has(o) ? { path: o, pathSource: "manual" } : null;
  }
  const r = "persist/memory/summaries.md", s = "persist/summaries.md";
  if (n.has(r)) return { path: r, pathSource: "auto-memory" };
  if (n.has(s)) return { path: s, pathSource: "auto-root" };
  const l = Nn(t.preferredPath ?? ""), a = [...n].filter((o) => o.endsWith("/summaries.md")), i = l && a.includes(l) ? l : a.sort((o, u) => o.split("/").length - u.split("/").length || (o < u ? -1 : 1))[0];
  return i ? { path: i, pathSource: "auto-manifest" } : null;
}
function za(e) {
  return e.replace(/\{{2,}/g, (t) => "｛".repeat(t.length)).replace(/\}{2,}/g, (t) => "｝".repeat(t.length));
}
function CR(e, t = []) {
  const [n, r] = t.length ? t : [e.defaultFrom, e.defaultTo];
  function s(h) {
    return typeof h == "number" ? h : typeof h == "string" && /^\d+$/.test(h.trim()) ? Number(h) : 0;
  }
  const l = s(n), a = s(r), i = (h) => ({ text: "", range: void 0, reason: h });
  if (!e.windowEnabled) return i("window-disabled");
  if (t.length && t.length !== 2 || !Number.isInteger(l) || !Number.isInteger(a) || l < 1 || a < l || a > 500) return i("invalid-range");
  const o = e.tailLines, u = Math.max(0, o.length - a), d = Math.max(0, o.length - l + 1), v = o.slice(u, d);
  return {
    text: za(v.join(`
`)),
    range: { from: l, to: a, returnedLines: v.length },
    reason: void 0
  };
}
const ER = /* @__PURE__ */ new Set(["的", "了", "着", "啊", "吗", "呢"]);
let _u;
function Su(e) {
  const t = e.normalize("NFKC").toLowerCase(), n = [], r = (s) => {
    !ER.has(s) && /[\p{L}\p{N}]/u.test(s) && n.push("w:" + s);
  };
  if (typeof Intl.Segmenter == "function") {
    _u ??= new Intl.Segmenter("zh-CN", { granularity: "word" });
    for (const s of _u.segment(t))
      s.isWordLike && r(s.segment);
  } else
    for (const [s] of t.matchAll(/\p{Script=Han}|[\p{L}\p{N}]+?(?=\p{Script=Han}|[^\p{L}\p{N}]|$)/gu)) r(s);
  for (const [s] of t.matchAll(/\p{Script=Han}{2,}/gu)) {
    const l = Array.from(s);
    for (let a = 1; a < l.length; a++) n.push("g:" + l[a - 1] + l[a]);
  }
  return n;
}
function RR(e) {
  const t = /* @__PURE__ */ new Map();
  let n = 0;
  const r = e.map((l) => {
    const a = Su(l.text), i = /* @__PURE__ */ new Map();
    for (const o of a) i.set(o, (i.get(o) ?? 0) + 1);
    for (const o of i.keys()) t.set(o, (t.get(o) ?? 0) + 1);
    return n += a.length, { entry: l, counts: i, length: a.length };
  }), s = n / r.length || 1;
  return (l, { k1: a = 1.2, b: i = 0.75 } = {}) => {
    const o = /* @__PURE__ */ new Map();
    for (const d of new Set(Su(l))) {
      const v = t.get(d);
      if (!v) continue;
      const h = Math.log1p((r.length - v + 0.5) / (v + 0.5));
      o.set(d, h * (d.startsWith("g:") ? 0.5 : 1));
    }
    const u = [];
    for (const d of r) {
      let v = 0;
      const h = a * (1 - i + i * d.length / s);
      for (const [x, y] of o) {
        const E = d.counts.get(x);
        E && (v += y * E * (a + 1) / (E + h));
      }
      v > 0 && u.push({ entry: d.entry, score: v });
    }
    return u.sort((d, v) => v.score - d.score);
  };
}
function Tu(e, t, n = 0, r = 5) {
  const s = Number.isFinite(r) ? Math.trunc(r) : 5, l = Math.min(60, Math.max(20, s * 3)), a = Math.max(40, l * 2), i = /* @__PURE__ */ new Map();
  function o(d, v) {
    const h = /* @__PURE__ */ new Set();
    for (const [x, { entry: y, score: E }] of d.entries()) {
      if (h.add(y.ordinal), h.size > a) break;
      const L = y.ordinal + ":" + y.chunkIndex, m = i.get(L) ?? { entry: y, score: { queryIndex: n, rrf: 0, finalRank: 0 } }, b = x + 1;
      v === "vector" ? (m.score.cosine = E, m.score.vectorRank = b) : (m.score.bm25 = E, m.score.bm25Rank = b), m.score.rrf += 1 / (60 + b), i.set(L, m);
    }
  }
  o(e, "vector"), o(t, "bm25");
  const u = /* @__PURE__ */ new Map();
  for (const d of i.values()) {
    const v = u.get(d.entry.ordinal);
    (!v || d.score.rrf > v.score.rrf) && u.set(d.entry.ordinal, d);
  }
  return [...u.values()].sort((d, v) => v.score.rrf - d.score.rrf).slice(0, l);
}
function IR({ lineText: e, charStart: t, charEnd: n }, r) {
  if (r <= 0) return "";
  if (r <= 2) return "…";
  const s = t !== void 0 && n !== void 0 ? (t + n) / 2 : 0, l = r - 2;
  let a = Math.floor(s - l / 2), i = a + l;
  return a <= 0 ? (a = 0, i = r - 1) : i >= e.length && (i = e.length, a = i - r + 1), /[\uDC00-\uDFFF]/.test(e.charAt(a)) && a++, /[\uDC00-\uDFFF]/.test(e.charAt(i)) && i--, (a ? "…" : "") + e.slice(a, i) + (i < e.length ? "…" : "");
}
function MR(e, t, n, r = null, s) {
  const l = t.length - n.excludeRecentLines, a = /* @__PURE__ */ new Map(), i = e.map((E, L) => {
    const m = E.filter(({ entry: p, score: _ }) => p.ordinal <= l && (r === null || _.rerank === void 0 || _.rerank >= r));
    m.sort((p, _) => (_.score.rerank ?? -1 / 0) - (p.score.rerank ?? -1 / 0) || _.score.rrf - p.score.rrf);
    const b = /* @__PURE__ */ new Map();
    for (const { entry: p, score: _ } of m) {
      const { lineNo: T, ordinal: k, lineText: A } = p;
      if (b.has(k)) continue;
      b.set(k, p);
      const R = a.get(k) ?? {
        lineNo: T,
        ordinal: k,
        text: A,
        matchedQueries: [],
        scores: [],
        contextBefore: [],
        contextAfter: []
      };
      R.matchedQueries.push(L), R.scores.push({ ..._, queryIndex: L, finalRank: b.size }), a.set(k, R);
    }
    return [...b.values()];
  }), o = /* @__PURE__ */ new Set(), u = [];
  function d(E) {
    s && (E.scores = E.scores.flatMap((L) => s[L.queryIndex].map((m) => ({ ...L, queryIndex: m }))).sort((L, m) => L.queryIndex - m.queryIndex), E.matchedQueries = E.scores.map((L) => L.queryIndex));
  }
  const v = Math.trunc(n.maxTotalChars), h = () => no(u, t).length <= v;
  for (let E = 0; E < n.topK; E++) {
    let L = !1;
    for (const m of i) {
      if (u.length >= n.maxTotalHits) break;
      for (; m.length; ) {
        const b = m.shift(), { ordinal: p } = b;
        if (o.has(p)) continue;
        const _ = a.get(p);
        if (u.push(_), !h()) {
          if (u.length === 1) {
            const T = no([{ ..._, text: "" }], t).length;
            return _.text = IR(b, v - T), d(_), _.text && h() ? u : [];
          }
          u.pop();
          continue;
        }
        d(_), o.add(p), L = !0;
        break;
      }
    }
    if (!L) break;
  }
  const x = u.map(() => !0), y = u.map(() => !0);
  for (let E = 1; E <= n.contextLines; E++)
    for (let L = 0; L < u.length; L++) {
      const m = u[L], b = [];
      x[L] && b.push({ ordinal: m.ordinal - E, before: !0 }), y[L] && b.push({ ordinal: m.ordinal + E, before: !1 });
      for (const { ordinal: p, before: _ } of b) {
        const T = () => {
          _ ? x[L] = !1 : y[L] = !1;
        };
        if (p < 1 || p > l || o.has(p)) {
          T();
          continue;
        }
        const k = t[p - 1];
        if (!k) {
          T();
          continue;
        }
        if (_ ? m.contextBefore.unshift(k.text) : m.contextAfter.push(k.text), !h()) {
          _ ? m.contextBefore.shift() : m.contextAfter.pop(), T();
          continue;
        }
        o.add(p);
      }
    }
  return u;
}
function no(e, t) {
  if (!e.length) return "";
  const n = /* @__PURE__ */ new Map();
  for (const a of e) {
    n.set(a.ordinal, {
      ordinal: a.ordinal,
      lineNo: a.lineNo,
      text: a.text,
      isHit: !0
    });
    const i = a.contextBefore.length;
    for (let o = 0; o < i; o++) {
      const u = a.ordinal - (i - o);
      if (u < 1 || n.has(u)) continue;
      const d = t[u - 1];
      n.set(u, {
        ordinal: u,
        lineNo: d?.lineNo ?? u,
        text: a.contextBefore[o],
        isHit: !1
      });
    }
    for (let o = 0; o < a.contextAfter.length; o++) {
      const u = a.ordinal + 1 + o;
      if (n.has(u)) continue;
      const d = t[u - 1];
      n.set(u, {
        ordinal: u,
        lineNo: d?.lineNo ?? u,
        text: a.contextAfter[o],
        isHit: !1
      });
    }
  }
  const r = [...n.values()].sort((a, i) => a.ordinal - i.ordinal || a.lineNo - i.lineNo);
  if (!r.length) return "";
  const s = [];
  let l = [r[0]];
  for (let a = 1; a < r.length; a++) {
    const i = l[l.length - 1], o = r[a];
    o.ordinal === i.ordinal + 1 ? l.push(o) : (s.push(l), l = [o]);
  }
  return s.push(l), s.map((a) => {
    const i = a[0].lineNo, o = a[a.length - 1].lineNo;
    return [i === o ? `[L${i}]` : `[L${i}-L${o}]`, ...a.map((d) => d.text)].join(`
`);
  }).join(`

`);
}
function il(e, t, n, r) {
  return e.delete(t), e.set(t, n), e.size > r && e.delete(e.keys().next().value), n;
}
const es = "recall-index-v1", sa = /^recall-v1-([a-f0-9]{12})-([a-z0-9]{16})$/;
function Ri(e) {
  if (e?.aborted) throw new Qe("cancelled");
}
class zr extends Qe {
  constructor() {
    super("dimension-mismatch-rebuild");
  }
}
function ro(e) {
  return "recall-v1-" + _s(e).slice(0, 12) + "-";
}
function ts(e, t) {
  const n = ro(e) + t;
  if (!sa.test(n)) throw new Qe("invalid-vector-table");
  return n;
}
function Yl() {
  let e = Promise.resolve();
  return function(n) {
    const r = e.then(n);
    return e = r.then(() => {
    }, () => {
    }), r;
  };
}
function AR(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = Yl(), s = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), a = 8;
  async function i(T, k) {
    const A = await e.tryGetJson({ table: T, key: k });
    return A.found ? A.value : void 0;
  }
  async function o() {
    return await i(es, "epoch") ?? 0;
  }
  function u(T, k) {
    return n.get(ts(T, k)) ?? 0;
  }
  async function d() {
    return await i(es, "catalog") ?? {};
  }
  async function v(T, k) {
    if (T !== await o()) throw new Qe("cache-cleared");
    qt(k);
  }
  async function h(T, k, A) {
    if (!/^[a-z0-9-]+$/.test(k)) throw new Qe("invalid-shard");
    const R = "shard-" + k, [I, K] = await Promise.all([
      i(T, R + ".json"),
      e.getBlob({ table: T, key: R + ".bin" })
    ]);
    if (!I || !K) throw new Qe("invalid-shard");
    if (I.dimensions !== A) throw new zr();
    if (K.size !== I.hashes.length * A * 4) throw new Qe("invalid-shard");
    return { ...I, data: new Float32Array(await K.arrayBuffer()) };
  }
  async function x(T, k, A) {
    if (Ri(A), !k) return /* @__PURE__ */ new Map();
    const R = k.shards, I = n.get(T), K = s.get(T), q = K && K.dimensions === k.actualDimensions && K.shards.every((U, Z) => R[Z] === U);
    if (q && K.shards.length === R.length)
      return il(s, T, K, a).vectors;
    const G = new Map(q ? K.vectors : void 0), $ = 6;
    for (let U = q ? K.shards.length : 0; U < R.length; U += $) {
      const Z = await Promise.all(R.slice(U, U + $).map((ne) => h(T, ne, k.actualDimensions)));
      Ri(A);
      for (const { hashes: ne, data: ge, dimensions: re } of Z)
        ne.forEach((ce, he) => {
          G.set(ce, ge.subarray(he * re, (he + 1) * re));
        });
    }
    if (G.size !== k.count) throw new Qe("invalid-manifest");
    return I === n.get(T) && s.get(T) === K && il(s, T, { shards: R, dimensions: k.actualDimensions, vectors: G }, a), G;
  }
  async function y(T, k, A) {
    Ri(A);
    const R = ts(T, k), I = await i(R, "manifest"), K = await x(R, I, A);
    return { actualDimensions: I?.actualDimensions ?? null, vectors: new Map(K) };
  }
  function E(T, k, A, R, I, K = u(T, k)) {
    const q = ts(T, k), G = t.get(q) ?? Yl();
    return t.set(q, G), G(async () => {
      if (await v(A, I), K !== u(T, k)) throw new Qe("cache-cleared");
      const $ = await i(q, "manifest"), U = await x(q, $, I.signal), Z = [...R].filter(([W]) => !U.has(W));
      if (!Z.length) return 0;
      const ne = $?.actualDimensions ?? Z[0][1].length;
      if (!ne || Z.some(([, W]) => W.length !== ne))
        throw new zr();
      const ge = Z.map(([W]) => W), re = ($?.shards.length ?? 0) + "-" + _s(ge.join(":")).slice(0, 16), ce = "shard-" + re, he = new Float32Array(ne * Z.length);
      Z.forEach(([, W], Te) => he.set(W, Te * ne));
      const B = {
        count: U.size + Z.length,
        actualDimensions: ne,
        estimatedBytes: ($?.estimatedBytes ?? 0) + he.byteLength
      }, O = [...$?.shards ?? [], re];
      return await v(A, I), await e.setBlob({ table: q, key: ce + ".bin", data: new Uint8Array(he.buffer, he.byteOffset, he.byteLength) }), await e.setJson({ table: q, key: ce + ".json", value: { hashes: ge, dimensions: ne } }), await r(async () => {
        const W = await d();
        await v(A, I), await e.setJson({ table: q, key: "manifest", value: { ...B, shards: O } });
        for (const [Te, $e] of Z) U.set(Te, $e);
        il(s, q, { shards: O, dimensions: ne, vectors: U }, a), await e.setJson({ table: es, key: "catalog", value: { ...W, [q]: B } });
      }), Z.length;
    });
  }
  async function L(T, k) {
    const A = ts(T, k), R = ro(T), I = await r(async () => {
      const [$, U] = await Promise.all([d(), e.listTables()]), Z = { ...$ };
      let ne = !1;
      for (const ge of /* @__PURE__ */ new Set([A, ...U, ...Object.keys($)])) {
        if (!ge.startsWith(R) || !sa.test(ge)) continue;
        const re = await i(ge, "manifest");
        if (!re) {
          Z[ge] && (delete Z[ge], ne = !0);
          continue;
        }
        const { count: ce, actualDimensions: he, estimatedBytes: B } = re, O = $[ge];
        (O?.count !== ce || O.actualDimensions !== he || O.estimatedBytes !== B) && (Z[ge] = { count: ce, actualDimensions: he, estimatedBytes: B }, ne = !0);
      }
      return ne && await e.setJson({ table: es, key: "catalog", value: Z }), Z;
    });
    let K = 0, q = 0, G = 0;
    for (const [$, U] of Object.entries(I))
      !sa.test($) || !$.startsWith(R) || (G += U.estimatedBytes, $ !== A && (K++, q += U.count));
    return { oldModelBuckets: K, oldModelEntries: q, estimatedBytes: G };
  }
  const m = Yl();
  function b(T, k) {
    const A = t.get(T) ?? Yl();
    return t.set(T, A), A(async () => {
      if (k && (await v(k.epoch, k.budget), k.revision !== (n.get(T) ?? 0)))
        throw new Qe("cache-cleared");
      await e.deleteTable({ table: T }), s.delete(T), await i(T, "manifest") && await e.setJson({ table: T, key: "manifest", value: null }), k ? n.set(T, k.revision + 1) : n.delete(T), await r(async () => {
        const R = { ...await d() };
        delete R[T], await e.setJson({ table: es, key: "catalog", value: R });
      });
    });
  }
  function p(T, k, A, R, I) {
    const K = ts(T, k);
    return m(async () => (await b(K, { epoch: A, revision: R, budget: I }), R + 1));
  }
  function _(T, k, A) {
    return m(async () => {
      if (T !== "all" && !k) throw new Qe("missing-chat");
      if (T === "old-models" && !A) throw new Qe("missing-model");
      await r(async () => {
        await e.setJson({ table: es, key: "epoch", value: await o() + 1 });
      });
      const R = /* @__PURE__ */ new Set([...await e.listTables(), ...t.keys(), ...Object.keys(await d())]);
      for (const I of R)
        sa.test(I) && (T !== "all" && !I.startsWith(ro(k)) || T === "old-models" && I === ts(k, A) || await b(I));
    });
  }
  return { epoch: o, modelRevision: u, read: y, commit: E, stats: L, clearCache: _, resetModel: p, flights: l };
}
const Cu = /* @__PURE__ */ new WeakMap();
function Qf(e) {
  const t = Cu.get(e) ?? AR(e);
  return Cu.set(e, t), t;
}
let LR = 0;
function la(e, t) {
  const n = Date.now();
  return {
    id: n.toString(36) + "-" + (++LR).toString(36),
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
function Zt(e) {
  return typeof e != "string" ? "" : e.replace(/authorization\s*[:=][^\r\n]*/gi, "[redacted]").replace(/(?:bearer\s+|(?:api[_-]?key|secret|token)["']?\s*[:=]\s*["']?)[^\s,;"']+/gi, "[redacted]").replace(/\bsk-[\w-]+/gi, "[redacted]");
}
function $R(e) {
  const { queryIndex: t, cosine: n, vectorRank: r, bm25: s, bm25Rank: l, rrf: a, rerank: i, rerankFallback: o, finalRank: u } = e;
  return { queryIndex: t, cosine: n, vectorRank: r, bm25: s, bm25Rank: l, rrf: a, rerank: i, rerankFallback: o, finalRank: u };
}
function PR(e) {
  return {
    lineNo: e.lineNo,
    ordinal: e.ordinal,
    text: Zt(e.text),
    matchedQueries: e.matchedQueries.filter(Number.isInteger),
    scores: e.scores.map($R),
    contextBefore: e.contextBefore.map(Zt),
    contextAfter: e.contextAfter.map(Zt)
  };
}
function so(e) {
  const { readMs: t, embeddingMs: n, bm25Ms: r, rerankMs: s, totalMs: l } = e.timings, a = e.windowRange;
  return {
    id: Zt(e.id),
    at: e.at,
    kind: e.kind,
    status: e.status,
    stableChatId: Zt(e.stableChatId),
    generationId: e.generationId && Zt(e.generationId),
    generationType: e.generationType,
    runId: e.runId && Zt(e.runId),
    sourceRunId: e.sourceRunId && Zt(e.sourceRunId),
    stateId: e.stateId && Zt(e.stateId),
    messageIndex: e.messageIndex,
    filePath: e.filePath && Zt(e.filePath),
    macroExpanded: e.macroExpanded,
    windowRange: a && { from: a.from, to: a.to, totalLines: a.totalLines, returnedLines: a.returnedLines },
    timings: { readMs: t, embeddingMs: n, bm25Ms: r, rerankMs: s, totalMs: l },
    cacheHits: e.cacheHits,
    embeddedCount: e.embeddedCount,
    hits: e.hits.map(PR),
    queries: e.queries.map(Zt),
    renderedPreview: e.renderedPreview && Zt(e.renderedPreview).slice(0, 500),
    reasons: e.reasons.filter((i) => typeof i == "string" && /^[a-z0-9-]{1,80}$/.test(i)).map(Zt)
  };
}
function OR() {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  function r() {
    for (const u of n)
      try {
        u();
      } catch {
      }
  }
  function s(u) {
    const d = t.get(u.stableChatId) ?? { entries: [], next: 0 };
    d.entries[d.next] = so(u), d.next = (d.next + 1) % 100, il(t, u.stableChatId, d, 50), r();
  }
  function l(u) {
    const d = [];
    for (const [v, { entries: h, next: x }] of t)
      if (!(u !== void 0 && v !== u))
        for (let y = 1; y <= h.length; y++)
          d.push(so(h[(x - y + 100) % 100]));
    return u === void 0 ? d.sort((v, h) => h.at - v.at) : d;
  }
  function a(u) {
    return n.add(u), () => {
      n.delete(u);
    };
  }
  function i(u) {
    u === void 0 ? t.clear() : t.delete(u), r();
  }
  function o() {
    n.clear(), t.clear();
  }
  return { record: s, getTraces: l, subscribeTraces: a, clearTraces: i, dispose: o };
}
function Go(e) {
  return new Map(e.map((t) => [t.hash, t]));
}
async function Eu(e, t, n, r, s) {
  const l = t?.stableChatId ?? "", a = wl(r), i = Go(n?.entries ?? []), [o, u] = e && l ? await Promise.all([
    e.read(l, a, s),
    e.stats(l, a)
  ]) : [null, { oldModelBuckets: 0, oldModelEntries: 0, estimatedBytes: 0 }];
  let d = 0;
  for (const v of i.keys()) o?.vectors.has(v) && d++;
  return {
    stableChatId: l,
    modelFingerprint: a,
    actualDimensions: o?.actualDimensions ?? null,
    resolvedPath: n?.path ?? null,
    pathSource: n?.pathSource ?? null,
    baseMessageIndex: t?.messageIndex ?? null,
    baseStateId: t?.stateId ?? null,
    totalLogicalLines: n?.logicalLines.length ?? 0,
    uniqueEntries: i.size,
    indexedUnique: d,
    pendingUnique: i.size - d,
    otherBranchEntries: (o?.vectors.size ?? 0) - d,
    ...u
  };
}
async function Xf(e, t, n, r, s) {
  const l = wl(r), a = e?.modelRevision(n, l) ?? 0, i = s?.force ? null : await e?.read(n, l, s?.signal);
  if (i && r.dimensions !== null && i.actualDimensions !== null && i.actualDimensions !== r.dimensions)
    throw new zr();
  if (i) {
    for (const o of i.vectors.values())
      if (o.length !== i.actualDimensions) throw new zr();
  }
  return {
    store: e,
    epoch: t,
    revision: a,
    chatId: n,
    fingerprint: l,
    vectors: i?.vectors ?? /* @__PURE__ */ new Map(),
    dimensions: i?.actualDimensions ?? r.dimensions
  };
}
function DR(e, t, n, r) {
  const { store: s, epoch: l, revision: a, chatId: i, fingerprint: o } = e, u = s?.flights ?? /* @__PURE__ */ new Map(), d = [_s(i), o, l, a].join(":") + ":";
  return lr(r, async (v) => {
    const h = t.filter((p) => !u.has(d + p.hash));
    if (h.length) {
      const p = {
        controller: new AbortController(),
        subscribers: 0,
        keys: h.map((T) => d + T.hash)
      }, _ = Promise.resolve().then(() => _a(
        h.map((T) => T.text),
        n,
        { ...r, signal: p.controller.signal, deadline: 1 / 0 }
      ));
      p.keys.forEach((T, k) => u.set(T, { batch: p, vector: _.then((A) => A[k]) }));
    }
    const x = t.map((p) => u.get(d + p.hash)), y = new Set(x.map((p) => p.batch));
    for (const p of y) p.subscribers++;
    const E = () => {
      for (const p of y)
        if (p.subscribers--, !(p.subscribers > 0)) {
          for (const _ of p.keys) u.delete(_);
          p.controller.abort();
        }
    };
    v.addEventListener("abort", E, { once: !0 });
    const L = { signal: v, deadline: r.deadline }, m = await Promise.all(x.map((p) => p.vector));
    if (qt(L), e.dimensions ??= m[0].length, m.some((p) => p.length !== e.dimensions)) throw new zr();
    const b = new Map(t.map(({ hash: p }, _) => [p, m[_]]));
    s && await s.commit(i, o, l, b, L, a), qt(L);
    for (const [p, _] of b) e.vectors.set(p, _);
    return h.length;
  });
}
async function Jf(e, t, n, r, s = 1 / 0, l, a) {
  a?.force && (qt(r), e.store && (e.revision = await e.store.resetModel(e.chatId, e.fingerprint, e.epoch, e.revision, r)), e.vectors.clear(), e.dimensions = n.dimensions);
  const i = Go(t), o = [...i.values()].filter((y) => !e.vectors.has(y.hash)), u = i.size - o.length, d = qf(n), v = Math.min(s, Math.ceil(o.length / d));
  let h = 0, x = u;
  for (let y = 0; y < v; y++) {
    qt(r);
    const E = y * d, L = o.slice(E, E + d), m = { totalUnique: i.size, cachedUnique: u, currentBatch: y + 1, totalBatches: v };
    l?.({ ...m, phase: "embedding", completedUnique: x, newlyEmbedded: h }), h += await DR(e, L, n, r), x += L.length, l?.({ ...m, phase: "saving", completedUnique: x, newlyEmbedded: h });
  }
  return h;
}
async function Zf(e, t, n, r) {
  if (!t.length) return [];
  const s = await lr(r, (i) => r.requestModel("rerank", {
    endpoint: Cl(n.endpoint, "rerank"),
    useProxy: n.useProxy,
    body: { model: n.model.trim(), query: e, documents: t, top_n: t.length, return_documents: !1 },
    ...r.ephemeralApiKey ? { ephemeralApiKey: r.ephemeralApiKey } : {}
  }, i)), l = s?.results ?? s?.data;
  if (!Array.isArray(l) || l.length !== t.length) throw new Qe("invalid-rerank-count");
  const a = [];
  for (const i of l) {
    const o = i?.index, u = i?.relevance_score ?? i?.score;
    if (!Number.isInteger(o) || o < 0 || o >= t.length || a[o] !== void 0 || !Number.isFinite(u)) throw new Qe("invalid-rerank-result");
    a[o] = u;
  }
  return a;
}
async function Ru(e) {
  try {
    const t = e.getStore(), n = t ? Qf(t) : null;
    return { store: n, epoch: await n?.epoch() ?? 0 };
  } catch {
    return null;
  }
}
function NR(e, t, n) {
  const r = [];
  for (const s of t) {
    const l = n.vectors.get(s.hash);
    if (!l) continue;
    let a = 0;
    for (let i = 0; i < e.length; i++) a += e[i] * l[i];
    r.push({ entry: s, score: Math.max(-1, Math.min(1, a)) });
  }
  return r.sort((s, l) => l.score - s.score);
}
function FR(e) {
  const t = /* @__PURE__ */ new Map();
  function n() {
    const s = e.getStore();
    return s ? Qf(s) : null;
  }
  async function r(s, l, a, i) {
    const o = i?.started ?? performance.now(), u = s.mode === "push", d = Math.max(0, l.deadline - o), v = u ? Math.min(l.deadline, i?.frame.prewarmDeadline ?? o + a.push.timeoutMs) : Math.min(l.deadline - Math.min(100, d / 10), o + 41900), { source: h } = l, x = la(s.mode, h.stableChatId);
    x.runId = h.runId, h.kind === "committed" && (x.stateId = h.stateId, x.messageIndex = h.messageIndex), i && (x.generationId = i.frame.id, x.generationType = i.frame.type), x.queries = s.queries.map((he) => jo(he.trim()).trimEnd());
    const y = /* @__PURE__ */ new Map();
    x.queries.forEach((he, B) => {
      if (!he) return;
      const O = y.get(he);
      O ? O.push(B) : y.set(he, [B]);
    });
    const E = [...y.keys()], L = E.length === x.queries.length ? void 0 : [...y.values()], m = /* @__PURE__ */ new Set();
    let b = i?.document ?? null, p = [];
    const _ = s.mode === "sandbox" ? s.rerankOverride : void 0, T = { ...a.rerank };
    _?.enabled !== void 0 && (T.enabled = _.enabled), _?.threshold !== void 0 && (T.threshold = Vf(_.threshold));
    let k;
    const A = s.mode === "sandbox" || a.enabled && (u ? a.push.enabled : a.pull.enabled), R = s.filePath === void 0 ? void 0 : Nn(s.filePath), I = s.filePath !== void 0 && (!R || s.mode !== "sandbox" && !a.pull.allowCustomFilePath), K = u ? F.pushTopK : s.mode === "sandbox" ? F.sandboxTopK : F.pullTopK, q = u ? F.pushMaxChars : F.pullMaxTotalChars, G = {
      topK: vt(s.topK, K),
      excludeRecentLines: vt(s.excludeRecentLines, F.excludeRecentLines),
      contextLines: vt(s.contextLines, F.contextLines),
      maxTotalHits: vt(s.maxTotalHits, F.maxTotalHits),
      // An explicit output budget can be tighter than the minimum in the settings UI.
      maxTotalChars: vt(s.maxTotalChars, { min: 0, max: q.max }),
      rerankEnabled: T.enabled,
      rerankThreshold: T.threshold,
      filePath: I ? void 0 : R ?? void 0
    };
    let $, U = o;
    function Z(he, B = performance.now()) {
      $ = he, U = B;
    }
    function ne() {
      $ && (x.timings[$] = performance.now() - U), $ = void 0;
    }
    async function ge(he) {
      const B = { ...l, signal: he, deadline: v }, O = i?.snapshot ?? Ru(e);
      Z("readMs", o);
      try {
        b ??= await e.loadDocument(B, R ?? void 0), qt(B);
      } finally {
        ne();
      }
      if (!b) {
        m.add("no-document");
        return;
      }
      x.filePath = b.path, G.filePath = b.path;
      const W = b.logicalLines.length - G.excludeRecentLines, Te = b.entries.filter((He) => He.ordinal <= W);
      if (!Te.length) return;
      Z("bm25Ms");
      let $e;
      try {
        const He = [b.sha256, b.path, G.excludeRecentLines].join(":"), Ke = il(t, He, t.get(He) ?? RR(Te), 4);
        $e = E.map((Ce) => Ke(Ce)), p = $e.map((Ce, ze) => Tu([], Ce, ze, G.topK));
      } finally {
        ne();
      }
      qt(B), Z("embeddingMs");
      const Ie = { requestModel: e.requestModel, signal: he, deadline: v };
      try {
        const He = await O;
        if (qt(B), !He) m.add("store-unavailable");
        else if (await e.hasCredential("embedding")) {
          const Ke = await Xf(He.store, He.epoch, h.stableChatId, a.embedding, { signal: he });
          for (const ze of Go(Te).keys()) Ke.vectors.has(ze) && x.cacheHits++;
          const Ce = await _a(E, a.embedding, Ie, "query");
          if (Ke.dimensions ??= Ce[0].length, Ce[0].length !== Ke.dimensions) throw new Qe("dimension-mismatch-rebuild");
          try {
            const ze = v - performance.now(), M = !u && T.enabled && ze > 1500 ? Math.min(2500, Math.floor(ze * 0.25)) : Math.min(75, ze / 5);
            await lr({ signal: he, deadline: v - M }, (P) => Jf(
              Ke,
              Te,
              a.embedding,
              { ...Ie, signal: P, deadline: v - M },
              u ? 1 : 1 / 0,
              (Y) => {
                x.embeddedCount = Y.newlyEmbedded;
              }
            ));
          } catch (ze) {
            m.add(vr(ze, "index-incomplete"));
          }
          Te.some((ze) => !Ke.vectors.has(ze.hash)) && m.add("index-incomplete"), qt(B), p = $e.map((ze, M) => Tu(NR(Ce[M], Te, Ke), ze, M, G.topK));
        } else m.add("embedding-unconfigured");
      } catch (He) {
        m.add(vr(He, "embedding-failed"));
      } finally {
        ne();
      }
      if (qt(B), !(!T.enabled || !p.some((He) => He.length))) {
        Z("rerankMs");
        try {
          const He = await e.hasCredential("rerank").catch(() => !1);
          await jf(E.length, T.concurrency, async (Ke) => {
            const Ce = p[Ke];
            if (Ce.length)
              try {
                if (!He) throw new Qe("rerank-unconfigured");
                const ze = await Zf(E[Ke], Ce.map((M) => M.entry.text), T, Ie);
                Ce.forEach((M, P) => {
                  M.score.rerank = ze[P];
                });
              } catch (ze) {
                m.add(vr(ze, "rerank-failed"));
                for (const M of Ce) M.score.rerankFallback = !0;
              }
          });
        } finally {
          ne();
        }
      }
    }
    if (!A || !E.length || I)
      k = "skipped", m.add(A ? I ? "invalid-file-path" : "empty-query" : "disabled");
    else
      try {
        await lr({ signal: l.signal, deadline: v }, ge);
      } catch (he) {
        const B = vr(he, "search-failed");
        B === "timeout" ? k = u ? "timeout" : "partial" : k = B === "cancelled" ? "cancelled" : "error", m.add(B);
      } finally {
        ne();
      }
    if (b && k !== "cancelled") {
      if (T.enabled)
        for (const he of p)
          for (const B of he) B.score.rerank === void 0 && (B.score.rerankFallback = !0);
      x.hits = MR(
        p,
        b.logicalLines,
        G,
        T.enabled ? T.threshold : null,
        L
      );
    }
    const re = za(
      b ? no(x.hits, b.logicalLines) : ""
    );
    x.renderedPreview = re, b?.incomplete && m.add(b.incompleteReason || "events-truncated"), k !== "cancelled" && (b?.incomplete || m.has("index-incomplete")) && (k = "partial"), x.reasons = [...m];
    const ce = !!b?.incomplete || m.size > 0 && !m.has("no-document") && k !== "skipped";
    return x.status = k ?? (ce ? "partial" : x.hits.length ? "ok" : "empty"), x.timings.totalMs = performance.now() - o, { hits: x.hits, partial: ce, reasons: x.reasons, traceId: x.id, trace: so(x), renderedText: re, appliedParams: G };
  }
  return { getStore: n, search: r, snapshot: () => Ru(e), dispose: () => t.clear() };
}
function UR(e, t) {
  try {
    const n = new URL(e);
    if (n.protocol !== "https:" && n.protocol !== "http:") return "";
    const r = n.origin + n.pathname, s = t?.trim();
    return s && (r.includes(s) || r.includes(encodeURIComponent(s))) ? "" : r.replace(/\bsk-[\w-]+/gi, "[redacted]");
  } catch {
    return "";
  }
}
function BR(e, t) {
  const n = "host" in e ? e.host : e;
  let r = Fr("host" in e ? e.initialSettings ?? e.settings : t);
  const s = FR(n), l = OR(), a = new AbortController(), i = /* @__PURE__ */ new WeakSet();
  let o = 0, u = new AbortController(), d = !1, v = 0;
  function h(m) {
    return m ? AbortSignal.any([m, u.signal]) : u.signal;
  }
  function x(m, b, p = 1 / 0) {
    return { id: "recall-" + ++v, source: m, signal: b, deadline: p, cacheEpoch: 0, configRevision: o };
  }
  async function y(m) {
    const b = r;
    if (!b.enabled || !m.eligible || m.agentResume || m.dryRun || !b.window.enabled && !b.push.enabled) return null;
    const p = h(m.signal), _ = performance.now(), T = m.prewarmDeadline ?? _ + b.push.timeoutMs;
    let k;
    const A = await lr({ signal: p, deadline: T }, async ($) => {
      const U = await n.resolveBase({ ...m, signal: $ });
      if (!U || U.stableChatId !== m.stableChatId) return null;
      const Z = x(U, $, T), ne = b.push.enabled ? s.snapshot() : void 0;
      qt(Z);
      const ge = await n.loadDocument(Z);
      return ge && { document: ge, source: U, task: Z, snapshot: ne };
    }).catch(($) => (k = vr($, "read-failed"), null));
    if (p.aborted) return null;
    if (!A) {
      if (m.latePrewarm) {
        const $ = la(b.push.enabled ? "push" : "window", m.stableChatId);
        $.generationId = m.id, $.generationType = m.type, $.status = k === "timeout" ? "timeout" : k ? "error" : "empty", $.reasons.push(k ?? "no-document", "late-prewarm"), $.timings.totalMs = $.timings.readMs = performance.now() - _, l.record($);
      }
      return null;
    }
    const { document: R, source: I, task: K } = A, q = R.logicalLines.slice(-500).map(($) => $.text), G = {
      schemaVersion: 1,
      generationId: m.id,
      stableChatId: m.stableChatId,
      sourceRunId: I.runId,
      sourceStateId: I.stateId,
      sourcePath: R.path,
      sourceFileSha256: R.sha256,
      tailLines: Object.freeze(q),
      totalLines: R.logicalLines.length,
      defaultFrom: b.window.from,
      defaultTo: b.window.to,
      windowEnabled: b.window.enabled,
      pushEnabled: b.push.enabled,
      pushText: ""
    };
    if (b.push.enabled) {
      const $ = b.push, U = yR(m.latestUserMessage, q, $), Z = await s.search({
        mode: "push",
        queries: U ? [U] : [],
        topK: $.topK,
        excludeRecentLines: $.excludeRecentLines,
        contextLines: $.contextLines,
        maxTotalHits: $.topK,
        maxTotalChars: $.maxChars
      }, { ...K, signal: p }, b, { document: R, frame: m, started: _, snapshot: A.snapshot });
      if (p.aborted) return null;
      G.pushText = Z.renderedText, G.pushTraceId = Z.traceId, m.latePrewarm && Z.trace.reasons.push("late-prewarm"), l.record(Z.trace);
    } else if (m.latePrewarm) {
      i.add(G);
      const $ = la("window", I.stableChatId);
      $.generationId = m.id, $.generationType = m.type, $.sourceRunId = I.runId, $.stateId = I.stateId, $.filePath = R.path, $.macroExpanded = !1, $.status = q.length ? "ok" : "empty", $.reasons.push("late-prewarm"), $.timings.totalMs = $.timings.readMs = performance.now() - _, l.record($);
    }
    return Object.freeze(G);
  }
  return {
    getSettings: () => Fr(r),
    updateSettings(m) {
      if (d) return;
      const b = Fr(m);
      JSON.stringify(r) !== JSON.stringify(b) && (r = b, o++, u.abort(), u = new AbortController());
    },
    getConfigRevision: () => o,
    prewarm: y,
    rebuild: async (m, b, p, _) => {
      const T = r.embedding, k = x(m, h(b));
      let A = {
        phase: "scanning",
        totalUnique: 0,
        completedUnique: 0,
        cachedUnique: 0,
        newlyEmbedded: 0,
        currentBatch: 0,
        totalBatches: 0
      };
      const R = (I) => {
        A = I, p({ ...I });
      };
      R(A);
      try {
        return await lr(k, async (I) => {
          const K = s.getStore();
          if (!K) throw new Qe("store-unavailable");
          k.cacheEpoch = await K.epoch();
          const q = await n.loadDocument({ ...k, signal: I });
          if (!q) throw new Qe("no-document");
          const G = { ...k, signal: I, requestModel: n.requestModel }, $ = q.entries, U = async (ne) => {
            const ge = await Xf(K, k.cacheEpoch, m.stableChatId, T, { force: ne, signal: I }), re = $.some((ce) => !ge.vectors.has(ce.hash));
            if (re && !await n.hasCredential("embedding")) throw new Qe("embedding-unconfigured");
            if (!re && $.length && T.dimensions === null && await n.hasCredential("embedding")) {
              const [ce] = await _a([$[0].text], T, G);
              if (ce.length !== ge.dimensions) throw new zr();
            }
            await Jf(ge, $, T, G, 1 / 0, R, { force: ne });
          };
          try {
            await U(_?.force === !0);
          } catch (ne) {
            if (_?.force || !(ne instanceof zr)) throw ne;
            await U(!0);
          }
          const Z = await Eu(K, m, q, T, I);
          return qt({ ...k, signal: I }), R({
            ...A,
            phase: "done",
            totalUnique: Z.uniqueEntries,
            completedUnique: Z.indexedUnique,
            cachedUnique: Z.indexedUnique - A.newlyEmbedded
          }), Z;
        });
      } catch (I) {
        const K = vr(I, "rebuild-failed");
        throw R({ ...A, phase: K === "cancelled" ? "cancelled" : "error", message: K }), new Qe(K);
      }
    },
    testModel: async (m, b = {}, p) => {
      const _ = performance.now(), T = to(r, { [m]: Object.fromEntries(
        Object.entries(b).filter(([, K]) => K !== void 0)
      ) }), k = Cl(T[m].endpoint, m), A = m === "embedding" && !!T.embedding.queryInstruction, R = {
        signal: p ? AbortSignal.any([p, a.signal]) : a.signal,
        deadline: _ + 41900,
        requestModel: n.requestModel,
        ephemeralApiKey: b.ephemeralApiKey
      }, I = UR(k, b.ephemeralApiKey);
      try {
        const K = m === "embedding" ? { dimensions: (await _a(["连接测试"], T.embedding, R, "query"))[0].length, testedWithInstruction: A } : { sampleScores: await Zf("记忆", ["记忆召回", "天气预报"], T.rerank, R) };
        return { ok: !0, service: m, resolvedUrl: I, latencyMs: performance.now() - _, ...K };
      } catch (K) {
        const q = vr(K);
        return {
          ok: !1,
          service: m,
          resolvedUrl: I,
          latencyMs: performance.now() - _,
          errorCode: q,
          errorMessage: q,
          testedWithInstruction: A
        };
      }
    },
    async search(m, b) {
      const p = await s.search(m, { ...b, signal: h(b.signal) }, r);
      return d || l.record(p.trace), p;
    },
    async inspectIndex(m) {
      const b = r.embedding, { signal: p } = u, _ = m ? await n.loadDocument(x(m, p)) : null;
      return Eu(s.getStore(), m, _, b, p);
    },
    async clearCache(m, b) {
      const p = s.getStore();
      if (!p) throw new Qe("store-unavailable");
      const _ = m === "all" ? void 0 : b ?? (await n.resolveCurrentChatBase())?.stableChatId;
      await p.clearCache(m, _, wl(r.embedding));
    },
    getTraces: l.getTraces,
    subscribeTraces: l.subscribeTraces,
    clearTraces: l.clearTraces,
    recordWindowExpansion(m, b) {
      if (d) return;
      const p = la("window", m.stableChatId);
      p.generationId = m.generationId, p.sourceRunId = m.sourceRunId, p.stateId = m.sourceStateId, p.filePath = m.sourcePath, p.windowRange = { ...b, totalLines: m.totalLines }, p.macroExpanded = !0, i.has(m) && p.reasons.push("late-prewarm"), p.status = b.returnedLines ? "ok" : "empty", l.record(p);
    },
    dispose() {
      d = !0, a.abort(), u.abort(), s.dispose(), l.dispose();
    }
  };
}
function HR(e) {
  if (e?.status === 404) return !0;
  const n = String(e ?? "");
  return /\b404\b|Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(n);
}
const Ii = "tt-persist-reader", Mi = "recall-secrets-v1", Ql = ["embedding", "rerank"], Iu = 200;
class Ai extends Error {
  code;
  constructor(t, n = "credential-error") {
    super(t), this.name = "RecallCredentialError", this.code = n;
  }
}
function ns(e) {
  const t = e.trim();
  if (!t) return "";
  if (t.length < 8)
    return "****";
  const n = t.match(/^[A-Za-z]{2,4}-/);
  return n && t.length >= 10 ? `${n[0]}***${t.slice(-4)}` : `***${t.slice(-4)}`;
}
function Li(e, t, n = []) {
  let r = t instanceof Error ? t.message : typeof t == "string" ? t : "";
  for (const l of n) {
    const a = typeof l == "string" ? l.trim() : "";
    a.length >= 4 && (r = r.split(a).join("[REDACTED]"));
  }
  r = r.replace(/authorization\s*:\s*[^\r\n,;]+/gi, "Authorization: [REDACTED]").replace(/\bbearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/\b(api[_-]?key|token|secret)\s*[:=]\s*["']?[^\s"'&,;]+["']?/gi, "$1=[REDACTED]").replace(/\bsk-[A-Za-z0-9_-]{6,}\b/g, "sk-[REDACTED]").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim();
  const s = r ? `${e}: ${r}` : e;
  return s.length > Iu ? `${s.slice(0, Iu - 1)}…` : s;
}
function zR(e) {
  if (!e || typeof e != "object") return null;
  const t = e.apiKey;
  if (typeof t != "string") return null;
  const n = t.trim();
  return n.length > 0 ? n : null;
}
function KR(e, t = "extension-store") {
  let n = t;
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let l = Promise.resolve();
  function a(R) {
    const I = l.then(R, R);
    return l = I.then(
      () => {
      },
      () => {
      }
    ), I;
  }
  async function i(R, I) {
    if (!I?.bypassCache && s.has(R)) {
      const q = s.get(R);
      return q ? { status: "found", key: q } : { status: "missing" };
    }
    const K = e();
    if (!K?.tryGetJson)
      return { status: "missing" };
    try {
      const q = await K.tryGetJson({
        namespace: Ii,
        table: Mi,
        key: R
      }), G = q?.found ? zR(q.value) : null;
      return s.set(R, G), G ? { status: "found", key: G } : { status: "missing" };
    } catch (q) {
      return {
        status: "error",
        error: Li("Failed to read credential from extension store", q)
      };
    }
  }
  async function o(R) {
    const I = e();
    if (!I)
      return s.set(R, null), { ok: !0 };
    if (!I.deleteJson)
      return { ok: !1, error: "Extension store does not support deleting credentials" };
    try {
      return await I.deleteJson({
        namespace: Ii,
        table: Mi,
        key: R
      }), s.set(R, null), { ok: !0 };
    } catch (K) {
      return HR(K) ? (s.set(R, null), { ok: !0 }) : {
        ok: !1,
        error: Li("Failed to delete credential from extension store", K)
      };
    }
  }
  async function u(R, I) {
    const K = e();
    if (!K?.setJson)
      return { ok: !1, error: "Extension store is unavailable" };
    try {
      return await K.setJson({
        namespace: Ii,
        table: Mi,
        key: R,
        value: { apiKey: I }
      }), s.set(R, I), { ok: !0 };
    } catch (q) {
      return {
        ok: !1,
        error: Li("Failed to save credential to extension store", q, [I])
      };
    }
  }
  async function d(R, I) {
    const K = ($) => I ? { ...$, error: I } : $;
    if (n === "session") {
      const $ = r.get(R);
      return K($ ? {
        configured: !0,
        storage: "session",
        maskedPreview: ns($)
      } : { configured: !1, storage: "none" });
    }
    const q = await i(R);
    if (q.status === "found")
      return K({
        configured: !0,
        storage: "extension-store",
        maskedPreview: ns(q.key)
      });
    if (q.status === "error") {
      const $ = s.get(R), U = r.get(R), Z = $ ?? U, ne = I ?? q.error, ge = {
        configured: !0,
        storage: $ ? "extension-store" : U ? "session" : "extension-store",
        error: ne
      };
      return Z && (ge.maskedPreview = ns(Z)), ge;
    }
    const G = r.get(R);
    return K(G ? {
      configured: !0,
      storage: "session",
      maskedPreview: ns(G)
    } : { configured: !1, storage: "none" });
  }
  async function v(R) {
    if (n === "session")
      return r.get(R) ?? null;
    const I = await i(R);
    return I.status === "found" ? I.key : I.status === "error" ? s.get(R) ?? r.get(R) ?? null : r.get(R) ?? null;
  }
  async function h(R) {
    const I = await o(R);
    return I.ok ? (r.delete(R), { configured: !1, storage: "none" }) : await d(R, I.error);
  }
  async function x(R, I) {
    const K = typeof I == "string" ? I.trim() : "";
    if (!K)
      return await h(R);
    if (n === "session") {
      const G = e();
      let $;
      if (G && s.get(R) !== null) {
        const Z = await o(R);
        Z.ok || ($ = Z.error);
      }
      r.set(R, K);
      const U = {
        configured: !0,
        storage: "session",
        maskedPreview: ns(K)
      };
      return $ && (U.error = $), U;
    }
    const q = await u(R, K);
    return q.ok ? (r.delete(R), {
      configured: !0,
      storage: "extension-store",
      maskedPreview: ns(K)
    }) : await d(R, q.error);
  }
  async function y(R) {
    if (R === n) return;
    const I = n;
    if (I === "extension-store" && R === "session") {
      const K = /* @__PURE__ */ new Map();
      for (const $ of Ql) {
        const U = await i($, { bypassCache: !0 });
        if (U.status === "error")
          throw new Ai(U.error, "credential-read-failed");
        K.set($, U.status === "found" ? U.key : null);
      }
      const q = new Map(r);
      for (const $ of Ql) {
        const U = K.get($);
        U && r.set($, U);
      }
      const G = [];
      for (const $ of Ql) {
        const U = K.get($);
        if (!U)
          continue;
        const Z = await o($);
        if (!Z.ok) {
          for (const ne of G)
            (await u(ne.service, ne.key)).ok || q.set(ne.service, ne.key);
          r.clear();
          for (const [ne, ge] of q)
            r.set(ne, ge);
          throw n = I, new Ai(Z.error, "credential-delete-failed");
        }
        G.push({ service: $, key: U });
      }
      n = "session";
      return;
    }
    if (I === "session" && R === "extension-store") {
      const K = Ql.filter((G) => r.has(G)), q = [];
      for (const G of K) {
        const $ = r.get(G), U = await u(G, $);
        if (!U.ok) {
          for (const Z of q)
            await o(Z);
          throw n = I, new Ai(U.error, "credential-write-failed");
        }
        q.push(G);
      }
      for (const G of q)
        r.delete(G);
      n = "extension-store";
    }
  }
  function E() {
    return n;
  }
  function L(R) {
    n = R;
  }
  function m(R) {
    return a(() => y(R));
  }
  function b(R) {
    return a(() => v(R));
  }
  function p(R) {
    return a(async () => !!await v(R));
  }
  function _(R) {
    return a(() => d(R));
  }
  function T(R, I) {
    return a(() => x(R, I));
  }
  function k(R) {
    return a(() => h(R));
  }
  function A() {
    r.clear(), s.clear();
  }
  return {
    getStorageMode: E,
    initStorageMode: L,
    switchStorageMode: m,
    setStorageMode: m,
    getApiKey: b,
    has: p,
    save: T,
    clear: k,
    getStatus: _,
    dispose: A
  };
}
function qR() {
  try {
    return typeof window < "u" ? window.SillyTavern?.getContext?.() ?? null : null;
  } catch {
    return null;
  }
}
const Mu = Symbol.for("tt-persist-reader.recall.bridge.v1"), ep = {
  ok: !1,
  filePath: null,
  hits: [],
  partial: !1,
  reasons: ["extension_inactive"],
  renderedText: ""
};
function WR() {
  let e = null;
  return {
    version: 1,
    getFrozenExtra: () => e,
    setFrozenExtra: (t) => {
      e = t ? Yo(t) : null;
    },
    recordWindowExpansion: () => {
    },
    onGenerateInterceptor: () => {
    },
    executeSearchTool: async () => ({ ...ep }),
    registeredProviders: /* @__PURE__ */ new WeakSet(),
    registeredNewMacros: /* @__PURE__ */ new WeakSet(),
    registeredLegacyMacros: /* @__PURE__ */ new WeakSet(),
    registeredToolsApis: /* @__PURE__ */ new WeakSet(),
    toolRegisteredState: /* @__PURE__ */ new WeakMap()
  };
}
function Ss() {
  const e = globalThis, t = e[Mu];
  if (t && t.version === 1)
    return t;
  const n = WR();
  return e[Mu] = n, n;
}
function VR() {
  const e = Ss();
  e.setFrozenExtra(null), e.recordWindowExpansion = () => {
  }, e.onGenerateInterceptor = () => {
  }, e.executeSearchTool = async () => ({ ...ep });
}
function Yo(e) {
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
function tp(e) {
  if (!e || typeof e != "object") return null;
  const t = e.extra;
  if (!t || typeof t != "object") return null;
  const n = t.ttPersistReaderRecall;
  if (!n || typeof n != "object") return null;
  const r = n;
  return r.schemaVersion !== 1 ? null : r;
}
function jR(e) {
  if (!e || typeof e != "object") return [];
  const t = e.unnamedArgs ?? e.args ?? e.list;
  if (!Array.isArray(t)) return [];
  const n = t.map(
    (r) => r == null ? "" : String(r).trim()
  );
  for (; n.length > 0 && n[n.length - 1] === ""; )
    n.pop();
  return n;
}
function Au(e, t) {
  const n = tp(e);
  if (!n || !n.windowEnabled)
    return "";
  try {
    const r = CR(n, t), s = r.range ?? (typeof r.from == "number" && typeof r.to == "number" && typeof r.returnedLines == "number" && !r.reason ? {
      from: r.from,
      to: r.to,
      returnedLines: r.returnedLines
    } : void 0);
    if (s)
      try {
        Ss().recordWindowExpansion(n, s);
      } catch {
      }
    return za(r.text);
  } catch {
    return "";
  }
}
function Lu(e) {
  const t = tp(e);
  if (!t || !t.pushEnabled || !t.pushText)
    return "";
  try {
    return za(t.pushText);
  } catch {
    return "";
  }
}
function GR(e) {
  if (!e) return "unknown";
  const t = typeof e.macros?.register == "function", n = typeof e.registerMacro == "function", r = e.powerUserSettings?.experimental_macro_engine;
  return r === !0 ? t ? "new" : "unknown" : r === !1 ? n ? "legacy" : t ? "new" : "unknown" : t ? "new" : n ? "legacy" : "unknown";
}
function YR(e) {
  const t = Ss();
  t.recordWindowExpansion = e.recordWindowExpansion;
  const n = (e.getContext ?? qR)(), r = GR(n);
  if (!n)
    return { mode: "unknown", registered: !1 };
  let s = !1;
  const l = n.macros?.envBuilder?.registerProvider;
  if (typeof l == "function" && !t.registeredProviders.has(l))
    try {
      l.call(n.macros.envBuilder, (a) => {
        if (!a || typeof a != "object") return;
        (!a.extra || typeof a.extra != "object") && (a.extra = {});
        const i = t.getFrozenExtra();
        a.extra.ttPersistReaderRecall = i ? Yo(i) : null;
      }), t.registeredProviders.add(l);
    } catch (a) {
      s = !0, console.warn("[Persist Reader] Failed to register macro env provider:", a);
    }
  if (s)
    return { mode: r, registered: !1 };
  if (r === "new") {
    const a = n.macros?.register;
    if (typeof a != "function")
      return { mode: "unknown", registered: !1 };
    if (!t.registeredNewMacros.has(a))
      try {
        a.call(n.macros, "persist_summaries", {
          description: "Render a chronological window of recent summary lines from persist/summaries.md.",
          unnamedArgs: [
            { name: "from", type: "string", optional: !0 },
            { name: "to", type: "string", optional: !0 }
          ],
          strictArgs: !1,
          handler: (i) => Au(i?.env, jR(i))
        }), a.call(n.macros, "persist_recall", {
          description: "Render semantic push-recalled summary lines from persist/summaries.md.",
          unnamedArgs: [],
          strictArgs: !1,
          handler: (i) => Lu(i?.env)
        }), t.registeredNewMacros.add(a);
      } catch (i) {
        return console.warn("[Persist Reader] Failed to register native recall macros:", i), { mode: r, registered: !1 };
      }
    return { mode: "new", registered: !0 };
  }
  if (r === "legacy") {
    const a = n.registerMacro;
    if (typeof a != "function")
      return { mode: "unknown", registered: !1 };
    if (!t.registeredLegacyMacros.has(a))
      try {
        a.call(
          n,
          "persist_summaries",
          (i, o) => Au(o, []),
          "Render the configured window of recent summary lines from persist/summaries.md."
        ), a.call(
          n,
          "persist_recall",
          (i, o) => Lu(o),
          "Render semantic push-recalled summary lines from persist/summaries.md."
        ), t.registeredLegacyMacros.add(a);
      } catch (i) {
        return console.warn("[Persist Reader] Failed to register legacy recall macros:", i), { mode: r, registered: !1 };
      }
    return { mode: "legacy", registered: !0 };
  }
  return { mode: "unknown", registered: !1 };
}
const us = 40, ol = 20, QR = 3, $u = 500, XR = 200;
function JR(e = "Operation aborted") {
  const t = new Error(e);
  return t.name = "AbortError", t;
}
function Lt(e) {
  if (e?.aborted)
    throw JR();
}
function Pu(e) {
  return /^[0-9a-f]{64}$/.test(e);
}
function ZR(e, t) {
  const n = typeof e == "string" ? e.trim().toLowerCase() : "";
  if (!n) return !0;
  const r = typeof t.sha256 == "string" ? t.sha256.trim().toLowerCase() : "";
  return Pu(n) ? !(_s(t.text).toLowerCase() !== n || r && Pu(r) && r !== n) : r ? r === n : !0;
}
function Sa(e) {
  if (!e || e.is_user === !0 || e.is_system === !0)
    return null;
  const t = e.extra?.tauritavern?.agent;
  if (!t || typeof t != "object")
    return null;
  const n = typeof t.runId == "string" ? t.runId.trim() : "", r = typeof t.persistStateId == "string" ? t.persistStateId.trim() : "";
  if (!n || !r || typeof t.persistStateStatus == "string" && t.persistStateStatus.length > 0 && t.persistStateStatus !== "committed")
    return null;
  const s = typeof e.swipe_id == "number" && Number.isInteger(e.swipe_id) && e.swipe_id >= 0 ? e.swipe_id : 0;
  return { runId: n, stateId: r, swipeIndex: s };
}
function e2(e, t, n, r) {
  return !e || r || e.type !== "regenerate" && e.type !== "swipe" || e.originalLastIndex === null || e.originalLastRunId === null || e.originalLastStateId === null ? !1 : t === e.originalLastIndex && n.runId === e.originalLastRunId && n.stateId === e.originalLastStateId;
}
async function Ou(e, t, n, r) {
  let s = await e.readHistoryTail(t, us), l = !1;
  for (let a = 0; a < ol; a++) {
    if (r?.signal.aborted)
      return { base: null, reason: "aborted" };
    for (let o = s.messages.length - 1; o >= 0; o--) {
      const u = s.startIndex + o, d = Sa(s.messages[o]);
      if (d) {
        if (e2(r, u, d, l)) {
          l = !0;
          continue;
        }
        return {
          base: {
            kind: "committed",
            stableChatId: n,
            runId: d.runId,
            stateId: d.stateId,
            messageIndex: u,
            swipeIndex: d.swipeIndex
          }
        };
      }
    }
    if (!s.hasMoreBefore)
      return { base: null, reason: "no-committed-base" };
    if (a + 1 >= ol)
      return { base: null, reason: "base-scan-truncated" };
    const i = await e.readHistoryBefore(t, s, us);
    if (i.startIndex >= s.startIndex)
      return { base: null, reason: "base-scan-truncated" };
    s = i;
  }
  return { base: null, reason: "base-scan-truncated" };
}
function t2(e) {
  const t = e.lastIndexOf("/");
  return t >= 0 ? e.slice(t + 1) : e;
}
function n2(e, t, n, r) {
  const s = [];
  for (const [a, i] of n.files) {
    const o = r.has(a);
    s.push({
      path: a,
      name: t2(a),
      changeKind: o ? "modified" : "unchanged",
      sha256: i.sha256,
      bytes: i.bytes,
      deletedInTarget: !1,
      source: o ? "events" : "snapshot"
    });
  }
  s.sort((a, i) => a.path.localeCompare(i.path));
  const l = [...new Set(s.map((a) => a.source))];
  return {
    versionId: `running:${e.runId}:${e.invocationId}`,
    runId: e.runId,
    stateId: `running:${e.runId}`,
    baseStateId: t,
    source: "snapshot",
    issues: [],
    stateMismatch: !1,
    files: s,
    byPath: new Map(s.map((a) => [a.path, a])),
    sourcesUsed: l,
    mayBeIncomplete: !1
  };
}
async function r2(e, t, n) {
  const r = [];
  let s = 0, l = null;
  const a = Number.isFinite(n.deadline), i = a ? Math.max(0, n.deadline - performance.now()) : 1 / 0, o = a ? Math.min(500, i * 0.15) : 0, u = a ? n.deadline - o : 1 / 0;
  for (let d = 0; ; d++) {
    if (Lt(n.signal), d >= XR) {
      l = "events-truncated";
      break;
    }
    if (a && performance.now() >= u) {
      l = "events-truncated";
      break;
    }
    let v;
    try {
      v = await e.readRunEvents({
        runId: t,
        afterSeq: s,
        limit: $u
      });
    } catch (x) {
      if (n.signal.aborted)
        throw x;
      l = "events-read-failed";
      break;
    }
    Lt(n.signal);
    const h = v.events.filter((x) => x.seq > s);
    if (h.length === 0 || v.maxSeq === null || v.maxSeq <= s || (r.push(...h), v.events.length < $u))
      break;
    s = v.maxSeq;
  }
  return r.sort((d, v) => d.seq - v.seq), { events: r, incompleteReason: l };
}
function $i(e, t, n, r, s) {
  if (s)
    return {
      source: e,
      path: s.path,
      pathSource: s.pathSource,
      sha256: "",
      entries: [],
      logicalLines: [],
      incomplete: !0,
      incompleteReason: n
    };
  const l = r && t.pull.allowCustomFilePath ? Nn(r) : null, a = l ?? (t.pathMode === "manual" ? Nn(t.manualPath) ?? t.manualPath : ""), i = l ? "tool-arg" : t.pathMode === "manual" ? "manual" : "auto-manifest";
  return {
    source: e,
    path: a,
    pathSource: i,
    sha256: "",
    entries: [],
    logicalLines: [],
    incomplete: !0,
    incompleteReason: n
  };
}
function Du(e, t, n, r) {
  if (e.stateMismatch)
    return null;
  if (r) {
    if (!n)
      return null;
    const a = Nn(r);
    if (!a)
      return null;
    const i = e.byPath.get(a);
    return !i || i.source === "manual" || i.deletedInTarget ? null : { path: a, pathSource: "tool-arg" };
  }
  const s = TR(e, {
    mode: t.pathMode,
    manualPath: t.manualPath
  });
  if (!s)
    return null;
  const l = e.byPath.get(s.path);
  return !l || l.source === "manual" || l.deletedInTarget ? null : s;
}
function s2(e) {
  const { host: t, getSettings: n } = e;
  let r = null;
  async function s(h) {
    if (h.signal.aborted)
      return r = "aborted", { base: null, reason: "aborted" };
    if (typeof t.getCurrentChatKey != "function")
      return r = "no-chat", { base: null, reason: "no-chat" };
    const { stableChatId: x, handle: y } = await t.getCurrentChatKey();
    if (h.signal.aborted)
      return r = "aborted", { base: null, reason: "aborted" };
    if (!y || !x)
      return r = "no-chat", { base: null, reason: "no-chat" };
    if (h.stableChatId && x !== h.stableChatId)
      return r = "no-chat", { base: null, reason: "no-chat" };
    const E = await Ou(t, y, x, h);
    return r = E.reason ?? null, E;
  }
  async function l(h) {
    return (await s(h)).base;
  }
  async function a() {
    if (typeof t.getCurrentChatKey != "function")
      return r = "no-chat", { base: null, reason: "no-chat" };
    const { stableChatId: h, handle: x } = await t.getCurrentChatKey();
    if (!x || !h)
      return r = "no-chat", { base: null, reason: "no-chat" };
    const y = await Ou(t, x, h, null);
    return r = y.reason ?? null, y;
  }
  async function i() {
    return (await a()).base;
  }
  async function o(h, x, y) {
    let E = await t.readHistoryTail(h, us);
    Lt(y);
    for (let L = 0; L < ol; L++) {
      const m = x - E.startIndex;
      if (m >= 0 && m < E.messages.length)
        return E.messages[m] ?? null;
      if (!E.hasMoreBefore || E.startIndex <= x || L + 1 >= ol)
        break;
      const b = await t.readHistoryBefore(h, E, us);
      if (Lt(y), b.startIndex >= E.startIndex) break;
      E = b;
    }
    return null;
  }
  async function u(h, x, y, E = !0) {
    if (Lt(x.signal), typeof t.getCurrentChatKey != "function") return null;
    const { stableChatId: L, handle: m } = await t.getCurrentChatKey();
    if (Lt(x.signal), !m || !L || L !== h.stableChatId)
      return null;
    let b = null;
    const p = (U) => {
      const Z = h.messageIndex - U.startIndex;
      Z >= 0 && Z < U.messages.length && (b = U.messages[Z] ?? null);
    };
    let _ = await t.readHistoryTail(m, us);
    Lt(x.signal), p(_);
    let T = sl(_.messages, _.startIndex), k = _.startIndex <= h.messageIndex ? 1 : 0;
    for (let U = 1; U < ol && !(!_.hasMoreBefore || k >= QR); U++) {
      const Z = await t.readHistoryBefore(m, _, us);
      if (Lt(x.signal), Z.startIndex >= _.startIndex) break;
      _ = Z, p(_), T = Yi(
        T,
        sl(_.messages, _.startIndex)
      ), _.startIndex <= h.messageIndex && (k += 1);
    }
    if (!b)
      return null;
    const A = Sa(b);
    if (!A || A.swipeIndex !== h.swipeIndex || A.runId !== h.runId || A.stateId !== h.stateId)
      return null;
    let R = null;
    for (const U of T) {
      if (U.messageIndex !== h.messageIndex) continue;
      const Z = U.activeVersion;
      if (Z && Z.isActiveSwipe && Z.swipeIndex === h.swipeIndex && Z.runId === h.runId && Z.stateId === h.stateId) {
        R = Z;
        break;
      }
      const ne = U.swipes.find(
        (ge) => ge.isActiveSwipe && ge.swipeIndex === h.swipeIndex && ge.runId === h.runId && ge.stateId === h.stateId
      );
      if (ne) {
        R = ne;
        break;
      }
    }
    if (!R)
      return null;
    Lt(x.signal);
    const I = await Ef(
      R,
      T,
      {
        readRunEvents: (U) => t.readRunEvents(U),
        readWorkspaceFile: (U, Z) => t.readWorkspaceFile(U, Z)
      },
      [],
      x.signal
    );
    Lt(x.signal);
    const K = n(), q = Du(I, K, !0, y);
    if (!q)
      return null;
    Lt(x.signal);
    const G = await t.readWorkspaceFile(h.runId, q.path);
    if (Lt(x.signal), !G)
      return null;
    const $ = I.byPath.get(q.path);
    if (!ZR($?.sha256, G)) {
      if (E) {
        const U = await o(m, h.messageIndex, x.signal), Z = Sa(U);
        if (Z && Z.runId === h.runId && Z.swipeIndex === h.swipeIndex && Z.stateId !== h.stateId) {
          const ne = {
            ...h,
            stateId: Z.stateId
          };
          return await u(
            ne,
            { ...x, source: ne },
            y,
            !1
          );
        }
      }
      return null;
    }
    return xu(G.text, {
      source: h,
      path: q.path,
      pathSource: q.pathSource,
      sha256: G.sha256
    });
  }
  async function d(h, x, y) {
    Lt(x.signal);
    const E = n();
    if (y && (!E.pull.allowCustomFilePath || !Nn(y)))
      return null;
    const L = await t.readWorkspaceFile(h.runId, "input/persist_snapshot.json");
    Lt(x.signal);
    let m = null, b = { files: /* @__PURE__ */ new Map(), directories: /* @__PURE__ */ new Set() };
    if (L) {
      const G = Bo(L.text);
      G.ok && (m = G.snapshot.baseStateId, b = {
        files: new Map(
          G.snapshot.files.map(($) => [
            $.path,
            { sha256: $.sha256, bytes: $.bytes }
          ])
        ),
        directories: new Set(G.snapshot.directories)
      });
    }
    const { events: p, incompleteReason: _ } = await r2(
      t,
      h.runId,
      x
    ), T = [], k = /* @__PURE__ */ new Set();
    for (const G of p) {
      const $ = G.payload;
      if (!(!$ || typeof $ != "object")) {
        if (G.type === "workspace_file_written" || G.type === "workspace_patch_applied") {
          const U = an(String($.path ?? ""));
          U && (T.push({ kind: "modified", path: U }), k.add(U));
        } else if (G.type === "workspace_file_deleted") {
          const U = an(String($.path ?? ""));
          U && (T.push({ kind: "deleted", path: U }), k.delete(U));
        } else if (G.type === "persistent_changes_committed") {
          const U = Ho($.changes);
          if (U)
            for (const Z of U)
              T.push(Z), Z.kind === "deleted" || Z.kind === "directory_deleted" ? k.delete(Z.path) : (Z.kind === "added" || Z.kind === "modified") && k.add(Z.path);
        }
      }
    }
    const A = Cf(b, T);
    if (A.files.size === 0)
      return _ ? $i(h, E, _, y) : null;
    const R = n2(h, m, A, k), I = Du(
      R,
      E,
      E.pull.allowCustomFilePath,
      y
    );
    if (!I)
      return _ ? $i(h, E, _, y) : null;
    Lt(x.signal);
    const K = await t.readWorkspaceFile(h.runId, I.path);
    if (Lt(x.signal), !K)
      return _ ? $i(
        h,
        E,
        _,
        y,
        I
      ) : null;
    const q = xu(K.text, {
      source: h,
      path: I.path,
      pathSource: I.pathSource,
      sha256: K.sha256
    });
    return _ ? {
      ...q,
      incomplete: !0,
      incompleteReason: _
    } : q;
  }
  async function v(h, x) {
    return h.source.kind === "running" ? await d(h.source, h, x) : await u(h.source, h, x);
  }
  return {
    resolveBase: l,
    resolveBaseWithReason: s,
    resolveCurrentChatBase: i,
    resolveCurrentChatBaseWithReason: a,
    getLastBaseScanReason: () => r,
    loadDocument: v
  };
}
function l2() {
  try {
    return typeof window < "u" ? window.SillyTavern?.getContext?.() ?? null : null;
  } catch {
    return null;
  }
}
const a2 = "ttPersistReaderRecallInterceptor", Nu = 1500, Mr = /* @__PURE__ */ new Set(["normal", "regenerate", "swipe"]), Pi = 2e3;
let Fu = 0;
function i2() {
  return Fu += 1, `gen_${Date.now()}_${Fu}`;
}
function qs(e) {
  return !!(e.enabled && (e.window.enabled || e.push.enabled));
}
function o2(e) {
  return e.push.enabled ? Math.max(500, e.push.timeoutMs || 4e3) : Math.min(
    Nu,
    Math.max(500, e.push.timeoutMs || Nu)
  );
}
function Oi(e) {
  if (e == null || e === "")
    return "normal";
  if (typeof e != "string")
    return "unknown";
  const t = e.trim().toLowerCase();
  return !t || t === "normal" ? "normal" : t === "regenerate" ? "regenerate" : t === "swipe" ? "swipe" : t === "continue" ? "continue" : t === "quiet" ? "quiet" : t === "impersonate" ? "impersonate" : "unknown";
}
function c2(e, t) {
  const n = e.replace(/\r\n?/g, `
`).trim();
  if (!n || t <= 0) return "";
  if (n.length <= t) return n;
  const r = Array.from(n);
  return r.length <= t ? n : r.slice(0, t).join("").trimEnd();
}
function Di(e, t) {
  if (!Array.isArray(e) || e.length === 0) return "";
  for (let n = e.length - 1; n >= 0; n--) {
    const r = e[n];
    if (!r || r.is_user !== !0 || r.is_system === !0 || typeof r.mes != "string") continue;
    const s = r.mes.trim();
    if (s)
      return c2(s, t);
  }
  return "";
}
function u2(e) {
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
  const r = Sa(n);
  return {
    originalLastIndex: t,
    originalLastRunId: r?.runId ?? null,
    originalLastStateId: r?.stateId ?? null
  };
}
async function d2(e) {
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
function f2() {
  if (typeof window > "u") return;
  const e = Ss();
  window[a2] = (t, n, r, s) => e.onGenerateInterceptor(t, n, r, s);
}
function p2(e) {
  const { host: t, runtime: n, onChatChanged: r, onMessagesMutated: s } = e, l = e.getContext ?? l2, a = Ss();
  let i = null, o = 0, u = !1;
  function d(m) {
    return m ? !m.frame.dryRun && !m.frame.agentResume && Mr.has(m.frame.type) : !1;
  }
  function v(m) {
    (!m || i === m) && a.setFrozenExtra(null);
  }
  function h() {
    i && (i.controller.abort(), i = null), o = 0, a.setFrozenExtra(null);
  }
  function x(m, b, p) {
    h();
    const _ = n.getSettings(), T = performance.now() + o2(_), k = l(), A = Oi(m), R = !!p || !!b?.dryRun, I = !!b?.agentResume, K = u2(k?.chat), q = new AbortController(), G = Math.max(_.push.userMaxChars || 400, Pi), $ = Di(k?.chat, G), U = {
      id: i2(),
      stableChatId: "",
      type: A,
      dryRun: R,
      agentResume: I,
      eligible: !1,
      signal: q.signal,
      startedAt: Date.now(),
      originalLastIndex: K.originalLastIndex,
      originalLastRunId: K.originalLastRunId,
      originalLastStateId: K.originalLastStateId,
      latestUserMessage: $,
      prewarmDeadline: T
    }, Z = qs(_) && !R && !I && Mr.has(A) && !k?.groupId, ne = (async () => {
      if (!Z || u || q.signal.aborted) {
        U.eligible = !1;
        return;
      }
      const [re, ce] = await Promise.all([
        d2(t),
        typeof t.getCurrentChatKey == "function" ? t.getCurrentChatKey().catch(() => ({ chatRef: null, stableChatId: null, handle: null })) : Promise.resolve({ chatRef: null, stableChatId: null, handle: null })
      ]);
      if (u || q.signal.aborted) {
        U.eligible = !1;
        return;
      }
      const B = !!l()?.groupId || ce.chatRef?.kind === "group", O = ce.stableChatId ?? "";
      U.stableChatId = O;
      const W = n.getSettings();
      U.eligible = !!(qs(W) && re && !B && O.length > 0 && !U.dryRun && !U.agentResume && Mr.has(U.type));
    })().catch(() => {
      U.eligible = !1;
    }), ge = {
      frame: U,
      controller: q,
      readyPromise: ne,
      prewarmPromise: null
    };
    return i = ge, ge;
  }
  function y(m) {
    if (m.prewarmPromise)
      return m.prewarmPromise;
    const b = (async () => {
      if (await m.readyPromise, u || m.controller.signal.aborted || i !== m)
        return null;
      if (!m.frame.eligible)
        return v(m), null;
      const p = await n.prewarm(m.frame);
      return u || m.controller.signal.aborted || i !== m ? null : (a.setFrozenExtra(p ? Yo(p) : null), p);
    })().catch(() => (v(m), null));
    return m.prewarmPromise = b, b;
  }
  a.onGenerateInterceptor = async (m, b, p, _) => {
    if (u) return;
    const T = n.getSettings();
    if (!qs(T)) {
      d(i) || v(i);
      return;
    }
    if (o > 0)
      return;
    const k = Oi(_);
    if (!Mr.has(k)) {
      d(i) || v(i);
      return;
    }
    const A = l(), R = Array.isArray(A?.chat) ? A.chat : Array.isArray(m) ? m : [], I = Math.max(T.push.userMaxChars || 400, Pi), K = Di(R, I);
    let q = i;
    if (q || (q = x(_, void 0, !1)), q.frame.latestUserMessage = K, q.frame.dryRun || q.frame.agentResume || !Mr.has(q.frame.type)) {
      v(q);
      return;
    }
    await y(q);
  }, f2();
  const E = t.subscribeRecallEvents?.({
    onGenerationStarted: async (m, b, p) => {
      if (u) return;
      if (!qs(n.getSettings())) {
        h();
        return;
      }
      const _ = Oi(m), T = !!p || !!b?.dryRun, k = !!b?.agentResume;
      if (!(!T && !k && Mr.has(_))) {
        if (d(i)) {
          o += 1;
          return;
        }
        await x(m, b, p).readyPromise;
        return;
      }
      await x(m, b, p).readyPromise;
    },
    onGenerationAfterCommands: () => {
    },
    onGenerateAfterData: async (m, b) => {
      if (u) return;
      if (!qs(n.getSettings())) {
        a.setFrozenExtra(null);
        return;
      }
      if (o > 0)
        return;
      const p = i;
      if (!p) {
        b && a.setFrozenExtra(null);
        return;
      }
      if (b) {
        if (d(p))
          return;
        v(p);
        return;
      }
      if (p.frame.dryRun || p.frame.agentResume || !Mr.has(p.frame.type)) {
        v(p);
        return;
      }
      if (p.prewarmPromise) {
        await p.prewarmPromise;
        return;
      }
      const _ = l(), T = n.getSettings(), k = Math.max(T.push.userMaxChars || 400, Pi);
      p.frame.latestUserMessage = Di(_?.chat, k), p.frame.latePrewarm = !0, await y(p);
    },
    onGenerationEnded: () => {
      if (!u) {
        if (o > 0) {
          o -= 1;
          return;
        }
        i = null, a.setFrozenExtra(null);
      }
    },
    onGenerationStopped: () => {
      if (!u) {
        if (o > 0) {
          o -= 1;
          return;
        }
        h();
      }
    },
    onChatChanged: () => {
      u || (h(), r?.());
    },
    onMessageReceived: () => {
      u || s?.();
    },
    onMessageSwiped: () => {
      u || s?.();
    },
    onMessageDeleted: () => {
      u || s?.();
    },
    onMessageUpdated: () => {
      u || s?.();
    }
  }) ?? (() => {
  });
  function L() {
    u || (u = !0, h(), E(), a.onGenerateInterceptor = () => {
    });
  }
  return {
    dispose: L
  };
}
const Uu = "tt-persist-reader", Bu = "recall-config-v1", Hu = "settings", h2 = 120, zu = 200;
function m2(e) {
  const t = (e instanceof Error ? e.message : typeof e == "string" ? e : "").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim(), n = t ? `Failed to save recall settings: ${t}` : "Failed to save recall settings";
  return n.length > zu ? `${n.slice(0, zu - 1)}…` : n;
}
function g2(e) {
  const t = { ...e };
  for (const n of ["window", "push", "pull", "embedding", "rerank"]) {
    const r = e[n];
    r && typeof r == "object" && (t[n] = { ...r });
  }
  return t;
}
function Ku(e) {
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
function qu(e, t) {
  e.schemaVersion = t.schemaVersion, e.enabled = t.enabled, e.pathMode = t.pathMode, e.manualPath = t.manualPath, e.credentialStorage = t.credentialStorage, Object.assign(e.window, t.window), Object.assign(e.push, t.push), Object.assign(e.pull, t.pull), Object.assign(e.embedding, t.embedding), Object.assign(e.rerank, t.rerank);
}
function v2(e, t) {
  const n = /* @__PURE__ */ xl(Ku(Vo));
  let r = null, s = 0, l = 0, a = null, i = !1, o = null, u = [], d = !1, v = !1, h = [];
  function x(G) {
    if (o !== G) {
      o = G;
      try {
        t?.onPersistStateChange?.(o);
      } catch {
      }
    }
  }
  function y() {
    return Fr(Ku(n));
  }
  function E() {
    return o;
  }
  function L() {
    return r !== null || s > l;
  }
  function m(G) {
    if (u.length === 0) return;
    const $ = [];
    for (const U of u)
      U.targetRev <= G ? U.resolve() : $.push(U);
    u = $;
  }
  function b(G) {
    return l >= G ? Promise.resolve() : new Promise(($) => {
      u.push({ targetRev: G, resolve: $ });
    });
  }
  async function p(G) {
    const $ = e();
    if (!$?.setJson)
      return { ok: !0 };
    try {
      return await $.setJson({
        namespace: Uu,
        table: Bu,
        key: Hu,
        value: G
      }), { ok: !0 };
    } catch (U) {
      return console.warn("[Persist Reader] Failed to persist recall settings to api.extension.store.", U), { ok: !1, error: m2(U) };
    }
  }
  function _(G = !1) {
    return a ? (i = !0, a) : (a = (async () => {
      let U = G;
      try {
        for (; ; ) {
          r !== null && (clearTimeout(r), r = null), i = !1;
          const Z = s;
          if (!U && Z <= l) {
            m(l);
            break;
          }
          U = !1;
          const ne = y(), ge = await p(ne);
          if (ge.ok ? (l = Math.max(l, Z), x(null)) : x(ge.error), m(Z), !(i && s > l))
            break;
        }
      } finally {
        a = null, i && s > l && _();
      }
    })(), a);
  }
  function T(G) {
    const $ = b(G);
    return d || (r !== null && clearTimeout(r), r = setTimeout(() => {
      r = null, _();
    }, h2)), $;
  }
  async function k() {
    d = !0, r !== null && (clearTimeout(r), r = null);
    let G = null;
    const $ = e();
    try {
      if ($?.tryGetJson) {
        const ne = await $.tryGetJson({
          namespace: Uu,
          table: Bu,
          key: Hu
        });
        ne?.found && ne.value && typeof ne.value == "object" && (G = Fr(ne.value));
      }
    } catch (ne) {
      console.warn("[Persist Reader] Failed to load recall settings from api.extension.store.", ne);
    } finally {
      d = !1, v = !0;
    }
    const U = h;
    if (h = [], G) {
      let ne = G;
      for (const ge of U)
        ne = to(ne, ge.patch);
      qu(n, ne);
    }
    return (s > l || U.some((ne) => ne.persist)) && (s <= l && (s += 1), T(s)), y();
  }
  function A(G, $) {
    const U = $?.persist !== !1;
    v || h.push({ patch: g2(G), persist: U });
    const Z = to(y(), G), ne = Fr(Z);
    qu(n, ne);
    const ge = y();
    if (!U)
      return { snapshot: ge, persistPromise: Promise.resolve() };
    s += 1;
    const re = T(s);
    return { snapshot: ge, persistPromise: re };
  }
  async function R(G) {
    const { persistPromise: $ } = A(G, { persist: !0 });
    return await $, y();
  }
  async function I() {
    if (r !== null && (clearTimeout(r), r = null), s > l || o !== null) {
      const G = s, $ = s > l ? b(G) : Promise.resolve(), U = _(!0);
      await Promise.all([$, U]);
      return;
    }
    a && await a;
  }
  async function K() {
    r !== null && (clearTimeout(r), r = null);
    const G = s;
    if (G > l) {
      const $ = b(G), U = _();
      await Promise.all([$, U]);
      return;
    }
    a && await a;
  }
  async function q() {
    await K(), r !== null && (clearTimeout(r), r = null);
  }
  return {
    state: n,
    getSnapshot: y,
    getSaveError: E,
    hasPendingChanges: L,
    load: k,
    applyPatch: A,
    update: R,
    retrySave: I,
    flush: K,
    dispose: q
  };
}
const Cn = "tt-persist-reader";
function Ar(e) {
  if (e?.status === 404) return !0;
  const n = String(e ?? "");
  return /\b404\b|os error 2|ENOENT|cannot find the file|找不到指定的文件|not[\s_-]?found|missing|does not exist|no such|blob.*empty|key.*not.*found/i.test(n);
}
function b2(e) {
  if (e == null) return null;
  if (typeof Blob < "u" && e instanceof Blob)
    return e;
  if (e instanceof Uint8Array) {
    const t = new Uint8Array(e.byteLength);
    return t.set(e), new Blob([t]);
  }
  return e instanceof ArrayBuffer ? new Blob([e]) : null;
}
const Wu = /* @__PURE__ */ new WeakMap();
function y2(e) {
  const t = Wu.get(e);
  if (t)
    return t;
  const n = {
    async tryGetJson({ table: r, key: s }) {
      const l = await e.tryGetJson({
        namespace: Cn,
        table: r,
        key: s
      });
      return l && typeof l == "object" && l.found ? { found: !0, value: l.value } : { found: !1 };
    },
    async setJson({ table: r, key: s, value: l }) {
      await e.setJson({
        namespace: Cn,
        table: r,
        key: s,
        value: l
      });
    },
    async deleteJson({ table: r, key: s }) {
      if (e.deleteJson)
        try {
          await e.deleteJson({
            namespace: Cn,
            table: r,
            key: s
          });
        } catch (l) {
          if (!Ar(l))
            throw l;
        }
    },
    async listKeys({ table: r }) {
      if (!e.listKeys) return [];
      try {
        const s = await e.listKeys({
          namespace: Cn,
          table: r
        });
        return Array.isArray(s) ? s.map(String) : [];
      } catch (s) {
        if (Ar(s))
          return [];
        throw s;
      }
    },
    async getBlob({ table: r, key: s }) {
      if (!e.getBlob) return null;
      try {
        const l = await e.getBlob({
          namespace: Cn,
          table: r,
          key: s
        });
        return b2(l);
      } catch (l) {
        if (Ar(l))
          return null;
        throw l;
      }
    },
    async setBlob({ table: r, key: s, data: l }) {
      if (!e.setBlob)
        throw new Error("Extension store does not support setBlob");
      await e.setBlob({
        namespace: Cn,
        table: r,
        key: s,
        data: l
      });
    },
    async deleteBlob({ table: r, key: s }) {
      if (e.deleteBlob)
        try {
          await e.deleteBlob({
            namespace: Cn,
            table: r,
            key: s
          });
        } catch (l) {
          if (!Ar(l))
            throw l;
        }
    },
    async listBlobKeys({ table: r }) {
      if (!e.listBlobKeys) return [];
      try {
        const s = await e.listBlobKeys({
          namespace: Cn,
          table: r
        });
        return Array.isArray(s) ? s.map(String) : [];
      } catch (s) {
        if (Ar(s))
          return [];
        throw s;
      }
    },
    async listTables() {
      if (!e.listTables) return [];
      try {
        const r = await e.listTables({
          namespace: Cn
        });
        return Array.isArray(r) ? r.map(String) : [];
      } catch (r) {
        if (Ar(r))
          return [];
        throw r;
      }
    },
    async deleteTable({ table: r }) {
      if (e.deleteTable)
        try {
          await e.deleteTable({
            namespace: Cn,
            table: r
          });
        } catch (s) {
          if (!Ar(s))
            throw s;
        }
    }
  };
  return Wu.set(e, n), n;
}
const np = "tt-persist-reader", rp = "search_summaries", sp = `extension/${np}:${rp}`, lp = 42e3, w2 = /* @__PURE__ */ new Set([
  "queries",
  "topK",
  "excludeRecentLines",
  "contextLines",
  "filePath"
]), x2 = {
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
      minimum: F.pullTopK.min,
      maximum: F.pullTopK.max,
      description: `Maximum number of hits to return per query (${F.pullTopK.min}-${F.pullTopK.max}).`
    },
    excludeRecentLines: {
      type: "integer",
      minimum: F.excludeRecentLines.min,
      maximum: F.excludeRecentLines.max,
      description: `Number of most recent logical summary lines to exclude from search results (${F.excludeRecentLines.min}-${F.excludeRecentLines.max}).`
    },
    contextLines: {
      type: "integer",
      minimum: F.contextLines.min,
      maximum: F.contextLines.max,
      description: `Number of neighboring summary lines to include before and after each hit (${F.contextLines.min}-${F.contextLines.max}).`
    },
    filePath: {
      type: "string",
      minLength: 1,
      description: "Optional persist/ summary file path override (only honored when custom file paths are enabled in settings)."
    }
  }
};
let Vu = 0;
function k2() {
  return Vu += 1, `pull_${Date.now()}_${Vu}`;
}
function fr(e) {
  return {
    ok: !1,
    filePath: null,
    hits: [],
    partial: !1,
    reasons: [e],
    renderedText: ""
  };
}
function _2(e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    return { ok: !1, reason: "invalid_arguments" };
  const t = e;
  for (const i of Object.keys(t))
    if (!w2.has(i))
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
  let r;
  if (t.topK !== void 0) {
    if (typeof t.topK != "number" || !Number.isInteger(t.topK) || t.topK < F.pullTopK.min || t.topK > F.pullTopK.max)
      return { ok: !1, reason: "invalid_top_k" };
    r = t.topK;
  }
  let s;
  if (t.excludeRecentLines !== void 0) {
    if (typeof t.excludeRecentLines != "number" || !Number.isInteger(t.excludeRecentLines) || t.excludeRecentLines < F.excludeRecentLines.min || t.excludeRecentLines > F.excludeRecentLines.max)
      return { ok: !1, reason: "invalid_exclude_recent_lines" };
    s = t.excludeRecentLines;
  }
  let l;
  if (t.contextLines !== void 0) {
    if (typeof t.contextLines != "number" || !Number.isInteger(t.contextLines) || t.contextLines < F.contextLines.min || t.contextLines > F.contextLines.max)
      return { ok: !1, reason: "invalid_context_lines" };
    l = t.contextLines;
  }
  let a;
  if (t.filePath !== void 0) {
    if (typeof t.filePath != "string" || !t.filePath.trim())
      return { ok: !1, reason: "invalid_file_path" };
    const i = Nn(t.filePath);
    if (!i)
      return { ok: !1, reason: "invalid_file_path" };
    a = i;
  }
  return {
    ok: !0,
    value: {
      queries: n,
      topK: r,
      excludeRecentLines: s,
      contextLines: l,
      filePath: a
    }
  };
}
function S2(e, t = lp) {
  return async (n, r) => {
    if (!r || typeof r != "object" || r.target?.kind !== "chat")
      return fr("unsupported_context");
    const s = typeof r.runId == "string" ? r.runId.trim() : "";
    if (!s)
      return fr("missing_run_id");
    const l = e.getSettings();
    if (!l.enabled || !l.pull.enabled)
      return fr("pull_disabled");
    const a = _2(n);
    if (!a.ok)
      return fr(a.reason);
    if (r.signal?.aborted)
      return fr("cancelled");
    const i = typeof r.target?.stableChatId == "string" && r.target.stableChatId.trim() ? r.target.stableChatId.trim() : typeof r.stableChatId == "string" && r.stableChatId.trim() ? r.stableChatId.trim() : "", o = typeof r.invocationId == "string" && r.invocationId.trim() ? r.invocationId.trim() : "root", u = new AbortController();
    let d = !1;
    const v = () => {
      u.abort(new Error("cancelled"));
    };
    r.signal && r.signal.addEventListener("abort", v, { once: !0 });
    const h = setTimeout(() => {
      d = !0, u.abort(new Error("timeout"));
    }, t);
    try {
      const x = {
        kind: "running",
        stableChatId: i,
        runId: s,
        invocationId: o
      }, y = {
        id: k2(),
        source: x,
        signal: u.signal,
        deadline: performance.now() + t,
        configRevision: e.getConfigRevision(),
        cacheEpoch: 0
      }, E = a.value.excludeRecentLines ?? l.pull.excludeRecentLines, L = Math.max(
        F.excludeRecentLines.min,
        Math.min(F.excludeRecentLines.max, E)
      ), m = {
        mode: "pull",
        queries: a.value.queries,
        topK: a.value.topK ?? l.pull.topK,
        excludeRecentLines: L,
        contextLines: a.value.contextLines ?? l.pull.contextLines,
        maxTotalHits: l.pull.maxTotalHits,
        maxTotalChars: l.pull.maxTotalChars,
        filePath: a.value.filePath
      }, b = await e.search(m, y), p = [
        .../* @__PURE__ */ new Set([
          ...Array.isArray(b.reasons) ? b.reasons : [],
          ...Array.isArray(b.trace?.reasons) ? b.trace.reasons : []
        ])
      ], _ = !!b.partial || p.includes("events-truncated") || p.includes("events-read-failed");
      return {
        ok: b.trace.status === "ok" || b.trace.status === "empty" || b.trace.status === "partial",
        filePath: b.trace.filePath || null,
        hits: b.hits.map((k) => ({
          lineNo: k.lineNo,
          ordinal: k.ordinal,
          matchedQueries: [...k.matchedQueries]
        })),
        partial: _,
        reasons: p,
        renderedText: typeof b.renderedText == "string" ? b.renderedText : ""
      };
    } catch {
      return r.signal?.aborted ? fr("cancelled") : d || u.signal.aborted ? fr("timeout") : fr("search_failed");
    } finally {
      clearTimeout(h), r.signal && r.signal.removeEventListener("abort", v);
    }
  };
}
async function T2(e) {
  if (typeof e.list != "function") return !1;
  try {
    const t = await e.list({ context: "chat" });
    return (Array.isArray(t) ? t : Array.isArray(t?.tools) ? t.tools : []).some((r) => r?.id === sp);
  } catch {
    return !1;
  }
}
async function C2(e) {
  const { toolsApi: t, runtime: n, deadlineMs: r = lp } = e, s = Ss();
  if (s.executeSearchTool = S2(n, r), !t || typeof t.register != "function")
    return { registered: !1 };
  const l = n.getSettings(), a = !!(l.enabled && l.pull.enabled);
  if (s.registeredToolsApis.has(t)) {
    const i = await lo(t, a);
    return a && !i ? (s.toolRegisteredState.set(t, !1), { registered: !1 }) : i ? (s.toolRegisteredState.set(t, !0), { registered: !0 }) : { registered: s.toolRegisteredState.get(t) ?? !0 };
  }
  try {
    return await t.register(
      {
        extensionId: np,
        name: rp,
        description: "Search past summary entries in the current chat persist/summaries.md workspace file using hybrid semantic and keyword retrieval.",
        inputSchema: x2,
        contexts: ["chat"],
        enabled: a,
        returnsImages: !1
      },
      (i, o) => s.executeSearchTool(i, o)
    ), s.registeredToolsApis.add(t), s.toolRegisteredState.set(t, !0), { registered: !0 };
  } catch (i) {
    if (await T2(t)) {
      s.registeredToolsApis.add(t);
      const o = await lo(t, a), u = !a || o;
      return s.toolRegisteredState.set(t, u), { registered: u };
    }
    return console.warn("[Persist Reader] Failed to register search_summaries tool:", i), { registered: !1 };
  }
}
async function lo(e, t) {
  if (!e || typeof e.setEnabled != "function")
    return !1;
  try {
    return await e.setEnabled(sp, t), !0;
  } catch (n) {
    return console.warn("[Persist Reader] Failed to toggle search_summaries tool state:", n), !1;
  }
}
const ju = 240, E2 = 512;
class Rn extends Error {
  status;
  code;
  constructor(t, n, r) {
    super(t), this.name = "RecallTransportError", this.status = n, this.code = r ?? (typeof n == "number" && Number.isInteger(n) && n > 0 ? `http-${n}` : "network-error");
  }
}
function ds(e, t = []) {
  let n = String(e ?? "");
  for (const r of t) {
    const s = typeof r == "string" ? r.trim() : "";
    s.length >= 4 && (n = n.split(s).join("[REDACTED]"));
  }
  return n = n.replace(/authorization\s*:\s*[^\r\n,;]+/gi, "Authorization: [REDACTED]").replace(/\bbearer\s+[A-Za-z0-9._~+/=-]+/gi, "Bearer [REDACTED]").replace(/\b(api[_-]?key|token|secret)\s*[:=]\s*["']?[^\s"'&,;]+["']?/gi, "$1=[REDACTED]").replace(/\bsk-[A-Za-z0-9_-]{6,}\b/g, "sk-[REDACTED]").replace(/(https?:\/\/)([^/\s@]+)@/gi, "$1[REDACTED]@").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim(), n.length > ju && (n = `${n.slice(0, ju - 1)}…`), n;
}
function rs(e) {
  if (!e) return !1;
  if (typeof e == "string")
    return /timed?\s*out|timeout/i.test(e);
  if (typeof e == "object") {
    const t = e;
    if (t.name === "TimeoutError" || t.code === "timeout" || typeof t.message == "string" && /timed?\s*out|timeout/i.test(t.message)) return !0;
  }
  return !1;
}
function Ni(e = "Request aborted", t = "aborted") {
  const n = new Error(e);
  return n.name = "AbortError", n.code = t, n;
}
function Gu(e, t) {
  return t?.aborted ? !0 : !e || typeof e != "object" ? !1 : e.name === "AbortError";
}
function R2(e) {
  const t = e.trim().toLowerCase();
  return t === "localhost" || t === "127.0.0.1" || t === "[::1]" || t === "::1";
}
function I2(e, t, n) {
  if (!n || e.status !== 403) return !1;
  if (e.headers?.get?.("x-proxy-error") ?? "") return !0;
  const s = `${e.statusText || ""} ${t}`;
  return /proxy|not\s+allowed|forbidden\s+host|allowlist|whitelist|blocked\s+(?:host|url|target|by\s+proxy)|ssrf|private\s+(?:ip|network|address)|loopback/i.test(
    s
  );
}
function M2(e, t) {
  return t ? `/proxy/${encodeURIComponent(e)}` : e;
}
function A2(e) {
  const t = e.trim();
  if (!t)
    throw new Rn("Model endpoint is not configured", void 0, "invalid-endpoint");
  let n;
  try {
    n = new URL(t);
  } catch {
    throw new Rn("Model endpoint URL is invalid", void 0, "invalid-endpoint");
  }
  if (n.protocol !== "http:" && n.protocol !== "https:")
    throw new Rn(
      "Model endpoint must use http or https",
      void 0,
      "invalid-endpoint"
    );
  return n;
}
function L2(e) {
  const { credentials: t } = e;
  async function n(r, s, l) {
    if (l.aborted) {
      const m = rs(l.reason);
      throw Ni(
        m ? "Request timed out" : "Request aborted",
        m ? "timeout" : "aborted"
      );
    }
    const a = Cl(s.endpoint, r), i = A2(a), o = i.toString(), u = M2(o, s.useProxy), d = typeof s.ephemeralApiKey == "string" ? s.ephemeralApiKey.trim() : "", v = d ? null : await t.getApiKey(r), h = d || v || "", x = [h, d, v];
    if (!h && !R2(i.hostname))
      throw new Rn(
        "Model API key is not configured",
        void 0,
        "missing-credential"
      );
    const y = {
      "Content-Type": "application/json"
    };
    h && (y.Authorization = `Bearer ${h}`);
    const E = e.fetchImpl ?? globalThis.fetch;
    if (typeof E != "function")
      throw new Rn("Fetch API is unavailable", void 0, "network-error");
    let L;
    try {
      L = await E(u, {
        method: "POST",
        headers: y,
        body: JSON.stringify(s.body),
        credentials: "omit",
        signal: l
      });
    } catch (m) {
      if (Gu(m, l)) {
        const _ = rs(l.reason) || rs(m);
        throw Ni(
          _ ? "Request timed out" : "Request aborted",
          _ ? "timeout" : "aborted"
        );
      }
      if (rs(m))
        throw new Rn("Request timed out", void 0, "timeout");
      const b = m instanceof Error ? m.message : String(m ?? "Network error"), p = ds(b, x) || "Network request failed";
      throw new Rn(p, void 0, "network-error");
    }
    if (!L.ok) {
      let m = "";
      if (s.useProxy && L.status === 403)
        try {
          m = (await L.text()).slice(0, E2);
        } catch {
          m = "";
        }
      if (I2(L, m, s.useProxy))
        throw new Rn(
          "HTTP 403: Proxy blocked request",
          L.status,
          "proxy-blocked"
        );
      const p = ds(L.statusText || "", x) || "Request failed";
      throw new Rn(
        `HTTP ${L.status}: ${p}`,
        L.status,
        `http-${L.status}`
      );
    }
    try {
      return await L.json();
    } catch (m) {
      if (Gu(m, l)) {
        const b = rs(l.reason) || rs(m);
        throw Ni(
          b ? "Request timed out" : "Request aborted",
          b ? "timeout" : "aborted"
        );
      }
      throw new Rn(
        "Invalid JSON response from model endpoint",
        L.status,
        "invalid-response"
      );
    }
  }
  return {
    requestModel: n
  };
}
const $2 = "ttpr:open-recall-console", Yu = 3e4, P2 = 2e4;
function Xl() {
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
function Jl(e, t, n) {
  return Math.max(t, Math.min(n, Math.round(e)));
}
function O2(e) {
  if (!e || typeof e != "object") return;
  const t = e.code;
  if (typeof t == "string" && /^[a-z0-9-]{1,80}$/.test(t))
    return t;
}
let Qu = 0;
function D2() {
  return Qu += 1, `sandbox_${Date.now()}_${Qu}`;
}
function N2(e) {
  const { host: t, readerController: n, runtimeFactory: r = BR, fetchImpl: s } = e, l = () => t.getExtensionStore?.() ?? null, a = () => t.getAgentTools?.() ?? null, i = /* @__PURE__ */ oe(null), o = v2(l, {
    onPersistStateChange: (se) => {
      $ || (i.value = se);
    }
  }), u = KR(l, o.state.credentialStorage), d = L2({ credentials: u, fetchImpl: s }), v = s2({
    host: t,
    getSettings: () => o.getSnapshot()
  }), h = {
    resolveBase: (se) => v.resolveBase(se),
    resolveCurrentChatBase: () => v.resolveCurrentChatBase(),
    loadDocument: (se, me) => v.loadDocument(se, me),
    getStore: () => {
      const se = l();
      return se ? y2(se) : null;
    },
    requestModel: (se, me, we) => d.requestModel(se, me, we),
    hasCredential: (se) => u.has(se)
  }, x = r(h, o.getSnapshot()), y = /* @__PURE__ */ oe({ configured: !1, storage: "none" }), E = /* @__PURE__ */ oe({ configured: !1, storage: "none" }), L = /* @__PURE__ */ oe(!1), m = /* @__PURE__ */ oe(null), b = /* @__PURE__ */ oe(null), p = /* @__PURE__ */ oe("current-chat"), _ = /* @__PURE__ */ oe(null), T = /* @__PURE__ */ oe(!1), k = /* @__PURE__ */ oe(Xl()), A = /* @__PURE__ */ Wn([]), R = /* @__PURE__ */ oe(!1), I = /* @__PURE__ */ Wn(null), K = /* @__PURE__ */ oe(null), q = /* @__PURE__ */ oe(!1), G = /* @__PURE__ */ oe("unknown");
  let $ = !1, U = 0, Z = 0, ne = null, ge = !1, re = !1, ce = null, he = null, B = null, O = Promise.resolve(), W = 0;
  function Te(se) {
    W += 1, $ || (L.value = !0);
    const me = async () => {
      try {
        return await se();
      } finally {
        W = Math.max(0, W - 1), !$ && W === 0 && (L.value = !1);
      }
    }, we = O.then(me, me);
    return O = we.then(
      () => {
      },
      () => {
      }
    ), we;
  }
  function $e() {
    if ($) return;
    if (p.value === "all") {
      A.value = [...x.getTraces()];
      return;
    }
    const se = b.value;
    A.value = se ? [...x.getTraces(se)] : [];
  }
  const Ie = x.subscribeTraces($e);
  async function He() {
    if (typeof t.getCurrentChatKey != "function")
      return null;
    try {
      return (await t.getCurrentChatKey()).stableChatId ?? null;
    } catch {
      return null;
    }
  }
  async function Ke(se) {
    const me = await He();
    return $ || se !== U ? null : (b.value = me, $e(), me);
  }
  async function Ce(se) {
    const [me, we] = await Promise.all([
      u.getStatus("embedding"),
      u.getStatus("rerank")
    ]);
    $ || (y.value = me, E.value = we, se !== void 0 ? m.value = se || me.error || we.error || null : m.value = me.error || we.error || null);
  }
  async function ze() {
    if ($) return;
    ge = !0;
    const se = ++Z, me = U, we = x.getConfigRevision();
    ne = se, T.value = !0;
    try {
      const Ae = await h.resolveCurrentChatBase();
      if ($ || se !== Z || me !== U || we !== x.getConfigRevision())
        return;
      Ae?.stableChatId && b.value !== Ae.stableChatId && (b.value = Ae.stableChatId, $e());
      const Fe = await x.inspectIndex(Ae);
      if ($ || se !== Z || me !== U || we !== x.getConfigRevision())
        return;
      _.value = Fe;
    } catch {
      !$ && se === Z && me === U && we === x.getConfigRevision() && (_.value = null);
    } finally {
      !$ && ne === se && (ne = null, T.value = !1);
    }
  }
  async function M() {
    if ($) return;
    const se = YR({
      recordWindowExpansion: (we, Ae) => {
        x.recordWindowExpansion(we, Ae);
      }
    });
    G.value = se.registered ? se.mode : "unknown";
    const me = await C2({
      toolsApi: a(),
      runtime: x
    });
    $ || (q.value = me.registered);
  }
  async function P(se, me) {
    if ($) return;
    const we = se.enabled && se.pull.enabled, Ae = me.enabled && me.pull.enabled;
    if (we !== Ae || Ae && !q.value)
      if (q.value) {
        const Be = await lo(a(), Ae);
        !$ && Ae && !Be && (q.value = !1);
      } else
        await M();
    if ($) return;
    (me.enabled !== se.enabled || me.pathMode !== se.pathMode || me.manualPath !== se.manualPath || me.embedding.endpoint !== se.embedding.endpoint || me.embedding.model !== se.embedding.model || me.embedding.dimensions !== se.embedding.dimensions) && ze();
  }
  async function Y() {
    if ($) return;
    const se = await o.load();
    $ || (x.updateSettings(se), await Te(async () => {
      $ || (re || u.initStorageMode(se.credentialStorage), await Ce());
    }), !$ && (await M(), !$ && (await Ke(U), !$ && (B?.dispose(), B = p2({
      host: t,
      runtime: x,
      onChatChanged: () => {
        if ($) return;
        const me = ge || T.value || _.value !== null;
        U += 1, Z += 1, ne = null, T.value = !1, _.value = null, ce && (ce.abort(), ce = null), k.value = Xl(), he && (he.abort(), he = null), R.value = !1, I.value = null, K.value = null, b.value = null, $e();
        const we = U;
        (async () => {
          const Ae = await Ke(we);
          $ || we !== U || me && Ae && await ze();
        })();
      },
      onMessagesMutated: () => {
        $ || (ge || _.value !== null || T.value) && ze();
      }
    }), $e()))));
  }
  async function ee(se) {
    if ($) return;
    const me = o.getSnapshot();
    if (se.credentialStorage !== void 0 && se.credentialStorage !== me.credentialStorage) {
      const Be = se.credentialStorage === "session" ? "session" : "extension-store", { credentialStorage: pt, ...kt } = se, Dt = Object.keys(kt).length > 0, { snapshot: It } = o.applyPatch(
        { ...kt, credentialStorage: Be },
        { persist: !1 }
      );
      x.updateSettings(It);
      const Nt = P(me, It);
      await Te(async () => {
        if ($) return;
        if (re = !0, u.getStorageMode() === Be) {
          const { persistPromise: Ft } = o.applyPatch(
            { credentialStorage: Be },
            { persist: !0 }
          );
          await Ce();
          return;
        }
        try {
          if (await u.switchStorageMode(Be), $) return;
          const Ft = u.getStorageMode(), { snapshot: Ut, persistPromise: fn } = o.applyPatch(
            { credentialStorage: Ft },
            { persist: !0 }
          );
          Ut.credentialStorage !== It.credentialStorage && x.updateSettings(Ut), await Ce(null);
        } catch (Ft) {
          if ($) return;
          const Ut = u.getStorageMode(), fn = ds(
            Ft instanceof Error ? Ft.message : String(Ft ?? "Failed to switch credential storage mode")
          ) || "Failed to switch credential storage mode", pn = Dt || o.hasPendingChanges(), { snapshot: Bt, persistPromise: Qt } = o.applyPatch(
            { credentialStorage: Ut },
            { persist: pn }
          );
          x.updateSettings(Bt), await Ce(fn);
        }
      }), await Nt;
      return;
    }
    const { snapshot: Ae, persistPromise: Fe } = o.applyPatch(se, {
      persist: !0
    });
    x.updateSettings(Ae), await P(me, Ae);
  }
  async function H() {
    $ || (await o.retrySave(), $ || (i.value = o.getSaveError()));
  }
  async function V(se, me) {
    $ || await Te(async () => {
      if ($) return;
      const we = await u.save(se, me);
      if ($) return;
      se === "embedding" ? y.value = we : E.value = we;
      const Ae = se === "embedding" ? E.value : y.value;
      m.value = we.error || Ae.error || null;
    });
  }
  async function J(se) {
    $ || await Te(async () => {
      if ($) return;
      const me = await u.clear(se);
      if ($) return;
      se === "embedding" ? y.value = me : E.value = me;
      const we = se === "embedding" ? E.value : y.value;
      m.value = me.error || we.error || null;
    });
  }
  async function ue(se, me) {
    const we = performance.now(), Ae = new AbortController(), Fe = setTimeout(() => Ae.abort(new Error("timeout")), P2);
    try {
      return await x.testModel(se, me, Ae.signal);
    } catch (Be) {
      const pt = ds(
        Be instanceof Error ? Be.message : String(Be ?? "Connection test failed"),
        [me?.ephemeralApiKey]
      ), kt = Ae.signal.aborted ? "timeout" : O2(Be) ?? "network-error";
      return {
        ok: !1,
        service: se,
        latencyMs: Math.max(0, Math.round(performance.now() - we)),
        resolvedUrl: "",
        errorMessage: pt || "Connection test failed",
        errorCode: kt
      };
    } finally {
      clearTimeout(Fe);
    }
  }
  function D() {
    ce?.abort();
  }
  async function z(se) {
    if ($) return;
    ge = !0;
    const me = U;
    ce?.abort();
    const we = new AbortController();
    ce = we, k.value = {
      ...Xl(),
      phase: "scanning"
    };
    try {
      const Ae = await h.resolveCurrentChatBase();
      if ($ || me !== U || ce !== we)
        return;
      if (we.signal.aborted) {
        k.value = { ...k.value, phase: "cancelled" };
        return;
      }
      if (!Ae) {
        const Be = v.getLastBaseScanReason();
        k.value = {
          ...Xl(),
          phase: "error",
          message: Be === "base-scan-truncated" ? "No committed persist state found within the recent 800-message scan window (base-scan-truncated)." : "No committed persist state found in the current chat."
        };
        return;
      }
      const Fe = await x.rebuild(
        Ae,
        we.signal,
        (Be) => {
          !$ && ce === we && me === U && (k.value = { ...Be });
        },
        se
      );
      !$ && ce === we && me === U && (_.value = Fe, Ae.stableChatId && b.value !== Ae.stableChatId && (b.value = Ae.stableChatId, $e()), k.value.phase !== "done" && k.value.phase !== "cancelled" && (k.value = { ...k.value, phase: "done" }));
    } catch (Ae) {
      if ($ || ce !== we || me !== U) return;
      if (we.signal.aborted)
        k.value = { ...k.value, phase: "cancelled" };
      else {
        const Fe = ds(
          Ae instanceof Error ? Ae.message : String(Ae ?? "Rebuild failed")
        );
        k.value = {
          ...k.value,
          phase: "error",
          message: Fe || "Rebuild failed"
        };
      }
    } finally {
      ce === we && (ce = null);
    }
  }
  async function Q(se) {
    if ($) return;
    const me = U, we = x.getConfigRevision(), Ae = wl(
      o.getSnapshot().embedding
    );
    se !== "old-models" && D();
    let Fe;
    if (se === "current-chat" || se === "old-models") {
      const Be = await He();
      if ($ || me !== U || se === "old-models" && we !== x.getConfigRevision() || !Be) return;
      Fe = Be;
    }
    if (se === "old-models") {
      const Be = wl(x.getSettings().embedding);
      if ($ || me !== U || we !== x.getConfigRevision() || Be !== Ae)
        return;
    }
    await x.clearCache(se, Fe), !$ && me === U && we === x.getConfigRevision() && await ze();
  }
  function pe() {
    he?.abort();
  }
  async function ve(se) {
    if ($) return null;
    const me = U;
    he?.abort();
    const we = new AbortController();
    he = we, R.value = !0, K.value = null;
    const Ae = setTimeout(() => we.abort(), Yu);
    try {
      const Fe = se.queries.map((gt) => typeof gt == "string" ? gt.trim() : "").filter((gt) => gt.length > 0).slice(0, 6);
      if (Fe.length === 0)
        return !$ && me === U && he === we && (I.value = null, K.value = "Please provide at least one search query."), null;
      const Be = await h.resolveCurrentChatBase();
      if ($ || he !== we || me !== U) return null;
      if (!Be) {
        const gt = v.getLastBaseScanReason();
        return I.value = null, K.value = gt === "base-scan-truncated" ? "No committed persist state found within the recent 800-message scan window (base-scan-truncated)." : "No committed persist state found in the current chat.", null;
      }
      const pt = o.getSnapshot(), kt = typeof se.topK == "number" && Number.isFinite(se.topK) ? se.topK : pt.pull.topK, Dt = Jl(
        kt,
        F.sandboxTopK.min,
        F.sandboxTopK.max
      ), It = typeof se.excludeRecentLines == "number" && Number.isFinite(se.excludeRecentLines) ? se.excludeRecentLines : pt.pull.excludeRecentLines, Nt = Jl(
        It,
        F.excludeRecentLines.min,
        F.excludeRecentLines.max
      ), _r = typeof se.contextLines == "number" && Number.isFinite(se.contextLines) ? se.contextLines : pt.pull.contextLines, Ft = Jl(
        _r,
        F.contextLines.min,
        F.contextLines.max
      ), Ut = typeof se.maxTotalHits == "number" && Number.isFinite(se.maxTotalHits) ? se.maxTotalHits : Math.max(pt.pull.maxTotalHits, Dt), fn = Jl(
        Ut,
        F.maxTotalHits.min,
        F.maxTotalHits.max
      );
      let pn;
      if (se.rerankEnabled !== void 0 || se.rerankThreshold !== void 0) {
        let gt;
        se.rerankThreshold === null ? gt = null : typeof se.rerankThreshold == "number" && Number.isFinite(se.rerankThreshold) && (gt = Math.max(
          F.rerankThreshold.min,
          Math.min(F.rerankThreshold.max, se.rerankThreshold)
        )), pn = {
          enabled: se.rerankEnabled,
          threshold: gt
        };
      }
      const Bt = {
        id: D2(),
        source: Be,
        signal: we.signal,
        deadline: performance.now() + Yu,
        configRevision: x.getConfigRevision(),
        cacheEpoch: 0
      }, Qt = {
        mode: "sandbox",
        queries: Fe,
        topK: Dt,
        excludeRecentLines: Nt,
        contextLines: Ft,
        maxTotalHits: fn,
        maxTotalChars: pt.pull.maxTotalChars,
        filePath: se.filePath?.trim() || void 0,
        rerankOverride: pn
      }, hn = await x.search(Qt, Bt);
      return $ || he !== we || me !== U ? null : (I.value = hn, hn);
    } catch (Fe) {
      return $ || he !== we || me !== U || (we.signal.aborted ? K.value = "Search cancelled." : K.value = ds(Fe instanceof Error ? Fe.message : String(Fe ?? "Search failed")) || "Search failed."), null;
    } finally {
      clearTimeout(Ae), he === we && (he = null, !$ && me === U && (R.value = !1));
    }
  }
  function Ee(se) {
    $ || (p.value = se === "all" ? "all" : "current-chat", $e());
  }
  function Pe(se) {
    if ($) return;
    (se ?? p.value) === "all" ? x.clearTraces() : b.value && x.clearTraces(b.value), $e();
  }
  async function Ne() {
    if ($) return;
    ge = !0;
    const se = n.open();
    typeof window < "u" && window.dispatchEvent(new CustomEvent($2)), await se, ze();
  }
  async function qe() {
    await o.flush();
  }
  function Ge() {
    $ || ($ = !0, U += 1, Z += 1, ne = null, T.value = !1, ce?.abort(), ce = null, he?.abort(), he = null, Ie(), B?.dispose(), B = null, VR(), x.dispose(), u.dispose(), o.dispose());
  }
  return {
    ui: {
      settings: o.state,
      embeddingCredential: y,
      rerankCredential: E,
      credentialBusy: L,
      credentialError: m,
      settingsSaveError: i,
      currentChatId: b,
      traceScope: p,
      indexStats: _,
      indexStatsLoading: T,
      rebuildProgress: k,
      traces: A,
      sandboxRunning: R,
      sandboxResult: I,
      sandboxError: K,
      toolRegistered: q,
      macroEngineMode: G,
      updateSettings: ee,
      retrySaveSettings: H,
      saveCredential: V,
      clearCredential: J,
      testModel: ue,
      refreshIndexStats: ze,
      startRebuild: z,
      cancelRebuild: D,
      clearVectorCache: Q,
      runSandboxSearch: ve,
      cancelSandboxSearch: pe,
      setTraceScope: Ee,
      clearTraces: Pe,
      openConsole: Ne
    },
    runtime: x,
    initialize: Y,
    ensureHostBindings: M,
    flush: qe,
    dispose: Ge
  };
}
class F2 {
  counters = { history: 0, selection: 0, running: 0 };
  chatEpoch = 0;
  disposed = !1;
  get active() {
    return !this.disposed;
  }
  begin(t) {
    const n = ++this.counters[t], r = this.chatEpoch;
    return () => !this.disposed && r === this.chatEpoch && n === this.counters[t];
  }
  changeChat() {
    return ++this.chatEpoch;
  }
  dispose() {
    this.disposed = !0;
  }
}
class Ws {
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
      const r = this.map.keys().next().value;
      if (r === void 0) break;
      this.map.delete(r);
    }
  }
  delete(t) {
    return this.map.delete(t);
  }
  deleteWhere(t) {
    for (const [n, r] of this.map)
      t(n, r) && this.map.delete(n);
  }
  clear() {
    this.map.clear();
  }
  get size() {
    return this.map.size;
  }
}
const U2 = [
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
function Xu() {
  return {
    runStates: /* @__PURE__ */ new Map(),
    pendingCommits: /* @__PURE__ */ new Map(),
    events: new Ws(80),
    files: new Ws(120),
    hashes: new Ws(120),
    manifests: new Ws(40),
    snapshots: new Ws(16),
    snapshotInflight: /* @__PURE__ */ new Map(),
    artifacts: /* @__PURE__ */ new Map(),
    manualPaths: /* @__PURE__ */ new Map(),
    renderedChunks: /* @__PURE__ */ new WeakMap()
  };
}
function pr(e) {
  return { status: e, basePresence: "unknown", targetPresence: "unknown", baseFile: null, targetFile: null, result: null };
}
function B2(e, t) {
  let n = e.lastIndexOf("/");
  for (; n > 7; )
    t.add(e.slice(0, n)), n = e.lastIndexOf("/", n - 1);
}
function Ju(e) {
  const t = e.filter((r) => !r.deletedInTarget), n = /* @__PURE__ */ new Set();
  for (const r of t)
    B2(r.path, n);
  return t.filter((r) => !n.has(r.path));
}
function H2(e, t, n, r = !1) {
  const s = /* @__PURE__ */ new Map(), l = [];
  for (const v of Ju(e))
    s.has(v.path) || (s.set(v.path, v), l.push(v));
  for (const v of Ju(t))
    s.has(v.path) || (s.set(v.path, v), l.push(v));
  const a = l.filter((v) => {
    const h = n ? n.get(v.path) ?? "unknown" : v.changeKind;
    return r ? h !== "unchanged" : !0;
  }), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new WeakMap();
  function u(v, h, x) {
    const y = `directory:${x}`;
    let E = v.get(y);
    return E || (E = {
      path: h,
      name: x,
      kind: "directory",
      children: [],
      changedDescendants: 0
    }, v.set(y, E)), E;
  }
  for (const v of a) {
    const x = (v.path.startsWith("persist/") ? v.path.slice(8) : v.path).split("/");
    let y = i, E = "persist";
    for (let L = 0; L < x.length; L++) {
      const m = x[L];
      if (E = `${E}/${m}`, L === x.length - 1) {
        const p = n ? n.get(v.path) ?? "unknown" : v.changeKind;
        y.set(`file:${m}`, {
          path: v.path,
          name: m,
          kind: "file",
          children: [],
          entry: v,
          diffKind: p,
          changedDescendants: p !== "unchanged" ? 1 : 0
        });
      } else {
        const p = u(y, E, m);
        let _ = o.get(p);
        _ || (_ = /* @__PURE__ */ new Map(), o.set(p, _)), y = _;
      }
    }
  }
  function d(v) {
    const h = [...v.values()];
    for (const x of h)
      if (x.kind === "directory") {
        const y = o.get(x);
        x.children = y ? d(y) : [], x.changedDescendants = x.children.reduce((E, L) => E + L.changedDescendants, 0);
      }
    return h.sort((x, y) => x.kind !== y.kind ? x.kind === "directory" ? -1 : 1 : x.name.localeCompare(y.name)), h;
  }
  return d(i);
}
function Zl(e) {
  return e instanceof Error ? e.message : String(e);
}
const Fi = 24, z2 = 5;
function K2(e, t) {
  return t ? `stable:${t}` : e ? e.kind === "group" ? `group:${e.chatId}` : `char:${e.characterId}:${e.fileName}` : "none";
}
function q2(e, t) {
  const n = /* @__PURE__ */ oe(0), r = /* @__PURE__ */ oe(!1), s = /* @__PURE__ */ oe(e.isAvailable()), l = /* @__PURE__ */ oe(!1), a = /* @__PURE__ */ oe(!1), i = /* @__PURE__ */ oe(!1), o = /* @__PURE__ */ oe(!1), u = /* @__PURE__ */ oe(!1), d = /* @__PURE__ */ oe(!1), v = /* @__PURE__ */ oe(null), h = /* @__PURE__ */ oe(null), x = /* @__PURE__ */ oe(null), y = /* @__PURE__ */ oe("rendered"), E = /* @__PURE__ */ oe(t.state.defaultDiffLayout), L = /* @__PURE__ */ oe("content"), m = /* @__PURE__ */ oe(t.state.showChangedFilesOnly), b = /* @__PURE__ */ oe(t.state.showToc && e.getViewport().width > 1060), p = /* @__PURE__ */ Wn([]), _ = /* @__PURE__ */ oe(null), T = /* @__PURE__ */ oe(null), k = /* @__PURE__ */ oe(null), A = /* @__PURE__ */ oe(null), R = /* @__PURE__ */ Wn(null), I = /* @__PURE__ */ Wn(null), K = /* @__PURE__ */ Wn(null), q = /* @__PURE__ */ Wn(null), G = /* @__PURE__ */ oe(!1), $ = /* @__PURE__ */ oe(null), U = /* @__PURE__ */ Wn({ path: "", status: "idle" }), Z = /* @__PURE__ */ Wn(pr("idle")), ne = new F2(), { t: ge } = To();
  let re = Xu(), ce = 0, he = /* @__PURE__ */ new Set(), B = "", O = null, W = null, Te = null, $e = null, Ie = 0, He = null, Ke = null, Ce = 0, ze = 0, M = 0;
  const P = ye(() => Co(p.value)), Y = ye(() => {
    const j = [];
    for (const ae of p.value)
      for (const ie of ae.swipes)
        j.push(ie);
    return j;
  }), ee = ye(() => Ir(p.value, _.value)), H = ye(() => {
    const j = ee.value;
    return j ? ll(j, p.value, P.value) : null;
  }), V = ye(() => Ir(p.value, k.value)), J = ye(() => Ir(p.value, A.value)), ue = ye(() => p.value.some((j) => j.hasColdSwipes)), D = ye(() => {
    if (y.value === "diff" && I.value && K.value)
      return H2(
        I.value.files,
        K.value.files,
        q.value ?? void 0,
        m.value
      );
    const j = R.value;
    return j ? Xb(j.files, void 0, m.value) : [];
  });
  function z(j) {
    ne.active && (x.value = j, He !== null && clearTimeout(He), He = setTimeout(() => {
      x.value = null, He = null;
    }, 3200));
  }
  const Q = /* @__PURE__ */ oe("unknown"), pe = ye(() => Q.value), ve = ye(() => Ee(ee.value));
  function Ee(j) {
    if (!j) return { kind: "unavailable" };
    if (!j.baseStateId) return { kind: "root" };
    const ae = ll(j, p.value, P.value);
    return ae ? { kind: "found", version: ae } : { kind: o.value ? "not_loaded" : "unavailable" };
  }
  function Pe() {
    Ie++;
    const j = Te;
    if (Te = null, $e = null, j)
      try {
        Promise.resolve(j()).catch(() => {
        });
      } catch {
      }
  }
  function Ne() {
    I.value = null, K.value = null, q.value = null, Z.value = pr("idle");
  }
  function qe() {
    Ce++, ne.begin("selection"), G.value = !1, _.value = null, k.value = null, A.value = null, R.value = null, Ne(), $.value = null, U.value = { path: "", status: "idle" }, Q.value = "unknown", d.value = !1;
  }
  function Ge() {
    n.value = ne.changeChat(), Pe(), He !== null && clearTimeout(He), Ke !== null && clearTimeout(Ke), x.value = null, B = "", O = null, re = Xu(), W = null, ce = 0, he = /* @__PURE__ */ new Set(), u.value = !1, i.value = a.value = l.value = o.value = !1, p.value = [], T.value = null, qe(), h.value = v.value = null;
  }
  function Ve(j) {
    return re.artifacts.get(j) ?? { workspace: "unknown", snapshot: "unknown" };
  }
  function se(j, ae) {
    const ie = { ...Ve(j), ...ae };
    re.artifacts.set(j, ie), ee.value?.runId === j && (Q.value = ie.workspace);
  }
  function me(j) {
    const ae = encodeURIComponent(j) + ":";
    re.events.deleteWhere((ie) => ie.startsWith(ae)), re.files.deleteWhere((ie) => ie.startsWith(ae)), re.manifests.clear(), re.artifacts.delete(j), re.snapshots.delete(j), re.snapshotInflight.delete(j);
  }
  function we(j) {
    const ae = /* @__PURE__ */ new Set();
    for (const { runId: ie, stateId: ke } of j) {
      if (ae.has(ie)) continue;
      ae.add(ie);
      const _e = re.runStates.get(ie);
      _e && _e !== ke && me(ie), (re.pendingCommits.get(ie) === ke || _e !== ke) && re.pendingCommits.delete(ie), re.runStates.set(ie, ke);
    }
  }
  async function Ae(j, ae) {
    if (!ae()) return null;
    const ie = Ve(j);
    if (ie.snapshot === "missing" || ie.snapshot === "invalid") return null;
    const ke = re.snapshots.get(j);
    if (ke) return ke;
    const _e = re.snapshotInflight, Le = _e.get(j) ?? e.readWorkspaceFile(j, "input/persist_snapshot.json");
    _e.set(j, Le);
    try {
      const De = await Le;
      if (!ae()) return null;
      if (!De)
        return se(j, { snapshot: "missing", workspace: "suspected_slim" }), null;
      const Ue = Bo(De.text);
      return Ue.ok ? (se(j, { snapshot: "available", workspace: "available" }), re.snapshots.set(j, Ue.snapshot), Ue.snapshot) : (se(j, { snapshot: "invalid" }), null);
    } finally {
      _e.get(j) === Le && _e.delete(j);
    }
  }
  async function Fe(j, ae) {
    const ie = re.manifests.get(j.id);
    if (ie) return ie;
    const ke = await Ef(j, p.value, {
      readRunEvents: async (_e) => {
        if (!ae()) return { events: [], minSeq: null, maxSeq: null };
        const Le = encodeURIComponent(_e.runId) + ":" + _e.beforeSeq, De = re.events.get(Le);
        if (De) return De;
        const Ue = await e.readRunEvents(_e);
        return ae() && re.events.set(Le, Ue), Ue;
      },
      getCachedManifest: (_e) => ae() ? re.manifests.get(_e) : void 0,
      readWorkspaceFile: e.readWorkspaceFile,
      readSnapshot: (_e) => Ae(_e, ae)
    }, [...re.manualPaths.get(hr(j)) ?? []]);
    return ae() && re.manifests.set(j.id, Vs(ke)), ke;
  }
  async function Be(j, ae, ie, ke, _e) {
    const Le = ae.byPath.get(ie);
    if (Le?.deletedInTarget) return null;
    const De = hr(j) + ":" + ie, Ue = re.pendingCommits.get(j.runId);
    if (ae.stateMismatch || Ue && Ue !== j.stateId) {
      const dt = Le?.sha256;
      return dt ? re.hashes.get(JSON.stringify([dt, ie])) ?? "unavailable" : "unavailable";
    }
    const ut = re.files.get(De);
    if (ut) return ut;
    const Mt = Ve(j.runId).workspace;
    if (!_e && (Mt === "suspected_slim" || Mt === "unavailable" || Le?.source === "events"))
      return "unavailable";
    const tt = await e.readWorkspaceFile(j.runId, ie);
    if (!ke()) return null;
    if (tt)
      se(j.runId, { workspace: "available" }), re.files.set(De, tt), tt.sha256 && re.hashes.set(JSON.stringify([tt.sha256, ie]), tt);
    else if (Le && Le.source !== "events")
      return se(j.runId, { workspace: "unavailable" }), "unavailable";
    return tt;
  }
  function pt(j, ae) {
    const ie = Vs($f(j, ae.text));
    U.value = { path: j, status: "ready", file: ae, document: ie };
  }
  async function kt(j, ae, ie, ke, _e = !1) {
    if ($.value = ie, ae.byPath.get(ie)?.deletedInTarget) {
      U.value = { path: ie, status: "deleted" };
      return;
    }
    U.value = { path: ie, status: "loading" };
    try {
      const Le = await Be(j, ae, ie, ke, _e);
      if (!ke()) return;
      Le === "unavailable" ? U.value = { path: ie, status: "unavailable" } : Le ? pt(ie, Le) : U.value = { path: ie, status: "missing" };
    } catch (Le) {
      if (!ke()) return;
      U.value = { path: ie, status: bu(Le) ? "directory" : "error", errorMessage: Zl(Le) };
    }
  }
  async function Dt(j, ae = !1, ie = !1) {
    const ke = V.value, _e = J.value, Le = $.value, De = I.value, Ue = K.value;
    if (!ke || !_e || !De || !Ue || ke.id === _e.id) {
      Z.value = pr("need_pair");
      return;
    }
    if (!Le) {
      Z.value = pr("idle");
      return;
    }
    const ut = ya(De, Le), Mt = ya(Ue, Le), tt = { ...pr("loading"), basePresence: ut, targetPresence: Mt };
    if (ut === "unknown" || Mt === "unknown") {
      Z.value = { ...tt, status: "unavailable" };
      return;
    }
    Z.value = tt;
    try {
      const [dt, St] = await Promise.all([
        ut === "present" ? Be(ke, De, Le, j, ae) : null,
        Mt === "present" ? Be(_e, Ue, Le, j, ae) : null
      ]);
      if (!j()) return;
      if (dt === "unavailable" || St === "unavailable") {
        Z.value = { ...tt, status: "unavailable" };
        return;
      }
      if (!dt && !St) {
        Z.value = { ...tt, status: "both_missing" };
        return;
      }
      let Jt;
      dt ? St ? Jt = (dt.sha256 && St.sha256 ? dt.sha256 === St.sha256 : dt.text === St.text) ? "unchanged" : "modified" : Jt = "deleted" : Jt = "added", q.value = new Map(q.value).set(Le, Jt);
      const ur = lv(dt?.text ?? "", St?.text ?? "", { force: ie });
      ut !== Mt && (ur.identical = !1), Z.value = { ...tt, status: "ready", baseFile: dt, targetFile: St, result: ur };
    } catch (dt) {
      j() && (Z.value = { ...tt, status: "error", errorMessage: Zl(dt) });
    }
  }
  async function It(j, ae = !1) {
    const ie = V.value, ke = J.value;
    if (Ne(), !ie || !ke || ie.id === ke.id) {
      Z.value = pr("need_pair");
      return;
    }
    G.value = !0;
    try {
      const [_e, Le] = await Promise.all([Fe(ie, j), Fe(ke, j)]);
      if (!j()) return;
      I.value = _e, K.value = Le, R.value = Le;
      const De = Qb(_e, Le);
      if (q.value = new Map(De.map((Ue) => [Ue.path, Ue.status])), !$.value || !q.value.has($.value)) {
        const Ue = De.find((ut) => ut.status !== "unchanged");
        $.value = Ue?.path ?? De[0]?.path ?? null;
      }
      await Dt(j, ae);
    } finally {
      j() && (G.value = !1);
    }
  }
  function Nt() {
    return Ce++, G.value = !1, U.value.status === "loading" && (U.value = { path: U.value.path, status: "idle" }), Z.value.status === "loading" && (Z.value = pr("idle")), ne.begin("selection");
  }
  function _r() {
    const j = ++ze, ae = n.value, ie = Ce;
    return () => ne.active && n.value === ae && Ce === ie && ze === j;
  }
  function Ft() {
    const j = ++M, ae = n.value, ie = Ce;
    return () => ne.active && n.value === ae && Ce === ie && M === j;
  }
  async function Ut(j) {
    const ae = Ir(p.value, j);
    if (!ae || !ne.active) return;
    const ie = Nt();
    if (_.value = ae.id, Q.value = Ve(ae.runId).workspace, R.value = null, U.value = { path: "", status: "idle" }, ae.id === T.value && (d.value = !1), y.value === "diff") {
      A.value = ae.id, k.value === ae.id && (k.value = H.value?.id ?? null), await It(ie);
      return;
    }
    G.value = !0;
    try {
      const ke = await Fe(ae, ie);
      if (!ie()) return;
      R.value = ke;
      const _e = Jb(ke.files, $.value);
      $.value = _e, _e ? await kt(ae, ke, _e, ie) : ke.stateMismatch && (U.value = { path: "", status: "unavailable" });
    } finally {
      ie() && (G.value = !1);
    }
  }
  async function fn(j) {
    const ae = an(j), ie = ee.value;
    if (!ae || !ie || !ne.active) return;
    const ke = Nt();
    if ($.value = ae, L.value = "content", y.value === "diff") {
      !I.value || !K.value ? await It(ke, !0) : await Dt(ke, !0);
      return;
    }
    const _e = R.value ?? await Fe(ie, ke);
    ke() && (R.value = _e, await kt(ie, _e, ae, ke, !0));
  }
  async function pn(j) {
    if (!ne.active || y.value === j) return;
    const ae = y.value;
    if (y.value = j, j === "diff") {
      const ie = _.value;
      (A.value !== ie || !k.value || k.value === ie) && (k.value = H.value?.id ?? null), A.value = ie, await It(Nt());
    } else ae === "diff" && _.value && (Ne(), await Ut(_.value));
  }
  function Bt(j) {
    E.value = j, t.update({ defaultDiffLayout: j });
  }
  function Qt(j) {
    m.value = j, t.update({ showChangedFilesOnly: j });
  }
  function hn() {
    b.value = !b.value, t.update({ showToc: b.value });
  }
  async function gt(j = _.value) {
    const ae = Ir(p.value, j);
    if (!ae || !ne.active) return;
    const ie = Ft(), ke = await Al(ae, ie);
    if (ie()) {
      if (ke.kind !== "found") {
        const _e = ke.kind === "root" ? "versions.noParent" : ke.kind === "not_loaded" ? "versions.parentNotLoaded" : "versions.parentUnavailable";
        z(ge(_e));
        return;
      }
      await Wr(ke.version.id, ae.id);
    }
  }
  async function Wr(j, ae) {
    if (!ne.active) return;
    const ie = Nt();
    k.value = j, A.value = ae, ae && (_.value = ae, R.value = null, Q.value = ee.value ? Ve(ee.value.runId).workspace : "unknown"), y.value = "diff", await It(ie);
  }
  async function El() {
    await Wr(A.value, k.value);
  }
  async function Rl() {
    await pn("rendered");
  }
  async function Il() {
    ne.active && await Dt(Nt(), !0, !0);
  }
  async function Ts(j, ae) {
    if (!j) return { kind: "invalid" };
    const ie = ee.value;
    if (!ie || !ne.active) return { kind: "cancelled" };
    const ke = _r(), _e = re;
    let Le = ke;
    try {
      let De = R.value ?? await Fe(ie, ke);
      if (!ke() || re !== _e) return { kind: "cancelled" };
      if (De.files.some((tt) => !tt.deletedInTarget && tt.path.startsWith(j + "/")))
        return { kind: "directory" };
      const Ue = await Be(ie, De, j, ke, !0);
      if (!ke() || re !== _e) return { kind: "cancelled" };
      if (Ue === "unavailable") return { kind: "unavailable" };
      if (!Ue) return { kind: "missing" };
      const ut = De.byPath.get(j);
      if (!ut || ut.source === "events") {
        const tt = hr(ie), dt = _e.manualPaths.get(tt) ?? /* @__PURE__ */ new Set();
        if (dt.add(j), _e.manualPaths.set(tt, dt), _e.manifests.delete(ie.id), De = await Fe(ie, ke), !ke() || re !== _e) return { kind: "cancelled" };
      }
      const Mt = Nt();
      if (Le = Mt, R.value = De, $.value = j, L.value = "content", y.value === "diff") {
        if (await It(Mt, !0), !Mt()) return { kind: "cancelled" };
      } else
        pt(j, Ue);
      return ae === void 0 ? { kind: "opened", path: j } : { kind: "opened", path: j, fragment: ae };
    } catch (De) {
      return !Le() || re !== _e ? { kind: "cancelled" } : bu(De) ? { kind: "directory" } : { kind: "error", message: Zl(De) };
    }
  }
  function Vr(j) {
    return Ts(Kb(j));
  }
  function jr(j, ae) {
    return Ts(an(j), ae);
  }
  function Xt(j) {
    const ae = U.value;
    if (ae.status !== "ready" || !ae.document || !ae.file) return "";
    const ie = ae.document.chunks[j];
    if (!ie) return "";
    const _e = (ae.document.isMarkdown ? t.state.markdownRenderer : "plain") + ":" + j, Le = re.renderedChunks.get(ae.document) ?? /* @__PURE__ */ new Map(), De = Le.get(_e);
    if (De !== void 0) return De;
    let Ue = "";
    if (!ae.document.isMarkdown)
      Ue = Of(
        ie.text,
        ae.document.language,
        e.sanitizeHtml,
        e.highlightCode
      );
    else if (t.state.markdownRenderer === "legacy")
      Ue = e.formatLegacyMarkdown(ie.text);
    else {
      const ut = {
        currentFilePath: ae.path,
        headingIds: ie.headingIds,
        sanitizeHtml: e.sanitizeHtml,
        highlightCode: e.highlightCode
      };
      Ue = oy.renderPreparedChunk?.(ie, ut) ?? qo(ie.text, ut);
    }
    return Le.set(_e, Ue), re.renderedChunks.set(ae.document, Le), Ue;
  }
  async function ar(j, ae) {
    if ($e === j) return;
    Pe();
    const ie = await e.readRunEvents({ runId: j, beforeSeq: Number.MAX_SAFE_INTEGER, limit: 1 });
    if (!ae()) return;
    const ke = Ie;
    $e = j;
    const _e = e.subscribeRun(j, (Le) => {
      if (!(!ne.active || ke !== Ie || $e !== j)) {
        if (Le.type === "persistent_changes_committed") {
          const De = Le.payload?.stateId;
          if (typeof De != "string" || !De || De === re.runStates.get(j)) return;
          re.pendingCommits.set(j, De), me(j);
          const Ue = y.value === "diff" && V.value?.runId === j;
          (ee.value?.runId === j || Ue) && (Nt(), R.value = null, U.value = { path: $.value ?? "", status: "unavailable" }, Ne(), y.value === "diff" && (Z.value = pr("unavailable"))), ir();
          return;
        }
        ["run_completed", "persistent_state_metadata_updated", "run_failed", "run_cancelled", "run_partial_success"].includes(Le.type) && (Pe(), me(j), ir());
      }
    }, { afterSeq: ie.maxSeq ?? 0 });
    if (ke !== Ie) {
      _e?.();
      return;
    }
    Te = _e, _e || Pe();
  }
  function ir() {
    ne.active && (Ke !== null && clearTimeout(Ke), Ke = setTimeout(() => {
      Ke = null, r.value ? Tr({ jumpToLatest: !1 }) : Es();
    }, 350));
  }
  async function Cs(j, ae, ie) {
    const ke = await e.listRuns({
      chatRef: j ?? void 0,
      stableChatId: ae ?? void 0,
      statuses: U2,
      limit: 5
    });
    ie() && (he = new Set(ke.map((_e) => _e.runId)), u.value = ke.length > 0, ke[0] ? await ar(ke[0].runId, ie) : Pe());
  }
  async function Es() {
    if (!ne.active || !e.isAvailable()) return;
    const j = ne.begin("running");
    try {
      const { chatRef: ae, stableChatId: ie } = await e.getCurrentChatKey();
      if (!j()) return;
      if (!ae && !ie) {
        u.value = !1, Pe();
        return;
      }
      await Cs(ae, ie, j);
    } catch {
    }
  }
  function Ml(j) {
    const ae = p.value.length ? v : h;
    ae.value = Zl(j);
  }
  function Sr(j, ae) {
    if (!j) return null;
    const ie = hr(j);
    return ae.find((ke) => ke.id === j.id) ?? ae.find((ke) => hr(ke) === ie) ?? null;
  }
  async function Tr(j = {}) {
    if (!ne.active) return;
    let ae = ne.begin("history");
    if (i.value = !1, s.value = e.isAvailable(), !s.value) {
      Ge();
      return;
    }
    a.value = !0, h.value = v.value = null;
    try {
      const { chatRef: ie, stableChatId: ke, handle: _e } = await e.getCurrentChatKey();
      if (!ae()) return;
      if (!_e) {
        Ge();
        return;
      }
      const Le = K2(ie, ke);
      if (B && Le !== B && (Ge(), ae = ne.begin("history"), a.value = !0), B = Le, l.value = !0, await Cs(ie, ke, ne.begin("running")).catch(() => {
      }), !ae()) return;
      let De = await e.readHistoryTail(_e, Fi);
      if (!ae()) return;
      let Ue = sl(De.messages, De.startIndex), ut = 1;
      const Mt = j.resetWindow ? 1 : ce, tt = [ee.value, V.value, J.value], dt = j.resetWindow || j.jumpToLatest ? void 0 : Math.min(...tt.map((on) => on?.messageIndex ?? 1 / 0));
      for (; De.hasMoreBefore && (ut < Mt || dt !== void 0 && De.startIndex > dt || ut < z2 && Ue.length < t.state.defaultFloorLimit); ) {
        const on = await e.readHistoryBefore(_e, De, Fi);
        if (!ae()) return;
        if (on.startIndex >= De.startIndex) break;
        De = on, Ue = Yi(Ue, sl(De.messages, De.startIndex)), ut++;
      }
      const St = Ir(p.value, T.value), Jt = ee.value, ur = V.value, $l = J.value, ja = y.value !== "diff" && St && St.id === Jt?.id, Rs = Y.value, Un = Ue.flatMap((on) => on.swipes);
      we(Un), j.force && (re.events.clear(), re.files.clear(), re.artifacts.clear(), re.snapshots.clear(), re.snapshotInflight.clear()), (j.force || Rs.length !== Un.length || Un.some((on, As) => on.id !== Rs[As].id || on.baseStateId !== Rs[As].baseStateId)) && re.manifests.clear(), O = _e, W = De, ce = ut, o.value = De.hasMoreBefore, p.value = Vs(Ue);
      const Bn = Pc(Ue, he);
      if (T.value = Bn?.id ?? null, !Bn) {
        qe();
        return;
      }
      const Is = St && hr(Bn) !== hr(St), Ms = Sr(Jt, Un), Qr = j.jumpToLatest || !Ms || he.has(Ms.runId) || ja && Is ? Bn : Ms;
      Is && (d.value = Qr.id !== Bn.id), k.value = Sr(ur, Un)?.id ?? null, A.value = Sr($l, Un)?.id ?? null, (y.value === "diff" || Qr.id !== _.value || !R.value || !re.manifests.has(Qr.id)) && await Ut(Qr.id);
    } catch (ie) {
      ae() && Ml(ie);
    } finally {
      ae() && (a.value = !1);
    }
  }
  async function Gr(j, ae) {
    const ie = O;
    if (!ne.active || a.value || !ie || !W?.hasMoreBefore) return null;
    const ke = ne.begin("history");
    i.value = !0, h.value = v.value = null;
    try {
      let _e = W, Le = p.value, De = 0;
      for (; _e.hasMoreBefore && De < 3; ) {
        const Ue = await e.readHistoryBefore(ie, _e, Fi);
        if (!ke() || ae && !ae()) return null;
        if (Ue.startIndex >= _e.startIndex || (_e = Ue, De++, Le = Yi(Le, sl(_e.messages, _e.startIndex)), j ? ll(j, Le) : Le.length - p.value.length >= 5)) break;
      }
      return W = _e, ce += De, o.value = _e.hasMoreBefore, p.value = Vs(Le), we(Y.value), re.manifests.clear(), T.value = Pc(Le, he)?.id ?? null, ke;
    } catch (_e) {
      return ke() && (!ae || ae()) && Ml(_e), null;
    } finally {
      ke() && (i.value = !1);
    }
  }
  async function Ka() {
    if (i.value) return;
    const j = await Gr();
    if (!j || !j()) return;
    const ae = _.value ?? T.value;
    ae && await Ut(ae);
  }
  async function Al(j, ae) {
    const ie = Ee(j);
    if (ie.kind !== "not_loaded") return ie;
    const ke = await Gr(j, ae);
    if (!ae()) return { kind: "unavailable" };
    if (ke?.() && ee.value?.id === j.id) {
      const _e = await Fe(j, ae);
      if (!ae()) return { kind: "unavailable" };
      R.value = _e;
    }
    return Ee(j);
  }
  async function or(j = _.value) {
    const ae = Ir(p.value, j);
    if (!ae || !ne.active) return { kind: "unavailable" };
    const ie = Ee(ae);
    return ie.kind !== "not_loaded" ? ie : Al(ae, Ft());
  }
  async function qa() {
    d.value = !1, y.value === "diff" && (y.value = "rendered"), T.value ? await Ut(T.value) : await Tr({ jumpToLatest: !0 });
  }
  function Wa() {
    d.value = !1;
  }
  async function it() {
    ne.active && (r.value = !0, await Tr());
  }
  function cr() {
    r.value = !1;
  }
  async function Yr() {
    r.value ? cr() : await it();
  }
  const Va = e.subscribeHostEvents({
    onChatChanged: () => {
      ne.active && (Ge(), r.value ? Tr({ jumpToLatest: !0 }) : Es());
    },
    onGenerationStarted: () => {
      Es();
    },
    onGenerationEnded: () => {
      ir();
    },
    onMessageUpdated: () => {
      ir();
    }
  });
  function Ll() {
    ne.active && (ne.dispose(), r.value = !1, Va(), Ge());
  }
  return {
    chatEpoch: n,
    isOpen: r,
    hostAvailable: s,
    hasChat: l,
    loading: a,
    loadingEarlier: i,
    hasMoreHistory: o,
    isAgentRunning: u,
    hasNewVersionNotice: d,
    globalError: h,
    refreshError: v,
    workspaceAvailability: pe,
    parentResolution: ve,
    loadParentVersion: or,
    toastMessage: x,
    viewMode: y,
    diffLayout: E,
    mobileTab: L,
    onlyChangedFiles: m,
    showToc: b,
    floors: p,
    allVersions: Y,
    selectedVersionId: _,
    selectedVersion: ee,
    selectedParentVersion: H,
    latestStableVersionId: T,
    hasColdSwipesAny: ue,
    compareBaseId: k,
    compareTargetId: A,
    compareBaseVersion: V,
    compareTargetVersion: J,
    currentManifest: R,
    manifestLoading: G,
    fileTree: D,
    selectedFilePath: $,
    activeFile: U,
    diffState: Z,
    open: it,
    close: cr,
    toggle: Yr,
    refresh: Tr,
    loadEarlierFloors: Ka,
    selectVersion: Ut,
    selectFile: fn,
    setViewMode: pn,
    setDiffLayout: Bt,
    setOnlyChangedFiles: Qt,
    toggleToc: hn,
    compareWithParent: gt,
    setComparePair: Wr,
    swapCompareVersions: El,
    exitCompareMode: Rl,
    forceComputeDiff: Il,
    openManualPath: Vr,
    navigateInternalLink: jr,
    switchToLatestVersion: qa,
    dismissNewVersionNotice: Wa,
    renderChunkHtml: Xt,
    showToast: z,
    dispose: Ll
  };
}
const Zu = "tt-persist-reader-root", ed = "tt-persist-reader-settings-root", td = "tt-persist-reader-wand-item", W2 = 50;
let Or = null, ao = null, dn = null, $n = null, Jn = null, cl = null, gs = null, vs = null, bs = null, Ur = null, ul = null, dl = !1, os = null, cs = 0, fl = null, pl = null;
function V2() {
  return document.readyState !== "loading" ? Promise.resolve() : new Promise((e) => {
    document.addEventListener("DOMContentLoaded", () => e(), { once: !0 });
  });
}
function j2(e, t) {
  const n = document.getElementById("extensionsMenu");
  if (!n) return !1;
  if (Jn && Jn.isConnected && Jn.parentElement === n)
    return !0;
  Jn?.remove(), document.getElementById(td)?.remove();
  const r = document.createElement("div");
  r.id = td, r.className = "list-group-item flex-container flexGap5 interactable", r.setAttribute("role", "button"), r.setAttribute("tabindex", "0");
  const s = document.createElement("div");
  s.className = "fa-fw fa-solid fa-book-open extensionsMenuExtensionButton";
  const l = document.createElement("span");
  l.textContent = t.t("app.menuLabel"), r.append(s, l);
  const a = () => {
    const i = document.getElementById("extensionsMenuButton");
    n.style.display !== "none" && i && getComputedStyle(n).display !== "none" && i.click(), e.open();
  };
  return r.addEventListener("click", a), r.addEventListener("keydown", (i) => {
    (i.key === "Enter" || i.key === " ") && (i.preventDefault(), a());
  }), n.appendChild(r), Jn = r, !0;
}
function G2(e, t, n, r) {
  const s = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
  if (!s) return !1;
  if (dn && $n && $n.isConnected && $n.parentElement === s)
    return !0;
  if (dn) {
    try {
      dn.unmount();
    } catch {
    }
    dn = null;
  }
  $n?.remove(), $n = null, document.getElementById(ed)?.remove();
  const l = document.createElement("div");
  return l.id = ed, l.className = "extension_container", s.appendChild(l), $n = l, dn = cf(TE, {
    controller: e,
    settings: t
  }), dn.provide(So, n), r && dn.provide(Sl, r), dn.mount(l), !0;
}
function Y2() {
  const e = !Jn || !Jn.isConnected, t = !dn || !$n || !$n.isConnected;
  return e || t;
}
function io() {
  !dl || !vs || !Ur || !ul || (j2(vs, ul), G2(vs, Ur, ul, bs?.ui ?? null));
}
function Q2() {
  if (cl?.disconnect(), cl = null, typeof MutationObserver > "u" || !document.body) return;
  const e = new MutationObserver(() => {
    Y2() && gs === null && (gs = setTimeout(() => {
      gs = null, io();
    }, W2));
  });
  e.observe(document.body, { childList: !0, subtree: !0 }), cl = e;
}
function ap() {
  fl && (window.removeEventListener("pagehide", fl), fl = null), pl && (window.removeEventListener("pageshow", pl), pl = null);
}
function nd() {
  if (cs += 1, dl = !1, os = null, ap(), gs !== null && (clearTimeout(gs), gs = null), cl?.disconnect(), cl = null, Jn?.remove(), Jn = null, dn) {
    try {
      dn.unmount();
    } catch {
    }
    dn = null;
  }
  if ($n?.remove(), $n = null, Or) {
    try {
      Or.unmount();
    } catch {
    }
    Or = null;
  }
  if (ao?.remove(), ao = null, bs?.dispose(), bs = null, vs?.dispose(), vs = null, Ur) {
    const e = Ur;
    Ur = null, e.dispose();
  }
  ul = null, delete window.__TT_PERSIST_READER__;
}
async function ip() {
  if (dl) return;
  if (os) return os;
  const e = cs, n = (async () => {
    try {
      if (await V2(), e !== cs || (await hR(), e !== cs)) return;
      const r = vR(), s = ng(() => r.getExtensionStore());
      if (await s.load(), e !== cs) return;
      const l = To(), a = q2(r, s), i = N2({
        host: r,
        readerController: a
      });
      vs = a, bs = i, Ur = s, ul = l, document.getElementById(Zu)?.remove();
      const o = document.createElement("div");
      o.id = Zu, document.body.appendChild(o), ao = o, Or = cf(BC, {
        controller: a,
        settings: s,
        host: r
      }), Or.provide(So, l), Or.provide(Sl, i.ui), Or.mount(o), dl = !0, io(), Q2(), window.__TT_PERSIST_READER__ = {
        open: () => a.open(),
        openRecall: () => i.ui.openConsole(),
        close: () => a.close(),
        toggle: () => a.toggle()
      }, ap(), fl = (u) => {
        Ur?.flush(), bs?.flush(), u.persisted || nd();
      }, pl = (u) => {
        u.persisted && (dl ? (io(), bs?.ensureHostBindings()) : ip());
      }, window.addEventListener("pagehide", fl), window.addEventListener("pageshow", pl);
      try {
        await i.initialize();
      } catch (u) {
        console.warn("[Persist Reader] Failed to initialize recall subsystem:", u);
      }
    } catch (r) {
      console.error("[Persist Reader] Failed to initialize extension:", r), e === cs && nd();
    } finally {
      os === n && (os = null);
    }
  })();
  return os = n, n;
}
ip();
export {
  ip as bootstrap,
  nd as dispose
};
//# sourceMappingURL=index.js.map
