var Dl = Object.defineProperty;
var za = (e) => {
  throw TypeError(e);
};
var Ll = (e, t, r) => t in e ? Dl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var ge = (e, t, r) => Ll(e, typeof t != "symbol" ? t + "" : t, r), Pn = (e, t, r) => t.has(e) || za("Cannot " + r);
var _ = (e, t, r) => (Pn(e, t, "read from private field"), r ? r.call(e) : t.get(e)), U = (e, t, r) => t.has(e) ? za("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), ve = (e, t, r, n) => (Pn(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r), L = (e, t, r) => (Pn(e, t, "access private method"), r);
var Yt = Array.isArray, Rl = Array.prototype.indexOf, _r = Array.prototype.includes, bn = Array.from, as = Object.defineProperty, _t = Object.getOwnPropertyDescriptor, Il = Object.getOwnPropertyDescriptors, Ca = Object.prototype, Fl = Array.prototype, ss = Object.getPrototypeOf, Jn = Object.isExtensible, Jl = Object.prototype.hasOwnProperty;
const Gn = () => {
};
function Gl(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Bl() {
  var e, t, r = new Promise((n, a) => {
    e = n, t = a;
  });
  return { promise: r, resolve: e, reject: t };
}
const ee = 2, Ut = 4, Vl = 1 << 24, rt = 16, Ve = 32, Ge = 64, ls = 128, rn = 256, Be = 512, pe = 2048, Ne = 4096, Te = 8192, ke = 16384, zt = 32768, nn = 1 << 25, or = 65536, Bn = 1 << 17, Ir = 1 << 19, ye = 1 << 28, Ul = 1 << 20, Tr = 1 << 21, ur = 1 << 22, Ke = 1 << 23, Hl = 1 << 27, Qe = 1 << 26, kr = Symbol("$state"), is = Symbol("component"), Wr = Symbol("attributes"), Vn = Symbol("class"), Un = Symbol("style"), br = Symbol("text"), Yr = Symbol("form reset"), kd = Symbol("hmr anchor"), Wl = 1, Yl = 2, Kl = 16, Ql = 1, os = {}, qe = Symbol("uninitialized"), Zl = "http://www.w3.org/1999/xhtml";
function Xl(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function $l(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ei(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function us(e) {
  return e === this.v;
}
function ti(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ds(e) {
  return !ti(e, this.v);
}
function ri(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ni(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function ai(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function si(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function li(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ii(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function fs(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function oi(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ui(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function di(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function fi(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let dr = !1;
let fa = !1, It = [];
function vs() {
  var e = It;
  It = [], Gl(e);
}
function cs(e) {
  if (It.length === 0 && !jr) {
    var t = It;
    queueMicrotask(() => {
      t === It && vs();
    });
  }
  It.push(e);
}
function vi() {
  for (; It.length > 0; )
    vs();
}
const ci = -6145;
function Oe(e, t) {
  e.f = e.f & ci | t;
}
function Fr(e) {
  (e.f & Be) !== 0 || e.edges === null ? Oe(e, 0) : Oe(e, Ne);
}
let Le = null;
function an(e) {
  Le = e;
}
function At(e, t = !1, r) {
  Le = {
    p: Le,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      re
    ),
    l: null
  };
}
function Dt(e) {
  var t = (
    /** @type {ComponentContext} */
    Le
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r)
      Ls(n);
  }
  return t.i = !0, Le = t.p, _s(e);
}
function _s(e = {}) {
  return as(e, is, { value: !0 }), e;
}
function ps() {
  return !0;
}
let hs = null;
function _i(e, t, r, n) {
  var a = t.map(va);
  {
    n(a);
    return;
  }
}
function pi(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function va(e) {
  var t = ee | pe;
  return re !== null && (re.f |= Ir), {
    ctx: Le,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: us,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: (
      /** @type {V} */
      qe
    ),
    wv: 0,
    parent: re,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function Pe(e) {
  const t = /* @__PURE__ */ va(e);
  return Ks(t), t;
}
// @__NO_SIDE_EFFECTS__
function hi(e) {
  const t = /* @__PURE__ */ va(e);
  return t.equals = ds, t;
}
function mi(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      nt(
        /** @type {Effect} */
        t[r]
      );
  }
}
function ca(e) {
  var t = re, r = e.parent;
  if (!vt && r !== null && e.v !== qe && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ke | Te)) !== 0)
    return Xl(), Fr(e), e.v;
  Ct(r);
  try {
    return mi(e), rl(e);
  } finally {
    Ct(t);
  }
}
function sn(e) {
  if (ya(e)) {
    var t = ue == null ? void 0 : ue.records, r = t == null ? void 0 : t.get(e), n = r === void 0 ? null : el(e);
    if (r !== void 0 && ea(r.deps, r.dv, n)) {
      if (Wt(n)) return;
      t.delete(e), al(e, r);
    } else
      ca(e);
  }
}
function gi(e) {
  var t;
  if (e.effects !== null)
    for (const r of e.effects)
      (r.teardown || (r.f & Hl) !== 0) && ((t = r.teardown) == null || t.call(r), r.fn !== null && (r.teardown = Gn), ka(r), ma(r));
}
function ms(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && zr(t);
}
let Ht = null, Zt = null, $ = null, Vr = null, Z = null;
function Hn(e) {
  Z = e;
}
function ln(e) {
  var t = Z = {
    reverted_values: new Map(Z == null ? void 0 : Z.reverted_values),
    derived_cache: null,
    parent: Z
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function _a(e, t) {
  var s;
  for (var r = Z; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var a = n.get(e);
      if (a === void 0 || a.v === wr(e)) continue;
      n.set(t, {
        v: t.v,
        wv: xa(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), (s = r.derived_cache) == null || s.clear();
  }
}
let je = null;
function wr(e) {
  return e.v;
}
let ue = null, Wn = null;
var bi = /* @__PURE__ */ new Set();
let jr = !1, Sr = null, Kr = null;
var Aa = 0, Qr = 0;
function pa() {
  return ++Qr;
}
let wi = 1, Tn = null, xi = 0;
const Yn = [], on = [];
function yi(e) {
  for (let t = on.length - 1; t >= 0; t--)
    e.wv >= on[t] && Yn[t].push(e);
}
var Cr, Ar, St, st, er, $e, Ce, pt, ht, ia, oa, M, gs, Zr, bs, ws, xs, ki, ys, ks, js, Kn, Xr, ct, ji, Qn, $r, Zn, Si, xr;
const pn = class pn {
  constructor() {
    U(this, M);
    ge(this, "id", wi++);
    /** True as soon as `#process` was called */
    ge(this, "started", !1);
    ge(this, "linked", !0);
    /** @type {Batch | null} */
    ge(this, "prev", null);
    /** @type {Batch | null} */
    ge(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>> | null} */
    ge(this, "async_deriveds", null);
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    ge(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    ge(this, "previous", /* @__PURE__ */ new Map());
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    ge(this, "records", null);
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    ge(this, "folded", []);
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    U(this, Cr, null);
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    U(this, Ar, null);
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number> | null}
     */
    U(this, St, null);
    /**
     * Effects whose async work settled, waiting to be removed from `#pending`
     * when this batch starts processing (so another batch flushing first doesn't
     * treat this batch's boundary work as rendered before it flushes)
     * @type {Effect[]}
     */
    U(this, st, []);
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    U(this, er, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number> | null}
     */
    U(this, $e, null);
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * stamps ancestor branches/roots with the pass's `traversal_version` (see `#resolve`) —
     * is deferred until the batch is processed.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    U(this, Ce, []);
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect> | null}
     */
    U(this, pt, null);
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect> | null}
     */
    U(this, ht, null);
    ge(this, "is_fork", !1);
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    ge(this, "merged", null);
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch> | null}
     */
    ge(this, "merge_requests", null);
    U(this, ia, !1);
    U(this, oa, !1);
    Zt === null ? Ht = Zt = this : (Zt.next = this, this.prev = Zt), Zt = this;
  }
  /**
   * Whether `effect` is inside a branch that this batch skips, i.e. doesn't exist in its view of the world
   * @param {Effect} effect
   */
  is_skipped(t) {
    for (var r = (
      /** @type {Effect | null} */
      t
    ); r !== null; r = r.parent)
      if (L(this, M, Zr).call(this, r)) return !0;
    return !1;
  }
  /**
   * Whether async work in `effect` holds up this batch — or, with `root`, the boundary whose content `root` is.
   * It doesn't if the effect is inside a branch that this batch skips (the branch is going to be destroyed),
   * or inside a boundary that is pending (which shows its pending snippet in the meantime).
   * Unlike a skipped branch, the content of a pending boundary does exist in the view of the batch: its
   * effects are still re-validated (see `#revalidate`), they just don't keep the batch from committing
   * @param {Effect} effect
   * @param {Effect | null} [root]
   */
  is_blocked_by(t, r = null) {
    return !1;
  }
  /**
   * Whether `root` (a boundary's `#main_effect`) exists and has no blocking pending async work in this batch's view
   * @param {Effect} root
   */
  is_boundary_ready(t) {
    return !0;
  }
  /**
   * @param {Effect} effect
   */
  skip_effect(t) {
    var r;
    (_(this, pt) ?? ve(this, pt, /* @__PURE__ */ new Set())).add(t), (r = _(this, ht)) == null || r.delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    var r, n;
    ((r = _(this, pt)) != null && r.delete(t) || !((n = _(this, ht)) != null && n.has(t)) && ((t.f & ye) !== 0 || dr)) && this.revalidate_branch(t), (_(this, ht) ?? ve(this, ht, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * Sync mode only (remove once non-async mode is removed)
   */
  get has_skipped_branches() {
    return _(this, pt) !== null && _(this, pt).size > 0;
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    (_(this, ht) ?? ve(this, ht, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & (ke | Te)) === 0 && !L(this, M, Zr).call(this, r) && ((n & (Ve | Ge | Bn)) === 0 && r.fn !== null && this.schedule(r, Ne), this.revalidate_branch(r));
    }
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values (and versions).
   * The source itself is only updated if this is its latest value, i.e. unless this
   * is a fork (whose writes only exist in its own view of the world) or a later batch
   * already wrote to it (e.g. because an async expression resolved in an earlier batch).
   * @param {Value} source
   * @param {any} value
   * @param {boolean} same whether the value equals the real one (it can, if this batch sees another one, see
   * `internal_set`) — in which case the source isn't updated, and the value gets the same version
   * @param {boolean} [error] whether the value is an error (thrown when read, see `runtime.js#get`)
   * @param {Effect[] | null} [updated_during_traversal]
   */
  capture(t, r, n, a = !1, s = null) {
    var d;
    var l = this.previous.get(t), i = Ni(this, t);
    l === void 0 && (l = i == null ? void 0 : i.previous.get(t), l === void 0 && (t.v !== qe || (t.f & (ee | ur)) === 0) && (l = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Ke) !== 0,
      assigned: (t.f & Qe) !== 0
    }), l !== void 0 && this.previous.set(t, l)), vt ? _a(t) : l !== void 0 && (Z == null || Z.reverted_values.set(t, l), (d = Z == null ? void 0 : Z.derived_cache) == null || d.clear());
    var h = {
      v: r,
      wv: n ? t.wv : xa(),
      e: a,
      // a write to a derived is an assignment
      assigned: (t.f & ee) !== 0,
      async: (t.f & ur) !== 0
    };
    this.current.set(t, h), Ur && (jt ?? (jt = /* @__PURE__ */ new Set())).add(t), n && wa(), !this.is_fork && i !== null && i.previous.set(t, h), !this.is_fork && !n && i === null && Oi(t, h), n || (Qr++, this.mark(t, pe, s));
  }
  deactivate() {
    $ = Vr = ue = null;
  }
  flush() {
    var t = ln(this.previous);
    try {
      L(this, M, ws).call(this), dr && bi.size > 0;
    } finally {
      Aa = 0, Wn = null, Sr = null, Kr = null, Z = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    L(this, M, Qn).call(this, _(this, Ar)), L(this, M, xr).call(this), (t = _(this, er)) == null || t.resolve();
  }
  /**
   * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
   * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
   */
  commit_writes() {
  }
  /**
   * @param {Effect} effect
   */
  increment(t) {
  }
  /**
   * @param {Effect} effect
   */
  decrement(t) {
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    (_(this, Cr) ?? ve(this, Cr, /* @__PURE__ */ new Map())).set(
      t,
      He != null && He.size ? He : null
    );
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    (_(this, Ar) ?? ve(this, Ar, /* @__PURE__ */ new Map())).set(
      t,
      He != null && He.size ? He : null
    );
  }
  settled() {
    return (_(this, er) ?? ve(this, er, Bl())).promise;
  }
  static ensure() {
    if ($ === null) {
      const t = $ = new pn();
      Vr === null && !jr && cs(() => {
        t.started || t.flush();
      });
    }
    return $;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    $ = this, ue = this, Tn !== this.id && (Tn = null);
  }
  /**
   * Run in this batch's view without changing the caller's read context.
   * The current batch is left intact, just as with `ensure()` — writes and newly
   * created effects still need to be flushed after returning to the caller.
   * @template T
   * @param {() => T} fn
   * @returns {T}
   */
  with_view(t) {
    return ue === this ? t() : Ci(() => (this.activate(), t()));
  }
  /**
   * The record of `reaction` in this batch's view of the world, i.e. that of this batch
   * or of the (earlier) batches whose changes it includes, if any
   * @param {Reaction} reaction
   * @returns {BatchRecord | undefined}
   */
  get_record(t) {
    var n;
    var r = (n = this.records) == null ? void 0 : n.get(t);
    return r;
  }
  /**
   * @param {Value} signal
   * @param {number} status should be DIRTY or MAYBE_DIRTY
   * @param {Effect[] | null} [updated_during_traversal]
   * @returns {void}
   */
  mark(t, r, n = null) {
    var a = t.reactions;
    if (a !== null)
      for (var s = a.length, l = 0; l < s; l++) {
        var i = a[l], h = i.f, d = (h & pe) === 0;
        if ((h & ee) !== 0) {
          d && Oe(i, r);
          var o = (
            /** @type {Derived} */
            i
          );
          o.mv !== Qr && (o.mv = Qr, this.mark(o, Ne, n));
        } else if (d) {
          var u = (
            /** @type {Effect} */
            i
          );
          (h & rt) !== 0 && Fe !== null && (Oe(u, r), Fe.add(u)), n !== null ? (Oe(u, r), n.push(u)) : this.schedule(u, r);
        }
      }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed.
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(t, r) {
    if (Wn = t, Vr === this || !this.started && !this.is_fork && t === X) {
      L(this, M, $r).call(this, t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && ue === null) {
      L(this, M, $r).call(this, t, r);
      return;
    }
    (t.f & Tr) === 0 && (r = Ne), L(this, M, Xr).call(this, t, r);
  }
};
Cr = new WeakMap(), Ar = new WeakMap(), St = new WeakMap(), st = new WeakMap(), er = new WeakMap(), $e = new WeakMap(), Ce = new WeakMap(), pt = new WeakMap(), ht = new WeakMap(), ia = new WeakMap(), oa = new WeakMap(), M = new WeakSet(), gs = function() {
  return !1;
}, /**
 * Whether `effect` is a branch that this batch skips, that only exists offscreen for other batches,
 * or that a batch whose writes are part of this batch's view skips (unless this batch selected it)
 * @param {Effect} effect
 */
Zr = function(t) {
  var a, s, l, i;
  if ((a = _(this, pt)) != null && a.has(t)) return !0;
  if ((s = _(this, ht)) != null && s.has(t)) return !1;
  if ((t.f & ye) !== 0) return !0;
  for (var r = this.folded.length - 1; r >= 0; r--) {
    var n = this.folded[r];
    if ((l = _(n, pt)) != null && l.has(t)) return !0;
    if ((i = _(n, ht)) != null && i.has(t)) return !1;
  }
  return !1;
}, /**
 * Convert the effects that were scheduled in this batch into the root effects
 * that need to be traversed, stamping the path to each effect with `version`
 * (in `wv` on ancestor branches/roots) so that the traversal can find them.
 * Because stamps are scoped to a single traversal pass, skipped, detached,
 * inert, or erroring branches can never leak markers to later passes.
 * @param {number} version
 * @returns {Effect[]}
 */
bs = function(t) {
  var r = [];
  for (const l of _(this, Ce))
    if (!((l.f & (ke | Te)) !== 0 || (l.f & (pe | Ne)) === 0)) {
      for (var n = l, a = !1; n.parent !== null; ) {
        n = n.parent;
        var s = n.f;
        if ((s & (Ge | Ve)) !== 0) {
          if (n.wv === t) {
            a = !0;
            break;
          }
          n.wv = t;
        }
      }
      a || r.push(n);
    }
  return ve(this, Ce, []), r;
}, ws = function() {
  var r;
  for (var t = this; t !== null; )
    t = L(r = t, M, xs).call(r);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
xs = function() {
  var S, b, x, N, F, J;
  if ($ = Vr = this, _(this, St) !== null && _(this, st).length > 0) {
    for (const P of _(this, st)) {
      var t = _(this, St).get(P) ?? 0;
      t <= 1 ? _(this, St).delete(P) : _(this, St).set(P, t - 1);
    }
    _(this, st).length = 0;
  }
  if ((S = Z == null ? void 0 : Z.derived_cache) == null || S.clear(), this.started = !0, Tn = this.id, _(this, $e) !== null) {
    for (const [P, R] of _(this, $e)) L(this, M, $r).call(this, P, R);
    _(this, $e).clear();
  }
  this.activate();
  for (var r = Sr = [], n = [], a = Kr = []; _(this, Ce).length > 0; ) {
    Aa++ > 1e3 && (L(this, M, xr).call(this), Ti());
    var s = ++xi, l = L(this, M, bs).call(this, s);
    Yn.push(l), on.push(s);
    try {
      for (let P = 0; P < l.length; P++) {
        var i = l[P];
        (i.f & ke) === 0 && L(this, M, ys).call(this, i, r, n, s);
      }
    } catch (P) {
      const R = L(this, M, gs).call(this);
      if (R)
        L(this, M, ct).call(this, n), L(this, M, ct).call(this, r), L(this, M, ct).call(this, _(this, Ce)), L(this, M, ct).call(this, a);
      else {
        for (const T of _(this, Ce))
          Oe(T, 0);
        for (const T of a)
          Oe(T, 0);
      }
      ve(this, Ce, []);
      for (const T of l)
        Ss(T);
      throw R || this.discard(), P;
    } finally {
      Yn.pop(), on.pop();
    }
    if (_(this, Ce).length > 0) {
      for (const P of n) _(this, Ce).push(P);
      for (const P of r) _(this, Ce).push(P);
      n.length = 0, r.length = 0;
    }
  }
  if ($ = null, a.length > 0) {
    var h = pn.ensure();
    for (const P of a)
      (P.f & (pe | Ne)) !== 0 && h.schedule(P, Ne);
  }
  if (Sr = null, Kr = null, this.merge_requests !== null && this.merge_requests.size > 0) {
    const P = Array.from(this.merge_requests, pi).filter((R) => R !== this && R.linked && !R.is_fork).sort((R, T) => R.id - T.id);
    if (this.merge_requests.clear(), P.length > 0) {
      L(this, M, ct).call(this, n), L(this, M, ct).call(this, r);
      for (var d = this, o = P.length; o--; ) {
        var u = P[o];
        u !== d && (L(b = u, M, Kn).call(b, d), d = u);
      }
      return d;
    }
  }
  const c = L(this, M, ks).call(this);
  if (c)
    return L(this, M, ct).call(this, n), L(this, M, ct).call(this, r), L(x = c, M, Kn).call(x, this), c;
  L(this, M, Zn).call(this, !0), L(this, M, Qn).call(this, _(this, Cr));
  var m = Ur, v = jt;
  try {
    Ur = !0;
    var k = Da(n);
    Da(r, k);
  } finally {
    Ur = m, jt = v;
  }
  (N = _(this, er)) == null || N.resolve();
  var w = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    $
  );
  if (!((F = _(this, St)) != null && F.size) && (_(this, Ce).length === 0 || w !== null) && L(this, M, xr).call(this), w !== null && Z !== null)
    for (const [P, R] of Z.reverted_values)
      ((J = w.previous.get(P)) == null ? void 0 : J.wv) !== R.wv && Z.reverted_values.delete(P);
  return w;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
ki = function(t) {
}, /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {Effect[]} effects
 * @param {Effect[]} render_effects
 * @param {number} version
 */
ys = function(t, r, n, a) {
  t.wv = a - 1;
  for (var s = t.first; s !== null; ) {
    var l = s.f, i = (l & (Ve | Ge)) !== 0, h = i && s.wv < a, d = h || (l & (Te | Bn)) !== 0 || L(this, M, Zr).call(this, s);
    if (!d && s.fn !== null) {
      i ? (l & Ge) !== 0 && (s.wv = a - 1) : (l & Ut) !== 0 ? r.push(s) : (l & Ul) !== 0 ? n.push(s) : ya(s) && zr(s);
      var o = s.first;
      if (o !== null) {
        s = o;
        continue;
      }
    }
    for (; s !== null; ) {
      var u = s.next;
      if (u !== null) {
        s = u;
        break;
      }
      s = s.parent;
    }
  }
}, ks = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && L(this, M, js).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
js = function(t) {
  for (const r of this.current.keys())
    if (t.current.has(r)) return !0;
  return !1;
}, /**
 * Take over the writes of a later batch that depends on this one, because it finished first
 * or aborted one of this batch's runs.
 * Values it produced (async results, deriveds) remain valid; block effects select their
 * branches again for this batch, if needed (their selections are keyed by batch)
 * @param {Batch} batch
 */
Kn = function(t) {
  var n, a, s;
  if (t.merge_requests !== null) {
    for (const l of t.merge_requests) (this.merge_requests ?? (this.merge_requests = /* @__PURE__ */ new Set())).add(l);
    t.merge_requests.clear();
  }
  for (const [l, i] of t.current) {
    if (!this.previous.has(l)) {
      const h = t.previous.get(l);
      h && this.previous.set(l, h);
    }
    this.current.set(l, i);
  }
  for (const [l, i] of t.records ?? [])
    (l.f & rt) === 0 && ((n = this.records) == null || n.get(l), (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(l, i), (a = t.records) == null || a.delete(l));
  if (_(t, st).length > 0) {
    for (const l of _(t, st))
      _(this, st).push(l);
    _(t, st).length = 0;
  }
  if (_(t, $e) !== null) {
    for (const [l, i] of _(t, $e))
      L(this, M, Xr).call(this, l, i);
    _(t, $e).clear();
  }
  const r = () => t.discard();
  this.oncommit(r), this.ondiscard(r), t.merged = this, L(s = t, M, xr).call(s);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
Xr = function(t, r) {
  var n;
  (r === pe || ((n = _(this, $e)) == null ? void 0 : n.get(t)) !== pe) && (_(this, $e) ?? ve(this, $e, /* @__PURE__ */ new Map())).set(t, r);
}, /**
 * @param {Effect[]} effects
 */
ct = function(t) {
  for (var r = 0; r < t.length; r += 1) {
    var n = t[r], a = n.f & (pe | Ne);
    a !== 0 && (L(this, M, Xr).call(this, n, n.dv === null ? Ne : a), Oe(n, 0));
  }
}, ji = function() {
}, /**
 * Runs the commit/discard callbacks.
 * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
 * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
 * run's view, like they would have during the run: of the values that the current teardown context
 * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
 * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
 * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null} callbacks
 */
Qn = function(t) {
  t === null || t.size === 0 || (Vt(() => {
    for (const [n, a] of t) {
      if (a === null) {
        n(this);
        continue;
      }
      var r = ln();
      for (const [s, l] of a)
        r.reverted_values.has(s) && r.reverted_values.set(s, l);
      try {
        n(this);
      } finally {
        Z = r.parent;
      }
    }
  }), t.clear());
}, /**
 * @param {Effect} effect
 * @param {number} status
 */
$r = function(t, r) {
  (t.f & pe) === 0 && Oe(t, r), _(this, Ce).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
Zn = function(t = !1) {
  var r = this.records;
  if (r !== null) {
    this.records = null;
    for (const [a, s] of r)
      if ((a.f & (ee | ke)) === 0) {
        var n = !1;
        t && !n && al(a, s), bo(a);
      }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
Si = function() {
}, xr = function() {
  if (this.linked) {
    var t = this.prev, r = this.next;
    t === null ? Ht = r : t.next = r, r === null ? Zt = t : r.prev = t, this.linked = !1, L(this, M, Zn).call(this);
  }
};
let bt = pn, Ei = null;
function qi(e) {
  return Pi(e);
}
function Pi(e) {
  var t = jr, r = ue !== $ ? ue : null;
  jr = !0;
  try {
    for (var n; ; ) {
      if (vi(), $ === null)
        return (
          /** @type {T} */
          n
        );
      $.flush();
    }
  } finally {
    jr = t, ue = r;
  }
}
function Ti() {
  try {
    ii();
  } catch (e) {
    yn(e, Wn);
  }
}
var Ur = !1, jt = null;
let Fe = null, He = null;
function Mi(e) {
  if ((e.f & (Ut | zt)) !== Ut) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function Da(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var a = e[n++];
    if ((a.f & (ke | Te)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !($ != null && $.is_skipped(a)) && !Mi(a) && ya(a)) {
      Fe = /* @__PURE__ */ new Set();
      var s = Or;
      if (zr(a), a.edges === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && kn(a), (Fe == null ? void 0 : Fe.size) > 0) {
        var l = Z;
        t !== null && ln(t);
        var i = He;
        He = new Map(t);
        try {
          for (const d of Fe) {
            if ((d.f & (ke | Te)) !== 0 || $ != null && $.is_skipped(d)) continue;
            const o = [d];
            let u = d.parent;
            for (; u !== null; )
              Fe.has(u) && (Fe.delete(u), o.push(u)), u = u.parent;
            for (let c = o.length - 1; c >= 0; c--) {
              const m = o[c];
              (m.f & (ke | Te)) !== 0 || $ != null && $.is_skipped(m) || zr(m);
            }
          }
        } finally {
          He = i, Fe == null || Fe.clear(), Z = l;
        }
      }
      if (Or !== s && $ !== null && jt !== null)
        for (const d of jt) {
          var h = $.current.get(d);
          h !== void 0 && h.wv > s && (t ?? (t = /* @__PURE__ */ new Map())).set(d, h);
        }
    }
    jt == null || jt.clear();
  }
  return Fe = null, t;
}
function Ni(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); )
    r = r.next;
  return r;
}
function Oi(e, t) {
  wa(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Ke : e.f & ~Ke, (e.f & ee) !== 0 && (e.f |= Qe, Fr(
    /** @type {Derived} */
    e
  ));
}
let zi = !1;
function Ci(e) {
  var t = ue;
  ue = null;
  try {
    return e();
  } finally {
    ue = t;
  }
}
function Ss(e, t) {
  Oe(e, 0);
  for (var r = e.first; r !== null; )
    Ss(r), r = r.next;
}
function Mr(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: us,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function K(e, t) {
  const r = Mr(e);
  return Ks(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ai(e, t = !1, r = !0) {
  const n = Mr(e);
  return t || (n.equals = ds), n;
}
function Bt(e) {
  if (X !== null) {
    var t = X.f;
    ((t & Bn) !== 0 || !ot && (t & (ee | rt | ur)) !== 0) && ps() && (dt === null || !dt.has(e)) && di();
  }
}
function V(e, t) {
  return Bt(e), Je(e, t);
}
function Je(e, t) {
  return Xn(e, t, Kr);
}
function Xn(e, t, r = null) {
  var n = e.equals(t) && (e.f & Ke) === 0, a = je == null ? void 0 : je.get(e);
  if (!n || a !== void 0) {
    var s = bt.ensure();
    (e.f & (ee | pe | Qe)) === (ee | pe) && ca(
      /** @type {Derived} */
      e
    ), s.capture(e, t, n, !1, r), re !== null && (re.f & (pe | Ne | Ve | Ge)) === 0 && vo(e);
  } else vt && _a(e);
  return t;
}
function Er(e) {
  Je(e, e.v + 1);
}
function La(e) {
  var t = vt && e.wv <= jn ? Z == null ? void 0 : Z.reverted_values.get(e) : void 0;
  return (t ?? (je == null ? void 0 : je.get(e)) ?? e).v;
}
function We(e) {
  if (typeof e != "object" || e === null || kr in e || is in e)
    return e;
  const t = ss(e);
  if (t !== Ca && t !== Fl)
    return e;
  var r = /* @__PURE__ */ new Map(), n = Yt(e), a = /* @__PURE__ */ K(0), s = gt, l = (d) => {
    if (gt === s)
      return d();
    var o = X, u = gt;
    ft(null), Fa(s);
    var c = d();
    return ft(o), Fa(u), c;
  }, i = (
    /** @type {any} */
    e
  );
  n && r.set("length", /* @__PURE__ */ K(
    /** @type {any[]} */
    e.length
  ));
  var h = (d, o) => l(() => {
    var u = o != null && o.writable ? o.value : qe, c = /* @__PURE__ */ K(u);
    try {
      c.v = We(u);
    } catch {
    }
    return c;
  });
  return new Proxy(i, {
    defineProperty(d, o, u) {
      (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && oi(), Bt(a);
      var c = r.get(o);
      return c === void 0 ? l(() => {
        var m = /* @__PURE__ */ K(u.value);
        return r.set(o, m), m;
      }) : Je(c, We(u.value)), !0;
    },
    deleteProperty(d, o) {
      Bt(a);
      var u = r.get(o);
      if (u === void 0) {
        var c = _t(d, o);
        if (c === void 0) return !0;
        u = h(o, c), r.set(o, u);
      } else if (wr(u) === qe)
        return vt && _a(u, a), !0;
      return Je(u, qe), Er(a), !0;
    },
    get(d, o, u) {
      if (o === kr)
        return e;
      var c = r.get(o);
      if (c === void 0) {
        var m = o in d, v = m ? _t(d, o) : void 0;
        (!m || v != null && v.writable || !v && X !== null) && (c = l(() => {
          var w = v ? We(d[o]) : qe, S = /* @__PURE__ */ K(w);
          return S;
        }), r.set(o, c));
      }
      if (c !== void 0) {
        var k = f(c);
        return k !== qe ? k : Reflect.get(
          t,
          o,
          u
        );
      }
      return Reflect.get(d, o, u);
    },
    getOwnPropertyDescriptor(d, o) {
      var v;
      (v = this.has) == null || v.call(this, d, o);
      var u = Reflect.getOwnPropertyDescriptor(d, o), c = r.get(o);
      if (c === void 0 && u === void 0 && X !== null && (c = h(o, u), r.set(o, c)), c !== void 0) {
        var m = f(c);
        if (m === qe)
          return;
        if (u && "value" in u)
          u.value = m;
        else
          return {
            enumerable: !0,
            configurable: !0,
            value: m,
            writable: !0
          };
      }
      return u;
    },
    has(d, o) {
      var v;
      if (o === kr)
        return !0;
      var u = r.get(o), c = u === void 0 && Reflect.has(d, o);
      if (u !== void 0 || (re !== null || X !== null) && (!c || (v = _t(d, o)) != null && v.writable)) {
        u === void 0 && (u = l(() => {
          var k = c ? We(d[o]) : qe, w = /* @__PURE__ */ K(k);
          return w;
        }), r.set(o, u));
        var m = f(u);
        return m !== qe || o in t;
      }
      return c;
    },
    set(d, o, u, c) {
      Bt(a);
      var m = r.get(o), v = _t(d, o), k = m === void 0 ? v !== void 0 : wr(m) !== qe;
      if (!k && v === void 0 && o in d) {
        var w = _t(t, o) ?? _t(Ca, o);
        if (!(w != null && w.writable) || !Jn(d)) return !0;
      }
      if (n && o === "length")
        for (var S = u; S < wr(
          /** @type {Source<number>} */
          m
        ); S += 1) {
          var b = r.get(S + "");
          b === void 0 && S in d && (b = h(S + "", _t(d, S)), r.set(S + "", b)), b !== void 0 && Je(b, qe);
        }
      if (m === void 0)
        (!k || v != null && v.writable) && (m = h(o, v), Je(m, We(u)), r.set(o, m));
      else {
        var x = l(() => We(u));
        Je(m, x);
      }
      if (v != null && v.set && v.set.call(c, u), !k) {
        if (n && typeof o == "string" && Di(o)) {
          var N = (
            /** @type {Source<number>} */
            r.get("length")
          ), F = Number(o);
          F >= wr(N) && Je(N, F + 1);
        }
        Er(a);
      }
      return !0;
    },
    ownKeys(d) {
      f(a);
      var o = Reflect.ownKeys(d).filter((m) => {
        var v = r.get(m);
        return v === void 0 || La(v) !== qe;
      });
      for (var [u, c] of r)
        La(c) !== qe && !Jl.call(d, u) && o.push(u);
      return o;
    },
    setPrototypeOf() {
      ui();
    }
  });
}
function Di(e) {
  var t = +e >>> 0;
  return t !== 4294967295 && String(t) === e;
}
function un(e) {
  try {
    if (e !== null && typeof e == "object" && kr in e)
      return e[kr];
  } catch {
  }
  return e;
}
function Es(e, t) {
  return Object.is(un(e), un(t));
}
var Ra, qs = fs, Ps = fs;
function Li() {
  if (Ra === void 0) {
    Ra = window;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    qs = _t(t, "firstChild").get, Ps = _t(t, "nextSibling").get, Jn(e) && (e[Vn] = void 0, e[Wr] = null, e[Un] = void 0, e.__e = void 0), Jn(r) && (r[br] = void 0);
  }
}
function Ri(e) {
  return document.createTextNode(e);
}
function fr() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Nr(e) {
  return (
    /** @type {TemplateNode | null} */
    qs.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Jr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ps.call(e)
  );
}
function g(e, t) {
  return /* @__PURE__ */ Nr(e);
}
function mt(e, t = !1) {
  {
    var r = /* @__PURE__ */ Nr(e);
    return Ji(r) && Ds(r) === "" ? /* @__PURE__ */ Jr(r) : r;
  }
}
function W(e, t = !1) {
  return /* @__PURE__ */ Nr(e);
}
function p(e, t = 1, r = !1) {
  let n = e;
  for (; t--; )
    n = /** @type {TemplateNode} */
    /* @__PURE__ */ Jr(n);
  return n;
}
function Ii(e) {
  e.textContent = "";
}
function Ts() {
  if (He === null) return !1;
  var e = (
    /** @type {Effect} */
    re.f
  );
  return (e & zt) !== 0;
}
function Ms(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function dn() {
  return document.createDocumentFragment();
}
function Fi(e = "") {
  return document.createComment(e);
}
function Ns(e, t, r = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function Ji(e) {
  return e instanceof Comment;
}
function Os(e) {
  return e.nodeName;
}
function zs(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function Cs(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function wt(e, t) {
  return e.appendChild(t);
}
function wn(e, t) {
  e.before(t);
}
function As(e) {
  e.remove();
}
function Gi(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function Bi(e, t) {
  e.textContent = t;
}
function Vi(e, t) {
  e.nodeValue = t;
}
function Ds(e) {
  return e.nodeValue;
}
function Ui(e, t) {
  if (t == null && typeof /** @type {any} */
  e.value == "number") {
    e.removeAttribute("value");
    return;
  }
  e.value = t ?? "";
}
function Hi(e, t) {
  e.checked = t;
}
function Wi(e, t) {
  return e.getAttribute(t);
}
function xn(e, t) {
  e.removeAttribute(t);
}
function Yi(e, t) {
  return e.hasAttribute(t);
}
function Ki(e, t) {
  e.innerHTML = t;
}
function Qi(e, t) {
  return document.importNode(e, t);
}
function Zi(e, t) {
  e.style.cssText = t;
}
function Xi(e) {
  var t = re;
  if (t === null)
    return e;
  if ((t.f & zt) === 0 && (t.f & Ut) === 0)
    throw e;
  yn(e, t);
}
function yn(e, t) {
  if (e === os)
    throw e;
  if (!(t !== null && (t.f & ke) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & ls) !== 0 && (t.f & (ke | nn)) === 0) {
        if ((t.f & zt) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function $i(e) {
  re === null && (X === null && li(), si()), vt && ai();
}
function eo(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Lt(e, t) {
  var r = re;
  r !== null && (r.f & Te) !== 0 && (e |= Te);
  var n = {
    ctx: Le,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | pe | Be,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: hs
  }, a = n;
  if ((e & Ut) !== 0)
    Sr !== null ? Sr.push(n) : bt.ensure().schedule(n, pe);
  else if (t !== null) {
    try {
      zr(n);
    } catch (l) {
      throw nt(n), l;
    }
    a.edges === null && a.teardown === null && a.nodes === null && a.first === a.last && // either `null`, or a singular child
    (a.f & Ir) === 0 && (a = a.first, (e & rt) !== 0 && (e & or) !== 0 && a !== null && (a.f |= or));
  }
  if (a !== null && (a.parent = r, r !== null && eo(a, r), X !== null && (X.f & ee) !== 0 && (e & Ge) === 0)) {
    var s = (
      /** @type {Derived} */
      X
    );
    (s.effects ?? (s.effects = [])).push(a);
  }
  return n;
}
function to() {
  return X !== null && !ot;
}
function ro(e) {
  const t = Lt(0, null);
  return Oe(t, 0), t.teardown = e, t;
}
function no(e) {
  $i();
  var t = (
    /** @type {Effect} */
    re.f
  ), r = !X && (t & Ve) !== 0 && Le !== null && !Le.i;
  if (r) {
    var n = (
      /** @type {ComponentContext} */
      Le
    );
    (n.e ?? (n.e = [])).push(e);
  } else
    return Ls(e);
}
function Ls(e) {
  return Lt(Ut, e);
}
function ao(e) {
  bt.ensure();
  const t = Lt(Ge | Ir, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? vr(t, () => {
      nt(t), n(void 0);
    }) : (nt(t), n(void 0));
  });
}
function Rs(e) {
  return Lt(Ut, e);
}
function Is(e, t = 0) {
  return Lt(t, e);
}
function I(e, t = [], r = [], n = []) {
  _i(n, t, r, (a) => {
    Lt(0, () => {
      e(...a.map(f));
    });
  });
}
function ha(e, t = 0) {
  var r = Lt(rt | t, e);
  return r;
}
function Tt(e) {
  return Lt(Ve | Ir, e);
}
function Fs(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = vt, n = jn, a = Z, s = X;
    Ia(!0), ft(null);
    try {
      t.call(null);
    } catch (l) {
      yn(l, e.parent);
    } finally {
      Ia(r, n), Hn(a), ft(s);
    }
  }
}
function ma(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    var a = n.next;
    (n.f & Ge) !== 0 ? (r !== null && kn(n), Js(n)) : nt(n, t), n = a;
  }
}
function so(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Ge) !== 0 ? (kn(t), Js(t)) : (t.f & Ve) === 0 && nt(t), t = r;
  }
}
function Js(e) {
  e.parent = e.prev = e.next = null, yi(e);
}
function nt(e, t = !0) {
  var r = !1;
  try {
    t && e.nodes !== null && e.nodes.end !== null && (lo(
      e.nodes.start,
      /** @type {TemplateNode} */
      e.nodes.end
    ), r = !0), e.f |= nn, ma(e, t && !r), ka(e);
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const s of n)
        s.stop();
    Fs(e);
  } finally {
  }
  e.f ^= nn, e.f |= ke;
  var a = e.parent;
  a !== null && a.first !== null && kn(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function lo(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Jr(e);
    As(
      /** @type {ChildNode} */
      e
    ), e = r;
  }
}
function kn(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r)), e.prev = e.next = null;
}
function vr(e, t, r = !0) {
  var n = [];
  e.f |= rn, Gs(e, n, !0);
  var a = () => {
    r && nt(e), t && t();
  }, s = n.length;
  if (s > 0) {
    var l = Z, i = () => {
      var o;
      if (!--s) {
        var d = Z;
        try {
          l && ((o = l.derived_cache) == null || o.clear(), Hn(l)), a();
        } finally {
          l && Hn(d);
        }
      }
    };
    for (var h of n)
      h.out(i);
  } else
    a();
}
function Gs(e, t, r) {
  if ((e.f & Te) === 0) {
    e.f ^= Te;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const i of n)
        (i.is_global || r) && t.push(i);
    for (var a = e.first; a !== null; ) {
      var s = a.next;
      if ((a.f & (Ge | ye)) === 0) {
        var l = (a.f & or) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (a.f & Ve) !== 0 && (e.f & rt) !== 0;
        Gs(a, t, l ? r : !1);
      }
      a = s;
    }
  }
}
function Mt(e) {
  if ((e.f & (rn | Te)) !== 0) {
    var t = (e.f & ye) === 0;
    t && (e.f &= ~rn), Bs(e, !0, t);
  }
}
function Bs(e, t, r) {
  e.f &= ~Te;
  var n = dr;
  ((e.f & (pe | Ne)) !== 0 || n) && bt.ensure().schedule(e, Ne);
  for (var a = e.first; a !== null; ) {
    var s = a.next, l = (a.f & or) !== 0 || (a.f & Ve) !== 0;
    (a.f & (rn | Ge | ye)) === 0 && Bs(a, l ? t : !1, r), a = s;
  }
  var i = e.nodes && e.nodes.t;
  if (r && i !== null)
    for (const h of i)
      (h.is_global || t) && h.in();
}
function Vs(e, t) {
  if (e.nodes)
    try {
      for (var r = e.nodes.start, n = e.nodes.end; r !== null; ) {
        var a = r === n ? null : /* @__PURE__ */ Jr(r);
        wt(t, r), r = a;
      }
    } finally {
    }
}
const Us = /* @__PURE__ */ new Set(), $n = /* @__PURE__ */ new Set();
let fn = null;
function io(e) {
  fn === null && (fn = e, Node.prototype.addEventListener.call(document, "reset", e, !0), Kt(["reset"]));
}
function Kt(e) {
  for (var t = 0; t < e.length; t++)
    Us.add(e[t]);
  for (var r of $n)
    r(e);
}
const Mn = /* @__PURE__ */ new WeakSet();
function oo() {
  io(Hs);
}
function uo(e) {
  var t = Node.prototype.getRootNode.call(e);
  t !== document && Node.prototype.addEventListener.call(t, "reset", Hs, !0);
}
function Hs(e) {
  if (!(e.target instanceof HTMLFormElement) || Mn.has(e)) return;
  const t = e.target;
  Mn.add(e), Promise.resolve().then(function r() {
    var a;
    if (e.eventPhase !== Event.NONE) {
      setTimeout(r);
      return;
    }
    if (Mn.delete(e), !e.defaultPrevented) {
      var n = (
        /** @type {HTMLFormControlsCollection} */
        Reflect.get(HTMLFormElement.prototype, "elements", t)
      );
      for (const s of n)
        (a = s[Yr]) == null || a.call(s);
    }
  });
}
function fo(e) {
  var t = X, r = re;
  ft(null), Ct(null);
  try {
    return e();
  } finally {
    ft(t), Ct(r);
  }
}
function ga(e, t, r, n = r) {
  e.addEventListener(t, () => {
    uo(e), fo(r);
  });
  const a = (
    /** @type {any} */
    e[Yr]
  );
  a ? e[Yr] = () => {
    a(), n(!0);
  } : e[Yr] = () => n(!0), oo();
}
function Ws(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || un(r) === t) : e.includes(t);
}
function Nn(e, t) {
  if (Yt(e) && t.some((l) => l !== null && typeof l == "object")) {
    var r = /* @__PURE__ */ new Map();
    for (var n of e) {
      var a = un(n);
      a !== n && r.set(a, n);
    }
    for (var s = 0; s < t.length; s++)
      t[s] = r.get(t[s]) ?? t[s];
  }
  return We(t);
}
let vt = !1, jn = 0;
function Ia(e, t = Or) {
  vt = e, jn = t;
}
let Ys = { v: void 0, wv: 0, e: !1, assigned: !1 }, X = null, en = null, ot = !1;
function ft(e) {
  X = e;
}
let re = null;
function Ct(e) {
  re = e;
}
let dt = null;
function Ks(e) {
  X !== null && ((X.f & Tr) !== 0 || (X.f & ee) !== 0) && (dt ?? (dt = /* @__PURE__ */ new Set())).add(e);
}
let he = null, qr = null, at = null;
function vo(e) {
  en !== null && (at ?? (at = [])).push(e);
}
let Or = 1;
const Qs = [];
let Ye = 1, Xt = 1;
function ba() {
  return Xt - Ye - (he === null ? 0 : he.length);
}
let co = 0, gt = 0;
function Fa(e) {
  gt = e;
}
let Nt = 0, Pr = null, vn = 0;
function wa() {
  (Nt !== 0 || je !== null) && (Pr == null || Pr.clear(), vn = pa());
}
function _o() {
  Nt = 0, Pr = null;
}
function xa(e = !1) {
  return e || wa(), ++Or;
}
function Zs(e) {
  return (e.f & ee) !== 0 && sn(
    /** @type {Derived} */
    e
  ), e.wv;
}
function ea(e, t, r = null) {
  if (e !== null) {
    Nt !== 0 && je !== null && (Nt += t.length, Nt > 1e5 && (Pr ?? (Pr = /* @__PURE__ */ new Map())));
    for (var n = 0; n < t.length; n++) {
      var a = Zs(e[n]);
      if (Wt(r)) return !0;
      if (a !== t[n]) return !1;
    }
  }
  return !0;
}
function Xs(e, t, r = null, n = null) {
  if (e !== null)
    for (var a = 0; a < e.length; a++) {
      if (Wt(r)) return !1;
      var s = e[a];
      if ((s.f & ee) === 0) {
        if (Zs(s) > t) return !0;
        continue;
      }
      var l = (
        /** @type {Derived} */
        s
      );
      if (sn(
        /** @type {Derived} */
        s
      ), Wt(r)) return !1;
      if (l.wv > t) {
        var i = l === s ? (s.f & Qe) !== 0 : !("dv" in l);
        if (i) return !0;
        if (n === null)
          n = /* @__PURE__ */ new Set();
        else if (n.has(l))
          continue;
        if (Xs(
          /** @type {DerivedRecord} */
          l.deps,
          t,
          r,
          n
        ))
          return !0;
        n.add(l);
      }
    }
  return !1;
}
function $s(e) {
  return (e.f & (rt | ur)) !== 0 && (ue == null ? void 0 : ue.get_record(e)) || e;
}
function el(e) {
  var t = (e.f & ee) !== 0 ? (
    /** @type {Derived} */
    e.parent
  ) : (
    /** @type {Effect} */
    e
  );
  return Wt(t) ? null : t;
}
function Wt(e) {
  return e !== null && (e.f & ke) !== 0;
}
function ya(e) {
  var t = e.f;
  if ((t & (pe | Ne)) === 0)
    return !1;
  if ((t & (pe | Qe)) === pe) return !0;
  var r = el(e);
  if ((t & Qe) !== 0) {
    if (Xs(e.deps, e.wv, r)) return !0;
  } else {
    var n = $s(e), a = n.deps, s = n.dv;
    if (s === null) return !0;
    if (Nt !== 0 && (t & (Be | ee)) === ee && je === null) {
      var l = (
        /** @type {Derived} */
        e
      ), i = vn;
      if (l.mv === i) return !1;
      if (!ea(a, s, r)) return !0;
      i === vn && !Wt(r) && (l.mv = i);
    } else if (!ea(a, s, r))
      return !0;
  }
  return Wt(r) || (t & Be) !== 0 && Oe(e, 0), !1;
}
function tl(e, t, r, n = pe) {
  var a = e.reactions;
  if (a !== null && !(dt !== null && dt.has(e)))
    for (var s = 0; s < a.length; s++) {
      var l = a[s];
      if ((l.f & ee) !== 0) {
        var i = (
          /** @type {Derived} */
          l
        );
        if (i.mv === r) continue;
        i.mv = r, tl(i, t, r, Ne);
      } else t === l && bt.ensure().schedule(t, n);
    }
}
let kt = null;
function po(e) {
  return (e & ur) === 0 && (e & (rt | zt)) !== (rt | zt) ? !1 : ue !== null && ue === $;
}
function rl(e) {
  var t = he, r = Ye, n = qr, a = at, s = X, l = en, i = dt, h = Le, d = ot, o = gt, u = e.f, c = e.deps;
  Ye = Xt, he = /** @type {null | Value[]} */
  null, qr = null, at = null, X = (u & (Ve | Ge)) === 0 ? e : null, dt = null, en = e, an(e.ctx), ot = !1, gt = ++co;
  var m = kt;
  kt = null;
  try {
    e.f |= Tr;
    var v = (
      /** @type {Function} */
      e.fn
    ), k = v();
    if (e.f |= zt, Ga(e, u, k, !1), at !== null && ps() && !ot && // bail out if the effect didn't read anything
    Xt > Ye && (e.f & (ee | Ne | pe)) === 0)
      for (var w = pa(), S = 0; S < /** @type {Source[]} */
      at.length; S++)
        tl(
          at[S],
          /** @type {Effect} */
          e,
          w
        );
    return at !== null && s !== null && s === l && s !== e && (a === null ? a = at : a.push(.../** @type {Source[]} */
    at)), k;
  } catch (x) {
    var b = x;
    try {
      zi && u & ee, b = Xi(x);
    } finally {
      Ga(e, u, b, b === x);
    }
    return b;
  } finally {
    kt == null || kt.signal, he !== null && Ja(he, he.length), c !== null && Ja(c, ba()), e.f ^= Tr, Xt = Ye, Ye = r, he = t, qr = n, at = a, X = s, en = l, dt = i, an(h), ot = d, gt = o, kt = m;
  }
}
function Ja(e, t) {
  if (Ye === 1)
    for (let r = 0; r < t; r++) e[r].rv = 0;
  else
    for (let r = t - 1; r >= 0; r--) e[r].rv = /** @type {number} */
    Qs.pop();
}
function Ga(e, t, r, n) {
  var a = e.deps, s = Xt - Ye, l = e.dv;
  if ((e.f & ke) === 0) {
    if ((t & ee) !== 0 && vt) {
      yo(a, s, t, r, n);
      return;
    }
    if ((t & ee) !== 0 && je === null && Ht !== null && Ht.next !== null && mo(
      /** @type {Derived} */
      e,
      t
    ), he === null && je === null && l !== null && s === (a == null ? void 0 : a.length) && e.edges === a && (t & (rt | ur)) === 0) {
      for (var i = 0; i < s; i++) l[i] = a[i].wv;
      l.length !== s && (l.length = s), (t & ee) !== 0 && nl(
        /** @type {Derived} */
        e,
        r,
        n
      );
      return;
    }
    ho(e, t, s, r, n);
  }
}
function nl(e, t, r) {
  var n = e.f & ~Qe;
  (r || (n & Ke) !== 0 || !e.equals(t)) && (e.v = t, e.wv = xa(!0), n = r ? n | Ke : n & ~Ke), e.f = n, Fr(e);
}
function ho(e, t, r, n, a) {
  var x, N, F;
  var s = po(t), l = e.deps, i = l, h = ba();
  (he !== null || h !== (l == null ? void 0 : l.length)) && (i = h === 0 ? he : (
    /** @type {Value[]} */
    l.slice(0, h).concat(he ?? [])
  ));
  for (var d = (!s && je === null ? e.dv : qr) ?? [], o, u = 0; u < r; u++) d[u] = /** @type {Value[]} */
  i[u].wv;
  d.length !== r && (d.length = r);
  var c = s || sl(e), m = to() && (e.f & Be) !== 0, v = e.edges;
  if (s && v !== null) {
    if (he !== null) {
      e.edges = v = v.slice();
      for (o of he)
        _r.call(v, o) || (v.push(o), m && (o.reactions ?? (o.reactions = [])).push(e));
    }
  } else if (!c && v === l) {
    if (v !== null)
      for (u = h; u < v.length; u++) cn(e, v[u]);
    if (m && he !== null)
      for (o of he) (o.reactions ?? (o.reactions = [])).push(e);
    e.edges = i;
  } else {
    var k = new Set(i);
    if (c)
      for (var w = Ht; w !== null; w = w.next)
        for (o of ((N = (x = w.records) == null ? void 0 : x.get(e)) == null ? void 0 : N.deps) ?? []) k.add(o);
    var S = c ? Array.from(k) : i;
    for (o of v ?? [])
      k.delete(o) || cn(e, o);
    if (m)
      for (o of k) (o.reactions ?? (o.reactions = [])).push(e);
    e.edges = S;
  }
  if (s) {
    var b = (
      /** @type {Batch} */
      ue
    );
    (b.records ?? (b.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & ee) !== 0 ? {
        deps: i,
        dv: d,
        v: n,
        e: a,
        wv: go(
          /** @type {Derived} */
          e
        ),
        ac: kt
      } : { deps: i, dv: d, ac: kt }
    );
  } else
    e.deps = i, e.dv = d, (t & ee) !== 0 && (nl(
      /** @type {Derived} */
      e,
      n,
      a
    ), (F = ue == null ? void 0 : ue.records) == null || F.delete(e));
}
function mo(e, t) {
  var s;
  var r = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(r === null || r.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & Qe) !== 0)
  )
    for (var n, a = Ht; a !== null; a = a.next)
      a !== ue && !((s = a.records) != null && s.has(e)) && (n ?? (n = {
        deps: e.deps,
        dv: r.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & Ke) !== 0
      }), (a.records ?? (a.records = /* @__PURE__ */ new Map())).set(e, n));
}
function go(e, t, r, n) {
  return e.wv;
}
function al(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & ee) !== 0 ? t.dv.slice() : t.dv, (e.f & ee) !== 0) {
    var r = (
      /** @type {Derived} */
      e
    );
    r.v = t.v, r.wv = /** @type {number} */
    t.wv, r.f = (t.e ? r.f | Ke : r.f & ~Ke) & ~Qe, Fr(r);
  }
  e.ac = t.ac ?? null, t.ac = null;
}
function sl(e) {
  var r;
  for (var t = Ht; t !== null; t = t.next)
    if ((r = t.records) != null && r.has(e)) return !0;
  return !1;
}
function bo(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || sl(e))) {
    for (
      var n of
      /** @type {Value[]} */
      t
    )
      (r === null || !_r.call(r, n)) && cn(e, n);
    e.edges = r;
  }
}
function ll(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  _r.call(r, t) || r.push(t);
}
function cn(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Rl.call(r, e);
    if (n !== -1) {
      var a = r.length - 1;
      a === 0 ? r = t.reactions = null : (r[n] = r[a], r.pop());
    }
  }
  if (r === null && (t.f & ee) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (he === null || !_r.call(he, t))) {
    var s = (
      /** @type {Derived} */
      t
    );
    (s.f & Be) !== 0 && (s.f ^= Be), s.v !== qe && Fr(s), gi(s), ka(s);
  }
}
function ka(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++)
      cn(e, t[r]);
}
function zr(e) {
  var t = e.f;
  if ((t & ke) === 0) {
    Oe(e, 0);
    var r = re;
    re = e;
    try {
      if ((t & (rt | Vl)) !== 0 ? so(e) : ma(e), Fs(e), (e.f & ke) !== 0) return;
      var n = rl(e);
      e.teardown = typeof n == "function" ? n : null, (t & (Ve | Ge)) === 0 && (e.wv = Or);
      var a;
    } finally {
      re = r;
    }
  }
}
async function wo() {
  await Promise.resolve(), qi();
}
function f(e) {
  var t = e.f, r = (t & ee) !== 0, n = !1, a = null, s = !1;
  if (X !== null && !ot) {
    var l = re !== null && (re.f & ke) !== 0;
    if (!l && (dt === null || !dt.has(e))) {
      n = r && (e.f & Be) === 0 && (X.f & Be) !== 0;
      var i = X.deps;
      if ((X.f & Tr) !== 0)
        e.rv < Ye && (Ye !== 1 && Qs.push(e.rv), e.rv = Xt++, he !== null ? he.push(e) : (i === null || i[e.rv - Ye] !== e) && (he = [e])), s = !0;
      else {
        a = X;
        var h = X.edges;
        (h === null || !_r.call(h, e)) && (X.edges = h === null ? [e] : [...h, e]), ll(e, X);
      }
    }
  }
  if (vt) {
    var d = ol(e);
    if (d !== void 0) {
      if (d.e) throw d.v;
      return d.v;
    }
  }
  var o;
  if (r) {
    var u = (
      /** @type {Derived} */
      e
    ), c = (t & zt) === 0 && u.edges === null;
    if (n && (u.f |= Be), (t & Be) === 0 && !c) {
      var m = Nt === 0;
      m && (Nt = 1, vn = pa());
      try {
        je === null && sn(u);
      } finally {
        m && _o(), n && (ms(u), il(u));
      }
    } else
      sn(u);
    if (o !== void 0 && s) {
      var v = e.rv - Ye, k = qr ?? (qr = new Array(v + 1)), w = k[v];
      w === void 0 ? k[v] = o.wv : w !== o.wv && (k[v] = -1);
    }
  }
  if (a !== null && xo(a, e, o === void 0 ? e.wv : o.wv), o !== void 0 && o !== e) {
    if (o.e) throw o.v;
    return o.v;
  }
  if ((e.f & Ke) !== 0)
    throw e.v;
  return e.v;
}
function xo(e, t, r) {
  var n = $s(e), a = n.deps;
  n.dv !== null && (a === null || !_r.call(a, t)) && (n.deps = a === null ? [t] : [...a, t], n.dv.push(r));
}
function il(e) {
  if (e.f |= Be, e.edges !== null)
    for (const t of e.edges)
      ll(t, e), (t.f & ee) !== 0 && (t.f & Be) === 0 && (ms(
        /** @type {Derived} */
        t
      ), il(
        /** @type {Derived} */
        t
      ));
}
function yo(e, t, r, n, a) {
  for (var s = 0, l = ba(), i = 0; i < t; i++) {
    var h = i < l ? (
      /** @type {Value[]} */
      e[i]
    ) : (
      /** @type {Value[]} */
      he[i - l]
    );
    s = Math.max(s, ul(h));
  }
  Ys = {
    v: n,
    wv: s,
    e: a,
    assigned: (r & Qe) !== 0
  };
}
function ol(e) {
  var m;
  var t = e.wv > jn || Z == null ? void 0 : Z.reverted_values.get(e);
  if ((e.f & ee) === 0) return t;
  var r = (
    /** @type {Derived} */
    e
  ), n = (m = Z ?? ln()).derived_cache ?? (m.derived_cache = /* @__PURE__ */ new Map()), a = n.get(r);
  if (a !== void 0) return a;
  var s = t ?? (je == null ? void 0 : je.get(r)), l = s === void 0 ? (r.f & Qe) !== 0 : s.assigned, i = s === void 0 && !l ? r.dv : null, h = r.deps ?? [], d = l || i !== null, o = (i == null ? void 0 : i.length) ?? h.length;
  s ?? (s = {
    v: r.v,
    wv: r.wv,
    e: (r.f & Ke) !== 0,
    assigned: (r.f & Qe) !== 0
  });
  for (var u = 0; d && u < o; u++) {
    var c = ul(h[u]);
    d = i === null ? c <= s.wv : c === i[u];
  }
  return d ? a = s : (ca(r), a = Ys, s.wv < a.wv && !s.e && !a.e && r.equals.call(s, a.v) && (a.wv = s.wv)), n.set(r, a), a;
}
function ul(e) {
  return (ol(e) ?? (je == null ? void 0 : je.get(e)) ?? e).wv;
}
function Vt(e) {
  var t = ot;
  try {
    return ot = !0, e();
  } finally {
    ot = t;
  }
}
const ko = ["touchstart", "touchmove"];
function jo(e) {
  return ko.includes(e);
}
const Ft = Symbol("events"), On = Symbol("propagation stopped at");
function ae(e, t, r) {
  (t[Ft] ?? (t[Ft] = {}))[e] = r;
}
const Hr = /* @__PURE__ */ new Map();
function So(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var a = 0; a < n.length; a++) {
      var s = n[a];
      if (fn !== null && s === "reset") {
        for (const d of [e, Node.prototype.getRootNode.call(e)])
          Node.prototype.addEventListener.call(d, s, fn, !0);
        continue;
      }
      if (!t.has(s)) {
        t.add(s);
        var l = jo(s);
        for (const d of [e, document]) {
          var i = Hr.get(d);
          i === void 0 && (i = /* @__PURE__ */ new Map(), Hr.set(d, i));
          var h = i.get(s);
          h === void 0 ? (Node.prototype.addEventListener.call(d, s, Ba, {
            passive: l
          }), i.set(s, 1)) : i.set(s, h + 1);
        }
      }
    }
  };
  return r(bn(Us)), $n.add(r), () => {
    for (var n of t)
      for (const l of [e, document]) {
        var a = (
          /** @type {Map<string, number>} */
          Hr.get(l)
        ), s = (
          /** @type {number} */
          a.get(n)
        );
        --s == 0 ? (Node.prototype.removeEventListener.call(l, n, Ba), a.delete(n), a.size === 0 && Hr.delete(l)) : a.set(n, s);
      }
    $n.delete(r);
  };
}
let zn = null, Cn = !1;
function Ba(e) {
  var w, S;
  var t = this, r = e.cancelBubble;
  if (!(r && e[On] === t)) {
    r || delete e[On];
    var n = (
      /** @type {Node} */
      t.ownerDocument
    ), a = e.type, s = ((w = e.composedPath) == null ? void 0 : w.call(e)) || [], l = (
      /** @type {null | Element} */
      s[0] || e.target
    );
    zn = e, Cn || (Cn = !0, setTimeout(() => {
      Cn = !1, zn = null;
    }));
    var i = 0, h = zn === e && e[Ft];
    if (h) {
      var d = s.indexOf(h);
      if (d !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[Ft] = t;
        return;
      }
      var o = s.indexOf(t);
      if (o === -1)
        return;
      d <= o && (i = d);
    }
    if (l = /** @type {Element} */
    s[i] || e.target, l !== t) {
      as(e, "currentTarget", {
        configurable: !0,
        get() {
          return l || n;
        }
      });
      var u = X, c = re;
      ft(null), Ct(null);
      try {
        for (var m, v = []; l !== null && l !== t; ) {
          try {
            var k = (S = l[Ft]) == null ? void 0 : S[a];
            k != null && (!/** @type {any} */
            l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === l) && k.call(l, e);
          } catch (b) {
            m ? v.push(b) : m = b;
          }
          if (e.cancelBubble) {
            r || (e[On] = t);
            break;
          }
          i++, l = i < s.length ? (
            /** @type {Element} */
            s[i]
          ) : null;
        }
        if (m) {
          for (let b of v)
            queueMicrotask(() => {
              throw b;
            });
          throw m;
        }
      } finally {
        l = null, e[Ft] = t, delete e.currentTarget, ft(u), Ct(c);
      }
    }
  }
}
var rs;
const An = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  ((rs = globalThis == null ? void 0 : globalThis.window) == null ? void 0 : rs.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Eo(e) {
  return (
    /** @type {string} */
    (An == null ? void 0 : An.createHTML(e)) ?? e
  );
}
function qo(e) {
  var t = Ms("template");
  return Ki(t, Eo(e.replaceAll("<!>", "<!---->"))), t.content;
}
function _n(e, t) {
  var r = (
    /** @type {Effect} */
    re
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function z(e, t) {
  var r = (t & Ql) !== 0, n, a = !e.startsWith("<!>");
  return () => {
    n === void 0 && (n = qo(a ? e : "<!>" + e), r || (n = /** @type {TemplateNode} */
    /* @__PURE__ */ Nr(n)));
    var s = (
      /** @type {TemplateNode} */
      Qi(n, !0)
    );
    if (r) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Nr(s)
      ), i = (
        /** @type {TemplateNode} */
        zs(s)
      );
      _n(l, i);
    } else
      _n(s, s);
    return s;
  };
}
function be(e = "") {
  {
    var t = Ri(e + "");
    return _n(t, t), t;
  }
}
function Po() {
  var e = dn(), t = Fi(""), r = fr();
  return wt(e, t), wt(e, r), _n(t, r), e;
}
function y(e, t) {
  e !== null && wn(
    e,
    /** @type {Node} */
    t
  );
}
var To = or | Ir, Et, ua, qt, tr, lt, rr, nr, Jt, ar, da, sr, Me, No, Oo, dl, ta, zo, ra, fl, Co;
class Mo {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, n, a) {
    U(this, Me);
    /** @type {Boundary | null} */
    ge(this, "parent");
    ge(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    ge(this, "transform_error");
    /** @type {TemplateNode} */
    U(this, Et);
    /** @type {TemplateNode | null} */
    U(this, ua, null);
    /** @type {BoundaryProps} */
    U(this, qt);
    /** @type {((anchor: Node) => void)} */
    U(this, tr);
    /** @type {Effect} */
    U(this, lt);
    /** @type {Effect | null} */
    U(this, rr, null);
    /** @type {Effect | null} */
    U(this, nr, null);
    /** @type {Effect | null} */
    U(this, Jt, null);
    /** @type {DocumentFragment | null} */
    U(this, ar, null);
    /**
     * The number of pending async deriveds/expressions. Public so that `pending()` can
     * create the `effect_pending` source with the current count
     */
    ge(this, "local_pending_count", 0);
    U(this, da, !1);
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    U(this, sr, []);
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
     * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
     * @type {Source<number> | null}
     */
    ge(this, "effect_pending", null);
    /**
     * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
     * @type {(() => void) | null}
     */
    ge(this, "effect_pending_subscriber", null);
    var s;
    ve(this, Et, t), ve(this, qt, r), ve(this, tr, (l) => {
      var i = (
        /** @type {Effect} */
        re
      );
      i.b = this, i.f |= ls, n(l);
    }), this.parent = /** @type {Effect} */
    re.b, this.transform_error = a ?? ((s = this.parent) == null ? void 0 : s.transform_error) ?? ((l) => l), ve(this, lt, ha(() => {
      L(this, Me, ra).call(this);
    }, To));
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    _(this, sr).push(t);
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    return t.is_boundary_ready(
      /** @type {Effect} */
      _(this, rr)
    );
  }
  reveal() {
    if (this.is_pending = !1, _(this, nr) && vr(_(this, nr), () => {
      ve(this, nr, null);
    }), _(this, ar))
      try {
        wn(_(this, Et), _(this, ar)), ve(this, ar, null);
      } finally {
      }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(t) {
    for (const r of _(this, sr))
      Oe(r, pe), t.push(r);
    _(this, sr).length = 0;
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_effect_pending(t) {
  }
  /** @param {unknown} error */
  error(t) {
    throw t;
  }
}
Et = new WeakMap(), ua = new WeakMap(), qt = new WeakMap(), tr = new WeakMap(), lt = new WeakMap(), rr = new WeakMap(), nr = new WeakMap(), Jt = new WeakMap(), ar = new WeakMap(), da = new WeakMap(), sr = new WeakMap(), Me = new WeakSet(), No = function() {
  try {
    ve(this, rr, Tt(() => _(this, tr).call(this, _(this, Et))));
  } catch (t) {
    this.error(t);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
Oo = function(t) {
  const r = Vt(() => _(this, qt).failed), { reset: n, invoke_onerror: a } = L(this, Me, dl).call(this, t);
  cs(a), r && ve(this, Jt, Tt(() => {
    r(
      _(this, Et),
      () => t,
      () => n
    );
  }));
}, /**
 * Creates the `reset` function for a failed boundary, along with a function
 * that invokes `onerror` with it (if provided)
 * @param {unknown} error
 * @returns {{ reset: () => void, invoke_onerror: () => void }}
 */
dl = function(t) {
  var r = !1, n = !1;
  const a = () => {
    if (!L(this, Me, ta).call(this)) {
      if (r) {
        ei();
        return;
      }
      r = !0, n && fi(), _(this, Jt) !== null && vr(_(this, Jt), () => {
        ve(this, Jt, null);
      }), L(this, Me, fl).call(this, () => {
        L(this, Me, ra).call(this);
      });
    }
  };
  return { reset: a, invoke_onerror: () => {
    var l, i;
    if (!L(this, Me, ta).call(this))
      try {
        n = !0, (i = (l = _(this, qt)).onerror) == null || i.call(l, t, a), n = !1;
      } catch (h) {
        yn(h, _(this, lt) && _(this, lt).parent);
      }
  } };
}, ta = function() {
  return (_(this, lt).f & (ke | nn)) !== 0;
}, zo = function() {
  Vt(() => _(this, qt).pending);
}, ra = function() {
  try {
    this.local_pending_count = 0, ve(this, rr, Tt(() => {
      _(this, tr).call(this, _(this, Et));
    }));
    const n = dr ? Vt(() => _(this, qt).pending) : void 0;
    var t = bt.ensure(), r;
    n && this.is_ready(t);
  } catch (n) {
    this.error(n);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
fl = function(t) {
  var r = re, n = X, a = Le;
  Ct(_(this, lt)), ft(_(this, lt)), an(_(this, lt).ctx);
  try {
    return bt.ensure().with_view(t);
  } finally {
    Ct(r), ft(n), an(a);
  }
}, /**
 * @param {unknown} error
 */
Co = function(t) {
};
function C(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[br] ?? (e[br] = Ds(e))) && (e[br] = r, Vi(e, `${r}`));
}
function Va(e, t) {
  return Ao(e, t);
}
function Ao(e, t) {
  try {
    return Do(e, t);
  } finally {
  }
}
function Do(e, { target: t, anchor: r, props: n = {}, events: a, context: s, intro: l = !0, transformError: i, renderer: h }) {
  var d = void 0, o = ao(() => {
    var u = r ?? /** @type {Text} */
    wt(
      /** @type {Node} */
      t,
      fr()
    );
    new Mo(
      /** @type {TemplateNode} */
      u,
      {
        pending: () => {
        }
      },
      (m) => {
        At({});
        var v = (
          /** @type {ComponentContext} */
          Le
        );
        s && (v.c = s), a && (n.$$events = a), d = e(m, n) || _s(), Dt();
      },
      i
    );
    var c = h ? null : So(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (c == null || c(), u !== r) {
        var m = Cs(
          /** @type {Node} */
          u
        );
        m && Gi(
          m,
          /** @type {ChildNode} */
          u
        );
      }
    };
  });
  return na.set(d, o), d;
}
let na = /* @__PURE__ */ new WeakMap();
function Ua(e, t) {
  const r = na.get(e);
  return r ? (na.delete(e), r(t)) : Promise.resolve();
}
var it, et, tt, Gt, Dr, hn, Lr, Rr, aa, lr;
class Lo {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    U(this, Rr);
    /** @type {TemplateNode} */
    ge(this, "anchor");
    /** @type {Map<Batch, Key>} */
    U(this, it, /* @__PURE__ */ new Map());
    /**
     * Map of keys to effects that are currently rendered in the DOM.
     * These effects are visible and actively part of the document tree.
     * Example:
     * ```
     * {#if condition}
     * 	foo
     * {:else}
     * 	bar
     * {/if}
     * ```
     * Can result in the entries `true->Effect` and `false->Effect`
     * @type {Map<Key, Effect>}
     */
    U(this, et, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    U(this, tt, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    U(this, Gt, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    U(this, Dr, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    U(this, hn, null);
    /** @type {((batch: Batch) => void) | null} */
    U(this, Lr, null);
    /**
     * @param {Batch} batch
     */
    U(this, lr, (t) => {
      for (const n of _(this, it).keys())
        (n === t || !n.linked) && _(this, it).delete(n);
      const r = Array.from(_(this, it).values());
      for (const [n, a] of _(this, tt))
        r.includes(n) || (nt(a.effect), _(this, tt).delete(n));
    });
    this.anchor = t, ve(this, Dr, r), ve(this, hn, hs);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var n = (
      /** @type {Batch} */
      $
    ), a = Ts();
    if (r && !_(this, et).has(t) && !_(this, tt).has(t))
      if (a) {
        var s = dn(), l = fr();
        wt(s, l);
        var i = Tt(() => r(l));
        i.f |= ye, n.unskip_new_effect(i), _(this, tt).set(t, { effect: i, fragment: s });
      } else
        _(this, et).set(
          t,
          Tt(() => r(this.anchor))
        );
    if (_(this, it).set(n, t), a || dr) {
      for (const [d, o] of _(this, et))
        d === t ? n.unskip_effect(o) : n.skip_effect(o);
      for (const [d, o] of _(this, tt))
        d === t ? n.unskip_effect(o.effect) : n.skip_effect(o.effect);
      _(this, Lr) ?? ve(this, Lr, L(this, Rr, aa).bind(this, re)), n.oncommit(_(this, Lr)), n.ondiscard(_(this, lr));
    } else if (L(this, Rr, aa).call(this, null, n), n !== null && n.has_skipped_branches) {
      var h = _(this, et).get(t);
      h !== void 0 && n.unskip_effect(h);
    }
  }
}
it = new WeakMap(), et = new WeakMap(), tt = new WeakMap(), Gt = new WeakMap(), Dr = new WeakMap(), hn = new WeakMap(), Lr = new WeakMap(), Rr = new WeakSet(), /**
 * @param {Effect | null} block The controlling block for deferred commits
 * @param {Batch} batch
 */
aa = function(t, r) {
  if (_(this, it).has(r)) {
    if (t && r.is_skipped(t)) {
      Oe(t, pe), _(this, lr).call(this, r);
      return;
    }
    try {
      var n = (
        /** @type {Key} */
        _(this, it).get(r)
      ), a = _(this, et).get(n);
      if (a)
        Mt(a), _(this, Gt).delete(n);
      else {
        var s = _(this, tt).get(n);
        s && (_(this, et).set(n, s.effect), _(this, tt).delete(n), As(
          /** @type {ChildNode} */
          zs(s.fragment)
        ), wn(this.anchor, s.fragment), a = s.effect, a.f &= ~ye, Mt(a));
      }
      _(this, lr).call(this, r);
      for (const [l, i] of _(this, et)) {
        if (l === n || _(this, Gt).has(l)) continue;
        const h = () => {
          if (Array.from(_(this, it).values()).includes(l)) {
            var o = dn();
            Vs(i, o), i.f |= ye, Mt(i), wt(o, fr()), _(this, tt).set(l, { effect: i, fragment: o });
          } else
            nt(i);
          _(this, Gt).delete(l), _(this, et).delete(l);
        };
        _(this, Dr) || !a ? (_(this, Gt).add(l), vr(i, h, !1)) : h();
      }
    } finally {
    }
  }
}, lr = new WeakMap();
function A(e, t, r = !1) {
  var n = new Lo(e), a = r ? or : 0;
  function s(l, i) {
    n.ensure(l, i);
  }
  ha(() => {
    var l = !1;
    t((i, h = 0) => {
      l = !0, s(h, i);
    }), l || s(-1, null);
  }, a);
}
function vl(e) {
  return typeof e == "object" ? Ro(e) : e ?? "";
}
const Ha = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function Ro(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function n(l) {
    var i = t.length;
    if (t.push(l), !Ha.test(l)) {
      var h = r.get(l);
      h ? h.push(i) : r.set(l, [i]);
    }
  }
  function a() {
    for (t.pop(); t[t.length - 1] === ""; ) t.pop();
  }
  function s(l) {
    if (l) {
      if (typeof l == "string" || typeof l == "number") {
        t.length && n(" ");
        for (var i of ("" + l).match(
          /[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g
        ) || [])
          n(i);
      } else if (Yt(l))
        for (var h = 0; h < l.length; h++)
          s(l[h]);
      else if (typeof l == "object")
        for (var d in l) {
          var o = l[d];
          if (o && d)
            s(d);
          else if (o === !1)
            for (var u of d.split(Ha)) {
              var c = r.get(u);
              if (c) {
                r.delete(u);
                for (var m of c)
                  m < t.length - 2 ? t[m] = t[m + 1] = "" : (a(), a());
              }
            }
        }
    }
  }
  return s(e), t.join("");
}
function Io(e, t, r) {
  var n = e == null ? "" : "" + e;
  return t && (n = n ? n + " " + t : t), n === "" ? null : n;
}
function Fo(e, t) {
  return e == null ? null : String(e);
}
function Jo(e, t, r) {
  for (var n = [], a = t.length, s, l = 0; l < a; l++) {
    let o = t[l];
    vr(
      o,
      () => {
        if (s) {
          if (s.pending.delete(o), s.done.add(o), s.pending.size === 0) {
            var u = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            sa(e, bn(s.done)), u.delete(s), u.size === 0 && (e.outrogroups = null);
          }
        } else
          n.push(o);
      },
      !1
    );
  }
  if (n.length === a) {
    var i = r !== null && e.pending.size === 0;
    if (i) {
      var h = (
        /** @type {Element} */
        r
      ), d = (
        /** @type {Element} */
        Cs(h)
      );
      Ii(d), wt(d, h), e.items.clear();
    }
    sa(e, t, !i);
  } else {
    s = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const o of n)
      s.pending.delete(o);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(s);
  }
}
function cl(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values())
    for (const n of r)
      t.add(
        /** @type {EachItem} */
        e.items.get(n).e
      );
  return t;
}
function sa(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? cl(e) : void 0, a = 0; a < t.length; a++) {
    var s = t[a];
    if (n != null && n.has(s)) {
      s.f |= ye;
      const l = dn();
      Vs(s, l), Mt(s), s !== e.effect.last && (Xe(e, s.prev, s.next), Xe(e, e.effect.last, s), Xe(e, s, null));
    } else
      nt(t[a], r);
  }
}
function Go(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups)
      if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Wa = /* @__PURE__ */ new WeakMap(), Ya = {};
function Ka() {
  var e = Wa.get(Ya);
  if (e) return e;
  var t = fr();
  return Wa.set(Ya, t), t;
}
function Bo(e, t, r, n, a, s = null) {
  var l = e, i = /* @__PURE__ */ new Map();
  {
    var h = (
      /** @type {Element} */
      e
    );
    l = /** @type {Text} */
    wt(h, fr());
  }
  var d = null, o = /* @__PURE__ */ hi(() => {
    var b = r();
    return (
      /** @type {V[]} */
      Yt(b) ? b : b == null ? [] : bn(b)
    );
  }), u = /* @__PURE__ */ new Map(), c = 0;
  function m(b) {
    if ((S.effect.f & ke) === 0) {
      try {
        if (S.pending.delete(b), c === 1) return;
        var x = f(o);
        S.fallback = d, Vo(S, x, l, t, n), d !== null && (x.length === 0 ? (d.f & ye) === 0 ? Mt(d) : (d.f ^= ye, yr(d, null, l)) : vr(d, () => {
          d = null;
        }));
      } finally {
      }
      k();
    }
  }
  function v(b) {
    S.pending.delete(b), (S.effect.f & ke) === 0 && k();
  }
  function k() {
    for (var b, x = S.effect.last; x !== null; ) {
      var N = x.prev;
      if ((x.f & Ve) !== 0 && x !== d) {
        if ((x.f & ye) === 0) break;
        b ?? (b = cl(S)), !b.has(x) && !Go(S, x) && nt(x);
      }
      x = N;
    }
  }
  var w = ha(() => {
    for (var b = ++c === 1, x = (
      /** @type {V[]} */
      f(o)
    ), N = x.length, F = /* @__PURE__ */ new Set(), J = (
      /** @type {Batch} */
      $
    ), P = Ts() || dr, R = 0; R < N; R += 1) {
      var T = x[R], B = n(T, R), Q = b ? null : i.get(B);
      Q ? (Q.v && Xn(Q.v, T), Q.i && Xn(Q.i, R), P && J.unskip_effect(Q.e)) : (Q = Uo(
        i,
        b ? l : Ka(),
        T,
        B,
        R,
        a,
        t,
        r
      ), b || (Q.e.f |= ye), P && J.unskip_new_effect(Q.e), i.set(B, Q)), F.add(B);
    }
    if (N === 0 && s && !d && (b ? d = Tt(() => s(l)) : (d = Tt(() => s(Ka())), d.f |= ye, P && J.unskip_new_effect(d))), P && d !== null && (N === 0 ? J.unskip_effect(d) : J.skip_effect(d)), N > F.size && ni(), !b || P) {
      if (u.set(J, F), P) {
        if (i.size !== F.size)
          for (const [me, Se] of i)
            F.has(me) || J.skip_effect(Se.e);
        J.oncommit(m), J.ondiscard(v);
      } else if (m(J), J !== null && J.has_skipped_branches) {
        for (const me of F) {
          var ie = i.get(me);
          ie !== void 0 && J.unskip_effect(ie.e);
        }
        N === 0 && d !== null && J.unskip_effect(d);
      }
    }
    f(o);
  }), S = { effect: w, flags: t, items: i, pending: u, outrogroups: null, fallback: d };
}
function mr(e) {
  for (; e !== null && (e.f & Ve) === 0; )
    e = e.next;
  return e;
}
function Vo(e, t, r, n, a) {
  var R;
  var s = t.length, l = e.items, i = mr(e.effect.first), h, d = null, o = [], u = [], c, m, v, k;
  for (k = 0; k < s; k += 1) {
    if (c = t[k], m = a(c, k), v = /** @type {EachItem} */
    l.get(m).e, e.outrogroups !== null)
      for (const T of e.outrogroups)
        T.pending.delete(v), T.done.delete(v);
    if ((v.f & Te) !== 0 && Mt(v), (v.f & ye) !== 0)
      if (v.f ^= ye, v === i)
        yr(v, null, r), Mt(v);
      else {
        var w = d ? d.next : i;
        v === e.effect.last && (e.effect.last = v.prev), v.prev && (v.prev.next = v.next), v.next && (v.next.prev = v.prev), Xe(e, d, v), Xe(e, v, w), yr(v, w, r), Mt(v), d = v, o = [], u = [], i = mr(d.next);
        continue;
      }
    if (v !== i) {
      if (h !== void 0 && h.has(v)) {
        if (o.length < u.length) {
          var S = u[0], b;
          d = S.prev;
          var x = o[0], N = o[o.length - 1];
          for (b = 0; b < o.length; b += 1)
            yr(o[b], S, r);
          for (b = 0; b < u.length; b += 1)
            h.delete(u[b]);
          Xe(e, x.prev, N.next), Xe(e, d, x), Xe(e, N, S), i = S, d = N, k -= 1, o = [], u = [];
        } else
          h.delete(v), yr(v, i, r), Xe(e, v.prev, v.next), Xe(e, v, d === null ? e.effect.first : d.next), Xe(e, d, v), d = v;
        continue;
      }
      for (o = [], u = []; i !== null && i !== v; )
        (h ?? (h = /* @__PURE__ */ new Set())).add(i), u.push(i), i = mr(i.next);
      if (i === null)
        continue;
    }
    (v.f & ye) === 0 && o.push(v), d = v, i = mr(v.next);
  }
  if (e.outrogroups !== null) {
    for (const T of e.outrogroups)
      T.pending.size === 0 && (sa(e, bn(T.done)), (R = e.outrogroups) == null || R.delete(T));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || h !== void 0) {
    var F = [];
    if (h !== void 0)
      for (v of h)
        (v.f & Te) === 0 && F.push(v);
    for (; i !== null; )
      (i.f & (Te | ye)) === 0 && i !== e.fallback && F.push(i), i = mr(i.next);
    var J = F.length;
    if (J > 0) {
      var P = s === 0 ? r : null;
      Jo(e, F, P);
    }
  }
}
function Uo(e, t, r, n, a, s, l, i) {
  var h = (l & Wl) !== 0 ? (l & Kl) === 0 ? /* @__PURE__ */ Ai(r, !1, !1) : Mr(r) : null, d = (l & Yl) !== 0 ? Mr(a) : null;
  return {
    v: h,
    i: d,
    e: Tt(() => (s(t, h ?? r, d ?? a, i), () => {
      e.delete(n);
    }))
  };
}
function yr(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, a = e.nodes.end, s = t && (t.f & ye) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; n !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Jr(n)
      );
      if (wn(s, n), n === a)
        return;
      n = l;
    }
}
function Xe(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Qt(e, t) {
  Rs(() => {
    var a, s;
    e = ((s = (a = re == null ? void 0 : re.parent) == null ? void 0 : a.nodes) == null ? void 0 : s.start) ?? e;
    var r = e.getRootNode(), n = (
      /** @type {ShadowRoot} */
      r.host ? (
        /** @type {ShadowRoot} */
        r
      ) : (
        /** @type {Document} */
        r.head ?? /** @type {Document} */
        r.ownerDocument.head
      )
    );
    if (!/** @type {Element} */
    n.querySelector("#" + t.hash)) {
      const l = Ms("style");
      l.id = t.hash, Bi(l, t.code), wt(n, l);
    }
  });
}
function Ot(e, t, r, n, a, s) {
  var l = (
    /** @type {any} */
    e[Vn]
  );
  if (l !== r || l === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  fa) {
    var i = Io(r, n);
    i == null ? xn(e, "class") : e.className = i, e[Vn] = r;
  }
  return s;
}
function ja(e, t, r, n) {
  var a = (
    /** @type {any} */
    e[Un]
  );
  if (a !== t || fa) {
    var s = Fo(t);
    s == null ? xn(e, "style") : Zi(
      /** @type {HTMLElement} */
      e,
      s
    ), e[Un] = t;
  }
  return n;
}
function Ho(e, t) {
  t ? Yi(e, "selected") || Ns(e, "selected", "") : xn(e, "selected");
}
function Wo(e, t) {
  var r = e.__defaultValue, n = e.multiple, a = n ? r ?? [] : null;
  if (!(n && !Yt(a))) {
    e.selectedIndex;
    for (var s of e.options) {
      var l = $t(s);
      Ho(
        s,
        n ? Ws(
          /** @type {any[]} */
          a,
          l
        ) : Es(l, r)
      );
    }
  }
}
function _l(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Yt(t))
      return $l();
    for (var n of e.options)
      n.selected = Ws(t, $t(n));
    return;
  }
  for (n of e.options) {
    var a = $t(n);
    if (Es(a, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Dn(e) {
  var t = new MutationObserver((r) => {
    r.every(Yo) || ("__defaultValue" in e && Wo(e), "__value" in e && _l(e, e.__value));
  });
  t.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), ro(() => {
    t.disconnect();
  });
}
function Ln(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet(), a = !0;
  ga(e, "change", (s) => {
    var l = s ? "[selected]" : ":checked", i;
    if (e.multiple)
      i = [].map.call(e.querySelectorAll(l), $t);
    else {
      var h = e.querySelector(l) ?? // will fall back to first non-disabled option if no option is selected
      e.querySelector("option:not([disabled])");
      i = h && $t(h);
    }
    r(i), e.__value = i, $ !== null && n.add($);
  }), Rs(() => {
    var s = t();
    if (e === document.activeElement && n.has(
      /** @type {Batch} */
      ue
    )) {
      if (e.multiple && Yt(s))
        for (let i = 0; i < s.length; i++) s[i];
      return;
    }
    if (_l(e, s, a), a && s === void 0) {
      var l = e.querySelector(":checked");
      l !== null && (s = $t(l), r(s));
    }
    e.__value = s, a = !1;
  });
}
function $t(e) {
  return "__value" in e ? e.__value : e.value;
}
function Yo(e) {
  if (
    /** @type {Element} */
    e.target.closest("selectedcontent") !== null
  )
    return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((r) => r.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
const Ko = Symbol("is custom element"), Qo = Symbol("is html");
function De(e, t, r) {
  var n = Sn(e);
  t in n && n[t] === r || (n[t] = r, e[t] = r);
}
function gr(e, t) {
  var r = Sn(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // Only skip when `value` is a string (e.g. `<input>` / `<textarea>`): numeric
  // getters like `progress.value` and `meter.value` return a clamped number (or `0`
  // when unset), so `element.value === value` can match even when the underlying
  // attribute is stale or missing.
  typeof t == "string" && /** @type {any} */
  e.value === t || Ui(e, t);
}
function Zo(e, t) {
  var r = Sn(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && Hi(e, t);
}
function ut(e, t, r, n) {
  var a = Sn(e), s = a[t];
  s !== (a[t] = r) && (r == null ? xn(e, t) : typeof r != "string" && Xo(e).has(t) ? e[t] = r : Ns(e, t, r));
}
function Sn(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Wr] ?? (e[Wr] = {
      [Ko]: Os(e).includes("-"),
      [Qo]: e.namespaceURI === Zl
    })
  );
}
var Qa = /* @__PURE__ */ new Map();
function Xo(e) {
  var t = Wi(e, "is"), r = t || Os(e), n = Qa.get(r);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Qa.set(r, n);
  for (var a, s = e, l = Element.prototype; l !== s; ) {
    a = Il(s);
    for (var i in a)
      a[i].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      i !== "innerHTML" && i !== "textContent" && i !== "innerText" && n.add(i);
    s = ss(s);
  }
  return n;
}
function yt(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  ga(e, "input", async (a) => {
    var s = a ? e.defaultValue : e.value;
    if (s = Rn(e) ? In(s) : s, r(s), $ !== null && n.add($), await wo(), s !== (s = t())) {
      var l = e.selectionStart, i = e.selectionEnd, h = e.value.length;
      if (e.value = s ?? "", i !== null) {
        var d = e.value.length;
        l === i && i === h && d > h ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = l, e.selectionEnd = Math.min(i, d));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Vt(t) == null && e.value && (r(Rn(e) ? In(e.value) : e.value), $ !== null && n.add($)), Is(() => {
    var a = t();
    e === document.activeElement && n.has(
      /** @type {Batch} */
      ue
    ) || Rn(e) && a === In(e.value) || e.type === "date" && !a && !e.value || a !== e.value && (e.value = a ?? "");
  });
}
function Za(e, t, r = t) {
  ga(e, "change", (n) => {
    var a = n ? e.defaultChecked : e.checked;
    r(a);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  Vt(t) == null && r(e.checked), Is(() => {
    var n = t();
    e.checked = !!n;
  });
}
function Rn(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function In(e) {
  return e === "" ? null : +e;
}
function $o(e) {
  Le === null && ri(), no(() => {
    const t = Vt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
Li();
const eu = "5";
var ns;
typeof window < "u" && ((ns = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (ns.v = /* @__PURE__ */ new Set())).add(eu);
async function Ie(e, t, r = {}, n) {
  return await e.network.json(`tools/${t}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r),
    signal: n
  });
}
function pl(e) {
  throw new Error(`Unhandled JobPhase: ${String(e)}`);
}
function tu(e) {
  switch (e) {
    case "planned":
      return "Planned";
    case "running_sft":
      return "Running SFT";
    case "running_dpo":
      return "Running DPO";
    case "exporting_gguf":
      return "Exporting GGUF";
    case "evaluating_gate":
      return "Evaluating Gate";
    case "succeeded":
      return "Succeeded";
    case "preempted":
      return "Preempted";
    case "cancelled":
      return "Cancelled";
    case "rejected_by_gate":
      return "Rejected by Gate";
    case "failed":
      return "Failed";
    default:
      return pl(e);
  }
}
function ru(e) {
  switch (e) {
    case "succeeded":
      return "good";
    case "running_sft":
    case "running_dpo":
    case "exporting_gguf":
    case "evaluating_gate":
    case "preempted":
      return "warn";
    case "failed":
    case "cancelled":
    case "rejected_by_gate":
      return "bad";
    case "planned":
      return "neutral";
    default:
      return pl(e);
  }
}
function nu(e) {
  return e === "planned" || e === "preempted";
}
function au(e) {
  return e === "planned" || e === "preempted" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
}
function su(e) {
  return e === "succeeded";
}
function lu(e) {
  return e.recipe ? e.recipe : e.train_dpo_path ? "sft-dpo-lora" : "sft-lora";
}
function iu(e) {
  if (!(e != null && e.total) || e.total <= 0) return null;
  const t = e.completed ?? 0;
  return Math.min(100, Math.max(0, Math.round(t / e.total * 100)));
}
function hl(e) {
  const t = e.observation_state;
  return t.startsWith("not_granted") ? {
    pillLabel: "Observation Off",
    tone: "warn",
    needsGrant: !0,
    shortState: "Not granted"
  } : t.startsWith("host_unsupported") ? {
    pillLabel: "Host Unsupported",
    tone: "warn",
    needsGrant: !1,
    shortState: "Host unsupported"
  } : e.idle_gpu ? {
    pillLabel: "Idle GPU",
    tone: "good",
    needsGrant: !1,
    shortState: t
  } : e.active_job_id ? {
    pillLabel: "Training Active",
    tone: "warn",
    needsGrant: !1,
    shortState: t
  } : e.active_inference_count > 0 ? {
    pillLabel: "Inference Active",
    tone: "warn",
    needsGrant: !1,
    shortState: t
  } : {
    pillLabel: "Observation Unavailable",
    tone: "warn",
    needsGrant: !1,
    shortState: t
  };
}
function ml(e) {
  if (e == null || !Number.isFinite(e) || e < 0) return "—";
  if (e < 1024) return `${e} B`;
  const t = ["KiB", "MiB", "GiB", "TiB"];
  let r = e / 1024, n = 0;
  for (; r >= 1024 && n < t.length - 1; )
    r /= 1024, n += 1;
  return `${r >= 10 ? r.toFixed(1) : r.toFixed(2)} ${t[n]}`;
}
function Fn(e) {
  return e == null || !Number.isFinite(e) || e < 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} GiB` : `${Math.round(e)} MiB`;
}
function Xa(e) {
  if (e == null || !Number.isFinite(e) || e <= 0) return "—";
  const t = new Date(e * 1e3);
  return Number.isNaN(t.getTime()) ? "—" : t.toISOString().replace("T", " ").slice(0, 16) + "Z";
}
function ou(e) {
  const t = e.capturePath.trim(), r = e.outDir.trim();
  if (!t) throw new Error("Capture JSONL path is required.");
  if (!r) throw new Error("Dataset output directory is required.");
  if (e.mode === "open_traffic") {
    const a = e.holdoutTasksPath.trim();
    return {
      capture_paths: [t],
      out_dir: r,
      open_traffic: !0,
      ...a ? { holdout_tasks_path: a } : {},
      secret_policy: e.secretPolicy,
      recover_verified_drafts: e.recoverVerifiedDrafts
    };
  }
  const n = e.tasksPath.trim();
  if (!n)
    throw new Error("Benchmark tasks JSONL path is required unless open-traffic mode is selected.");
  return {
    capture_paths: [t],
    tasks_path: n,
    out_dir: r,
    open_traffic: !1,
    secret_policy: e.secretPolicy,
    recover_verified_drafts: e.recoverVerifiedDrafts
  };
}
function uu(e) {
  const t = e.baseModel.trim(), r = e.trainSftPath.trim(), n = e.outputDir.trim(), a = e.trainDpoPath.trim();
  if (!t) throw new Error("Base model is required.");
  if (!r) throw new Error("SFT JSONL path is required.");
  if (!n) throw new Error("Output directory is required.");
  if (e.recipe === "sft-dpo-lora" && !a)
    throw new Error("DPO JSONL path is required for recipe 'sft-dpo-lora'.");
  return {
    base_model: t,
    recipe: e.recipe,
    train_sft_path: r,
    ...e.recipe === "sft-dpo-lora" ? { train_dpo_path: a } : {},
    output_dir: n,
    export_gguf: e.exportGguf
  };
}
function tn(e) {
  return e instanceof Error ? e.message : String(e);
}
function gl(e) {
  const t = e.tokens, r = {
    "--md-bg": `var(--color-background, ${t.background || "#0f1115"})`,
    "--md-fg": `var(--color-foreground, ${t.foreground || "#eef2f6"})`,
    "--md-muted": "var(--color-muted-foreground, var(--color-fg-dim, #94a3b8))",
    "--md-panel": `var(--color-panel, ${t.panel || "rgba(255,255,255,0.04)"})`,
    "--md-panel-strong": `var(--color-panel-strong, ${t.panelStrong || "rgba(255,255,255,0.07)"})`,
    "--md-border": `var(--color-border, ${t.border || "rgba(255,255,255,0.14)"})`,
    "--md-border-soft": `var(--color-border-soft, ${t.borderSoft || "rgba(255,255,255,0.08)"})`,
    "--md-accent": `var(--color-accent, ${t.accent || "#3b82f6"})`,
    "--md-accent-ink": `var(--color-accent-ink, ${t.accentInk || "#ffffff"})`,
    "--md-good": `var(--color-good, ${t.good || "#22c55e"})`,
    "--md-warn": `var(--color-warn, ${t.warn || "#f59e0b"})`,
    "--md-bad": `var(--color-bad, ${t.bad || "#ef4444"})`,
    "--md-radius": `var(--radius, ${t.radius || "8px"})`,
    "--md-radius-lg": `var(--radius-lg, ${t.radiusLarge || "12px"})`
  };
  return Object.entries(r).map(([n, a]) => `${n}: ${a}`).join("; ");
}
var du = /* @__PURE__ */ z('<label class="svelte-17jdxoj">Benchmark tasks JSONL path <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-17jdxoj"/></label>'), fu = /* @__PURE__ */ z('<label class="svelte-17jdxoj">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-17jdxoj"/></label>'), vu = /* @__PURE__ */ z('<div class="span-2 svelte-17jdxoj"><dt class="svelte-17jdxoj">Time range</dt> <dd class="svelte-17jdxoj"> </dd></div>'), cu = /* @__PURE__ */ z('<dl class="inspect-grid svelte-17jdxoj"><div><dt class="svelte-17jdxoj">Lines (valid / total)</dt> <dd class="svelte-17jdxoj"> </dd></div> <div><dt class="svelte-17jdxoj">Synthesized / Multi-draft</dt> <dd class="svelte-17jdxoj"> </dd></div> <div><dt class="svelte-17jdxoj">Turns with secrets</dt> <dd> </dd></div> <div><dt class="svelte-17jdxoj">File size</dt> <dd class="svelte-17jdxoj"> </dd></div> <!></dl>'), _u = /* @__PURE__ */ z('<label class="svelte-17jdxoj">DPO JSONL path <input class="svelte-17jdxoj"/></label>'), pu = /* @__PURE__ */ z('<div class="two-col svelte-17jdxoj"><section class="panel svelte-17jdxoj" aria-label="Inspect and prepare captures"><h3 class="svelte-17jdxoj">Inspect &amp; Prepare Captures</h3> <div class="form svelte-17jdxoj"><label class="svelte-17jdxoj">Capture JSONL path <input placeholder="/path/to/moa-captures.jsonl" class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Verification mode <select class="svelte-17jdxoj"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <!> <div class="field-row svelte-17jdxoj"><label class="svelte-17jdxoj">Dataset output directory <input class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Secret policy <select class="svelte-17jdxoj"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <label class="chk svelte-17jdxoj"><input type="checkbox" class="svelte-17jdxoj"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <div class="row-actions svelte-17jdxoj"><button type="button" class="btn svelte-17jdxoj">Inspect</button> <button type="button" class="btn primary svelte-17jdxoj">Prepare Dataset</button></div> <!></div></section> <section class="panel svelte-17jdxoj" aria-label="Plan new distillation job"><h3 class="svelte-17jdxoj">Plan New Distillation Job</h3> <div class="form svelte-17jdxoj"><label class="svelte-17jdxoj">Base model <input class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Recipe <select class="svelte-17jdxoj"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class="svelte-17jdxoj">SFT JSONL path <input class="svelte-17jdxoj"/></label> <!> <label class="svelte-17jdxoj">Output directory <input class="svelte-17jdxoj"/></label> <label class="chk svelte-17jdxoj"><input type="checkbox" class="svelte-17jdxoj"/> <span>Export &amp; quantize GGUF after training</span></label> <div class="row-actions svelte-17jdxoj"><button type="button" class="btn primary svelte-17jdxoj">Plan Job</button></div></div></section></div>');
const hu = {
  hash: "svelte-17jdxoj",
  code: `.two-col.svelte-17jdxoj {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-17jdxoj {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-17jdxoj h3:where(.svelte-17jdxoj) {font-size:1rem;margin:0;}.form.svelte-17jdxoj {display:grid;gap:10px;}.field-row.svelte-17jdxoj {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}.form.svelte-17jdxoj label:where(.svelte-17jdxoj) {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.form.svelte-17jdxoj label.chk:where(.svelte-17jdxoj) {align-items:center;display:flex;gap:8px;}input.svelte-17jdxoj,
  select.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-17jdxoj:focus-visible,
  select.svelte-17jdxoj:focus-visible,
  .btn.svelte-17jdxoj:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-17jdxoj {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-17jdxoj {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-17jdxoj:disabled {cursor:not-allowed;opacity:0.5;}.inspect-grid.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(2, minmax(0, 1fr));margin:2px 0 0;padding:10px 12px;}.inspect-grid.svelte-17jdxoj dt:where(.svelte-17jdxoj) {color:var(--md-muted);font-size:0.78rem;}.inspect-grid.svelte-17jdxoj dd:where(.svelte-17jdxoj) {font-size:0.85rem;font-weight:600;margin:2px 0 0;}.span-2.svelte-17jdxoj {grid-column:1 / -1;}.warn-text.svelte-17jdxoj {color:var(--md-warn);}`
};
function mu(e, t) {
  At(t, !0), Qt(e, hu);
  let r = /* @__PURE__ */ K(""), n = /* @__PURE__ */ K("staging/dataset"), a = /* @__PURE__ */ K("open_traffic"), s = /* @__PURE__ */ K(""), l = /* @__PURE__ */ K(""), i = /* @__PURE__ */ K("redact"), h = /* @__PURE__ */ K(!0), d = /* @__PURE__ */ K("Qwen/Qwen3-4B"), o = /* @__PURE__ */ K("sft-dpo-lora"), u = /* @__PURE__ */ K("staging/dataset/train_sft.jsonl"), c = /* @__PURE__ */ K("staging/dataset/train_dpo.jsonl"), m = /* @__PURE__ */ K("staging/job-run"), v = /* @__PURE__ */ K(!0);
  const k = /* @__PURE__ */ Pe(() => t.busyOp === null && f(r).trim().length > 0 && f(n).trim().length > 0 && (f(a) === "open_traffic" || f(s).trim().length > 0)), w = /* @__PURE__ */ Pe(() => t.busyOp === null && f(d).trim().length > 0 && f(u).trim().length > 0 && f(m).trim().length > 0 && (f(o) === "sft-lora" || f(c).trim().length > 0));
  async function S() {
    const D = ou({
      capturePath: f(r),
      outDir: f(n),
      mode: f(a),
      tasksPath: f(s),
      holdoutTasksPath: f(l),
      secretPolicy: f(i),
      recoverVerifiedDrafts: f(h)
    });
    await t.onPrepareDataset(D) && (V(u, `${D.out_dir}/train_sft.jsonl`), V(c, `${D.out_dir}/train_dpo.jsonl`));
  }
  async function b() {
    const D = uu({
      baseModel: f(d),
      recipe: f(o),
      trainSftPath: f(u),
      trainDpoPath: f(c),
      outputDir: f(m),
      exportGguf: f(v)
    });
    await t.onPlanJob(D);
  }
  var x = pu(), N = g(x), F = p(g(N), 2), J = g(F), P = p(g(J)), R = p(J, 2), T = p(g(R)), B = g(T);
  B.value = B.__value = "open_traffic";
  var Q = p(B);
  Q.value = Q.__value = "benchmark_tasks", Dn(T);
  var ie = p(R, 2);
  {
    var me = (D) => {
      var Ue = du(), xt = p(g(Ue));
      yt(xt, () => f(s), (Rt) => V(s, Rt)), y(D, Ue);
    }, Se = (D) => {
      var Ue = fu(), xt = p(g(Ue));
      yt(xt, () => f(l), (Rt) => V(l, Rt)), y(D, Ue);
    };
    A(ie, (D) => {
      f(a) === "benchmark_tasks" ? D(me) : D(Se, -1);
    });
  }
  var Re = p(ie, 2), ze = g(Re), H = p(g(ze)), j = p(ze, 2), O = p(g(j)), se = g(O);
  se.value = se.__value = "redact";
  var we = p(se);
  we.value = we.__value = "drop";
  var E = p(we);
  E.value = E.__value = "off", Dn(O);
  var G = p(Re, 2), ne = g(G), Ee = p(G, 2), xe = g(Ee), te = p(xe, 2), fe = p(Ee, 2);
  {
    var oe = (D) => {
      var Ue = cu(), xt = g(Ue), Rt = p(g(xt), 2), jl = W(Rt), Pa = p(xt, 2), Sl = p(g(Pa), 2), El = W(Sl), Ta = p(Pa, 2), Ma = p(g(Ta), 2), ql = W(Ma, !0), Na = p(Ta, 2), Pl = p(g(Na), 2), Tl = W(Pl, !0), Ml = p(Na, 2);
      {
        var Nl = (hr) => {
          var Oa = vu(), Ol = p(g(Oa), 2), zl = W(Ol);
          I(
            (Cl, Al) => C(zl, `${Cl ?? ""} →
                ${Al ?? ""}`),
            [
              () => Xa(t.captureSummary.oldest_ts_unix_secs),
              () => Xa(t.captureSummary.newest_ts_unix_secs)
            ]
          ), y(hr, Oa);
        };
        A(Ml, (hr) => {
          (t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && hr(Nl);
        });
      }
      I(
        (hr) => {
          C(jl, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), C(El, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Ot(Ma, 1, vl(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-17jdxoj"), C(ql, t.captureSummary.turns_with_secrets), C(Tl, hr);
        },
        [() => ml(t.captureSummary.file_bytes)]
      ), y(D, Ue);
    };
    A(fe, (D) => {
      t.captureSummary && D(oe);
    });
  }
  var ce = p(N, 2), Y = p(g(ce), 2), le = g(Y), q = p(g(le)), _e = p(le, 2), de = p(g(_e)), Ze = g(de);
  Ze.value = Ze.__value = "sft-dpo-lora";
  var Gr = p(Ze);
  Gr.value = Gr.__value = "sft-lora", Dn(de);
  var Br = p(_e, 2), En = p(g(Br)), pr = p(Br, 2);
  {
    var qn = (D) => {
      var Ue = _u(), xt = p(g(Ue));
      yt(xt, () => f(c), (Rt) => V(c, Rt)), y(D, Ue);
    };
    A(pr, (D) => {
      f(o) === "sft-dpo-lora" && D(qn);
    });
  }
  var Sa = p(pr, 2), xl = p(g(Sa)), Ea = p(Sa, 2), yl = g(Ea), kl = p(Ea, 2), qa = W(kl);
  I(
    (D) => {
      De(xe, "disabled", D), De(te, "disabled", !f(k)), De(qa, "disabled", !f(w));
    },
    [() => !f(r).trim() || t.busyOp !== null]
  ), yt(P, () => f(r), (D) => V(r, D)), Ln(T, () => f(a), (D) => V(a, T.multiple ? Nn(f(a), D) : D)), yt(H, () => f(n), (D) => V(n, D)), Ln(O, () => f(i), (D) => V(i, O.multiple ? Nn(f(i), D) : D)), Za(ne, () => f(h), (D) => V(h, D)), ae("click", xe, () => t.onInspectCapture(f(r).trim())), ae("click", te, S), yt(q, () => f(d), (D) => V(d, D)), Ln(de, () => f(o), (D) => V(o, de.multiple ? Nn(f(o), D) : D)), yt(En, () => f(u), (D) => V(u, D)), yt(xl, () => f(m), (D) => V(m, D)), Za(yl, () => f(v), (D) => V(v, D)), ae("click", qa, b), y(e, x), Dt();
}
Kt(["click"]);
const gu = (e, t = Gn, r = Gn) => {
  var n = ku(), a = mt(n);
  {
    var s = (o) => {
      var u = bu(), c = g(u);
      ut(c, "aria-valuemin", 0), ut(c, "aria-valuemax", 100);
      var m = W(c), v = p(c, 2), k = g(v), w = p(k);
      {
        var S = (b) => {
          var x = be();
          I(() => C(x, `(${t().progress.completed ?? ""}/${t().progress.total ?? ""})`)), y(b, x);
        };
        A(w, (b) => {
          var x, N;
          ((x = t().progress) == null ? void 0 : x.completed) != null && ((N = t().progress) == null ? void 0 : N.total) != null && b(S);
        });
      }
      I(() => {
        var b;
        ut(c, "aria-label", `${t().id ?? ""} progress`), ut(c, "aria-valuenow", r()), ja(m, `width: ${r() ?? ""}%`), C(k, `${((b = t().progress) == null ? void 0 : b.stage) ?? "" ?? ""} ${r() ?? ""}% `);
      }), y(o, u);
    }, l = (o) => {
      var u = wu(), c = W(u, !0);
      I(() => C(c, t().progress.stage)), y(o, u);
    }, i = (o) => {
      var u = xu();
      y(o, u);
    };
    A(a, (o) => {
      var u;
      r() !== null ? o(s) : (u = t().progress) != null && u.stage ? o(l, 1) : o(i, -1);
    });
  }
  var h = p(a, 2);
  {
    var d = (o) => {
      var u = yu(), c = g(u);
      {
        var m = (b) => {
          var x = be();
          I((N) => C(x, `loss ${N ?? ""}`), [() => t().progress.loss.toFixed(4)]), y(b, x);
        };
        A(c, (b) => {
          var x;
          ((x = t().progress) == null ? void 0 : x.loss) != null && b(m);
        });
      }
      var v = p(c, 2);
      {
        var k = (b) => {
          var x = be("·");
          y(b, x);
        };
        A(v, (b) => {
          var x, N;
          ((x = t().progress) == null ? void 0 : x.loss) != null && ((N = t().progress) != null && N.message) && b(k);
        });
      }
      var w = p(v, 2);
      {
        var S = (b) => {
          var x = be();
          I(() => C(x, t().progress.message)), y(b, x);
        };
        A(w, (b) => {
          var x;
          (x = t().progress) != null && x.message && b(S);
        });
      }
      y(o, u);
    };
    A(h, (o) => {
      var u, c;
      (((u = t().progress) == null ? void 0 : u.loss) != null || (c = t().progress) != null && c.message) && o(d);
    });
  }
  y(e, n);
};
var bu = /* @__PURE__ */ z('<div class="prog svelte-66ywof"><div class="bar svelte-66ywof" role="progressbar"><div class="fill svelte-66ywof"></div></div> <span> <!></span></div>'), wu = /* @__PURE__ */ z('<span class="muted svelte-66ywof"> </span>'), xu = /* @__PURE__ */ z('<span class="muted svelte-66ywof">—</span>'), yu = /* @__PURE__ */ z('<div class="muted svelte-66ywof"><!> <!> <!></div>'), ku = /* @__PURE__ */ z("<!> <!>", 1), ju = /* @__PURE__ */ z('<p class="muted svelte-66ywof">Loading distillation jobs…</p>'), Su = /* @__PURE__ */ z('<p class="muted svelte-66ywof">No distillation jobs yet. Use <strong>Capture &amp; New Job</strong> or run <code>mesh-distill job plan</code>.</p>'), $a = /* @__PURE__ */ z('<div class="detail svelte-66ywof"> </div>'), Eu = /* @__PURE__ */ z('<button type="button" class="btn primary svelte-66ywof"> </button>'), qu = /* @__PURE__ */ z('<button type="button" class="btn svelte-66ywof">Cancel</button>'), Pu = /* @__PURE__ */ z('<button type="button" class="btn primary svelte-66ywof">Promote</button>'), Tu = /* @__PURE__ */ z('<tr><td class="svelte-66ywof"><button type="button" class="link svelte-66ywof"> </button> <!> <!></td><td class="svelte-66ywof"><div> </div> <div class="muted svelte-66ywof"> </div></td><td class="svelte-66ywof"><span> </span></td><td class="svelte-66ywof"><!></td><td class="row-actions svelte-66ywof"><!> <!> <!> <button type="button" class="btn svelte-66ywof"> </button></td></tr>'), Mu = /* @__PURE__ */ z('<div class="table-wrap svelte-66ywof"><table class="svelte-66ywof"><thead><tr><th class="svelte-66ywof">Job</th><th class="svelte-66ywof">Model &amp; Recipe</th><th class="svelte-66ywof">Phase</th><th class="svelte-66ywof">Progress</th><th class="svelte-66ywof">Actions</th></tr></thead><tbody></tbody></table></div>'), Nu = /* @__PURE__ */ z('<p class="muted svelte-66ywof"><code> </code></p>'), Ou = /* @__PURE__ */ z('<pre class="logs svelte-66ywof"> </pre>'), zu = /* @__PURE__ */ z('<p class="muted svelte-66ywof">No worker log lines recorded yet.</p>'), Cu = /* @__PURE__ */ z('<h4 class="svelte-66ywof">Eval Server Log</h4> <pre class="logs svelte-66ywof"> </pre>', 1), Au = /* @__PURE__ */ z('<section class="panel svelte-66ywof"><div class="panel-hdr svelte-66ywof"><div><h3 class="svelte-66ywof"> </h3> <!></div> <button type="button" class="btn svelte-66ywof">Close</button></div> <!> <!></section>'), Du = /* @__PURE__ */ z('<section class="panel svelte-66ywof" aria-label="Distillation jobs"><!></section> <!>', 1);
const Lu = {
  hash: "svelte-66ywof",
  code: `.panel.svelte-66ywof {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:10px;padding:14px 16px;}.panel-hdr.svelte-66ywof {align-items:flex-start;display:flex;gap:12px;justify-content:space-between;}.panel-hdr.svelte-66ywof h3:where(.svelte-66ywof),
  .panel.svelte-66ywof h4:where(.svelte-66ywof) {font-size:1rem;margin:0;}.muted.svelte-66ywof,
  .detail.svelte-66ywof {color:var(--md-muted);font-size:0.85rem;margin:0;}.detail.svelte-66ywof {font-size:0.78rem;margin-top:2px;}.table-wrap.svelte-66ywof {overflow-x:auto;}table.svelte-66ywof {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-66ywof,
  td.svelte-66ywof {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;vertical-align:top;}th.svelte-66ywof {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}tr.selected.svelte-66ywof {background:var(--md-panel);}.link.svelte-66ywof {background:none;border:none;border-radius:var(--md-radius);color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.link.svelte-66ywof:focus-visible,
  .btn.svelte-66ywof:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-66ywof:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-66ywof {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-66ywof {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.prog.svelte-66ywof {display:grid;font-size:0.78rem;gap:4px;min-width:140px;}.bar.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-66ywof {background:var(--md-accent);height:100%;}.row-actions.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;}.logs.svelte-66ywof {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;max-height:280px;overflow:auto;padding:10px 12px;white-space:pre-wrap;}`
};
function Ru(e, t) {
  At(t, !0), Qt(e, Lu);
  const r = /* @__PURE__ */ Pe(() => t.jobs.find((u) => u.id === t.selectedJobId) ?? null);
  var n = Du(), a = mt(n), s = g(a);
  {
    var l = (u) => {
      var c = ju();
      y(u, c);
    }, i = (u) => {
      var c = Su();
      y(u, c);
    }, h = (u) => {
      var c = Mu(), m = g(c), v = p(g(m));
      Bo(v, 21, () => t.jobs, (k) => k.id, (k, w) => {
        var S = Tu(), b = g(S), x = g(b), N = W(x, !0), F = p(x, 2);
        {
          var J = (Y) => {
            var le = $a(), q = W(le, !0);
            I(() => C(q, f(w).last_detail)), y(Y, le);
          };
          A(F, (Y) => {
            f(w).last_detail && Y(J);
          });
        }
        var P = p(F, 2);
        {
          var R = (Y) => {
            var le = $a(), q = W(le);
            I(() => C(q, `Preempted ${f(w).preempt_count ?? ""}×`)), y(Y, le);
          };
          A(P, (Y) => {
            f(w).preempt_count > 0 && Y(R);
          });
        }
        var T = p(b), B = g(T), Q = W(B, !0), ie = p(B, 2), me = W(ie), Se = p(T), Re = g(Se), ze = W(Re, !0), H = p(Se), j = g(H);
        {
          let Y = /* @__PURE__ */ Pe(() => iu(f(w).progress));
          gu(j, () => f(w), () => f(Y));
        }
        var O = p(H), se = g(O);
        {
          var we = (Y) => {
            var le = Eu(), q = W(le, !0);
            I(() => {
              De(le, "disabled", t.busyOp !== null), C(q, f(w).phase === "preempted" ? "Resume" : "Run");
            }), ae("click", le, () => t.onRunJob(f(w).id)), y(Y, le);
          }, E = /* @__PURE__ */ Pe(() => nu(f(w).phase));
          A(se, (Y) => {
            f(E) && Y(we);
          });
        }
        var G = p(se, 2);
        {
          var ne = (Y) => {
            var le = qu();
            I(() => De(le, "disabled", t.busyOp !== null)), ae("click", le, () => t.onCancelJob(f(w).id)), y(Y, le);
          }, Ee = /* @__PURE__ */ Pe(() => au(f(w).phase));
          A(G, (Y) => {
            f(Ee) && Y(ne);
          });
        }
        var xe = p(G, 2);
        {
          var te = (Y) => {
            var le = Pu();
            I(() => De(le, "disabled", t.busyOp !== null)), ae("click", le, () => t.onPromoteJob(f(w).id)), y(Y, le);
          }, fe = /* @__PURE__ */ Pe(() => su(f(w).phase));
          A(xe, (Y) => {
            f(fe) && Y(te);
          });
        }
        var oe = p(xe, 2), ce = W(oe, !0);
        I(
          (Y, le, q) => {
            Ot(S, 1, vl(t.selectedJobId === f(w).id ? "selected" : ""), "svelte-66ywof"), ut(x, "aria-expanded", t.selectedJobId === f(w).id), C(N, f(w).id), C(Q, f(w).spec.base_model), C(me, `${Y ?? ""} · ${f(w).spec.quant_type ?? ""}`), Ot(Re, 1, `pill ${le ?? ""}`, "svelte-66ywof"), C(ze, q), C(ce, t.selectedJobId === f(w).id ? "Hide Logs" : "Logs");
          },
          [
            () => lu(f(w).spec),
            () => ru(f(w).phase),
            () => tu(f(w).phase)
          ]
        ), ae("click", x, () => t.onSelectJob(f(w).id)), ae("click", oe, () => t.onSelectJob(f(w).id)), y(k, S);
      }), y(u, c);
    };
    A(s, (u) => {
      t.loading && t.jobs.length === 0 ? u(l) : t.jobs.length === 0 ? u(i, 1) : u(h, -1);
    });
  }
  var d = p(a, 2);
  {
    var o = (u) => {
      var c = Au(), m = g(c), v = g(m), k = g(v), w = W(k), S = p(k, 2);
      {
        var b = (T) => {
          var B = Nu(), Q = g(B), ie = W(Q, !0);
          I(() => C(ie, t.jobLogs.worker_log_path)), y(T, B);
        };
        A(S, (T) => {
          var B;
          (B = t.jobLogs) != null && B.worker_log_path && T(b);
        });
      }
      var x = p(v, 2), N = p(m, 2);
      {
        var F = (T) => {
          var B = Ou(), Q = W(B, !0);
          I((ie) => C(Q, ie), [() => t.jobLogs.worker_log_tail.join(`
`)]), y(T, B);
        }, J = (T) => {
          var B = zu();
          y(T, B);
        };
        A(N, (T) => {
          t.jobLogs && t.jobLogs.worker_log_tail.length > 0 ? T(F) : T(J, -1);
        });
      }
      var P = p(N, 2);
      {
        var R = (T) => {
          var B = Cu(), Q = p(mt(B), 2), ie = W(Q, !0);
          I((me) => C(ie, me), [() => t.jobLogs.eval_server_log_tail.join(`
`)]), y(T, B);
        };
        A(P, (T) => {
          t.jobLogs && t.jobLogs.eval_server_log_tail.length > 0 && T(R);
        });
      }
      I(() => {
        ut(c, "aria-label", `Job logs for ${f(r).id ?? ""}`), C(w, `Logs · ${f(r).id ?? ""}`);
      }), ae("click", x, () => t.onSelectJob(f(r).id)), y(u, c);
    };
    A(d, (u) => {
      f(r) && u(o);
    });
  }
  y(e, n), Dt();
}
Kt(["click"]);
var Iu = /* @__PURE__ */ z('<p class="muted svelte-1hqtlak"><code> </code></p>'), Fu = /* @__PURE__ */ z('<button type="button" class="btn svelte-1hqtlak">Rollback to Previous</button>'), Ju = /* @__PURE__ */ z('<span class="pill good svelte-1hqtlak">Present</span>'), Gu = /* @__PURE__ */ z('<span class="pill bad svelte-1hqtlak">Missing on Disk</span>'), Bu = /* @__PURE__ */ z('<span class="pill good svelte-1hqtlak">Verified</span>'), Vu = /* @__PURE__ */ z('<span class="pill bad svelte-1hqtlak">Digest Mismatch</span>'), Uu = /* @__PURE__ */ z('<span class="pill svelte-1hqtlak">Unchecked</span>'), Hu = /* @__PURE__ */ z('<span class="muted svelte-1hqtlak">(file not on disk)</span>'), Wu = /* @__PURE__ */ z("<code> </code> <!>", 1), Yu = /* @__PURE__ */ z('<span class="muted svelte-1hqtlak">None recorded</span>'), Ku = /* @__PURE__ */ z('<dl class="kv svelte-1hqtlak"><dt class="svelte-1hqtlak">Active GGUF</dt> <dd class="inline-meta svelte-1hqtlak"><code> </code> <!></dd> <dt class="svelte-1hqtlak">Size</dt> <dd class="svelte-1hqtlak"> </dd> <dt class="svelte-1hqtlak">SHA-256</dt> <dd class="inline-meta svelte-1hqtlak"><code> </code> <!></dd> <dt class="svelte-1hqtlak">Rollback Target</dt> <dd class="svelte-1hqtlak"><!></dd></dl>'), Qu = /* @__PURE__ */ z(`<p class="muted svelte-1hqtlak">No promoted model in <code> </code> yet. Promote a verified
      job that passes the Go/No-Go gate to activate it here.</p>`), Zu = /* @__PURE__ */ z('<section class="panel svelte-1hqtlak" aria-label="Promoted model slot"><div class="panel-hdr svelte-1hqtlak"><div><h3 class="svelte-1hqtlak">Promoted Model Slot</h3> <!></div> <!></div> <!></section>');
const Xu = {
  hash: "svelte-1hqtlak",
  code: ".panel.svelte-1hqtlak {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hqtlak {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel-hdr.svelte-1hqtlak h3:where(.svelte-1hqtlak) {font-size:1rem;margin:0 0 2px;}.muted.svelte-1hqtlak {color:var(--md-muted);font-size:0.85rem;margin:0;}.kv.svelte-1hqtlak {display:grid;gap:10px 16px;grid-template-columns:minmax(120px, auto) 1fr;margin:0;}.kv.svelte-1hqtlak dt:where(.svelte-1hqtlak) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1hqtlak dd:where(.svelte-1hqtlak) {font-size:0.9rem;margin:0;word-break:break-all;}.inline-meta.svelte-1hqtlak {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1hqtlak:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1hqtlak:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hqtlak {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hqtlak {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-1hqtlak {border-color:var(--md-bad);color:var(--md-bad);}"
};
function $u(e, t) {
  At(t, !0), Qt(e, Xu);
  var r = Zu(), n = g(r), a = g(n), s = p(g(a), 2);
  {
    var l = (c) => {
      var m = Iu(), v = g(m), k = W(v, !0);
      I(() => C(k, t.slot.slot_dir)), y(c, m);
    };
    A(s, (c) => {
      var m;
      (m = t.slot) != null && m.slot_dir && c(l);
    });
  }
  var i = p(a, 2);
  {
    var h = (c) => {
      var m = Fu();
      I(() => De(m, "disabled", t.busyOp !== null)), ae("click", m, function(...v) {
        var k;
        (k = t.onRollback) == null || k.apply(this, v);
      }), y(c, m);
    };
    A(i, (c) => {
      var m;
      (m = t.slot) != null && m.rollback_available && c(h);
    });
  }
  var d = p(n, 2);
  {
    var o = (c) => {
      var m = Ku(), v = p(g(m), 2), k = g(v), w = W(k, !0), S = p(k, 2);
      {
        var b = (H) => {
          var j = Ju();
          y(H, j);
        }, x = (H) => {
          var j = Gu();
          y(H, j);
        };
        A(S, (H) => {
          t.slot.active_file_exists ? H(b) : H(x, -1);
        });
      }
      var N = p(v, 4), F = W(N, !0), J = p(N, 4), P = g(J), R = W(P, !0), T = p(P, 2);
      {
        var B = (H) => {
          var j = Bu();
          y(H, j);
        }, Q = (H) => {
          var j = Vu();
          y(H, j);
        }, ie = (H) => {
          var j = Uu();
          y(H, j);
        };
        A(T, (H) => {
          t.slot.active_sha256_verified === !0 ? H(B) : t.slot.active_sha256_verified === !1 ? H(Q, 1) : H(ie, -1);
        });
      }
      var me = p(J, 4), Se = g(me);
      {
        var Re = (H) => {
          var j = Wu(), O = mt(j), se = W(O, !0), we = p(O, 2);
          {
            var E = (G) => {
              var ne = Hu();
              y(G, ne);
            };
            A(we, (G) => {
              t.slot.rollback_available || G(E);
            });
          }
          I(() => C(se, t.slot.previous_gguf)), y(H, j);
        }, ze = (H) => {
          var j = Yu();
          y(H, j);
        };
        A(Se, (H) => {
          t.slot.previous_gguf ? H(Re) : H(ze, -1);
        });
      }
      I(
        (H) => {
          C(w, t.slot.active_gguf ?? "—"), C(F, H), C(R, t.slot.active_sha256 ?? "—");
        },
        [() => ml(t.slot.active_file_bytes)]
      ), y(c, m);
    }, u = (c) => {
      var m = Qu(), v = p(g(m)), k = W(v, !0);
      I(() => {
        var w;
        return C(k, ((w = t.slot) == null ? void 0 : w.slot_dir) ?? "default slot");
      }), y(c, m);
    };
    A(d, (c) => {
      var m;
      (m = t.slot) != null && m.has_active ? c(o) : c(u, -1);
    });
  }
  y(e, r), Dt();
}
Kt(["click"]);
var ed = /* @__PURE__ */ z('<div class="item svelte-jm17rt"><div class="item-body svelte-jm17rt"><strong class="svelte-jm17rt">Enable idle-GPU inference observation</strong> <p class="svelte-jm17rt">In <code>~/.mesh-llm/config.toml</code>, add or update <code></code> under your existing <code>[[plugin]]</code> entry for <code> </code> (or add the full stanza below if none exists), then restart:</p> <pre class="snippet svelte-jm17rt"> </pre></div> <div class="btn-group svelte-jm17rt"><button type="button" class="btn svelte-jm17rt">Copy Line</button> <button type="button" class="btn svelte-jm17rt">Copy Stanza</button></div></div>'), td = /* @__PURE__ */ z(`<div class="item svelte-jm17rt"><div class="item-body svelte-jm17rt"><strong class="svelte-jm17rt">Install isolated Python training worker</strong> <p class="svelte-jm17rt">Missing packages: <code> </code>.
              Bootstrap the managed worker venv with:</p> <pre class="snippet svelte-jm17rt"></pre></div> <button type="button" class="btn svelte-jm17rt">Copy Command</button></div>`), rd = /* @__PURE__ */ z('<section class="checklist svelte-jm17rt" aria-label="Setup checklist"><div class="checklist-hdr svelte-jm17rt"><h3 class="svelte-jm17rt">Setup Checklist</h3> <span class="sub svelte-jm17rt">Complete these items before starting local GPU training.</span></div> <div class="items svelte-jm17rt"><!> <!></div></section>');
const nd = {
  hash: "svelte-jm17rt",
  code: ".checklist.svelte-jm17rt {background:var(--md-panel-strong);border:1px solid var(--md-warn);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.checklist-hdr.svelte-jm17rt {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px 12px;}.checklist-hdr.svelte-jm17rt h3:where(.svelte-jm17rt) {color:var(--md-warn);font-size:1rem;font-weight:600;margin:0;}.sub.svelte-jm17rt {color:var(--md-muted);font-size:0.85rem;}.items.svelte-jm17rt {display:grid;gap:12px;}.item.svelte-jm17rt {align-items:flex-start;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-top:12px;}.item-body.svelte-jm17rt {display:grid;flex:1;gap:6px;min-width:240px;}.item-body.svelte-jm17rt strong:where(.svelte-jm17rt) {font-size:0.9rem;}.item-body.svelte-jm17rt p:where(.svelte-jm17rt) {color:var(--md-muted);font-size:0.85rem;margin:0;}.snippet.svelte-jm17rt {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;}.btn-group.svelte-jm17rt {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-jm17rt {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-jm17rt:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
function ad(e, t) {
  At(t, !0), Qt(e, nd);
  const r = /* @__PURE__ */ Pe(() => t.status ? hl(t.status.supervisor).needsGrant : !1), n = /* @__PURE__ */ Pe(() => {
    var c;
    return ((c = t.preflight) == null ? void 0 : c.worker_deps.missing_deps) ?? [];
  }), a = /* @__PURE__ */ Pe(() => t.preflight !== null && !t.preflight.worker_deps.ready_to_train), s = /* @__PURE__ */ Pe(() => {
    var c;
    return ((c = t.status) == null ? void 0 : c.plugin_name) ?? "mesh-distill";
  }), l = "allow_inference_observation = true", i = /* @__PURE__ */ Pe(() => `[[plugin]]
name = "${f(s)}"
${l}`), h = "mesh-distill setup-worker";
  var d = Po(), o = mt(d);
  {
    var u = (c) => {
      var m = rd(), v = p(g(m), 2), k = g(v);
      {
        var w = (x) => {
          var N = ed(), F = g(N), J = p(g(F), 2), P = p(g(J), 3);
          P.textContent = "allow_inference_observation = true";
          var R = p(P, 4), T = W(R, !0), B = p(J, 2), Q = W(B, !0), ie = p(F, 2), me = g(ie), Se = p(me, 2);
          I(() => {
            C(T, f(s)), C(Q, f(i));
          }), ae("click", me, () => t.onCopy("Observation setting", l)), ae("click", Se, () => t.onCopy("Full TOML stanza", f(i))), y(x, N);
        };
        A(k, (x) => {
          f(r) && x(w);
        });
      }
      var S = p(k, 2);
      {
        var b = (x) => {
          var N = td(), F = g(N), J = p(g(F), 2), P = p(g(J)), R = W(P, !0), T = p(J, 2);
          T.textContent = "mesh-distill setup-worker";
          var B = p(F, 2);
          I((Q) => C(R, Q), [
            () => f(n).join(", ") || "training dependencies"
          ]), ae("click", B, () => t.onCopy("Setup command", h)), y(x, N);
        };
        A(S, (x) => {
          f(a) && x(b);
        });
      }
      y(c, m);
    };
    A(o, (c) => {
      (f(r) || f(a)) && c(u);
    });
  }
  y(e, d), Dt();
}
Kt(["click"]);
var es = /* @__PURE__ */ z("<span> </span>"), sd = /* @__PURE__ */ z('· Job: <code class="svelte-197eovd"> </code>', 1), ld = /* @__PURE__ */ z(" <!>", 1), id = /* @__PURE__ */ z(" <!> <!> <!> <!>", 1), od = /* @__PURE__ */ z("<!> <!>", 1), ud = /* @__PURE__ */ z('<section class="stats svelte-197eovd" aria-label="System overview"><div class="stat svelte-197eovd"><span class="k svelte-197eovd">Supervisor</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div> <div class="stat svelte-197eovd"><span class="k svelte-197eovd">Compute &amp; Storage</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div> <div class="stat svelte-197eovd"><span class="k svelte-197eovd">Toolchain &amp; Worker</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div></section>');
const dd = {
  hash: "svelte-197eovd",
  code: ".stats.svelte-197eovd {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.stat.svelte-197eovd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-197eovd {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.v.svelte-197eovd {font-size:1rem;font-weight:600;}.hint.svelte-197eovd {color:var(--md-muted);font-size:0.85rem;line-height:1.4;}code.svelte-197eovd {color:var(--md-fg);font-size:0.85rem;}.pill.svelte-197eovd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-197eovd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-197eovd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-197eovd {border-color:var(--md-bad);color:var(--md-bad);}"
};
function fd(e, t) {
  At(t, !0), Qt(e, dd);
  const r = /* @__PURE__ */ Pe(() => t.status ? hl(t.status.supervisor) : null), n = /* @__PURE__ */ Pe(() => {
    var j, O;
    return ((O = (j = t.preflight) == null ? void 0 : j.gpus) == null ? void 0 : O[0]) ?? null;
  }), a = /* @__PURE__ */ Pe(() => t.preflight ? t.preflight.skippy_quantize_found ? "skippy-quantize" : t.preflight.llama_quantize_found ? "llama-quantize" : "no quantizer" : null);
  var s = ud(), l = g(s), i = p(g(l), 2), h = g(i);
  {
    var d = (j) => {
      var O = es(), se = W(O, !0);
      I(() => {
        Ot(O, 1, `pill ${f(r).tone ?? ""}`, "svelte-197eovd"), C(se, f(r).pillLabel);
      }), y(j, O);
    }, o = (j) => {
      var O = be("—");
      y(j, O);
    };
    A(h, (j) => {
      f(r) ? j(d) : j(o, -1);
    });
  }
  var u = p(i, 2), c = g(u);
  {
    var m = (j) => {
      var O = ld(), se = mt(O), we = p(se);
      {
        var E = (G) => {
          var ne = sd(), Ee = p(mt(ne)), xe = W(Ee, !0);
          I(() => C(xe, t.status.supervisor.active_job_id)), y(G, ne);
        };
        A(we, (G) => {
          t.status.supervisor.active_job_id && G(E);
        });
      }
      I(() => C(se, `Preemptions: ${t.status.supervisor.preemptions_total ?? ""}
        · Active inferences: ${t.status.supervisor.active_inference_count ?? ""} `)), y(j, O);
    }, v = (j) => {
      var O = be("Waiting for supervisor status…");
      y(j, O);
    };
    A(c, (j) => {
      t.status ? j(m) : j(v, -1);
    });
  }
  var k = p(l, 2), w = p(g(k), 2), S = g(w);
  {
    var b = (j) => {
      var O = be();
      I(() => C(O, f(n).name)), y(j, O);
    }, x = (j) => {
      var O = be();
      I(() => C(O, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""}`)), y(j, O);
    }, N = (j) => {
      var O = be("—");
      y(j, O);
    };
    A(S, (j) => {
      f(n) ? j(b) : t.preflight ? j(x, 1) : j(N, -1);
    });
  }
  var F = p(w, 2), J = g(F);
  {
    var P = (j) => {
      var O = id(), se = mt(O), we = p(se);
      {
        var E = (oe) => {
          var ce = be();
          I((Y) => C(ce, `· Disk: ${Y ?? ""} free`), [() => Fn(t.preflight.free_disk_mib)]), y(oe, ce);
        };
        A(we, (oe) => {
          t.preflight.free_disk_mib != null && oe(E);
        });
      }
      var G = p(we, 2);
      {
        var ne = (oe) => {
          var ce = be();
          I((Y) => C(ce, `· VRAM: ${Y ?? ""} free`), [() => Fn(f(n).vram_free_mib)]), y(oe, ce);
        };
        A(G, (oe) => {
          var ce;
          ((ce = f(n)) == null ? void 0 : ce.vram_free_mib) != null && oe(ne);
        });
      }
      var Ee = p(G, 2);
      {
        var xe = (oe) => {
          var ce = be();
          I(() => C(ce, `· ${t.preflight.max_temp_celsius ?? ""}°C`)), y(oe, ce);
        };
        A(Ee, (oe) => {
          t.preflight.max_temp_celsius != null && oe(xe);
        });
      }
      var te = p(Ee, 2);
      {
        var fe = (oe) => {
          var ce = be();
          I((Y) => C(ce, `· ${Y ?? ""} W`), [() => (t.preflight.board_power_mw / 1e3).toFixed(1)]), y(oe, ce);
        };
        A(te, (oe) => {
          t.preflight.board_power_mw != null && oe(fe);
        });
      }
      I((oe) => C(se, `RAM: ${oe ?? ""} free `), [() => Fn(t.preflight.mem_available_mib)]), y(j, O);
    }, R = (j) => {
      var O = be("Probing host hardware…");
      y(j, O);
    };
    A(J, (j) => {
      t.preflight ? j(P) : j(R, -1);
    });
  }
  var T = p(k, 2), B = p(g(T), 2), Q = g(B);
  {
    var ie = (j) => {
      var O = es(), se = W(O, !0);
      I(() => {
        Ot(O, 1, `pill ${t.preflight.worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-197eovd"), C(se, t.preflight.worker_deps.ready_to_train ? "Worker Ready" : "Missing Deps");
      }), y(j, O);
    }, me = (j) => {
      var O = be("—");
      y(j, O);
    };
    A(Q, (j) => {
      t.preflight ? j(ie) : j(me, -1);
    });
  }
  var Se = p(B, 2), Re = g(Se);
  {
    var ze = (j) => {
      var O = od(), se = mt(O);
      {
        var we = (te) => {
          var fe = be();
          I(() => C(fe, `Missing ${t.preflight.worker_deps.missing_deps.length ?? ""} Python packages`)), y(te, fe);
        }, E = (te) => {
          var fe = be();
          I(() => C(fe, `PyTorch ${t.preflight.worker_deps.torch_version ?? ""}`)), y(te, fe);
        }, G = (te) => {
          var fe = be("MLX backend");
          y(te, fe);
        }, ne = (te) => {
          var fe = be("Worker configured");
          y(te, fe);
        };
        A(se, (te) => {
          t.preflight.worker_deps.missing_deps.length > 0 ? te(we) : t.preflight.worker_deps.torch_version ? te(E, 1) : t.preflight.mlx_lm_found ? te(G, 2) : te(ne, -1);
        });
      }
      var Ee = p(se, 2);
      {
        var xe = (te) => {
          var fe = be();
          I(() => C(fe, `· ${f(a) ?? ""}`)), y(te, fe);
        };
        A(Ee, (te) => {
          f(a) && te(xe);
        });
      }
      y(j, O);
    }, H = (j) => {
      var O = be("Checking worker environment…");
      y(j, O);
    };
    A(Re, (j) => {
      t.preflight ? j(ze) : j(H, -1);
    });
  }
  y(e, s), Dt();
}
var vd = /* @__PURE__ */ z('<span class="ver svelte-1qah6rb"> </span>'), cd = /* @__PURE__ */ z('<div class="alert bad svelte-1qah6rb" role="alert"> </div>'), _d = /* @__PURE__ */ z('<div class="shell svelte-1qah6rb"><header class="page-hdr svelte-1qah6rb"><div><div class="title-row svelte-1qah6rb"><h2 class="svelte-1qah6rb"> </h2> <!></div> <p class="sub svelte-1qah6rb">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <button type="button" class="btn svelte-1qah6rb">Refresh</button></header> <!> <!> <!> <nav class="tabs svelte-1qah6rb" aria-label="Distillation views"><button type="button"> </button> <button type="button">Model Slot</button> <button type="button">Capture &amp; New Job</button></nav> <!> <div><!></div></div>');
const pd = {
  hash: "svelte-1qah6rb",
  code: `.shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;width:100%;}.page-hdr.svelte-1qah6rb {align-items:flex-start;border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-bottom:12px;}.title-row.svelte-1qah6rb {align-items:center;display:flex;gap:8px;}.page-hdr.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:600;margin:0;}.ver.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.sub.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;margin:4px 0 0;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;padding-bottom:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.9rem;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.tab.svelte-1qah6rb:focus-visible,
  .btn.svelte-1qah6rb:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.alert.bad.svelte-1qah6rb {border:1px solid var(--md-bad);border-radius:var(--md-radius);color:var(--md-bad);font-size:0.85rem;padding:10px 12px;}`
};
function hd(e, t) {
  At(t, !0), Qt(e, pd);
  let r = /* @__PURE__ */ K("jobs"), n = /* @__PURE__ */ K(!0), a = /* @__PURE__ */ K(null), s = /* @__PURE__ */ K(null), l = /* @__PURE__ */ K(null), i = /* @__PURE__ */ K(null), h = /* @__PURE__ */ K([]), d = /* @__PURE__ */ K(null), o = /* @__PURE__ */ K(null), u = /* @__PURE__ */ K(null), c = /* @__PURE__ */ K(null), m = !0, v = null;
  async function k(q = !1, _e = !1) {
    if (_e && v !== null)
      return;
    v == null || v.abort();
    const de = new AbortController();
    v = de;
    try {
      const Ze = [
        Ie(t.host, "status", {}, de.signal),
        Ie(t.host, "list_jobs", {}, de.signal),
        Ie(t.host, "slot_status", {}, de.signal)
      ];
      q && Ze.push(Ie(t.host, "check", {}, de.signal));
      const [Gr, Br, En, pr] = await Promise.all(Ze);
      if (!m || de.signal.aborted) return;
      if (V(l, Gr), V(h, (Br.jobs ?? []).slice()), V(d, En), pr && V(i, pr), f(o)) {
        const qn = await Ie(t.host, "job_logs", { job_id: f(o), lines: 80 }, de.signal);
        if (!m || de.signal.aborted) return;
        V(u, qn);
      }
      V(a, null);
    } catch (Ze) {
      if (de.signal.aborted || !m) return;
      V(a, We(tn(Ze)));
    } finally {
      v === de && (v = null), m && !de.signal.aborted && V(n, !1);
    }
  }
  async function w(q, _e) {
    V(s, We(q)), V(a, null);
    try {
      return await _e(), await k(!1), !0;
    } catch (de) {
      const Ze = tn(de);
      return V(a, We(Ze)), t.host.notifications.show({ title: `${q} failed`, description: Ze, tone: "error" }), !1;
    } finally {
      V(s, null);
    }
  }
  async function S(q) {
    if (f(o) === q) {
      V(o, null), V(u, null);
      return;
    }
    V(o, We(q));
    try {
      V(u, await Ie(t.host, "job_logs", { job_id: q, lines: 80 }));
    } catch (_e) {
      V(u, null), V(a, We(tn(_e)));
    }
  }
  function b(q) {
    w("Run job", async () => {
      await Ie(t.host, "run_job", { job_id: q }), t.host.notifications.show({ title: "Training started", description: q, tone: "success" });
    });
  }
  function x(q) {
    w("Cancel job", async () => {
      await Ie(t.host, "cancel_job", { job_id: q }), t.host.notifications.show({ title: "Job cancelled", description: q, tone: "info" });
    });
  }
  function N(q) {
    w("Promote job", async () => {
      await Ie(t.host, "promote_job", { job_id: q }), t.host.notifications.show({ title: "Model promoted", description: q, tone: "success" });
    });
  }
  function F() {
    w("Rollback slot", async () => {
      await Ie(t.host, "rollback"), t.host.notifications.show({ title: "Rolled back active model slot", tone: "info" });
    });
  }
  function J(q) {
    w("Inspect capture", async () => {
      V(c, await Ie(t.host, "capture_inspect", { path: q }));
    });
  }
  async function P(q) {
    return w("Prepare dataset", async () => {
      await Ie(t.host, "prepare", q), t.host.notifications.show({
        title: "Dataset prepared",
        description: q.out_dir,
        tone: "success"
      });
    });
  }
  async function R(q) {
    await w("Plan job", async () => {
      const de = await Ie(t.host, "plan_job", q);
      t.host.notifications.show({ title: "Job planned", description: de.id, tone: "success" });
    }) && V(r, "jobs");
  }
  async function T(q, _e) {
    try {
      await navigator.clipboard.writeText(_e), t.host.notifications.show({ title: `${q} copied`, tone: "success" });
    } catch {
      t.host.notifications.show({
        title: "Could not access clipboard",
        description: "Select and copy the snippet manually.",
        tone: "warning"
      });
    }
  }
  $o(() => {
    m = !0, k(!0, !1);
    const q = window.setInterval(
      () => {
        k(!1, !0);
      },
      3e3
    );
    return () => {
      m = !1, v == null || v.abort(), v = null, window.clearInterval(q);
    };
  });
  var B = _d(), Q = g(B), ie = g(Q), me = g(ie), Se = g(me), Re = W(Se, !0), ze = p(Se, 2);
  {
    var H = (q) => {
      var _e = vd(), de = W(_e);
      I(() => C(de, `v${f(l).version ?? ""}`)), y(q, _e);
    };
    A(ze, (q) => {
      var _e;
      (_e = f(l)) != null && _e.version && q(H);
    });
  }
  var j = p(ie, 2), O = p(Q, 2);
  {
    var se = (q) => {
      var _e = cd(), de = W(_e, !0);
      I(() => C(de, f(a))), y(q, _e);
    };
    A(O, (q) => {
      f(a) && q(se);
    });
  }
  var we = p(O, 2);
  fd(we, {
    get status() {
      return f(l);
    },
    get preflight() {
      return f(i);
    }
  });
  var E = p(we, 2);
  ad(E, {
    get status() {
      return f(l);
    },
    get preflight() {
      return f(i);
    },
    onCopy: T
  });
  var G = p(E, 2), ne = g(G), Ee = W(ne), xe = p(ne, 2), te = p(xe, 2), fe = p(G, 2);
  {
    var oe = (q) => {
      Ru(q, {
        get jobs() {
          return f(h);
        },
        get loading() {
          return f(n);
        },
        get busyOp() {
          return f(s);
        },
        get selectedJobId() {
          return f(o);
        },
        get jobLogs() {
          return f(u);
        },
        onSelectJob: S,
        onRunJob: b,
        onCancelJob: x,
        onPromoteJob: N
      });
    }, ce = (q) => {
      $u(q, {
        get slot() {
          return f(d);
        },
        get busyOp() {
          return f(s);
        },
        onRollback: F
      });
    };
    A(fe, (q) => {
      f(r) === "jobs" ? q(oe) : f(r) === "slot" && q(ce, 1);
    });
  }
  var Y = p(fe, 2), le = g(Y);
  mu(le, {
    get busyOp() {
      return f(s);
    },
    get captureSummary() {
      return f(c);
    },
    onInspectCapture: J,
    onPrepareDataset: P,
    onPlanJob: R
  }), I(
    (q) => {
      ja(B, q), C(Re, t.page.label), De(j, "disabled", f(s) !== null), Ot(ne, 1, `tab ${f(r) === "jobs" ? "active" : ""}`, "svelte-1qah6rb"), ut(ne, "aria-current", f(r) === "jobs" ? "page" : void 0), C(Ee, `Jobs (${f(h).length ?? ""})`), Ot(xe, 1, `tab ${f(r) === "slot" ? "active" : ""}`, "svelte-1qah6rb"), ut(xe, "aria-current", f(r) === "slot" ? "page" : void 0), Ot(te, 1, `tab ${f(r) === "prepare" ? "active" : ""}`, "svelte-1qah6rb"), ut(te, "aria-current", f(r) === "prepare" ? "page" : void 0), ut(Y, "hidden", f(r) !== "prepare");
    },
    [() => gl(t.host.appearance)]
  ), ae("click", j, () => k(!0)), ae("click", ne, () => V(r, "jobs")), ae("click", xe, () => V(r, "slot")), ae("click", te, () => V(r, "prepare")), y(e, B), Dt();
}
Kt(["click"]);
var md = ["forEach", "isDisjointFrom", "isSubsetOf", "isSupersetOf"], gd = ["difference", "intersection", "symmetricDifference", "union"], ts = !1, ir, Ae, Pt, mn, cr, bl, wl;
const gn = class gn extends Set {
  /**
   * @param {Iterable<T> | null | undefined} [value]
   */
  constructor(r) {
    super();
    U(this, cr);
    /** @type {Map<T, Source<boolean>>} */
    U(this, ir, /* @__PURE__ */ new Map());
    U(this, Ae, /* @__PURE__ */ K(0));
    U(this, Pt, /* @__PURE__ */ K(0));
    U(this, mn, gt || -1);
    if (r) {
      for (var n of r)
        super.add(n);
      _(this, Pt).v = super.size;
    }
    ts || L(this, cr, wl).call(this);
  }
  /** @param {T} value */
  has(r) {
    var n = super.has(r), a = _(this, ir), s = a.get(r);
    if (s === void 0) {
      if (!n)
        return f(_(this, Ae)), !1;
      s = L(this, cr, bl).call(this, !0), a.set(r, s);
    }
    return f(s), n;
  }
  /** @param {T} value */
  add(r) {
    return Bt(_(this, Ae)), super.has(r) || (super.add(r), Je(_(this, Pt), super.size), Er(_(this, Ae))), this;
  }
  /** @param {T} value */
  delete(r) {
    var n = _(this, ir), a = n.get(r);
    Bt(_(this, Ae));
    var s = super.delete(r);
    return a !== void 0 && (n.delete(r), Je(a, !1)), s && (Je(_(this, Pt), super.size), Er(_(this, Ae))), s;
  }
  clear() {
    if (Bt(_(this, Ae)), super.size !== 0) {
      super.clear();
      var r = _(this, ir);
      for (var n of r.values())
        Je(n, !1);
      r.clear(), Je(_(this, Pt), 0), Er(_(this, Ae));
    }
  }
  keys() {
    return this.values();
  }
  values() {
    return f(_(this, Ae)), super.values();
  }
  entries() {
    return f(_(this, Ae)), super.entries();
  }
  [Symbol.iterator]() {
    return this.keys();
  }
  get size() {
    return f(_(this, Pt));
  }
};
ir = new WeakMap(), Ae = new WeakMap(), Pt = new WeakMap(), mn = new WeakMap(), cr = new WeakSet(), /**
 * If the source is being created inside the same reaction as the SvelteSet instance,
 * we use `state` so that it will not be a dependency of the reaction. Otherwise we
 * use `source` so it will be.
 *
 * @template T
 * @param {T} value
 * @returns {Source<T>}
 */
bl = function(r) {
  return gt === _(this, mn) ? /* @__PURE__ */ K(r) : Mr(r);
}, // We init as part of the first instance so that we can treeshake this class
wl = function() {
  ts = !0;
  var r = gn.prototype, n = Set.prototype;
  for (const a of md)
    r[a] = function(...s) {
      return f(_(this, Ae)), n[a].apply(this, s);
    };
  for (const a of gd)
    r[a] = function(...s) {
      f(_(this, Ae));
      var l = (
        /** @type {Set<T>} */
        n[a].apply(this, s)
      );
      return new gn(l);
    };
};
let la = gn;
var bd = /* @__PURE__ */ z('<section class="guardrails svelte-1d3b9og"><header class="hdr svelte-1d3b9og"><h3 class="svelte-1d3b9og"> </h3> <p class="sub svelte-1d3b9og">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class="grid svelte-1d3b9og"><label class="field toggle svelte-1d3b9og"><input type="checkbox" class="svelte-1d3b9og"/> <span>Preempt active training immediately when local inference starts</span></label> <div class="field svelte-1d3b9og"><label for="md-auto-resume">Auto-resume idle cooldown (s, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-auto-resume" type="number" min="0" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-temp">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class="row svelte-1d3b9og"><input id="md-max-temp" type="number" min="0" max="110" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-min-disk">Min free disk headroom (GiB, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-min-disk" type="number" min="0" max="10000" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-power">Max Jetson INA3221 power (mW, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-max-power" type="number" min="0" max="1000000" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-wall">Max wall time per job (s, 0 or 60–604800)</label> <div class="row svelte-1d3b9og"><input id="md-max-wall" type="number" min="0" max="604800" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div></div></section>');
const wd = {
  hash: "svelte-1d3b9og",
  code: `.guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:12px;padding:14px 16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.sub.svelte-1d3b9og {color:var(--md-muted);font-size:0.85rem;margin:0;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;font-size:0.85rem;gap:6px;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type="number"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 10px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}input.svelte-1d3b9og:focus-visible,
  button.svelte-1d3b9og:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}`
};
function xd(e, t) {
  At(t, !0), Qt(e, wd);
  function r(E, G) {
    return G === "preempt_on_inference" ? !!(E.preempt_on_inference ?? !0) : Number(E[G] ?? 0);
  }
  let n = /* @__PURE__ */ K({}), a = /* @__PURE__ */ K({});
  const s = new la(), l = /* @__PURE__ */ Pe(() => {
    const E = t.host.config.visible.settings ?? {};
    return {
      preempt_on_inference: f(n).preempt_on_inference ?? r(E, "preempt_on_inference"),
      auto_resume_idle_secs: f(n).auto_resume_idle_secs ?? r(E, "auto_resume_idle_secs"),
      max_temp_celsius: f(n).max_temp_celsius ?? r(E, "max_temp_celsius"),
      min_free_disk_gib: f(n).min_free_disk_gib ?? r(E, "min_free_disk_gib"),
      max_power_mw: f(n).max_power_mw ?? r(E, "max_power_mw"),
      max_wall_secs: f(n).max_wall_secs ?? r(E, "max_wall_secs")
    };
  });
  function i(E) {
    const G = f(a)[E];
    return G !== void 0 ? G : f(l)[E];
  }
  function h(E, G) {
    V(a, { ...f(a), [E]: G });
  }
  function d(E) {
    if (!(E in f(a))) return;
    const G = { ...f(a) };
    delete G[E], V(a, G);
  }
  async function o(E, G) {
    s.add(E);
    try {
      const ne = await t.host.config.requestMutation({
        plugin: t.host.plugin.name,
        settings: { [E]: G }
      }), Ee = ne != null && ne.settings && Object.hasOwn(ne.settings, E) ? r(ne.settings, E) : G;
      V(n, { ...f(n), [E]: Ee }), f(a)[E] === G && d(E), t.host.notifications.show({
        title: "Guardrail updated",
        description: `${E} = ${String(Ee)}`,
        tone: "success"
      });
    } catch (ne) {
      f(a)[E] === G && d(E), t.host.notifications.show({
        title: "Failed updating guardrail",
        description: tn(ne),
        tone: "error"
      });
    } finally {
      s.delete(E);
    }
  }
  var u = bd(), c = g(u), m = g(c), v = W(m, !0), k = p(c, 2), w = g(k), S = g(w), b = p(w, 2), x = p(g(b), 2), N = g(x), F = p(N, 2), J = p(b, 2), P = p(g(J), 2), R = g(P), T = p(R, 2), B = p(J, 2), Q = p(g(B), 2), ie = g(Q), me = p(ie, 2), Se = p(B, 2), Re = p(g(Se), 2), ze = g(Re), H = p(ze, 2), j = p(Se, 2), O = p(g(j), 2), se = g(O), we = p(se, 2);
  I(
    (E, G, ne, Ee, xe, te, fe, oe, ce, Y, le, q, _e) => {
      ja(u, E), C(v, t.section.title), Zo(S, G), De(S, "disabled", ne), gr(N, Ee), De(F, "disabled", xe), gr(R, te), De(T, "disabled", fe), gr(ie, oe), De(me, "disabled", ce), gr(ze, Y), De(H, "disabled", le), gr(se, q), De(we, "disabled", _e);
    },
    [
      () => gl(t.host.appearance),
      () => i("preempt_on_inference"),
      () => s.has("preempt_on_inference"),
      () => i("auto_resume_idle_secs"),
      () => s.has("auto_resume_idle_secs"),
      () => i("max_temp_celsius"),
      () => s.has("max_temp_celsius"),
      () => i("min_free_disk_gib"),
      () => s.has("min_free_disk_gib"),
      () => i("max_power_mw"),
      () => s.has("max_power_mw"),
      () => i("max_wall_secs"),
      () => s.has("max_wall_secs")
    ]
  ), ae("change", S, (E) => {
    const G = E.currentTarget.checked;
    h("preempt_on_inference", G), o("preempt_on_inference", G);
  }), ae("input", N, (E) => h("auto_resume_idle_secs", Number(E.currentTarget.value))), ae("click", F, () => o("auto_resume_idle_secs", i("auto_resume_idle_secs"))), ae("input", R, (E) => h("max_temp_celsius", Number(E.currentTarget.value))), ae("click", T, () => o("max_temp_celsius", i("max_temp_celsius"))), ae("input", ie, (E) => h("min_free_disk_gib", Number(E.currentTarget.value))), ae("click", me, () => o("min_free_disk_gib", i("min_free_disk_gib"))), ae("input", ze, (E) => h("max_power_mw", Number(E.currentTarget.value))), ae("click", H, () => o("max_power_mw", i("max_power_mw"))), ae("input", se, (E) => h("max_wall_secs", Number(E.currentTarget.value))), ae("click", we, () => o("max_wall_secs", i("max_wall_secs"))), y(e, u), Dt();
}
Kt(["change", "input", "click"]);
async function jd(e) {
  return {
    pages: {
      jobs: ({ element: t, host: r, page: n }) => {
        const a = Va(hd, {
          target: t,
          props: { host: r, page: n }
        });
        return { unmount: () => Ua(a) };
      }
    },
    configSections: {
      guardrails: ({ element: t, host: r, section: n }) => {
        const a = Va(xd, {
          target: t,
          props: { host: r, section: n }
        });
        return { unmount: () => Ua(a) };
      }
    }
  };
}
export {
  jd as registerMeshPluginUi
};
