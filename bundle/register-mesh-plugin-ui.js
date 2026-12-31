var Js = Object.defineProperty;
var zl = (e) => {
  throw TypeError(e);
};
var Us = (e, t, r) => t in e ? Js(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var ie = (e, t, r) => Us(e, typeof t != "symbol" ? t + "" : t, r), Pn = (e, t, r) => t.has(e) || zl("Cannot " + r);
var d = (e, t, r) => (Pn(e, t, "read from private field"), r ? r.call(e) : t.get(e)), C = (e, t, r) => t.has(e) ? zl("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), re = (e, t, r, n) => (Pn(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r), E = (e, t, r) => (Pn(e, t, "access private method"), r);
var fr = Array.isArray, Ys = Array.prototype.indexOf, vr = Array.prototype.includes, bn = Array.from, la = Object.defineProperty, _t = Object.getOwnPropertyDescriptor, Fl = Object.prototype, Ws = Array.prototype, Ks = Object.getPrototypeOf, Gn = Object.isExtensible, Qs = Object.prototype.hasOwnProperty;
const Zs = () => {
};
function Xs(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function $s() {
  var e, t, r = new Promise((n, l) => {
    e = n, t = l;
  });
  return { promise: r, resolve: e, reject: t };
}
const V = 2, Ht = 4, ei = 1 << 24, Ue = 16, Re = 32, Ae = 64, aa = 128, nn = 256, Pe = 512, le = 2048, ye = 4096, me = 8192, ve = 16384, Rt = 32768, ln = 1 << 25, sr = 65536, Vn = 1 << 17, Fr = 1 << 19, fe = 1 << 28, ti = 1 << 20, Tr = 1 << 21, ir = 1 << 22, Ie = 1 << 23, ri = 1 << 27, ze = 1 << 26, qr = Symbol("$state"), sa = Symbol("component"), Wr = Symbol("attributes"), Bn = Symbol("class"), Hn = Symbol("style"), mr = Symbol("text"), Kr = Symbol("form reset"), ju = Symbol("hmr anchor"), ni = 1, li = 2, ai = 16, si = 1, ia = {}, ge = Symbol("uninitialized"), ii = "http://www.w3.org/1999/xhtml";
function oi(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function ui(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function fi(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function oa(e) {
  return e === this.v;
}
function vi(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ua(e) {
  return !vi(e, this.v);
}
function di(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ci(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function _i(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function hi(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function pi(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function bi(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function fa(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function gi(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function mi(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function wi(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function yi(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let or = !1;
let cl = !1, Ft = [];
function va() {
  var e = Ft;
  Ft = [], Xs(e);
}
function da(e) {
  if (Ft.length === 0 && !kr) {
    var t = Ft;
    queueMicrotask(() => {
      t === Ft && va();
    });
  }
  Ft.push(e);
}
function xi() {
  for (; Ft.length > 0; )
    va();
}
const qi = -6145;
function xe(e, t) {
  e.f = e.f & qi | t;
}
function Lr(e) {
  (e.f & Pe) !== 0 || e.edges === null ? xe(e, 0) : xe(e, ye);
}
let Ee = null;
function an(e) {
  Ee = e;
}
function _l(e, t = !1, r) {
  Ee = {
    p: Ee,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      J
    ),
    l: null
  };
}
function hl(e) {
  var t = (
    /** @type {ComponentContext} */
    Ee
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var n of r)
      Da(n);
  }
  return t.i = !0, Ee = t.p, ca(e);
}
function ca(e = {}) {
  return la(e, sa, { value: !0 }), e;
}
function _a() {
  return !0;
}
let ha = null;
function ki(e, t, r, n) {
  var l = t.map(pl);
  {
    n(l);
    return;
  }
}
function Ei(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function pl(e) {
  var t = V | le;
  return J !== null && (J.f |= Fr), {
    ctx: Ee,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: oa,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: (
      /** @type {V} */
      ge
    ),
    wv: 0,
    parent: J,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function Jn(e) {
  const t = /* @__PURE__ */ pl(e);
  return Ya(t), t;
}
// @__NO_SIDE_EFFECTS__
function Si(e) {
  const t = /* @__PURE__ */ pl(e);
  return t.equals = ua, t;
}
function Mi(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Ye(
        /** @type {Effect} */
        t[r]
      );
  }
}
function bl(e) {
  var t = J, r = e.parent;
  if (!ft && r !== null && e.v !== ge && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ve | me)) !== 0)
    return oi(), Lr(e), e.v;
  Ot(r);
  try {
    return Mi(e), es(e);
  } finally {
    Ot(t);
  }
}
function sn(e) {
  if (Tl(e)) {
    var t = ee == null ? void 0 : ee.records, r = t == null ? void 0 : t.get(e), n = r === void 0 ? null : Xa(e);
    if (r !== void 0 && tl(r.deps, r.dv, n)) {
      if (Yt(n)) return;
      t.delete(e), rs(e, r);
    } else
      bl(e);
  }
}
function Ti(e) {
  var t;
  if (e.effects !== null)
    for (const r of e.effects)
      (r.teardown || (r.f & ri) !== 0) && ((t = r.teardown) == null || t.call(r), r.fn !== null && (r.teardown = Zs), Nl(r), xl(r));
}
function pa(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Rr(t);
}
let Jt = null, Kt = null, L = null, Jr = null, I = null;
function Un(e) {
  I = e;
}
function on(e) {
  var t = I = {
    reverted_values: new Map(I == null ? void 0 : I.reverted_values),
    derived_cache: null,
    parent: I
  };
  for (const [r, n] of e ?? []) t.reverted_values.set(r, n);
  return t;
}
function gl(e, t) {
  var a;
  for (var r = I; r !== null; r = r.parent) {
    var n = r.reverted_values;
    if (t !== void 0) {
      var l = n.get(e);
      if (l === void 0 || l.v === wr(e)) continue;
      n.set(t, {
        v: t.v,
        wv: Ml(),
        e: !1,
        assigned: !1
      });
    }
    n.delete(e), (a = r.derived_cache) == null || a.clear();
  }
}
let de = null;
function wr(e) {
  return e.v;
}
let ee = null, Yn = null;
var Ni = /* @__PURE__ */ new Set();
let kr = !1, Er = null, Qr = null;
var Ll = 0, Zr = 0;
function ml() {
  return ++Zr;
}
let Ai = 1, Rn = null, Pi = 0;
const Wn = [], un = [];
function Ri(e) {
  for (let t = un.length - 1; t >= 0; t--)
    e.wv >= un[t] && Wn[t].push(e);
}
var Or, Cr, St, lt, $t, Ve, qe, ht, pt, ul, fl, x, ba, Xr, ga, ma, wa, Oi, ya, xa, qa, Kn, $r, ct, Ci, Qn, en, Zn, Di, yr;
const hn = class hn {
  constructor() {
    C(this, x);
    ie(this, "id", Ai++);
    /** True as soon as `#process` was called */
    ie(this, "started", !1);
    ie(this, "linked", !0);
    /** @type {Batch | null} */
    ie(this, "prev", null);
    /** @type {Batch | null} */
    ie(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>> | null} */
    ie(this, "async_deriveds", null);
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    ie(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    ie(this, "previous", /* @__PURE__ */ new Map());
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    ie(this, "records", null);
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    ie(this, "folded", []);
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    C(this, Or, null);
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    C(this, Cr, null);
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number> | null}
     */
    C(this, St, null);
    /**
     * Effects whose async work settled, waiting to be removed from `#pending`
     * when this batch starts processing (so another batch flushing first doesn't
     * treat this batch's boundary work as rendered before it flushes)
     * @type {Effect[]}
     */
    C(this, lt, []);
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    C(this, $t, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number> | null}
     */
    C(this, Ve, null);
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * stamps ancestor branches/roots with the pass's `traversal_version` (see `#resolve`) —
     * is deferred until the batch is processed.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    C(this, qe, []);
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect> | null}
     */
    C(this, ht, null);
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect> | null}
     */
    C(this, pt, null);
    ie(this, "is_fork", !1);
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    ie(this, "merged", null);
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch> | null}
     */
    ie(this, "merge_requests", null);
    C(this, ul, !1);
    C(this, fl, !1);
    Kt === null ? Jt = Kt = this : (Kt.next = this, this.prev = Kt), Kt = this;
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
      if (E(this, x, Xr).call(this, r)) return !0;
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
    (d(this, ht) ?? re(this, ht, /* @__PURE__ */ new Set())).add(t), (r = d(this, pt)) == null || r.delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    var r, n;
    ((r = d(this, ht)) != null && r.delete(t) || !((n = d(this, pt)) != null && n.has(t)) && ((t.f & fe) !== 0 || or)) && this.revalidate_branch(t), (d(this, pt) ?? re(this, pt, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * Sync mode only (remove once non-async mode is removed)
   */
  get has_skipped_branches() {
    return d(this, ht) !== null && d(this, ht).size > 0;
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    (d(this, pt) ?? re(this, pt, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var n = r.f;
      (n & (ve | me)) === 0 && !E(this, x, Xr).call(this, r) && ((n & (Re | Ae | Vn)) === 0 && r.fn !== null && this.schedule(r, ye), this.revalidate_branch(r));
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
  capture(t, r, n, l = !1, a = null) {
    var f;
    var s = this.previous.get(t), i = Gi(this, t);
    s === void 0 && (s = i == null ? void 0 : i.previous.get(t), s === void 0 && (t.v !== ge || (t.f & (V | ir)) === 0) && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Ie) !== 0,
      assigned: (t.f & ze) !== 0
    }), s !== void 0 && this.previous.set(t, s)), ft ? gl(t) : s !== void 0 && (I == null || I.reverted_values.set(t, s), (f = I == null ? void 0 : I.derived_cache) == null || f.clear());
    var _ = {
      v: r,
      wv: n ? t.wv : Ml(),
      e: l,
      // a write to a derived is an assignment
      assigned: (t.f & V) !== 0,
      async: (t.f & ir) !== 0
    };
    this.current.set(t, _), Ur && (Et ?? (Et = /* @__PURE__ */ new Set())).add(t), n && Sl(), !this.is_fork && i !== null && i.previous.set(t, _), !this.is_fork && !n && i === null && Vi(t, _), n || (Zr++, this.mark(t, le, a));
  }
  deactivate() {
    L = Jr = ee = null;
  }
  flush() {
    var t = on(this.previous);
    try {
      E(this, x, ma).call(this), or && Ni.size > 0;
    } finally {
      Ll = 0, Yn = null, Er = null, Qr = null, I = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    E(this, x, Qn).call(this, d(this, Cr)), E(this, x, yr).call(this), (t = d(this, $t)) == null || t.resolve();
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
    (d(this, Or) ?? re(this, Or, /* @__PURE__ */ new Map())).set(
      t,
      Ce != null && Ce.size ? Ce : null
    );
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    (d(this, Cr) ?? re(this, Cr, /* @__PURE__ */ new Map())).set(
      t,
      Ce != null && Ce.size ? Ce : null
    );
  }
  settled() {
    return (d(this, $t) ?? re(this, $t, $s())).promise;
  }
  static ensure() {
    if (L === null) {
      const t = L = new hn();
      Jr === null && !kr && da(() => {
        t.started || t.flush();
      });
    }
    return L;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    L = this, ee = this, Rn !== this.id && (Rn = null);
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
    return ee === this ? t() : Hi(() => (this.activate(), t()));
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
    var l = t.reactions;
    if (l !== null)
      for (var a = l.length, s = 0; s < a; s++) {
        var i = l[s], _ = i.f, f = (_ & le) === 0;
        if ((_ & V) !== 0) {
          f && xe(i, r);
          var u = (
            /** @type {Derived} */
            i
          );
          u.mv !== Zr && (u.mv = Zr, this.mark(u, ye, n));
        } else if (f) {
          var v = (
            /** @type {Effect} */
            i
          );
          (_ & Ue) !== 0 && Ne !== null && (xe(v, r), Ne.add(v)), n !== null ? (xe(v, r), n.push(v)) : this.schedule(v, r);
        }
      }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed.
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(t, r) {
    if (Yn = t, Jr === this || !this.started && !this.is_fork && t === F) {
      E(this, x, en).call(this, t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && ee === null) {
      E(this, x, en).call(this, t, r);
      return;
    }
    (t.f & Tr) === 0 && (r = ye), E(this, x, $r).call(this, t, r);
  }
};
Or = new WeakMap(), Cr = new WeakMap(), St = new WeakMap(), lt = new WeakMap(), $t = new WeakMap(), Ve = new WeakMap(), qe = new WeakMap(), ht = new WeakMap(), pt = new WeakMap(), ul = new WeakMap(), fl = new WeakMap(), x = new WeakSet(), ba = function() {
  return !1;
}, /**
 * Whether `effect` is a branch that this batch skips, that only exists offscreen for other batches,
 * or that a batch whose writes are part of this batch's view skips (unless this batch selected it)
 * @param {Effect} effect
 */
Xr = function(t) {
  var l, a, s, i;
  if ((l = d(this, ht)) != null && l.has(t)) return !0;
  if ((a = d(this, pt)) != null && a.has(t)) return !1;
  if ((t.f & fe) !== 0) return !0;
  for (var r = this.folded.length - 1; r >= 0; r--) {
    var n = this.folded[r];
    if ((s = d(n, ht)) != null && s.has(t)) return !0;
    if ((i = d(n, pt)) != null && i.has(t)) return !1;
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
ga = function(t) {
  var r = [];
  for (const s of d(this, qe))
    if (!((s.f & (ve | me)) !== 0 || (s.f & (le | ye)) === 0)) {
      for (var n = s, l = !1; n.parent !== null; ) {
        n = n.parent;
        var a = n.f;
        if ((a & (Ae | Re)) !== 0) {
          if (n.wv === t) {
            l = !0;
            break;
          }
          n.wv = t;
        }
      }
      l || r.push(n);
    }
  return re(this, qe, []), r;
}, ma = function() {
  var r;
  for (var t = this; t !== null; )
    t = E(r = t, x, wa).call(r);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
wa = function() {
  var q, y, R, W, K, te;
  if (L = Jr = this, d(this, St) !== null && d(this, lt).length > 0) {
    for (const N of d(this, lt)) {
      var t = d(this, St).get(N) ?? 0;
      t <= 1 ? d(this, St).delete(N) : d(this, St).set(N, t - 1);
    }
    d(this, lt).length = 0;
  }
  if ((q = I == null ? void 0 : I.derived_cache) == null || q.clear(), this.started = !0, Rn = this.id, d(this, Ve) !== null) {
    for (const [N, j] of d(this, Ve)) E(this, x, en).call(this, N, j);
    d(this, Ve).clear();
  }
  this.activate();
  for (var r = Er = [], n = [], l = Qr = []; d(this, qe).length > 0; ) {
    Ll++ > 1e3 && (E(this, x, yr).call(this), Li());
    var a = ++Pi, s = E(this, x, ga).call(this, a);
    Wn.push(s), un.push(a);
    try {
      for (let N = 0; N < s.length; N++) {
        var i = s[N];
        (i.f & ve) === 0 && E(this, x, ya).call(this, i, r, n, a);
      }
    } catch (N) {
      const j = E(this, x, ba).call(this);
      if (j)
        E(this, x, ct).call(this, n), E(this, x, ct).call(this, r), E(this, x, ct).call(this, d(this, qe)), E(this, x, ct).call(this, l);
      else {
        for (const B of d(this, qe))
          xe(B, 0);
        for (const B of l)
          xe(B, 0);
      }
      re(this, qe, []);
      for (const B of s)
        ka(B);
      throw j || this.discard(), N;
    } finally {
      Wn.pop(), un.pop();
    }
    if (d(this, qe).length > 0) {
      for (const N of n) d(this, qe).push(N);
      for (const N of r) d(this, qe).push(N);
      n.length = 0, r.length = 0;
    }
  }
  if (L = null, l.length > 0) {
    var _ = hn.ensure();
    for (const N of l)
      (N.f & (le | ye)) !== 0 && _.schedule(N, ye);
  }
  if (Er = null, Qr = null, this.merge_requests !== null && this.merge_requests.size > 0) {
    const N = Array.from(this.merge_requests, Ei).filter((j) => j !== this && j.linked && !j.is_fork).sort((j, B) => j.id - B.id);
    if (this.merge_requests.clear(), N.length > 0) {
      E(this, x, ct).call(this, n), E(this, x, ct).call(this, r);
      for (var f = this, u = N.length; u--; ) {
        var v = N[u];
        v !== f && (E(y = v, x, Kn).call(y, f), f = v);
      }
      return f;
    }
  }
  const b = E(this, x, xa).call(this);
  if (b)
    return E(this, x, ct).call(this, n), E(this, x, ct).call(this, r), E(R = b, x, Kn).call(R, this), b;
  E(this, x, Zn).call(this, !0), E(this, x, Qn).call(this, d(this, Or));
  var g = Ur, c = Et;
  try {
    Ur = !0;
    var S = jl(n);
    jl(r, S);
  } finally {
    Ur = g, Et = c;
  }
  (W = d(this, $t)) == null || W.resolve();
  var T = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    L
  );
  if (!((K = d(this, St)) != null && K.size) && (d(this, qe).length === 0 || T !== null) && E(this, x, yr).call(this), T !== null && I !== null)
    for (const [N, j] of I.reverted_values)
      ((te = T.previous.get(N)) == null ? void 0 : te.wv) !== j.wv && I.reverted_values.delete(N);
  return T;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
Oi = function(t) {
}, /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {Effect[]} effects
 * @param {Effect[]} render_effects
 * @param {number} version
 */
ya = function(t, r, n, l) {
  t.wv = l - 1;
  for (var a = t.first; a !== null; ) {
    var s = a.f, i = (s & (Re | Ae)) !== 0, _ = i && a.wv < l, f = _ || (s & (me | Vn)) !== 0 || E(this, x, Xr).call(this, a);
    if (!f && a.fn !== null) {
      i ? (s & Ae) !== 0 && (a.wv = l - 1) : (s & Ht) !== 0 ? r.push(a) : (s & ti) !== 0 ? n.push(a) : Tl(a) && Rr(a);
      var u = a.first;
      if (u !== null) {
        a = u;
        continue;
      }
    }
    for (; a !== null; ) {
      var v = a.next;
      if (v !== null) {
        a = v;
        break;
      }
      a = a.parent;
    }
  }
}, xa = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && E(this, x, qa).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
qa = function(t) {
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
  var n, l, a;
  if (t.merge_requests !== null) {
    for (const s of t.merge_requests) (this.merge_requests ?? (this.merge_requests = /* @__PURE__ */ new Set())).add(s);
    t.merge_requests.clear();
  }
  for (const [s, i] of t.current) {
    if (!this.previous.has(s)) {
      const _ = t.previous.get(s);
      _ && this.previous.set(s, _);
    }
    this.current.set(s, i);
  }
  for (const [s, i] of t.records ?? [])
    (s.f & Ue) === 0 && ((n = this.records) == null || n.get(s), (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(s, i), (l = t.records) == null || l.delete(s));
  if (d(t, lt).length > 0) {
    for (const s of d(t, lt))
      d(this, lt).push(s);
    d(t, lt).length = 0;
  }
  if (d(t, Ve) !== null) {
    for (const [s, i] of d(t, Ve))
      E(this, x, $r).call(this, s, i);
    d(t, Ve).clear();
  }
  const r = () => t.discard();
  this.oncommit(r), this.ondiscard(r), t.merged = this, E(a = t, x, yr).call(a);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
$r = function(t, r) {
  var n;
  (r === le || ((n = d(this, Ve)) == null ? void 0 : n.get(t)) !== le) && (d(this, Ve) ?? re(this, Ve, /* @__PURE__ */ new Map())).set(t, r);
}, /**
 * @param {Effect[]} effects
 */
ct = function(t) {
  for (var r = 0; r < t.length; r += 1) {
    var n = t[r], l = n.f & (le | ye);
    l !== 0 && (E(this, x, $r).call(this, n, n.dv === null ? ye : l), xe(n, 0));
  }
}, Ci = function() {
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
  t === null || t.size === 0 || (Bt(() => {
    for (const [n, l] of t) {
      if (l === null) {
        n(this);
        continue;
      }
      var r = on();
      for (const [a, s] of l)
        r.reverted_values.has(a) && r.reverted_values.set(a, s);
      try {
        n(this);
      } finally {
        I = r.parent;
      }
    }
  }), t.clear());
}, /**
 * @param {Effect} effect
 * @param {number} status
 */
en = function(t, r) {
  (t.f & le) === 0 && xe(t, r), d(this, qe).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
Zn = function(t = !1) {
  var r = this.records;
  if (r !== null) {
    this.records = null;
    for (const [l, a] of r)
      if ((l.f & (V | ve)) === 0) {
        var n = !1;
        t && !n && rs(l, a), Mo(l);
      }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
Di = function() {
}, yr = function() {
  if (this.linked) {
    var t = this.prev, r = this.next;
    t === null ? Jt = r : t.next = r, r === null ? Kt = t : r.prev = t, this.linked = !1, E(this, x, Zn).call(this);
  }
};
let bt = hn, Ii = null;
function zi(e) {
  return Fi(e);
}
function Fi(e) {
  var t = kr, r = ee !== L ? ee : null;
  kr = !0;
  try {
    for (var n; ; ) {
      if (xi(), L === null)
        return (
          /** @type {T} */
          n
        );
      L.flush();
    }
  } finally {
    kr = t, ee = r;
  }
}
function Li() {
  try {
    bi();
  } catch (e) {
    mn(e, Yn);
  }
}
var Ur = !1, Et = null;
let Ne = null, Ce = null;
function ji(e) {
  if ((e.f & (Ht | Rt)) !== Ht) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function jl(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var n = 0; n < r; ) {
    var l = e[n++];
    if ((l.f & (ve | me)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !(L != null && L.is_skipped(l)) && !ji(l) && Tl(l)) {
      Ne = /* @__PURE__ */ new Set();
      var a = Pr;
      if (Rr(l), l.edges === null && l.first === null && l.nodes === null && l.teardown === null && l.ac === null && wn(l), (Ne == null ? void 0 : Ne.size) > 0) {
        var s = I;
        t !== null && on(t);
        var i = Ce;
        Ce = new Map(t);
        try {
          for (const f of Ne) {
            if ((f.f & (ve | me)) !== 0 || L != null && L.is_skipped(f)) continue;
            const u = [f];
            let v = f.parent;
            for (; v !== null; )
              Ne.has(v) && (Ne.delete(v), u.push(v)), v = v.parent;
            for (let b = u.length - 1; b >= 0; b--) {
              const g = u[b];
              (g.f & (ve | me)) !== 0 || L != null && L.is_skipped(g) || Rr(g);
            }
          }
        } finally {
          Ce = i, Ne == null || Ne.clear(), I = s;
        }
      }
      if (Pr !== a && L !== null && Et !== null)
        for (const f of Et) {
          var _ = L.current.get(f);
          _ !== void 0 && _.wv > a && (t ?? (t = /* @__PURE__ */ new Map())).set(f, _);
        }
    }
    Et == null || Et.clear();
  }
  return Ne = null, t;
}
function Gi(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); )
    r = r.next;
  return r;
}
function Vi(e, t) {
  Sl(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Ie : e.f & ~Ie, (e.f & V) !== 0 && (e.f |= ze, Lr(
    /** @type {Derived} */
    e
  ));
}
let Bi = !1;
function Hi(e) {
  var t = ee;
  ee = null;
  try {
    return e();
  } finally {
    ee = t;
  }
}
function ka(e, t) {
  xe(e, 0);
  for (var r = e.first; r !== null; )
    ka(r), r = r.next;
}
function fn(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: oa,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function z(e, t) {
  const r = fn(e);
  return Ya(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ji(e, t = !1, r = !0) {
  const n = fn(e);
  return t || (n.equals = ua), n;
}
function tn(e) {
  if (F !== null) {
    var t = F.f;
    ((t & Vn) !== 0 || !it && (t & (V | Ue | ir)) !== 0) && _a() && (ot === null || !ot.has(e)) && wi();
  }
}
function k(e, t) {
  return tn(e), qt(e, t);
}
function qt(e, t) {
  return Xn(e, t, Qr);
}
function Xn(e, t, r = null) {
  var n = e.equals(t) && (e.f & Ie) === 0, l = de == null ? void 0 : de.get(e);
  if (!n || l !== void 0) {
    var a = bt.ensure();
    (e.f & (V | le | ze)) === (V | le) && bl(
      /** @type {Derived} */
      e
    ), a.capture(e, t, n, !1, r), J !== null && (J.f & (le | ye | Re | Ae)) === 0 && wo(e);
  } else ft && gl(e);
  return t;
}
function Gl(e) {
  qt(e, e.v + 1);
}
function Vl(e) {
  var t = ft && e.wv <= yn ? I == null ? void 0 : I.reverted_values.get(e) : void 0;
  return (t ?? (de == null ? void 0 : de.get(e)) ?? e).v;
}
function $(e) {
  if (typeof e != "object" || e === null || qr in e || sa in e)
    return e;
  const t = Ks(e);
  if (t !== Fl && t !== Ws)
    return e;
  var r = /* @__PURE__ */ new Map(), n = fr(e), l = /* @__PURE__ */ z(0), a = Vt, s = (f) => {
    if (Vt === a)
      return f();
    var u = F, v = Vt;
    ut(null), Jl(a);
    var b = f();
    return ut(u), Jl(v), b;
  }, i = (
    /** @type {any} */
    e
  );
  n && r.set("length", /* @__PURE__ */ z(
    /** @type {any[]} */
    e.length
  ));
  var _ = (f, u) => s(() => {
    var v = u != null && u.writable ? u.value : ge, b = /* @__PURE__ */ z(v);
    try {
      b.v = $(v);
    } catch {
    }
    return b;
  });
  return new Proxy(i, {
    defineProperty(f, u, v) {
      (!("value" in v) || v.configurable === !1 || v.enumerable === !1 || v.writable === !1) && gi(), tn(l);
      var b = r.get(u);
      return b === void 0 ? s(() => {
        var g = /* @__PURE__ */ z(v.value);
        return r.set(u, g), g;
      }) : qt(b, $(v.value)), !0;
    },
    deleteProperty(f, u) {
      tn(l);
      var v = r.get(u);
      if (v === void 0) {
        var b = _t(f, u);
        if (b === void 0) return !0;
        v = _(u, b), r.set(u, v);
      } else if (wr(v) === ge)
        return ft && gl(v, l), !0;
      return qt(v, ge), Gl(l), !0;
    },
    get(f, u, v) {
      if (u === qr)
        return e;
      var b = r.get(u);
      if (b === void 0) {
        var g = u in f, c = g ? _t(f, u) : void 0;
        (!g || c != null && c.writable || !c && F !== null) && (b = s(() => {
          var T = c ? $(f[u]) : ge, q = /* @__PURE__ */ z(T);
          return q;
        }), r.set(u, b));
      }
      if (b !== void 0) {
        var S = o(b);
        return S !== ge ? S : Reflect.get(
          t,
          u,
          v
        );
      }
      return Reflect.get(f, u, v);
    },
    getOwnPropertyDescriptor(f, u) {
      var c;
      (c = this.has) == null || c.call(this, f, u);
      var v = Reflect.getOwnPropertyDescriptor(f, u), b = r.get(u);
      if (b === void 0 && v === void 0 && F !== null && (b = _(u, v), r.set(u, b)), b !== void 0) {
        var g = o(b);
        if (g === ge)
          return;
        if (v && "value" in v)
          v.value = g;
        else
          return {
            enumerable: !0,
            configurable: !0,
            value: g,
            writable: !0
          };
      }
      return v;
    },
    has(f, u) {
      var c;
      if (u === qr)
        return !0;
      var v = r.get(u), b = v === void 0 && Reflect.has(f, u);
      if (v !== void 0 || (J !== null || F !== null) && (!b || (c = _t(f, u)) != null && c.writable)) {
        v === void 0 && (v = s(() => {
          var S = b ? $(f[u]) : ge, T = /* @__PURE__ */ z(S);
          return T;
        }), r.set(u, v));
        var g = o(v);
        return g !== ge || u in t;
      }
      return b;
    },
    set(f, u, v, b) {
      tn(l);
      var g = r.get(u), c = _t(f, u), S = g === void 0 ? c !== void 0 : wr(g) !== ge;
      if (!S && c === void 0 && u in f) {
        var T = _t(t, u) ?? _t(Fl, u);
        if (!(T != null && T.writable) || !Gn(f)) return !0;
      }
      if (n && u === "length")
        for (var q = v; q < wr(
          /** @type {Source<number>} */
          g
        ); q += 1) {
          var y = r.get(q + "");
          y === void 0 && q in f && (y = _(q + "", _t(f, q)), r.set(q + "", y)), y !== void 0 && qt(y, ge);
        }
      if (g === void 0)
        (!S || c != null && c.writable) && (g = _(u, c), qt(g, $(v)), r.set(u, g));
      else {
        var R = s(() => $(v));
        qt(g, R);
      }
      if (c != null && c.set && c.set.call(b, v), !S) {
        if (n && typeof u == "string" && Ui(u)) {
          var W = (
            /** @type {Source<number>} */
            r.get("length")
          ), K = Number(u);
          K >= wr(W) && qt(W, K + 1);
        }
        Gl(l);
      }
      return !0;
    },
    ownKeys(f) {
      o(l);
      var u = Reflect.ownKeys(f).filter((g) => {
        var c = r.get(g);
        return c === void 0 || Vl(c) !== ge;
      });
      for (var [v, b] of r)
        Vl(b) !== ge && !Qs.call(f, v) && u.push(v);
      return u;
    },
    setPrototypeOf() {
      mi();
    }
  });
}
function Ui(e) {
  var t = +e >>> 0;
  return t !== 4294967295 && String(t) === e;
}
function vn(e) {
  try {
    if (e !== null && typeof e == "object" && qr in e)
      return e[qr];
  } catch {
  }
  return e;
}
function Ea(e, t) {
  return Object.is(vn(e), vn(t));
}
var Bl, Sa = fa, Ma = fa;
function Yi() {
  if (Bl === void 0) {
    Bl = window;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Sa = _t(t, "firstChild").get, Ma = _t(t, "nextSibling").get, Gn(e) && (e[Bn] = void 0, e[Wr] = null, e[Hn] = void 0, e.__e = void 0), Gn(r) && (r[mr] = void 0);
  }
}
function Wi(e) {
  return document.createTextNode(e);
}
function Nr() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function Ar(e) {
  return (
    /** @type {TemplateNode | null} */
    Sa.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function jr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ma.call(e)
  );
}
function w(e, t) {
  return /* @__PURE__ */ Ar(e);
}
function On(e, t = !1) {
  {
    var r = /* @__PURE__ */ Ar(e);
    return Zi(r) && Oa(r) === "" ? /* @__PURE__ */ jr(r) : r;
  }
}
function X(e, t = !1) {
  return /* @__PURE__ */ Ar(e);
}
function h(e, t = 1, r = !1) {
  let n = e;
  for (; t--; )
    n = /** @type {TemplateNode} */
    /* @__PURE__ */ jr(n);
  return n;
}
function Ki(e) {
  e.textContent = "";
}
function Ta() {
  if (Ce === null) return !1;
  var e = (
    /** @type {Effect} */
    J.f
  );
  return (e & Rt) !== 0;
}
function Na(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function $n() {
  return document.createDocumentFragment();
}
function Qi(e, t, r = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function Zi(e) {
  return e instanceof Comment;
}
function Xi(e) {
  return e.nodeName;
}
function Aa(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function Pa(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function Ut(e, t) {
  return e.appendChild(t);
}
function gn(e, t) {
  e.before(t);
}
function Ra(e) {
  e.remove();
}
function $i(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function eo(e, t) {
  e.textContent = t;
}
function to(e, t) {
  e.nodeValue = t;
}
function Oa(e) {
  return e.nodeValue;
}
function wl(e, t) {
  e.removeAttribute(t);
}
function ro(e, t) {
  return e.hasAttribute(t);
}
function no(e, t) {
  e.innerHTML = t;
}
function lo(e, t) {
  return document.importNode(e, t);
}
function ao(e, t) {
  e.style.cssText = t;
}
function so(e) {
  var t = J;
  if (t === null)
    return e;
  if ((t.f & Rt) === 0 && (t.f & Ht) === 0)
    throw e;
  mn(e, t);
}
function mn(e, t) {
  if (e === ia)
    throw e;
  if (!(t !== null && (t.f & ve) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & aa) !== 0 && (t.f & (ve | ln)) === 0) {
        if ((t.f & Rt) === 0)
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
function io(e) {
  J === null && (F === null && pi(), hi()), ft && _i();
}
function oo(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Ct(e, t) {
  var r = J;
  r !== null && (r.f & me) !== 0 && (e |= me);
  var n = {
    ctx: Ee,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | le | Pe,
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
    r: ha
  }, l = n;
  if ((e & Ht) !== 0)
    Er !== null ? Er.push(n) : bt.ensure().schedule(n, le);
  else if (t !== null) {
    try {
      Rr(n);
    } catch (s) {
      throw Ye(n), s;
    }
    l.edges === null && l.teardown === null && l.nodes === null && l.first === l.last && // either `null`, or a singular child
    (l.f & Fr) === 0 && (l = l.first, (e & Ue) !== 0 && (e & sr) !== 0 && l !== null && (l.f |= sr));
  }
  if (l !== null && (l.parent = r, r !== null && oo(l, r), F !== null && (F.f & V) !== 0 && (e & Ae) === 0)) {
    var a = (
      /** @type {Derived} */
      F
    );
    (a.effects ?? (a.effects = [])).push(l);
  }
  return n;
}
function uo() {
  return F !== null && !it;
}
function fo(e) {
  const t = Ct(0, null);
  return xe(t, 0), t.teardown = e, t;
}
function Ca(e) {
  io();
  var t = (
    /** @type {Effect} */
    J.f
  ), r = !F && (t & Re) !== 0 && Ee !== null && !Ee.i;
  if (r) {
    var n = (
      /** @type {ComponentContext} */
      Ee
    );
    (n.e ?? (n.e = [])).push(e);
  } else
    return Da(e);
}
function Da(e) {
  return Ct(Ht, e);
}
function vo(e) {
  bt.ensure();
  const t = Ct(Ae | Fr, e);
  return (r = {}) => new Promise((n) => {
    r.outro ? ur(t, () => {
      Ye(t), n(void 0);
    }) : (Ye(t), n(void 0));
  });
}
function Ia(e) {
  return Ct(Ht, e);
}
function za(e, t = 0) {
  return Ct(t, e);
}
function H(e, t = [], r = [], n = []) {
  ki(n, t, r, (l) => {
    Ct(0, () => {
      e(...l.map(o));
    });
  });
}
function yl(e, t = 0) {
  var r = Ct(Ue | t, e);
  return r;
}
function Nt(e) {
  return Ct(Re | Fr, e);
}
function Fa(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = ft, n = yn, l = I, a = F;
    Hl(!0), ut(null);
    try {
      t.call(null);
    } catch (s) {
      mn(s, e.parent);
    } finally {
      Hl(r, n), Un(l), ut(a);
    }
  }
}
function xl(e, t = !1, r = null) {
  var n = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); n !== null; ) {
    var l = n.next;
    (n.f & Ae) !== 0 ? (r !== null && wn(n), La(n)) : Ye(n, t), n = l;
  }
}
function co(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Ae) !== 0 ? (wn(t), La(t)) : (t.f & Re) === 0 && Ye(t), t = r;
  }
}
function La(e) {
  e.parent = e.prev = e.next = null, Ri(e);
}
function Ye(e, t = !0) {
  var r = !1;
  try {
    t && e.nodes !== null && e.nodes.end !== null && (_o(
      e.nodes.start,
      /** @type {TemplateNode} */
      e.nodes.end
    ), r = !0), e.f |= ln, xl(e, t && !r), Nl(e);
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const a of n)
        a.stop();
    Fa(e);
  } finally {
  }
  e.f ^= ln, e.f |= ve;
  var l = e.parent;
  l !== null && l.first !== null && wn(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function _o(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ jr(e);
    Ra(
      /** @type {ChildNode} */
      e
    ), e = r;
  }
}
function wn(e) {
  var t = e.parent, r = e.prev, n = e.next;
  r !== null && (r.next = n), n !== null && (n.prev = r), t !== null && (t.first === e && (t.first = n), t.last === e && (t.last = r)), e.prev = e.next = null;
}
function ur(e, t, r = !0) {
  var n = [];
  e.f |= nn, ja(e, n, !0);
  var l = () => {
    r && Ye(e), t && t();
  }, a = n.length;
  if (a > 0) {
    var s = I, i = () => {
      var u;
      if (!--a) {
        var f = I;
        try {
          s && ((u = s.derived_cache) == null || u.clear(), Un(s)), l();
        } finally {
          s && Un(f);
        }
      }
    };
    for (var _ of n)
      _.out(i);
  } else
    l();
}
function ja(e, t, r) {
  if ((e.f & me) === 0) {
    e.f ^= me;
    var n = e.nodes && e.nodes.t;
    if (n !== null)
      for (const i of n)
        (i.is_global || r) && t.push(i);
    for (var l = e.first; l !== null; ) {
      var a = l.next;
      if ((l.f & (Ae | fe)) === 0) {
        var s = (l.f & sr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (l.f & Re) !== 0 && (e.f & Ue) !== 0;
        ja(l, t, s ? r : !1);
      }
      l = a;
    }
  }
}
function At(e) {
  if ((e.f & (nn | me)) !== 0) {
    var t = (e.f & fe) === 0;
    t && (e.f &= ~nn), Ga(e, !0, t);
  }
}
function Ga(e, t, r) {
  e.f &= ~me;
  var n = or;
  ((e.f & (le | ye)) !== 0 || n) && bt.ensure().schedule(e, ye);
  for (var l = e.first; l !== null; ) {
    var a = l.next, s = (l.f & sr) !== 0 || (l.f & Re) !== 0;
    (l.f & (nn | Ae | fe)) === 0 && Ga(l, s ? t : !1, r), l = a;
  }
  var i = e.nodes && e.nodes.t;
  if (r && i !== null)
    for (const _ of i)
      (_.is_global || t) && _.in();
}
function Va(e, t) {
  if (e.nodes)
    try {
      for (var r = e.nodes.start, n = e.nodes.end; r !== null; ) {
        var l = r === n ? null : /* @__PURE__ */ jr(r);
        Ut(t, r), r = l;
      }
    } finally {
    }
}
const Ba = /* @__PURE__ */ new Set(), el = /* @__PURE__ */ new Set();
let dn = null;
function ho(e) {
  dn === null && (dn = e, Node.prototype.addEventListener.call(document, "reset", e, !0), ql(["reset"]));
}
function ql(e) {
  for (var t = 0; t < e.length; t++)
    Ba.add(e[t]);
  for (var r of el)
    r(e);
}
const Cn = /* @__PURE__ */ new WeakSet();
function po() {
  ho(Ha);
}
function bo(e) {
  var t = Node.prototype.getRootNode.call(e);
  t !== document && Node.prototype.addEventListener.call(t, "reset", Ha, !0);
}
function Ha(e) {
  if (!(e.target instanceof HTMLFormElement) || Cn.has(e)) return;
  const t = e.target;
  Cn.add(e), Promise.resolve().then(function r() {
    var l;
    if (e.eventPhase !== Event.NONE) {
      setTimeout(r);
      return;
    }
    if (Cn.delete(e), !e.defaultPrevented) {
      var n = (
        /** @type {HTMLFormControlsCollection} */
        Reflect.get(HTMLFormElement.prototype, "elements", t)
      );
      for (const a of n)
        (l = a[Kr]) == null || l.call(a);
    }
  });
}
function go(e) {
  var t = F, r = J;
  ut(null), Ot(null);
  try {
    return e();
  } finally {
    ut(t), Ot(r);
  }
}
function kl(e, t, r, n = r) {
  e.addEventListener(t, () => {
    bo(e), go(r);
  });
  const l = (
    /** @type {any} */
    e[Kr]
  );
  l ? e[Kr] = () => {
    l(), n(!0);
  } : e[Kr] = () => n(!0), po();
}
function Ja(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || vn(r) === t) : e.includes(t);
}
function mo(e, t) {
  if (fr(e) && t.some((s) => s !== null && typeof s == "object")) {
    var r = /* @__PURE__ */ new Map();
    for (var n of e) {
      var l = vn(n);
      l !== n && r.set(l, n);
    }
    for (var a = 0; a < t.length; a++)
      t[a] = r.get(t[a]) ?? t[a];
  }
  return $(t);
}
let ft = !1, yn = 0;
function Hl(e, t = Pr) {
  ft = e, yn = t;
}
let Ua = { v: void 0, wv: 0, e: !1, assigned: !1 }, F = null, rn = null, it = !1;
function ut(e) {
  F = e;
}
let J = null;
function Ot(e) {
  J = e;
}
let ot = null;
function Ya(e) {
  F !== null && ((F.f & Tr) !== 0 || (F.f & V) !== 0) && (ot ?? (ot = /* @__PURE__ */ new Set())).add(e);
}
let ae = null, Sr = null, nt = null;
function wo(e) {
  rn !== null && (nt ?? (nt = [])).push(e);
}
let Pr = 1;
const Wa = [];
let De = 1, Zt = 1;
function El() {
  return Zt - De - (ae === null ? 0 : ae.length);
}
let yo = 0, Vt = 0;
function Jl(e) {
  Vt = e;
}
let Pt = 0, Mr = null, cn = 0;
function Sl() {
  (Pt !== 0 || de !== null) && (Mr == null || Mr.clear(), cn = ml());
}
function xo() {
  Pt = 0, Mr = null;
}
function Ml(e = !1) {
  return e || Sl(), ++Pr;
}
function Ka(e) {
  return (e.f & V) !== 0 && sn(
    /** @type {Derived} */
    e
  ), e.wv;
}
function tl(e, t, r = null) {
  if (e !== null) {
    Pt !== 0 && de !== null && (Pt += t.length, Pt > 1e5 && (Mr ?? (Mr = /* @__PURE__ */ new Map())));
    for (var n = 0; n < t.length; n++) {
      var l = Ka(e[n]);
      if (Yt(r)) return !0;
      if (l !== t[n]) return !1;
    }
  }
  return !0;
}
function Qa(e, t, r = null, n = null) {
  if (e !== null)
    for (var l = 0; l < e.length; l++) {
      if (Yt(r)) return !1;
      var a = e[l];
      if ((a.f & V) === 0) {
        if (Ka(a) > t) return !0;
        continue;
      }
      var s = (
        /** @type {Derived} */
        a
      );
      if (sn(
        /** @type {Derived} */
        a
      ), Yt(r)) return !1;
      if (s.wv > t) {
        var i = s === a ? (a.f & ze) !== 0 : !("dv" in s);
        if (i) return !0;
        if (n === null)
          n = /* @__PURE__ */ new Set();
        else if (n.has(s))
          continue;
        if (Qa(
          /** @type {DerivedRecord} */
          s.deps,
          t,
          r,
          n
        ))
          return !0;
        n.add(s);
      }
    }
  return !1;
}
function Za(e) {
  return (e.f & (Ue | ir)) !== 0 && (ee == null ? void 0 : ee.get_record(e)) || e;
}
function Xa(e) {
  var t = (e.f & V) !== 0 ? (
    /** @type {Derived} */
    e.parent
  ) : (
    /** @type {Effect} */
    e
  );
  return Yt(t) ? null : t;
}
function Yt(e) {
  return e !== null && (e.f & ve) !== 0;
}
function Tl(e) {
  var t = e.f;
  if ((t & (le | ye)) === 0)
    return !1;
  if ((t & (le | ze)) === le) return !0;
  var r = Xa(e);
  if ((t & ze) !== 0) {
    if (Qa(e.deps, e.wv, r)) return !0;
  } else {
    var n = Za(e), l = n.deps, a = n.dv;
    if (a === null) return !0;
    if (Pt !== 0 && (t & (Pe | V)) === V && de === null) {
      var s = (
        /** @type {Derived} */
        e
      ), i = cn;
      if (s.mv === i) return !1;
      if (!tl(l, a, r)) return !0;
      i === cn && !Yt(r) && (s.mv = i);
    } else if (!tl(l, a, r))
      return !0;
  }
  return Yt(r) || (t & Pe) !== 0 && xe(e, 0), !1;
}
function $a(e, t, r, n = le) {
  var l = e.reactions;
  if (l !== null && !(ot !== null && ot.has(e)))
    for (var a = 0; a < l.length; a++) {
      var s = l[a];
      if ((s.f & V) !== 0) {
        var i = (
          /** @type {Derived} */
          s
        );
        if (i.mv === r) continue;
        i.mv = r, $a(i, t, r, ye);
      } else t === s && bt.ensure().schedule(t, n);
    }
}
let kt = null;
function qo(e) {
  return (e & ir) === 0 && (e & (Ue | Rt)) !== (Ue | Rt) ? !1 : ee !== null && ee === L;
}
function es(e) {
  var t = ae, r = De, n = Sr, l = nt, a = F, s = rn, i = ot, _ = Ee, f = it, u = Vt, v = e.f, b = e.deps;
  De = Zt, ae = /** @type {null | Value[]} */
  null, Sr = null, nt = null, F = (v & (Re | Ae)) === 0 ? e : null, ot = null, rn = e, an(e.ctx), it = !1, Vt = ++yo;
  var g = kt;
  kt = null;
  try {
    e.f |= Tr;
    var c = (
      /** @type {Function} */
      e.fn
    ), S = c();
    if (e.f |= Rt, Yl(e, v, S, !1), nt !== null && _a() && !it && // bail out if the effect didn't read anything
    Zt > De && (e.f & (V | ye | le)) === 0)
      for (var T = ml(), q = 0; q < /** @type {Source[]} */
      nt.length; q++)
        $a(
          nt[q],
          /** @type {Effect} */
          e,
          T
        );
    return nt !== null && a !== null && a === s && a !== e && (l === null ? l = nt : l.push(.../** @type {Source[]} */
    nt)), S;
  } catch (R) {
    var y = R;
    try {
      Bi && v & V, y = so(R);
    } finally {
      Yl(e, v, y, y === R);
    }
    return y;
  } finally {
    kt == null || kt.signal, ae !== null && Ul(ae, ae.length), b !== null && Ul(b, El()), e.f ^= Tr, Zt = De, De = r, ae = t, Sr = n, nt = l, F = a, rn = s, ot = i, an(_), it = f, Vt = u, kt = g;
  }
}
function Ul(e, t) {
  if (De === 1)
    for (let r = 0; r < t; r++) e[r].rv = 0;
  else
    for (let r = t - 1; r >= 0; r--) e[r].rv = /** @type {number} */
    Wa.pop();
}
function Yl(e, t, r, n) {
  var l = e.deps, a = Zt - De, s = e.dv;
  if ((e.f & ve) === 0) {
    if ((t & V) !== 0 && ft) {
      Ao(l, a, t, r, n);
      return;
    }
    if ((t & V) !== 0 && de === null && Jt !== null && Jt.next !== null && Eo(
      /** @type {Derived} */
      e,
      t
    ), ae === null && de === null && s !== null && a === (l == null ? void 0 : l.length) && e.edges === l && (t & (Ue | ir)) === 0) {
      for (var i = 0; i < a; i++) s[i] = l[i].wv;
      s.length !== a && (s.length = a), (t & V) !== 0 && ts(
        /** @type {Derived} */
        e,
        r,
        n
      );
      return;
    }
    ko(e, t, a, r, n);
  }
}
function ts(e, t, r) {
  var n = e.f & ~ze;
  (r || (n & Ie) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Ml(!0), n = r ? n | Ie : n & ~Ie), e.f = n, Lr(e);
}
function ko(e, t, r, n, l) {
  var R, W, K;
  var a = qo(t), s = e.deps, i = s, _ = El();
  (ae !== null || _ !== (s == null ? void 0 : s.length)) && (i = _ === 0 ? ae : (
    /** @type {Value[]} */
    s.slice(0, _).concat(ae ?? [])
  ));
  for (var f = (!a && de === null ? e.dv : Sr) ?? [], u, v = 0; v < r; v++) f[v] = /** @type {Value[]} */
  i[v].wv;
  f.length !== r && (f.length = r);
  var b = a || ns(e), g = uo() && (e.f & Pe) !== 0, c = e.edges;
  if (a && c !== null) {
    if (ae !== null) {
      e.edges = c = c.slice();
      for (u of ae)
        vr.call(c, u) || (c.push(u), g && (u.reactions ?? (u.reactions = [])).push(e));
    }
  } else if (!b && c === s) {
    if (c !== null)
      for (v = _; v < c.length; v++) _n(e, c[v]);
    if (g && ae !== null)
      for (u of ae) (u.reactions ?? (u.reactions = [])).push(e);
    e.edges = i;
  } else {
    var S = new Set(i);
    if (b)
      for (var T = Jt; T !== null; T = T.next)
        for (u of ((W = (R = T.records) == null ? void 0 : R.get(e)) == null ? void 0 : W.deps) ?? []) S.add(u);
    var q = b ? Array.from(S) : i;
    for (u of c ?? [])
      S.delete(u) || _n(e, u);
    if (g)
      for (u of S) (u.reactions ?? (u.reactions = [])).push(e);
    e.edges = q;
  }
  if (a) {
    var y = (
      /** @type {Batch} */
      ee
    );
    (y.records ?? (y.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & V) !== 0 ? {
        deps: i,
        dv: f,
        v: n,
        e: l,
        wv: So(
          /** @type {Derived} */
          e
        ),
        ac: kt
      } : { deps: i, dv: f, ac: kt }
    );
  } else
    e.deps = i, e.dv = f, (t & V) !== 0 && (ts(
      /** @type {Derived} */
      e,
      n,
      l
    ), (K = ee == null ? void 0 : ee.records) == null || K.delete(e));
}
function Eo(e, t) {
  var a;
  var r = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(r === null || r.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & ze) !== 0)
  )
    for (var n, l = Jt; l !== null; l = l.next)
      l !== ee && !((a = l.records) != null && a.has(e)) && (n ?? (n = {
        deps: e.deps,
        dv: r.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & Ie) !== 0
      }), (l.records ?? (l.records = /* @__PURE__ */ new Map())).set(e, n));
}
function So(e, t, r, n) {
  return e.wv;
}
function rs(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & V) !== 0 ? t.dv.slice() : t.dv, (e.f & V) !== 0) {
    var r = (
      /** @type {Derived} */
      e
    );
    r.v = t.v, r.wv = /** @type {number} */
    t.wv, r.f = (t.e ? r.f | Ie : r.f & ~Ie) & ~ze, Lr(r);
  }
  e.ac = t.ac ?? null, t.ac = null;
}
function ns(e) {
  var r;
  for (var t = Jt; t !== null; t = t.next)
    if ((r = t.records) != null && r.has(e)) return !0;
  return !1;
}
function Mo(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || ns(e))) {
    for (
      var n of
      /** @type {Value[]} */
      t
    )
      (r === null || !vr.call(r, n)) && _n(e, n);
    e.edges = r;
  }
}
function ls(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  vr.call(r, t) || r.push(t);
}
function _n(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var n = Ys.call(r, e);
    if (n !== -1) {
      var l = r.length - 1;
      l === 0 ? r = t.reactions = null : (r[n] = r[l], r.pop());
    }
  }
  if (r === null && (t.f & V) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ae === null || !vr.call(ae, t))) {
    var a = (
      /** @type {Derived} */
      t
    );
    (a.f & Pe) !== 0 && (a.f ^= Pe), a.v !== ge && Lr(a), Ti(a), Nl(a);
  }
}
function Nl(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++)
      _n(e, t[r]);
}
function Rr(e) {
  var t = e.f;
  if ((t & ve) === 0) {
    xe(e, 0);
    var r = J;
    J = e;
    try {
      if ((t & (Ue | ei)) !== 0 ? co(e) : xl(e), Fa(e), (e.f & ve) !== 0) return;
      var n = es(e);
      e.teardown = typeof n == "function" ? n : null, (t & (Re | Ae)) === 0 && (e.wv = Pr);
      var l;
    } finally {
      J = r;
    }
  }
}
async function To() {
  await Promise.resolve(), zi();
}
function o(e) {
  var t = e.f, r = (t & V) !== 0, n = !1, l = null, a = !1;
  if (F !== null && !it) {
    var s = J !== null && (J.f & ve) !== 0;
    if (!s && (ot === null || !ot.has(e))) {
      n = r && (e.f & Pe) === 0 && (F.f & Pe) !== 0;
      var i = F.deps;
      if ((F.f & Tr) !== 0)
        e.rv < De && (De !== 1 && Wa.push(e.rv), e.rv = Zt++, ae !== null ? ae.push(e) : (i === null || i[e.rv - De] !== e) && (ae = [e])), a = !0;
      else {
        l = F;
        var _ = F.edges;
        (_ === null || !vr.call(_, e)) && (F.edges = _ === null ? [e] : [..._, e]), ls(e, F);
      }
    }
  }
  if (ft) {
    var f = ss(e);
    if (f !== void 0) {
      if (f.e) throw f.v;
      return f.v;
    }
  }
  var u;
  if (r) {
    var v = (
      /** @type {Derived} */
      e
    ), b = (t & Rt) === 0 && v.edges === null;
    if (n && (v.f |= Pe), (t & Pe) === 0 && !b) {
      var g = Pt === 0;
      g && (Pt = 1, cn = ml());
      try {
        de === null && sn(v);
      } finally {
        g && xo(), n && (pa(v), as(v));
      }
    } else
      sn(v);
    if (u !== void 0 && a) {
      var c = e.rv - De, S = Sr ?? (Sr = new Array(c + 1)), T = S[c];
      T === void 0 ? S[c] = u.wv : T !== u.wv && (S[c] = -1);
    }
  }
  if (l !== null && No(l, e, u === void 0 ? e.wv : u.wv), u !== void 0 && u !== e) {
    if (u.e) throw u.v;
    return u.v;
  }
  if ((e.f & Ie) !== 0)
    throw e.v;
  return e.v;
}
function No(e, t, r) {
  var n = Za(e), l = n.deps;
  n.dv !== null && (l === null || !vr.call(l, t)) && (n.deps = l === null ? [t] : [...l, t], n.dv.push(r));
}
function as(e) {
  if (e.f |= Pe, e.edges !== null)
    for (const t of e.edges)
      ls(t, e), (t.f & V) !== 0 && (t.f & Pe) === 0 && (pa(
        /** @type {Derived} */
        t
      ), as(
        /** @type {Derived} */
        t
      ));
}
function Ao(e, t, r, n, l) {
  for (var a = 0, s = El(), i = 0; i < t; i++) {
    var _ = i < s ? (
      /** @type {Value[]} */
      e[i]
    ) : (
      /** @type {Value[]} */
      ae[i - s]
    );
    a = Math.max(a, is(_));
  }
  Ua = {
    v: n,
    wv: a,
    e: l,
    assigned: (r & ze) !== 0
  };
}
function ss(e) {
  var g;
  var t = e.wv > yn || I == null ? void 0 : I.reverted_values.get(e);
  if ((e.f & V) === 0) return t;
  var r = (
    /** @type {Derived} */
    e
  ), n = (g = I ?? on()).derived_cache ?? (g.derived_cache = /* @__PURE__ */ new Map()), l = n.get(r);
  if (l !== void 0) return l;
  var a = t ?? (de == null ? void 0 : de.get(r)), s = a === void 0 ? (r.f & ze) !== 0 : a.assigned, i = a === void 0 && !s ? r.dv : null, _ = r.deps ?? [], f = s || i !== null, u = (i == null ? void 0 : i.length) ?? _.length;
  a ?? (a = {
    v: r.v,
    wv: r.wv,
    e: (r.f & Ie) !== 0,
    assigned: (r.f & ze) !== 0
  });
  for (var v = 0; f && v < u; v++) {
    var b = is(_[v]);
    f = i === null ? b <= a.wv : b === i[v];
  }
  return f ? l = a : (bl(r), l = Ua, a.wv < l.wv && !a.e && !l.e && r.equals.call(a, l.v) && (l.wv = a.wv)), n.set(r, l), l;
}
function is(e) {
  return (ss(e) ?? (de == null ? void 0 : de.get(e)) ?? e).wv;
}
function Bt(e) {
  var t = it;
  try {
    return it = !0, e();
  } finally {
    it = t;
  }
}
const Po = ["touchstart", "touchmove"];
function Ro(e) {
  return Po.includes(e);
}
const Lt = Symbol("events"), Dn = Symbol("propagation stopped at");
function ue(e, t, r) {
  (t[Lt] ?? (t[Lt] = {}))[e] = r;
}
const Yr = /* @__PURE__ */ new Map();
function Oo(e) {
  var t = /* @__PURE__ */ new Set(), r = (n) => {
    for (var l = 0; l < n.length; l++) {
      var a = n[l];
      if (dn !== null && a === "reset") {
        for (const f of [e, Node.prototype.getRootNode.call(e)])
          Node.prototype.addEventListener.call(f, a, dn, !0);
        continue;
      }
      if (!t.has(a)) {
        t.add(a);
        var s = Ro(a);
        for (const f of [e, document]) {
          var i = Yr.get(f);
          i === void 0 && (i = /* @__PURE__ */ new Map(), Yr.set(f, i));
          var _ = i.get(a);
          _ === void 0 ? (Node.prototype.addEventListener.call(f, a, Wl, {
            passive: s
          }), i.set(a, 1)) : i.set(a, _ + 1);
        }
      }
    }
  };
  return r(bn(Ba)), el.add(r), () => {
    for (var n of t)
      for (const s of [e, document]) {
        var l = (
          /** @type {Map<string, number>} */
          Yr.get(s)
        ), a = (
          /** @type {number} */
          l.get(n)
        );
        --a == 0 ? (Node.prototype.removeEventListener.call(s, n, Wl), l.delete(n), l.size === 0 && Yr.delete(s)) : l.set(n, a);
      }
    el.delete(r);
  };
}
let In = null, zn = !1;
function Wl(e) {
  var T, q;
  var t = this, r = e.cancelBubble;
  if (!(r && e[Dn] === t)) {
    r || delete e[Dn];
    var n = (
      /** @type {Node} */
      t.ownerDocument
    ), l = e.type, a = ((T = e.composedPath) == null ? void 0 : T.call(e)) || [], s = (
      /** @type {null | Element} */
      a[0] || e.target
    );
    In = e, zn || (zn = !0, setTimeout(() => {
      zn = !1, In = null;
    }));
    var i = 0, _ = In === e && e[Lt];
    if (_) {
      var f = a.indexOf(_);
      if (f !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[Lt] = t;
        return;
      }
      var u = a.indexOf(t);
      if (u === -1)
        return;
      f <= u && (i = f);
    }
    if (s = /** @type {Element} */
    a[i] || e.target, s !== t) {
      la(e, "currentTarget", {
        configurable: !0,
        get() {
          return s || n;
        }
      });
      var v = F, b = J;
      ut(null), Ot(null);
      try {
        for (var g, c = []; s !== null && s !== t; ) {
          try {
            var S = (q = s[Lt]) == null ? void 0 : q[l];
            S != null && (!/** @type {any} */
            s.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === s) && S.call(s, e);
          } catch (y) {
            g ? c.push(y) : g = y;
          }
          if (e.cancelBubble) {
            r || (e[Dn] = t);
            break;
          }
          i++, s = i < a.length ? (
            /** @type {Element} */
            a[i]
          ) : null;
        }
        if (g) {
          for (let y of c)
            queueMicrotask(() => {
              throw y;
            });
          throw g;
        }
      } finally {
        s = null, e[Lt] = t, delete e.currentTarget, ut(v), Ot(b);
      }
    }
  }
}
var ra;
const Fn = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  ((ra = globalThis == null ? void 0 : globalThis.window) == null ? void 0 : ra.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Co(e) {
  return (
    /** @type {string} */
    (Fn == null ? void 0 : Fn.createHTML(e)) ?? e
  );
}
function Do(e) {
  var t = Na("template");
  return no(t, Co(e.replaceAll("<!>", "<!---->"))), t.content;
}
function rl(e, t) {
  var r = (
    /** @type {Effect} */
    J
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function U(e, t) {
  var r = (t & si) !== 0, n, l = !e.startsWith("<!>");
  return () => {
    n === void 0 && (n = Do(l ? e : "<!>" + e), r || (n = /** @type {TemplateNode} */
    /* @__PURE__ */ Ar(n)));
    var a = (
      /** @type {TemplateNode} */
      lo(n, !0)
    );
    if (r) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ar(a)
      ), i = (
        /** @type {TemplateNode} */
        Aa(a)
      );
      rl(s, i);
    } else
      rl(a, a);
    return a;
  };
}
function je(e = "") {
  {
    var t = Wi(e + "");
    return rl(t, t), t;
  }
}
function M(e, t) {
  e !== null && gn(
    e,
    /** @type {Node} */
    t
  );
}
var Io = sr | Fr, Mt, vl, Tt, er, at, tr, rr, jt, nr, dl, lr, we, Fo, Lo, os, nl, jo, ll, us, Go;
class zo {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, n, l) {
    C(this, we);
    /** @type {Boundary | null} */
    ie(this, "parent");
    ie(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    ie(this, "transform_error");
    /** @type {TemplateNode} */
    C(this, Mt);
    /** @type {TemplateNode | null} */
    C(this, vl, null);
    /** @type {BoundaryProps} */
    C(this, Tt);
    /** @type {((anchor: Node) => void)} */
    C(this, er);
    /** @type {Effect} */
    C(this, at);
    /** @type {Effect | null} */
    C(this, tr, null);
    /** @type {Effect | null} */
    C(this, rr, null);
    /** @type {Effect | null} */
    C(this, jt, null);
    /** @type {DocumentFragment | null} */
    C(this, nr, null);
    /**
     * The number of pending async deriveds/expressions. Public so that `pending()` can
     * create the `effect_pending` source with the current count
     */
    ie(this, "local_pending_count", 0);
    C(this, dl, !1);
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    C(this, lr, []);
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
     * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
     * @type {Source<number> | null}
     */
    ie(this, "effect_pending", null);
    /**
     * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
     * @type {(() => void) | null}
     */
    ie(this, "effect_pending_subscriber", null);
    var a;
    re(this, Mt, t), re(this, Tt, r), re(this, er, (s) => {
      var i = (
        /** @type {Effect} */
        J
      );
      i.b = this, i.f |= aa, n(s);
    }), this.parent = /** @type {Effect} */
    J.b, this.transform_error = l ?? ((a = this.parent) == null ? void 0 : a.transform_error) ?? ((s) => s), re(this, at, yl(() => {
      E(this, we, ll).call(this);
    }, Io));
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    d(this, lr).push(t);
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    return t.is_boundary_ready(
      /** @type {Effect} */
      d(this, tr)
    );
  }
  reveal() {
    if (this.is_pending = !1, d(this, rr) && ur(d(this, rr), () => {
      re(this, rr, null);
    }), d(this, nr))
      try {
        gn(d(this, Mt), d(this, nr)), re(this, nr, null);
      } finally {
      }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(t) {
    for (const r of d(this, lr))
      xe(r, le), t.push(r);
    d(this, lr).length = 0;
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
Mt = new WeakMap(), vl = new WeakMap(), Tt = new WeakMap(), er = new WeakMap(), at = new WeakMap(), tr = new WeakMap(), rr = new WeakMap(), jt = new WeakMap(), nr = new WeakMap(), dl = new WeakMap(), lr = new WeakMap(), we = new WeakSet(), Fo = function() {
  try {
    re(this, tr, Nt(() => d(this, er).call(this, d(this, Mt))));
  } catch (t) {
    this.error(t);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
Lo = function(t) {
  const r = Bt(() => d(this, Tt).failed), { reset: n, invoke_onerror: l } = E(this, we, os).call(this, t);
  da(l), r && re(this, jt, Nt(() => {
    r(
      d(this, Mt),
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
os = function(t) {
  var r = !1, n = !1;
  const l = () => {
    if (!E(this, we, nl).call(this)) {
      if (r) {
        fi();
        return;
      }
      r = !0, n && yi(), d(this, jt) !== null && ur(d(this, jt), () => {
        re(this, jt, null);
      }), E(this, we, us).call(this, () => {
        E(this, we, ll).call(this);
      });
    }
  };
  return { reset: l, invoke_onerror: () => {
    var s, i;
    if (!E(this, we, nl).call(this))
      try {
        n = !0, (i = (s = d(this, Tt)).onerror) == null || i.call(s, t, l), n = !1;
      } catch (_) {
        mn(_, d(this, at) && d(this, at).parent);
      }
  } };
}, nl = function() {
  return (d(this, at).f & (ve | ln)) !== 0;
}, jo = function() {
  Bt(() => d(this, Tt).pending);
}, ll = function() {
  try {
    this.local_pending_count = 0, re(this, tr, Nt(() => {
      d(this, er).call(this, d(this, Mt));
    }));
    const n = or ? Bt(() => d(this, Tt).pending) : void 0;
    var t = bt.ensure(), r;
    n && this.is_ready(t);
  } catch (n) {
    this.error(n);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
us = function(t) {
  var r = J, n = F, l = Ee;
  Ot(d(this, at)), ut(d(this, at)), an(d(this, at).ctx);
  try {
    return bt.ensure().with_view(t);
  } finally {
    Ot(r), ut(n), an(l);
  }
}, /**
 * @param {unknown} error
 */
Go = function(t) {
};
function D(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[mr] ?? (e[mr] = Oa(e))) && (e[mr] = r, to(e, `${r}`));
}
function Kl(e, t) {
  return Vo(e, t);
}
function Vo(e, t) {
  try {
    return Bo(e, t);
  } finally {
  }
}
function Bo(e, { target: t, anchor: r, props: n = {}, events: l, context: a, intro: s = !0, transformError: i, renderer: _ }) {
  var f = void 0, u = vo(() => {
    var v = r ?? /** @type {Text} */
    Ut(
      /** @type {Node} */
      t,
      Nr()
    );
    new zo(
      /** @type {TemplateNode} */
      v,
      {
        pending: () => {
        }
      },
      (g) => {
        _l({});
        var c = (
          /** @type {ComponentContext} */
          Ee
        );
        a && (c.c = a), l && (n.$$events = l), f = e(g, n) || ca(), hl();
      },
      i
    );
    var b = _ ? null : Oo(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (b == null || b(), v !== r) {
        var g = Pa(
          /** @type {Node} */
          v
        );
        g && $i(
          g,
          /** @type {ChildNode} */
          v
        );
      }
    };
  });
  return al.set(f, u), f;
}
let al = /* @__PURE__ */ new WeakMap();
function Ql(e, t) {
  const r = al.get(e);
  return r ? (al.delete(e), r(t)) : Promise.resolve();
}
var st, Be, He, Gt, Dr, pn, Ir, zr, sl, ar;
class Ho {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    C(this, zr);
    /** @type {TemplateNode} */
    ie(this, "anchor");
    /** @type {Map<Batch, Key>} */
    C(this, st, /* @__PURE__ */ new Map());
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
    C(this, Be, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    C(this, He, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    C(this, Gt, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    C(this, Dr, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    C(this, pn, null);
    /** @type {((batch: Batch) => void) | null} */
    C(this, Ir, null);
    /**
     * @param {Batch} batch
     */
    C(this, ar, (t) => {
      for (const n of d(this, st).keys())
        (n === t || !n.linked) && d(this, st).delete(n);
      const r = Array.from(d(this, st).values());
      for (const [n, l] of d(this, He))
        r.includes(n) || (Ye(l.effect), d(this, He).delete(n));
    });
    this.anchor = t, re(this, Dr, r), re(this, pn, ha);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var n = (
      /** @type {Batch} */
      L
    ), l = Ta();
    if (r && !d(this, Be).has(t) && !d(this, He).has(t))
      if (l) {
        var a = $n(), s = Nr();
        Ut(a, s);
        var i = Nt(() => r(s));
        i.f |= fe, n.unskip_new_effect(i), d(this, He).set(t, { effect: i, fragment: a });
      } else
        d(this, Be).set(
          t,
          Nt(() => r(this.anchor))
        );
    if (d(this, st).set(n, t), l || or) {
      for (const [f, u] of d(this, Be))
        f === t ? n.unskip_effect(u) : n.skip_effect(u);
      for (const [f, u] of d(this, He))
        f === t ? n.unskip_effect(u.effect) : n.skip_effect(u.effect);
      d(this, Ir) ?? re(this, Ir, E(this, zr, sl).bind(this, J)), n.oncommit(d(this, Ir)), n.ondiscard(d(this, ar));
    } else if (E(this, zr, sl).call(this, null, n), n !== null && n.has_skipped_branches) {
      var _ = d(this, Be).get(t);
      _ !== void 0 && n.unskip_effect(_);
    }
  }
}
st = new WeakMap(), Be = new WeakMap(), He = new WeakMap(), Gt = new WeakMap(), Dr = new WeakMap(), pn = new WeakMap(), Ir = new WeakMap(), zr = new WeakSet(), /**
 * @param {Effect | null} block The controlling block for deferred commits
 * @param {Batch} batch
 */
sl = function(t, r) {
  if (d(this, st).has(r)) {
    if (t && r.is_skipped(t)) {
      xe(t, le), d(this, ar).call(this, r);
      return;
    }
    try {
      var n = (
        /** @type {Key} */
        d(this, st).get(r)
      ), l = d(this, Be).get(n);
      if (l)
        At(l), d(this, Gt).delete(n);
      else {
        var a = d(this, He).get(n);
        a && (d(this, Be).set(n, a.effect), d(this, He).delete(n), Ra(
          /** @type {ChildNode} */
          Aa(a.fragment)
        ), gn(this.anchor, a.fragment), l = a.effect, l.f &= ~fe, At(l));
      }
      d(this, ar).call(this, r);
      for (const [s, i] of d(this, Be)) {
        if (s === n || d(this, Gt).has(s)) continue;
        const _ = () => {
          if (Array.from(d(this, st).values()).includes(s)) {
            var u = $n();
            Va(i, u), i.f |= fe, At(i), Ut(u, Nr()), d(this, He).set(s, { effect: i, fragment: u });
          } else
            Ye(i);
          d(this, Gt).delete(s), d(this, Be).delete(s);
        };
        d(this, Dr) || !l ? (d(this, Gt).add(s), ur(i, _, !1)) : _();
      }
    } finally {
    }
  }
}, ar = new WeakMap();
function Z(e, t, r = !1) {
  var n = new Ho(e), l = r ? sr : 0;
  function a(s, i) {
    n.ensure(s, i);
  }
  yl(() => {
    var s = !1;
    t((i, _ = 0) => {
      s = !0, a(_, i);
    }), s || a(-1, null);
  }, l);
}
function Jo(e, t, r) {
  var n = e == null ? "" : "" + e;
  return n = n ? n + " " + t : t, n === "" ? null : n;
}
function Uo(e, t) {
  return e == null ? null : String(e);
}
function Yo(e, t, r) {
  for (var n = [], l = t.length, a, s = 0; s < l; s++) {
    let u = t[s];
    ur(
      u,
      () => {
        if (a) {
          if (a.pending.delete(u), a.done.add(u), a.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            il(e, bn(a.done)), v.delete(a), v.size === 0 && (e.outrogroups = null);
          }
        } else
          n.push(u);
      },
      !1
    );
  }
  if (n.length === l) {
    var i = r !== null && e.pending.size === 0;
    if (i) {
      var _ = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        Pa(_)
      );
      Ki(f), Ut(f, _), e.items.clear();
    }
    il(e, t, !i);
  } else {
    a = {
      pending: new Set(t),
      done: new Set(n)
    };
    for (const u of n)
      a.pending.delete(u);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(a);
  }
}
function fs(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values())
    for (const n of r)
      t.add(
        /** @type {EachItem} */
        e.items.get(n).e
      );
  return t;
}
function il(e, t, r = !0) {
  for (var n = e.pending.size > 0 ? fs(e) : void 0, l = 0; l < t.length; l++) {
    var a = t[l];
    if (n != null && n.has(a)) {
      a.f |= fe;
      const s = $n();
      Va(a, s), At(a), a !== e.effect.last && (Ge(e, a.prev, a.next), Ge(e, e.effect.last, a), Ge(e, a, null));
    } else
      Ye(t[l], r);
  }
}
function Wo(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups)
      if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var Zl = /* @__PURE__ */ new WeakMap(), Xl = {};
function $l() {
  var e = Zl.get(Xl);
  if (e) return e;
  var t = Nr();
  return Zl.set(Xl, t), t;
}
function Ko(e, t, r, n, l, a = null) {
  var s = e, i = /* @__PURE__ */ new Map();
  {
    var _ = (
      /** @type {Element} */
      e
    );
    s = /** @type {Text} */
    Ut(_, Nr());
  }
  var f = null, u = /* @__PURE__ */ Si(() => {
    var y = r();
    return (
      /** @type {V[]} */
      fr(y) ? y : y == null ? [] : bn(y)
    );
  }), v = /* @__PURE__ */ new Map(), b = 0;
  function g(y) {
    if ((q.effect.f & ve) === 0) {
      try {
        if (q.pending.delete(y), b === 1) return;
        var R = o(u);
        q.fallback = f, Qo(q, R, s, t, n), f !== null && (R.length === 0 ? (f.f & fe) === 0 ? At(f) : (f.f ^= fe, xr(f, null, s)) : ur(f, () => {
          f = null;
        }));
      } finally {
      }
      S();
    }
  }
  function c(y) {
    q.pending.delete(y), (q.effect.f & ve) === 0 && S();
  }
  function S() {
    for (var y, R = q.effect.last; R !== null; ) {
      var W = R.prev;
      if ((R.f & Re) !== 0 && R !== f) {
        if ((R.f & fe) === 0) break;
        y ?? (y = fs(q)), !y.has(R) && !Wo(q, R) && Ye(R);
      }
      R = W;
    }
  }
  var T = yl(() => {
    for (var y = ++b === 1, R = (
      /** @type {V[]} */
      o(u)
    ), W = R.length, K = /* @__PURE__ */ new Set(), te = (
      /** @type {Batch} */
      L
    ), N = Ta() || or, j = 0; j < W; j += 1) {
      var B = R[j], We = n(B, j), he = y ? null : i.get(We);
      he ? (he.v && Xn(he.v, B), he.i && Xn(he.i, j), N && te.unskip_effect(he.e)) : (he = Zo(
        i,
        y ? s : $l(),
        B,
        We,
        j,
        l,
        t,
        r
      ), y || (he.e.f |= fe), N && te.unskip_new_effect(he.e), i.set(We, he)), K.add(We);
    }
    if (W === 0 && a && !f && (y ? f = Nt(() => a(s)) : (f = Nt(() => a($l())), f.f |= fe, N && te.unskip_new_effect(f))), N && f !== null && (W === 0 ? te.unskip_effect(f) : te.skip_effect(f)), W > K.size && ci(), !y || N) {
      if (v.set(te, K), N) {
        if (i.size !== K.size)
          for (const [vt, Wt] of i)
            K.has(vt) || te.skip_effect(Wt.e);
        te.oncommit(g), te.ondiscard(c);
      } else if (g(te), te !== null && te.has_skipped_branches) {
        for (const vt of K) {
          var gt = i.get(vt);
          gt !== void 0 && te.unskip_effect(gt.e);
        }
        W === 0 && f !== null && te.unskip_effect(f);
      }
    }
    o(u);
  }), q = { effect: T, flags: t, items: i, pending: v, outrogroups: null, fallback: f };
}
function gr(e) {
  for (; e !== null && (e.f & Re) === 0; )
    e = e.next;
  return e;
}
function Qo(e, t, r, n, l) {
  var j;
  var a = t.length, s = e.items, i = gr(e.effect.first), _, f = null, u = [], v = [], b, g, c, S;
  for (S = 0; S < a; S += 1) {
    if (b = t[S], g = l(b, S), c = /** @type {EachItem} */
    s.get(g).e, e.outrogroups !== null)
      for (const B of e.outrogroups)
        B.pending.delete(c), B.done.delete(c);
    if ((c.f & me) !== 0 && At(c), (c.f & fe) !== 0)
      if (c.f ^= fe, c === i)
        xr(c, null, r), At(c);
      else {
        var T = f ? f.next : i;
        c === e.effect.last && (e.effect.last = c.prev), c.prev && (c.prev.next = c.next), c.next && (c.next.prev = c.prev), Ge(e, f, c), Ge(e, c, T), xr(c, T, r), At(c), f = c, u = [], v = [], i = gr(f.next);
        continue;
      }
    if (c !== i) {
      if (_ !== void 0 && _.has(c)) {
        if (u.length < v.length) {
          var q = v[0], y;
          f = q.prev;
          var R = u[0], W = u[u.length - 1];
          for (y = 0; y < u.length; y += 1)
            xr(u[y], q, r);
          for (y = 0; y < v.length; y += 1)
            _.delete(v[y]);
          Ge(e, R.prev, W.next), Ge(e, f, R), Ge(e, W, q), i = q, f = W, S -= 1, u = [], v = [];
        } else
          _.delete(c), xr(c, i, r), Ge(e, c.prev, c.next), Ge(e, c, f === null ? e.effect.first : f.next), Ge(e, f, c), f = c;
        continue;
      }
      for (u = [], v = []; i !== null && i !== c; )
        (_ ?? (_ = /* @__PURE__ */ new Set())).add(i), v.push(i), i = gr(i.next);
      if (i === null)
        continue;
    }
    (c.f & fe) === 0 && u.push(c), f = c, i = gr(c.next);
  }
  if (e.outrogroups !== null) {
    for (const B of e.outrogroups)
      B.pending.size === 0 && (il(e, bn(B.done)), (j = e.outrogroups) == null || j.delete(B));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || _ !== void 0) {
    var K = [];
    if (_ !== void 0)
      for (c of _)
        (c.f & me) === 0 && K.push(c);
    for (; i !== null; )
      (i.f & (me | fe)) === 0 && i !== e.fallback && K.push(i), i = gr(i.next);
    var te = K.length;
    if (te > 0) {
      var N = a === 0 ? r : null;
      Yo(e, K, N);
    }
  }
}
function Zo(e, t, r, n, l, a, s, i) {
  var _ = (s & ni) !== 0 ? (s & ai) === 0 ? /* @__PURE__ */ Ji(r, !1, !1) : fn(r) : null, f = (s & li) !== 0 ? fn(l) : null;
  return {
    v: _,
    i: f,
    e: Nt(() => (a(t, _ ?? r, f ?? l, i), () => {
      e.delete(n);
    }))
  };
}
function xr(e, t, r) {
  if (e.nodes)
    for (var n = e.nodes.start, l = e.nodes.end, a = t && (t.f & fe) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; n !== null; ) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ jr(n)
      );
      if (gn(a, n), n === l)
        return;
      n = s;
    }
}
function Ge(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function vs(e, t) {
  Ia(() => {
    var l, a;
    e = ((a = (l = J == null ? void 0 : J.parent) == null ? void 0 : l.nodes) == null ? void 0 : a.start) ?? e;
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
      const s = Na("style");
      s.id = t.hash, eo(s, t.code), Ut(n, s);
    }
  });
}
function Qt(e, t, r, n, l, a) {
  var s = (
    /** @type {any} */
    e[Bn]
  );
  if (s !== r || s === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  cl) {
    var i = Jo(r, n);
    i == null ? wl(e, "class") : e.className = i, e[Bn] = r;
  }
  return a;
}
function ol(e, t, r, n) {
  var l = (
    /** @type {any} */
    e[Hn]
  );
  if (l !== t || cl) {
    var a = Uo(t);
    a == null ? wl(e, "style") : ao(
      /** @type {HTMLElement} */
      e,
      a
    ), e[Hn] = t;
  }
  return n;
}
function Xo(e, t) {
  t ? ro(e, "selected") || Qi(e, "selected", "") : wl(e, "selected");
}
function $o(e, t) {
  var r = e.__defaultValue, n = e.multiple, l = n ? r ?? [] : null;
  if (!(n && !fr(l))) {
    e.selectedIndex;
    for (var a of e.options) {
      var s = Xt(a);
      Xo(
        a,
        n ? Ja(
          /** @type {any[]} */
          l,
          s
        ) : Ea(s, r)
      );
    }
  }
}
function ds(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!fr(t))
      return ui();
    for (var n of e.options)
      n.selected = Ja(t, Xt(n));
    return;
  }
  for (n of e.options) {
    var l = Xt(n);
    if (Ea(l, t)) {
      e.size > 1 && !n.selected ? e.selectedIndex = n.index : n.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function eu(e) {
  var t = new MutationObserver((r) => {
    r.every(ru) || ("__defaultValue" in e && $o(e), "__value" in e && ds(e, e.__value));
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
  }), fo(() => {
    t.disconnect();
  });
}
function tu(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet(), l = !0;
  kl(e, "change", (a) => {
    var s = a ? "[selected]" : ":checked", i;
    if (e.multiple)
      i = [].map.call(e.querySelectorAll(s), Xt);
    else {
      var _ = e.querySelector(s) ?? // will fall back to first non-disabled option if no option is selected
      e.querySelector("option:not([disabled])");
      i = _ && Xt(_);
    }
    r(i), e.__value = i, L !== null && n.add(L);
  }), Ia(() => {
    var a = t();
    if (e === document.activeElement && n.has(
      /** @type {Batch} */
      ee
    )) {
      if (e.multiple && fr(a))
        for (let i = 0; i < a.length; i++) a[i];
      return;
    }
    if (ds(e, a, l), l && a === void 0) {
      var s = e.querySelector(":checked");
      s !== null && (a = Xt(s), r(a));
    }
    e.__value = a, l = !1;
  });
}
function Xt(e) {
  return "__value" in e ? e.__value : e.value;
}
function ru(e) {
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
const nu = Symbol("is custom element"), lu = Symbol("is html");
function ke(e, t, r) {
  var n = au(e);
  t in n && n[t] === r || (n[t] = r, e[t] = r);
}
function au(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Wr] ?? (e[Wr] = {
      [nu]: Xi(e).includes("-"),
      [lu]: e.namespaceURI === ii
    })
  );
}
function Je(e, t, r = t) {
  var n = /* @__PURE__ */ new WeakSet();
  kl(e, "input", async (l) => {
    var a = l ? e.defaultValue : e.value;
    if (a = Ln(e) ? jn(a) : a, r(a), L !== null && n.add(L), await To(), a !== (a = t())) {
      var s = e.selectionStart, i = e.selectionEnd, _ = e.value.length;
      if (e.value = a ?? "", i !== null) {
        var f = e.value.length;
        s === i && i === _ && f > _ ? (e.selectionStart = f, e.selectionEnd = f) : (e.selectionStart = s, e.selectionEnd = Math.min(i, f));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Bt(t) == null && e.value && (r(Ln(e) ? jn(e.value) : e.value), L !== null && n.add(L)), za(() => {
    var l = t();
    e === document.activeElement && n.has(
      /** @type {Batch} */
      ee
    ) || Ln(e) && l === jn(e.value) || e.type === "date" && !l && !e.value || l !== e.value && (e.value = l ?? "");
  });
}
function cs(e, t, r = t) {
  kl(e, "change", (n) => {
    var l = n ? e.defaultChecked : e.checked;
    r(l);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  Bt(t) == null && r(e.checked), za(() => {
    var n = t();
    e.checked = !!n;
  });
}
function Ln(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function jn(e) {
  return e === "" ? null : +e;
}
function su(e) {
  Ee === null && di(), Ca(() => {
    const t = Bt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
Yi();
const iu = "5";
var na;
typeof window < "u" && ((na = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (na.v = /* @__PURE__ */ new Set())).add(iu);
async function Te(e, t, r = {}) {
  return await e.network.json(`tools/${t}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r)
  });
}
function _s(e) {
  const t = e.tokens, r = {
    "--md-bg": t.background || "#0f1115",
    "--md-fg": t.foreground || "#eef2f6",
    "--md-panel": t.panel || "rgba(255,255,255,0.04)",
    "--md-panel-strong": t.panelStrong || "rgba(255,255,255,0.07)",
    "--md-border": t.border || "rgba(255,255,255,0.14)",
    "--md-border-soft": t.borderSoft || "rgba(255,255,255,0.08)",
    "--md-accent": t.accent || "#3b82f6",
    "--md-accent-ink": t.accentInk || "#ffffff",
    "--md-good": t.good || "#22c55e",
    "--md-warn": t.warn || "#f59e0b",
    "--md-bad": t.bad || "#ef4444",
    "--md-radius": t.radius || "8px",
    "--md-radius-lg": t.radiusLarge || "12px"
  };
  return Object.entries(r).map(([n, l]) => `${n}: ${l}`).join("; ");
}
var ou = /* @__PURE__ */ U('<div class="alert bad svelte-1qah6rb"> </div>'), ea = /* @__PURE__ */ U("<span> </span>"), uu = /* @__PURE__ */ U(" <!> <!>", 1), fu = /* @__PURE__ */ U('<p class="muted svelte-1qah6rb">Loading distillation jobs…</p>'), vu = /* @__PURE__ */ U('<p class="muted svelte-1qah6rb">No distillation jobs yet. Use <strong>Capture & New Job</strong> <code>mesh-distill job plan</code>.</p>'), du = /* @__PURE__ */ U('<div class="detail svelte-1qah6rb"> </div>'), cu = /* @__PURE__ */ U('<div class="prog svelte-1qah6rb"><div class="bar svelte-1qah6rb"><div class="fill svelte-1qah6rb"></div></div> <span> </span></div>'), _u = /* @__PURE__ */ U('<span class="muted svelte-1qah6rb"> </span>'), hu = /* @__PURE__ */ U('<div class="muted svelte-1qah6rb"><!> <!></div>'), pu = /* @__PURE__ */ U('<button class="btn primary svelte-1qah6rb">Run</button>'), bu = /* @__PURE__ */ U('<button class="btn svelte-1qah6rb">Cancel</button>'), gu = /* @__PURE__ */ U('<button class="btn primary svelte-1qah6rb">Promote</button>'), mu = /* @__PURE__ */ U('<tr><td class="svelte-1qah6rb"><button class="link svelte-1qah6rb"> </button> <!></td><td class="svelte-1qah6rb"><div> </div> <div class="muted svelte-1qah6rb"> </div></td><td class="svelte-1qah6rb"><span> </span></td><td class="svelte-1qah6rb"><!> <!></td><td class="row-actions svelte-1qah6rb"><!> <!> <!></td></tr>'), wu = /* @__PURE__ */ U('<div class="table-wrap svelte-1qah6rb"><table class="svelte-1qah6rb"><thead><tr><th class="svelte-1qah6rb">Job</th><th class="svelte-1qah6rb">Model / Recipe</th><th class="svelte-1qah6rb">Phase</th><th class="svelte-1qah6rb">Progress</th><th class="svelte-1qah6rb">Actions</th></tr></thead><tbody></tbody></table></div>'), yu = /* @__PURE__ */ U('<pre class="logs svelte-1qah6rb"> </pre>'), xu = /* @__PURE__ */ U('<p class="muted svelte-1qah6rb">No worker log lines recorded yet.</p>'), qu = /* @__PURE__ */ U('<h4 class="svelte-1qah6rb">Eval Server</h4> <pre class="logs svelte-1qah6rb"> </pre>', 1), ku = /* @__PURE__ */ U('<section class="panel svelte-1qah6rb"><div class="panel-hdr svelte-1qah6rb"><h3 class="svelte-1qah6rb"> </h3> <button class="btn svelte-1qah6rb">Close</button></div> <!> <!></section>'), Eu = /* @__PURE__ */ U('<section class="panel svelte-1qah6rb"><!></section> <!>', 1), Su = /* @__PURE__ */ U('<button class="btn svelte-1qah6rb">Rollback to Previous</button>'), Mu = /* @__PURE__ */ U('<span class="pill good svelte-1qah6rb">Verified</span>'), Tu = /* @__PURE__ */ U('<span class="pill bad svelte-1qah6rb">Mismatch</span>'), Nu = /* @__PURE__ */ U('<dl class="kv svelte-1qah6rb"><dt class="svelte-1qah6rb">GGUF</dt> <dd class="svelte-1qah6rb"><code> </code></dd> <dt class="svelte-1qah6rb">SHA-256</dt> <dd class="svelte-1qah6rb"><code> </code> <!></dd> <dt class="svelte-1qah6rb">Job ID</dt> <dd class="svelte-1qah6rb"> </dd> <dt class="svelte-1qah6rb">Verdict</dt> <dd class="svelte-1qah6rb"> </dd> <dt class="svelte-1qah6rb">Promoted At</dt> <dd class="svelte-1qah6rb"> </dd></dl>'), ta = /* @__PURE__ */ U('<p class="muted svelte-1qah6rb"> </p>'), Au = /* @__PURE__ */ U('<section class="panel svelte-1qah6rb"><div class="panel-hdr svelte-1qah6rb"><h3 class="svelte-1qah6rb">Promoted Model Slot</h3> <!></div> <!></section>'), Pu = /* @__PURE__ */ U('<label class="svelte-1qah6rb">DPO JSONL path <input class="svelte-1qah6rb"/></label>'), Ru = /* @__PURE__ */ U('<div class="two-col svelte-1qah6rb"><section class="panel svelte-1qah6rb"><h3 class="svelte-1qah6rb">Inspect & Prepare #3298 Captures</h3> <div class="form svelte-1qah6rb"><label class="svelte-1qah6rb">Capture JSONL path <input placeholder="/path/to/moa-captures.jsonl" class="svelte-1qah6rb"/></label> <label class="svelte-1qah6rb">Dataset output dir <input class="svelte-1qah6rb"/></label> <div class="row-actions svelte-1qah6rb"><button class="btn svelte-1qah6rb">Inspect</button> <button class="btn primary svelte-1qah6rb">Prepare Dataset</button></div> <!></div></section> <section class="panel svelte-1qah6rb"><h3 class="svelte-1qah6rb">Plan New Distillation Job</h3> <div class="form svelte-1qah6rb"><label class="svelte-1qah6rb">Base model <input class="svelte-1qah6rb"/></label> <label class="svelte-1qah6rb">Recipe <select class="svelte-1qah6rb"><option>sft-dpo (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class="svelte-1qah6rb">SFT JSONL path <input class="svelte-1qah6rb"/></label> <!> <label class="svelte-1qah6rb">Output directory <input class="svelte-1qah6rb"/></label> <label class="chk svelte-1qah6rb"><input type="checkbox" class="svelte-1qah6rb"/> <span>Export & quantize GGUF after training</span></label> <button class="btn primary svelte-1qah6rb">Plan Job</button></div></section></div>'), Ou = /* @__PURE__ */ U('<div class="shell svelte-1qah6rb"><header class="topbar svelte-1qah6rb"><div><h2 class="svelte-1qah6rb"> </h2> <p class="sub svelte-1qah6rb">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <div class="actions"><button class="btn svelte-1qah6rb">Refresh</button></div></header> <!> <section class="stats svelte-1qah6rb"><div class="stat svelte-1qah6rb"><span class="k svelte-1qah6rb">Supervisor</span> <span class="v svelte-1qah6rb"><!></span> <span class="hint svelte-1qah6rb"> </span></div> <div class="stat svelte-1qah6rb"><span class="k svelte-1qah6rb">Compute / Thermal</span> <span class="v svelte-1qah6rb"><!></span> <span class="hint svelte-1qah6rb"><!></span></div> <div class="stat svelte-1qah6rb"><span class="k svelte-1qah6rb">Python Worker</span> <span class="v svelte-1qah6rb"><!></span> <span class="hint svelte-1qah6rb"><!></span></div></section> <nav class="tabs svelte-1qah6rb" aria-label="Distillation views"><button> </button> <button>Model Slot</button> <button>Capture & New Job</button></nav> <!></div>');
const Cu = {
  hash: "svelte-1qah6rb",
  code: `.shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;max-width:1080px;padding:4px;}.topbar.svelte-1qah6rb {align-items:flex-start;display:flex;gap:12px;justify-content:space-between;}.topbar.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:650;margin:0 0 4px;}.sub.svelte-1qah6rb,
  .muted.svelte-1qah6rb,
  .hint.svelte-1qah6rb {font-size:0.85rem;margin:0;opacity:0.78;}.stats.svelte-1qah6rb {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));}.stat.svelte-1qah6rb,
  .panel.svelte-1qah6rb {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-1qah6rb {font-size:0.78rem;letter-spacing:0.03em;opacity:0.72;text-transform:uppercase;}.v.svelte-1qah6rb {font-size:0.98rem;font-weight:600;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;gap:8px;padding-bottom:6px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;opacity:0.75;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);opacity:1;}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:5px 11px;}.btn.primary.svelte-1qah6rb {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 8px;}.pill.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-1qah6rb {border-color:var(--md-bad);color:var(--md-bad);}.alert.bad.svelte-1qah6rb {border:1px solid var(--md-bad);border-radius:var(--md-radius);color:var(--md-bad);padding:10px 12px;}.table-wrap.svelte-1qah6rb {overflow-x:auto;}table.svelte-1qah6rb {border-collapse:collapse;font-size:0.88rem;width:100%;}th.svelte-1qah6rb,
  td.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);padding:8px 10px;text-align:left;vertical-align:top;}.link.svelte-1qah6rb {background:none;border:none;color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.detail.svelte-1qah6rb {font-size:0.8rem;margin-top:2px;opacity:0.78;}.prog.svelte-1qah6rb {display:grid;font-size:0.78rem;gap:4px;min-width:120px;}.bar.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-1qah6rb {background:var(--md-accent);height:100%;}.row-actions.svelte-1qah6rb {display:flex;flex-wrap:wrap;gap:6px;}.panel-hdr.svelte-1qah6rb {align-items:center;display:flex;justify-content:space-between;}.panel-hdr.svelte-1qah6rb h3:where(.svelte-1qah6rb),
  .panel.svelte-1qah6rb h3:where(.svelte-1qah6rb),
  .panel.svelte-1qah6rb h4:where(.svelte-1qah6rb) {margin:0;}.logs.svelte-1qah6rb {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.78rem;max-height:260px;margin:0;overflow:auto;padding:10px;white-space:pre-wrap;}.kv.svelte-1qah6rb {display:grid;gap:8px 14px;grid-template-columns:auto 1fr;margin:0;}.kv.svelte-1qah6rb dt:where(.svelte-1qah6rb) {font-weight:600;opacity:0.78;}.kv.svelte-1qah6rb dd:where(.svelte-1qah6rb) {margin:0;word-break:break-all;}.two-col.svelte-1qah6rb {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.form.svelte-1qah6rb {display:grid;gap:10px;}.form.svelte-1qah6rb label:where(.svelte-1qah6rb) {display:grid;font-size:0.85rem;gap:4px;}.form.svelte-1qah6rb label.chk:where(.svelte-1qah6rb) {align-items:center;display:flex;gap:8px;}input.svelte-1qah6rb,
  select.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;padding:6px 8px;}`
};
function Du(e, t) {
  _l(t, !0), vs(e, Cu);
  let r = /* @__PURE__ */ z("jobs"), n = /* @__PURE__ */ z(!0), l = /* @__PURE__ */ z(null), a = /* @__PURE__ */ z(null), s = /* @__PURE__ */ z(null), i = /* @__PURE__ */ z(null), _ = /* @__PURE__ */ z($([])), f = /* @__PURE__ */ z(null), u = /* @__PURE__ */ z(null), v = /* @__PURE__ */ z(null), b = /* @__PURE__ */ z(""), g = /* @__PURE__ */ z(null), c = /* @__PURE__ */ z("staging/dataset"), S = /* @__PURE__ */ z("Qwen/Qwen3-4B"), T = /* @__PURE__ */ z("sft-dpo"), q = /* @__PURE__ */ z("staging/dataset/train_sft.jsonl"), y = /* @__PURE__ */ z("staging/dataset/train_dpo.jsonl"), R = /* @__PURE__ */ z("staging/job-run"), W = /* @__PURE__ */ z(!0);
  const K = /* @__PURE__ */ Jn(() => o(_).find((p) => p.id === o(u)) ?? null);
  function te(p) {
    return p === "Succeeded" || p === "Promoted" ? "good" : p === "Running" || p === "Preempted" || p === "ExportingGguf" || p === "EvaluatingGate" ? "warn" : p === "Failed" || p === "Cancelled" ? "bad" : "neutral";
  }
  function N(p) {
    if (!p.progress_total || p.progress_total <= 0) return null;
    const m = p.progress_completed ?? 0;
    return Math.min(100, Math.max(0, Math.round(m / p.progress_total * 100)));
  }
  async function j(p = !1) {
    try {
      const m = [
        Te(t.host, "status"),
        Te(t.host, "list_jobs"),
        Te(t.host, "slot_status")
      ];
      p && m.push(Te(t.host, "check"));
      const [A, pe, Ke, Qe] = await Promise.all(m);
      k(s, $(A)), k(_, $((pe.jobs ?? []).slice())), k(f, $(Ke)), Qe && k(i, $(Qe)), o(u) && k(v, $(await Te(t.host, "job_logs", { job_id: o(u), lines: 80 }))), k(l, null);
    } catch (m) {
      k(l, $(m instanceof Error ? m.message : String(m)));
    } finally {
      k(n, !1);
    }
  }
  async function B(p, m) {
    k(a, $(p)), k(l, null);
    try {
      await m(), await j(!1);
    } catch (A) {
      const pe = A instanceof Error ? A.message : String(A);
      k(l, $(pe)), t.host.notifications.show({ title: `${p} failed`, description: pe, tone: "error" });
    } finally {
      k(a, null);
    }
  }
  async function We(p) {
    if (o(u) === p) {
      k(u, null), k(v, null);
      return;
    }
    k(u, $(p));
    try {
      k(v, $(await Te(t.host, "job_logs", { job_id: p, lines: 80 })));
    } catch {
      k(v, null);
    }
  }
  su(() => {
    j(!0);
    const p = window.setInterval(
      () => {
        j(!1);
      },
      3e3
    );
    return () => window.clearInterval(p);
  });
  var he = Ou(), gt = w(he), vt = w(gt), Wt = w(vt), xn = X(Wt, !0), Gr = h(vt, 2), dr = X(Gr), Vr = h(gt, 2);
  {
    var qn = (p) => {
      var m = ou(), A = X(m, !0);
      H(() => D(A, o(l))), M(p, m);
    };
    Z(Vr, (p) => {
      o(l) && p(qn);
    });
  }
  var cr = h(Vr, 2), _r = w(cr), oe = h(w(_r), 2), Br = w(oe);
  {
    var hr = (p) => {
      var m = ea(), A = X(m, !0);
      H(() => {
        Qt(m, 1, `pill ${o(s).supervisor.idle ? "good" : "warn"}`, "svelte-1qah6rb"), D(A, o(s).supervisor.idle ? "Idle GPU" : "Inference Active");
      }), M(p, m);
    }, hs = (p) => {
      var m = je("—");
      M(p, m);
    };
    Z(Br, (p) => {
      o(s) ? p(hr) : p(hs, -1);
    });
  }
  var ps = h(oe, 2), bs = X(ps), Al = h(_r, 2), Pl = h(w(Al), 2), gs = w(Pl);
  {
    var ms = (p) => {
      var m = je();
      H(() => D(m, o(i).gpus[0].name)), M(p, m);
    }, ws = (p) => {
      var m = je();
      H(() => D(m, `${o(i).os ?? ""}/${o(i).arch ?? ""}`)), M(p, m);
    }, ys = (p) => {
      var m = je("—");
      M(p, m);
    };
    Z(gs, (p) => {
      var m, A;
      (A = (m = o(i)) == null ? void 0 : m.gpus) != null && A[0] ? p(ms) : o(i) ? p(ws, 1) : p(ys, -1);
    });
  }
  var xs = h(Pl, 2), qs = w(xs);
  {
    var ks = (p) => {
      var m = uu(), A = On(m), pe = h(A);
      {
        var Ke = (Se) => {
          var se = je();
          H(() => D(se, `· ${o(i).max_temp_celsius ?? ""}°C`)), M(Se, se);
        };
        Z(pe, (Se) => {
          o(i).max_temp_celsius != null && Se(Ke);
        });
      }
      var Qe = h(pe, 2);
      {
        var mt = (Se) => {
          var se = je();
          H((O) => D(se, `· ${O ?? ""} W`), [() => (o(i).board_power_mw / 1e3).toFixed(1)]), M(Se, se);
        };
        Z(Qe, (Se) => {
          o(i).board_power_mw != null && Se(mt);
        });
      }
      H(() => D(A, `Avail RAM: ${o(i).mem_available_mib ?? "?" ?? ""} MiB `)), M(p, m);
    };
    Z(qs, (p) => {
      o(i) && p(ks);
    });
  }
  var Es = h(Al, 2), Rl = h(w(Es), 2), Ss = w(Rl);
  {
    var Ms = (p) => {
      var m = ea(), A = X(m, !0);
      H(() => {
        Qt(m, 1, `pill ${o(i).worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-1qah6rb"), D(A, o(i).worker_deps.ready_to_train ? "Ready" : "Missing Deps");
      }), M(p, m);
    }, Ts = (p) => {
      var m = je("—");
      M(p, m);
    };
    Z(Ss, (p) => {
      var m;
      (m = o(i)) != null && m.worker_deps ? p(Ms) : p(Ts, -1);
    });
  }
  var Ns = h(Rl, 2), As = w(Ns);
  {
    var Ps = (p) => {
      var m = je();
      H((A) => D(m, `Missing: ${A ?? ""}`), [() => o(i).worker_deps.missing_deps.join(", ")]), M(p, m);
    }, Rs = (p) => {
      var m = je();
      H(() => {
        var A;
        return D(m, (A = o(s)) != null && A.version ? `v${o(s).version}` : "");
      }), M(p, m);
    };
    Z(As, (p) => {
      var m, A, pe;
      (pe = (A = (m = o(i)) == null ? void 0 : m.worker_deps) == null ? void 0 : A.missing_deps) != null && pe.length ? p(Ps) : p(Rs, -1);
    });
  }
  var Ol = h(cr, 2), Hr = w(Ol), Os = X(Hr), kn = h(Hr, 2), Cl = h(kn, 2), Cs = h(Ol, 2);
  {
    var Ds = (p) => {
      var m = Eu(), A = On(m), pe = w(A);
      {
        var Ke = (O) => {
          var ce = fu();
          M(O, ce);
        }, Qe = (O) => {
          var ce = vu(), Me = h(w(ce), 2);
          Me.nodeValue = " or run  ", M(O, ce);
        }, mt = (O) => {
          var ce = wu(), Me = w(ce), wt = h(w(Me));
          Ko(wt, 21, () => o(_), (Ze) => Ze.id, (Ze, P) => {
            var Xe = mu(), yt = w(Xe), $e = w(yt), et = X($e, !0), tt = h($e, 2);
            {
              var _e = (Y) => {
                var Q = du(), Oe = X(Q, !0);
                H(() => D(Oe, o(P).last_detail)), M(Y, Q);
              };
              Z(tt, (Y) => {
                o(P).last_detail && Y(_e);
              });
            }
            var ne = h(yt), be = w(ne), rt = X(be, !0), Dt = h(be, 2), Fe = X(Dt, !0), xt = h(ne), pr = w(xt), En = X(pr, !0), br = h(xt), G = w(br);
            {
              var Le = (Y) => {
                var Q = cu(), Oe = w(Q), Mn = X(Oe), Tn = h(Oe, 2), Nn = X(Tn);
                H(
                  (dt, zt) => {
                    ol(Mn, `width: ${dt ?? ""}%`), D(Nn, `${o(P).progress_stage ?? "" ?? ""} ${zt ?? ""}%`);
                  },
                  [() => N(o(P)), () => N(o(P))]
                ), M(Y, Q);
              }, It = /* @__PURE__ */ Jn(() => N(o(P)) !== null), Sn = (Y) => {
                var Q = _u(), Oe = X(Q, !0);
                H(() => D(Oe, o(P).progress_stage ?? "—")), M(Y, Q);
              };
              Z(G, (Y) => {
                o(It) ? Y(Le) : Y(Sn, -1);
              });
            }
            var Fs = h(G, 2);
            {
              var Ls = (Y) => {
                var Q = hu(), Oe = w(Q);
                {
                  var Mn = (dt) => {
                    var zt = je();
                    H((An) => D(zt, `${An ?? ""} tok/s`), [() => o(P).tokens_per_sec.toFixed(1)]), M(dt, zt);
                  };
                  Z(Oe, (dt) => {
                    o(P).tokens_per_sec && dt(Mn);
                  });
                }
                var Tn = h(Oe, 2);
                {
                  var Nn = (dt) => {
                    var zt = je();
                    H((An) => D(zt, `· ${An ?? ""} MiB`), [() => Math.round(o(P).peak_vram_mib)]), M(dt, zt);
                  };
                  Z(Tn, (dt) => {
                    o(P).peak_vram_mib && dt(Nn);
                  });
                }
                M(Y, Q);
              };
              Z(Fs, (Y) => {
                (o(P).tokens_per_sec || o(P).peak_vram_mib) && Y(Ls);
              });
            }
            var js = h(br), Dl = w(js);
            {
              var Gs = (Y) => {
                var Q = pu();
                H(() => ke(Q, "disabled", o(a) !== null)), ue("click", Q, () => B("Run job", async () => {
                  await Te(t.host, "run_job", { job_id: o(P).id }), t.host.notifications.show({
                    title: "Training started",
                    description: o(P).id,
                    tone: "success"
                  });
                })), M(Y, Q);
              };
              Z(Dl, (Y) => {
                (o(P).phase === "Planned" || o(P).phase === "Preempted") && Y(Gs);
              });
            }
            var Il = h(Dl, 2);
            {
              var Vs = (Y) => {
                var Q = bu();
                H(() => ke(Q, "disabled", o(a) !== null)), ue("click", Q, () => B("Cancel job", async () => {
                  await Te(t.host, "cancel_job", { job_id: o(P).id });
                })), M(Y, Q);
              };
              Z(Il, (Y) => {
                (o(P).phase === "Running" || o(P).phase === "Planned" || o(P).phase === "Preempted") && Y(Vs);
              });
            }
            var Bs = h(Il, 2);
            {
              var Hs = (Y) => {
                var Q = gu();
                H(() => ke(Q, "disabled", o(a) !== null)), ue("click", Q, () => B("Promote job", async () => {
                  await Te(t.host, "promote_job", { job_id: o(P).id }), t.host.notifications.show({
                    title: "Model promoted",
                    description: o(P).id,
                    tone: "success"
                  });
                })), M(Y, Q);
              };
              Z(Bs, (Y) => {
                o(P).phase === "Succeeded" && Y(Hs);
              });
            }
            H(
              (Y) => {
                var Q, Oe;
                D(et, o(P).id), D(rt, ((Q = o(P).spec) == null ? void 0 : Q.base_model) ?? "—"), D(Fe, ((Oe = o(P).spec) == null ? void 0 : Oe.recipe) ?? "sft-dpo"), Qt(pr, 1, `pill ${Y ?? ""}`, "svelte-1qah6rb"), D(En, o(P).phase);
              },
              [() => te(o(P).phase)]
            ), ue("click", $e, () => We(o(P).id)), M(Ze, Xe);
          }), M(O, ce);
        };
        Z(pe, (O) => {
          o(n) && o(_).length === 0 ? O(Ke) : o(_).length === 0 ? O(Qe, 1) : O(mt, -1);
        });
      }
      var Se = h(A, 2);
      {
        var se = (O) => {
          var ce = ku(), Me = w(ce), wt = w(Me), Ze = X(wt), P = h(wt, 2), Xe = h(Me, 2);
          {
            var yt = (_e) => {
              var ne = yu(), be = X(ne, !0);
              H((rt) => D(be, rt), [() => o(v).worker_log.join(`
`)]), M(_e, ne);
            }, $e = (_e) => {
              var ne = xu();
              M(_e, ne);
            };
            Z(Xe, (_e) => {
              var ne, be;
              (be = (ne = o(v)) == null ? void 0 : ne.worker_log) != null && be.length ? _e(yt) : _e($e, -1);
            });
          }
          var et = h(Xe, 2);
          {
            var tt = (_e) => {
              var ne = qu(), be = h(On(ne), 2), rt = X(be, !0);
              H((Dt) => D(rt, Dt), [() => o(v).eval_server_log.join(`
`)]), M(_e, ne);
            };
            Z(et, (_e) => {
              var ne, be;
              (be = (ne = o(v)) == null ? void 0 : ne.eval_server_log) != null && be.length && _e(tt);
            });
          }
          H(() => D(Ze, `Logs · ${o(K).id ?? ""}`)), ue("click", P, () => We(o(K).id)), M(O, ce);
        };
        Z(Se, (O) => {
          o(K) && O(se);
        });
      }
      M(p, m);
    }, Is = (p) => {
      var m = Au(), A = w(m), pe = h(w(A), 2);
      {
        var Ke = (se) => {
          var O = Su();
          H(() => ke(O, "disabled", o(a) !== null)), ue("click", O, () => B("Rollback slot", async () => {
            await Te(t.host, "rollback"), t.host.notifications.show({ title: "Rolled back active model slot", tone: "info" });
          })), M(se, O);
        };
        Z(pe, (se) => {
          var O;
          (O = o(f)) != null && O.rollback_available && se(Ke);
        });
      }
      var Qe = h(A, 2);
      {
        var mt = (se) => {
          var O = Nu(), ce = h(w(O), 2), Me = w(ce), wt = X(Me, !0), Ze = h(ce, 4), P = w(Ze), Xe = X(P, !0), yt = h(P, 2);
          {
            var $e = (Fe) => {
              var xt = Mu();
              M(Fe, xt);
            }, et = (Fe) => {
              var xt = Tu();
              M(Fe, xt);
            };
            Z(yt, (Fe) => {
              o(f).sha256_verified === !0 ? Fe($e) : o(f).sha256_verified === !1 && Fe(et, 1);
            });
          }
          var tt = h(Ze, 4), _e = X(tt, !0), ne = h(tt, 4), be = X(ne, !0), rt = h(ne, 4), Dt = X(rt, !0);
          H(() => {
            D(wt, o(f).active.gguf_path ?? "—"), D(Xe, o(f).active.sha256 ?? "—"), D(_e, o(f).active.job_id ?? "—"), D(be, o(f).active.go_nogo_verdict ?? "—"), D(Dt, o(f).active.promoted_at ?? "—");
          }), M(se, O);
        }, Se = (se) => {
          var O = ta(), ce = X(O);
          H(() => {
            var Me;
            return D(ce, `No promoted model in ${((Me = o(f)) == null ? void 0 : Me.slot_dir) ?? "default slot" ?? ""} yet.`);
          }), M(se, O);
        };
        Z(Qe, (se) => {
          var O;
          (O = o(f)) != null && O.active ? se(mt) : se(Se, -1);
        });
      }
      M(p, m);
    }, zs = (p) => {
      var m = Ru(), A = w(m), pe = h(w(A), 2), Ke = w(pe), Qe = h(w(Ke)), mt = h(Ke, 2), Se = h(w(mt)), se = h(mt, 2), O = w(se), ce = h(O, 2), Me = h(se, 2);
      {
        var wt = (G) => {
          var Le = ta(), It = X(Le);
          H(() => D(It, `Turns: ${o(g).total_turns ?? 0 ?? ""} · Synthesized: 
              ${o(g).synthesized_turns ?? 0 ?? ""} · Secret hits: 
              ${o(g).secret_hits ?? 0 ?? ""}`)), M(G, Le);
        };
        Z(Me, (G) => {
          o(g) && G(wt);
        });
      }
      var Ze = h(A, 2), P = h(w(Ze), 2), Xe = w(P), yt = h(w(Xe)), $e = h(Xe, 2), et = h(w($e)), tt = w(et);
      tt.value = tt.__value = "sft-dpo";
      var _e = h(tt);
      _e.value = _e.__value = "sft-lora", eu(et);
      var ne = h($e, 2), be = h(w(ne)), rt = h(ne, 2);
      {
        var Dt = (G) => {
          var Le = Pu(), It = h(w(Le));
          Je(It, () => o(y), (Sn) => k(y, Sn)), M(G, Le);
        };
        Z(rt, (G) => {
          o(T) === "sft-dpo" && G(Dt);
        });
      }
      var Fe = h(rt, 2), xt = h(w(Fe)), pr = h(Fe, 2), En = w(pr), br = h(pr, 2);
      H(
        (G, Le, It) => {
          ke(O, "disabled", G), ke(ce, "disabled", Le), ke(br, "disabled", It);
        },
        [
          () => !o(b).trim() || o(a) !== null,
          () => !o(b).trim() || o(a) !== null,
          () => o(a) !== null || !o(S).trim() || !o(q).trim()
        ]
      ), Je(Qe, () => o(b), (G) => k(b, G)), Je(Se, () => o(c), (G) => k(c, G)), ue("click", O, () => B("Inspect capture", async () => {
        k(g, $(await Te(t.host, "capture_inspect", { path: o(b).trim() })));
      })), ue("click", ce, () => B("Prepare dataset", async () => {
        await Te(t.host, "prepare", {
          capture_paths: [o(b).trim()],
          out_dir: o(c).trim()
        }), k(q, `${o(c).trim()}/train_sft.jsonl`), k(y, `${o(c).trim()}/train_dpo.jsonl`), t.host.notifications.show({
          title: "Dataset prepared",
          description: o(c).trim(),
          tone: "success"
        });
      })), Je(yt, () => o(S), (G) => k(S, G)), tu(et, () => o(T), (G) => k(T, et.multiple ? mo(o(T), G) : G)), Je(be, () => o(q), (G) => k(q, G)), Je(xt, () => o(R), (G) => k(R, G)), cs(En, () => o(W), (G) => k(W, G)), ue("click", br, () => B("Plan job", async () => {
        const G = {
          base_model: o(S).trim(),
          recipe: o(T),
          train_sft_path: o(q).trim(),
          output_dir: o(R).trim(),
          export_gguf: o(W)
        };
        o(T) === "sft-dpo" && o(y).trim() && (G.train_dpo_path = o(y).trim());
        const Le = await Te(t.host, "plan_job", G);
        t.host.notifications.show({ title: "Job planned", description: Le.id, tone: "success" }), k(r, "jobs");
      })), M(p, m);
    };
    Z(Cs, (p) => {
      o(r) === "jobs" ? p(Ds) : o(r) === "slot" ? p(Is, 1) : p(zs, -1);
    });
  }
  H(
    (p) => {
      var m, A;
      ol(he, p), D(xn, t.page.label), ke(dr, "disabled", o(a) !== null), D(bs, `Preemptions: ${((m = o(s)) == null ? void 0 : m.supervisor.preemptions) ?? 0 ?? ""} · Obs: 
        ${((A = o(s)) == null ? void 0 : A.supervisor.observation_state) ?? "unknown" ?? ""}`), Qt(Hr, 1, `tab ${o(r) === "jobs" ? "active" : ""}`, "svelte-1qah6rb"), D(Os, `Jobs (${o(_).length ?? ""})`), Qt(kn, 1, `tab ${o(r) === "slot" ? "active" : ""}`, "svelte-1qah6rb"), Qt(Cl, 1, `tab ${o(r) === "prepare" ? "active" : ""}`, "svelte-1qah6rb");
    },
    [() => _s(t.host.appearance)]
  ), ue("click", dr, () => j(!0)), ue("click", Hr, () => k(r, "jobs")), ue("click", kn, () => k(r, "slot")), ue("click", Cl, () => k(r, "prepare")), M(e, he), hl();
}
ql(["click"]);
var Iu = /* @__PURE__ */ U('<section class="guardrails svelte-1d3b9og"><header class="hdr svelte-1d3b9og"><h3 class="svelte-1d3b9og"> </h3> <p class="sub svelte-1d3b9og">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class="grid svelte-1d3b9og"><label class="field toggle svelte-1d3b9og"><input type="checkbox"/> <span>Preempt active training immediately when local inference starts</span></label> <div class="field svelte-1d3b9og"><label for="md-auto-resume">Auto-resume idle cooldown (s, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-auto-resume" type="number" min="0" class="svelte-1d3b9og"/> <button class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-temp">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class="row svelte-1d3b9og"><input id="md-max-temp" type="number" min="0" max="110" class="svelte-1d3b9og"/> <button class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-min-disk">Min free disk headroom (GiB, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-min-disk" type="number" min="0" max="10000" class="svelte-1d3b9og"/> <button class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-power">Max Jetson INA3221 power (mW, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-max-power" type="number" min="0" max="1000000" class="svelte-1d3b9og"/> <button class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-wall">Max wall time per job (s, 0 or 60–604800)</label> <div class="row svelte-1d3b9og"><input id="md-max-wall" type="number" min="0" max="604800" class="svelte-1d3b9og"/> <button class="svelte-1d3b9og">Save</button></div></div></div></section>');
const zu = {
  hash: "svelte-1d3b9og",
  code: '.guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:14px;padding:16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.sub.svelte-1d3b9og {font-size:0.85rem;margin:0;opacity:0.78;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;gap:6px;font-size:0.85rem;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type="number"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 8px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}'
};
function Fu(e, t) {
  _l(t, !0), vs(e, zu);
  const r = /* @__PURE__ */ Jn(() => t.host.config.visible.settings ?? {});
  let n = /* @__PURE__ */ z(!0), l = /* @__PURE__ */ z(0), a = /* @__PURE__ */ z(0), s = /* @__PURE__ */ z(0), i = /* @__PURE__ */ z(0), _ = /* @__PURE__ */ z(0), f = /* @__PURE__ */ z(null);
  Ca(() => {
    k(n, $(!!(o(r).preempt_on_inference ?? !0))), k(l, $(Number(o(r).auto_resume_idle_secs ?? 0))), k(a, $(Number(o(r).max_temp_celsius ?? 0))), k(s, $(Number(o(r).min_free_disk_gib ?? 0))), k(i, $(Number(o(r).max_power_mw ?? 0))), k(_, $(Number(o(r).max_wall_secs ?? 0)));
  });
  async function u(oe, Br) {
    k(f, $(oe));
    try {
      await t.host.config.requestMutation({ key: oe, value: Br }), t.host.notifications.show({
        title: "Guardrail updated",
        description: `${oe} = ${String(Br)}`,
        tone: "success"
      });
    } catch (hr) {
      t.host.notifications.show({
        title: "Failed updating guardrail",
        description: hr instanceof Error ? hr.message : String(hr),
        tone: "error"
      });
    } finally {
      k(f, null);
    }
  }
  var v = Iu(), b = w(v), g = w(b), c = X(g, !0), S = h(b, 2), T = w(S), q = w(T), y = h(T, 2), R = h(w(y), 2), W = w(R), K = h(W, 2), te = h(y, 2), N = h(w(te), 2), j = w(N), B = h(j, 2), We = h(te, 2), he = h(w(We), 2), gt = w(he), vt = h(gt, 2), Wt = h(We, 2), xn = h(w(Wt), 2), Gr = w(xn), dr = h(Gr, 2), Vr = h(Wt, 2), qn = h(w(Vr), 2), cr = w(qn), _r = h(cr, 2);
  H(
    (oe) => {
      ol(v, oe), D(c, t.section.title), ke(q, "disabled", o(f) === "preempt_on_inference"), ke(K, "disabled", o(f) === "auto_resume_idle_secs"), ke(B, "disabled", o(f) === "max_temp_celsius"), ke(vt, "disabled", o(f) === "min_free_disk_gib"), ke(dr, "disabled", o(f) === "max_power_mw"), ke(_r, "disabled", o(f) === "max_wall_secs");
    },
    [() => _s(t.host.appearance)]
  ), ue("change", q, () => u("preempt_on_inference", o(n))), cs(q, () => o(n), (oe) => k(n, oe)), Je(W, () => o(l), (oe) => k(l, oe)), ue("click", K, () => u("auto_resume_idle_secs", o(l))), Je(j, () => o(a), (oe) => k(a, oe)), ue("click", B, () => u("max_temp_celsius", o(a))), Je(gt, () => o(s), (oe) => k(s, oe)), ue("click", vt, () => u("min_free_disk_gib", o(s))), Je(Gr, () => o(i), (oe) => k(i, oe)), ue("click", dr, () => u("max_power_mw", o(i))), Je(cr, () => o(_), (oe) => k(_, oe)), ue("click", _r, () => u("max_wall_secs", o(_))), M(e, v), hl();
}
ql(["change", "click"]);
async function Gu(e) {
  return {
    pages: {
      jobs: ({ element: t, host: r, page: n }) => {
        const l = Kl(Du, {
          target: t,
          props: { host: r, page: n }
        });
        return { unmount: () => Ql(l) };
      }
    },
    configSections: {
      guardrails: ({ element: t, host: r, section: n }) => {
        const l = Kl(Fu, {
          target: t,
          props: { host: r, section: n }
        });
        return { unmount: () => Ql(l) };
      }
    }
  };
}
export {
  Gu as registerMeshPluginUi
};
