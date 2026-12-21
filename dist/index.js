/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function to(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Me = {}, Vn = [], Wn = () => {
}, ua = () => !1, $i = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Mi = (e) => e.startsWith("onUpdate:"), xt = Object.assign, fa = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, du = Object.prototype.hasOwnProperty, ye = (e, t) => du.call(e, t), ue = Array.isArray, An = (e) => cs(e) === "[object Map]", yi = (e) => cs(e) === "[object Set]", Ko = (e) => cs(e) === "[object Date]", xe = (e) => typeof e == "function", Xe = (e) => typeof e == "string", Qt = (e) => typeof e == "symbol", Pe = (e) => e !== null && typeof e == "object", da = (e) => (Pe(e) || xe(e)) && xe(e.then) && xe(e.catch), pa = Object.prototype.toString, cs = (e) => pa.call(e), pu = (e) => cs(e).slice(8, -1), ha = (e) => cs(e) === "[object Object]", no = (e) => Xe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Is = /* @__PURE__ */ to(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), hu = 1e4, Pi = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((s) => {
    const i = t[s];
    return i !== void 0 ? i : (++n > hu && (t = /* @__PURE__ */ Object.create(null), n = 1), t[s] = e(s));
  });
}, gu = /-\w/g, gt = /* @__PURE__ */ Pi((e) => e.replace(gu, (t) => t.slice(1).toUpperCase())), mu = /\B([A-Z])/g, Ln = /* @__PURE__ */ Pi(
  (e) => e.replace(mu, "-$1").toLowerCase()
), Oi = /* @__PURE__ */ Pi((e) => e.charAt(0).toUpperCase() + e.slice(1)), sr = /* @__PURE__ */ Pi((e) => e ? `on${Oi(e)}` : ""), Jt = (e, t) => !Object.is(e, t), di = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, ga = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, so = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let qo;
const Di = () => qo || (qo = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function At(e) {
  if (ue(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = Xe(s) ? wu(s) : At(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (Xe(e) || Pe(e))
    return e;
}
const vu = /;(?![^(]*\))/g, bu = /:([^]+)/, yu = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function wu(e) {
  const t = {};
  return e.replace(yu, (n) => n.startsWith("/*") ? "" : n).split(vu).forEach((n) => {
    if (n) {
      const s = n.split(bu);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function fe(e) {
  let t = "";
  if (Xe(e))
    t = e;
  else if (ue(e))
    for (let n = 0; n < e.length; n++) {
      const s = fe(e[n]);
      s && (t += s + " ");
    }
  else if (Pe(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const _u = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", ku = /* @__PURE__ */ to(_u);
function ma(e) {
  return !!e || e === "";
}
function xu(e, t, n) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let i = 0; s && i < e.length; i++)
    s = Fi(e[i], t[i], n);
  return s;
}
function Yo(e, t, n) {
  if (e.size !== t.size) return !1;
  const s = Array.from(t), i = new Uint8Array(s.length);
  for (const r of e) {
    let o = -1;
    for (let l = 0; l < s.length; l++)
      if (!i[l] && Fi(r, s[l], n)) {
        o = l;
        break;
      }
    if (o < 0) return !1;
    i[o] = 1;
  }
  return !0;
}
function Su(e, t, n) {
  let s = An(e), i = An(t);
  if (s || i || (s = yi(e), i = yi(t), s || i))
    return s && i ? Yo(e, t, n) : !1;
  const r = Object.keys(e).length, o = Object.keys(t).length;
  if (r !== o)
    return !1;
  for (const l in e) {
    const a = ye(e, l), c = ye(t, l);
    if (a && !c || !a && c || !Fi(e[l], t[l], n))
      return !1;
  }
  return Zo(e) === Zo(t);
}
function Xo(e, t, n, s) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [i, r] = n;
  if (i.has(e) || r.has(t))
    return i.get(e) === t && r.get(t) === e;
  i.set(e, t), r.set(t, e);
  const o = s(e, t, n);
  return i.delete(e), r.delete(t), o;
}
function Fi(e, t, n) {
  if (e === t) return !0;
  let s = Ko(e), i = Ko(t);
  return s || i ? s && i ? e.getTime() === t.getTime() : !1 : (s = Qt(e), i = Qt(t), s || i ? e === t : (s = ue(e), i = ue(t), s || i ? s && i ? Xo(e, t, n, xu) : !1 : (s = Pe(e), i = Pe(t), s || i ? !s || !i ? !1 : Xo(e, t, n, Su) : String(e) === String(t))));
}
function Zo(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? cs(e) : String(e);
}
const va = (e) => !!(e && e.__v_isRef === !0), x = (e) => Xe(e) ? e : e == null ? "" : ue(e) || Pe(e) && (e.toString === pa || !xe(e.toString)) ? va(e) ? x(e.value) : JSON.stringify(e, ba, 2) : String(e), ba = (e, t) => va(t) ? ba(e, t.value) : An(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[ir(s, r) + " =>"] = i, n),
    {}
  )
} : yi(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ir(n))
} : Qt(t) ? ir(t) : Pe(t) && !ue(t) && !ha(t) ? String(t) : t, ir = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Qt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ke;
class ya {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Ke && (Ke.active ? (this.parent = Ke, this.index = (Ke.scopes || (Ke.scopes = [])).push(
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
        const i = this.scopes.slice();
        for (t = 0, n = i.length; t < n; t++)
          i[t].resume();
      }
      const s = this.effects.slice();
      for (t = 0, n = s.length; t < n; t++)
        s[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Ke;
      try {
        return Ke = this, t();
      } finally {
        Ke = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ke, Ke = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Ke === this)
        Ke = this.prevScope;
      else {
        let t = Ke;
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
        const i = this.scopes.slice();
        for (n = 0, s = i.length; n < s; n++)
          i[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function wa() {
  return Ke;
}
function Tu(e, t = !1) {
  Ke && (Ke.active ? Ke.cleanups.push(e) : e());
}
let Re;
const rr = /* @__PURE__ */ new WeakSet();
class _a {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ke && (Ke.active ? Ke.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, rr.has(this) && (rr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || xa(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Jo(this), Sa(this);
    const t = Re, n = Dt;
    Re = this, Dt = !0;
    try {
      return this.fn();
    } finally {
      Ta(this), Re = t, Dt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        oo(t);
      this.deps = this.depsTail = void 0, Jo(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? rr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Mr(this) && this.run();
  }
  get dirty() {
    return Mr(this);
  }
}
let ka = 0, Rs, Ls;
function xa(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ls, Ls = e;
    return;
  }
  e.next = Rs, Rs = e;
}
function io() {
  ka++;
}
function ro() {
  if (--ka > 0)
    return;
  if (Ls) {
    let t = Ls;
    for (Ls = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Rs; ) {
    let t = Rs;
    for (Rs = void 0; t; ) {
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
function Sa(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ta(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), oo(s), Cu(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function Mr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ca(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ca(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === zs) || (e.globalVersion = zs, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Mr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Re, s = Dt;
  Re = e, Dt = !0;
  try {
    Sa(e);
    const i = e.fn(e._value);
    (t.version === 0 || Jt(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    Re = n, Dt = s, Ta(e), e.flags &= -3;
  }
}
function oo(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      oo(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Cu(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Dt = !0;
const Ea = [];
function gn() {
  Ea.push(Dt), Dt = !1;
}
function mn() {
  const e = Ea.pop();
  Dt = e === void 0 ? !0 : e;
}
function Jo(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Re;
    Re = void 0;
    try {
      t();
    } finally {
      Re = n;
    }
  }
}
let zs = 0;
class Eu {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class lo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Re || !Dt || Re === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Re)
      n = this.activeLink = new Eu(Re, this), Re.deps ? (n.prevDep = Re.depsTail, Re.depsTail.nextDep = n, Re.depsTail = n) : Re.deps = Re.depsTail = n, Aa(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = Re.depsTail, n.nextDep = void 0, Re.depsTail.nextDep = n, Re.depsTail = n, Re.deps === n && (Re.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, zs++, this.notify(t);
  }
  notify(t) {
    io();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ro();
    }
  }
}
function Aa(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Aa(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Pr = /* @__PURE__ */ new WeakMap(), jn = /* @__PURE__ */ Symbol(
  ""
), Or = /* @__PURE__ */ Symbol(
  ""
), ls = /* @__PURE__ */ Symbol(
  ""
);
function it(e, t, n) {
  if (Dt && Re) {
    let s = Pr.get(e);
    s || Pr.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new lo()), i.map = s, i.key = n), i.track();
  }
}
function fn(e, t, n, s, i, r) {
  const o = Pr.get(e);
  if (!o) {
    zs++;
    return;
  }
  const l = (a) => {
    a && a.trigger();
  };
  if (io(), t === "clear")
    o.forEach(l);
  else {
    const a = ue(e), c = a && no(n);
    if (a && n === "length") {
      const f = Number(s);
      o.forEach((d, h) => {
        (h === "length" || h === ls || !Qt(h) && h >= f) && l(d);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && l(o.get(n)), c && l(o.get(ls)), t) {
        case "add":
          a ? c && l(o.get("length")) : (l(o.get(jn)), An(e) && l(o.get(Or)));
          break;
        case "delete":
          a || (l(o.get(jn)), An(e) && l(o.get(Or)));
          break;
        case "set":
          An(e) && l(o.get(jn));
          break;
      }
  }
  ro();
}
function Jn(e) {
  const t = /* @__PURE__ */ ve(e);
  return t === e || (it(t, "iterate", ls), /* @__PURE__ */ kt(e)) ? t : /* @__PURE__ */ Ft(e) ? /* @__PURE__ */ hn(e) ? t.map((n) => Rn(St(n))) : t.map(Rn) : t.map(St);
}
function Ni(e) {
  return it(e = /* @__PURE__ */ ve(e), "iterate", ls), e;
}
const Au = (e) => Rn(St(e));
function cn(e) {
  return /* @__PURE__ */ Ft(e) ? /* @__PURE__ */ hn(e) ? Au : Rn : St;
}
const Iu = {
  __proto__: null,
  [Symbol.iterator]() {
    return or(this, Symbol.iterator, cn(this));
  },
  concat(...e) {
    return Jn(this).concat(
      ...e.map((t) => ue(t) ? Jn(t) : t)
    );
  },
  entries() {
    const e = cn(this);
    return or(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return on(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return on(
      this,
      "filter",
      e,
      t,
      (n) => n.map(cn(this)),
      arguments
    );
  },
  find(e, t) {
    return on(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => cn(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return on(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return on(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => cn(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return on(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return on(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return lr(this, "includes", e);
  },
  indexOf(...e) {
    return lr(this, "indexOf", e);
  },
  join(e) {
    return Jn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return lr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return on(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return bs(this, "pop");
  },
  push(...e) {
    return bs(this, "push", e);
  },
  reduce(e, ...t) {
    return el(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return el(this, "reduceRight", e, t);
  },
  shift() {
    return bs(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return on(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return bs(this, "splice", e);
  },
  toReversed() {
    return Jn(this).toReversed();
  },
  toSorted(e) {
    return Jn(this).toSorted(e);
  },
  toSpliced(...e) {
    return Jn(this).toSpliced(...e);
  },
  unshift(...e) {
    return bs(this, "unshift", e);
  },
  values() {
    return or(this, "values", cn(this));
  }
};
function or(e, t, n) {
  const s = Ni(e), i = s[t], r = i.call(s);
  if (s !== e && !/* @__PURE__ */ kt(e)) {
    if (r[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(r));
      return o.next = () => Qo(r.next(), n), i !== Ia[t] && Object.defineProperties(o, {
        return: {
          get() {
            const l = r.return;
            return typeof l == "function" ? l.bind(r) : l;
          }
        },
        throw: {
          get() {
            const l = r.throw;
            return typeof l == "function" ? l.bind(r) : l;
          }
        }
      }), o;
    }
    r._next = r.next, r.next = () => Qo(r._next(), n);
  }
  return r;
}
function Qo(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Ia = Array.prototype;
function on(e, t, n, s, i, r) {
  const o = Ni(e), l = o !== e && !/* @__PURE__ */ kt(e), a = o[t];
  if (a !== Ia[t]) {
    const d = a.apply(e, r);
    return l ? St(d) : d;
  }
  let c = n;
  if (o !== e)
    if (l) {
      const d = cn(e);
      c = function(h, w) {
        return n.call(this, d(h), w, e);
      };
    } else n.length > 2 && (c = function(d, h) {
      return n.call(this, d, h, e);
    });
  const f = a.call(o, c, s);
  return l && i ? i(f) : f;
}
function el(e, t, n, s) {
  const i = Ni(e), r = i !== e && !/* @__PURE__ */ kt(e);
  let o = n, l = !1;
  if (i !== e)
    if (r) {
      const c = cn(e);
      l = s.length === 0, o = function(f, d, h) {
        return l && (l = !1, f = c(f)), n.call(this, f, c(d), h, e);
      };
    } else n.length > 3 && (o = function(c, f, d) {
      return n.call(this, c, f, d, e);
    });
  const a = i[t](o, ...s);
  return l ? cn(e)(a) : a;
}
function lr(e, t, n) {
  const s = /* @__PURE__ */ ve(e);
  it(s, "iterate", ls);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ fo(n[0]) ? (n[0] = /* @__PURE__ */ ve(n[0]), s[t](...n)) : i;
}
function bs(e, t, n = []) {
  gn(), io();
  const s = (/* @__PURE__ */ ve(e))[t].apply(e, n);
  return ro(), mn(), s;
}
const Ru = /* @__PURE__ */ to("__proto__,__v_isRef,__isVue"), Ra = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Qt)
);
function Lu(e) {
  Qt(e) || (e = String(e));
  const t = /* @__PURE__ */ ve(this);
  return it(t, "has", e), t.hasOwnProperty(e);
}
class La {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return s === (i ? r ? Bu : Oa : r ? Pa : Ma).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = ue(t);
    if (!i) {
      let a;
      if (o && (a = Iu[n]))
        return a;
      if (n === "hasOwnProperty")
        return Lu;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ ct(t) ? t : s
    );
    if ((Qt(n) ? Ra.has(n) : Ru(n)) || (i || it(t, "get", n), r))
      return l;
    if (/* @__PURE__ */ ct(l)) {
      const a = o && no(n) ? l : l.value;
      return i && Pe(a) ? /* @__PURE__ */ Fr(a) : a;
    }
    return Pe(l) ? i ? /* @__PURE__ */ Fr(l) : /* @__PURE__ */ co(l) : l;
  }
}
class $a extends La {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    const o = ue(t) && no(n);
    if (!this._isShallow) {
      const c = /* @__PURE__ */ Ft(r);
      if (!/* @__PURE__ */ kt(s) && !/* @__PURE__ */ Ft(s) && (r = /* @__PURE__ */ ve(r), s = /* @__PURE__ */ ve(s)), !o && /* @__PURE__ */ ct(r) && !/* @__PURE__ */ ct(s))
        return c || (r.value = s), !0;
    }
    const l = o ? Number(n) < t.length : ye(t, n), a = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ ct(t) ? t : i
    );
    return t === /* @__PURE__ */ ve(i) && a && (l ? Jt(s, r) && fn(t, "set", n, s) : fn(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = ye(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && fn(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Qt(n) || !Ra.has(n)) && it(t, "has", n), s;
  }
  ownKeys(t) {
    return it(
      t,
      "iterate",
      ue(t) ? "length" : jn
    ), Reflect.ownKeys(t);
  }
}
class $u extends La {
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
const Mu = /* @__PURE__ */ new $a(), Pu = /* @__PURE__ */ new $u(), Ou = /* @__PURE__ */ new $a(!0);
const Dr = (e) => e, ti = (e) => Reflect.getPrototypeOf(e);
function Du(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = /* @__PURE__ */ ve(i), o = An(r), l = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, c = i[e](...s), f = n ? Dr : t ? Rn : St;
    return !t && it(
      r,
      "iterate",
      a ? Or : jn
    ), xt(
      // inheriting all iterator properties
      Object.create(c),
      {
        // iterator protocol
        next() {
          const { value: d, done: h } = c.next();
          return h ? { value: d, done: h } : {
            value: l ? [f(d[0]), f(d[1])] : f(d),
            done: h
          };
        }
      }
    );
  };
}
function ni(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Fu(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, o = /* @__PURE__ */ ve(r), l = /* @__PURE__ */ ve(i);
      e || (Jt(i, l) && it(o, "get", i), it(o, "get", l));
      const { has: a } = ti(o), c = t ? Dr : e ? Rn : St;
      if (a.call(o, i))
        return c(r.get(i));
      if (a.call(o, l))
        return c(r.get(l));
      r !== o && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && it(/* @__PURE__ */ ve(i), "iterate", jn), i.size;
    },
    has(i) {
      const r = this.__v_raw, o = /* @__PURE__ */ ve(r), l = /* @__PURE__ */ ve(i);
      return e || (Jt(i, l) && it(o, "has", i), it(o, "has", l)), i === l ? r.has(i) : r.has(i) || r.has(l);
    },
    forEach(i, r) {
      const o = this, l = o.__v_raw, a = /* @__PURE__ */ ve(l), c = t ? Dr : e ? Rn : St;
      return !e && it(a, "iterate", jn), l.forEach((f, d) => i.call(r, c(f), c(d), o));
    }
  };
  return xt(
    n,
    e ? {
      add: ni("add"),
      set: ni("set"),
      delete: ni("delete"),
      clear: ni("clear")
    } : {
      add(i) {
        const r = /* @__PURE__ */ ve(this), o = ti(r), l = /* @__PURE__ */ ve(i), a = !t && !/* @__PURE__ */ kt(i) && !/* @__PURE__ */ Ft(i) ? l : i;
        return o.has.call(r, a) || Jt(i, a) && o.has.call(r, i) || Jt(l, a) && o.has.call(r, l) || (r.add(a), fn(r, "add", a, a)), this;
      },
      set(i, r) {
        !t && !/* @__PURE__ */ kt(r) && !/* @__PURE__ */ Ft(r) && (r = /* @__PURE__ */ ve(r));
        const o = /* @__PURE__ */ ve(this), { has: l, get: a } = ti(o);
        let c = l.call(o, i);
        c || (i = /* @__PURE__ */ ve(i), c = l.call(o, i));
        const f = a.call(o, i);
        return o.set(i, r), c ? Jt(r, f) && fn(o, "set", i, r) : fn(o, "add", i, r), this;
      },
      delete(i) {
        const r = /* @__PURE__ */ ve(this), { has: o, get: l } = ti(r);
        let a = o.call(r, i);
        a || (i = /* @__PURE__ */ ve(i), a = o.call(r, i)), l && l.call(r, i);
        const c = r.delete(i);
        return a && fn(r, "delete", i, void 0), c;
      },
      clear() {
        const i = /* @__PURE__ */ ve(this), r = i.size !== 0, o = i.clear();
        return r && fn(
          i,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    n[i] = Du(i, e, t);
  }), n;
}
function ao(e, t) {
  const n = Fu(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? s : Reflect.get(
    ye(n, i) && i in s ? n : s,
    i,
    r
  );
}
const Nu = {
  get: /* @__PURE__ */ ao(!1, !1)
}, zu = {
  get: /* @__PURE__ */ ao(!1, !0)
}, Hu = {
  get: /* @__PURE__ */ ao(!0, !1)
};
const Ma = /* @__PURE__ */ new WeakMap(), Pa = /* @__PURE__ */ new WeakMap(), Oa = /* @__PURE__ */ new WeakMap(), Bu = /* @__PURE__ */ new WeakMap();
function Vu(e) {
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
function co(e) {
  return /* @__PURE__ */ Ft(e) ? e : uo(
    e,
    !1,
    Mu,
    Nu,
    Ma
  );
}
// @__NO_SIDE_EFFECTS__
function Uu(e) {
  return uo(
    e,
    !1,
    Ou,
    zu,
    Pa
  );
}
// @__NO_SIDE_EFFECTS__
function Fr(e) {
  return uo(
    e,
    !0,
    Pu,
    Hu,
    Oa
  );
}
function uo(e, t, n, s, i) {
  if (!Pe(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const r = i.get(e);
  if (r)
    return r;
  const o = Vu(pu(e));
  if (o === 0)
    return e;
  const l = new Proxy(
    e,
    o === 2 ? s : n
  );
  return i.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function hn(e) {
  return /* @__PURE__ */ Ft(e) ? /* @__PURE__ */ hn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Ft(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function kt(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function fo(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ve(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ ve(t) : e;
}
function yt(e) {
  return !ye(e, "__v_skip") && Object.isExtensible(e) && ga(e, "__v_skip", !0), e;
}
const St = (e) => Pe(e) ? /* @__PURE__ */ co(e) : e, Rn = (e) => Pe(e) ? /* @__PURE__ */ Fr(e) : e;
// @__NO_SIDE_EFFECTS__
function ct(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ae(e) {
  return Da(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Nn(e) {
  return Da(e, !0);
}
function Da(e, t) {
  return /* @__PURE__ */ ct(e) ? e : new Wu(e, t);
}
class Wu {
  constructor(t, n) {
    this.dep = new lo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ ve(t), this._value = n ? t : St(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ kt(t) || /* @__PURE__ */ Ft(t);
    t = s ? t : /* @__PURE__ */ ve(t), Jt(t, n) && (this._rawValue = t, this._value = s ? t : St(t), this.dep.trigger());
  }
}
function I(e) {
  return /* @__PURE__ */ ct(e) ? e.value : e;
}
const ju = {
  get: (e, t, n) => t === "__v_raw" ? e : I(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ ct(i) && !/* @__PURE__ */ ct(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Fa(e) {
  return /* @__PURE__ */ hn(e) ? e : new Proxy(e, ju);
}
class Gu {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new lo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = zs - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Re !== this)
      return xa(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ca(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Ku(e, t, n = !1) {
  let s, i;
  return xe(e) ? s = e : (s = e.get, i = e.set), new Gu(s, i, n);
}
const si = {}, wi = /* @__PURE__ */ new WeakMap();
let Bn;
function qu(e, t = !1, n = Bn) {
  if (n) {
    let s = wi.get(n);
    s || wi.set(n, s = []), s.push(e);
  }
}
function Yu(e, t, n = Me) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: l, call: a, onStop: c } = n, f = (z) => i ? z : /* @__PURE__ */ kt(z) || i === !1 || i === 0 ? Yt(z, 1) : Yt(z);
  let d, h, w, _, k = !1, T = !1;
  if (/* @__PURE__ */ ct(e) ? (h = () => e.value, k = /* @__PURE__ */ kt(e)) : /* @__PURE__ */ hn(e) ? (h = () => f(e), k = !0) : ue(e) ? (T = !0, k = e.some((z) => /* @__PURE__ */ hn(z) || /* @__PURE__ */ kt(z)), h = () => e.map((z) => {
    if (/* @__PURE__ */ ct(z))
      return z.value;
    if (/* @__PURE__ */ hn(z))
      return f(z);
    if (xe(z))
      return a ? a(z, 2) : z();
  })) : xe(e) ? t ? h = a ? () => a(e, 2) : e : h = () => {
    if (w) {
      gn();
      try {
        w();
      } finally {
        mn();
      }
    }
    const z = Bn;
    Bn = d;
    try {
      return a ? a(e, 3, [_]) : e(_);
    } finally {
      Bn = z;
    }
  } : h = Wn, t && i) {
    const z = h, Z = i === !0 ? 1 / 0 : i;
    h = () => Yt(z(), T ? Z + 1 : Z);
  }
  const v = wa(), m = () => {
    d.stop(), v && v.active && fa(v.effects, d);
  };
  let A = !1;
  if (r && t) {
    const z = t;
    t = (...Z) => {
      A = !0;
      try {
        return z(...Z);
      } finally {
        m();
      }
    };
  }
  let M = T ? new Array(e.length).fill(si) : si;
  const j = (z) => {
    if (!(A || !(d.flags & 1) || !d.dirty && !z))
      if (t) {
        const Z = d.run();
        if (z || i || k || (T ? Z.some((X, ge) => Jt(X, M[ge])) : Jt(Z, M))) {
          const X = Bn;
          gn();
          try {
            w && w(), Bn = d;
            const ge = [
              Z,
              // pass undefined as the old value when it's changed for the first time
              M === si ? void 0 : T && M[0] === si ? [] : M,
              _
            ];
            M = Z, a ? a(t, 3, ge) : (
              // @ts-expect-error
              t(...ge)
            );
          } finally {
            Bn = X, mn();
          }
        }
      } else
        d.run();
  };
  return l && l(j), d = new _a(h), d.scheduler = o ? () => o(j, !1) : j, _ = (z) => qu(z, !1, d), w = d.onStop = () => {
    const z = wi.get(d);
    if (z) {
      if (a)
        a(z, 4);
      else
        for (const Z of z) Z();
      wi.delete(d);
    }
  }, c && (d.onStop = () => {
    w(), c();
  }), t ? s ? j(!0) : M = d.run() : o ? o(j.bind(null, !0), !0) : d.run(), m.pause = d.pause.bind(d), m.resume = d.resume.bind(d), m.stop = m, m;
}
function Yt(e, t = 1 / 0, n) {
  if (t <= 0 || !Pe(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ ct(e))
    Yt(e.value, t, n);
  else if (ue(e))
    if (/* @__PURE__ */ hn(e) && !/* @__PURE__ */ Ft(e) && !/* @__PURE__ */ kt(e)) {
      const s = /* @__PURE__ */ ve(e);
      it(s, "iterate", ls);
      for (let i = 0; i < s.length; i++) {
        const r = s[i];
        Yt(/* @__PURE__ */ ct(r) ? r : St(r), t, n);
      }
    } else
      for (let s = 0; s < e.length; s++)
        Yt(e[s], t, n);
  else if (yi(e) || An(e))
    e.forEach((s) => {
      Yt(s, t, n);
    });
  else if (ha(e)) {
    for (const i in e)
      Yt(e[i], t, n);
    const s = /* @__PURE__ */ ve(e);
    for (const i of Object.getOwnPropertySymbols(s))
      Object.prototype.propertyIsEnumerable.call(s, i) && Yt(e[i], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function js(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    zi(i, t, n);
  }
}
function en(e, t, n, s) {
  if (xe(e)) {
    const i = js(e, t, n, s);
    return i && da(i) && i.catch((r) => {
      zi(r, t, n, void 0, !0);
    }), i;
  }
  if (ue(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(en(e[r], t, n, s));
    return i;
  }
}
function zi(e, t, n, s = !0, i = !1) {
  const r = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: l } = t && t.appContext.config || Me;
  if (t) {
    let a = t.parent;
    const c = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const d = a.ec;
      if (d && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!i || a.scope.active)) {
        for (let h = 0; h < d.length; h++)
          if (d[h](e, c, f) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      gn(), js(o, null, 10, [
        e,
        c,
        f
      ]), mn();
      return;
    }
  }
  Xu(e, n, r, s, l);
}
function Xu(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const pt = [];
let Pt = -1;
const Xt = [];
let Cn = null, ts = 0;
const Na = /* @__PURE__ */ Promise.resolve();
let _i = null;
function pi(e) {
  const t = _i || Na;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Zu(e) {
  let t = Pt + 1, n = pt.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = pt[s], r = Hs(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function po(e) {
  if (!(e.flags & 1)) {
    const t = Hs(e), n = pt[pt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Hs(n) ? pt.push(e) : pt.splice(Zu(t), 0, e), e.flags |= 1, za();
  }
}
function za() {
  _i || (_i = Na.then(Va));
}
function Ju(e) {
  if (!ue(e))
    Cn && e.id === -1 ? Cn.splice(ts + 1, 0, e) : e.flags & 1 || (Xt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Xt.push(e[t]);
  za();
}
function Ha(e, t, n, s = Pt + 1) {
  for (; s < pt.length; s++) {
    const i = pt[s];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t))
        continue;
      pt.splice(s, 1), s = e ? s - 1 : Pt, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function Ba(e, t, n = 0) {
  if (Xt.length) {
    let s = Xt, i = 0;
    if (t) {
      s = [];
      for (let o = 0; o < Xt.length; o++) {
        const l = Xt[o];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? Xt[i++] = l : s.push(l);
      }
    }
    const r = [...new Set(s)].sort((o, l) => Hs(o) - Hs(l));
    if (Xt.length = i, Cn) {
      for (let o = 0; o < r.length; o++)
        Cn.push(r[o]);
      return;
    }
    for (Cn = r, ts = 0; ts < Cn.length; ts++) {
      const o = Cn[ts];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    Cn = null, ts = 0;
  }
}
let ar = !1;
function Qu(e, t) {
  if (ar) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(Xt);
  e(), ar = !0;
  try {
    Ha(void 0, t), Ba(void 0, n, t);
  } finally {
    ar = !1;
  }
}
const Hs = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Va(e) {
  try {
    for (Pt = 0; Pt < pt.length; Pt++) {
      const t = pt[Pt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), js(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Pt < pt.length; Pt++) {
      const t = pt[Pt];
      t && (t.flags &= -2);
    }
    Pt = -1, pt.length = 0, Ba(), _i = null, (pt.length || Xt.length) && Va();
  }
}
let wt = null, Ua = null;
function ki(e) {
  const t = wt;
  return wt = e, Ua = e && e.type.__scopeId || null, t;
}
function ef(e, t = wt, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && al(-1);
    const r = ki(t), o = Gn.length;
    let l;
    try {
      l = e(...i);
    } finally {
      for (let a = Gn.length; a > o; a--) ac();
      ki(r), s._d && al(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Wa(e, t) {
  if (wt === null)
    return e;
  const n = Ui(wt), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, o, l, a = Me] = t[i];
    r && (xe(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && Yt(o), s.push({
      dir: r,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: l,
      modifiers: a
    }));
  }
  return e;
}
function zn(e, t, n, s) {
  let i = e;
  if (s === "beforeMount")
    e._mount = e;
  else if (s === "beforeUpdate") {
    const l = t && t._mount;
    l && (l._latest = e, e._mount = l);
  } else if (s === "mounted") {
    const l = e._latest;
    e._mount = e._latest = void 0, l && (i = l, l._mount = void 0);
  }
  const r = i.dirs, o = t && t.dirs;
  for (let l = 0; l < r.length; l++) {
    let a = r[l];
    o ? a.oldValue = o[l].value : s === "mounted" && a.oldValue !== void 0 && (a = xt({}, a, { oldValue: void 0 }));
    let c = a.dir[s];
    c && (gn(), en(c, n, 8, [
      e.el,
      a,
      i,
      t
    ]), mn());
  }
}
function ja(e, t, n = !1) {
  const s = Bf();
  if (s || rs) {
    let i = rs ? rs._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && xe(t) ? t.call(s && s.proxy) : t;
  }
}
const tf = /* @__PURE__ */ Symbol.for("v-scx"), nf = () => ja(tf);
function Nr(e, t, n) {
  return sf(e, t, n);
}
function sf(e, t, n = Me) {
  const { immediate: s, deep: i, flush: r, once: o } = n, l = xt({}, n), a = t && s || !t && r !== "post";
  let c;
  if (Us) {
    if (r === "sync") {
      const _ = nf();
      c = _.__watcherHandles || (_.__watcherHandles = []);
    } else if (!a) {
      const _ = () => {
      };
      return _.stop = Wn, _.resume = Wn, _.pause = Wn, _;
    }
  }
  let f = vn, d;
  if (f && wa() !== f.scope)
    if (f.scope.active) {
      const _ = f.scope.run(() => new ya());
      _.run(
        () => Tu(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              f = null, d && (d.i = null);
            })
          )
        )
      ), l.onStop = () => _.stop();
    } else
      f = null;
  l.call = (_, k, T) => en(_, f, k, T);
  let h = !1;
  r === "post" ? l.scheduler = (_) => {
    _.i = f, dt(_, f && f.suspense);
  } : r !== "sync" && (h = !0, l.scheduler = (_, k) => {
    k ? _() : po(_);
  }), l.augmentJob = (_) => {
    d = _, t && (_.flags |= 4), h && (_.flags |= 2, f && (_.id = f.uid, _.i = f));
  };
  const w = Yu(e, t, l);
  return Us && (c ? c.push(w) : a && w()), w;
}
const rf = /* @__PURE__ */ Symbol("_vte"), Hi = (e) => e.__isTeleport, cr = /* @__PURE__ */ Symbol("_leaveCb");
function of(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Nt) {
        t = n;
        break;
      }
  }
  return t;
}
function Ga(e) {
  if (!Ka(e))
    return Hi(e.type) && e.children ? of(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && xe(n.default))
      return n.default();
  }
}
function $s(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    $s(
      Hi(n.type) && Ga(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const s = n.isHydrating ? n.pendingBranch : n.activeBranch;
      s && $s(s, t.clone(s));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === ee && ue(e.children)) {
    const n = Xa(e.children, !1);
    n && $s(n, t);
  }
}
function zr(e) {
  if (e.component)
    return zr(e.component.subTree);
  if (e.type === ee) {
    const t = ue(e.children) && Xa(e.children, !1);
    return t ? zr(t) : void 0;
  }
  if (e.type !== Nt)
    return e;
}
// @__NO_SIDE_EFFECTS__
function zt(e, t) {
  return xe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    xt({ name: e.name }, t, { setup: e })
  ) : e;
}
function lf(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function tl(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const xi = /* @__PURE__ */ new WeakMap();
function Ms(e, t, n, s, i = !1) {
  if (ue(e)) {
    e.forEach(
      (k, T) => Ms(
        k,
        t && (ue(t) ? t[T] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (Ps(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Ms(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? Ui(s.component) : s.el, o = i ? null : r, { i: l, r: a } = e, c = t && t.r, f = l.refs === Me ? l.refs = {} : l.refs, d = l.setupState, h = /* @__PURE__ */ ve(d), w = d === Me ? ua : (k) => tl(f, k) ? !1 : ye(h, k), _ = (k, T) => !(T && tl(f, T));
  if (c != null && c !== a) {
    if (nl(t), Xe(c))
      f[c] = null, w(c) && (d[c] = null);
    else if (/* @__PURE__ */ ct(c)) {
      const k = t;
      _(c, k.k) && (c.value = null), k.k && (f[k.k] = null);
    }
  }
  if (xe(a))
    js(a, l, 12, [o, f]);
  else {
    const k = Xe(a), T = /* @__PURE__ */ ct(a);
    if (k || T) {
      const v = () => {
        if (e.f) {
          const m = k ? w(a) ? d[a] : f[a] : _() || !e.k ? a.value : f[e.k];
          if (i)
            ue(m) && fa(m, r);
          else if (ue(m))
            m.includes(r) || m.push(r);
          else if (k)
            f[a] = [r], w(a) && (d[a] = f[a]);
          else {
            const A = [r];
            _(a, e.k) && (a.value = A), e.k && (f[e.k] = A);
          }
        } else k ? (f[a] = o, w(a) && (d[a] = o)) : T && (_(a, e.k) && (a.value = o), e.k && (f[e.k] = o));
      };
      if (o) {
        const m = () => {
          v(), xi.delete(e);
        };
        m.id = -1, xi.set(e, m), dt(m, n);
      } else
        nl(e), v();
    }
  }
}
function nl(e) {
  const t = xi.get(e);
  t && (t.flags |= 8, xi.delete(e));
}
Di().requestIdleCallback;
Di().cancelIdleCallback;
const Ps = (e) => !!e.type.__asyncLoader, Ka = (e) => e.type.__isKeepAlive;
function af(e, t, n = vn, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      gn();
      const l = yo(n), a = en(t, n, e, o);
      return l(), mn(), a;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const qa = (e) => (t, n = vn) => {
  (!Us || e === "sp") && af(e, (...s) => t(...s), n);
}, ho = qa("m"), go = qa("um"), cf = "components";
function uf(e, t) {
  return df(cf, e, !0, t) || e;
}
const ff = /* @__PURE__ */ Symbol.for("v-ndc");
function df(e, t, n = !0, s = !1) {
  const i = wt || vn;
  if (i) {
    const r = i.type;
    {
      const l = Gf(
        r,
        !1
      );
      if (l && (l === t || l === gt(t) || l === Oi(gt(t))))
        return r;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      sl(i[e] || r[e], t) || // global registration
      sl(i.appContext[e], t)
    );
    return !o && s ? r : o;
  }
}
function sl(e, t) {
  return e && (e[t] || e[gt(t)] || e[Oi(gt(t))]);
}
function qe(e, t, n, s) {
  let i;
  const r = n, o = ue(e);
  if (o || Xe(e)) {
    const l = o && /* @__PURE__ */ hn(e);
    let a = !1, c = !1;
    l && (a = !/* @__PURE__ */ kt(e), c = /* @__PURE__ */ Ft(e), e = Ni(e)), i = new Array(e.length);
    for (let f = 0, d = e.length; f < d; f++)
      i[f] = t(
        a ? c ? Rn(St(e[f])) : St(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      i = [];
    else {
      i = new Array(e);
      for (let l = 0; l < e; l++)
        i[l] = t(l + 1, l, void 0, r);
    }
  else if (Pe(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (l, a) => t(l, a, void 0, r)
      );
    else {
      const l = Object.keys(e);
      i = new Array(l.length);
      for (let a = 0, c = l.length; a < c; a++) {
        const f = l[a];
        i[a] = t(e[f], f, a, r);
      }
    }
  else
    i = [];
  return i;
}
const Hr = (e) => e ? dc(e) ? Ui(e) : Hr(e.parent) : null, Os = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ xt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Hr(e.parent),
    $root: (e) => Hr(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      po(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = pi.bind(e.proxy)),
    $watch: (e) => Wn
  })
), ur = (e, t) => e !== Me && !e.__isScriptSetup && ye(e, t), pf = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: r, accessCache: o, type: l, appContext: a } = e;
    if (t[0] !== "$") {
      const h = o[t];
      if (h !== void 0)
        switch (h) {
          case 1:
            return s[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (ur(s, t))
          return o[t] = 1, s[t];
        if (ye(r, t))
          return o[t] = 3, r[t];
        if (n !== Me && ye(n, t))
          return o[t] = 4, n[t];
        o[t] = 0;
      }
    }
    const c = Os[t];
    let f, d;
    if (c)
      return t === "$attrs" && it(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (f = l.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== Me && ye(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      d = a.config.globalProperties, ye(d, t)
    )
      return d[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return ur(i, t) ? (i[t] = n, !0) : ye(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: r, type: o }
  }, l) {
    let a;
    return !!(n[l] || ur(t, l) || ye(r, l) || ye(s, l) || ye(Os, l) || ye(i.config.globalProperties, l) || (a = o.__cssModules) && a[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ye(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Ya() {
  return {
    app: null,
    config: {
      isNativeTag: ua,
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
let hf = 0;
function gf(e, t) {
  return function(s, i = null) {
    xe(s) || (s = xt({}, s)), i != null && !Pe(i) && (i = null);
    const r = Ya(), o = /* @__PURE__ */ new WeakSet(), l = [];
    let a = !1;
    const c = r.app = {
      _uid: hf++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: qf,
      get config() {
        return r.config;
      },
      set config(f) {
      },
      use(f, ...d) {
        return o.has(f) || (f && xe(f.install) ? (o.add(f), f.install(c, ...d)) : xe(f) && (o.add(f), f(c, ...d))), c;
      },
      mixin(f) {
        return c;
      },
      component(f, d) {
        return d ? (r.components[f] = d, c) : r.components[f];
      },
      directive(f, d) {
        return d ? (r.directives[f] = d, c) : r.directives[f];
      },
      mount(f, d, h) {
        if (!a) {
          const w = c._ceVNode || ce(s, i);
          return w.appContext = r, h === !0 ? h = "svg" : h === !1 && (h = void 0), e(w, f, h), a = !0, c._container = f, f.__vue_app__ = c, Ui(w.component);
        }
      },
      onUnmount(f) {
        l.push(f);
      },
      unmount() {
        a && (en(
          l,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(f, d) {
        return r.provides[f] = d, c;
      },
      runWithContext(f) {
        const d = rs;
        rs = c;
        try {
          return f();
        } finally {
          rs = d;
        }
      }
    };
    return c;
  };
}
let rs = null;
const mf = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${gt(t)}Modifiers`] || e[`${Ln(t)}Modifiers`];
function vf(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || Me;
  let i = n;
  const r = t.startsWith("update:"), o = r && mf(s, t.slice(7));
  o && (o.trim && (i = n.map((f) => Xe(f) ? f.trim() : f)), o.number && (i = i.map(so)));
  let l, a = s[l = sr(t)] || // also try camelCase event handler (#2249)
  s[l = sr(gt(t))];
  !a && r && (a = s[l = sr(Ln(t))]), a && en(
    a,
    e,
    6,
    i
  );
  const c = s[l + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, en(
      c,
      e,
      6,
      i
    );
  }
}
function bf(e, t, n = !1) {
  const s = t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let o = {};
  return r ? (ue(r) ? r.forEach((l) => o[l] = null) : xt(o, r), Pe(e) && s.set(e, o), o) : (Pe(e) && s.set(e, null), null);
}
function Bi(e, t) {
  return !e || !$i(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ye(e, t[0].toLowerCase() + t.slice(1)) || ye(e, Ln(t)) || ye(e, t));
}
function il(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [r],
    slots: o,
    attrs: l,
    emit: a,
    render: c,
    renderCache: f,
    props: d,
    data: h,
    setupState: w,
    ctx: _,
    inheritAttrs: k
  } = e, T = ki(e);
  let v, m;
  try {
    if (n.shapeFlag & 4) {
      const M = i || s, j = M;
      v = Zt(
        c.call(
          j,
          M,
          f,
          d,
          w,
          h,
          _
        )
      ), m = l;
    } else {
      const M = t;
      v = Zt(
        M.length > 1 ? M(
          d,
          { attrs: l, slots: o, emit: a }
        ) : M(
          d,
          null
        )
      ), m = t.props ? l : yf(l);
    }
  } catch (M) {
    Gn.length = 0, zi(M, e, 1), v = ce(Nt);
  }
  let A = v;
  if (m && k !== !1) {
    const M = Object.keys(m), { shapeFlag: j } = A;
    M.length && j & 7 && (r && M.some(Mi) && (m = wf(
      m,
      r
    )), A = as(A, m, !1, !0));
  }
  if (n.dirs && (A = as(A, null, !1, !0), A.dirs = A.dirs ? A.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const M = Hi(A.type) && Ga(A) || A;
    $s(M, n.transition);
  }
  return v = A, ki(T), v;
}
function Xa(e, t = !0) {
  let n;
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    if (bo(i)) {
      if (i.type !== Nt || i.children === "v-if") {
        if (n)
          return;
        n = i;
      }
    } else
      return;
  }
  return n;
}
const yf = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || $i(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, wf = (e, t) => {
  const n = {};
  for (const s in e)
    (!Mi(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function _f(e, t, n) {
  const { props: s, children: i, component: r } = e, { props: o, children: l, patchFlag: a } = t, c = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? rl(s, o, c) : !!o;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let d = 0; d < f.length; d++) {
        const h = f[d];
        if (Za(o, s, h) && !Bi(c, h))
          return !0;
      }
    }
  } else
    return (i || l) && (!l || !l.$stable) ? !0 : s === o ? !1 : s ? o ? rl(s, o, c) : !0 : !!o;
  return !1;
}
function rl(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const r = s[i];
    if (!ye(e, r) || Za(t, e, r) && !Bi(n, r))
      return !0;
  }
  return !1;
}
function Za(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && Pe(s) && Pe(i) ? !Fi(s, i) : s !== i;
}
function kf({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s, e = i), i === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const Ja = {}, Qa = () => Object.create(Ja), ec = (e) => Object.getPrototypeOf(e) === Ja;
function xf(e, t, n, s = !1) {
  const i = {}, r = Qa();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), tc(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ Uu(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function Sf(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: o }
  } = e, l = /* @__PURE__ */ ve(i), [a] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const f = e.vnode.dynamicProps;
      for (let d = 0; d < f.length; d++) {
        let h = f[d];
        if (Bi(e.emitsOptions, h))
          continue;
        const w = t[h];
        if (a)
          if (ye(r, h))
            w !== r[h] && (r[h] = w, c = !0);
          else {
            const _ = gt(h);
            i[_] = Br(
              a,
              l,
              _,
              w,
              e,
              !1
            );
          }
        else
          w !== r[h] && (r[h] = w, c = !0);
      }
    }
  } else {
    tc(e, t, i, r) && (c = !0);
    let f;
    for (const d in l)
      (!t || // for camelCase
      !ye(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Ln(d)) === d || !ye(t, f))) && (a ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[f] !== void 0) && (i[d] = Br(
        a,
        l,
        d,
        void 0,
        e,
        !0
      )) : delete i[d]);
    if (r !== l)
      for (const d in r)
        (!t || !ye(t, d)) && (delete r[d], c = !0);
  }
  c && fn(e.attrs, "set", "");
}
function tc(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let o = !1, l;
  if (t)
    for (let a in t) {
      if (Is(a))
        continue;
      const c = t[a];
      let f;
      i && ye(i, f = gt(a)) ? !r || !r.includes(f) ? n[f] = c : (l || (l = {}))[f] = c : Bi(e.emitsOptions, a) || (!(a in s) || c !== s[a]) && (s[a] = c, o = !0);
    }
  if (r) {
    const a = /* @__PURE__ */ ve(n), c = l || Me;
    for (let f = 0; f < r.length; f++) {
      const d = r[f];
      n[d] = Br(
        i,
        a,
        d,
        c[d],
        e,
        !ye(c, d)
      );
    }
  }
  return o;
}
function Br(e, t, n, s, i, r) {
  const o = e[n];
  if (o != null) {
    const l = ye(o, "default");
    if (l && s === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && xe(a)) {
        const { propsDefaults: c } = i;
        if (n in c)
          s = c[n];
        else {
          const f = yo(i);
          s = c[n] = a.call(
            null,
            t
          ), f();
        }
      } else
        s = a;
      i.ce && i.ce._setProp(n, s);
    }
    o[
      0
      /* shouldCast */
    ] && (r && !l ? s = !1 : o[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Ln(n)) && (s = !0));
  }
  return s;
}
function Tf(e, t, n = !1) {
  const s = t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, o = {}, l = [];
  if (!r)
    return Pe(e) && s.set(e, Vn), Vn;
  if (ue(r))
    for (let c = 0; c < r.length; c++) {
      const f = gt(r[c]);
      ol(f) && (o[f] = Me);
    }
  else if (r)
    for (const c in r) {
      const f = gt(c);
      if (ol(f)) {
        const d = r[c], h = o[f] = ue(d) || xe(d) ? { type: d } : xt({}, d), w = h.type;
        let _ = !1, k = !0;
        if (ue(w))
          for (let T = 0; T < w.length; ++T) {
            const v = w[T], m = xe(v) && v.name;
            if (m === "Boolean") {
              _ = !0;
              break;
            } else m === "String" && (k = !1);
          }
        else
          _ = xe(w) && w.name === "Boolean";
        h[
          0
          /* shouldCast */
        ] = _, h[
          1
          /* shouldCastTrue */
        ] = k, (_ || ye(h, "default")) && l.push(f);
      }
    }
  const a = [o, l];
  return Pe(e) && s.set(e, a), a;
}
function ol(e) {
  return e[0] !== "$" && !Is(e);
}
const mo = (e) => e === "_" || e === "_ctx" || e === "$stable", vo = (e) => ue(e) ? e.map(Zt) : [Zt(e)], Cf = (e, t, n) => {
  if (t._n)
    return t;
  const s = ef((...i) => vo(t(...i)), n);
  return s._c = !1, s;
}, nc = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (mo(i)) continue;
    const r = e[i];
    if (xe(r))
      t[i] = Cf(i, r, s);
    else if (r != null) {
      const o = vo(r);
      t[i] = () => o;
    }
  }
}, sc = (e, t) => {
  const n = vo(t);
  e.slots.default = () => n;
}, ic = (e, t, n) => {
  for (const s in t)
    (n || !mo(s)) && (e[s] = t[s]);
}, Ef = (e, t, n) => {
  const s = e.slots = Qa();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (ic(s, t, n), n && ga(s, "_", i, !0)) : nc(t, s);
  } else t && sc(e, t);
}, Af = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, o = Me;
  if (s.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? r = !1 : ic(i, t, n) : (r = !t.$stable, nc(t, i)), o = t;
  } else t && (sc(e, t), o = { default: 1 });
  if (r)
    for (const l in i)
      !mo(l) && o[l] == null && delete i[l];
}, dt = Pf;
function If(e) {
  return Rf(e);
}
function Rf(e, t) {
  const n = Di();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: r,
    createElement: o,
    createText: l,
    createComment: a,
    setText: c,
    setElementText: f,
    parentNode: d,
    nextSibling: h,
    setScopeId: w = Wn,
    insertStaticContent: _
  } = e, k = (g, b, R, F = null, P = null, D = null, B = void 0, V = null, O = !!b.dynamicChildren) => {
    if (g === b)
      return;
    g && !ys(g, b) && (F = bt(g), Fe(g, P, D, !0), g = null), b.patchFlag === -2 && (O = !1, b.dynamicChildren = null), b.dynamicChildren && g && g.dynamicChildren && g.dynamicChildren.hasOnce && (b.dynamicChildren === Vn && (b.dynamicChildren = []), b.dynamicChildren.hasOnce = !0);
    const { type: $, ref: H, shapeFlag: W } = b;
    switch ($) {
      case Vi:
        T(g, b, R, F);
        break;
      case Nt:
        v(g, b, R, F);
        break;
      case hi:
        g == null && m(b, R, F, B);
        break;
      case ee:
        et(
          g,
          b,
          R,
          F,
          P,
          D,
          B,
          V,
          O
        );
        break;
      default:
        W & 1 ? j(
          g,
          b,
          R,
          F,
          P,
          D,
          B,
          V,
          O
        ) : W & 6 ? Ce(
          g,
          b,
          R,
          F,
          P,
          D,
          B,
          V,
          O
        ) : (W & 64 || W & 128) && $.process(
          g,
          b,
          R,
          F,
          P,
          D,
          B,
          V,
          O,
          be
        );
    }
    H != null && P ? Ms(H, g && g.ref, D, b || g, !b) : H == null && g && g.ref != null && Ms(g.ref, null, D, g, !0);
  }, T = (g, b, R, F) => {
    if (g == null)
      s(
        b.el = l(b.children),
        R,
        F
      );
    else {
      const P = b.el = g.el;
      b.children !== g.children && c(P, b.children);
    }
  }, v = (g, b, R, F) => {
    g == null ? s(
      b.el = a(b.children || ""),
      R,
      F
    ) : b.el = g.el;
  }, m = (g, b, R, F) => {
    [g.el, g.anchor] = _(
      g.children,
      b,
      R,
      F,
      g.el,
      g.anchor
    );
  }, A = ({ el: g, anchor: b }, R, F) => {
    let P;
    for (; g && g !== b; )
      P = h(g), s(g, R, F), g = P;
    s(b, R, F);
  }, M = ({ el: g, anchor: b }) => {
    let R;
    for (; g && g !== b; )
      R = h(g), i(g), g = R;
    i(b);
  }, j = (g, b, R, F, P, D, B, V, O) => {
    if (b.type === "svg" ? B = "svg" : b.type === "math" && (B = "mathml"), g == null)
      z(
        b,
        R,
        F,
        P,
        D,
        B,
        V,
        O
      );
    else {
      const $ = g.el && g.el._isVueCE ? g.el : null;
      try {
        $ && $._beginPatch(), ge(
          g,
          b,
          P,
          D,
          B,
          V,
          O
        );
      } finally {
        $ && $._endPatch();
      }
    }
  }, z = (g, b, R, F, P, D, B, V) => {
    let O, $;
    const { props: H, shapeFlag: W, transition: K, dirs: J } = g;
    if (O = g.el = o(
      g.type,
      D,
      H && H.is,
      H
    ), W & 8 ? f(O, g.children) : W & 16 && X(
      g.children,
      O,
      null,
      F,
      P,
      fr(g, D),
      B,
      V
    ), J && zn(g, null, F, "created"), Z(O, g, g.scopeId, B, F), H) {
      for (const le in H)
        le !== "value" && !Is(le) && r(O, le, null, H[le], D, F);
      "value" in H && r(O, "value", null, H.value, D), ($ = H.onVnodeBeforeMount) && jt($, F, g);
    }
    J && zn(g, null, F, "beforeMount");
    const oe = Lf(P, K);
    oe ? K.beforeEnter(O) : K && !K.persisted && (O[Mf] = !0), s(O, b, R), (($ = H && H.onVnodeMounted) || oe || J) && dt(() => {
      try {
        $ && jt($, F, g), oe && K.enter(O), J && zn(g, null, F, "mounted");
      } finally {
      }
    }, P);
  }, Z = (g, b, R, F, P) => {
    if (R && w(g, R), F)
      for (let D = 0; D < F.length; D++)
        w(g, F[D]);
    if (P) {
      let D = P.subTree;
      if (b === D || lc(D.type) && (D.ssContent === b || D.ssFallback === b)) {
        const B = P.vnode;
        Z(
          g,
          B,
          B.scopeId,
          B.slotScopeIds,
          P.parent
        );
      }
    }
  }, X = (g, b, R, F, P, D, B, V, O = 0) => {
    for (let $ = O; $ < g.length; $++) {
      const H = g[$] = V ? un(g[$]) : Zt(g[$]);
      k(
        null,
        H,
        b,
        R,
        F,
        P,
        D,
        B,
        V
      );
    }
  }, ge = (g, b, R, F, P, D, B) => {
    const V = b.el = g.el;
    let { patchFlag: O, dynamicChildren: $, dirs: H } = b;
    O |= g.patchFlag & 16;
    const W = g.props || Me, K = b.props || Me;
    let J;
    if (R && Hn(R, !1), (J = K.onVnodeBeforeUpdate) && jt(J, R, b, g), H && zn(b, g, R, "beforeUpdate"), R && Hn(R, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    $ && (!g.dynamicChildren || g.dynamicChildren.length !== $.length) && (O = 0, B = !1, $ = null), (W.innerHTML && K.innerHTML == null || W.textContent && K.textContent == null) && f(V, ""), $ ? rt(
      g.dynamicChildren,
      $,
      V,
      R,
      F,
      fr(b, P),
      D
    ) : B || Be(
      g,
      b,
      V,
      null,
      R,
      F,
      fr(b, P),
      D,
      !1
    ), O > 0) {
      if (O & 16)
        Oe(V, W, K, R, P);
      else if (O & 2 && W.class !== K.class && r(V, "class", null, K.class, P), O & 4 && r(V, "style", W.style, K.style, P), O & 8) {
        const oe = b.dynamicProps;
        for (let le = 0; le < oe.length; le++) {
          const he = oe[le], Ee = W[he], Ne = K[he];
          (Ne !== Ee || he === "value") && r(V, he, Ee, Ne, P, R);
        }
      }
      O & 1 && g.children !== b.children && f(V, b.children);
    } else !B && $ == null && Oe(V, W, K, R, P);
    ((J = K.onVnodeUpdated) || H) && dt(() => {
      J && jt(J, R, b, g), H && zn(b, g, R, "updated");
    }, F);
  }, rt = (g, b, R, F, P, D, B) => {
    for (let V = 0; V < b.length; V++) {
      const O = g[V], $ = b[V], H = O.el || Ds(O), W = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        H && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (O.type === ee || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ys(O, $) || // - In the case of a component, it could contain anything.
        O.shapeFlag & 198) ? d(H) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          R
        )
      );
      k(
        O,
        $,
        W,
        null,
        F,
        P,
        D,
        B,
        !0
      );
    }
  }, Oe = (g, b, R, F, P) => {
    if (b !== R) {
      if (b !== Me)
        for (const D in b)
          !Is(D) && !(D in R) && r(
            g,
            D,
            b[D],
            null,
            P,
            F
          );
      for (const D in R) {
        if (Is(D)) continue;
        const B = R[D], V = b[D];
        B !== V && D !== "value" && r(g, D, V, B, P, F);
      }
      "value" in R && r(g, "value", b.value, R.value, P);
    }
  }, et = (g, b, R, F, P, D, B, V, O) => {
    const $ = b.el = g ? g.el : l(""), H = b.anchor = g ? g.anchor : l("");
    let { patchFlag: W, dynamicChildren: K, slotScopeIds: J } = b;
    J && (V = V ? V.concat(J) : J), g == null ? (s($, R, F), s(H, R, F), X(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      b.children || [],
      R,
      H,
      P,
      D,
      B,
      V,
      O
    )) : W > 0 && W & 64 && K && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    g.dynamicChildren && g.dynamicChildren.length === K.length ? (rt(
      g.dynamicChildren,
      K,
      R,
      P,
      D,
      B,
      V
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (b.key != null || P && b === P.subTree) && rc(
      g,
      b,
      !0
      /* shallow */
    )) : Be(
      g,
      b,
      R,
      H,
      P,
      D,
      B,
      V,
      O
    );
  }, Ce = (g, b, R, F, P, D, B, V, O) => {
    b.slotScopeIds = V, g == null ? b.shapeFlag & 512 ? P.ctx.activate(
      b,
      R,
      F,
      B,
      O
    ) : tt(
      b,
      R,
      F,
      P,
      D,
      B,
      O
    ) : de(g, b, O);
  }, tt = (g, b, R, F, P, D, B) => {
    const V = g.component = Hf(
      g,
      F,
      P
    );
    if (Ka(g) && (V.ctx.renderer = be), Vf(V, !1, B), V.asyncDep) {
      if (P && P.registerDep(
        V,
        pe,
        B,
        D
      ), !g.el) {
        const O = V.subTree = ce(Nt);
        v(null, O, b, R), g.placeholder = O.el;
      }
    } else
      pe(
        V,
        g,
        b,
        R,
        P,
        D,
        B
      );
  }, de = (g, b, R) => {
    const F = b.component = g.component;
    if (_f(g, b, R))
      if (F.asyncDep && !F.asyncResolved) {
        b.el = g.el, b.placeholder = g.placeholder, se(F, b, R);
        return;
      } else
        F.next = b, F.update();
    else
      b.el = g.el, b.placeholder = g.placeholder, F.vnode = b;
  }, pe = (g, b, R, F, P, D, B) => {
    const V = () => {
      if (g.isMounted) {
        let { next: W, bu: K, u: J, parent: oe, vnode: le } = g;
        {
          const ze = oc(g);
          if (ze) {
            W && (W.el = le.el, se(g, W, B)), ze.asyncDep.then(() => {
              const je = () => {
                g.job.flags & 8 || (P && P.pendingBranch ? dt(je, P) : $());
              };
              je.flags = 48, dt(je, P);
            });
            return;
          }
        }
        let he = W, Ee;
        Hn(g, !1), W ? (W.el = le.el, se(g, W, B)) : W = le, K && di(K), (Ee = W.props && W.props.onVnodeBeforeUpdate) && jt(Ee, oe, W, le), Hn(g, !0);
        const Ne = il(g), nt = g.subTree;
        g.subTree = Ne, k(
          nt,
          Ne,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          d(
            nt.el || Ds(nt)
          ),
          // anchor may have changed if it's in a fragment
          bt(nt),
          g,
          P,
          D
        ), W.el = Ne.el, he === null && kf(g, Ne.el), J && dt(J, P), (Ee = W.props && W.props.onVnodeUpdated) && dt(
          () => jt(Ee, oe, W, le),
          P
        );
      } else {
        let W;
        const { el: K, props: J } = b, { bm: oe, m: le, parent: he, root: Ee, type: Ne } = g, nt = Ps(b);
        Hn(g, !1), oe && di(oe), !nt && (W = J && J.onVnodeBeforeMount) && jt(W, he, b), Hn(g, !0);
        {
          Ee.ce && Ee.ce._hasShadowRoot() && Ee.ce._injectChildStyle(
            Ne,
            g.parent ? g.parent.type : void 0
          );
          const ze = g.subTree = il(g);
          k(
            null,
            ze,
            R,
            F,
            g,
            P,
            D
          ), b.el = ze.el;
        }
        if (le && dt(le, P), !nt && (W = J && J.onVnodeMounted)) {
          const ze = b;
          dt(
            () => jt(W, he, ze),
            P
          );
        }
        (b.shapeFlag & 256 || he && Ps(he.vnode) && he.vnode.shapeFlag & 256) && g.a && dt(g.a, P), g.isMounted = !0, b = R = F = null;
      }
    };
    g.scope.on();
    const O = g.effect = new _a(V);
    g.scope.off();
    const $ = g.update = O.run.bind(O), H = g.job = O.runIfDirty.bind(O);
    H.i = g, H.id = g.uid, O.scheduler = () => po(H), Hn(g, !0), $();
  }, se = (g, b, R) => {
    b.component = g;
    const F = g.vnode.props;
    g.vnode = b, g.next = null, Sf(g, b.props, F, R), Af(g, b.children, R), gn(), Ha(g), mn();
  }, Be = (g, b, R, F, P, D, B, V, O = !1) => {
    const $ = g && g.children, H = g ? g.shapeFlag : 0, W = b.children, { patchFlag: K, shapeFlag: J } = b;
    if (K > 0) {
      if (K & 128) {
        ut(
          $,
          W,
          R,
          F,
          P,
          D,
          B,
          V,
          O
        );
        return;
      } else if (K & 256) {
        We(
          $,
          W,
          R,
          F,
          P,
          D,
          B,
          V,
          O
        );
        return;
      }
    }
    J & 8 ? (H & 16 && vt($, P, D), W !== $ && f(R, W)) : H & 16 ? J & 16 ? ut(
      $,
      W,
      R,
      F,
      P,
      D,
      B,
      V,
      O
    ) : vt($, P, D, !0) : (H & 8 && f(R, ""), J & 16 && X(
      W,
      R,
      F,
      P,
      D,
      B,
      V,
      O
    ));
  }, We = (g, b, R, F, P, D, B, V, O) => {
    g = g || Vn, b = b || Vn;
    const $ = g.length, H = b.length, W = Math.min($, H);
    let K;
    for (K = 0; K < W; K++) {
      const J = b[K] = O ? un(b[K]) : Zt(b[K]);
      k(
        g[K],
        J,
        R,
        null,
        P,
        D,
        B,
        V,
        O
      );
    }
    $ > H ? vt(
      g,
      P,
      D,
      !0,
      !1,
      W
    ) : X(
      b,
      R,
      F,
      P,
      D,
      B,
      V,
      O,
      W
    );
  }, ut = (g, b, R, F, P, D, B, V, O) => {
    let $ = 0;
    const H = b.length;
    let W = g.length - 1, K = H - 1;
    for (; $ <= W && $ <= K; ) {
      const J = g[$], oe = b[$] = O ? un(b[$]) : Zt(b[$]);
      if (ys(J, oe))
        k(
          J,
          oe,
          R,
          null,
          P,
          D,
          B,
          V,
          O
        );
      else
        break;
      $++;
    }
    for (; $ <= W && $ <= K; ) {
      const J = g[W], oe = b[K] = O ? un(b[K]) : Zt(b[K]);
      if (ys(J, oe))
        k(
          J,
          oe,
          R,
          null,
          P,
          D,
          B,
          V,
          O
        );
      else
        break;
      W--, K--;
    }
    if ($ > W) {
      if ($ <= K) {
        const J = K + 1, oe = J < H ? b[J].el : F;
        for (; $ <= K; )
          k(
            null,
            b[$] = O ? un(b[$]) : Zt(b[$]),
            R,
            oe,
            P,
            D,
            B,
            V,
            O
          ), $++;
      }
    } else if ($ > K)
      for (; $ <= W; )
        Fe(g[$], P, D, !0), $++;
    else {
      const J = $, oe = $, le = /* @__PURE__ */ new Map();
      for ($ = oe; $ <= K; $++) {
        const Ge = b[$] = O ? un(b[$]) : Zt(b[$]);
        Ge.key != null && le.set(Ge.key, $);
      }
      let he, Ee = 0;
      const Ne = K - oe + 1;
      let nt = !1, ze = 0;
      const je = new Array(Ne);
      for ($ = 0; $ < Ne; $++) je[$] = 0;
      for ($ = J; $ <= W; $++) {
        const Ge = g[$];
        if (Ee >= Ne) {
          Fe(Ge, P, D, !0);
          continue;
        }
        let st;
        if (Ge.key != null)
          st = le.get(Ge.key);
        else
          for (he = oe; he <= K; he++)
            if (je[he - oe] === 0 && ys(Ge, b[he])) {
              st = he;
              break;
            }
        st === void 0 ? Fe(Ge, P, D, !0) : (je[st - oe] = $ + 1, st >= ze ? ze = st : nt = !0, k(
          Ge,
          b[st],
          R,
          null,
          P,
          D,
          B,
          V,
          O
        ), Ee++);
      }
      const Tt = nt ? $f(je) : Vn;
      for (he = Tt.length - 1, $ = Ne - 1; $ >= 0; $--) {
        const Ge = oe + $, st = b[Ge], nn = b[Ge + 1], wn = Ge + 1 < H ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          nn.el || Ds(nn)
        ) : F;
        je[$] === 0 ? k(
          null,
          st,
          R,
          wn,
          P,
          D,
          B,
          V,
          O
        ) : nt && (he < 0 || $ !== Tt[he] ? Je(st, R, wn, 2) : he--);
      }
    }
  }, Je = (g, b, R, F, P = null) => {
    const { el: D, type: B, transition: V, children: O, shapeFlag: $ } = g;
    if ($ & 6) {
      Je(g.component.subTree, b, R, F);
      return;
    }
    if ($ & 128) {
      g.suspense.move(b, R, F);
      return;
    }
    if ($ & 64) {
      B.move(g, b, R, be);
      return;
    }
    if (B === ee) {
      s(D, b, R);
      for (let W = 0; W < O.length; W++)
        Je(O[W], b, R, F);
      s(g.anchor, b, R);
      return;
    }
    if (B === hi) {
      A(g, b, R);
      return;
    }
    if (F !== 2 && $ & 1 && V)
      if (F === 0)
        V.persisted && !D[cr] ? s(D, b, R) : (V.beforeEnter(D), s(D, b, R), dt(() => V.enter(D), P));
      else {
        const { leave: W, delayLeave: K, afterLeave: J } = V, oe = () => {
          g.ctx.isUnmounted ? i(D) : s(D, b, R);
        }, le = () => {
          const he = D._isLeaving || !!D[cr];
          D._isLeaving && D[cr](
            !0
            /* cancelled */
          ), V.persisted && !he ? oe() : W(D, () => {
            oe(), J && J();
          });
        };
        K ? K(D, oe, le) : le();
      }
    else
      s(D, b, R);
  }, Fe = (g, b, R, F = !1, P = !1) => {
    const {
      type: D,
      props: B,
      ref: V,
      children: O,
      dynamicChildren: $,
      shapeFlag: H,
      patchFlag: W,
      dirs: K,
      cacheIndex: J,
      memo: oe
    } = g;
    if ((W === -2 || $ && $.hasOnce) && (P = !1), V != null && (gn(), Ms(V, null, R, g, !0), mn()), J != null && (!g.ctx || g.ctx === b) && (b.renderCache[J] = void 0), H & 256 && b.ctx.deactivate(g))
      return;
    const le = H & 1 && K, he = !Ps(g);
    let Ee;
    if (he && (Ee = B && B.onVnodeBeforeUnmount) && jt(Ee, b, g), H & 6)
      $n(g.component, R, F);
    else {
      if (H & 128) {
        g.suspense.unmount(R, F);
        return;
      }
      le && zn(g, null, b, "beforeUnmount"), H & 64 ? g.type.remove(
        g,
        b,
        R,
        be,
        F
      ) : $ && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !$.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (D !== ee || W > 0 && W & 64) ? vt(
        $,
        b,
        R,
        !1,
        !0
      ) : (D === ee && W & 384 || !P && H & 16) && vt(O, b, R), F && mt(g);
    }
    const Ne = oe != null && J == null;
    (he && (Ee = B && B.onVnodeUnmounted) || le || Ne) && dt(() => {
      Ee && jt(Ee, b, g), le && zn(g, null, b, "unmounted"), Ne && (g.el = null);
    }, R);
  }, mt = (g) => {
    const { type: b, el: R, anchor: F, transition: P } = g, D = b === ee;
    if (D && !P) {
      It(R, F);
      return;
    }
    if (b === hi) {
      M(g), P && !P.persisted && P.afterLeave && P.afterLeave();
      return;
    }
    const B = D ? zr(g) : g, V = () => {
      D ? d(R) && It(R, F) : i(R), P && !P.persisted && P.afterLeave && P.afterLeave();
    };
    if (B && B.shapeFlag & 1 && P && !P.persisted) {
      const { leave: O, delayLeave: $ } = P, H = B.el, W = () => O(H, V);
      $ ? $(H, V, W) : W();
    } else
      V();
  }, It = (g, b) => {
    let R;
    for (; g !== b; )
      R = h(g), i(g), g = R;
    i(b);
  }, $n = (g, b, R) => {
    const { bum: F, scope: P, job: D, subTree: B, um: V, m: O, a: $ } = g;
    ll(O), ll($), F && di(F), P.stop(), D ? (D.flags |= 8, Fe(B, g, b, R)) : B && (B.transition = g.vnode.transition, Fe(B, g, b, R)), V && dt(V, b);
    const H = () => {
      g.isUnmounted = !0;
    };
    H.flags = 16, dt(H, b);
  }, vt = (g, b, R, F = !1, P = !1, D = 0) => {
    for (let B = D; B < g.length; B++)
      Fe(g[B], b, R, F, P);
  }, bt = (g) => {
    if (g.shapeFlag & 6)
      return bt(g.component.subTree);
    if (g.shapeFlag & 128)
      return g.suspense.next();
    const b = h(g.anchor || g.el), R = b && b[rf];
    return R ? h(R) : b;
  }, tn = (g, b, R) => {
    const F = g && b._vnode ? void 0 : g && g.component ? g.component.uid : zf();
    Qu(() => {
      g == null ? b._vnode && Fe(b._vnode, null, null, !0) : k(
        b._vnode || null,
        g,
        b,
        null,
        null,
        null,
        R
      ), b._vnode = g;
    }, F);
  }, be = {
    p: k,
    um: Fe,
    m: Je,
    r: mt,
    mt: tt,
    mc: X,
    pc: Be,
    pbc: rt,
    n: bt,
    o: e
  };
  return {
    render: tn,
    hydrate: void 0,
    createApp: gf(tn)
  };
}
function fr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Hn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Lf(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function rc(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (ue(s) && ue(i))
    for (let r = 0; r < s.length; r++) {
      const o = s[r];
      let l = i[r];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = i[r] = un(i[r]), l.el = o.el), !n && l.patchFlag !== -2 && rc(o, l)), l.type === Vi && (l.patchFlag === -1 && (l = i[r] = un(l)), l.el = o.el), l.type === Nt && !l.el && (l.el = o.el);
    }
}
function $f(e) {
  const t = e.slice(), n = [0];
  let s, i, r, o, l;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const c = e[s];
    if (c !== 0) {
      if (i = n[n.length - 1], e[i] < c) {
        t[s] = i, n.push(s);
        continue;
      }
      for (r = 0, o = n.length - 1; r < o; )
        l = r + o >> 1, e[n[l]] < c ? r = l + 1 : o = l;
      c < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, o = n[r - 1]; r-- > 0; )
    n[r] = o, o = t[o];
  return n;
}
function oc(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : oc(t);
}
function ll(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Ds(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Ds(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Ds(n.activeBranch) : null;
}
const lc = (e) => e.__isSuspense, Mf = /* @__PURE__ */ Symbol("_deferredEnter");
function Pf(e, t) {
  t && t.pendingBranch ? ue(e) ? t.effects.push(...e) : t.effects.push(e) : Ju(e);
}
const ee = /* @__PURE__ */ Symbol.for("v-fgt"), Vi = /* @__PURE__ */ Symbol.for("v-txt"), Nt = /* @__PURE__ */ Symbol.for("v-cmt"), hi = /* @__PURE__ */ Symbol.for("v-stc"), Gn = [];
let _t = null;
function S(e = !1) {
  Gn.push(_t = e ? null : []);
}
function ac() {
  Gn.pop(), _t = Gn[Gn.length - 1] || null;
}
let Bs = 1;
function al(e, t = !1) {
  Bs += e, e < 0 && _t && t && (_t.hasOnce = !0);
}
function cc(e) {
  return e.dynamicChildren = Bs > 0 ? _t || Vn : null, ac(), Bs > 0 && _t && _t.push(e), e;
}
function C(e, t, n, s, i, r) {
  return cc(
    p(
      e,
      t,
      n,
      s,
      i,
      r,
      !0
    )
  );
}
function In(e, t, n, s, i) {
  return cc(
    ce(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function bo(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function ys(e, t) {
  return e.type === t.type && e.key === t.key;
}
const uc = ({ key: e }) => e ?? null, gi = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Xe(e) || /* @__PURE__ */ ct(e) || xe(e) ? { i: wt, r: e, k: t, f: !!n } : e : null);
function p(e, t = null, n = null, s = 0, i = null, r = e === ee ? 0 : 1, o = !1, l = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && uc(t),
    ref: t && gi(t),
    scopeId: Ua,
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
    shapeFlag: r,
    patchFlag: s,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: wt
  };
  return l ? (Si(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= Xe(n) ? 8 : 16), Bs > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  _t && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && _t.push(a), a;
}
const ce = Of;
function Of(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === ff) && (e = Nt), bo(e)) {
    const l = as(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Si(l, n), Bs > 0 && !r && _t && (l.shapeFlag & 6 ? _t[_t.indexOf(e)] = l : _t.push(l)), l.patchFlag = -2, l;
  }
  if (Kf(e) && (e = e.__vccOpts), t) {
    t = Df(t);
    let { class: l, style: a } = t;
    l && !Xe(l) && (t.class = fe(l)), Pe(a) && (/* @__PURE__ */ fo(a) && !ue(a) && (a = xt({}, a)), t.style = At(a));
  }
  const o = Xe(e) ? 1 : lc(e) ? 128 : Hi(e) ? 64 : Pe(e) ? 4 : xe(e) ? 2 : 0;
  return p(
    e,
    t,
    n,
    s,
    i,
    o,
    r,
    !0
  );
}
function Df(e) {
  return e ? /* @__PURE__ */ fo(e) ? xt({}, e) : ec(e) ? xt({}, e[hc] || e) : e : null;
}
function as(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: l, transition: a } = e, c = t ? Ff(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && uc(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? ue(r) ? r.concat(gi(t)) : [r, gi(t)] : gi(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ee ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && as(e.ssContent),
    ssFallback: e.ssFallback && as(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && s && $s(
    f,
    a.clone(f)
  ), f;
}
function mi(e = " ", t = 0) {
  return ce(Vi, null, e, t);
}
function vi(e, t) {
  const n = ce(hi, null, e);
  return n.staticCount = t, n;
}
function ne(e = "", t = !1) {
  return t ? (S(), In(Nt, null, e)) : ce(Nt, null, e);
}
function Zt(e) {
  return e == null || typeof e == "boolean" ? ce(Nt) : ue(e) ? ce(
    ee,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : bo(e) ? un(e) : ce(Vi, null, String(e));
}
function un(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : as(e);
}
function Si(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (ue(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Si(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !ec(t) ? t._ctx = wt : i === 3 && wt && (wt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (xe(t)) {
    if (s & 65) {
      Si(e, { default: t });
      return;
    }
    t = { default: t, _ctx: wt }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [mi(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Ff(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = fe([t.class, s.class]));
      else if (i === "style")
        t.style = At([t.style, s.style]);
      else if ($i(i)) {
        const r = t[i], o = s[i];
        o && r !== o && !(ue(r) && r.includes(o)) ? t[i] = r ? [].concat(r, o) : o : o == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Mi(i) && (t[i] = o);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function jt(e, t, n, s = null) {
  en(e, t, 7, [
    n,
    s
  ]);
}
const Nf = /* @__PURE__ */ Ya();
let fc = 0;
function zf() {
  return fc;
}
function Hf(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Nf, r = {
    uid: fc++,
    vnode: e,
    type: s,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new ya(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Tf(s, i),
    emitsOptions: bf(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Me,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: Me,
    data: Me,
    props: Me,
    attrs: Me,
    slots: Me,
    refs: Me,
    setupState: Me,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = vf.bind(null, r), e.ce && e.ce(r), r;
}
let vn = null;
const Bf = () => vn || wt;
let Ti, Vs;
{
  const e = Di(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((o) => o(r)) : i[0](r);
    };
  };
  Ti = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => vn = n
  ), Vs = t(
    "__VUE_SSR_SETTERS__",
    (n) => Us = n
  );
}
const yo = (e) => {
  const t = vn;
  return Ti(e), e.scope.on(), () => {
    e.scope.off(), Ti(t);
  };
}, cl = () => {
  vn && vn.scope.off(), Ti(null);
};
function dc(e) {
  return e.vnode.shapeFlag & 4;
}
let Us = !1;
function Vf(e, t = !1, n = !1) {
  t && Vs(t);
  const { props: s, children: i } = e.vnode, r = dc(e);
  xf(e, s, r, t), Ef(e, i, n || t);
  const o = r ? Uf(e, t) : void 0;
  return t && Vs(!1), o;
}
function Uf(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, pf);
  const { setup: s } = n;
  if (s) {
    gn();
    const i = e.setupContext = s.length > 1 ? jf(e) : null, r = yo(e), o = js(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), l = da(o);
    if (mn(), r(), (l || e.sp) && !Ps(e) && lf(e), l) {
      if (o.then(cl, cl), t)
        return o.then((a) => {
          Vs(!0);
          try {
            ul(e, a, t);
          } finally {
            Vs(!1);
          }
        }).catch((a) => {
          zi(a, e, 0, void 0, !0), e.ssrRender = (c, f) => f("<!---->");
        });
      e.asyncDep = o;
    } else
      ul(e, o);
  } else
    pc(e);
}
function ul(e, t, n) {
  xe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Pe(t) && (e.setupState = Fa(t)), pc(e);
}
function pc(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Wn);
}
const hc = /* @__PURE__ */ Symbol(), Wf = {
  get(e, t) {
    return it(e, "get", ""), t === hc ? e : e[t];
  }
};
function jf(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Wf),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ui(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Fa(yt(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Os)
        return Os[n](e);
    },
    has(t, n) {
      return n in t || n in Os;
    }
  })) : e.proxy;
}
function Gf(e, t = !0) {
  return xe(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Kf(e) {
  return xe(e) && "__vccOpts" in e;
}
const ke = (e, t) => /* @__PURE__ */ Ku(e, t, Us), qf = "3.5.47";
/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Vr;
const fl = typeof window < "u" && window.trustedTypes;
if (fl)
  try {
    Vr = /* @__PURE__ */ fl.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const gc = Vr ? (e) => Vr.createHTML(e) : (e) => e, Yf = "http://www.w3.org/2000/svg", Xf = "http://www.w3.org/1998/Math/MathML", an = typeof document < "u" ? document : null, dl = an && /* @__PURE__ */ an.createElement("template"), Zf = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? an.createElementNS(Yf, e) : t === "mathml" ? an.createElementNS(Xf, e) : n ? an.createElement(e, { is: n }) : an.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => an.createTextNode(e),
  createComment: (e) => an.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => an.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, i, r) {
    const o = n ? n.previousSibling : t.lastChild;
    if (i && (i === r || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === r || !(i = i.nextSibling)); )
        ;
    else {
      dl.innerHTML = gc(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const l = dl.content;
      if (s === "svg" || s === "mathml") {
        const a = l.firstChild;
        for (; a.firstChild; )
          l.appendChild(a.firstChild);
        l.removeChild(a);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Jf = /* @__PURE__ */ Symbol("_vtc");
function Qf(e, t, n) {
  const s = e[Jf];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Ci = /* @__PURE__ */ Symbol("_vod"), mc = /* @__PURE__ */ Symbol("_vsh"), ed = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Ci] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ws(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), ws(e, !0), s.enter(e)) : s.leave(e, () => {
      ws(e, !1);
    }) : ws(e, t));
  },
  beforeUnmount(e, { value: t }) {
    ws(e, t);
  }
};
function ws(e, t) {
  e.style.display = t ? e[Ci] : "none", e[mc] = !t;
}
const td = /* @__PURE__ */ Symbol(""), nd = /(?:^|;)\s*display\s*:/;
function sd(e, t, n) {
  const s = e.style, i = Xe(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (Xe(t))
        for (const o of t.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          n[l] == null && Es(s, l, "");
        }
      else
        for (const o in t)
          n[o] == null && Es(s, o, "");
    for (const o in n) {
      o === "display" && (r = !0);
      const l = n[o];
      l != null ? rd(
        e,
        o,
        !Xe(t) && t ? t[o] : void 0,
        l
      ) || Es(s, o, l) : Es(s, o, "");
    }
  } else if (i) {
    if (t !== n) {
      const o = s[td];
      o && (n += ";" + o), s.cssText = n, r = nd.test(n);
    }
  } else t && e.removeAttribute("style");
  Ci in e && ((!i || t !== n) && (e[Ci] = r ? s.display : ""), e[mc] && (s.display = "none"));
}
const ii = /\s*!important$/;
function Es(e, t, n) {
  if (ue(n))
    n.forEach((s) => Es(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    ii.test(n) ? e.setProperty(t, n.replace(ii, ""), "important") : e.setProperty(t, n);
  else {
    const s = id(e, t);
    ii.test(n) ? e.setProperty(
      Ln(s),
      n.replace(ii, ""),
      "important"
    ) : e[s] = n;
  }
}
const pl = ["Webkit", "Moz", "ms"], dr = {};
function id(e, t) {
  const n = dr[t];
  if (n)
    return n;
  let s = gt(t);
  if (s !== "filter" && s in e)
    return dr[t] = s;
  s = Oi(s);
  for (let i = 0; i < pl.length; i++) {
    const r = pl[i] + s;
    if (r in e)
      return dr[t] = r;
  }
  return t;
}
function rd(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Xe(s) && n === s;
}
const hl = "http://www.w3.org/1999/xlink";
function gl(e, t, n, s, i, r = ku(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(hl, t.slice(6, t.length)) : e.setAttributeNS(hl, t, n) : n == null || r && !ma(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Qt(n) ? String(n) : n
  );
}
function ml(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? gc(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const l = r === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = ma(n) : n == null && l === "string" ? (n = "", o = !0) : l === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function ns(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function od(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const vl = /* @__PURE__ */ Symbol("_vei");
function ld(e, t, n, s, i = null) {
  const r = e[vl] || (e[vl] = {}), o = r[t];
  if (s && o)
    o.value = s;
  else {
    const [l, a] = ud(t);
    if (s) {
      const c = r[t] = pd(
        s,
        i
      );
      ns(e, l, c, a);
    } else o && (od(e, l, o, a), r[t] = void 0);
  }
}
const ad = /(Once|Passive|Capture)$/, cd = /^on:?(?:Once|Passive|Capture)$/;
function ud(e) {
  let t, n;
  for (; (n = e.match(ad)) && !cd.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Ln(e.slice(2)), t];
}
let pr = 0;
const fd = /* @__PURE__ */ Promise.resolve(), dd = () => pr || (fd.then(() => pr = 0), pr = Date.now());
function pd(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const i = n.value;
    if (ue(i)) {
      const r = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        r.call(s), s._stopped = !0;
      };
      const o = i.slice(), l = [s];
      for (let a = 0; a < o.length && !s._stopped; a++) {
        const c = o[a];
        c && en(
          c,
          t,
          5,
          l
        );
      }
    } else
      en(
        i,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = dd(), n;
}
const bl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, hd = (e, t, n, s, i, r) => {
  const o = i === "svg";
  t === "class" ? Qf(e, s, o) : t === "style" ? sd(e, n, s) : $i(t) ? Mi(t) || ld(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : gd(e, t, s, o)) ? (ml(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && gl(e, t, s, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (md(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Xe(s))) ? ml(e, gt(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), gl(e, t, s, o));
};
function gd(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && bl(t) && xe(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return bl(t) && Xe(n) ? !1 : t in e;
}
function md(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = gt(t);
  return Array.isArray(n) ? n.some((i) => gt(i) === s) : Object.keys(n).some((i) => gt(i) === s);
}
const yl = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return ue(t) ? (n) => di(t, n) : t;
};
function vd(e) {
  e.target.composing = !0;
}
function wl(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ri = /* @__PURE__ */ Symbol("_assign"), oi = /* @__PURE__ */ Symbol("_initialValue");
function hr(e, t, n) {
  return t && (e = e.trim()), n && (e = so(e)), e;
}
const bd = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e.parentNode && (e.type === "text" ? e[oi] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[oi] = e.defaultValue.replace(/\r\n?/g, `
`))), e[ri] = yl(i);
    const r = s || i.props && i.props.type === "number";
    ns(e, t ? "change" : "input", (o) => {
      o.target.composing || e[ri](hr(e.value, n, r));
    }), (n || r) && ns(e, "change", () => {
      e.value = hr(e.value, n, r);
    }), t || (ns(e, "compositionstart", vd), ns(e, "compositionend", wl), ns(e, "change", wl));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const i = t ?? "", r = e[oi];
    delete e[oi], r !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== r ? e[ri](hr(e.value, n, s)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: r } }, o) {
    if (e[ri] = yl(o), e.composing) return;
    const l = (r || e.type === "number") && !/^0\d/.test(e.value) ? so(e.value) : e.value, a = t ?? "";
    if (l === a)
      return;
    const c = e.getRootNode();
    (c instanceof Document || c instanceof ShadowRoot) && c.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === a) || (e.value = a);
  }
}, yd = ["ctrl", "shift", "alt", "meta"], wd = {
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
  exact: (e, t) => yd.some((n) => e[`${n}Key`] && !t.includes(n))
}, Un = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((i, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const l = wd[t[o]];
      if (l && l(i, t)) return;
    }
    return e(i, ...r);
  }));
}, _d = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Ur = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join("."), i = n[s];
  if (i) return i;
  const r = t.some((o) => o === "left" || o === "right");
  return n[s] = ((o) => {
    if (!("key" in o))
      return r ? e(o) : void 0;
    const l = Ln(o.key);
    if (t.some(
      (a) => a === l || _d[a] === l
    ))
      return e(o);
  });
}, kd = /* @__PURE__ */ xt({ patchProp: hd }, Zf);
let _l;
function xd() {
  return _l || (_l = If(kd));
}
const vc = ((...e) => {
  const t = xd().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = Td(s);
    if (!i) return;
    const r = t._component;
    !xe(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, Sd(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
});
function Sd(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Td(e) {
  return Xe(e) ? document.querySelector(e) : e;
}
const bc = {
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
  "files.sourceReplay": "Chain replay",
  "files.sourceList": "list_files",
  "files.sourceEvents": "Events",
  "files.sourceFallback": "Probed",
  "files.sourceManual": "Manual",
  "files.prunedWarning": "Run events or artifacts for this version may be partially pruned.",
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
  "appearance.metaDetails": "Snapshot Metadata"
}, Cd = {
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
  "files.sourceReplay": "链重放",
  "files.sourceList": "list_files",
  "files.sourceEvents": "事件并集",
  "files.sourceFallback": "约定探测",
  "files.sourceManual": "手动路径",
  "files.prunedWarning": "该版本对应的运行事件或工作区文件可能已被清理，列表可能不完整。",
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
  "appearance.metaDetails": "快照元信息"
}, Ed = {
  "zh-Hans": Cd,
  en: bc
}, wo = Symbol("tt-persist-reader-i18n");
function Ad(e) {
  return (typeof navigator < "u" ? navigator.language : "en").toLowerCase().startsWith("zh") ? "zh-Hans" : "en";
}
function yc(e) {
  const t = Ad(), n = Ed[t];
  function s(i, r) {
    let o = n[i] ?? bc[i] ?? i;
    if (r)
      for (const [l, a] of Object.entries(r))
        o = o.replaceAll(`{${l}}`, String(a));
    return o;
  }
  return { locale: t, t: s };
}
function yn() {
  const e = ja(wo);
  return e || yc();
}
const Id = ["title", "aria-label"], Rd = {
  key: 0,
  class: "ttpr-bubble-dot is-running",
  "aria-hidden": "true"
}, Ld = {
  key: 1,
  class: "ttpr-bubble-dot is-new",
  "aria-hidden": "true"
}, li = 46, Qn = 14, $d = 6, Md = /* @__PURE__ */ zt({
  __name: "FloatingBubble",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, { t: n } = yn(), s = /* @__PURE__ */ ae(t.host.getViewport()), i = /* @__PURE__ */ ae(!1), r = /* @__PURE__ */ ae(null);
    let o = { x: 0, y: 0, originX: 0, originY: 0 }, l = !1, a = null;
    function c(k, T) {
      const v = Math.max(Qn, s.value.width - li - Qn), m = Math.max(Qn, s.value.height - li - Qn);
      return {
        x: Math.min(Math.max(Qn, Math.round(k)), v),
        y: Math.min(Math.max(Qn, Math.round(T)), m)
      };
    }
    const f = ke(() => {
      if (r.value)
        return c(r.value.x, r.value.y);
      const k = t.settings.state.bubbleX, T = t.settings.state.bubbleY;
      return k !== null && T !== null ? c(k, T) : c(s.value.width - li - 18, s.value.height - li - 110);
    }), d = ke(() => ({
      left: `${f.value.x}px`,
      top: `${f.value.y}px`
    }));
    function h(k) {
      if (k.button !== 0 && k.pointerType === "mouse") return;
      k.currentTarget?.setPointerCapture?.(k.pointerId);
      const v = f.value;
      o = { x: k.clientX, y: k.clientY, originX: v.x, originY: v.y }, l = !1, i.value = !0;
    }
    function w(k) {
      if (!i.value) return;
      const T = k.clientX - o.x, v = k.clientY - o.y;
      !l && Math.hypot(T, v) >= $d && (l = !0), l && (r.value = c(o.originX + T, o.originY + v));
    }
    function _(k) {
      if (!i.value) return;
      if (k.currentTarget?.releasePointerCapture?.(k.pointerId), i.value = !1, l && r.value) {
        const v = c(r.value.x, r.value.y);
        r.value = null, t.settings.update({ bubbleX: v.x, bubbleY: v.y });
      } else
        r.value = null, t.controller.toggle();
    }
    return ho(async () => {
      a = await t.host.subscribeViewport((k) => {
        s.value = k;
      });
    }), go(() => {
      a?.(), a = null;
    }), (k, T) => e.settings.state.showFloatingBubble ? (S(), C("button", {
      key: 0,
      type: "button",
      class: fe(["ttpr-bubble", {
        "is-dragging": i.value,
        "is-open": e.controller.isOpen.value,
        "is-running": e.controller.isAgentRunning.value
      }]),
      style: At(d.value),
      title: I(n)("app.bubbleTitle"),
      "aria-label": I(n)("app.bubbleTitle"),
      onPointerdown: h,
      onPointermove: w,
      onPointerup: _,
      onPointercancel: T[0] || (T[0] = (v) => i.value = !1)
    }, [
      T[1] || (T[1] = vi('<span class="ttpr-bubble-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path><path d="M8 7h8"></path><path d="M8 11h6"></path></svg></span>', 1)),
      e.controller.isAgentRunning.value ? (S(), C("span", Rd)) : e.controller.hasNewVersionNotice.value ? (S(), C("span", Ld)) : ne("", !0)
    ], 46, Id)) : ne("", !0);
  }
});
function kl(e) {
  return !(!e || typeof e != "object" || typeof e.runId != "string" || !e.runId.trim() || typeof e.persistStateId != "string" || !e.persistStateId.trim() || typeof e.persistStateStatus == "string" && e.persistStateStatus.length > 0 && e.persistStateStatus !== "committed");
}
function gr(e, t = 72) {
  if (typeof e != "string") return "";
  const n = e.replace(/\s+/g, " ").trim();
  return n.length <= t ? n : `${n.slice(0, t - 1)}…`;
}
function Pd(e) {
  const t = e.swipe_info;
  if (!t || typeof t != "object") return [];
  if (Array.isArray(t)) {
    const s = [];
    for (let i = 0; i < t.length; i++) {
      const r = t[i];
      r && typeof r == "object" && s.push([i, r]);
    }
    return s;
  }
  const n = [];
  for (const [s, i] of Object.entries(t)) {
    const r = Number(s);
    Number.isInteger(r) && r >= 0 && i && typeof i == "object" && n.push([r, i]);
  }
  return n.sort((s, i) => s[0] - i[0]), n;
}
function Od(e, t) {
  return !!(e.extra?.tt_swipe_cold === !0 || Array.isArray(e.swipes) && (e.swipes.some((n) => n === null) || e.swipes.length > 1 && t < e.swipes.length));
}
function Dd(e, t) {
  if (!e || e.is_user === !0 || e.is_system === !0)
    return null;
  const n = typeof e.swipe_id == "number" && Number.isInteger(e.swipe_id) && e.swipe_id >= 0 ? e.swipe_id : 0, s = typeof e.name == "string" && e.name.trim() ? e.name.trim() : "Assistant", i = Pd(e), r = /* @__PURE__ */ new Map();
  for (const [c, f] of i) {
    const d = f.extra?.tauritavern?.agent;
    if (!kl(d)) continue;
    const h = Array.isArray(e.swipes) ? e.swipes[c] : void 0;
    r.set(c, {
      id: `${t}:${c}:${d.runId}`,
      messageIndex: t,
      swipeIndex: c,
      isActiveSwipe: c === n,
      runId: d.runId,
      stateId: d.persistStateId,
      baseStateId: typeof d.persistBaseStateId == "string" && d.persistBaseStateId.trim() ? d.persistBaseStateId.trim() : null,
      changeCount: typeof d.persistChangeCount == "number" ? d.persistChangeCount : 0,
      status: d.persistStateStatus ?? "committed",
      characterName: s,
      previewSnippet: gr(h ?? (c === n ? e.mes : "")),
      timestamp: f.gen_finished ?? f.send_date ?? e.send_date
    });
  }
  const o = e.extra?.tauritavern?.agent;
  kl(o) && !r.has(n) && r.set(n, {
    id: `${t}:${n}:${o.runId}`,
    messageIndex: t,
    swipeIndex: n,
    isActiveSwipe: !0,
    runId: o.runId,
    stateId: o.persistStateId,
    baseStateId: typeof o.persistBaseStateId == "string" && o.persistBaseStateId.trim() ? o.persistBaseStateId.trim() : null,
    changeCount: typeof o.persistChangeCount == "number" ? o.persistChangeCount : 0,
    status: o.persistStateStatus ?? "committed",
    characterName: s,
    previewSnippet: gr(e.mes),
    timestamp: e.send_date
  });
  const l = [...r.values()].sort((c, f) => c.swipeIndex - f.swipeIndex), a = l.find((c) => c.swipeIndex === n) ?? l[l.length - 1] ?? null;
  return {
    messageIndex: t,
    activeSwipeIndex: n,
    characterName: s,
    swipes: l,
    activeVersion: a,
    hasColdSwipes: Od(e, i.length),
    hasAnyPersist: l.length > 0,
    previewSnippet: a?.previewSnippet || gr(e.mes)
  };
}
function mr(e, t, n) {
  const s = [];
  for (let i = e.length - 1; i >= 0; i--) {
    const r = Dd(e[i], t + i);
    r && r.hasAnyPersist && s.push(r);
  }
  return s;
}
function vr(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.messageIndex, s);
  for (const s of t)
    n.set(s.messageIndex, s);
  return [...n.values()].sort((s, i) => i.messageIndex - s.messageIndex);
}
function _o(e) {
  const t = /* @__PURE__ */ new Map(), n = [...e].sort((s, i) => s.messageIndex - i.messageIndex);
  for (const s of n)
    for (const i of s.swipes)
      t.has(i.stateId) || t.set(i.stateId, i);
  return t;
}
function es(e, t) {
  if (!t) return null;
  for (const n of e)
    for (const s of n.swipes)
      if (s.id === t) return s;
  return null;
}
function ai(e, t, n) {
  if (!e.baseStateId) return null;
  const i = (n ?? _o(t)).get(e.baseStateId);
  if (i && i.id !== e.id)
    return i;
  for (const r of t)
    if (!(r.messageIndex >= e.messageIndex)) {
      for (const o of r.swipes)
        if (o.stateId === e.baseStateId)
          return o;
    }
  return null;
}
function Fd(e, t) {
  for (const n of e) {
    const s = n.activeVersion;
    if (s && (!t || !t.has(s.runId)))
      return s;
    for (let i = n.swipes.length - 1; i >= 0; i--) {
      const r = n.swipes[i];
      if (!t || !t.has(r.runId))
        return r;
    }
  }
  return null;
}
function ko(e, t = 8) {
  if (!e) return "—";
  const n = e.startsWith("run_") ? e.slice(4) : e;
  return n.length <= t ? n : n.slice(0, t);
}
const Ws = [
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
], Nd = new Set(Ws.map((e) => e.id)), zd = /* @__PURE__ */ new Set(["theme", "editorial", "serif", "sans", "system", "host"]), Hd = /* @__PURE__ */ new Set(["narrow", "comfortable", "wide"]), Ot = {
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
}, xl = "tt-persist-reader", Sl = "settings", Tl = "tt-persist-reader:settings";
function Bd(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(5, Math.min(50, Math.round(t))) : Ot.defaultFloorLimit;
}
function Vd(e) {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(13, Math.min(22, Math.round(t))) : Ot.fontSize;
}
function br(e) {
  if (!e || typeof e != "object")
    return { ...Ot };
  const t = e;
  return {
    showFloatingBubble: typeof t.showFloatingBubble == "boolean" ? t.showFloatingBubble : Ot.showFloatingBubble,
    bubbleX: typeof t.bubbleX == "number" && Number.isFinite(t.bubbleX) ? t.bubbleX : null,
    bubbleY: typeof t.bubbleY == "number" && Number.isFinite(t.bubbleY) ? t.bubbleY : null,
    theme: typeof t.theme == "string" && Nd.has(t.theme) ? t.theme : Ot.theme,
    fontPairing: typeof t.fontPairing == "string" && zd.has(t.fontPairing) ? t.fontPairing : Ot.fontPairing,
    fontSize: Vd(t.fontSize),
    readingWidth: typeof t.readingWidth == "string" && Hd.has(t.readingWidth) ? t.readingWidth : Ot.readingWidth,
    focusMode: typeof t.focusMode == "boolean" ? t.focusMode : Ot.focusMode,
    markdownRenderer: t.markdownRenderer === "legacy" ? "legacy" : "gfm",
    defaultDiffLayout: t.defaultDiffLayout === "split" ? "split" : "unified",
    defaultFloorLimit: Bd(t.defaultFloorLimit),
    showChangedFilesOnly: typeof t.showChangedFilesOnly == "boolean" ? t.showChangedFilesOnly : Ot.showChangedFilesOnly,
    showToc: typeof t.showToc == "boolean" ? t.showToc : Ot.showToc
  };
}
function Ud(e) {
  const t = /* @__PURE__ */ co({ ...Ot });
  let n = null;
  async function s() {
    const a = {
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
      showToc: t.showToc
    }, c = e();
    if (c?.setJson)
      try {
        await c.setJson({
          namespace: xl,
          key: Sl,
          value: a
        });
        return;
      } catch (f) {
        console.warn("[Persist Reader] Failed to persist to api.extension.store, using local fallback.", f);
      }
    try {
      localStorage.setItem(Tl, JSON.stringify(a));
    } catch {
    }
  }
  function i() {
    return n !== null && clearTimeout(n), new Promise((a) => {
      n = setTimeout(() => {
        n = null, s().finally(a);
      }, 150);
    });
  }
  async function r() {
    const a = e();
    if (a?.tryGetJson)
      try {
        const c = await a.tryGetJson({ namespace: xl, key: Sl });
        if (c?.found && c.value) {
          Object.assign(t, br(c.value));
          return;
        }
      } catch (c) {
        console.warn("[Persist Reader] Failed to read from api.extension.store.", c);
      }
    try {
      const c = localStorage.getItem(Tl);
      c && Object.assign(t, br(JSON.parse(c)));
    } catch {
    }
  }
  async function o(a) {
    const c = br({ ...t, ...a });
    Object.assign(t, c), await i();
  }
  async function l() {
    await o({ bubbleX: null, bubbleY: null });
  }
  return {
    state: t,
    load: r,
    update: o,
    resetBubblePosition: l
  };
}
const Wd = ["width", "height"], jd = {
  key: 3,
  d: "m9 18 6-6-6-6"
}, Gd = {
  key: 4,
  d: "m6 9 6 6 6-6"
}, Kd = {
  key: 5,
  d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"
}, qd = {
  key: 6,
  d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"
}, Yd = {
  key: 13,
  d: "M20 6 9 17l-5-5"
}, Xd = {
  key: 15,
  d: "m18 15-6-6-6 6"
}, Zd = {
  key: 16,
  d: "m6 9 6 6 6-6"
}, Le = /* @__PURE__ */ zt({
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
      e.name === "book" ? (S(), C(ee, { key: 0 }, [
        n[0] || (n[0] = p("path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" }, null, -1)),
        n[1] || (n[1] = p("path", { d: "M8 7h8" }, null, -1)),
        n[2] || (n[2] = p("path", { d: "M8 11h5" }, null, -1))
      ], 64)) : e.name === "refresh" ? (S(), C(ee, { key: 1 }, [
        n[3] || (n[3] = p("path", { d: "M21 12a9 9 0 1 1-2.64-6.36" }, null, -1)),
        n[4] || (n[4] = p("path", { d: "M21 3v6h-6" }, null, -1))
      ], 64)) : e.name === "close" ? (S(), C(ee, { key: 2 }, [
        n[5] || (n[5] = p("path", { d: "M18 6 6 18" }, null, -1)),
        n[6] || (n[6] = p("path", { d: "m6 6 12 12" }, null, -1))
      ], 64)) : e.name === "chevron-right" ? (S(), C("path", jd)) : e.name === "chevron-down" ? (S(), C("path", Gd)) : e.name === "folder" ? (S(), C("path", Kd)) : e.name === "folder-open" ? (S(), C("path", qd)) : e.name === "file-text" ? (S(), C(ee, { key: 7 }, [
        n[7] || (n[7] = vi('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path>', 5))
      ], 64)) : e.name === "file-code" ? (S(), C(ee, { key: 8 }, [
        n[8] || (n[8] = p("path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }, null, -1)),
        n[9] || (n[9] = p("path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }, null, -1)),
        n[10] || (n[10] = p("path", { d: "m10 13-2 2 2 2" }, null, -1)),
        n[11] || (n[11] = p("path", { d: "m14 17 2-2-2-2" }, null, -1))
      ], 64)) : e.name === "diff" ? (S(), C(ee, { key: 9 }, [
        n[12] || (n[12] = p("path", { d: "M12 3v14" }, null, -1)),
        n[13] || (n[13] = p("path", { d: "M5 10h14" }, null, -1)),
        n[14] || (n[14] = p("path", { d: "M5 21h14" }, null, -1))
      ], 64)) : e.name === "code" ? (S(), C(ee, { key: 10 }, [
        n[15] || (n[15] = p("path", { d: "m16 18 6-6-6-6" }, null, -1)),
        n[16] || (n[16] = p("path", { d: "m8 6-6 6 6 6" }, null, -1))
      ], 64)) : e.name === "eye" ? (S(), C(ee, { key: 11 }, [
        n[17] || (n[17] = p("path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }, null, -1)),
        n[18] || (n[18] = p("circle", {
          cx: "12",
          cy: "12",
          r: "3"
        }, null, -1))
      ], 64)) : e.name === "copy" ? (S(), C(ee, { key: 12 }, [
        n[19] || (n[19] = p("rect", {
          width: "14",
          height: "14",
          x: "8",
          y: "8",
          rx: "2",
          ry: "2"
        }, null, -1)),
        n[20] || (n[20] = p("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }, null, -1))
      ], 64)) : e.name === "check" ? (S(), C("path", Yd)) : e.name === "toc" ? (S(), C(ee, { key: 14 }, [
        n[21] || (n[21] = vi('<path d="M3 5h1"></path><path d="M3 12h1"></path><path d="M3 19h1"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h9"></path>', 6))
      ], 64)) : e.name === "arrow-up" ? (S(), C("path", Xd)) : e.name === "arrow-down" ? (S(), C("path", Zd)) : e.name === "palette" ? (S(), C(ee, { key: 17 }, [
        n[22] || (n[22] = vi('<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"></path>', 5))
      ], 64)) : e.name === "panel-left" ? (S(), C(ee, { key: 18 }, [
        n[23] || (n[23] = p("rect", {
          width: "18",
          height: "18",
          x: "3",
          y: "3",
          rx: "2"
        }, null, -1)),
        n[24] || (n[24] = p("path", { d: "M9 3v18" }, null, -1))
      ], 64)) : e.name === "swap" ? (S(), C(ee, { key: 19 }, [
        n[25] || (n[25] = p("path", { d: "m16 3 4 4-4 4" }, null, -1)),
        n[26] || (n[26] = p("path", { d: "M20 7H4" }, null, -1)),
        n[27] || (n[27] = p("path", { d: "m8 21-4-4 4-4" }, null, -1)),
        n[28] || (n[28] = p("path", { d: "M4 17h16" }, null, -1))
      ], 64)) : e.name === "info" ? (S(), C(ee, { key: 20 }, [
        n[29] || (n[29] = p("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }, null, -1)),
        n[30] || (n[30] = p("path", { d: "M12 16v-4" }, null, -1)),
        n[31] || (n[31] = p("path", { d: "M12 8h.01" }, null, -1))
      ], 64)) : e.name === "layers" ? (S(), C(ee, { key: 21 }, [
        n[32] || (n[32] = p("path", { d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" }, null, -1)),
        n[33] || (n[33] = p("path", { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" }, null, -1)),
        n[34] || (n[34] = p("path", { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" }, null, -1))
      ], 64)) : ne("", !0)
    ], 8, Wd));
  }
}), Jd = ["aria-label"], Qd = { class: "ttpr-popover-head" }, ep = { class: "ttpr-popover-title" }, tp = ["aria-label"], np = { class: "ttpr-popover-section" }, sp = { class: "ttpr-popover-label" }, ip = { class: "ttpr-theme-grid" }, rp = ["onClick"], op = { class: "ttpr-swatch-lines" }, lp = { class: "ttpr-theme-text" }, ap = { class: "ttpr-theme-name" }, cp = { class: "ttpr-theme-desc" }, up = { class: "ttpr-popover-section" }, fp = { class: "ttpr-popover-label-row" }, dp = { class: "ttpr-popover-label" }, pp = { class: "ttpr-popover-subhint" }, hp = { class: "ttpr-pill-group is-wrap" }, gp = ["onClick"], mp = { class: "ttpr-popover-row" }, vp = { class: "ttpr-popover-half" }, bp = { class: "ttpr-popover-label" }, yp = { class: "ttpr-stepper" }, wp = ["disabled"], _p = { class: "ttpr-step-val" }, kp = ["disabled"], xp = { class: "ttpr-popover-half" }, Sp = { class: "ttpr-popover-label" }, Tp = { class: "ttpr-pill-group" }, Cp = ["onClick"], Ep = { class: "ttpr-popover-section ttpr-popover-footer-sec" }, Ap = { class: "ttpr-popover-label" }, Ip = { class: "ttpr-pill-group" }, Rp = /* @__PURE__ */ zt({
  __name: "AppearancePopover",
  props: {
    settings: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, s = t, { t: i } = yn(), r = ["theme", "editorial", "serif", "sans", "system", "host"], o = ["narrow", "comfortable", "wide"], l = ke(() => {
      const v = n.settings.state.fontPairing;
      if (v !== "theme")
        return i(`appearance.fontHint.${v}`);
      const m = n.settings.state.theme;
      return i(m === "parchment" ? "appearance.fontHint.serif" : m === "notion" || m === "obsidian" ? "appearance.fontHint.sans" : "appearance.fontHint.editorial");
    });
    function a(v) {
      return i(`appearance.theme.${v}`);
    }
    function c(v) {
      return i(`appearance.theme.${v}.desc`);
    }
    function f(v) {
      return i(`appearance.font.${v}`);
    }
    function d(v) {
      return i(`appearance.width.${v}`);
    }
    function h(v) {
      n.settings.update({ theme: v });
    }
    function w(v) {
      n.settings.update({ fontPairing: v });
    }
    function _(v) {
      n.settings.update({ readingWidth: v });
    }
    function k(v) {
      n.settings.update({ fontSize: n.settings.state.fontSize + v });
    }
    function T(v) {
      n.settings.update({ markdownRenderer: v });
    }
    return (v, m) => (S(), C("div", {
      class: "ttpr-popover ttpr-appearance-popover",
      role: "dialog",
      "aria-label": I(i)("appearance.title")
    }, [
      p("div", Qd, [
        p("span", ep, x(I(i)("appearance.title")), 1),
        p("button", {
          type: "button",
          class: "ttpr-ghost-icon-btn",
          "aria-label": I(i)("app.close"),
          onClick: m[0] || (m[0] = (A) => s("close"))
        }, [
          ce(Le, {
            name: "close",
            size: 14
          })
        ], 8, tp)
      ]),
      p("div", np, [
        p("div", sp, x(I(i)("appearance.themes")), 1),
        p("div", ip, [
          (S(!0), C(ee, null, qe(I(Ws), (A) => (S(), C("button", {
            key: A.id,
            type: "button",
            class: fe(["ttpr-theme-option", { "is-active": e.settings.state.theme === A.id }]),
            onClick: (M) => h(A.id)
          }, [
            p("span", {
              class: "ttpr-swatch",
              style: At({ background: A.swatches.canvas, borderColor: A.swatches.ink + "24" }),
              "aria-hidden": "true"
            }, [
              p("span", {
                class: "ttpr-swatch-rail",
                style: At({ background: A.swatches.sidebar })
              }, null, 4),
              p("span", op, [
                p("span", {
                  class: "ttpr-swatch-bar is-title",
                  style: At({ background: A.swatches.ink })
                }, null, 4),
                p("span", {
                  class: "ttpr-swatch-bar",
                  style: At({ background: A.swatches.ink + "55" })
                }, null, 4),
                p("span", {
                  class: "ttpr-swatch-accent",
                  style: At({ background: A.swatches.accent })
                }, null, 4)
              ])
            ], 4),
            p("span", lp, [
              p("span", ap, x(a(A.id)), 1),
              p("span", cp, x(c(A.id)), 1)
            ]),
            e.settings.state.theme === A.id ? (S(), In(Le, {
              key: 0,
              name: "check",
              size: 14,
              class: "ttpr-theme-check"
            })) : ne("", !0)
          ], 10, rp))), 128))
        ])
      ]),
      p("div", up, [
        p("div", fp, [
          p("span", dp, x(I(i)("appearance.fontPairing")), 1),
          p("span", pp, x(l.value), 1)
        ]),
        p("div", hp, [
          (S(), C(ee, null, qe(r, (A) => p("button", {
            key: A,
            type: "button",
            class: fe(["ttpr-pill-opt", { "is-active": e.settings.state.fontPairing === A }]),
            onClick: (M) => w(A)
          }, x(f(A)), 11, gp)), 64))
        ])
      ]),
      p("div", mp, [
        p("div", vp, [
          p("div", bp, x(I(i)("appearance.fontSize")), 1),
          p("div", yp, [
            p("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize <= 13,
              onClick: m[1] || (m[1] = (A) => k(-1))
            }, " A− ", 8, wp),
            p("span", _p, x(e.settings.state.fontSize) + "px", 1),
            p("button", {
              type: "button",
              class: "ttpr-step-btn",
              disabled: e.settings.state.fontSize >= 22,
              onClick: m[2] || (m[2] = (A) => k(1))
            }, " A+ ", 8, kp)
          ])
        ]),
        p("div", xp, [
          p("div", Sp, x(I(i)("appearance.width")), 1),
          p("div", Tp, [
            (S(), C(ee, null, qe(o, (A) => p("button", {
              key: A,
              type: "button",
              class: fe(["ttpr-pill-opt", { "is-active": e.settings.state.readingWidth === A }]),
              onClick: (M) => _(A)
            }, x(d(A)), 11, Cp)), 64))
          ])
        ])
      ]),
      p("div", Ep, [
        p("div", Ap, x(I(i)("settings.renderer")), 1),
        p("div", Ip, [
          p("button", {
            type: "button",
            class: fe(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "gfm" }]),
            onClick: m[3] || (m[3] = (A) => T("gfm"))
          }, x(I(i)("reader.rendererGfm")), 3),
          p("button", {
            type: "button",
            class: fe(["ttpr-pill-opt", { "is-active": e.settings.state.markdownRenderer === "legacy" }]),
            onClick: m[4] || (m[4] = (A) => T("legacy"))
          }, x(I(i)("reader.rendererLegacy")), 3)
        ])
      ])
    ], 8, Jd));
  }
});
class wc {
  diff(t, n, s = {}) {
    let i;
    typeof s == "function" ? (i = s, s = {}) : "callback" in s && (i = s.callback);
    const r = this.castInput(t, s), o = this.castInput(n, s), l = this.removeEmpty(this.tokenize(r, s)), a = this.removeEmpty(this.tokenize(o, s));
    return this.diffWithOptionsObj(l, a, s, i);
  }
  diffWithOptionsObj(t, n, s, i) {
    var r;
    const o = (m) => {
      if (m = this.postProcess(m, s), i) {
        setTimeout(function() {
          i(m);
        }, 0);
        return;
      } else
        return m;
    }, l = n.length, a = t.length;
    let c = 1, f = l + a;
    s.maxEditLength != null && (f = Math.min(f, s.maxEditLength));
    const d = (r = s.timeout) !== null && r !== void 0 ? r : 1 / 0, h = Date.now() + d, w = [{ oldPos: -1, lastComponent: void 0 }];
    let _ = this.extractCommon(w[0], n, t, 0, s);
    if (w[0].oldPos + 1 >= a && _ + 1 >= l)
      return o(this.buildValues(w[0].lastComponent, n, t));
    let k = -1 / 0, T = 1 / 0;
    const v = () => {
      for (let m = Math.max(k, -c); m <= Math.min(T, c); m += 2) {
        let A;
        const M = w[m - 1], j = w[m + 1];
        M && (w[m - 1] = void 0);
        let z = !1;
        if (j) {
          const X = j.oldPos - m;
          z = j && 0 <= X && X < l;
        }
        const Z = M && M.oldPos + 1 < a;
        if (!z && !Z) {
          w[m] = void 0;
          continue;
        }
        if (!Z || z && M.oldPos < j.oldPos ? A = this.addToPath(j, !0, !1, 0, s) : A = this.addToPath(M, !1, !0, 1, s), _ = this.extractCommon(A, n, t, m, s), A.oldPos + 1 >= a && _ + 1 >= l)
          return o(this.buildValues(A.lastComponent, n, t)) || !0;
        w[m] = A, A.oldPos + 1 >= a && (T = Math.min(T, m - 1)), _ + 1 >= l && (k = Math.max(k, m + 1));
      }
      c++;
    };
    if (i)
      (function m() {
        setTimeout(function() {
          if (c > f || Date.now() > h)
            return i(void 0);
          v() || m();
        }, 0);
      })();
    else
      for (; c <= f && Date.now() <= h; ) {
        const m = v();
        if (m)
          return m;
      }
  }
  addToPath(t, n, s, i, r) {
    const o = t.lastComponent;
    return o && !r.oneChangePerToken && o.added === n && o.removed === s ? {
      oldPos: t.oldPos + i,
      lastComponent: { count: o.count + 1, added: n, removed: s, previousComponent: o.previousComponent }
    } : {
      oldPos: t.oldPos + i,
      lastComponent: { count: 1, added: n, removed: s, previousComponent: o }
    };
  }
  extractCommon(t, n, s, i, r) {
    const o = n.length, l = s.length;
    let a = t.oldPos, c = a - i, f = 0;
    for (; c + 1 < o && a + 1 < l && this.equals(s[a + 1], n[c + 1], r); )
      c++, a++, f++, r.oneChangePerToken && (t.lastComponent = { count: 1, previousComponent: t.lastComponent, added: !1, removed: !1 });
    return f && !r.oneChangePerToken && (t.lastComponent = { count: f, previousComponent: t.lastComponent, added: !1, removed: !1 }), t.oldPos = a, c;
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
    const i = [];
    let r;
    for (; t; )
      i.push(t), r = t.previousComponent, delete t.previousComponent, t = r;
    i.reverse();
    const o = i.length;
    let l = 0, a = 0, c = 0;
    for (; l < o; l++) {
      const f = i[l];
      if (f.removed)
        f.value = this.join(s.slice(c, c + f.count)), c += f.count;
      else {
        if (!f.added && this.useLongestToken) {
          let d = n.slice(a, a + f.count);
          d = d.map(function(h, w) {
            const _ = s[c + w];
            return _.length > h.length ? _ : h;
          }), f.value = this.join(d);
        } else
          f.value = this.join(n.slice(a, a + f.count));
        a += f.count, f.added || (c += f.count);
      }
    }
    return i;
  }
}
const Cl = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
class Lp extends wc {
  tokenize(t) {
    const n = new RegExp(`(\\r?\\n)|[${Cl}]+|[^\\S\\n\\r]+|[^${Cl}]`, "ug");
    return t.match(n) || [];
  }
}
const $p = new Lp();
function Mp(e, t, n) {
  return $p.diff(e, t, n);
}
class Pp extends wc {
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
const Op = new Pp();
function Dp(e, t, n) {
  return Op.diff(e, t, n);
}
const Fp = 4, Np = 8e3, zp = 4e5, El = 40, Al = 1500;
function Il(e) {
  if (!e) return [];
  const n = e.replace(/\r\n/g, `
`).split(`
`);
  return n.length > 1 && n[n.length - 1] === "" && n.pop(), n;
}
function Hp(e) {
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
    const i = s - n, r = t - s;
    if (i === 0 || r === 0 || i > El || r > El)
      continue;
    const o = Math.min(i, r);
    for (let l = 0; l < o; l++) {
      const a = e[n + l], c = e[s + l];
      if (a.text.length > Al || c.text.length > Al)
        continue;
      const f = Mp(a.text, c.text), d = [], h = [];
      for (const w of f)
        w.added ? h.push({ text: w.value, kind: "added" }) : w.removed ? d.push({ text: w.value, kind: "removed" }) : (d.push({ text: w.value, kind: "same" }), h.push({ text: w.value, kind: "same" }));
      a.inlineTokens = d, c.inlineTokens = h;
    }
  }
}
function Bp(e, t) {
  const n = [];
  let s = [], i = 0;
  const r = () => {
    s.length !== 0 && (Hp(s), n.push({
      kind: "hunk",
      id: `hunk-${i++}`,
      rows: s
    }), s = []);
  };
  for (let o = 0; o < e.length; o++) {
    const l = e[o];
    if (l.kind === "added") {
      for (let _ = 0; _ < l.lines.length; _++)
        s.push({
          kind: "added",
          oldLine: null,
          newLine: l.newStart + _,
          text: l.lines[_]
        });
      continue;
    }
    if (l.kind === "removed") {
      for (let _ = 0; _ < l.lines.length; _++)
        s.push({
          kind: "removed",
          oldLine: l.oldStart + _,
          newLine: null,
          text: l.lines[_]
        });
      continue;
    }
    const a = o > 0, c = o < e.length - 1, f = l.lines.length, d = a ? Math.min(t, f) : 0, h = c ? Math.min(t, f - d) : 0, w = f - d - h;
    if (w <= 2) {
      for (let _ = 0; _ < f; _++)
        s.push({
          kind: "context",
          oldLine: l.oldStart + _,
          newLine: l.newStart + _,
          text: l.lines[_]
        });
      continue;
    }
    for (let _ = 0; _ < d; _++)
      s.push({
        kind: "context",
        oldLine: l.oldStart + _,
        newLine: l.newStart + _,
        text: l.lines[_]
      });
    r(), n.push({
      kind: "collapsed",
      id: `fold-${i++}`,
      hiddenCount: w,
      oldStart: l.oldStart + d,
      newStart: l.newStart + d,
      lines: l.lines.slice(d, f - h)
    });
    for (let _ = f - h; _ < f; _++)
      s.push({
        kind: "context",
        oldLine: l.oldStart + _,
        newLine: l.newStart + _,
        text: l.lines[_]
      });
  }
  return r(), n;
}
function Vp(e, t, n) {
  const s = n?.contextLines ?? Fp, i = n?.maxMiddleLines ?? Np, r = n?.maxMiddleChars ?? zp, o = n?.force ?? !1, l = Il(e), a = Il(t);
  let c = 0;
  const f = Math.min(l.length, a.length);
  for (; c < f && l[c] === a[c]; )
    c++;
  if (c === l.length && c === a.length)
    return {
      identical: !0,
      tooLarge: !1,
      middleLines: 0,
      middleChars: 0,
      skippedCommonLines: c,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  let d = 0;
  for (; d < l.length - c && d < a.length - c && l[l.length - 1 - d] === a[a.length - 1 - d]; )
    d++;
  const h = l.slice(c, l.length - d), w = a.slice(c, a.length - d), _ = h.length + w.length;
  let k = 0;
  for (const z of h) k += z.length + 1;
  for (const z of w) k += z.length + 1;
  if (!o && (_ > i || k > r))
    return {
      identical: !1,
      tooLarge: !0,
      middleLines: _,
      middleChars: k,
      skippedCommonLines: c + d,
      addedCount: 0,
      removedCount: 0,
      segments: []
    };
  const T = [];
  let v = 1, m = 1;
  c > 0 && (T.push({
    kind: "same",
    lines: l.slice(0, c),
    oldStart: v,
    newStart: m
  }), v += c, m += c);
  let A = 0, M = 0;
  if (h.length === 0 && w.length > 0)
    T.push({
      kind: "added",
      lines: w,
      oldStart: v,
      newStart: m
    }), A += w.length, m += w.length;
  else if (w.length === 0 && h.length > 0)
    T.push({
      kind: "removed",
      lines: h,
      oldStart: v,
      newStart: m
    }), M += h.length, v += h.length;
  else if (h.length > 0 && w.length > 0) {
    const z = Dp(h, w);
    for (const Z of z) {
      const X = Z.value;
      Z.added ? (T.push({ kind: "added", lines: X, oldStart: v, newStart: m }), A += X.length, m += X.length) : Z.removed ? (T.push({ kind: "removed", lines: X, oldStart: v, newStart: m }), M += X.length, v += X.length) : (T.push({ kind: "same", lines: X, oldStart: v, newStart: m }), v += X.length, m += X.length);
    }
  }
  d > 0 && T.push({
    kind: "same",
    lines: l.slice(l.length - d),
    oldStart: v,
    newStart: m
  });
  const j = Bp(T, s);
  return {
    identical: !1,
    tooLarge: !1,
    middleLines: _,
    middleChars: k,
    skippedCommonLines: c + d,
    addedCount: A,
    removedCount: M,
    segments: j
  };
}
function Up(e) {
  return e.lines.map((t, n) => ({
    kind: "context",
    oldLine: e.oldStart + n,
    newLine: e.newStart + n,
    text: t
  }));
}
function Wp(e) {
  const t = [];
  let n = 0;
  for (; n < e.length; ) {
    const s = e[n];
    if (s.kind === "context") {
      t.push({ left: s, right: s }), n++;
      continue;
    }
    if (s.kind === "removed") {
      const i = [];
      for (; n < e.length && e[n].kind === "removed"; )
        i.push(e[n]), n++;
      const r = [];
      for (; n < e.length && e[n].kind === "added"; )
        r.push(e[n]), n++;
      const o = Math.max(i.length, r.length);
      for (let l = 0; l < o; l++)
        t.push({
          left: i[l] ?? null,
          right: r[l] ?? null
        });
      continue;
    }
    t.push({ left: null, right: s }), n++;
  }
  return t;
}
const jp = { class: "ttpr-diff-shell" }, Gp = { class: "ttpr-diff-bar" }, Kp = { class: "ttpr-diff-selectors" }, qp = { class: "ttpr-diff-select-wrap" }, Yp = { class: "ttpr-dim" }, Xp = ["value"], Zp = ["value"], Jp = ["title"], Qp = { class: "ttpr-diff-select-wrap" }, eh = { class: "ttpr-dim" }, th = ["value"], nh = ["value"], sh = { class: "ttpr-diff-actions" }, ih = {
  key: 0,
  class: "ttpr-diff-stat-group"
}, rh = { class: "ttpr-stat-add" }, oh = { class: "ttpr-stat-del" }, lh = { class: "ttpr-segmented" }, ah = {
  key: 0,
  class: "ttpr-diff-file-bar"
}, ch = { class: "ttpr-mono" }, uh = { class: "ttpr-diff-file-right" }, fh = {
  key: 0,
  class: "ttpr-dim ttpr-small-text"
}, dh = { class: "ttpr-diff-scroll" }, ph = {
  key: 0,
  class: "ttpr-empty-state"
}, hh = {
  key: 1,
  class: "ttpr-empty-state"
}, gh = {
  key: 2,
  class: "ttpr-empty-state"
}, mh = {
  key: 3,
  class: "ttpr-empty-state ttpr-error-text"
}, vh = {
  key: 0,
  class: "ttpr-inline-banner is-added"
}, bh = {
  key: 1,
  class: "ttpr-inline-banner is-deleted"
}, yh = {
  key: 2,
  class: "ttpr-empty-state"
}, wh = {
  key: 3,
  class: "ttpr-empty-state"
}, _h = {
  key: 4,
  class: "ttpr-diff-table ttpr-diff-unified"
}, kh = {
  key: 0,
  class: "ttpr-diff-fold"
}, xh = ["onClick"], Sh = {
  key: 1,
  class: "ttpr-diff-hunk"
}, Th = { class: "ttpr-ln" }, Ch = { class: "ttpr-ln" }, Eh = { class: "ttpr-sign" }, Ah = { class: "ttpr-code-line" }, Ih = {
  key: 5,
  class: "ttpr-diff-table ttpr-diff-split"
}, Rh = {
  key: 0,
  class: "ttpr-diff-fold"
}, Lh = ["onClick"], $h = {
  key: 1,
  class: "ttpr-diff-hunk"
}, Mh = { class: "ttpr-ln" }, Ph = { class: "ttpr-sign" }, Oh = { class: "ttpr-code-line" }, Dh = { class: "ttpr-ln" }, Fh = { class: "ttpr-sign" }, Nh = { class: "ttpr-code-line" }, zh = /* @__PURE__ */ zt({
  __name: "DiffViewer",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = yn(), s = /* @__PURE__ */ ae(/* @__PURE__ */ new Set()), i = ke(() => t.controller.diffState.value), r = ke(() => i.value.result), o = ke(() => t.controller.diffLayout.value);
    Nr(
      () => `${t.controller.compareBaseId.value}::${t.controller.compareTargetId.value}::${t.controller.selectedFilePath.value}`,
      () => {
        s.value = /* @__PURE__ */ new Set();
      }
    );
    function l(T) {
      const v = n("versions.floor", { n: T.messageIndex }), m = n("versions.swipe", { n: T.swipeIndex });
      return `${v} · ${m} (${ko(T.stateId, 6)})`;
    }
    function a(T) {
      const v = T.target.value || null;
      t.controller.setComparePair(v, t.controller.compareTargetId.value);
    }
    function c(T) {
      const v = T.target.value || null;
      t.controller.setComparePair(t.controller.compareBaseId.value, v);
    }
    function f(T) {
      const v = new Set(s.value);
      v.add(T), s.value = v;
    }
    function d() {
      if (!r.value) return;
      const T = new Set(s.value);
      for (const v of r.value.segments)
        v.kind === "collapsed" && T.add(v.id);
      s.value = T;
    }
    const h = ke(() => r.value ? r.value.segments.some(
      (T) => T.kind === "collapsed" && !s.value.has(T.id)
    ) : !1);
    function w(T) {
      return Up(T);
    }
    function _(T) {
      return Wp(T);
    }
    function k(T) {
      return T === "added" ? "+" : T === "removed" ? "-" : " ";
    }
    return (T, v) => (S(), C("section", jp, [
      p("div", Gp, [
        p("div", Kp, [
          p("label", qp, [
            p("span", Yp, x(I(n)("diff.baseLabel")), 1),
            p("select", {
              class: "ttpr-select",
              value: e.controller.compareBaseId.value ?? "",
              onChange: a
            }, [
              v[5] || (v[5] = p("option", { value: "" }, "—", -1)),
              (S(!0), C(ee, null, qe(e.controller.allVersions.value, (m) => (S(), C("option", {
                key: `base-${m.id}`,
                value: m.id
              }, x(l(m)), 9, Zp))), 128))
            ], 40, Xp)
          ]),
          p("button", {
            type: "button",
            class: "ttpr-chip-btn",
            title: I(n)("diff.swap"),
            onClick: v[0] || (v[0] = (m) => e.controller.swapCompareVersions())
          }, [
            ce(Le, {
              name: "swap",
              size: 12
            }),
            p("span", null, x(I(n)("diff.swap")), 1)
          ], 8, Jp),
          p("label", Qp, [
            p("span", eh, x(I(n)("diff.targetLabel")), 1),
            p("select", {
              class: "ttpr-select",
              value: e.controller.compareTargetId.value ?? "",
              onChange: c
            }, [
              v[6] || (v[6] = p("option", { value: "" }, "—", -1)),
              (S(!0), C(ee, null, qe(e.controller.allVersions.value, (m) => (S(), C("option", {
                key: `target-${m.id}`,
                value: m.id
              }, x(l(m)), 9, nh))), 128))
            ], 40, th)
          ])
        ]),
        p("div", sh, [
          i.value.status === "ready" && r.value && !r.value.tooLarge && !r.value.identical ? (S(), C("span", ih, [
            p("span", rh, x(I(n)("diff.addedLines", { n: r.value.addedCount })), 1),
            p("span", oh, x(I(n)("diff.removedLines", { n: r.value.removedCount })), 1)
          ])) : ne("", !0),
          p("div", lh, [
            p("button", {
              type: "button",
              class: fe(["ttpr-seg-btn", { "is-active": o.value === "unified" }]),
              onClick: v[1] || (v[1] = (m) => e.controller.setDiffLayout("unified"))
            }, x(I(n)("diff.unified")), 3),
            p("button", {
              type: "button",
              class: fe(["ttpr-seg-btn ttpr-split-toggle", { "is-active": o.value === "split" }]),
              onClick: v[2] || (v[2] = (m) => e.controller.setDiffLayout("split"))
            }, x(I(n)("diff.split")), 3)
          ]),
          p("button", {
            type: "button",
            class: "ttpr-chip-btn",
            onClick: v[3] || (v[3] = (m) => e.controller.exitCompareMode())
          }, x(I(n)("diff.backToRead")), 1)
        ])
      ]),
      e.controller.selectedFilePath.value ? (S(), C("div", ah, [
        p("span", ch, x(e.controller.selectedFilePath.value), 1),
        p("div", uh, [
          r.value && r.value.skippedCommonLines > 50 && !r.value.identical ? (S(), C("span", fh, x(I(n)("diff.fastPathHint", { n: r.value.skippedCommonLines })), 1)) : ne("", !0),
          h.value ? (S(), C("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: d
          }, x(I(n)("diff.expandAllHidden")), 1)) : ne("", !0)
        ])
      ])) : ne("", !0),
      p("div", dh, [
        i.value.status === "need_pair" ? (S(), C("div", ph, x(I(n)("diff.selectTwoVersions")), 1)) : i.value.status === "loading" ? (S(), C("div", hh, x(I(n)("app.loading")), 1)) : i.value.status === "both_missing" ? (S(), C("div", gh, x(I(n)("diff.bothMissing")), 1)) : i.value.status === "error" ? (S(), C("div", mh, x(I(n)("reader.readError", { message: i.value.errorMessage ?? "" })), 1)) : i.value.status === "ready" && r.value ? (S(), C(ee, { key: 4 }, [
          !i.value.baseFile && i.value.targetFile ? (S(), C("div", vh, x(I(n)("diff.fileAddedOnly")), 1)) : i.value.baseFile && !i.value.targetFile ? (S(), C("div", bh, x(I(n)("diff.fileDeletedOnly")), 1)) : ne("", !0),
          r.value.identical ? (S(), C("div", yh, x(I(n)("diff.identical")), 1)) : r.value.tooLarge ? (S(), C("div", wh, [
            p("p", null, x(I(n)("diff.tooLargeNotice", {
              lines: r.value.middleLines,
              kb: Math.max(1, Math.round(r.value.middleChars / 1024))
            })), 1),
            p("button", {
              type: "button",
              class: "ttpr-btn",
              onClick: v[4] || (v[4] = (m) => e.controller.forceComputeDiff())
            }, x(I(n)("diff.diffForce")), 1)
          ])) : o.value === "unified" ? (S(), C("div", _h, [
            (S(!0), C(ee, null, qe(r.value.segments, (m) => (S(), C(ee, {
              key: m.id
            }, [
              m.kind === "collapsed" && !s.value.has(m.id) ? (S(), C("div", kh, [
                p("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (A) => f(m.id)
                }, x(I(n)("diff.expandHidden", { n: m.hiddenCount })), 9, xh)
              ])) : (S(), C("div", Sh, [
                (S(!0), C(ee, null, qe(m.kind === "hunk" ? m.rows : w(m), (A, M) => (S(), C("div", {
                  key: `${m.id}-${M}`,
                  class: fe(["ttpr-diff-row", `is-${A.kind}`])
                }, [
                  p("span", Th, x(A.oldLine ?? ""), 1),
                  p("span", Ch, x(A.newLine ?? ""), 1),
                  p("span", Eh, x(k(A.kind)), 1),
                  p("span", Ah, [
                    A.inlineTokens ? (S(!0), C(ee, { key: 0 }, qe(A.inlineTokens, (j, z) => (S(), C("span", {
                      key: z,
                      class: fe(j.kind !== "same" ? `ttpr-tok-${j.kind}` : "")
                    }, x(j.text), 3))), 128)) : (S(), C(ee, { key: 1 }, [
                      mi(x(A.text), 1)
                    ], 64))
                  ])
                ], 2))), 128))
              ]))
            ], 64))), 128))
          ])) : (S(), C("div", Ih, [
            (S(!0), C(ee, null, qe(r.value.segments, (m) => (S(), C(ee, {
              key: m.id
            }, [
              m.kind === "collapsed" && !s.value.has(m.id) ? (S(), C("div", Rh, [
                p("button", {
                  type: "button",
                  class: "ttpr-fold-btn",
                  onClick: (A) => f(m.id)
                }, x(I(n)("diff.expandHidden", { n: m.hiddenCount })), 9, Lh)
              ])) : (S(), C("div", $h, [
                (S(!0), C(ee, null, qe(_(m.kind === "hunk" ? m.rows : w(m)), (A, M) => (S(), C("div", {
                  key: `${m.id}-sp-${M}`,
                  class: "ttpr-split-row"
                }, [
                  p("div", {
                    class: fe(["ttpr-split-cell", A.left ? `is-${A.left.kind}` : "is-empty"])
                  }, [
                    p("span", Mh, x(A.left?.oldLine ?? ""), 1),
                    p("span", Ph, x(A.left ? k(A.left.kind) : ""), 1),
                    p("span", Oh, [
                      A.left?.inlineTokens ? (S(!0), C(ee, { key: 0 }, qe(A.left.inlineTokens, (j, z) => (S(), C("span", {
                        key: z,
                        class: fe(j.kind !== "same" ? `ttpr-tok-${j.kind}` : "")
                      }, x(j.text), 3))), 128)) : (S(), C(ee, { key: 1 }, [
                        mi(x(A.left?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2),
                  p("div", {
                    class: fe(["ttpr-split-cell", A.right ? `is-${A.right.kind}` : "is-empty"])
                  }, [
                    p("span", Dh, x(A.right?.newLine ?? ""), 1),
                    p("span", Fh, x(A.right ? k(A.right.kind) : ""), 1),
                    p("span", Nh, [
                      A.right?.inlineTokens ? (S(!0), C(ee, { key: 0 }, qe(A.right.inlineTokens, (j, z) => (S(), C("span", {
                        key: z,
                        class: fe(j.kind !== "same" ? `ttpr-tok-${j.kind}` : "")
                      }, x(j.text), 3))), 128)) : (S(), C(ee, { key: 1 }, [
                        mi(x(A.right?.text ?? ""), 1)
                      ], 64))
                    ])
                  ], 2)
                ]))), 128))
              ]))
            ], 64))), 128))
          ]))
        ], 64)) : ne("", !0)
      ])
    ]));
  }
});
function xo() {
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
var qn = xo();
function _c(e) {
  qn = e;
}
var Fs = { exec: () => null };
function we(e, t = "") {
  let n = typeof e == "string" ? e : e.source;
  const s = {
    replace: (i, r) => {
      let o = typeof r == "string" ? r : r.source;
      return o = o.replace(ht.caret, "$1"), n = n.replace(i, o), s;
    },
    getRegex: () => new RegExp(n, t)
  };
  return s;
}
var ht = {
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
}, Hh = /^(?:[ \t]*(?:\n|$))+/, Bh = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, Vh = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, Gs = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, Uh = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, So = /(?:[*+-]|\d{1,9}[.)])/, kc = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, xc = we(kc).replace(/bull/g, So).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), Wh = we(kc).replace(/bull/g, So).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), To = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, jh = /^[^\n]+/, Co = /(?!\s*\])(?:\\.|[^\[\]\\])+/, Gh = we(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Co).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), Kh = we(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, So).getRegex(), Wi = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Eo = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, qh = we(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", Eo).replace("tag", Wi).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Sc = we(To).replace("hr", Gs).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Wi).getRegex(), Yh = we(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Sc).getRegex(), Ao = {
  blockquote: Yh,
  code: Bh,
  def: Gh,
  fences: Vh,
  heading: Uh,
  hr: Gs,
  html: qh,
  lheading: xc,
  list: Kh,
  newline: Hh,
  paragraph: Sc,
  table: Fs,
  text: jh
}, Rl = we(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", Gs).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Wi).getRegex(), Xh = {
  ...Ao,
  lheading: Wh,
  table: Rl,
  paragraph: we(To).replace("hr", Gs).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", Rl).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Wi).getRegex()
}, Zh = {
  ...Ao,
  html: we(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", Eo).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: Fs,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: we(To).replace("hr", Gs).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", xc).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Jh = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, Qh = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Tc = /^( {2,}|\\)\n(?!\s*$)/, eg = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, ji = /[\p{P}\p{S}]/u, Io = /[\s\p{P}\p{S}]/u, Cc = /[^\s\p{P}\p{S}]/u, tg = we(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Io).getRegex(), Ec = /(?!~)[\p{P}\p{S}]/u, ng = /(?!~)[\s\p{P}\p{S}]/u, sg = /(?:[^\s\p{P}\p{S}]|~)/u, ig = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, Ac = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, rg = we(Ac, "u").replace(/punct/g, ji).getRegex(), og = we(Ac, "u").replace(/punct/g, Ec).getRegex(), Ic = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", lg = we(Ic, "gu").replace(/notPunctSpace/g, Cc).replace(/punctSpace/g, Io).replace(/punct/g, ji).getRegex(), ag = we(Ic, "gu").replace(/notPunctSpace/g, sg).replace(/punctSpace/g, ng).replace(/punct/g, Ec).getRegex(), cg = we(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, Cc).replace(/punctSpace/g, Io).replace(/punct/g, ji).getRegex(), ug = we(/\\(punct)/, "gu").replace(/punct/g, ji).getRegex(), fg = we(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), dg = we(Eo).replace("(?:-->|$)", "-->").getRegex(), pg = we(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", dg).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Ei = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, hg = we(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", Ei).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Rc = we(/^!?\[(label)\]\[(ref)\]/).replace("label", Ei).replace("ref", Co).getRegex(), Lc = we(/^!?\[(ref)\](?:\[\])?/).replace("ref", Co).getRegex(), gg = we("reflink|nolink(?!\\()", "g").replace("reflink", Rc).replace("nolink", Lc).getRegex(), Ro = {
  _backpedal: Fs,
  // only used for GFM url
  anyPunctuation: ug,
  autolink: fg,
  blockSkip: ig,
  br: Tc,
  code: Qh,
  del: Fs,
  emStrongLDelim: rg,
  emStrongRDelimAst: lg,
  emStrongRDelimUnd: cg,
  escape: Jh,
  link: hg,
  nolink: Lc,
  punctuation: tg,
  reflink: Rc,
  reflinkSearch: gg,
  tag: pg,
  text: eg,
  url: Fs
}, mg = {
  ...Ro,
  link: we(/^!?\[(label)\]\((.*?)\)/).replace("label", Ei).getRegex(),
  reflink: we(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Ei).getRegex()
}, Wr = {
  ...Ro,
  emStrongRDelimAst: ag,
  emStrongLDelim: og,
  url: we(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, vg = {
  ...Wr,
  br: we(Tc).replace("{2,}", "*").getRegex(),
  text: we(Wr.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, ci = {
  normal: Ao,
  gfm: Xh,
  pedantic: Zh
}, _s = {
  normal: Ro,
  gfm: Wr,
  breaks: vg,
  pedantic: mg
}, bg = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, Ll = (e) => bg[e];
function Kt(e, t) {
  if (t) {
    if (ht.escapeTest.test(e))
      return e.replace(ht.escapeReplace, Ll);
  } else if (ht.escapeTestNoEncode.test(e))
    return e.replace(ht.escapeReplaceNoEncode, Ll);
  return e;
}
function $l(e) {
  try {
    e = encodeURI(e).replace(ht.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function Ml(e, t) {
  const n = e.replace(ht.findPipe, (r, o, l) => {
    let a = !1, c = o;
    for (; --c >= 0 && l[c] === "\\"; ) a = !a;
    return a ? "|" : " |";
  }), s = n.split(ht.splitPipe);
  let i = 0;
  if (s[0].trim() || s.shift(), s.length > 0 && !s.at(-1)?.trim() && s.pop(), t)
    if (s.length > t)
      s.splice(t);
    else
      for (; s.length < t; ) s.push("");
  for (; i < s.length; i++)
    s[i] = s[i].trim().replace(ht.slashPipe, "|");
  return s;
}
function ks(e, t, n) {
  const s = e.length;
  if (s === 0)
    return "";
  let i = 0;
  for (; i < s && e.charAt(s - i - 1) === t; )
    i++;
  return e.slice(0, s - i);
}
function yg(e, t) {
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
function Pl(e, t, n, s, i) {
  const r = t.href, o = t.title || null, l = e[1].replace(i.other.outputLinkReplace, "$1");
  s.state.inLink = !0;
  const a = {
    type: e[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: r,
    title: o,
    text: l,
    tokens: s.inlineTokens(l)
  };
  return s.state.inLink = !1, a;
}
function wg(e, t, n) {
  const s = e.match(n.other.indentCodeCompensation);
  if (s === null)
    return t;
  const i = s[1];
  return t.split(`
`).map((r) => {
    const o = r.match(n.other.beginningSpace);
    if (o === null)
      return r;
    const [l] = o;
    return l.length >= i.length ? r.slice(i.length) : r;
  }).join(`
`);
}
var Ai = class {
  options;
  rules;
  // set by the lexer
  lexer;
  // set by the lexer
  constructor(e) {
    this.options = e || qn;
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
        text: this.options.pedantic ? n : ks(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], s = wg(n, t[3] || "", this.rules);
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
        const s = ks(n, "#");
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
        raw: ks(t[0], `
`)
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = ks(t[0], `
`).split(`
`), s = "", i = "";
      const r = [];
      for (; n.length > 0; ) {
        let o = !1;
        const l = [];
        let a;
        for (a = 0; a < n.length; a++)
          if (this.rules.other.blockquoteStart.test(n[a]))
            l.push(n[a]), o = !0;
          else if (!o)
            l.push(n[a]);
          else
            break;
        n = n.slice(a);
        const c = l.join(`
`), f = c.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        s = s ? `${s}
${c}` : c, i = i ? `${i}
${f}` : f;
        const d = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(f, r, !0), this.lexer.state.top = d, n.length === 0)
          break;
        const h = r.at(-1);
        if (h?.type === "code")
          break;
        if (h?.type === "blockquote") {
          const w = h, _ = w.raw + `
` + n.join(`
`), k = this.blockquote(_);
          r[r.length - 1] = k, s = s.substring(0, s.length - w.raw.length) + k.raw, i = i.substring(0, i.length - w.text.length) + k.text;
          break;
        } else if (h?.type === "list") {
          const w = h, _ = w.raw + `
` + n.join(`
`), k = this.list(_);
          r[r.length - 1] = k, s = s.substring(0, s.length - h.raw.length) + k.raw, i = i.substring(0, i.length - w.raw.length) + k.raw, n = _.substring(r.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: s,
        tokens: r,
        text: i
      };
    }
  }
  list(e) {
    let t = this.rules.block.list.exec(e);
    if (t) {
      let n = t[1].trim();
      const s = n.length > 1, i = {
        type: "list",
        raw: "",
        ordered: s,
        start: s ? +n.slice(0, -1) : "",
        loose: !1,
        items: []
      };
      n = s ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = s ? n : "[*+-]");
      const r = this.rules.other.listItemRegex(n);
      let o = !1;
      for (; e; ) {
        let a = !1, c = "", f = "";
        if (!(t = r.exec(e)) || this.rules.block.hr.test(e))
          break;
        c = t[0], e = e.substring(c.length);
        let d = t[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (v) => " ".repeat(3 * v.length)), h = e.split(`
`, 1)[0], w = !d.trim(), _ = 0;
        if (this.options.pedantic ? (_ = 2, f = d.trimStart()) : w ? _ = t[1].length + 1 : (_ = t[2].search(this.rules.other.nonSpaceChar), _ = _ > 4 ? 1 : _, f = d.slice(_), _ += t[1].length), w && this.rules.other.blankLine.test(h) && (c += h + `
`, e = e.substring(h.length + 1), a = !0), !a) {
          const v = this.rules.other.nextBulletRegex(_), m = this.rules.other.hrRegex(_), A = this.rules.other.fencesBeginRegex(_), M = this.rules.other.headingBeginRegex(_), j = this.rules.other.htmlBeginRegex(_);
          for (; e; ) {
            const z = e.split(`
`, 1)[0];
            let Z;
            if (h = z, this.options.pedantic ? (h = h.replace(this.rules.other.listReplaceNesting, "  "), Z = h) : Z = h.replace(this.rules.other.tabCharGlobal, "    "), A.test(h) || M.test(h) || j.test(h) || v.test(h) || m.test(h))
              break;
            if (Z.search(this.rules.other.nonSpaceChar) >= _ || !h.trim())
              f += `
` + Z.slice(_);
            else {
              if (w || d.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || A.test(d) || M.test(d) || m.test(d))
                break;
              f += `
` + h;
            }
            !w && !h.trim() && (w = !0), c += z + `
`, e = e.substring(z.length + 1), d = Z.slice(_);
          }
        }
        i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(c) && (o = !0));
        let k = null, T;
        this.options.gfm && (k = this.rules.other.listIsTask.exec(f), k && (T = k[0] !== "[ ] ", f = f.replace(this.rules.other.listReplaceTask, ""))), i.items.push({
          type: "list_item",
          raw: c,
          task: !!k,
          checked: T,
          loose: !1,
          text: f,
          tokens: []
        }), i.raw += c;
      }
      const l = i.items.at(-1);
      if (l)
        l.raw = l.raw.trimEnd(), l.text = l.text.trimEnd();
      else
        return;
      i.raw = i.raw.trimEnd();
      for (let a = 0; a < i.items.length; a++)
        if (this.lexer.state.top = !1, i.items[a].tokens = this.lexer.blockTokens(i.items[a].text, []), !i.loose) {
          const c = i.items[a].tokens.filter((d) => d.type === "space"), f = c.length > 0 && c.some((d) => this.rules.other.anyLine.test(d.raw));
          i.loose = f;
        }
      if (i.loose)
        for (let a = 0; a < i.items.length; a++)
          i.items[a].loose = !0;
      return i;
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
      const n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), s = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", i = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
      return {
        type: "def",
        tag: n,
        raw: t[0],
        href: s,
        title: i
      };
    }
  }
  table(e) {
    const t = this.rules.block.table.exec(e);
    if (!t || !this.rules.other.tableDelimiter.test(t[2]))
      return;
    const n = Ml(t[1]), s = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], r = {
      type: "table",
      raw: t[0],
      header: [],
      align: [],
      rows: []
    };
    if (n.length === s.length) {
      for (const o of s)
        this.rules.other.tableAlignRight.test(o) ? r.align.push("right") : this.rules.other.tableAlignCenter.test(o) ? r.align.push("center") : this.rules.other.tableAlignLeft.test(o) ? r.align.push("left") : r.align.push(null);
      for (let o = 0; o < n.length; o++)
        r.header.push({
          text: n[o],
          tokens: this.lexer.inline(n[o]),
          header: !0,
          align: r.align[o]
        });
      for (const o of i)
        r.rows.push(Ml(o, r.header.length).map((l, a) => ({
          text: l,
          tokens: this.lexer.inline(l),
          header: !1,
          align: r.align[a]
        })));
      return r;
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
        const r = ks(n.slice(0, -1), "\\");
        if ((n.length - r.length) % 2 === 0)
          return;
      } else {
        const r = yg(t[2], "()");
        if (r === -2)
          return;
        if (r > -1) {
          const l = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + r;
          t[2] = t[2].substring(0, r), t[0] = t[0].substring(0, l).trim(), t[3] = "";
        }
      }
      let s = t[2], i = "";
      if (this.options.pedantic) {
        const r = this.rules.other.pedanticHrefTitle.exec(s);
        r && (s = r[1], i = r[3]);
      } else
        i = t[3] ? t[3].slice(1, -1) : "";
      return s = s.trim(), this.rules.other.startAngleBracket.test(s) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? s = s.slice(1) : s = s.slice(1, -1)), Pl(t, {
        href: s && s.replace(this.rules.inline.anyPunctuation, "$1"),
        title: i && i.replace(this.rules.inline.anyPunctuation, "$1")
      }, t[0], this.lexer, this.rules);
    }
  }
  reflink(e, t) {
    let n;
    if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
      const s = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "), i = t[s.toLowerCase()];
      if (!i) {
        const r = n[0].charAt(0);
        return {
          type: "text",
          raw: r,
          text: r
        };
      }
      return Pl(n, i, n[0], this.lexer, this.rules);
    }
  }
  emStrong(e, t, n = "") {
    let s = this.rules.inline.emStrongLDelim.exec(e);
    if (!s || s[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
    if (!(s[1] || s[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      const r = [...s[0]].length - 1;
      let o, l, a = r, c = 0;
      const f = s[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (f.lastIndex = 0, t = t.slice(-1 * e.length + r); (s = f.exec(t)) != null; ) {
        if (o = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !o) continue;
        if (l = [...o].length, s[3] || s[4]) {
          a += l;
          continue;
        } else if ((s[5] || s[6]) && r % 3 && !((r + l) % 3)) {
          c += l;
          continue;
        }
        if (a -= l, a > 0) continue;
        l = Math.min(l, l + a + c);
        const d = [...s[0]][0].length, h = e.slice(0, r + s.index + d + l);
        if (Math.min(r, l) % 2) {
          const _ = h.slice(1, -1);
          return {
            type: "em",
            raw: h,
            text: _,
            tokens: this.lexer.inlineTokens(_)
          };
        }
        const w = h.slice(2, -2);
        return {
          type: "strong",
          raw: h,
          text: w,
          tokens: this.lexer.inlineTokens(w)
        };
      }
    }
  }
  codespan(e) {
    const t = this.rules.inline.code.exec(e);
    if (t) {
      let n = t[2].replace(this.rules.other.newLineCharGlobal, " ");
      const s = this.rules.other.nonSpaceChar.test(n), i = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
      return s && i && (n = n.substring(1, n.length - 1)), {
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
        let i;
        do
          i = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
        while (i !== t[0]);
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
}, dn = class jr {
  tokens;
  options;
  state;
  tokenizer;
  inlineQueue;
  constructor(t) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || qn, this.options.tokenizer = this.options.tokenizer || new Ai(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: ht,
      block: ci.normal,
      inline: _s.normal
    };
    this.options.pedantic ? (n.block = ci.pedantic, n.inline = _s.pedantic) : this.options.gfm && (n.block = ci.gfm, this.options.breaks ? n.inline = _s.breaks : n.inline = _s.gfm), this.tokenizer.rules = n;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: ci,
      inline: _s
    };
  }
  /**
   * Static Lex Method
   */
  static lex(t, n) {
    return new jr(n).lex(t);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(t, n) {
    return new jr(n).inlineTokens(t);
  }
  /**
   * Preprocessing
   */
  lex(t) {
    t = t.replace(ht.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let n = 0; n < this.inlineQueue.length; n++) {
      const s = this.inlineQueue[n];
      this.inlineTokens(s.src, s.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, n = [], s = !1) {
    for (this.options.pedantic && (t = t.replace(ht.tabCharGlobal, "    ").replace(ht.spaceLine, "")); t; ) {
      let i;
      if (this.options.extensions?.block?.some((o) => (i = o.call({ lexer: this }, t, n)) ? (t = t.substring(i.raw.length), n.push(i), !0) : !1))
        continue;
      if (i = this.tokenizer.space(t)) {
        t = t.substring(i.raw.length);
        const o = n.at(-1);
        i.raw.length === 1 && o !== void 0 ? o.raw += `
` : n.push(i);
        continue;
      }
      if (i = this.tokenizer.code(t)) {
        t = t.substring(i.raw.length);
        const o = n.at(-1);
        o?.type === "paragraph" || o?.type === "text" ? (o.raw += `
` + i.raw, o.text += `
` + i.text, this.inlineQueue.at(-1).src = o.text) : n.push(i);
        continue;
      }
      if (i = this.tokenizer.fences(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.heading(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.hr(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.blockquote(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.list(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.html(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.def(t)) {
        t = t.substring(i.raw.length);
        const o = n.at(-1);
        o?.type === "paragraph" || o?.type === "text" ? (o.raw += `
` + i.raw, o.text += `
` + i.raw, this.inlineQueue.at(-1).src = o.text) : this.tokens.links[i.tag] || (this.tokens.links[i.tag] = {
          href: i.href,
          title: i.title
        });
        continue;
      }
      if (i = this.tokenizer.table(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.lheading(t)) {
        t = t.substring(i.raw.length), n.push(i);
        continue;
      }
      let r = t;
      if (this.options.extensions?.startBlock) {
        let o = 1 / 0;
        const l = t.slice(1);
        let a;
        this.options.extensions.startBlock.forEach((c) => {
          a = c.call({ lexer: this }, l), typeof a == "number" && a >= 0 && (o = Math.min(o, a));
        }), o < 1 / 0 && o >= 0 && (r = t.substring(0, o + 1));
      }
      if (this.state.top && (i = this.tokenizer.paragraph(r))) {
        const o = n.at(-1);
        s && o?.type === "paragraph" ? (o.raw += `
` + i.raw, o.text += `
` + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(i), s = r.length !== t.length, t = t.substring(i.raw.length);
        continue;
      }
      if (i = this.tokenizer.text(t)) {
        t = t.substring(i.raw.length);
        const o = n.at(-1);
        o?.type === "text" ? (o.raw += `
` + i.raw, o.text += `
` + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : n.push(i);
        continue;
      }
      if (t) {
        const o = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(o);
          break;
        } else
          throw new Error(o);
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
    let s = t, i = null;
    if (this.tokens.links) {
      const l = Object.keys(this.tokens.links);
      if (l.length > 0)
        for (; (i = this.tokenizer.rules.inline.reflinkSearch.exec(s)) != null; )
          l.includes(i[0].slice(i[0].lastIndexOf("[") + 1, -1)) && (s = s.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + s.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (i = this.tokenizer.rules.inline.anyPunctuation.exec(s)) != null; )
      s = s.slice(0, i.index) + "++" + s.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    for (; (i = this.tokenizer.rules.inline.blockSkip.exec(s)) != null; )
      s = s.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + s.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    let r = !1, o = "";
    for (; t; ) {
      r || (o = ""), r = !1;
      let l;
      if (this.options.extensions?.inline?.some((c) => (l = c.call({ lexer: this }, t, n)) ? (t = t.substring(l.raw.length), n.push(l), !0) : !1))
        continue;
      if (l = this.tokenizer.escape(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.tag(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.link(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.reflink(t, this.tokens.links)) {
        t = t.substring(l.raw.length);
        const c = n.at(-1);
        l.type === "text" && c?.type === "text" ? (c.raw += l.raw, c.text += l.text) : n.push(l);
        continue;
      }
      if (l = this.tokenizer.emStrong(t, s, o)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.codespan(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.br(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.del(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (l = this.tokenizer.autolink(t)) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      if (!this.state.inLink && (l = this.tokenizer.url(t))) {
        t = t.substring(l.raw.length), n.push(l);
        continue;
      }
      let a = t;
      if (this.options.extensions?.startInline) {
        let c = 1 / 0;
        const f = t.slice(1);
        let d;
        this.options.extensions.startInline.forEach((h) => {
          d = h.call({ lexer: this }, f), typeof d == "number" && d >= 0 && (c = Math.min(c, d));
        }), c < 1 / 0 && c >= 0 && (a = t.substring(0, c + 1));
      }
      if (l = this.tokenizer.inlineText(a)) {
        t = t.substring(l.raw.length), l.raw.slice(-1) !== "_" && (o = l.raw.slice(-1)), r = !0;
        const c = n.at(-1);
        c?.type === "text" ? (c.raw += l.raw, c.text += l.text) : n.push(l);
        continue;
      }
      if (t) {
        const c = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(c);
          break;
        } else
          throw new Error(c);
      }
    }
    return n;
  }
}, Ii = class {
  options;
  parser;
  // set by the parser
  constructor(e) {
    this.options = e || qn;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    const s = (t || "").match(ht.notSpaceStart)?.[0], i = e.replace(ht.endingNewline, "") + `
`;
    return s ? '<pre><code class="language-' + Kt(s) + '">' + (n ? i : Kt(i, !0)) + `</code></pre>
` : "<pre><code>" + (n ? i : Kt(i, !0)) + `</code></pre>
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
    for (let o = 0; o < e.items.length; o++) {
      const l = e.items[o];
      s += this.listitem(l);
    }
    const i = t ? "ol" : "ul", r = t && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + i + r + `>
` + s + "</" + i + `>
`;
  }
  listitem(e) {
    let t = "";
    if (e.task) {
      const n = this.checkbox({ checked: !!e.checked });
      e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + Kt(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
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
    for (let i = 0; i < e.header.length; i++)
      n += this.tablecell(e.header[i]);
    t += this.tablerow({ text: n });
    let s = "";
    for (let i = 0; i < e.rows.length; i++) {
      const r = e.rows[i];
      n = "";
      for (let o = 0; o < r.length; o++)
        n += this.tablecell(r[o]);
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
    return `<code>${Kt(e, !0)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: t, tokens: n }) {
    const s = this.parser.parseInline(n), i = $l(e);
    if (i === null)
      return s;
    e = i;
    let r = '<a href="' + e + '"';
    return t && (r += ' title="' + Kt(t) + '"'), r += ">" + s + "</a>", r;
  }
  image({ href: e, title: t, text: n, tokens: s }) {
    s && (n = this.parser.parseInline(s, this.parser.textRenderer));
    const i = $l(e);
    if (i === null)
      return Kt(n);
    e = i;
    let r = `<img src="${e}" alt="${n}"`;
    return t && (r += ` title="${Kt(t)}"`), r += ">", r;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : Kt(e.text);
  }
}, Lo = class {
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
}, pn = class Gr {
  options;
  renderer;
  textRenderer;
  constructor(t) {
    this.options = t || qn, this.options.renderer = this.options.renderer || new Ii(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Lo();
  }
  /**
   * Static Parse Method
   */
  static parse(t, n) {
    return new Gr(n).parse(t);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(t, n) {
    return new Gr(n).parseInline(t);
  }
  /**
   * Parse Loop
   */
  parse(t, n = !0) {
    let s = "";
    for (let i = 0; i < t.length; i++) {
      const r = t[i];
      if (this.options.extensions?.renderers?.[r.type]) {
        const l = r, a = this.options.extensions.renderers[l.type].call({ parser: this }, l);
        if (a !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(l.type)) {
          s += a || "";
          continue;
        }
      }
      const o = r;
      switch (o.type) {
        case "space": {
          s += this.renderer.space(o);
          continue;
        }
        case "hr": {
          s += this.renderer.hr(o);
          continue;
        }
        case "heading": {
          s += this.renderer.heading(o);
          continue;
        }
        case "code": {
          s += this.renderer.code(o);
          continue;
        }
        case "table": {
          s += this.renderer.table(o);
          continue;
        }
        case "blockquote": {
          s += this.renderer.blockquote(o);
          continue;
        }
        case "list": {
          s += this.renderer.list(o);
          continue;
        }
        case "html": {
          s += this.renderer.html(o);
          continue;
        }
        case "paragraph": {
          s += this.renderer.paragraph(o);
          continue;
        }
        case "text": {
          let l = o, a = this.renderer.text(l);
          for (; i + 1 < t.length && t[i + 1].type === "text"; )
            l = t[++i], a += `
` + this.renderer.text(l);
          n ? s += this.renderer.paragraph({
            type: "paragraph",
            raw: a,
            text: a,
            tokens: [{ type: "text", raw: a, text: a, escaped: !0 }]
          }) : s += a;
          continue;
        }
        default: {
          const l = 'Token with "' + o.type + '" type was not found.';
          if (this.options.silent)
            return console.error(l), "";
          throw new Error(l);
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
    for (let i = 0; i < t.length; i++) {
      const r = t[i];
      if (this.options.extensions?.renderers?.[r.type]) {
        const l = this.options.extensions.renderers[r.type].call({ parser: this }, r);
        if (l !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(r.type)) {
          s += l || "";
          continue;
        }
      }
      const o = r;
      switch (o.type) {
        case "escape": {
          s += n.text(o);
          break;
        }
        case "html": {
          s += n.html(o);
          break;
        }
        case "link": {
          s += n.link(o);
          break;
        }
        case "image": {
          s += n.image(o);
          break;
        }
        case "strong": {
          s += n.strong(o);
          break;
        }
        case "em": {
          s += n.em(o);
          break;
        }
        case "codespan": {
          s += n.codespan(o);
          break;
        }
        case "br": {
          s += n.br(o);
          break;
        }
        case "del": {
          s += n.del(o);
          break;
        }
        case "text": {
          s += n.text(o);
          break;
        }
        default: {
          const l = 'Token with "' + o.type + '" type was not found.';
          if (this.options.silent)
            return console.error(l), "";
          throw new Error(l);
        }
      }
    }
    return s;
  }
}, bi = class {
  options;
  block;
  constructor(e) {
    this.options = e || qn;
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
    return this.block ? dn.lex : dn.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? pn.parse : pn.parseInline;
  }
}, $c = class {
  defaults = xo();
  options = this.setOptions;
  parse = this.parseMarkdown(!0);
  parseInline = this.parseMarkdown(!1);
  Parser = pn;
  Renderer = Ii;
  TextRenderer = Lo;
  Lexer = dn;
  Tokenizer = Ai;
  Hooks = bi;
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
          const i = s;
          for (const r of i.header)
            n = n.concat(this.walkTokens(r.tokens, t));
          for (const r of i.rows)
            for (const o of r)
              n = n.concat(this.walkTokens(o.tokens, t));
          break;
        }
        case "list": {
          const i = s;
          n = n.concat(this.walkTokens(i.items, t));
          break;
        }
        default: {
          const i = s;
          this.defaults.extensions?.childTokens?.[i.type] ? this.defaults.extensions.childTokens[i.type].forEach((r) => {
            const o = i[r].flat(1 / 0);
            n = n.concat(this.walkTokens(o, t));
          }) : i.tokens && (n = n.concat(this.walkTokens(i.tokens, t)));
        }
      }
    return n;
  }
  use(...e) {
    const t = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return e.forEach((n) => {
      const s = { ...n };
      if (s.async = this.defaults.async || s.async || !1, n.extensions && (n.extensions.forEach((i) => {
        if (!i.name)
          throw new Error("extension name required");
        if ("renderer" in i) {
          const r = t.renderers[i.name];
          r ? t.renderers[i.name] = function(...o) {
            let l = i.renderer.apply(this, o);
            return l === !1 && (l = r.apply(this, o)), l;
          } : t.renderers[i.name] = i.renderer;
        }
        if ("tokenizer" in i) {
          if (!i.level || i.level !== "block" && i.level !== "inline")
            throw new Error("extension level must be 'block' or 'inline'");
          const r = t[i.level];
          r ? r.unshift(i.tokenizer) : t[i.level] = [i.tokenizer], i.start && (i.level === "block" ? t.startBlock ? t.startBlock.push(i.start) : t.startBlock = [i.start] : i.level === "inline" && (t.startInline ? t.startInline.push(i.start) : t.startInline = [i.start]));
        }
        "childTokens" in i && i.childTokens && (t.childTokens[i.name] = i.childTokens);
      }), s.extensions = t), n.renderer) {
        const i = this.defaults.renderer || new Ii(this.defaults);
        for (const r in n.renderer) {
          if (!(r in i))
            throw new Error(`renderer '${r}' does not exist`);
          if (["options", "parser"].includes(r))
            continue;
          const o = r, l = n.renderer[o], a = i[o];
          i[o] = (...c) => {
            let f = l.apply(i, c);
            return f === !1 && (f = a.apply(i, c)), f || "";
          };
        }
        s.renderer = i;
      }
      if (n.tokenizer) {
        const i = this.defaults.tokenizer || new Ai(this.defaults);
        for (const r in n.tokenizer) {
          if (!(r in i))
            throw new Error(`tokenizer '${r}' does not exist`);
          if (["options", "rules", "lexer"].includes(r))
            continue;
          const o = r, l = n.tokenizer[o], a = i[o];
          i[o] = (...c) => {
            let f = l.apply(i, c);
            return f === !1 && (f = a.apply(i, c)), f;
          };
        }
        s.tokenizer = i;
      }
      if (n.hooks) {
        const i = this.defaults.hooks || new bi();
        for (const r in n.hooks) {
          if (!(r in i))
            throw new Error(`hook '${r}' does not exist`);
          if (["options", "block"].includes(r))
            continue;
          const o = r, l = n.hooks[o], a = i[o];
          bi.passThroughHooks.has(r) ? i[o] = (c) => {
            if (this.defaults.async)
              return Promise.resolve(l.call(i, c)).then((d) => a.call(i, d));
            const f = l.call(i, c);
            return a.call(i, f);
          } : i[o] = (...c) => {
            let f = l.apply(i, c);
            return f === !1 && (f = a.apply(i, c)), f;
          };
        }
        s.hooks = i;
      }
      if (n.walkTokens) {
        const i = this.defaults.walkTokens, r = n.walkTokens;
        s.walkTokens = function(o) {
          let l = [];
          return l.push(r.call(this, o)), i && (l = l.concat(i.call(this, o))), l;
        };
      }
      this.defaults = { ...this.defaults, ...s };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t) {
    return dn.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return pn.parse(e, t ?? this.defaults);
  }
  parseMarkdown(e) {
    return (n, s) => {
      const i = { ...s }, r = { ...this.defaults, ...i }, o = this.onError(!!r.silent, !!r.async);
      if (this.defaults.async === !0 && i.async === !1)
        return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof n > "u" || n === null)
        return o(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string")
        return o(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      r.hooks && (r.hooks.options = r, r.hooks.block = e);
      const l = r.hooks ? r.hooks.provideLexer() : e ? dn.lex : dn.lexInline, a = r.hooks ? r.hooks.provideParser() : e ? pn.parse : pn.parseInline;
      if (r.async)
        return Promise.resolve(r.hooks ? r.hooks.preprocess(n) : n).then((c) => l(c, r)).then((c) => r.hooks ? r.hooks.processAllTokens(c) : c).then((c) => r.walkTokens ? Promise.all(this.walkTokens(c, r.walkTokens)).then(() => c) : c).then((c) => a(c, r)).then((c) => r.hooks ? r.hooks.postprocess(c) : c).catch(o);
      try {
        r.hooks && (n = r.hooks.preprocess(n));
        let c = l(n, r);
        r.hooks && (c = r.hooks.processAllTokens(c)), r.walkTokens && this.walkTokens(c, r.walkTokens);
        let f = a(c, r);
        return r.hooks && (f = r.hooks.postprocess(f)), f;
      } catch (c) {
        return o(c);
      }
    };
  }
  onError(e, t) {
    return (n) => {
      if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
        const s = "<p>An error occurred:</p><pre>" + Kt(n.message + "", !0) + "</pre>";
        return t ? Promise.resolve(s) : s;
      }
      if (t)
        return Promise.reject(n);
      throw n;
    };
  }
}, Kn = new $c();
function Te(e, t) {
  return Kn.parse(e, t);
}
Te.options = Te.setOptions = function(e) {
  return Kn.setOptions(e), Te.defaults = Kn.defaults, _c(Te.defaults), Te;
};
Te.getDefaults = xo;
Te.defaults = qn;
Te.use = function(...e) {
  return Kn.use(...e), Te.defaults = Kn.defaults, _c(Te.defaults), Te;
};
Te.walkTokens = function(e, t) {
  return Kn.walkTokens(e, t);
};
Te.parseInline = Kn.parseInline;
Te.Parser = pn;
Te.parser = pn.parse;
Te.Renderer = Ii;
Te.TextRenderer = Lo;
Te.Lexer = dn;
Te.lexer = dn.lex;
Te.Tokenizer = Ai;
Te.Hooks = bi;
Te.parse = Te;
Te.options;
Te.setOptions;
Te.use;
Te.walkTokens;
Te.parseInline;
pn.parse;
dn.lex;
const _g = ["persist/index.md", "persist/state.md"], kg = 32, xg = /* @__PURE__ */ new Set([
  "workspace.read_file",
  "builtin:workspace.read_file",
  "workspace.write_file",
  "builtin:workspace.write_file",
  "workspace.apply_patch",
  "builtin:workspace.apply_patch",
  "workspace.commit",
  "builtin:workspace.commit"
]);
function Ol(e) {
  if (typeof e != "string") return null;
  let t = e.trim().replaceAll("\\", "/");
  for (; t.startsWith("./"); ) t = t.slice(2);
  for (; t.startsWith("/"); ) t = t.slice(1);
  if (t = t.replace(/\/+/g, "/").replace(/\/+$/, ""), !t || /[\u0000-\u001f]/.test(t)) return null;
  const n = t.split("/");
  if (n.length < 2 || n[0] !== "persist") return null;
  for (const s of n)
    if (!s || s === "." || s === "..") return null;
  return t;
}
function ss(e, t) {
  let n = e.lastIndexOf("/");
  for (; n > 7; )
    t.add(e.slice(0, n)), n = e.lastIndexOf("/", n - 1);
}
function bn(e) {
  if (typeof e != "string") return null;
  let t = e.trim().replaceAll("\\", "/");
  for (; t.startsWith("./"); )
    t = t.slice(2);
  for (; t.startsWith("/"); )
    t = t.slice(1);
  if (t = t.replace(/\/+/g, "/"), !t || t.endsWith("/") || /[\u0000-\u001f]/.test(t)) return null;
  const n = t.split("/");
  if (n.length < 2 || n[0] !== "persist") return null;
  for (const s of n)
    if (!s || s === "." || s === "..") return null;
  return t;
}
function Sg(e) {
  if (typeof e != "string") return null;
  const t = e.trim().toLowerCase().replaceAll("-", "_");
  return t === "added" || t === "add" || t === "created" ? "added" : t === "modified" || t === "modify" || t === "updated" ? "modified" : t === "deleted" || t === "delete" || t === "removed" ? "deleted" : t === "directory_added" || t === "directoryadded" ? "directory_added" : t === "directory_deleted" || t === "directorydeleted" ? "directory_deleted" : null;
}
function Tg(e) {
  let t = null;
  for (const n of e) {
    if (n.type !== "persistent_changes_committed" && n.type !== "persistent_state_metadata_update_requested")
      continue;
    const s = n.payload?.changes;
    if (!Array.isArray(s)) continue;
    const i = [];
    for (const r of s) {
      if (!r || typeof r != "object") continue;
      const o = r, l = Sg(o.kind ?? o.type), a = bn(String(o.path ?? ""));
      !l || !a || i.push({
        kind: l,
        path: a,
        sha256: typeof o.sha256 == "string" ? o.sha256 : void 0,
        bytes: typeof o.bytes == "number" ? o.bytes : void 0
      });
    }
    (n.type === "persistent_changes_committed" || t === null) && (t = i);
  }
  return t;
}
function Cg(e) {
  const t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  for (const i of e) {
    const r = i.payload ?? {};
    if (i.type === "tool_call_requested") {
      const o = String(r.name ?? r.toolId ?? "");
      (o === "workspace.list_files" || o === "builtin:workspace.list_files") && typeof r.callId == "string" && r.callId && t.add(r.callId);
    } else if (i.type === "tool_result_stored") {
      const o = typeof r.callId == "string" ? r.callId : "", l = typeof r.path == "string" ? r.path : "";
      o && l && t.has(o) && n.add(l);
    } else if (i.type === "workspace_file_written" || i.type === "workspace_patch_applied") {
      const o = bn(String(r.path ?? ""));
      o && s.set(o, {
        sha256: typeof r.sha256 == "string" ? r.sha256 : void 0
      });
    } else if (i.type === "tool_call_completed") {
      const o = String(r.name ?? r.toolId ?? "");
      if (!xg.has(o))
        continue;
      const l = r.resourceRefs;
      if (Array.isArray(l))
        for (const a of l) {
          const c = bn(String(a ?? ""));
          c && !s.has(c) && s.set(c, {});
        }
    }
  }
  return {
    listFilesResultPaths: [...n],
    writtenFiles: s,
    committedChanges: Tg(e)
  };
}
async function Eg(e, t, n) {
  const s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (const r of t) {
    const o = await n(e, r).catch(() => null);
    if (o?.text)
      try {
        const l = JSON.parse(o.text), a = l?.structured?.entries;
        if (Array.isArray(a) && a.length > 0)
          for (const c of a) {
            const f = String(c?.kind ?? c?.type ?? "").toLowerCase(), d = String(c?.path ?? "");
            if (f === "directory" || f === "dir" || d.trim().endsWith("/")) {
              const w = Ol(d);
              w && i.add(w);
              continue;
            }
            if (f && f !== "file") continue;
            const h = bn(d);
            h && s.add(h);
          }
        else if (typeof l?.content == "string")
          for (const c of l.content.split(/\r?\n/)) {
            const f = c.trim();
            if (!f) continue;
            if (f.endsWith("/")) {
              const h = Ol(f);
              h && i.add(h);
              continue;
            }
            const d = bn(f);
            d && s.add(d);
          }
      } catch {
      }
  }
  for (const r of i)
    s.delete(r);
  return {
    files: [...s],
    directories: [...i]
  };
}
function Kr(e) {
  const t = e.lastIndexOf("/");
  return t >= 0 ? e.slice(t + 1) : e;
}
async function Ag(e, t, n, s = []) {
  const i = _o(t), r = /* @__PURE__ */ new Set();
  let o = !1;
  const l = [], a = /* @__PURE__ */ new Set();
  let c = e, f = !1;
  for (let v = 0; v < kg && c && !a.has(c.stateId); v++) {
    a.add(c.stateId);
    let m = [];
    try {
      m = await n.getRunEvents(c.runId);
    } catch {
      o = !0;
    }
    m.length === 0 && (o = !0);
    const A = Cg(m);
    let M = { files: [], directories: [] };
    if (A.listFilesResultPaths.length > 0 && (M = await Eg(c.runId, A.listFilesResultPaths, n.readWorkspaceFile)), l.push({ version: c, scan: A, listSnapshot: M }), !c.baseStateId) {
      f = !0;
      break;
    }
    const j = i.get(c.baseStateId);
    if (!j || j.id === c.id) {
      o = !0;
      break;
    }
    c = j;
  }
  f || (o = !0);
  const d = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Set();
  for (let v = l.length - 1; v >= 0; v--) {
    const m = l[v], A = v === 0;
    for (const M of m.listSnapshot.directories)
      _.add(M);
    if (m.listSnapshot.files.length > 0) {
      r.add("list_files");
      for (const M of m.listSnapshot.files)
        d.has(M) || d.set(M, { source: "list_files" }), ss(M, _);
    }
    if (m.scan.writtenFiles.size > 0) {
      r.add("events");
      for (const [M, j] of m.scan.writtenFiles.entries()) {
        const z = d.get(M);
        d.set(M, {
          sha256: j.sha256 ?? z?.sha256,
          bytes: z?.bytes,
          source: z?.source ?? "events"
        }), ss(M, _);
      }
    }
    if (m.scan.committedChanges) {
      r.add("replay");
      for (const M of m.scan.committedChanges) {
        if (M.kind === "directory_added" || M.kind === "directory_deleted") {
          _.add(M.path);
          continue;
        }
        ss(M.path, _), M.kind === "deleted" ? (d.delete(M.path), A && (h.set(M.path, "deleted"), w.set(M.path, { source: "replay" }))) : (M.kind === "added" || M.kind === "modified") && (d.set(M.path, {
          sha256: M.sha256,
          bytes: M.bytes,
          source: "replay"
        }), A && (h.set(M.path, M.kind), w.delete(M.path)));
      }
    }
  }
  if (d.size === 0)
    for (const v of _g) {
      if (w.has(v)) continue;
      const m = await n.readWorkspaceFile(e.runId, v).catch(() => null);
      m && (r.add("fallback"), d.set(v, {
        sha256: m.sha256,
        bytes: m.text.length,
        source: "fallback"
      }), ss(v, _));
    }
  for (const v of s) {
    const m = bn(v);
    !m || d.has(m) || w.has(m) || _.has(m) || (r.add("manual"), d.set(m, { source: "manual" }), ss(m, _));
  }
  for (const v of _)
    d.delete(v), w.delete(v);
  const k = [];
  for (const [v, m] of d.entries())
    k.push({
      path: v,
      name: Kr(v),
      changeKind: h.get(v) ?? "unchanged",
      sha256: m.sha256,
      bytes: m.bytes,
      deletedInTarget: !1,
      source: m.source
    });
  for (const [v, m] of w.entries())
    d.has(v) || k.push({
      path: v,
      name: Kr(v),
      changeKind: "deleted",
      deletedInTarget: !0,
      source: m.source
    });
  k.sort((v, m) => v.path.localeCompare(m.path));
  const T = new Map(k.map((v) => [v.path, v]));
  return {
    versionId: e.id,
    runId: e.runId,
    stateId: e.stateId,
    files: k,
    byPath: T,
    sourcesUsed: [...r],
    mayBeIncomplete: o
  };
}
function Ig(e, t, n) {
  const s = /* @__PURE__ */ new Set();
  for (const r of e.files)
    r.deletedInTarget || s.add(r.path);
  for (const r of t.files)
    r.deletedInTarget || s.add(r.path);
  const i = [];
  for (const r of [...s].sort((o, l) => o.localeCompare(l))) {
    const o = e.byPath.get(r), l = t.byPath.get(r), a = !!(o && !o.deletedInTarget), c = !!(l && !l.deletedInTarget);
    let f = "unchanged";
    if (!a && c)
      f = "added";
    else if (a && !c)
      f = "deleted";
    else if (a && c) {
      const d = o?.sha256, h = l?.sha256;
      d && h ? f = d === h ? "unchanged" : "modified" : l?.changeKind === "modified" || l?.changeKind === "added" ? f = "modified" : f = "unchanged";
    }
    i.push({
      path: r,
      name: Kr(r),
      status: f,
      inBase: a,
      inTarget: c
    });
  }
  return i;
}
function Dl(e, t, n = !1) {
  const s = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  for (const c of e)
    ss(c.path, i);
  const r = e.filter((c) => {
    if (i.has(c.path)) return !1;
    const f = t ? t.get(c.path) ?? "unchanged" : c.changeKind;
    return n ? f !== "unchanged" : !0;
  });
  function o(c, f, d) {
    let h = c.get(d);
    return (!h || h.kind !== "directory") && (h = {
      path: f,
      name: d,
      kind: "directory",
      children: [],
      changedDescendants: 0
    }, c.set(d, h)), h;
  }
  const l = /* @__PURE__ */ new WeakMap();
  for (const c of r) {
    const d = (c.path.startsWith("persist/") ? c.path.slice(8) : c.path).split("/");
    let h = s, w = "persist";
    for (let _ = 0; _ < d.length; _++) {
      const k = d[_];
      if (w = `${w}/${k}`, _ === d.length - 1) {
        const v = t ? t.get(c.path) ?? "unchanged" : c.changeKind;
        h.set(k, {
          path: c.path,
          name: k,
          kind: "file",
          children: [],
          entry: c,
          diffKind: v,
          changedDescendants: v !== "unchanged" ? 1 : 0
        });
      } else {
        const v = o(h, w, k);
        let m = l.get(v);
        m || (m = /* @__PURE__ */ new Map(), l.set(v, m)), h = m;
      }
    }
  }
  function a(c) {
    const f = [...c.values()];
    for (const d of f)
      if (d.kind === "directory") {
        const h = l.get(d);
        d.children = h ? a(h) : [], d.changedDescendants = d.children.reduce((w, _) => w + _.changedDescendants, 0);
      }
    return f.sort((d, h) => d.kind !== h.kind ? d.kind === "directory" ? -1 : 1 : d.name.localeCompare(h.name)), f;
  }
  return a(s);
}
function yr(e, t) {
  const n = e.filter((i) => !i.deletedInTarget);
  if (t && n.some((i) => i.path === t))
    return t;
  for (const i of ["persist/index.md", "persist/state.md", "persist/summaries.md"])
    if (n.some((r) => r.path === i))
      return i;
  const s = n.find((i) => i.path.toLowerCase().endsWith(".md"));
  return s ? s.path : n[0]?.path ?? e[0]?.path ?? null;
}
const Rg = 400, Lg = 28e3, wr = 220, $g = 360, Mg = {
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
function Mc(e) {
  const t = e.toLowerCase();
  return t.endsWith(".md") || t.endsWith(".markdown") || t.endsWith(".mdx");
}
function Pg(e) {
  const t = e.lastIndexOf(".");
  if (t < 0) return "plaintext";
  const n = e.slice(t + 1).toLowerCase();
  return Mg[n] ?? "plaintext";
}
function Og(e) {
  const t = e.replace(/\r\n/g, `
`);
  if (!t.startsWith(`---
`))
    return { frontmatter: null, body: t };
  const n = t.indexOf(`
---`, 4);
  if (n < 0)
    return { frontmatter: null, body: t };
  const s = t.slice(n + 4);
  if (s.length > 0 && !s.startsWith(`
`))
    return { frontmatter: null, body: t };
  const i = t.slice(4, n).trim(), r = s.startsWith(`
`) ? s.slice(1) : s;
  return {
    frontmatter: i || null,
    body: r
  };
}
function Dg(e, t) {
  const n = (t ?? "").trim();
  if (!n)
    return { kind: "blocked", target: "" };
  if (n.startsWith("#"))
    return { kind: "anchor", target: n.slice(1) };
  if (/^https?:\/\//i.test(n))
    return { kind: "external", target: n };
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n))
    return { kind: "blocked", target: n };
  const s = n.split("#")[0]?.split("?")[0] ?? "";
  if (!s)
    return { kind: "blocked", target: n };
  let i = s;
  try {
    i = decodeURIComponent(s);
  } catch {
  }
  const r = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "persist", l = (i.startsWith("/") ? i.slice(1) : i.startsWith("persist/") ? i : `${r}/${i}`).replaceAll("\\", "/").split("/"), a = [];
  for (const f of l)
    if (!(!f || f === "."))
      if (f === "..") {
        if (a.length <= 1)
          return { kind: "blocked", target: n };
        a.pop();
      } else
        a.push(f);
  const c = bn(a.join("/"));
  return c ? { kind: "internal", target: c } : { kind: "blocked", target: n };
}
function Fl(e, t) {
  const n = e.toLowerCase().replace(/[`*_~[\]()<>!]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-").slice(0, 48) || "section", s = t.get(n) ?? 0;
  return t.set(n, s + 1), s === 0 ? `ttpr-h-${n}` : `ttpr-h-${n}-${s + 1}`;
}
function Fg(e, t) {
  const n = Mc(e), s = n ? "markdown" : Pg(e), { frontmatter: i, body: r } = n ? Og(t) : { frontmatter: null, body: t.replace(/\r\n/g, `
`) }, o = r.split(`
`), l = o.length, a = r.length, c = l > Rg || a > Lg, f = /* @__PURE__ */ new Map(), d = [], h = [];
  if (!c) {
    if (n) {
      let m = !1, A = "";
      for (let M = 0; M < o.length; M++) {
        const j = o[M], z = j.match(/^\s*(`{3,}|~{3,})/);
        if (z) {
          const X = z[1][0];
          m ? X === A && (m = !1, A = "") : (m = !0, A = X);
          continue;
        }
        if (m) continue;
        const Z = j.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
        if (Z) {
          const X = Z[1].length, ge = Z[2].trim();
          ge && d.push({
            id: Fl(ge, f),
            level: X,
            text: ge,
            line: M + 1,
            chunkIndex: 0
          });
        }
      }
    }
    return h.push({
      index: 0,
      startLine: 1,
      endLine: l,
      text: r,
      headingIds: d.map((m) => m.id)
    }), {
      isMarkdown: n,
      language: s,
      frontmatter: i,
      bodyText: r,
      totalLines: l,
      totalChars: a,
      isLarge: !1,
      chunks: h,
      toc: d
    };
  }
  let w = 0, _ = [], k = !1, T = "";
  const v = (m) => {
    if (m <= w) return;
    const A = h.length;
    h.push({
      index: A,
      startLine: w + 1,
      endLine: m,
      text: o.slice(w, m).join(`
`),
      headingIds: _
    }), _ = [], w = m;
  };
  for (let m = 0; m < o.length; m++) {
    const A = o[m], M = A.match(/^\s*(`{3,}|~{3,})/);
    if (M) {
      const z = M[1][0];
      k ? z === T && (k = !1, T = "") : (k = !0, T = z);
      continue;
    }
    const j = m - w;
    if (!k && n) {
      const z = A.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
      if (z) {
        j >= Math.floor(wr * 0.65) && v(m);
        const Z = z[1].length, X = z[2].trim();
        if (X) {
          const ge = Fl(X, f);
          d.push({
            id: ge,
            level: Z,
            text: X,
            line: m + 1,
            chunkIndex: h.length
          }), _.push(ge);
        }
        continue;
      }
      if (j >= wr && A.trim() === "") {
        v(m + 1);
        continue;
      }
    } else if (!k && !n && j >= wr) {
      v(m);
      continue;
    }
    !k && j >= $g && v(m);
  }
  return v(o.length), {
    isMarkdown: n,
    language: s,
    frontmatter: i,
    bodyText: r,
    totalLines: l,
    totalChars: a,
    isLarge: !0,
    chunks: h,
    toc: d
  };
}
function qt(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function Ng(e, t) {
  let n = 0;
  const s = new $c({
    gfm: !0,
    breaks: !0
  });
  s.use({
    renderer: {
      heading({ tokens: r, depth: o }) {
        const l = this.parser.parseInline(r), a = o <= 4 ? t.headingIds[n++] : void 0, c = a ? ` id="${qt(a)}" data-ttpr-heading-id="${qt(a)}"` : "";
        return `<h${o}${c}>${l}</h${o}>
`;
      },
      link({ href: r, title: o, tokens: l }) {
        const a = this.parser.parseInline(l), c = Dg(t.currentFilePath, r ?? ""), f = o ? ` title="${qt(o)}"` : "";
        return c.kind === "internal" ? `<a href="#ttpr-nav" class="ttpr-internal-link" data-ttpr-href="${qt(c.target)}"${f}>${a}</a>` : c.kind === "anchor" ? `<a href="#${qt(c.target)}" class="ttpr-anchor-link"${f}>${a}</a>` : c.kind === "external" ? `<a href="${qt(c.target)}" target="_blank" rel="noopener noreferrer"${f}>${a}</a>` : `<span class="ttpr-blocked-link"${f}>${a}</span>`;
      },
      code({ text: r, lang: o }) {
        const l = (o ?? "").trim().split(/\s+/)[0] ?? "", a = t.highlightCode?.(r, l), c = l ? ` class="language-${qt(l)} hljs"` : ' class="hljs"', f = a ?? qt(r);
        return `<pre class="ttpr-code-block"><code${c}>${f}</code></pre>
`;
      },
      table(r) {
        const o = r.header.map((a, c) => `<th${r.align[c] ? ` style="text-align:${r.align[c]}"` : ""}>${this.parser.parseInline(a.tokens)}</th>`).join(""), l = r.rows.map((a) => `<tr>${a.map((f, d) => `<td${r.align[d] ? ` style="text-align:${r.align[d]}"` : ""}>${this.parser.parseInline(f.tokens)}</td>`).join("")}</tr>`).join(`
`);
        return `<div class="ttpr-table-wrap"><table><thead><tr>${o}</tr></thead><tbody>${l}</tbody></table></div>
`;
      }
    }
  });
  const i = s.parse(e, { async: !1 });
  return t.sanitizeHtml(typeof i == "string" ? i : "");
}
function zg(e, t, n, s) {
  const r = s?.(e, t) ?? qt(e), o = t ? ` class="language-${qt(t)} hljs"` : ' class="hljs"';
  return n(`<pre class="ttpr-code-block ttpr-plain-file"><code${o}>${r}</code></pre>`);
}
const Hg = { class: "ttpr-tree-item-wrap" }, Bg = ["title"], Vg = {
  class: "ttpr-tree-caret",
  "aria-hidden": "true"
}, Ug = { class: "ttpr-tree-name" }, Wg = {
  key: 0,
  class: "ttpr-dir-count"
}, jg = {
  key: 0,
  class: "ttpr-tree-children"
}, Gg = /* @__PURE__ */ zt({
  __name: "FileTreeNode",
  props: {
    node: {},
    depth: {},
    selectedPath: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, s = t, { t: i } = yn(), r = /* @__PURE__ */ ae(!0), o = ke(
      () => Mc(n.node.name) ? "file-text" : "file-code"
    );
    function l(c) {
      return c === "added" ? i("files.badgeAdded") : c === "modified" ? i("files.badgeModified") : c === "deleted" ? i("files.badgeDeleted") : "";
    }
    function a() {
      n.node.kind === "directory" ? r.value = !r.value : s("select", n.node.path);
    }
    return (c, f) => {
      const d = uf("FileTreeNode", !0);
      return S(), C("div", Hg, [
        p("button", {
          type: "button",
          class: fe(["ttpr-tree-row", {
            "is-dir": e.node.kind === "directory",
            "is-file": e.node.kind === "file",
            "is-selected": e.node.kind === "file" && e.node.path === e.selectedPath,
            "is-deleted": e.node.diffKind === "deleted"
          }]),
          style: At({ paddingLeft: `${8 + e.depth * 15}px` }),
          title: e.node.path,
          onClick: a
        }, [
          p("span", Vg, [
            e.node.kind === "directory" ? (S(), In(Le, {
              key: 0,
              name: r.value ? "chevron-down" : "chevron-right",
              size: 12
            }, null, 8, ["name"])) : ne("", !0)
          ]),
          ce(Le, {
            class: "ttpr-tree-icon",
            name: e.node.kind === "directory" ? r.value ? "folder-open" : "folder" : o.value,
            size: 14
          }, null, 8, ["name"]),
          p("span", Ug, x(e.node.name), 1),
          e.node.kind === "directory" && e.node.changedDescendants > 0 ? (S(), C("span", Wg, x(e.node.changedDescendants), 1)) : e.node.kind === "file" && e.node.diffKind && e.node.diffKind !== "unchanged" ? (S(), C("span", {
            key: 1,
            class: fe(["ttpr-file-badge", `is-${e.node.diffKind}`])
          }, x(l(e.node.diffKind)), 3)) : ne("", !0)
        ], 14, Bg),
        e.node.kind === "directory" && r.value && e.node.children.length > 0 ? (S(), C("div", jg, [
          (S(!0), C(ee, null, qe(e.node.children, (h) => (S(), In(d, {
            key: h.path,
            node: h,
            depth: e.depth + 1,
            "selected-path": e.selectedPath,
            onSelect: f[0] || (f[0] = (w) => s("select", w))
          }, null, 8, ["node", "depth", "selected-path"]))), 128))
        ])) : ne("", !0)
      ]);
    };
  }
}), Kg = { class: "ttpr-pane ttpr-files-pane" }, qg = { class: "ttpr-pane-header" }, Yg = { class: "ttpr-pane-title" }, Xg = { class: "ttpr-filter-toggle" }, Zg = ["checked"], Jg = { class: "ttpr-pane-scroll" }, Qg = {
  key: 0,
  class: "ttpr-empty-small"
}, em = {
  key: 0,
  class: "ttpr-inline-hint"
}, tm = {
  key: 1,
  class: "ttpr-tree-root"
}, nm = {
  key: 2,
  class: "ttpr-empty-small"
}, sm = { class: "ttpr-manual-row" }, im = ["placeholder"], rm = {
  type: "submit",
  class: "ttpr-chip-btn"
}, om = {
  key: 0,
  class: "ttpr-error-text"
}, lm = /* @__PURE__ */ zt({
  __name: "FileTree",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = yn(), s = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(!1);
    async function r() {
      i.value = !1;
      const o = s.value.trim();
      if (!o) return;
      const l = o.startsWith("persist/") ? o : `persist/${o.replace(/^\/+/, "")}`;
      if (!await t.controller.openManualPath(l)) {
        i.value = !0;
        return;
      }
      s.value = "";
    }
    return (o, l) => (S(), C("aside", Kg, [
      p("div", qg, [
        p("span", Yg, [
          ce(Le, {
            name: "folder",
            size: 13
          }),
          p("span", null, x(I(n)("files.title")), 1)
        ]),
        p("label", Xg, [
          p("input", {
            type: "checkbox",
            checked: e.controller.onlyChangedFiles.value,
            onChange: l[0] || (l[0] = (a) => e.controller.setOnlyChangedFiles(a.target.checked))
          }, null, 40, Zg),
          p("span", null, x(e.controller.viewMode.value === "diff" ? I(n)("files.diffOnly") : I(n)("files.changedOnly")), 1)
        ])
      ]),
      p("div", Jg, [
        e.controller.manifestLoading.value ? (S(), C("div", Qg, x(I(n)("app.loading")), 1)) : (S(), C(ee, { key: 1 }, [
          e.controller.currentManifest.value?.mayBeIncomplete && e.controller.viewMode.value !== "diff" ? (S(), C("div", em, x(I(n)("files.prunedWarning")), 1)) : ne("", !0),
          e.controller.fileTree.value.length > 0 ? (S(), C("div", tm, [
            (S(!0), C(ee, null, qe(e.controller.fileTree.value, (a) => (S(), In(Gg, {
              key: a.path,
              node: a,
              depth: 0,
              "selected-path": e.controller.selectedFilePath.value,
              onSelect: l[1] || (l[1] = (c) => e.controller.selectFile(c))
            }, null, 8, ["node", "selected-path"]))), 128))
          ])) : (S(), C("div", nm, x(e.controller.onlyChangedFiles.value ? I(n)("files.emptyFiltered") : I(n)("files.empty")), 1))
        ], 64))
      ]),
      p("form", {
        class: "ttpr-manual-form",
        onSubmit: Un(r, ["prevent"])
      }, [
        p("div", sm, [
          Wa(p("input", {
            "onUpdate:modelValue": l[2] || (l[2] = (a) => s.value = a),
            type: "text",
            class: "ttpr-input",
            placeholder: I(n)("files.manualPlaceholder"),
            autocomplete: "off",
            spellcheck: "false"
          }, null, 8, im), [
            [bd, s.value]
          ]),
          p("button", rm, x(I(n)("files.manualOpen")), 1)
        ]),
        i.value ? (S(), C("div", om, x(I(n)("files.manualInvalid")), 1)) : ne("", !0)
      ], 32)
    ]));
  }
}), am = { class: "ttpr-reader-shell" }, cm = {
  key: 0,
  class: "ttpr-reader-toolbar"
}, um = { class: "ttpr-reader-path-group" }, fm = ["title"], dm = {
  key: 0,
  class: "ttpr-dim ttpr-stats-pill"
}, pm = { class: "ttpr-reader-tools" }, hm = { class: "ttpr-chip-count" }, gm = {
  key: 1,
  class: "ttpr-large-notice"
}, mm = ["disabled"], vm = { class: "ttpr-reader-body-wrap" }, bm = {
  key: 0,
  class: "ttpr-empty-state"
}, ym = {
  key: 1,
  class: "ttpr-empty-state"
}, wm = {
  key: 2,
  class: "ttpr-empty-state"
}, _m = {
  key: 3,
  class: "ttpr-empty-state"
}, km = {
  key: 4,
  class: "ttpr-empty-state"
}, xm = {
  key: 5,
  class: "ttpr-empty-state ttpr-error-text"
}, Sm = {
  key: 6,
  class: "ttpr-reading-column"
}, Tm = {
  key: 0,
  class: "ttpr-frontmatter"
}, Cm = {
  key: 0,
  class: "ttpr-frontmatter-body"
}, Em = {
  key: 1,
  class: "ttpr-raw-doc"
}, Am = {
  key: 0,
  class: "ttpr-chunk-line-tag"
}, Im = { class: "ttpr-raw-pre" }, Rm = ["innerHTML"], Lm = ["disabled"], $m = {
  key: 0,
  class: "ttpr-toc-pane"
}, Mm = { class: "ttpr-toc-header" }, Pm = { class: "ttpr-toc-list" }, Om = ["title", "onClick"], Nl = 3, Dm = 3, Fm = /* @__PURE__ */ zt({
  __name: "MarkdownReader",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = yn(), s = /* @__PURE__ */ ae(null), i = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ ae(Nl), o = /* @__PURE__ */ ae(!1), l = /* @__PURE__ */ ae(!1), a = /* @__PURE__ */ ae(!1);
    let c = null, f = null, d = null;
    const h = ke(() => t.controller.activeFile.value), w = ke(() => h.value.document ?? null), _ = ke(() => t.controller.viewMode.value === "raw"), k = ke(() => w.value?.chunks.length ?? 0), T = ke(() => {
      if (!w.value) return [];
      const de = Math.min(r.value, w.value.chunks.length);
      return w.value.chunks.slice(0, de);
    }), v = ke(() => Math.max(0, k.value - T.value.length)), m = ke(() => (t.settings.state.markdownRenderer, _.value || !w.value ? [] : T.value.map((de) => ({
      index: de.index,
      startLine: de.startLine,
      endLine: de.endLine,
      html: t.controller.renderChunkHtml(de.index)
    })))), A = ke(() => {
      const de = w.value?.totalChars ?? 0;
      return Math.max(1, Math.round(de / 1024));
    });
    function M() {
      d !== null && (cancelAnimationFrame(d), d = null), a.value = !1;
    }
    function j() {
      M(), o.value = !1, r.value = Nl, s.value && (s.value.scrollTop = 0);
    }
    Nr(
      () => `${h.value.path}::${h.value.file?.sha256 ?? ""}::${t.controller.viewMode.value}`,
      () => {
        j();
      }
    );
    function z() {
      v.value <= 0 || (r.value = Math.min(k.value, r.value + Dm));
    }
    function Z(de, pe) {
      M();
      const se = Math.min(k.value, de + 1);
      if (r.value >= se) {
        pe?.();
        return;
      }
      if (se - r.value <= 6) {
        r.value = se, pi(() => pe?.());
        return;
      }
      a.value = !0;
      const We = () => {
        r.value = Math.min(se, r.value + 4), r.value < se ? d = requestAnimationFrame(We) : (d = null, a.value = !1, pi(() => pe?.()));
      };
      d = requestAnimationFrame(We);
    }
    function X() {
      k.value <= 0 || Z(k.value - 1);
    }
    function ge() {
      s.value?.scrollTo({ top: 0, behavior: "smooth" });
    }
    function rt() {
      k.value <= 0 || Z(k.value - 1, () => {
        s.value && s.value.scrollTo({ top: s.value.scrollHeight, behavior: "smooth" });
      });
    }
    function Oe(de) {
      typeof window < "u" && window.innerWidth <= 1060 && t.controller.showToc.value && t.controller.toggleToc(), Z(de.chunkIndex, () => {
        const pe = s.value;
        if (!pe) return;
        const se = typeof CSS < "u" && CSS.escape ? CSS.escape(de.id) : de.id, Be = pe.querySelector(`[data-ttpr-heading-id="${se}"]`) ?? pe.querySelector(`#${se}`);
        Be && Be.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    async function et() {
      const de = h.value.file?.text;
      if (de === void 0) return;
      let pe = !1;
      try {
        navigator.clipboard?.writeText && (await navigator.clipboard.writeText(de), pe = !0);
      } catch {
        pe = !1;
      }
      if (!pe)
        try {
          const se = document.createElement("textarea");
          se.value = de, se.style.position = "fixed", se.style.opacity = "0", document.body.appendChild(se), se.select(), document.execCommand("copy"), se.remove(), pe = !0;
        } catch {
          pe = !1;
        }
      pe && (l.value = !0, f !== null && clearTimeout(f), f = setTimeout(() => {
        l.value = !1, f = null;
      }, 1600));
    }
    async function Ce(de) {
      const se = de.target?.closest("a");
      if (!se) return;
      const Be = se.getAttribute("data-ttpr-href");
      if (Be) {
        de.preventDefault(), await t.controller.navigateInternalLink(Be) || t.controller.showToast(n("reader.linkNotFound", { path: Be }));
        return;
      }
      const We = se.getAttribute("href") ?? "";
      if (We.startsWith("#") && We.length > 1) {
        de.preventDefault();
        const ut = We.slice(1).toLowerCase(), Je = w.value?.toc.find(
          (Fe) => Fe.id.toLowerCase() === ut || Fe.id.toLowerCase() === `ttpr-h-${ut}` || Fe.text.toLowerCase() === ut
        );
        Je && Oe(Je);
      }
    }
    function tt() {
      c?.disconnect(), c = null, !(typeof IntersectionObserver > "u" || !s.value || !i.value) && (c = new IntersectionObserver(
        (de) => {
          de.some((pe) => pe.isIntersecting) && z();
        },
        {
          root: s.value,
          rootMargin: "420px 0px"
        }
      ), c.observe(i.value));
    }
    return Nr(
      [s, i, () => v.value > 0],
      () => {
        pi(() => tt());
      },
      { flush: "post" }
    ), ho(() => {
      tt();
    }), go(() => {
      c?.disconnect(), c = null, M(), f !== null && clearTimeout(f);
    }), (de, pe) => (S(), C("section", am, [
      h.value.path ? (S(), C("div", cm, [
        p("div", um, [
          p("span", {
            class: "ttpr-mono ttpr-reader-path",
            title: h.value.path
          }, x(h.value.path), 9, fm),
          w.value ? (S(), C("span", dm, x(I(n)("reader.linesStats", { lines: w.value.totalLines, chars: w.value.totalChars })), 1)) : ne("", !0)
        ]),
        p("div", pm, [
          w.value?.isLarge ? (S(), C("button", {
            key: 0,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: ge
          }, [
            ce(Le, {
              name: "arrow-up",
              size: 12
            }),
            p("span", null, x(I(n)("reader.jumpTop")), 1)
          ])) : ne("", !0),
          w.value?.isLarge ? (S(), C("button", {
            key: 1,
            type: "button",
            class: "ttpr-chip-btn is-accent",
            onClick: rt
          }, [
            ce(Le, {
              name: "arrow-down",
              size: 12
            }),
            p("span", null, x(I(n)("reader.jumpBottom")), 1)
          ])) : ne("", !0),
          w.value?.isMarkdown && !_.value && w.value.toc.length > 0 ? (S(), C("button", {
            key: 2,
            type: "button",
            class: fe(["ttpr-chip-btn", { "is-active": e.controller.showToc.value }]),
            onClick: pe[0] || (pe[0] = (se) => e.controller.toggleToc())
          }, [
            ce(Le, {
              name: "toc",
              size: 12
            }),
            p("span", null, x(I(n)("reader.toc")), 1),
            p("span", hm, x(w.value.toc.length), 1)
          ], 2)) : ne("", !0),
          h.value.status === "ready" ? (S(), C("button", {
            key: 3,
            type: "button",
            class: "ttpr-chip-btn",
            onClick: et
          }, [
            ce(Le, {
              name: l.value ? "check" : "copy",
              size: 12
            }, null, 8, ["name"]),
            p("span", null, x(l.value ? I(n)("reader.copied") : I(n)("reader.copy")), 1)
          ])) : ne("", !0)
        ])
      ])) : ne("", !0),
      h.value.status === "ready" && w.value?.isLarge ? (S(), C("div", gm, [
        p("span", null, x(I(n)("reader.largeFileNotice", { lines: w.value.totalLines, kb: A.value })) + " · " + x(I(n)("reader.chunkProgress", {
          loaded: T.value.length,
          total: k.value,
          lines: w.value.totalLines
        })), 1),
        v.value > 0 ? (S(), C("button", {
          key: 0,
          type: "button",
          class: "ttpr-chip-btn",
          disabled: a.value,
          onClick: X
        }, x(I(n)("reader.loadAllChunks")), 9, mm)) : ne("", !0)
      ])) : ne("", !0),
      p("div", vm, [
        p("div", {
          ref_key: "scrollEl",
          ref: s,
          class: "ttpr-reader-scroll"
        }, [
          h.value.status === "idle" ? (S(), C("div", bm, [
            ce(Le, {
              name: "file-text",
              size: 26,
              class: "ttpr-empty-icon"
            }),
            p("span", null, x(I(n)("reader.selectFile")), 1)
          ])) : h.value.status === "loading" ? (S(), C("div", ym, x(I(n)("app.loading")), 1)) : h.value.status === "deleted" ? (S(), C("div", wm, [
            p("p", null, x(I(n)("reader.fileDeletedInVersion", { path: h.value.path })), 1),
            e.controller.selectedParentVersion.value ? (S(), C("button", {
              key: 0,
              type: "button",
              class: "ttpr-btn",
              onClick: pe[1] || (pe[1] = (se) => e.controller.compareWithParent())
            }, x(I(n)("versions.compareParent")), 1)) : ne("", !0)
          ])) : h.value.status === "missing" ? (S(), C("div", _m, x(I(n)("reader.fileNotFound", { path: h.value.path })), 1)) : h.value.status === "directory" ? (S(), C("div", km, x(I(n)("reader.directoryError", { path: h.value.path })), 1)) : h.value.status === "error" ? (S(), C("div", xm, x(I(n)("reader.readError", { message: h.value.errorMessage ?? "" })), 1)) : h.value.status === "ready" && w.value ? (S(), C("div", Sm, [
            w.value.frontmatter && !_.value ? (S(), C("div", Tm, [
              p("button", {
                type: "button",
                class: "ttpr-frontmatter-toggle",
                onClick: pe[2] || (pe[2] = (se) => o.value = !o.value)
              }, [
                ce(Le, {
                  name: o.value ? "chevron-down" : "chevron-right",
                  size: 13
                }, null, 8, ["name"]),
                p("span", null, x(I(n)("reader.frontmatter")), 1)
              ]),
              o.value ? (S(), C("pre", Cm, x(w.value.frontmatter), 1)) : ne("", !0)
            ])) : ne("", !0),
            _.value ? (S(), C("div", Em, [
              (S(!0), C(ee, null, qe(T.value, (se) => (S(), C("div", {
                key: `raw-${se.index}`,
                class: "ttpr-chunk-block ttpr-raw-chunk"
              }, [
                k.value > 1 ? (S(), C("div", Am, " L" + x(se.startLine) + "–" + x(se.endLine), 1)) : ne("", !0),
                p("pre", Im, x(se.text), 1)
              ]))), 128))
            ])) : (S(), C("article", {
              key: 2,
              class: "ttpr-markdown-body",
              onClick: Ce
            }, [
              (S(!0), C(ee, null, qe(m.value, (se) => (S(), C("section", {
                key: `md-${se.index}`,
                class: "ttpr-chunk-block",
                innerHTML: se.html
              }, null, 8, Rm))), 128))
            ])),
            v.value > 0 ? (S(), C("div", {
              key: 3,
              ref_key: "sentinelEl",
              ref: i,
              class: "ttpr-chunk-footer"
            }, [
              p("button", {
                type: "button",
                class: "ttpr-btn",
                onClick: z
              }, x(I(n)("reader.loadMoreChunks", { n: v.value })), 1),
              p("button", {
                type: "button",
                class: "ttpr-btn ttpr-btn-ghost",
                disabled: a.value,
                onClick: X
              }, x(I(n)("reader.loadAllChunks")), 9, Lm)
            ], 512)) : ne("", !0)
          ])) : ne("", !0)
        ], 512),
        h.value.status === "ready" && w.value?.isMarkdown && !_.value && e.controller.showToc.value && w.value.toc.length > 0 ? (S(), C("aside", $m, [
          p("div", Mm, [
            p("span", null, x(I(n)("reader.toc")), 1)
          ]),
          p("nav", Pm, [
            (S(!0), C(ee, null, qe(w.value.toc, (se) => (S(), C("button", {
              key: se.id,
              type: "button",
              class: fe(["ttpr-toc-item", `is-level-${se.level}`]),
              title: se.text,
              onClick: (Be) => Oe(se)
            }, x(se.text), 11, Om))), 128))
          ])
        ])) : ne("", !0)
      ])
    ]));
  }
}), Nm = { class: "ttpr-pane ttpr-versions-pane" }, zm = { class: "ttpr-pane-header" }, Hm = { class: "ttpr-pane-title" }, Bm = { class: "ttpr-pane-count" }, Vm = { class: "ttpr-pane-scroll" }, Um = {
  key: 0,
  class: "ttpr-inline-hint"
}, Wm = ["onClick", "onKeydown"], jm = { class: "ttpr-version-top" }, Gm = { class: "ttpr-floor-label" }, Km = { class: "ttpr-version-badges" }, qm = {
  key: 0,
  class: "ttpr-pill ttpr-pill-accent"
}, Ym = {
  key: 1,
  class: "ttpr-pill ttpr-pill-base"
}, Xm = {
  key: 2,
  class: "ttpr-pill ttpr-pill-target"
}, Zm = {
  key: 0,
  class: "ttpr-version-snippet"
}, Jm = { class: "ttpr-version-foot" }, Qm = ["title", "onClick"], ev = {
  key: 1,
  class: "ttpr-swipes-wrap"
}, tv = ["onClick"], nv = {
  key: 0,
  class: "ttpr-swipe-list"
}, sv = ["onClick", "onKeydown"], iv = { class: "ttpr-swipe-row" }, rv = { class: "ttpr-mono" }, ov = {
  key: 0,
  class: "ttpr-pill"
}, lv = { class: "ttpr-dim ttpr-mono" }, av = { class: "ttpr-swipe-row" }, cv = ["onClick"], uv = { class: "ttpr-load-more" }, fv = ["disabled"], dv = {
  key: 1,
  class: "ttpr-dim ttpr-center-note"
}, pv = /* @__PURE__ */ zt({
  __name: "VersionList",
  props: {
    controller: {}
  },
  setup(e) {
    const t = e, { t: n } = yn(), s = /* @__PURE__ */ ae(/* @__PURE__ */ new Set());
    function i(d) {
      return s.value.has(d);
    }
    function r(d) {
      const h = new Set(s.value);
      h.has(d) ? h.delete(d) : h.add(d), s.value = h;
    }
    function o(d) {
      return d ? t.controller.viewMode.value === "diff" ? t.controller.compareTargetId.value === d.id || t.controller.compareBaseId.value === d.id : t.controller.selectedVersionId.value === d.id : !1;
    }
    function l(d) {
      return t.controller.viewMode.value !== "diff" ? null : t.controller.compareTargetId.value === d.id ? "target" : t.controller.compareBaseId.value === d.id ? "base" : null;
    }
    function a(d) {
      t.controller.selectVersion(d.id);
    }
    function c(d) {
      t.controller.compareWithParent(d.id);
    }
    function f(d) {
      return d.activeVersion ?? d.swipes[0] ?? null;
    }
    return (d, h) => (S(), C("aside", Nm, [
      p("div", zm, [
        p("span", Hm, [
          ce(Le, {
            name: "layers",
            size: 13
          }),
          p("span", null, x(I(n)("versions.title")), 1)
        ]),
        p("span", Bm, x(e.controller.floors.value.length), 1)
      ]),
      p("div", Vm, [
        e.controller.hasColdSwipesAny.value ? (S(), C("div", Um, x(I(n)("versions.coldSwipeHint")), 1)) : ne("", !0),
        (S(!0), C(ee, null, qe(e.controller.floors.value, (w) => (S(), C("div", {
          key: w.messageIndex,
          class: "ttpr-floor-group"
        }, [
          f(w) ? (S(), C("div", {
            key: 0,
            class: fe(["ttpr-version-row", {
              "is-selected": o(f(w)),
              "is-compare-base": l(f(w)) === "base",
              "is-compare-target": l(f(w)) === "target"
            }]),
            role: "button",
            tabindex: "0",
            onClick: (_) => a(f(w)),
            onKeydown: Ur(Un((_) => a(f(w)), ["prevent"]), ["enter"])
          }, [
            p("div", jm, [
              p("span", Gm, x(I(n)("versions.floor", { n: w.messageIndex })), 1),
              p("div", Km, [
                f(w).id === e.controller.latestStableVersionId.value ? (S(), C("span", qm, x(I(n)("versions.latest")), 1)) : ne("", !0),
                l(f(w)) === "base" ? (S(), C("span", Ym, " BASE ")) : l(f(w)) === "target" ? (S(), C("span", Xm, " NEW ")) : ne("", !0)
              ])
            ]),
            w.previewSnippet ? (S(), C("div", Zm, x(w.previewSnippet), 1)) : ne("", !0),
            p("div", Jm, [
              p("span", {
                class: fe(["ttpr-change-tag", { "has-changes": f(w).changeCount > 0 }])
              }, x(f(w).changeCount > 0 ? I(n)("versions.changes", { n: f(w).changeCount }) : I(n)("versions.noChanges")), 3),
              f(w).baseStateId ? (S(), C("button", {
                key: 0,
                type: "button",
                class: "ttpr-compare-quick",
                title: I(n)("versions.compareParent"),
                onClick: Un((_) => c(f(w)), ["stop"])
              }, [
                ce(Le, {
                  name: "diff",
                  size: 12
                }),
                p("span", null, x(I(n)("reader.modeDiff")), 1)
              ], 8, Qm)) : ne("", !0)
            ])
          ], 42, Wm)) : ne("", !0),
          w.swipes.length > 1 ? (S(), C("div", ev, [
            p("button", {
              type: "button",
              class: "ttpr-swipe-toggle",
              onClick: (_) => r(w.messageIndex)
            }, [
              ce(Le, {
                name: i(w.messageIndex) ? "chevron-down" : "chevron-right",
                size: 12
              }, null, 8, ["name"]),
              p("span", null, x(i(w.messageIndex) ? I(n)("versions.hideSwipes") : I(n)("versions.moreSwipes", { n: w.swipes.length })), 1)
            ], 8, tv),
            i(w.messageIndex) ? (S(), C("div", nv, [
              (S(!0), C(ee, null, qe(w.swipes, (_) => (S(), C("div", {
                key: _.id,
                class: fe(["ttpr-swipe-item", {
                  "is-selected": o(_),
                  "is-compare-base": l(_) === "base",
                  "is-compare-target": l(_) === "target"
                }]),
                role: "button",
                tabindex: "0",
                onClick: (k) => a(_),
                onKeydown: Ur(Un((k) => a(_), ["prevent"]), ["enter"])
              }, [
                p("div", iv, [
                  p("span", rv, x(I(n)("versions.swipe", { n: _.swipeIndex })), 1),
                  _.isActiveSwipe ? (S(), C("span", ov, x(I(n)("versions.activeSwipe")), 1)) : ne("", !0),
                  p("span", lv, x(I(ko)(_.stateId, 6)), 1)
                ]),
                p("div", av, [
                  p("span", {
                    class: fe(["ttpr-change-tag", { "has-changes": _.changeCount > 0 }])
                  }, x(_.changeCount > 0 ? I(n)("versions.changes", { n: _.changeCount }) : I(n)("versions.noChanges")), 3),
                  _.baseStateId ? (S(), C("button", {
                    key: 0,
                    type: "button",
                    class: "ttpr-compare-quick",
                    onClick: Un((k) => c(_), ["stop"])
                  }, [
                    ce(Le, {
                      name: "diff",
                      size: 11
                    }),
                    p("span", null, x(I(n)("reader.modeDiff")), 1)
                  ], 8, cv)) : ne("", !0)
                ])
              ], 42, sv))), 128))
            ])) : ne("", !0)
          ])) : ne("", !0)
        ]))), 128)),
        p("div", uv, [
          e.controller.hasMoreHistory.value ? (S(), C("button", {
            key: 0,
            type: "button",
            class: "ttpr-btn ttpr-btn-block",
            disabled: e.controller.loadingEarlier.value,
            onClick: h[0] || (h[0] = (w) => e.controller.loadEarlierFloors())
          }, x(e.controller.loadingEarlier.value ? I(n)("versions.loadingEarlier") : I(n)("versions.loadEarlier")), 9, fv)) : e.controller.floors.value.length > 0 ? (S(), C("div", dv, x(I(n)("versions.allLoaded")), 1)) : ne("", !0)
        ])
      ])
    ]));
  }
}), hv = ["aria-label"], gv = { class: "ttpr-modal" }, mv = { class: "ttpr-header" }, vv = { class: "ttpr-header-left" }, bv = ["title"], yv = {
  class: "ttpr-brand-mark",
  "aria-hidden": "true"
}, wv = { class: "ttpr-breadcrumb" }, _v = { class: "ttpr-brand-name" }, kv = { class: "ttpr-crumb-floor" }, xv = ["title"], Sv = ["title"], Tv = { class: "ttpr-mono" }, Cv = {
  key: 0,
  class: "ttpr-popover ttpr-meta-popover"
}, Ev = { class: "ttpr-popover-title" }, Av = { class: "ttpr-meta-dl" }, Iv = { class: "ttpr-mono" }, Rv = { class: "ttpr-mono" }, Lv = { class: "ttpr-mono" }, $v = { class: "ttpr-header-center" }, Mv = { class: "ttpr-segmented" }, Pv = { class: "ttpr-header-right" }, Ov = ["title"], Dv = { class: "ttpr-appearance-label" }, Fv = ["title", "disabled"], Nv = ["title"], zv = {
  key: 0,
  class: "ttpr-banner is-running"
}, Hv = {
  key: 1,
  class: "ttpr-banner is-new"
}, Bv = { class: "ttpr-banner-actions" }, Vv = {
  key: 2,
  class: "ttpr-mobile-tabs"
}, Uv = { class: "ttpr-body" }, Wv = {
  key: 0,
  class: "ttpr-empty-state"
}, jv = {
  key: 1,
  class: "ttpr-empty-state"
}, Gv = {
  key: 2,
  class: "ttpr-empty-state"
}, Kv = {
  key: 3,
  class: "ttpr-empty-state ttpr-error-text"
}, qv = {
  key: 4,
  class: "ttpr-empty-state"
}, Yv = { class: "ttpr-empty-title" }, Xv = { class: "ttpr-dim ttpr-empty-sub" }, Zv = ["data-mobile-tab"], Jv = { class: "ttpr-content-pane" }, Qv = { class: "ttpr-footer" }, eb = { class: "ttpr-dim" }, tb = {
  key: 0,
  class: "ttpr-toast"
}, nb = /* @__PURE__ */ zt({
  __name: "ReaderModal",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = yn(), s = /* @__PURE__ */ ae(!1), i = /* @__PURE__ */ ae(!1), r = /* @__PURE__ */ ae(null), o = /* @__PURE__ */ ae(null), l = ke(() => t.controller.selectedVersion.value), a = ke(
      () => Ws.find((_) => _.id === t.settings.state.theme) ?? Ws[0]
    ), c = ke(
      () => n(`appearance.theme.${a.value.id}`)
    ), f = ke(() => {
      const _ = t.controller.selectedFilePath.value;
      return _ ? _.startsWith("persist/") ? _.slice(8) : _ : "";
    });
    function d() {
      t.settings.update({ focusMode: !t.settings.state.focusMode });
    }
    function h(_) {
      t.controller.isOpen.value && _.key === "Escape" && (s.value ? s.value = !1 : i.value ? i.value = !1 : t.controller.close());
    }
    function w(_) {
      const k = _.target;
      s.value && r.value && k && !r.value.contains(k) && (s.value = !1), i.value && o.value && k && !o.value.contains(k) && (i.value = !1);
    }
    return ho(() => {
      window.addEventListener("keydown", h), document.addEventListener("pointerdown", w);
    }), go(() => {
      window.removeEventListener("keydown", h), document.removeEventListener("pointerdown", w);
    }), (_, k) => e.controller.isOpen.value ? (S(), C("div", {
      key: 0,
      class: "ttpr-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": I(n)("app.title"),
      onClick: k[13] || (k[13] = Un((T) => e.controller.close(), ["self"]))
    }, [
      p("div", gv, [
        p("header", mv, [
          p("div", vv, [
            e.controller.floors.value.length > 0 ? (S(), C("button", {
              key: 0,
              type: "button",
              class: fe(["ttpr-ghost-icon-btn ttpr-focus-toggle", { "is-active": e.settings.state.focusMode }]),
              title: e.settings.state.focusMode ? I(n)("appearance.focusExit") : I(n)("appearance.focusEnter"),
              onClick: d
            }, [
              ce(Le, {
                name: "panel-left",
                size: 16
              })
            ], 10, bv)) : ne("", !0),
            p("span", yv, [
              ce(Le, {
                name: "book",
                size: 16
              })
            ]),
            p("div", wv, [
              p("span", _v, x(I(n)("app.title")), 1),
              l.value ? (S(), C(ee, { key: 0 }, [
                k[15] || (k[15] = p("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                p("span", kv, x(I(n)("versions.floor", { n: l.value.messageIndex })), 1),
                f.value ? (S(), C(ee, { key: 0 }, [
                  k[14] || (k[14] = p("span", { class: "ttpr-crumb-sep" }, "/", -1)),
                  p("span", {
                    class: "ttpr-crumb-file",
                    title: e.controller.selectedFilePath.value ?? ""
                  }, x(f.value), 9, xv)
                ], 64)) : ne("", !0)
              ], 64)) : ne("", !0)
            ]),
            l.value ? (S(), C("div", {
              key: 1,
              ref_key: "metaWrapEl",
              ref: o,
              class: "ttpr-popover-anchor"
            }, [
              p("button", {
                type: "button",
                class: fe(["ttpr-meta-trigger", { "is-active": i.value }]),
                title: I(n)("appearance.metaDetails"),
                onClick: k[0] || (k[0] = (T) => i.value = !i.value)
              }, [
                ce(Le, {
                  name: "info",
                  size: 13
                }),
                p("span", Tv, x(I(ko)(l.value.stateId, 7)), 1)
              ], 10, Sv),
              i.value ? (S(), C("div", Cv, [
                p("div", Ev, x(I(n)("appearance.metaDetails")), 1),
                p("dl", Av, [
                  p("dt", null, x(I(n)("versions.floor", { n: l.value.messageIndex })), 1),
                  p("dd", null, x(I(n)("versions.swipe", { n: l.value.swipeIndex })), 1),
                  p("dt", null, x(I(n)("meta.stateId")), 1),
                  p("dd", Iv, x(l.value.stateId), 1),
                  p("dt", null, x(I(n)("meta.baseId")), 1),
                  p("dd", Rv, x(l.value.baseStateId ?? I(n)("meta.rootState")), 1),
                  p("dt", null, x(I(n)("meta.runId")), 1),
                  p("dd", Lv, x(l.value.runId), 1),
                  p("dt", null, x(I(n)("meta.changeCount")), 1),
                  p("dd", null, x(l.value.changeCount), 1)
                ])
              ])) : ne("", !0)
            ], 512)) : ne("", !0)
          ]),
          p("div", $v, [
            p("div", Mv, [
              p("button", {
                type: "button",
                class: fe(["ttpr-seg-btn", { "is-active": e.controller.viewMode.value === "rendered" }]),
                onClick: k[1] || (k[1] = (T) => e.controller.setViewMode("rendered"))
              }, [
                ce(Le, {
                  name: "eye",
                  size: 13
                }),
                p("span", null, x(I(n)("reader.modeRendered")), 1)
              ], 2),
              p("button", {
                type: "button",
                class: fe(["ttpr-seg-btn", { "is-active": e.controller.viewMode.value === "raw" }]),
                onClick: k[2] || (k[2] = (T) => e.controller.setViewMode("raw"))
              }, [
                ce(Le, {
                  name: "code",
                  size: 13
                }),
                p("span", null, x(I(n)("reader.modeRaw")), 1)
              ], 2),
              p("button", {
                type: "button",
                class: fe(["ttpr-seg-btn", { "is-active": e.controller.viewMode.value === "diff" }]),
                onClick: k[3] || (k[3] = (T) => e.controller.setViewMode("diff"))
              }, [
                ce(Le, {
                  name: "diff",
                  size: 13
                }),
                p("span", null, x(I(n)("reader.modeDiff")), 1)
              ], 2)
            ])
          ]),
          p("div", Pv, [
            p("div", {
              ref_key: "appearanceWrapEl",
              ref: r,
              class: "ttpr-popover-anchor"
            }, [
              p("button", {
                type: "button",
                class: fe(["ttpr-appearance-btn", { "is-active": s.value }]),
                title: I(n)("appearance.title"),
                onClick: k[4] || (k[4] = (T) => s.value = !s.value)
              }, [
                p("span", {
                  class: "ttpr-theme-dot",
                  style: At({
                    background: a.value.swatches.canvas,
                    borderColor: a.value.swatches.accent
                  })
                }, null, 4),
                p("span", Dv, x(c.value), 1),
                ce(Le, {
                  name: "chevron-down",
                  size: 12
                })
              ], 10, Ov),
              s.value ? (S(), In(Rp, {
                key: 0,
                settings: e.settings,
                onClose: k[5] || (k[5] = (T) => s.value = !1)
              }, null, 8, ["settings"])) : ne("", !0)
            ], 512),
            p("button", {
              type: "button",
              class: fe(["ttpr-ghost-icon-btn", { "is-spinning": e.controller.loading.value }]),
              title: I(n)("app.refresh"),
              disabled: e.controller.loading.value,
              onClick: k[6] || (k[6] = (T) => e.controller.refresh())
            }, [
              ce(Le, {
                name: "refresh",
                size: 15
              })
            ], 10, Fv),
            p("button", {
              type: "button",
              class: "ttpr-ghost-icon-btn",
              title: I(n)("app.close"),
              onClick: k[7] || (k[7] = (T) => e.controller.close())
            }, [
              ce(Le, {
                name: "close",
                size: 16
              })
            ], 8, Nv)
          ])
        ]),
        e.controller.isAgentRunning.value ? (S(), C("div", zv, [
          k[16] || (k[16] = p("span", { class: "ttpr-pulse-dot" }, null, -1)),
          p("span", null, x(I(n)("app.runningBanner")), 1)
        ])) : ne("", !0),
        e.controller.hasNewVersionNotice.value ? (S(), C("div", Hv, [
          p("span", null, x(I(n)("app.newVersionBanner")), 1),
          p("div", Bv, [
            p("button", {
              type: "button",
              class: "ttpr-chip-btn is-accent",
              onClick: k[8] || (k[8] = (T) => e.controller.switchToLatestVersion())
            }, x(I(n)("app.switchToLatest")), 1),
            p("button", {
              type: "button",
              class: "ttpr-chip-btn",
              onClick: k[9] || (k[9] = (T) => e.controller.dismissNewVersionNotice())
            }, x(I(n)("app.dismiss")), 1)
          ])
        ])) : ne("", !0),
        e.controller.floors.value.length > 0 ? (S(), C("nav", Vv, [
          p("button", {
            type: "button",
            class: fe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "versions" }]),
            onClick: k[10] || (k[10] = (T) => e.controller.mobileTab.value = "versions")
          }, x(I(n)("mobile.tabVersions")) + " (" + x(e.controller.floors.value.length) + ") ", 3),
          p("button", {
            type: "button",
            class: fe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "files" }]),
            onClick: k[11] || (k[11] = (T) => e.controller.mobileTab.value = "files")
          }, x(I(n)("mobile.tabFiles")), 3),
          p("button", {
            type: "button",
            class: fe(["ttpr-mobile-tab", { "is-active": e.controller.mobileTab.value === "content" }]),
            onClick: k[12] || (k[12] = (T) => e.controller.mobileTab.value = "content")
          }, x(I(n)("mobile.tabContent")), 3)
        ])) : ne("", !0),
        p("div", Uv, [
          e.controller.hostAvailable.value ? !e.controller.hasChat.value && !e.controller.loading.value ? (S(), C("div", jv, x(I(n)("app.noChat")), 1)) : e.controller.loading.value && e.controller.floors.value.length === 0 ? (S(), C("div", Gv, x(I(n)("app.loading")), 1)) : e.controller.globalError.value && e.controller.floors.value.length === 0 ? (S(), C("div", Kv, x(e.controller.globalError.value), 1)) : e.controller.floors.value.length === 0 ? (S(), C("div", qv, [
            ce(Le, {
              name: "book",
              size: 28,
              class: "ttpr-empty-icon"
            }),
            p("p", Yv, x(I(n)("app.emptyVersions")), 1),
            p("p", Xv, x(I(n)("app.emptyVersionsHint")), 1)
          ])) : (S(), C("div", {
            key: 5,
            class: fe(["ttpr-workspace", { "is-focus": e.settings.state.focusMode }]),
            "data-mobile-tab": e.controller.mobileTab.value
          }, [
            ce(pv, { controller: e.controller }, null, 8, ["controller"]),
            ce(lm, { controller: e.controller }, null, 8, ["controller"]),
            p("main", Jv, [
              e.controller.viewMode.value === "diff" ? (S(), In(zh, {
                key: 0,
                controller: e.controller
              }, null, 8, ["controller"])) : (S(), In(Fm, {
                key: 1,
                controller: e.controller,
                settings: e.settings
              }, null, 8, ["controller", "settings"]))
            ])
          ], 10, Zv)) : (S(), C("div", Wv, x(I(n)("app.noHost")), 1))
        ]),
        p("footer", Qv, [
          p("span", eb, x(I(n)("app.pruneHint")), 1),
          e.controller.toastMessage.value ? (S(), C("span", tb, x(e.controller.toastMessage.value), 1)) : ne("", !0)
        ])
      ])
    ], 8, hv)) : ne("", !0);
  }
}), sb = ["data-ttpr-theme", "data-ttpr-font", "data-ttpr-width"], ib = /* @__PURE__ */ zt({
  __name: "App",
  props: {
    controller: {},
    settings: {},
    host: {}
  },
  setup(e) {
    const t = e, n = ke(() => ({
      "--ttpr-reading-size": `${t.settings.state.fontSize}px`
    }));
    return (s, i) => (S(), C("div", {
      class: "ttpr-theme-scope",
      "data-ttpr-theme": e.settings.state.theme,
      "data-ttpr-font": e.settings.state.fontPairing,
      "data-ttpr-width": e.settings.state.readingWidth,
      style: At(n.value)
    }, [
      ce(Md, {
        controller: e.controller,
        settings: e.settings,
        host: e.host
      }, null, 8, ["controller", "settings", "host"]),
      ce(nb, {
        controller: e.controller,
        settings: e.settings
      }, null, 8, ["controller", "settings"])
    ], 12, sb));
  }
}), rb = { class: "ttpr-settings-card inline-drawer" }, ob = { class: "inline-drawer-content ttpr-settings-body" }, lb = { class: "ttpr-setting-row" }, ab = { class: "ttpr-setting-field" }, cb = ["value"], ub = ["value"], fb = { class: "ttpr-setting-field" }, db = ["value"], pb = { value: "theme" }, hb = { value: "editorial" }, gb = { value: "serif" }, mb = { value: "sans" }, vb = { value: "system" }, bb = { value: "host" }, yb = { class: "ttpr-setting-check" }, wb = ["checked"], _b = { class: "ttpr-setting-hint" }, kb = { class: "ttpr-setting-row" }, xb = { class: "ttpr-setting-field" }, Sb = ["value"], Tb = { value: "gfm" }, Cb = { value: "legacy" }, Eb = { class: "ttpr-setting-hint" }, Ab = { class: "ttpr-setting-field" }, Ib = ["value"], Rb = { value: "unified" }, Lb = { value: "split" }, $b = { class: "ttpr-setting-field" }, Mb = ["value"], Pb = { class: "ttpr-setting-hint ttpr-setting-storage-note" }, Ob = /* @__PURE__ */ zt({
  __name: "ExtensionSettingsPanel",
  props: {
    controller: {},
    settings: {}
  },
  setup(e) {
    const t = e, { t: n } = yn(), s = /* @__PURE__ */ ae(!1);
    function i(d) {
      return n(`appearance.theme.${d}`);
    }
    function r(d) {
      const h = d.target.checked;
      t.settings.update({ showFloatingBubble: h });
    }
    function o(d) {
      const h = d.target.value;
      t.settings.update({ theme: h });
    }
    function l(d) {
      const h = d.target.value;
      t.settings.update({ fontPairing: h });
    }
    function a(d) {
      const h = d.target.value;
      t.settings.update({ markdownRenderer: h });
    }
    function c(d) {
      const h = d.target.value;
      t.controller.setDiffLayout(h);
    }
    function f(d) {
      const h = Number(d.target.value);
      Number.isFinite(h) && t.settings.update({ defaultFloorLimit: h });
    }
    return (d, h) => (S(), C("div", rb, [
      p("div", {
        class: "inline-drawer-toggle inline-drawer-header ttpr-settings-header",
        role: "button",
        tabindex: "0",
        onClick: h[0] || (h[0] = (w) => s.value = !s.value),
        onKeydown: h[1] || (h[1] = Ur(Un((w) => s.value = !s.value, ["prevent"]), ["enter"]))
      }, [
        p("b", null, x(I(n)("settings.title")), 1),
        p("div", {
          class: fe(["inline-drawer-icon fa-solid interactable", s.value ? "fa-circle-chevron-up up" : "fa-circle-chevron-down down"])
        }, null, 2)
      ], 32),
      Wa(p("div", ob, [
        p("div", lb, [
          p("button", {
            type: "button",
            class: "menu_button ttpr-settings-open-btn",
            onClick: h[2] || (h[2] = (w) => e.controller.open())
          }, x(I(n)("settings.openReader")), 1)
        ]),
        p("div", ab, [
          p("label", null, x(I(n)("appearance.themes")), 1),
          p("select", {
            class: "text_pole",
            value: e.settings.state.theme,
            onChange: o
          }, [
            (S(!0), C(ee, null, qe(I(Ws), (w) => (S(), C("option", {
              key: w.id,
              value: w.id
            }, x(i(w.id)), 9, ub))), 128))
          ], 40, cb)
        ]),
        p("div", fb, [
          p("label", null, x(I(n)("appearance.fontPairing")), 1),
          p("select", {
            class: "text_pole",
            value: e.settings.state.fontPairing,
            onChange: l
          }, [
            p("option", pb, x(I(n)("appearance.font.theme")), 1),
            p("option", hb, x(I(n)("appearance.font.editorial")), 1),
            p("option", gb, x(I(n)("appearance.font.serif")), 1),
            p("option", mb, x(I(n)("appearance.font.sans")), 1),
            p("option", vb, x(I(n)("appearance.font.system")), 1),
            p("option", bb, x(I(n)("appearance.font.host")), 1)
          ], 40, db)
        ]),
        p("label", yb, [
          p("input", {
            type: "checkbox",
            checked: e.settings.state.showFloatingBubble,
            onChange: r
          }, null, 40, wb),
          p("span", null, x(I(n)("settings.showBubble")), 1)
        ]),
        p("div", _b, x(I(n)("settings.showBubbleHint")), 1),
        p("div", kb, [
          p("button", {
            type: "button",
            class: "menu_button ttpr-settings-secondary-btn",
            onClick: h[3] || (h[3] = (w) => e.settings.resetBubblePosition())
          }, x(I(n)("settings.resetBubblePos")), 1)
        ]),
        p("div", xb, [
          p("label", null, x(I(n)("settings.renderer")), 1),
          p("select", {
            class: "text_pole",
            value: e.settings.state.markdownRenderer,
            onChange: a
          }, [
            p("option", Tb, x(I(n)("settings.rendererGfm")), 1),
            p("option", Cb, x(I(n)("settings.rendererLegacy")), 1)
          ], 40, Sb),
          p("div", Eb, x(I(n)("settings.rendererHint")), 1)
        ]),
        p("div", Ab, [
          p("label", null, x(I(n)("settings.defaultDiffLayout")), 1),
          p("select", {
            class: "text_pole",
            value: e.settings.state.defaultDiffLayout,
            onChange: c
          }, [
            p("option", Rb, x(I(n)("diff.unified")), 1),
            p("option", Lb, x(I(n)("diff.split")), 1)
          ], 40, Ib)
        ]),
        p("div", $b, [
          p("label", null, x(I(n)("settings.defaultFloors")), 1),
          p("input", {
            type: "number",
            class: "text_pole",
            min: "5",
            max: "50",
            value: e.settings.state.defaultFloorLimit,
            onChange: f
          }, null, 40, Mb)
        ]),
        p("div", Pb, x(I(n)("settings.storageHint")), 1)
      ], 512), [
        [ed, s.value]
      ])
    ]));
  }
});
/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */
function zl(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Db(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
  if (n != null) {
    var s, i, r, o, l = [], a = !0, c = !1;
    try {
      if (r = (n = n.call(e)).next, t !== 0) for (; !(a = (s = r.call(n)).done) && (l.push(s.value), l.length !== t); a = !0) ;
    } catch (f) {
      c = !0, i = f;
    } finally {
      try {
        if (!a && n.return != null && (o = n.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw i;
      }
    }
    return l;
  }
}
function Fb() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function Nb(e, t) {
  return Db(e, t) || zb(e, t) || Fb();
}
function zb(e, t) {
  if (e) {
    if (typeof e == "string") return zl(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? zl(e, t) : void 0;
  }
}
const Pc = Object.entries, Hb = Object.keys, Hl = Object.setPrototypeOf, Bb = Object.isFrozen, Oc = Object.getPrototypeOf, Dc = Object.getOwnPropertyDescriptor;
let Ye = Object.freeze, De = Object.seal, En = Object.create, Fc = typeof Reflect < "u" && Reflect, Ri = Fc.apply, qr = Fc.construct;
Ye || (Ye = function(t) {
  return t;
});
De || (De = function(t) {
  return t;
});
Ri || (Ri = function(t, n) {
  for (var s = arguments.length, i = new Array(s > 2 ? s - 2 : 0), r = 2; r < s; r++) i[r - 2] = arguments[r];
  return t.apply(n, i);
});
qr || (qr = function(t) {
  for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) s[i - 1] = arguments[i];
  return new t(...s);
});
const ft = $e(Array.prototype.forEach), Vb = $e(Array.prototype.lastIndexOf), Bl = $e(Array.prototype.pop), xs = $e(Array.prototype.push), Vl = $e(Array.prototype.slice), Ub = $e(Array.prototype.splice), os = Array.isArray, _r = $o(Set), kr = $e(Set.prototype.add), Ss = $e(Set.prototype.has), Wb = $e(Set.prototype.delete), jb = $o(Map), Ul = $e(Map.prototype.get), Wl = $e(Map.prototype.set), ln = $e(String.prototype.toLowerCase), xr = $e(String.prototype.toString), Gb = $e(String.prototype.match), Ts = $e(String.prototype.replace), Sr = $e(String.prototype.indexOf), Kb = $e(String.prototype.trim), qb = $e(Number.prototype.toString), Yb = $e(Boolean.prototype.toString), jl = typeof BigInt > "u" ? null : $e(BigInt.prototype.toString), Gl = typeof Symbol > "u" ? null : $e(Symbol.prototype.toString), at = $e(Object.prototype.hasOwnProperty), Cs = $e(Object.prototype.toString), Xb = RegExp.prototype.test, Ue = function(t, n) {
  return t instanceof RegExp && (t.lastIndex = 0), Ri(Xb, t, [n]);
}, Gt = $o(TypeError);
function $e(e) {
  return function(t) {
    for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) s[i - 1] = arguments[i];
    return Ri(e, t, s);
  };
}
function $o(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++) n[s] = arguments[s];
    return qr(e, n);
  };
}
function me(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : ln;
  if (Hl && Hl(e, null), !os(t)) return e;
  let s = t.length;
  for (; s--; ) {
    let i = t[s];
    if (typeof i == "string") {
      const r = n(i);
      r !== i && (Bb(t) || (t[s] = r), i = r);
    }
    e[i] = !0;
  }
  return e;
}
function Zb(e) {
  for (let t = 0; t < e.length; t++) at(e, t) || (e[t] = null);
  return e;
}
function Li(e) {
  const t = En(null);
  for (const s of Pc(e)) {
    var n = Nb(s, 2);
    const i = n[0], r = n[1];
    at(e, i) && (os(r) ? t[i] = Zb(r) : r && typeof r == "object" && r.constructor === Object ? t[i] = Li(r) : t[i] = r);
  }
  return t;
}
function As(e) {
  const t = En(null), n = Hb(e);
  let s = n.length;
  for (; s--; ) t[n[s]] = e[n[s]];
  return t;
}
function Jb(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return qb(e);
    case "boolean":
      return Yb(e);
    case "bigint":
      return jl ? jl(e) : "0";
    case "symbol":
      return Gl ? Gl(e) : "Symbol()";
    case "undefined":
      return Cs(e);
    case "function":
    case "object": {
      if (e === null) return Cs(e);
      const t = e, n = Et(t, "toString");
      if (typeof n == "function") {
        const s = n(t);
        return typeof s == "string" ? s : Cs(s);
      }
      return Cs(e);
    }
    default:
      return Cs(e);
  }
}
function Et(e, t) {
  for (; e !== null; ) {
    const s = Dc(e, t);
    if (s) {
      if (s.get) return $e(s.get);
      if (typeof s.value == "function") return $e(s.value);
    }
    e = Oc(e);
  }
  function n() {
    return null;
  }
  return n;
}
function Qb(e, t) {
  for (; e !== null; ) {
    const n = Dc(e, t);
    if (n) return n.get ? $e(n.get) : null;
    e = Oc(e);
  }
  return null;
}
function ey(e) {
  if (!e) return !1;
  try {
    return Ue(e, ""), !0;
  } catch {
    return !1;
  }
}
const Kl = Ye([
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
]), Tr = Ye([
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
]), Cr = Ye([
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
]), ty = Ye([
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
]), Er = Ye([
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
]), ny = Ye([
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
]), ql = Ye(["#text"]), Yl = Ye([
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
]), Ar = Ye([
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
]), Xl = Ye([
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
]), ui = Ye([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), sy = De(/{{[\w\W]*|^[\w\W]*}}/g), iy = De(/<%[\w\W]*|^[\w\W]*%>/g), ry = De(/\${[\w\W]*/g), Zl = De(/{{|}}|\${|<%|%>/), oy = De(/[^\t\n\f\r ]/), Jl = De(/\u0000/g), ly = De(/^data-[\-\w.\u00B7-\uFFFF]+$/), ay = De(/^aria-[\-\w]+$/), Ql = De(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), cy = De(/^(?:\w+script|data):/i), uy = De(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), fy = De(/^html$/i), dy = De(/^[a-z][.\w]*(-[.\w]+)+$/i), Ir = De(/<[/\w!]/g), py = De(/<[/\w]/g), hy = De(/<[/\w]|^-?>|--!?>|<!-$/g), gy = De(/<\/no(script|embed|frames)/i), ea = De(/\/>/i), my = De(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), vy = De(/^[\r\n\t ]+/), Ie = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, by = Ye(me({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), yy = Ye(me({}, ["textarea", "title"])), wy = Ye(me({}, [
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
])), _y = function() {
  return typeof window > "u" ? null : window;
}, ky = function(t, n) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let s = null;
  const i = "data-tt-policy-suffix";
  n && n.hasAttribute(i) && (s = n.getAttribute(i));
  const r = "dompurify" + (s ? "#" + s : "");
  try {
    return t.createPolicy(r, {
      createHTML(o) {
        return o;
      },
      createScriptURL(o) {
        return o;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + r + " could not be created."), null;
  }
}, ta = function() {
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
}, Tn = function(t, n, s, i) {
  return at(t, n) && os(t[n]) ? me(i.base ? As(i.base) : {}, t[n], i.transform) : s;
}, Rr = function(t, n, s) {
  const i = at(t, n) ? t[n] : void 0;
  return i && typeof i == "object" ? Li(i) : s;
};
function Nc() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : _y();
  const t = (U) => Nc(U);
  if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== Ie.document || !e.Element)
    return t.isSupported = !1, t;
  let n = e.document;
  const s = n, i = s.currentScript, r = e.HTMLTemplateElement, o = e.Node, l = e.Element, a = e.NodeFilter, c = e.DOMParser, f = e.MutationObserver, d = e.trustedTypes, h = l.prototype, w = Et(h, "remove"), _ = Et(h, "removeChild"), k = Et(h, "removeAttributeNode"), T = Et(h, "nextSibling"), v = Et(h, "childNodes"), m = Et(h, "parentNode"), A = Et(h, "shadowRoot"), M = Et(h, "attributes"), j = o && o.prototype ? Et(o.prototype, "nodeType") : null, z = o && o.prototype ? Et(o.prototype, "nodeName") : null, Z = o && o.prototype ? Et(o.prototype, "ownerDocument") : null, X = function(u) {
    return j ? j(u) : u.nodeType;
  }, ge = function(u) {
    return z ? z(u) : u.nodeName;
  }, rt = Qb(h, "namespaceURI"), Oe = function(u) {
    return rt ? rt(u) : u.namespaceURI;
  }, et = function(u) {
    return X(u) === Ie.element ? M(u) : null;
  };
  if (typeof r == "function") {
    const U = n.createElement("template");
    U.content && U.content.ownerDocument && (n = U.content.ownerDocument);
  }
  let Ce, tt = "", de, pe = !1, se = 0;
  const Be = function() {
    if (se > 0) throw Gt('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, We = function(u) {
    Be(), se++;
    try {
      return Ce.createHTML(u);
    } finally {
      se--;
    }
  }, ut = function(u) {
    return Ce && Pn ? We(u) : u;
  }, Je = function(u) {
    Be(), se++;
    try {
      return Ce.createScriptURL(u);
    } finally {
      se--;
    }
  }, Fe = function() {
    return pe || (de = ky(d, i), pe = !0), de;
  }, mt = n, It = mt.implementation, $n = mt.createNodeIterator, vt = mt.createDocumentFragment, bt = mt.getElementsByTagName, tn = s.importNode;
  let be = ta();
  t.isSupported = typeof Pc == "function" && typeof m == "function" && It && It.createHTMLDocument !== void 0;
  const Rt = sy, g = iy, b = ry, R = ly, F = ay, P = cy, D = uy, B = dy;
  let V = Ql, O = null;
  const $ = me({}, [
    ...Kl,
    ...Tr,
    ...Cr,
    ...Er,
    ...ql
  ]);
  let H = null;
  const W = me({}, [
    ...Yl,
    ...Ar,
    ...Xl,
    ...ui
  ]);
  let K = null, J = null, oe = null;
  const le = Object.seal(En(null, {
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
  let he = !0, Ee = !0, Ne = !1, nt = !0, ze = !1, je = !0, Tt = !1, Ge = !1, st = null, nn = null, wn = !1, _n = !1, Mn = !1, Pn = !1, Yn = !0, kn = !1;
  const Ks = "user-content-";
  let us = !0, fs = !1, Ct = null, Ht = null, xn = !1, sn = null;
  const qs = me({}, [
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
  let G = null;
  const N = me({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let q = null;
  const ie = me({}, [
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
  ]), re = "http://www.w3.org/1998/Math/MathML", Se = "http://www.w3.org/2000/svg", _e = "http://www.w3.org/1999/xhtml";
  let Ve = _e, Bt = !1, On = null;
  const ds = me({}, [
    re,
    Se,
    _e
  ], xr), Ze = Ye(me({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let ot = null;
  const Lt = Ye(me({}, ["annotation-xml"]));
  let $t = null;
  const Dn = Ye(En(null)), Gi = me({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Mt = null;
  const Ki = ["application/xhtml+xml", "text/html"], Hc = "text/html";
  let He = null, ps = null, Ys = null;
  const Bc = n.createElement("form"), Mo = function(u) {
    return u instanceof RegExp || u instanceof Function;
  }, Xs = function() {
    let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!u || typeof u != "object") && (u = {}), u = Li(u), Mt = Ki.indexOf(u.PARSER_MEDIA_TYPE) === -1 ? Hc : u.PARSER_MEDIA_TYPE, He = Mt === "application/xhtml+xml" ? xr : ln, O = Tn(u, "ALLOWED_TAGS", $, { transform: He }), H = Tn(u, "ALLOWED_ATTR", W, { transform: He }), On = Tn(u, "ALLOWED_NAMESPACES", ds, { transform: xr }), q = Tn(u, "ADD_URI_SAFE_ATTR", ie, {
      transform: He,
      base: ie
    }), G = Tn(u, "ADD_DATA_URI_TAGS", N, {
      transform: He,
      base: N
    }), sn = Tn(u, "FORBID_CONTENTS", qs, { transform: He }), J = Tn(u, "FORBID_TAGS", En(null), { transform: He }), oe = Tn(u, "FORBID_ATTR", En(null), { transform: He }), xn = at(u, "USE_PROFILES") ? u.USE_PROFILES && typeof u.USE_PROFILES == "object" ? Li(u.USE_PROFILES) : u.USE_PROFILES : !1, he = u.ALLOW_ARIA_ATTR !== !1, Ee = u.ALLOW_DATA_ATTR !== !1, Ne = u.ALLOW_UNKNOWN_PROTOCOLS || !1, nt = u.ALLOW_SELF_CLOSE_IN_ATTR !== !1, ze = u.SAFE_FOR_TEMPLATES || !1, je = u.SAFE_FOR_XML !== !1, Tt = u.WHOLE_DOCUMENT || !1, _n = u.RETURN_DOM || !1, Mn = u.RETURN_DOM_FRAGMENT || !1, Pn = u.RETURN_TRUSTED_TYPE || !1, wn = u.FORCE_BODY || !1, Yn = u.SANITIZE_DOM !== !1, kn = u.SANITIZE_NAMED_PROPS || !1, us = u.KEEP_CONTENT !== !1, fs = u.IN_PLACE || !1, V = ey(u.ALLOWED_URI_REGEXP) ? u.ALLOWED_URI_REGEXP : Ql, Ve = typeof u.NAMESPACE == "string" ? u.NAMESPACE : _e, ot = Rr(u, "MATHML_TEXT_INTEGRATION_POINTS", Ze), $t = Rr(u, "HTML_INTEGRATION_POINTS", Lt);
    const y = Rr(u, "CUSTOM_ELEMENT_HANDLING", Dn);
    if (K = En(null), at(y, "tagNameCheck") && Mo(y.tagNameCheck) && (K.tagNameCheck = y.tagNameCheck), at(y, "attributeNameCheck") && Mo(y.attributeNameCheck) && (K.attributeNameCheck = y.attributeNameCheck), at(y, "allowCustomizedBuiltInElements") && typeof y.allowCustomizedBuiltInElements == "boolean" && (K.allowCustomizedBuiltInElements = y.allowCustomizedBuiltInElements), De(K), ze && (Ee = !1), Mn && (_n = !0), xn && ((at(u, "ALLOWED_TAGS") || at(u, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), O = me({}, ql), H = En(null), xn.html === !0 && (me(O, Kl), me(H, Yl)), xn.svg === !0 && (me(O, Tr), me(H, Ar), me(H, ui)), xn.svgFilters === !0 && (me(O, Cr), me(H, Ar), me(H, ui)), xn.mathMl === !0 && (me(O, Er), me(H, Xl), me(H, ui))), le.tagCheck = null, le.attributeCheck = null, at(u, "ADD_TAGS") && (typeof u.ADD_TAGS == "function" ? le.tagCheck = u.ADD_TAGS : os(u.ADD_TAGS) && (O === $ && (O = As(O)), me(O, u.ADD_TAGS, He))), at(u, "ADD_ATTR") && (typeof u.ADD_ATTR == "function" ? le.attributeCheck = u.ADD_ATTR : os(u.ADD_ATTR) && (H === W && (H = As(H)), me(H, u.ADD_ATTR, He))), at(u, "ADD_FORBID_CONTENTS") && os(u.ADD_FORBID_CONTENTS) && (sn === qs && (sn = As(sn)), me(sn, u.ADD_FORBID_CONTENTS, He)), us && (O["#text"] = !0), Tt && me(O, [
      "html",
      "head",
      "body"
    ]), O.table && (O.tbody = !0, delete J.tbody), u.TRUSTED_TYPES_POLICY) {
      if (typeof u.TRUSTED_TYPES_POLICY.createHTML != "function") throw Gt('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof u.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Gt('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const E = Ce;
      Ce = u.TRUSTED_TYPES_POLICY;
      try {
        tt = We("");
      } catch (L) {
        throw Ce = E, L;
      }
    } else u.TRUSTED_TYPES_POLICY === null ? (Ce = void 0, tt = "") : (Ce === void 0 && (Ce = Fe()), Ce && typeof tt == "string" && (tt = We("")));
    ps = Ye(u);
  }, Po = me({}, [
    ...Tr,
    ...Cr,
    ...ty
  ]), Oo = me({}, [...Er, ...ny]), Vc = function(u, y, E) {
    return y === _e ? u === "svg" : y === re ? u === "svg" && (E === "annotation-xml" || ot[E]) : !!Po[u];
  }, Uc = function(u, y, E) {
    return y === _e ? u === "math" : y === Se ? u === "math" && $t[E] : !!Oo[u];
  }, Wc = function(u, y, E) {
    return y === Se && !$t[E] || y === re && !ot[E] ? !1 : !Oo[u] && (Gi[u] || !Po[u]);
  }, jc = function(u) {
    const y = Oe(u), E = ln(ge(u)), L = m(u);
    let Y = Ve, Q = "template";
    return L && X(L) === Ie.element && (Y = Oe(L), Q = ln(ge(L))), On[y] ? y === Se ? Vc(E, Y, Q) : y === re ? Uc(E, Y, Q) : y === _e ? Wc(E, Y, Q) : Mt === "application/xhtml+xml" : !1;
  }, Sn = function(u) {
    xs(t.removed, { element: u }), zo(u);
    try {
      m(u).removeChild(u);
    } catch {
      if (w(u), !m(u)) throw Gt("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, Do = function(u, y, E) {
    try {
      k(u, y);
    } catch {
      try {
        u.removeAttribute(E);
      } catch {
      }
    }
  }, Gc = function(u) {
    hs(u);
    const y = v(u);
    y && ft(Vl(y), (E) => {
      try {
        _(u, E);
      } catch {
      }
    }), X(u) === Ie.element && qi(u, !1);
  }, Xn = function(u, y, E) {
    if (!E) try {
      E = y.getAttributeNode(u);
    } catch {
      E = null;
    }
    if (xs(t.removed, {
      attribute: E || null,
      from: y
    }), E) Do(y, E, u);
    else try {
      y.removeAttribute(u);
    } catch {
    }
    if (u === "is")
      if (_n || Mn) try {
        Sn(y);
      } catch {
      }
      else try {
        y.setAttribute(u, "");
      } catch {
      }
  }, qi = function(u, y) {
    const E = M(u);
    if (E)
      for (let L = E.length - 1; L >= 0; --L) {
        const Y = E[L], Q = Y && Y.name;
        typeof Q == "string" && !(y && H[He(Q)]) && Do(u, Y, Q);
      }
  }, Yi = function(u, y) {
    let E = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const L = [u];
    for (; L.length > 0; ) {
      const Y = L.pop();
      if (y(Y) === !1) continue;
      if (E && X(Y) === Ie.element) {
        const te = A(Y);
        Zn(te) && L.push(te);
      }
      const Q = v(Y);
      if (Q) for (let te = Q.length - 1; te >= 0; --te) L.push(Q[te]);
    }
  }, hs = function(u) {
    Yi(u, (y) => {
      X(y) === Ie.element && qi(y, !0);
    });
  }, Xi = function(u) {
    const y = [];
    return Yi(u, (E) => {
      y.push(E);
    }, !0), y;
  }, Kc = function(u) {
    let y = null;
    return f && ft(u, (E) => {
      X(E) === Ie.element && He(ge(E)) === "selectedcontent" && (y = y || new f(() => {
      }), y.observe(E, { childList: !0 }));
    }), y;
  }, qc = function(u) {
    ft(u.takeRecords(), (y) => {
      ft(y.addedNodes, hs), ft(y.removedNodes, hs);
    }), u.disconnect();
  }, Yc = function(u, y) {
    const E = _r();
    ft(Xi(u), (L) => {
      X(L) === Ie.element && kr(E, L);
    }), ft(y, (L) => {
      X(L) === Ie.element && !Ss(E, L) && qi(L, !0);
    });
  }, Fo = function(u, y) {
    let E = !1;
    return ft(t.removed, (L) => {
      L.element && (E = E || L.element === u, hs(L.element));
    }), Yc(u, y), E;
  }, Zi = function(u, y) {
    Gc(u), Fo(u, y);
  }, No = 8, Xc = function(u, y) {
    const E = Ct;
    let L = null;
    const Y = () => (L || (L = _r(), ft(y, (Q) => {
      kr(L, Q);
    })), L);
    for (let Q = 0; ; Q++) {
      const te = Xi(u), Ae = [u];
      let rn = !1;
      if (ft(te, (Ut) => {
        X(Ut) === Ie.documentFragment ? xs(Ae, Ut) : !rn && !Ss(E, Ut) && (rn = Ss(Y(), Ut));
      }), !rn) return;
      if (Q >= No) throw Gt("the tree kept changing during in-place sanitization; refusing to return it");
      ft(Ae, (Ut, Wt) => {
        Zc(Ut, Wt > 0, u, Y());
      });
    }
  }, Zc = function(u, y, E, L) {
    const Y = Zs(u);
    let Q;
    for (; Q = Y.nextNode(); )
      !Ss(L, Q) || Ss(Ct, Q) || (y && Vt(be.uponSanitizeShadowNode, Q, null), er(Q, E));
  }, Jc = function(u) {
    if (!Ct) return;
    kr(Ct, u);
    const y = Ul(Ht, u);
    if (y !== void 0) {
      if (y >= No) throw Gt("the tree kept changing during in-place sanitization; refusing to return it");
      Wl(Ht, u, y + 1);
    }
  }, zo = function(u) {
    Ct && (Wb(Ct, u), Ul(Ht, u) === void 0 && Wl(Ht, u, 0));
  }, Ho = function(u, y) {
    return je ? u === "patchsrc" ? !0 : u === "for" && y !== "label" && y !== "output" : !1;
  }, Qc = function(u) {
    je && Yi(u, (y) => {
      const E = X(y);
      if (E === Ie.processingInstruction || E === Ie.comment && Ue(py, y.data)) {
        try {
          w(y);
        } catch {
        }
        return !1;
      }
      if (E === Ie.element) {
        const L = y, Y = He(ge(y));
        try {
          L.hasAttribute && L.hasAttribute("patchsrc") && L.removeAttribute("patchsrc"), L.hasAttribute && L.hasAttribute("for") && Ho("for", Y) && L.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, Bo = function(u) {
    let y = null, E = null;
    if (wn) u = "<remove></remove>" + u;
    else {
      const Q = Gb(u, vy);
      E = Q && Q[0];
    }
    Mt === "application/xhtml+xml" && Ve === _e && (u = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + u + "</body></html>");
    const L = Ce ? We(u) : u;
    if (Ve === _e) try {
      y = new c().parseFromString(L, Mt);
    } catch {
    }
    if (!y || !y.documentElement) {
      y = It.createDocument(Ve, "template", null);
      try {
        y.documentElement.innerHTML = Bt ? tt : L;
      } catch {
      }
    }
    const Y = y.body || y.documentElement;
    return u && E && Y.insertBefore(n.createTextNode(E), Y.childNodes[0] || null), Ve === _e ? bt.call(y, Tt ? "html" : "body")[0] : Tt ? y.documentElement : Y;
  }, Zs = function(u) {
    let y = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const E = Z ? Z(u) : u.ownerDocument;
    return $n.call(E || u, u, (y ? 0 : a.SHOW_ELEMENT) | a.SHOW_COMMENT | a.SHOW_TEXT | a.SHOW_PROCESSING_INSTRUCTION | a.SHOW_CDATA_SECTION, null);
  }, Js = function(u) {
    return u = Ts(u, Rt, " "), u = Ts(u, g, " "), u = Ts(u, b, " "), u;
  }, Ji = function(u) {
    var y;
    Qi(u);
    const E = (y = u.querySelectorAll) === null || y === void 0 ? void 0 : y.call(u, "template");
    E && ft(E, (L) => {
      Zn(L.content) && Ji(L.content);
    });
  }, eu = "table,tbody,thead,tfoot,tr,colgroup", tu = me({}, [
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
  ]), nu = function(u) {
    var y;
    if (Mt === "application/xhtml+xml") return;
    const E = (y = u.querySelectorAll) === null || y === void 0 ? void 0 : y.call(u, eu);
    !E || E.length === 0 || ft(E, (L) => {
      ft(Vl(v(L)), (Y) => {
        const Q = X(Y);
        if (!(Q === Ie.text ? Ue(oy, Y.data) : Q === Ie.element && !tu[ln(ge(Y))])) return;
        let te = L;
        for (; te && ln(ge(te)) !== "table"; ) te = te === u ? null : m(te);
        const Ae = te && te !== u ? m(te) : null;
        if (Ae) try {
          Ae.insertBefore(Y, te);
        } catch {
        }
      });
    });
  }, Qi = function(u) {
    nu(u), u.normalize();
    const y = Zs(u, !0);
    let E = null, L = y.nextNode();
    for (; L; ) {
      let Y = L.data;
      if (Ue(Jl, Y) && (Y = Ts(Y, Jl, ""), L.data = Y), Ue(Zl, Y) && (Y = Js(Y), L.data = Y), Y && X(L) === Ie.text) {
        if (E) {
          const Q = E.data, te = Q[Q.length - 1] + Y[0];
          Ue(Zl, te) && (E.data = Js(Q + Y[0]));
        }
        E = L;
      }
      L = y.nextNode();
    }
  }, Qs = function(u) {
    const y = z ? z(u) : null;
    return typeof y != "string" || He(y) !== "form" ? !1 : typeof u.nodeName != "string" || typeof u.textContent != "string" || typeof u.removeChild != "function" || u.attributes !== M(u) || typeof u.removeAttribute != "function" || typeof u.removeAttributeNode != "function" || typeof u.getAttributeNode != "function" || typeof u.setAttribute != "function" || typeof u.namespaceURI != "string" || typeof u.insertBefore != "function" || typeof u.hasChildNodes != "function" || u.nodeType !== j(u) || u.childNodes !== v(u);
  }, Vo = function(u) {
    if (!j || typeof u != "object" || u === null) return null;
    try {
      const y = j(u);
      return typeof y == "number" ? y : null;
    } catch {
      return null;
    }
  }, Zn = function(u) {
    return Vo(u) === Ie.documentFragment;
  }, gs = function(u) {
    return Vo(u) !== null;
  };
  function Vt(U, u, y) {
    U.length !== 0 && ft(U, (E) => {
      E.call(t, u, y, ps);
    });
  }
  const su = function(u, y) {
    const E = !!wy[y], L = !!by[y];
    return !E && !L && !yy[y] || Oe(u) !== _e ? !1 : E ? u.hasChildNodes() : gs(u.firstElementChild) ? !0 : L && typeof u.textContent == "string" && Ue(Ir, u.textContent);
  }, iu = function(u, y, E, L) {
    return !!(je && E === Ie.element && !(y === "body" && m(u) === L) && u.hasChildNodes() && !gs(u.firstElementChild) && Ue(Ir, u.textContent) && Ue(Ir, u.innerHTML) || je && E === Ie.element && su(u, y) || E === Ie.processingInstruction || je && E === Ie.comment && Ue(hy, u.data));
  }, ei = function(u, y) {
    if (u instanceof RegExp) return Ue(u, y);
    if (u instanceof Function) {
      for (var E = arguments.length, L = new Array(E > 2 ? E - 2 : 0), Y = 2; Y < E; Y++) L[Y - 2] = arguments[Y];
      return !!u(y, ...L);
    }
    return !1;
  }, ru = function(u, y, E) {
    if (!J[y] && jo(y) && ei(K.tagNameCheck, y)) return !1;
    if (us && !sn[y] && !sn[ln(y)]) {
      const L = m(u), Y = v(u);
      if (Y && L && u !== E) {
        const Q = Y.length;
        for (let te = Q - 1; te >= 0; --te) L.insertBefore(Y[te], T(u));
      }
    }
    return Sn(u), !0;
  }, Uo = function(u, y, E, L) {
    return u.length === 0 ? y : y === E || y === L ? As(y) : y;
  }, ms = function(u, y) {
    return u === y || m(u) !== null ? !1 : (fs && hs(u), zo(u), !0);
  }, ou = function(u, y) {
    if (Jc(u), Vt(be.beforeSanitizeElements, u, null), ms(u, y)) return !0;
    if (Qs(u))
      return Sn(u), !0;
    const E = He(ge(u)), L = X(u);
    if (O = Uo(be.uponSanitizeElement, O, $, st), Vt(be.uponSanitizeElement, u, {
      tagName: E,
      allowedTags: O
    }), ms(u, y)) return !0;
    if (iu(u, E, L, y))
      return Sn(u), !0;
    if ((J[E] || !(le.tagCheck instanceof Function && le.tagCheck(E)) && !O[E]) && ru(u, E, y)) return !0;
    if (L === Ie.element && !jc(u) || (E === "noscript" || E === "noembed" || E === "noframes") && Ue(gy, u.innerHTML))
      return Sn(u), !0;
    if (ze && L === Ie.text) {
      const Y = u.textContent, Q = Js(Y);
      Y !== Q && (xs(t.removed, { element: u.cloneNode() }), u.textContent = Q);
    }
    return Vt(be.afterSanitizeElements, u, null), ms(u, y);
  }, Wo = function(u, y, E) {
    if (oe[y] || Ho(y, u) || Yn && (y === "id" || y === "name") && (E in n || E in Bc)) return !1;
    const L = H[y] || le.attributeCheck instanceof Function && le.attributeCheck(y, u);
    if (Ee && Ue(R, y) || he && Ue(F, y)) return !0;
    if (!L) return jo(u) && ei(K.tagNameCheck, u) && ei(K.attributeNameCheck, y, u) || y === "is" && K.allowCustomizedBuiltInElements && ei(K.tagNameCheck, E);
    if (q[y]) return !0;
    const Y = Ts(E, D, "");
    return Ue(V, Y) || (y === "src" || y === "xlink:href" || y === "href") && u !== "script" && Sr(E, "data:") === 0 && G[u] || Ne && !Ue(P, Y) ? !0 : !E;
  }, lu = me({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), jo = function(u) {
    return !lu[ln(u)] && Ue(B, u);
  }, au = function(u, y, E, L) {
    if (Ce && typeof d == "object" && typeof d.getAttributeType == "function" && !E) switch (d.getAttributeType(u, y)) {
      case "TrustedHTML":
        return We(L);
      case "TrustedScriptURL":
        return Je(L);
    }
    return L;
  }, cu = function(u, y, E, L) {
    try {
      return E ? u.setAttributeNS(E, y, L) : u.setAttribute(y, L), Qs(u) ? (Sn(u), !1) : !0;
    } catch {
      return Xn(y, u), !1;
    }
  }, Go = function(u, y) {
    return je && Ue(my, y) ? !0 : ln(u) === "attributename" && Sr(y, "href") !== -1;
  }, uu = function(u, y) {
    if (Vt(be.beforeSanitizeAttributes, u, null), ms(u, y)) return;
    const E = et(u);
    if (!E || Qs(u)) return;
    H = Uo(be.uponSanitizeAttribute, H, W, nn);
    const L = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: H,
      forceKeepAttr: void 0
    };
    let Y = E.length;
    const Q = He(ge(u));
    for (; Y--; ) {
      const te = E[Y];
      if (!te) continue;
      const Ae = te.name, rn = te.namespaceURI, Ut = te.value, Wt = He(Ae), Fn = Ut;
      let Qe = Ae === "value" ? Fn : Kb(Fn), lt = !1;
      if (L.attrName = Wt, L.attrValue = Qe, L.keepAttr = !0, L.forceKeepAttr = void 0, Vt(be.uponSanitizeAttribute, u, L), Qe = L.attrValue, kn && (Wt === "id" || Wt === "name") && Sr(Qe, Ks) !== 0 && (Xn(Ae, u, te), Qe = Ks + Qe, lt = !0), Go(Ae, Qe)) {
        Xn(Ae, u, te);
        continue;
      }
      if (!L.forceKeepAttr) {
        if (!L.keepAttr) {
          Xn(Ae, u, te);
          continue;
        }
        if (!nt && Ue(ea, Qe)) {
          Xn(Ae, u, te);
          continue;
        }
        if (ze && (Qe = Js(Qe)), !Wo(Q, Wt, Qe)) {
          Xn(Ae, u, te);
          continue;
        }
        Qe = au(Q, Wt, rn, Qe), Qe !== Fn && cu(u, Ae, rn, Qe) && lt && Bl(t.removed);
      }
    }
    Vt(be.afterSanitizeAttributes, u, null), ms(u, y);
  }, er = function(u, y) {
    ou(u, y), uu(u, y), Zn(u.content) && tr(u.content);
  }, tr = function(u) {
    let y = null;
    const E = Zs(u);
    for (Vt(be.beforeSanitizeShadowDOM, u, null); y = E.nextNode(); )
      if (Vt(be.uponSanitizeShadowNode, y, null), er(y, u), X(y) === Ie.element) {
        const L = A(y);
        Zn(L) && (nr(L), tr(L));
      }
    ze && Qi(u), Vt(be.afterSanitizeShadowDOM, u, null);
  }, nr = function(u) {
    const y = [{
      node: u,
      shadow: null
    }];
    for (; y.length > 0; ) {
      const E = y.pop();
      if (E.shadow) {
        tr(E.shadow);
        continue;
      }
      const L = E.node, Y = X(L) === Ie.element, Q = v(L);
      if (Q) for (let te = Q.length - 1; te >= 0; --te) y.push({
        node: Q[te],
        shadow: null
      });
      if (Y) {
        const te = z ? z(L) : null;
        if (typeof te == "string" && He(te) === "template") {
          const Ae = L.content;
          Zn(Ae) && y.push({
            node: Ae,
            shadow: null
          });
        }
      }
      if (Y) {
        const te = A(L);
        Zn(te) && y.push({
          node: null,
          shadow: te
        }, {
          node: te,
          shadow: null
        });
      }
    }
  }, fu = function(u) {
    let y = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, E = null, L = null, Y = null, Q = null;
    if (Bt = !u, Bt && (u = "<!-->"), typeof u != "string" && !gs(u) && (u = Jb(u), typeof u != "string"))
      throw Gt("dirty is not a string, aborting");
    if (!t.isSupported) return u;
    Ge ? (O = st, H = nn) : Xs(y), Ys = ps, t.removed = [];
    const te = fs && typeof u != "string" && gs(u);
    let Ae = [];
    const rn = Ct, Ut = Ht;
    if (te) {
      Qc(u), Ae = Xi(u);
      const lt = ge(u);
      if (typeof lt == "string") {
        const vs = He(lt);
        if (!O[vs] || J[vs])
          throw Zi(u, Ae), Gt("root node is forbidden and cannot be sanitized in-place");
      }
      if (Qs(u))
        throw Zi(u, Ae), Gt("root node is clobbered and cannot be sanitized in-place");
      Ct = _r(), Ht = jb();
    } else if (gs(u)) {
      E = Bo("<!---->");
      const lt = E.ownerDocument;
      L = lt.importNode(u, !0);
      const vs = L.nodeType === Ie.element && Oe(L) === _e;
      vs && lt.body && L.nodeName === "BODY" ? (lt.documentElement.replaceChild(L, lt.body), E = L) : vs && L.nodeName === "HTML" ? (lt.replaceChild(L, lt.documentElement), E = L) : E.appendChild(L), nr(E);
    } else {
      if (!_n && !ze && !Tt && u.indexOf("<") === -1) return ut(u);
      if (E = Bo(u), !E) return _n ? null : Pn ? tt : "";
    }
    E && wn && Sn(E.firstChild);
    const Wt = te ? u : E;
    let Fn = null;
    try {
      te && (Fn = Kc(Ae), nr(u));
      const lt = Zs(Wt);
      for (; Y = lt.nextNode(); ) er(Y, Wt);
      te && Xc(u, Ae);
    } catch (lt) {
      throw te && Zi(u, Ae), lt;
    } finally {
      Fn && qc(Fn), Ct = rn, Ht = Ut;
    }
    if (te) {
      if (Fo(u, Ae)) throw Gt("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return ze && Ji(u), u;
    }
    if (_n) {
      if (ze && Ji(E), Mn)
        for (Q = vt.call(E.ownerDocument); E.firstChild; ) Q.appendChild(E.firstChild);
      else Q = E;
      return (H.shadowroot || H.shadowrootmode) && (Q = tn.call(s, Q, !0)), Q;
    }
    ze && Qi(E);
    let Qe = Tt ? E.outerHTML : E.innerHTML;
    return Tt && O["!doctype"] && E.ownerDocument && E.ownerDocument.doctype && E.ownerDocument.doctype.name && Ue(fy, E.ownerDocument.doctype.name) && (Qe = "<!DOCTYPE " + E.ownerDocument.doctype.name + `>
` + Qe), ut(Qe);
  };
  return t.sanitize = function(U) {
    let u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const y = Ys, E = O, L = H, Y = t.removed;
    Ys = null;
    try {
      return fu(U, u);
    } finally {
      Ys = y, y && (Ge || Xs(y), O = E, H = L, t.removed = Y);
    }
  }, t.setConfig = function() {
    let U = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    Xs(U), Ge = !0, st = O, nn = H;
  }, t.clearConfig = function() {
    ps = null, Ge = !1, st = null, nn = null, Ce = de, tt = "";
  }, t.isValidAttribute = function(U, u, y) {
    ps || Xs({});
    const E = He(U), L = He(u);
    return typeof y == "string" && (Go(u, y) || !nt && Ue(ea, y)) ? !1 : Wo(E, L, y);
  }, t.addHook = function(U, u) {
    typeof u == "function" && at(be, U) && xs(be[U], u);
  }, t.removeHook = function(U, u) {
    if (at(be, U)) {
      if (u !== void 0) {
        const y = Vb(be[U], u);
        return y === -1 ? void 0 : Ub(be[U], y, 1)[0];
      }
      return Bl(be[U]);
    }
  }, t.removeHooks = function(U) {
    at(be, U) && (be[U] = []);
  }, t.removeAllHooks = function() {
    be = ta();
  }, t;
}
var na = Nc();
const xy = 24e3;
async function Sy() {
  const e = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
  e && await e;
}
function Ty() {
  return window.__TAURITAVERN__?.api ?? null;
}
function sa() {
  try {
    return window.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}
function Cy(e) {
  const t = String(e ?? "");
  return /Not found|os error 2|ENOENT|cannot find the file|找不到指定的文件/i.test(t);
}
function Ey(e) {
  const t = String(e ?? "");
  return /is a directory|EISDIR/i.test(t);
}
const ia = {
  USE_PROFILES: { html: !0 },
  FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form", "input", "textarea", "button", "meta", "link", "base"],
  FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover", "onfocus", "onblur", "srcdoc"],
  ADD_ATTR: ["data-ttpr-href", "data-ttpr-heading-id", "target", "rel"]
};
function Lr(e) {
  return e ? typeof window < "u" && window.DOMPurify?.sanitize ? window.DOMPurify.sanitize(e, ia) : typeof na?.sanitize == "function" ? na.sanitize(e, ia) : zc(e) : "";
}
function zc(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function Ay(e) {
  const t = () => Ty();
  function n() {
    const T = t();
    return !!(T?.agent?.readWorkspaceFile && T?.chat?.current?.handle);
  }
  async function s() {
    const T = t();
    if (!T?.chat?.current)
      return { chatRef: null, stableChatId: null, handle: null };
    let v = null, m = null;
    try {
      v = T.chat.current.ref?.() ?? null;
    } catch {
      v = null;
    }
    try {
      m = T.chat.current.handle?.() ?? (v && T.chat.open ? T.chat.open(v) : null);
    } catch {
      m = null;
    }
    if (!m)
      return { chatRef: v, stableChatId: null, handle: null };
    let A = null;
    try {
      A = await m.stableId();
    } catch {
      A = null;
    }
    return { chatRef: v, stableChatId: A, handle: m };
  }
  async function i(T, v) {
    return await T.history.tail({ limit: v });
  }
  async function r(T, v, m) {
    return await T.history.before(v, { limit: m });
  }
  async function o(T, v) {
    const m = t();
    if (!m?.agent?.readWorkspaceFile)
      throw new Error("api.agent.readWorkspaceFile is unavailable");
    try {
      return await m.agent.readWorkspaceFile({ runId: T, path: v });
    } catch (A) {
      if (Cy(A))
        return null;
      throw A;
    }
  }
  async function l(T, v = 16) {
    const m = t();
    if (!m?.agent?.readEvents)
      return [];
    const A = [];
    let M = 0;
    for (let j = 0; j < v; j++) {
      const Z = (await m.agent.readEvents({ runId: T, afterSeq: M, limit: 500 }))?.events ?? [];
      if (Z.length === 0) break;
      A.push(...Z);
      const X = Z[Z.length - 1]?.seq;
      if (typeof X != "number" || X <= M || Z.length < 500)
        break;
      M = X;
    }
    return A;
  }
  async function a(T) {
    const v = t();
    return v?.agent?.listRuns ? (await v.agent.listRuns({
      chatRef: T.chatRef,
      stableChatId: T.stableChatId,
      statuses: T.statuses,
      limit: T.limit ?? 50
    }))?.runs ?? [] : [];
  }
  function c(T, v) {
    const m = t();
    if (!m?.agent?.subscribe)
      return null;
    try {
      return m.agent.subscribe(T, v, {
        onError: () => {
        }
      });
    } catch {
      return null;
    }
  }
  function f(T) {
    const v = sa();
    if (typeof v?.messageFormatting == "function") {
      const m = v.messageFormatting(T, v.name2 || "Character", !1, !1, !1);
      if (m)
        return Lr(m);
    }
    return Lr(`<pre>${zc(T)}</pre>`);
  }
  function d(T, v) {
    if (!v || T.length > xy)
      return null;
    const m = typeof window < "u" ? window.hljs : void 0;
    if (!m?.highlight || !m?.getLanguage)
      return null;
    const A = v.trim().toLowerCase();
    if (!A || !m.getLanguage(A))
      return null;
    try {
      return m.highlight(T, { language: A, ignoreIllegals: !0 }).value;
    } catch {
      return null;
    }
  }
  function h(T) {
    const v = sa(), m = v?.eventSource, A = v?.eventTypes ?? {};
    if (!m?.on)
      return () => {
      };
    const M = [], j = (z, Z) => {
      if (!z || !Z) return;
      const X = () => Z();
      m.on?.(z, X), M.push([z, X]);
    };
    return j(A.CHAT_CHANGED ?? "chat_id_changed", T.onChatChanged), j(A.GENERATION_STARTED ?? "generation_started", T.onGenerationStarted), j(A.GENERATION_ENDED ?? "generation_ended", T.onGenerationEnded), j(A.GENERATION_STOPPED ?? "generation_stopped", T.onGenerationEnded), j(A.MESSAGE_RECEIVED ?? "message_received", T.onMessageUpdated), j(A.MESSAGE_SWIPED ?? "message_swiped", T.onMessageUpdated), j(A.MESSAGE_DELETED ?? "message_deleted", T.onMessageUpdated), j(A.MESSAGE_UPDATED ?? "message_updated", T.onMessageUpdated), () => {
      for (const [z, Z] of M)
        m.off?.(z, Z), m.removeListener?.(z, Z);
    };
  }
  function w() {
    const T = t();
    try {
      const v = T?.layout?.snapshot?.();
      if (v?.viewport?.width && v?.viewport?.height)
        return { width: v.viewport.width, height: v.viewport.height };
    } catch {
    }
    return typeof window < "u" ? { width: window.innerWidth, height: window.innerHeight } : { width: 1280, height: 800 };
  }
  async function _(T) {
    const v = t();
    if (v?.layout?.subscribe)
      try {
        const A = await v.layout.subscribe((M) => {
          M?.viewport?.width && M?.viewport?.height && T({ width: M.viewport.width, height: M.viewport.height });
        });
        return () => {
          A();
        };
      } catch {
      }
    const m = () => T(w());
    return window.addEventListener("resize", m), T(w()), () => {
      window.removeEventListener("resize", m);
    };
  }
  function k() {
    return t()?.extension?.store ?? null;
  }
  return {
    isAvailable: n,
    getCurrentChatKey: s,
    readHistoryTail: i,
    readHistoryBefore: r,
    readWorkspaceFile: o,
    readAllRunEvents: l,
    listRuns: a,
    subscribeRun: c,
    formatLegacyMarkdown: f,
    sanitizeHtml: Lr,
    highlightCode: d,
    subscribeHostEvents: h,
    getViewport: w,
    subscribeViewport: _,
    getExtensionStore: k
  };
}
class fi {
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
  clear() {
    this.map.clear();
  }
  get size() {
    return this.map.size;
  }
}
const ra = [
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
], $r = 24, Iy = 5;
function Ry(e, t) {
  return t ? `stable:${t}` : e ? e.kind === "group" ? `group:${e.chatId}` : `char:${e.characterId}:${e.fileName}` : "none";
}
function Ly(e, t) {
  const n = /* @__PURE__ */ ae(!1), s = /* @__PURE__ */ ae(e.isAvailable()), i = /* @__PURE__ */ ae(!1), r = /* @__PURE__ */ ae(!1), o = /* @__PURE__ */ ae(!1), l = /* @__PURE__ */ ae(!1), a = /* @__PURE__ */ ae(!1), c = /* @__PURE__ */ ae(!1), f = /* @__PURE__ */ ae(null), d = /* @__PURE__ */ ae(null), h = /* @__PURE__ */ ae("rendered"), w = /* @__PURE__ */ ae(t.state.defaultDiffLayout), _ = /* @__PURE__ */ ae("content"), k = /* @__PURE__ */ ae(t.state.showChangedFilesOnly), T = /* @__PURE__ */ ae(t.state.showToc && e.getViewport().width > 1060), v = /* @__PURE__ */ Nn([]), m = /* @__PURE__ */ ae(null), A = /* @__PURE__ */ ae(null), M = /* @__PURE__ */ ae(null), j = /* @__PURE__ */ ae(null), z = /* @__PURE__ */ Nn(null), Z = /* @__PURE__ */ Nn(null), X = /* @__PURE__ */ Nn(null), ge = /* @__PURE__ */ Nn(null), rt = /* @__PURE__ */ ae(!1), Oe = /* @__PURE__ */ ae(null), et = /* @__PURE__ */ Nn({ path: "", status: "idle" }), Ce = /* @__PURE__ */ Nn({
    status: "idle",
    baseFile: null,
    targetFile: null,
    result: null
  }), tt = new fi(80), de = new fi(120), pe = new fi(40), se = new fi(160), Be = /* @__PURE__ */ new Set();
  let We = "", ut = null, Je = null, Fe = 0, mt = 0, It = null, $n = null, vt = null, bt = null;
  const tn = ke(() => _o(v.value)), be = ke(() => {
    const G = [];
    for (const N of v.value)
      for (const q of N.swipes)
        G.push(q);
    return G;
  }), Rt = ke(() => es(v.value, m.value)), g = ke(() => {
    const G = Rt.value;
    return G ? ai(G, v.value, tn.value) : null;
  }), b = ke(() => es(v.value, M.value)), R = ke(() => es(v.value, j.value)), F = ke(() => v.value.some((G) => G.hasColdSwipes)), P = ke(() => {
    if (h.value === "diff" && Z.value && X.value) {
      const N = /* @__PURE__ */ new Map(), q = [];
      for (const ie of Z.value.files)
        !ie.deletedInTarget && !N.has(ie.path) && (N.set(ie.path, ie), q.push(ie));
      for (const ie of X.value.files)
        !ie.deletedInTarget && !N.has(ie.path) && (N.set(ie.path, ie), q.push(ie));
      return Dl(q, ge.value ?? void 0, k.value);
    }
    const G = z.value;
    return G ? Dl(G.files, void 0, k.value) : [];
  });
  function D(G) {
    d.value = G, vt !== null && clearTimeout(vt), vt = setTimeout(() => {
      d.value = null, vt = null;
    }, 3200);
  }
  function B() {
    if (It) {
      try {
        It();
      } catch {
      }
      It = null, $n = null;
    }
  }
  function V() {
    B(), tt.clear(), de.clear(), pe.clear(), se.clear(), Be.clear(), Je = null, l.value = !1, v.value = [], m.value = null, A.value = null, M.value = null, j.value = null, z.value = null, Z.value = null, X.value = null, ge.value = null, Oe.value = null, et.value = { path: "", status: "idle" }, Ce.value = { status: "idle", baseFile: null, targetFile: null, result: null }, c.value = !1, f.value = null;
  }
  async function O(G) {
    const N = tt.get(G);
    if (N) return N;
    const q = await e.readAllRunEvents(G);
    return tt.set(G, q), q;
  }
  async function $(G, N) {
    const q = `${G}::${N}`;
    if (de.has(q))
      return de.get(q) ?? null;
    const ie = await e.readWorkspaceFile(G, N);
    return de.set(q, ie), ie;
  }
  async function H(G) {
    const N = [...Be].sort().join("|"), q = `${G.id}::${N}`, ie = pe.get(q);
    if (ie) return ie;
    const re = await Ag(
      G,
      v.value,
      {
        getRunEvents: O,
        readWorkspaceFile: $
      },
      [...Be]
    ), Se = yt(re);
    return pe.set(q, Se), Se;
  }
  async function W(G, N) {
    const q = ++mt;
    if (Oe.value = N, z.value?.byPath.get(N)?.deletedInTarget) {
      et.value = { path: N, status: "deleted" };
      return;
    }
    et.value = { path: N, status: "loading" };
    try {
      const re = await $(G.runId, N);
      if (q !== mt) return;
      if (!re) {
        et.value = { path: N, status: "missing" };
        return;
      }
      const Se = yt(Fg(N, re.text));
      et.value = yt({
        path: N,
        status: "ready",
        file: yt(re),
        document: Se
      });
    } catch (re) {
      if (q !== mt) return;
      Ey(re) ? et.value = { path: N, status: "directory" } : et.value = {
        path: N,
        status: "error",
        errorMessage: re instanceof Error ? re.message : String(re)
      };
    }
  }
  async function K(G = !1) {
    const N = ++mt, q = b.value, ie = R.value, re = Oe.value;
    if (!q || !ie || q.id === ie.id) {
      Ce.value = { status: "need_pair", baseFile: null, targetFile: null, result: null };
      return;
    }
    if (!re) {
      Ce.value = { status: "idle", baseFile: null, targetFile: null, result: null };
      return;
    }
    Ce.value = { status: "loading", baseFile: null, targetFile: null, result: null };
    try {
      const Se = Z.value, _e = X.value, Ve = Se?.byPath.get(re), Bt = _e?.byPath.get(re), On = !!(Se && (!Se.mayBeIncomplete && !Ve || Ve?.deletedInTarget)), ds = !!(_e && (!_e.mayBeIncomplete && !Bt || Bt?.deletedInTarget)), [Ze, ot] = await Promise.all([
        On ? Promise.resolve(null) : $(q.runId, re),
        ds ? Promise.resolve(null) : $(ie.runId, re)
      ]);
      if (N !== mt) return;
      if (!Ze && !ot) {
        Ce.value = { status: "both_missing", baseFile: null, targetFile: null, result: null };
        return;
      }
      if (ge.value) {
        const $t = new Map(ge.value);
        !Ze && ot ? $t.set(re, "added") : Ze && !ot ? $t.set(re, "deleted") : Ze && ot && $t.set(re, Ze.sha256 === ot.sha256 ? "unchanged" : "modified"), ge.value = yt($t);
      }
      const Lt = yt(
        Vp(Ze?.text ?? "", ot?.text ?? "", { force: G })
      );
      Ce.value = yt({
        status: "ready",
        baseFile: Ze ? yt(Ze) : null,
        targetFile: ot ? yt(ot) : null,
        result: Lt
      });
    } catch (Se) {
      if (N !== mt) return;
      Ce.value = {
        status: "error",
        errorMessage: Se instanceof Error ? Se.message : String(Se),
        baseFile: null,
        targetFile: null,
        result: null
      };
    }
  }
  async function J() {
    const G = b.value, N = R.value;
    if (!G || !N) {
      Z.value = null, X.value = null, ge.value = null;
      return;
    }
    rt.value = !0;
    try {
      const [q, ie] = await Promise.all([
        H(G),
        H(N)
      ]);
      Z.value = q, X.value = ie;
      const re = Ig(q, ie), Se = /* @__PURE__ */ new Map();
      for (const Ve of re)
        Se.set(Ve.path, Ve.status);
      ge.value = yt(Se);
      const _e = new Set(re.map((Ve) => Ve.path));
      if (!Oe.value || !_e.has(Oe.value)) {
        const Ve = re.find((Bt) => Bt.status !== "unchanged");
        Oe.value = Ve?.path ?? yr(ie.files) ?? re[0]?.path ?? null;
      }
    } finally {
      rt.value = !1;
    }
  }
  async function oe(G) {
    const N = es(v.value, G);
    if (N) {
      if (m.value = N.id, N.id === A.value && (c.value = !1), h.value === "diff") {
        if (j.value = N.id, M.value === N.id) {
          const q = ai(N, v.value, tn.value);
          M.value = q?.id ?? null;
        }
        await J(), await K(!1);
        return;
      }
      rt.value = !0;
      try {
        const q = await H(N);
        z.value = q;
        const ie = yr(q.files, Oe.value);
        ie ? await W(N, ie) : (Oe.value = null, et.value = { path: "", status: "idle" });
      } finally {
        rt.value = !1;
      }
    }
  }
  async function le(G) {
    if (Oe.value = G, _.value = "content", h.value === "diff") {
      await K(!1);
      return;
    }
    const N = Rt.value;
    N && await W(N, G);
  }
  async function he(G) {
    const N = h.value;
    if (h.value = G, G === "diff") {
      if (!j.value && m.value && (j.value = m.value), !M.value && R.value) {
        const q = ai(R.value, v.value, tn.value);
        if (q)
          M.value = q.id;
        else {
          const ie = be.value.find((re) => re.id !== j.value);
          M.value = ie?.id ?? null;
        }
      }
      await J(), await K(!1);
    } else if (N === "diff") {
      const q = Rt.value ?? R.value;
      if (q) {
        m.value = q.id;
        const ie = await H(q);
        z.value = ie;
        const re = yr(ie.files, Oe.value);
        re && await W(q, re);
      }
    }
  }
  function Ee(G) {
    w.value = G, t.update({ defaultDiffLayout: G });
  }
  function Ne(G) {
    k.value = G, t.update({ showChangedFilesOnly: G });
  }
  function nt() {
    T.value = !T.value, t.update({ showToc: T.value });
  }
  async function ze(G) {
    const N = es(v.value, G ?? m.value);
    if (!N) return;
    m.value = N.id, j.value = N.id;
    const q = ai(N, v.value, tn.value);
    if (q)
      M.value = q.id;
    else {
      const ie = v.value.find((re) => re.messageIndex < N.messageIndex && re.activeVersion);
      M.value = ie?.activeVersion?.id ?? null;
    }
    h.value = "diff", await J(), await K(!1);
  }
  async function je(G, N) {
    M.value = G, j.value = N, N && (m.value = N), h.value !== "diff" && (h.value = "diff"), await J(), await K(!1);
  }
  async function Tt() {
    await je(j.value, M.value);
  }
  async function Ge() {
    await he("rendered");
  }
  async function st() {
    await K(!0);
  }
  async function nn(G) {
    const N = bn(G);
    if (!N) return !1;
    if (Be.add(N), h.value === "diff")
      return await J(), Oe.value = N, await K(!1), _.value = "content", !0;
    const q = Rt.value;
    if (!q) return !1;
    rt.value = !0;
    try {
      z.value = await H(q);
    } finally {
      rt.value = !1;
    }
    return await le(N), !0;
  }
  async function wn(G) {
    const N = bn(G);
    if (!N) return !1;
    const q = Rt.value;
    return !q || !await $(q.runId, N).catch(() => null) ? !1 : (z.value?.byPath.has(N) || (Be.add(N), z.value = await H(q)), await le(N), !0);
  }
  function _n(G) {
    const N = et.value;
    if (N.status !== "ready" || !N.document || !N.file) return "";
    const q = N.document.chunks[G];
    if (!q) return "";
    const ie = N.document.isMarkdown ? t.state.markdownRenderer : "plain", re = `${N.file.sha256 || N.path}::${N.path}::${ie}::${G}`, Se = se.get(re);
    if (Se !== void 0) return Se;
    let _e = "";
    return N.document.isMarkdown ? t.state.markdownRenderer === "legacy" ? _e = e.formatLegacyMarkdown(q.text) : _e = Ng(q.text, {
      currentFilePath: N.path,
      headingIds: q.headingIds,
      sanitizeHtml: e.sanitizeHtml,
      highlightCode: e.highlightCode
    }) : _e = zg(
      q.text,
      N.document.language,
      e.sanitizeHtml,
      e.highlightCode
    ), se.set(re, _e), _e;
  }
  function Mn(G) {
    $n !== G && (B(), $n = G, It = e.subscribeRun(G, (N) => {
      (N.type === "run_completed" || N.type === "persistent_state_metadata_updated" || N.type === "run_failed" || N.type === "run_cancelled" || N.type === "run_partial_success") && (B(), Pn());
    }));
  }
  function Pn() {
    bt !== null && clearTimeout(bt), bt = setTimeout(() => {
      bt = null, n.value ? kn({ jumpToLatest: !1 }) : Yn();
    }, 350);
  }
  async function Yn() {
    if (e.isAvailable())
      try {
        const { chatRef: G, stableChatId: N } = await e.getCurrentChatKey();
        if (!G && !N) {
          a.value = !1;
          return;
        }
        const q = await e.listRuns({
          chatRef: G ?? void 0,
          stableChatId: N ?? void 0,
          statuses: ra,
          limit: 3
        });
        a.value = q.length > 0, q[0] ? Mn(q[0].runId) : B();
      } catch {
      }
  }
  async function kn(G) {
    const N = ++Fe;
    if (s.value = e.isAvailable(), !s.value) {
      i.value = !1;
      return;
    }
    r.value = !0, f.value = null;
    try {
      const { chatRef: q, stableChatId: ie, handle: re } = await e.getCurrentChatKey();
      if (N !== Fe) return;
      if (!re) {
        i.value = !1, We = "", ut = null, V();
        return;
      }
      i.value = !0, ut = re;
      const Se = Ry(q, ie), _e = Se === We && We !== "", Ve = _e ? A.value : null, Bt = _e && h.value !== "diff" && !!(Ve && m.value === Ve);
      _e || (We = Se, V());
      let On = /* @__PURE__ */ new Set();
      try {
        const Mt = await e.listRuns({
          chatRef: q ?? void 0,
          stableChatId: ie ?? void 0,
          statuses: ra,
          limit: 5
        });
        On = new Set(Mt.map((Ki) => Ki.runId)), a.value = Mt.length > 0, Mt[0] ? Mn(Mt[0].runId) : B();
      } catch {
        a.value = !1;
      }
      const ds = t.state.defaultFloorLimit;
      let Ze = _e ? v.value : [], ot = await e.readHistoryTail(re, $r);
      if (N !== Fe) return;
      Ze = vr(Ze, mr(ot.messages, ot.startIndex));
      let Lt = ot, $t = 1;
      for (; Ze.length < ds && Lt.hasMoreBefore && $t < Iy; ) {
        if (Lt = await e.readHistoryBefore(re, Lt, $r), N !== Fe) return;
        Ze = vr(
          Ze,
          mr(Lt.messages, Lt.startIndex)
        ), $t++;
      }
      (!Je || Lt.startIndex < Je.startIndex) && (Je = Lt), l.value = !!Je?.hasMoreBefore, v.value = yt(Ze);
      const Dn = Fd(Ze, On);
      if (A.value = Dn?.id ?? null, !Dn) {
        m.value = null, z.value = null, et.value = { path: "", status: "idle" };
        return;
      }
      const Gi = !!(_e && Ve && Dn.id !== Ve);
      G?.jumpToLatest || !m.value || !es(Ze, m.value) ? (c.value = !1, await oe(Dn.id)) : Gi ? Bt ? (c.value = !1, await oe(Dn.id)) : c.value = !0 : h.value === "diff" ? (await J(), await K(!1)) : Rt.value && !z.value && await oe(Rt.value.id);
    } catch (q) {
      if (N !== Fe) return;
      f.value = q instanceof Error ? q.message : String(q);
    } finally {
      N === Fe && (r.value = !1);
    }
  }
  async function Ks() {
    if (!(o.value || !ut || !Je?.hasMoreBefore)) {
      o.value = !0;
      try {
        let G = Je, N = 0, q = v.value;
        for (let ie = 0; ie < 3 && G.hasMoreBefore && N < 5; ie++) {
          G = await e.readHistoryBefore(ut, G, $r);
          const re = mr(G.messages, G.startIndex), Se = q.length;
          q = vr(q, re), N += q.length - Se;
        }
        Je = G, l.value = !!G.hasMoreBefore, v.value = yt(q);
      } catch (G) {
        f.value = G instanceof Error ? G.message : String(G);
      } finally {
        o.value = !1;
      }
    }
  }
  async function us() {
    c.value = !1, h.value === "diff" && (h.value = "rendered"), A.value ? await oe(A.value) : await kn({ jumpToLatest: !0 });
  }
  function fs() {
    c.value = !1;
  }
  async function Ct() {
    n.value = !0, await kn();
  }
  function Ht() {
    n.value = !1;
  }
  async function xn() {
    n.value ? Ht() : await Ct();
  }
  const sn = e.subscribeHostEvents({
    onChatChanged: () => {
      We = "", V(), n.value ? kn({ jumpToLatest: !0 }) : Yn();
    },
    onGenerationStarted: () => {
      a.value = !0, Yn();
    },
    onGenerationEnded: () => {
      Pn();
    },
    onMessageUpdated: () => {
      Pn();
    }
  });
  function qs() {
    sn(), B(), vt !== null && clearTimeout(vt), bt !== null && clearTimeout(bt), V();
  }
  return {
    isOpen: n,
    hostAvailable: s,
    hasChat: i,
    loading: r,
    loadingEarlier: o,
    hasMoreHistory: l,
    isAgentRunning: a,
    hasNewVersionNotice: c,
    globalError: f,
    toastMessage: d,
    viewMode: h,
    diffLayout: w,
    mobileTab: _,
    onlyChangedFiles: k,
    showToc: T,
    floors: v,
    allVersions: be,
    selectedVersionId: m,
    selectedVersion: Rt,
    selectedParentVersion: g,
    latestStableVersionId: A,
    hasColdSwipesAny: F,
    compareBaseId: M,
    compareTargetId: j,
    compareBaseVersion: b,
    compareTargetVersion: R,
    currentManifest: z,
    manifestLoading: rt,
    fileTree: P,
    selectedFilePath: Oe,
    activeFile: et,
    diffState: Ce,
    open: Ct,
    close: Ht,
    toggle: xn,
    refresh: kn,
    loadEarlierFloors: Ks,
    selectVersion: oe,
    selectFile: le,
    setViewMode: he,
    setDiffLayout: Ee,
    setOnlyChangedFiles: Ne,
    toggleToc: nt,
    compareWithParent: ze,
    setComparePair: je,
    swapCompareVersions: Tt,
    exitCompareMode: Ge,
    forceComputeDiff: st,
    openManualPath: nn,
    navigateInternalLink: wn,
    switchToLatestVersion: us,
    dismissNewVersionNotice: fs,
    renderChunkHtml: _n,
    showToast: D,
    dispose: qs
  };
}
const oa = "tt-persist-reader-root", la = "tt-persist-reader-settings-root", aa = "tt-persist-reader-wand-item";
let Ns = null, Yr = null, is = null, Xr = null, Zr = null, Jr = null, Qr = null, eo = null;
function $y() {
  return document.readyState !== "loading" ? Promise.resolve() : new Promise((e) => {
    document.addEventListener("DOMContentLoaded", () => e(), { once: !0 });
  });
}
function My(e, t) {
  const n = document.getElementById("extensionsMenu");
  if (!n) return !1;
  document.getElementById(aa)?.remove();
  const s = document.createElement("div");
  s.id = aa, s.className = "list-group-item flex-container flexGap5 interactable", s.setAttribute("role", "button"), s.setAttribute("tabindex", "0");
  const i = document.createElement("div");
  i.className = "fa-fw fa-solid fa-book-open extensionsMenuExtensionButton";
  const r = document.createElement("span");
  r.textContent = t.t("app.menuLabel"), s.append(i, r);
  const o = () => {
    const l = document.getElementById("extensionsMenuButton");
    n.style.display !== "none" && l && getComputedStyle(n).display !== "none" && l.click(), e.open();
  };
  return s.addEventListener("click", o), s.addEventListener("keydown", (l) => {
    (l.key === "Enter" || l.key === " ") && (l.preventDefault(), o());
  }), n.appendChild(s), Zr = s, !0;
}
function Py(e, t, n) {
  if (is) return !0;
  const s = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
  if (!s) return !1;
  document.getElementById(la)?.remove();
  const i = document.createElement("div");
  return i.id = la, i.className = "extension_container", s.appendChild(i), Xr = i, is = vc(Ob, {
    controller: e,
    settings: t
  }), is.provide(wo, n), is.mount(i), !0;
}
function ca(e, t = 15e3) {
  if (e()) return null;
  const n = new MutationObserver(() => {
    e() && n.disconnect();
  });
  return n.observe(document.body, { childList: !0, subtree: !0 }), setTimeout(() => n.disconnect(), t), n;
}
function Oy() {
  Jr?.disconnect(), Jr = null, Qr?.disconnect(), Qr = null, Zr?.remove(), Zr = null, is?.unmount(), is = null, Xr?.remove(), Xr = null, Ns?.unmount(), Ns = null, Yr?.remove(), Yr = null, eo?.dispose(), eo = null;
}
async function Dy() {
  await $y(), await Sy();
  const e = Ay(), t = Ud(() => e.getExtensionStore());
  await t.load();
  const n = yc(), s = Ly(e, t);
  eo = s, document.getElementById(oa)?.remove();
  const i = document.createElement("div");
  i.id = oa, document.body.appendChild(i), Yr = i, Ns = vc(ib, {
    controller: s,
    settings: t,
    host: e
  }), Ns.provide(wo, n), Ns.mount(i), Jr = ca(() => My(s, n)), Qr = ca(() => Py(s, t, n)), window.__TT_PERSIST_READER__ = {
    open: () => s.open(),
    close: () => s.close(),
    toggle: () => s.toggle()
  }, window.addEventListener("pagehide", Oy, { once: !0 });
}
Dy();
//# sourceMappingURL=index.js.map
