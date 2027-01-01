var xo = Object.defineProperty;
var kn = (e) => {
  throw TypeError(e);
};
var yo = (e, t, r) => t in e ? xo(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Ye = (e, t, r) => yo(e, typeof t != "symbol" ? t + "" : t, r), ys = (e, t, r) => t.has(e) || kn("Cannot " + r);
var b = (e, t, r) => (ys(e, t, "read from private field"), r ? r.call(e) : t.get(e)), ue = (e, t, r) => t.has(e) ? kn("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Be = (e, t, r, a) => (ys(e, t, "write to private field"), a ? a.call(e, r) : t.set(e, r), r), ae = (e, t, r) => (ys(e, t, "access private method"), r);
var fa = Array.isArray, wo = Array.prototype.indexOf, Ca = Array.prototype.includes, as = Array.from, Yn = Object.defineProperty, Sr = Object.getOwnPropertyDescriptor, ko = Object.getOwnPropertyDescriptors, Sn = Object.prototype, So = Array.prototype, Zn = Object.getPrototypeOf, Ts = Object.isExtensible, jo = Object.prototype.hasOwnProperty;
const Ms = () => {
};
function Po(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Eo() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function jn(e, t) {
  if (Array.isArray(e))
    return e;
  if (!(Symbol.iterator in Object(e))) {
    const a = Math.min(
      t,
      /** @type {ArrayLike<T>} */
      e.length
    );
    return Array.from({ length: a }, (s, i) => (
      /** @type {ArrayLike<T>} */
      e[i]
    ));
  }
  const r = [];
  for (
    const a of
    /** @type {Iterable<T>} */
    e
  )
    if (r.push(a), r.length === t) break;
  return r;
}
const Se = 2, va = 4, qo = 1 << 24, er = 16, zt = 32, Lt = 64, Xn = 128, Il = 256, At = 512, He = 2048, jt = 4096, xt = 8192, dt = 16384, Yr = 32768, Gl = 1 << 25, Ra = 65536, Ns = 1 << 17, pl = 1 << 19, lt = 1 << 28, Ro = 1 << 20, ll = 1 << 21, Da = 1 << 22, Ut = 1 << 23, Do = 1 << 27, Vt = 1 << 26, Xa = Symbol("$state"), $n = Symbol("component"), Dl = Symbol("attributes"), Cs = Symbol("class"), Ls = Symbol("style"), Qa = Symbol("text"), Ol = Symbol("form reset"), Kc = Symbol("hmr anchor"), Oo = 1, To = 2, ei = 4, Mo = 8, No = 16, Co = 1, ti = {}, gt = Symbol("uninitialized"), Lo = "http://www.w3.org/1999/xhtml";
function Ao(e) {
  console.warn("https://svelte.dev/e/derived_inert");
}
function zo(e) {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Io(e) {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function ri(e) {
  return e === this.v;
}
function Go(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ai(e) {
  return !Go(e, this.v);
}
function Fo(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Jo(e) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Bo(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Uo(e) {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Vo(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ho(e) {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function li(e) {
  throw new Error("https://svelte.dev/e/invalid_bundler_config");
}
function Wo(e) {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Qo(e) {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ko(e) {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Yo(e) {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let Oa = !1;
let an = !1, la = [];
function si() {
  var e = la;
  la = [], Po(e);
}
function ln(e) {
  if (la.length === 0 && !$a) {
    var t = la;
    queueMicrotask(() => {
      t === la && si();
    });
  }
  la.push(e);
}
function Zo() {
  for (; la.length > 0; )
    si();
}
const Xo = -6145;
function Pt(e, t) {
  e.f = e.f & Xo | t;
}
function _l(e) {
  (e.f & At) !== 0 || e.edges === null ? Pt(e, 0) : Pt(e, jt);
}
let Ot = null;
function Fl(e) {
  Ot = e;
}
function rr(e, t = !1, r) {
  Ot = {
    p: Ot,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      Ee
    ),
    l: null
  };
}
function ar(e) {
  var t = (
    /** @type {ComponentContext} */
    Ot
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Ri(a);
  }
  return t.i = !0, Ot = t.p, ni(e);
}
function ni(e = {}) {
  return Yn(e, $n, { value: !0 }), e;
}
function ii() {
  return !0;
}
let oi = null;
function $o(e, t, r, a) {
  var s = t.map(sn);
  {
    a(s);
    return;
  }
}
function ed(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function sn(e) {
  var t = Se | He;
  return Ee !== null && (Ee.f |= pl), {
    ctx: Ot,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: ri,
    f: t,
    fn: e,
    reactions: null,
    mv: 0,
    rv: 0,
    v: (
      /** @type {V} */
      gt
    ),
    wv: 0,
    parent: Ee,
    ac: null
  };
}
// @__NO_SIDE_EFFECTS__
function he(e) {
  const t = /* @__PURE__ */ sn(e);
  return Fi(t), t;
}
// @__NO_SIDE_EFFECTS__
function As(e) {
  const t = /* @__PURE__ */ sn(e);
  return t.equals = ai, t;
}
function td(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      tr(
        /** @type {Effect} */
        t[r]
      );
  }
}
function nn(e) {
  var t = Ee, r = e.parent;
  if (!br && r !== null && e.v !== gt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (dt | xt)) !== 0)
    return Ao(), _l(e), e.v;
  Zr(r);
  try {
    return td(e), Qi(e);
  } finally {
    Zr(t);
  }
}
function Jl(e) {
  if (hn(e)) {
    var t = ze == null ? void 0 : ze.records, r = t == null ? void 0 : t.get(e), a = r === void 0 ? null : Hi(e);
    if (r !== void 0 && Hs(r.deps, r.dv, a)) {
      if (ca(a)) return;
      t.delete(e), Yi(e, r);
    } else
      nn(e);
  }
}
function rd(e) {
  var t;
  if (e.effects !== null)
    for (const r of e.effects)
      (r.teardown || (r.f & Do) !== 0) && ((t = r.teardown) == null || t.call(r), r.fn !== null && (r.teardown = Ms), bn(r), un(r));
}
function di(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && ol(t);
}
let ua = null, ha = null, ke = null, El = null, ge = null;
function zs(e) {
  ge = e;
}
function Bl(e) {
  var t = ge = {
    reverted_values: new Map(ge == null ? void 0 : ge.reverted_values),
    derived_cache: null,
    parent: ge
  };
  for (const [r, a] of e ?? []) t.reverted_values.set(r, a);
  return t;
}
function on(e, t) {
  var i;
  for (var r = ge; r !== null; r = r.parent) {
    var a = r.reverted_values;
    if (t !== void 0) {
      var s = a.get(e);
      if (s === void 0 || s.v === Ka(e)) continue;
      a.set(t, {
        v: t.v,
        wv: _n(),
        e: !1,
        assigned: !1
      });
    }
    a.delete(e), (i = r.derived_cache) == null || i.clear();
  }
}
let vt = null;
function Ka(e) {
  return e.v;
}
let ze = null, Is = null;
var ad = /* @__PURE__ */ new Set();
let $a = !1, el = null, Tl = null;
var Pn = 0, Ml = 0;
function dn() {
  return ++Ml;
}
let ld = 1, ws = null, sd = 0;
const Gs = [], Ul = [];
function nd(e) {
  for (let t = Ul.length - 1; t >= 0; t--)
    e.wv >= Ul[t] && Gs[t].push(e);
}
var dl, vl, Br, ur, ya, Zt, Rt, jr, Pr, $s, en, K, vi, Nl, ui, ci, fi, id, pi, _i, hi, Fs, Cl, kr, od, Js, Ll, Bs, dd, Ya;
const $l = class $l {
  constructor() {
    ue(this, K);
    Ye(this, "id", ld++);
    /** True as soon as `#process` was called */
    Ye(this, "started", !1);
    Ye(this, "linked", !0);
    /** @type {Batch | null} */
    Ye(this, "prev", null);
    /** @type {Batch | null} */
    Ye(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>> | null} */
    Ye(this, "async_deriveds", null);
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    Ye(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    Ye(this, "previous", /* @__PURE__ */ new Map());
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    Ye(this, "records", null);
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    Ye(this, "folded", []);
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    ue(this, dl, null);
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null}
     */
    ue(this, vl, null);
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number> | null}
     */
    ue(this, Br, null);
    /**
     * Effects whose async work settled, waiting to be removed from `#pending`
     * when this batch starts processing (so another batch flushing first doesn't
     * treat this batch's boundary work as rendered before it flushes)
     * @type {Effect[]}
     */
    ue(this, ur, []);
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    ue(this, ya, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number> | null}
     */
    ue(this, Zt, null);
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * stamps ancestor branches/roots with the pass's `traversal_version` (see `#resolve`) —
     * is deferred until the batch is processed.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    ue(this, Rt, []);
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect> | null}
     */
    ue(this, jr, null);
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect> | null}
     */
    ue(this, Pr, null);
    Ye(this, "is_fork", !1);
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    Ye(this, "merged", null);
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch> | null}
     */
    Ye(this, "merge_requests", null);
    ue(this, $s, !1);
    ue(this, en, !1);
    ha === null ? ua = ha = this : (ha.next = this, this.prev = ha), ha = this;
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
      if (ae(this, K, Nl).call(this, r)) return !0;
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
    (b(this, jr) ?? Be(this, jr, /* @__PURE__ */ new Set())).add(t), (r = b(this, Pr)) == null || r.delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    var r, a;
    ((r = b(this, jr)) != null && r.delete(t) || !((a = b(this, Pr)) != null && a.has(t)) && ((t.f & lt) !== 0 || Oa)) && this.revalidate_branch(t), (b(this, Pr) ?? Be(this, Pr, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * Sync mode only (remove once non-async mode is removed)
   */
  get has_skipped_branches() {
    return b(this, jr) !== null && b(this, jr).size > 0;
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    (b(this, Pr) ?? Be(this, Pr, /* @__PURE__ */ new Set())).add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var r = t.first; r !== null; r = r.next) {
      var a = r.f;
      (a & (dt | xt)) === 0 && !ae(this, K, Nl).call(this, r) && ((a & (zt | Lt | Ns)) === 0 && r.fn !== null && this.schedule(r, jt), this.revalidate_branch(r));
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
  capture(t, r, a, s = !1, i = null) {
    var f;
    var o = this.previous.get(t), u = _d(this, t);
    o === void 0 && (o = u == null ? void 0 : u.previous.get(t), o === void 0 && (t.v !== gt || (t.f & (Se | Da)) === 0) && (o = {
      v: t.v,
      wv: t.wv,
      e: (t.f & Ut) !== 0,
      assigned: (t.f & Vt) !== 0
    }), o !== void 0 && this.previous.set(t, o)), br ? on(t) : o !== void 0 && (ge == null || ge.reverted_values.set(t, o), (f = ge == null ? void 0 : ge.derived_cache) == null || f.clear());
    var p = {
      v: r,
      wv: a ? t.wv : _n(),
      e: s,
      // a write to a derived is an assignment
      assigned: (t.f & Se) !== 0,
      async: (t.f & Da) !== 0
    };
    this.current.set(t, p), ql && (Gr ?? (Gr = /* @__PURE__ */ new Set())).add(t), a && pn(), !this.is_fork && u !== null && u.previous.set(t, p), !this.is_fork && !a && u === null && hd(t, p), a || (Ml++, this.mark(t, He, i));
  }
  deactivate() {
    ke = El = ze = null;
  }
  flush() {
    var t = Bl(this.previous);
    try {
      ae(this, K, ci).call(this), Oa && ad.size > 0;
    } finally {
      Pn = 0, Is = null, el = null, Tl = null, ge = t.parent, this.deactivate();
    }
  }
  discard() {
    var t;
    ae(this, K, Js).call(this, b(this, vl)), ae(this, K, Ya).call(this), (t = b(this, ya)) == null || t.resolve();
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
    (b(this, dl) ?? Be(this, dl, /* @__PURE__ */ new Map())).set(
      t,
      Jt != null && Jt.size ? Jt : null
    );
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    (b(this, vl) ?? Be(this, vl, /* @__PURE__ */ new Map())).set(
      t,
      Jt != null && Jt.size ? Jt : null
    );
  }
  settled() {
    return (b(this, ya) ?? Be(this, ya, Eo())).promise;
  }
  static ensure() {
    if (ke === null) {
      const t = ke = new $l();
      El === null && !$a && ln(() => {
        t.started || t.flush();
      });
    }
    return ke;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    ke = this, ze = this, ws !== this.id && (ws = null);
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
    return ze === this ? t() : md(() => (this.activate(), t()));
  }
  /**
   * The record of `reaction` in this batch's view of the world, i.e. that of this batch
   * or of the (earlier) batches whose changes it includes, if any
   * @param {Reaction} reaction
   * @returns {BatchRecord | undefined}
   */
  get_record(t) {
    var a;
    var r = (a = this.records) == null ? void 0 : a.get(t);
    return r;
  }
  /**
   * @param {Value} signal
   * @param {number} status should be DIRTY or MAYBE_DIRTY
   * @param {Effect[] | null} [updated_during_traversal]
   * @returns {void}
   */
  mark(t, r, a = null) {
    var s = t.reactions;
    if (s !== null)
      for (var i = s.length, o = 0; o < i; o++) {
        var u = s[o], p = u.f, f = (p & He) === 0;
        if ((p & Se) !== 0) {
          f && Pt(u, r);
          var v = (
            /** @type {Derived} */
            u
          );
          v.mv !== Ml && (v.mv = Ml, this.mark(v, jt, a));
        } else if (f) {
          var c = (
            /** @type {Effect} */
            u
          );
          (p & er) !== 0 && Nt !== null && (Pt(c, r), Nt.add(c)), a !== null ? (Pt(c, r), a.push(c)) : this.schedule(c, r);
        }
      }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed.
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(t, r) {
    if (Is = t, El === this || !this.started && !this.is_fork && t === ye) {
      ae(this, K, Ll).call(this, t, r);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && ze === null) {
      ae(this, K, Ll).call(this, t, r);
      return;
    }
    (t.f & ll) === 0 && (r = jt), ae(this, K, Cl).call(this, t, r);
  }
};
dl = new WeakMap(), vl = new WeakMap(), Br = new WeakMap(), ur = new WeakMap(), ya = new WeakMap(), Zt = new WeakMap(), Rt = new WeakMap(), jr = new WeakMap(), Pr = new WeakMap(), $s = new WeakMap(), en = new WeakMap(), K = new WeakSet(), vi = function() {
  return !1;
}, /**
 * Whether `effect` is a branch that this batch skips, that only exists offscreen for other batches,
 * or that a batch whose writes are part of this batch's view skips (unless this batch selected it)
 * @param {Effect} effect
 */
Nl = function(t) {
  var s, i, o, u;
  if ((s = b(this, jr)) != null && s.has(t)) return !0;
  if ((i = b(this, Pr)) != null && i.has(t)) return !1;
  if ((t.f & lt) !== 0) return !0;
  for (var r = this.folded.length - 1; r >= 0; r--) {
    var a = this.folded[r];
    if ((o = b(a, jr)) != null && o.has(t)) return !0;
    if ((u = b(a, Pr)) != null && u.has(t)) return !1;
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
ui = function(t) {
  var r = [];
  for (const o of b(this, Rt))
    if (!((o.f & (dt | xt)) !== 0 || (o.f & (He | jt)) === 0)) {
      for (var a = o, s = !1; a.parent !== null; ) {
        a = a.parent;
        var i = a.f;
        if ((i & (Lt | zt)) !== 0) {
          if (a.wv === t) {
            s = !0;
            break;
          }
          a.wv = t;
        }
      }
      s || r.push(a);
    }
  return Be(this, Rt, []), r;
}, ci = function() {
  var r;
  for (var t = this; t !== null; )
    t = ae(r = t, K, fi).call(r);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
fi = function() {
  var S, R, P, L, $, ee;
  if (ke = El = this, b(this, Br) !== null && b(this, ur).length > 0) {
    for (const T of b(this, ur)) {
      var t = b(this, Br).get(T) ?? 0;
      t <= 1 ? b(this, Br).delete(T) : b(this, Br).set(T, t - 1);
    }
    b(this, ur).length = 0;
  }
  if ((S = ge == null ? void 0 : ge.derived_cache) == null || S.clear(), this.started = !0, ws = this.id, b(this, Zt) !== null) {
    for (const [T, W] of b(this, Zt)) ae(this, K, Ll).call(this, T, W);
    b(this, Zt).clear();
  }
  this.activate();
  for (var r = el = [], a = [], s = Tl = []; b(this, Rt).length > 0; ) {
    Pn++ > 1e3 && (ae(this, K, Ya).call(this), fd());
    var i = ++sd, o = ae(this, K, ui).call(this, i);
    Gs.push(o), Ul.push(i);
    try {
      for (let T = 0; T < o.length; T++) {
        var u = o[T];
        (u.f & dt) === 0 && ae(this, K, pi).call(this, u, r, a, i);
      }
    } catch (T) {
      const W = ae(this, K, vi).call(this);
      if (W)
        ae(this, K, kr).call(this, a), ae(this, K, kr).call(this, r), ae(this, K, kr).call(this, b(this, Rt)), ae(this, K, kr).call(this, s);
      else {
        for (const N of b(this, Rt))
          Pt(N, 0);
        for (const N of s)
          Pt(N, 0);
      }
      Be(this, Rt, []);
      for (const N of o)
        bi(N);
      throw W || this.discard(), T;
    } finally {
      Gs.pop(), Ul.pop();
    }
    if (b(this, Rt).length > 0) {
      for (const T of a) b(this, Rt).push(T);
      for (const T of r) b(this, Rt).push(T);
      a.length = 0, r.length = 0;
    }
  }
  if (ke = null, s.length > 0) {
    var p = $l.ensure();
    for (const T of s)
      (T.f & (He | jt)) !== 0 && p.schedule(T, jt);
  }
  if (el = null, Tl = null, this.merge_requests !== null && this.merge_requests.size > 0) {
    const T = Array.from(this.merge_requests, ed).filter((W) => W !== this && W.linked && !W.is_fork).sort((W, N) => W.id - N.id);
    if (this.merge_requests.clear(), T.length > 0) {
      ae(this, K, kr).call(this, a), ae(this, K, kr).call(this, r);
      for (var f = this, v = T.length; v--; ) {
        var c = T[v];
        c !== f && (ae(R = c, K, Fs).call(R, f), f = c);
      }
      return f;
    }
  }
  const h = ae(this, K, _i).call(this);
  if (h)
    return ae(this, K, kr).call(this, a), ae(this, K, kr).call(this, r), ae(P = h, K, Fs).call(P, this), h;
  ae(this, K, Bs).call(this, !0), ae(this, K, Js).call(this, b(this, dl));
  var w = ql, j = Gr;
  try {
    ql = !0;
    var F = En(a);
    En(r, F);
  } finally {
    ql = w, Gr = j;
  }
  (L = b(this, ya)) == null || L.resolve();
  var _ = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    ke
  );
  if (!(($ = b(this, Br)) != null && $.size) && (b(this, Rt).length === 0 || _ !== null) && ae(this, K, Ya).call(this), _ !== null && ge !== null)
    for (const [T, W] of ge.reverted_values)
      ((ee = _.previous.get(T)) == null ? void 0 : ee.wv) !== W.wv && ge.reverted_values.delete(T);
  return _;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
id = function(t) {
}, /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {Effect[]} effects
 * @param {Effect[]} render_effects
 * @param {number} version
 */
pi = function(t, r, a, s) {
  t.wv = s - 1;
  for (var i = t.first; i !== null; ) {
    var o = i.f, u = (o & (zt | Lt)) !== 0, p = u && i.wv < s, f = p || (o & (xt | Ns)) !== 0 || ae(this, K, Nl).call(this, i);
    if (!f && i.fn !== null) {
      u ? (o & Lt) !== 0 && (i.wv = s - 1) : (o & va) !== 0 ? r.push(i) : (o & Ro) !== 0 ? a.push(i) : hn(i) && ol(i);
      var v = i.first;
      if (v !== null) {
        i = v;
        continue;
      }
    }
    for (; i !== null; ) {
      var c = i.next;
      if (c !== null) {
        i = c;
        break;
      }
      i = i.parent;
    }
  }
}, _i = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && ae(this, K, hi).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
hi = function(t) {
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
Fs = function(t) {
  var a, s, i;
  if (t.merge_requests !== null) {
    for (const o of t.merge_requests) (this.merge_requests ?? (this.merge_requests = /* @__PURE__ */ new Set())).add(o);
    t.merge_requests.clear();
  }
  for (const [o, u] of t.current) {
    if (!this.previous.has(o)) {
      const p = t.previous.get(o);
      p && this.previous.set(o, p);
    }
    this.current.set(o, u);
  }
  for (const [o, u] of t.records ?? [])
    (o.f & er) === 0 && ((a = this.records) == null || a.get(o), (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(o, u), (s = t.records) == null || s.delete(o));
  if (b(t, ur).length > 0) {
    for (const o of b(t, ur))
      b(this, ur).push(o);
    b(t, ur).length = 0;
  }
  if (b(t, Zt) !== null) {
    for (const [o, u] of b(t, Zt))
      ae(this, K, Cl).call(this, o, u);
    b(t, Zt).clear();
  }
  const r = () => t.discard();
  this.oncommit(r), this.ondiscard(r), t.merged = this, ae(i = t, K, Ya).call(i);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
Cl = function(t, r) {
  var a;
  (r === He || ((a = b(this, Zt)) == null ? void 0 : a.get(t)) !== He) && (b(this, Zt) ?? Be(this, Zt, /* @__PURE__ */ new Map())).set(t, r);
}, /**
 * @param {Effect[]} effects
 */
kr = function(t) {
  for (var r = 0; r < t.length; r += 1) {
    var a = t[r], s = a.f & (He | jt);
    s !== 0 && (ae(this, K, Cl).call(this, a, a.dv === null ? jt : s), Pt(a, 0));
  }
}, od = function() {
}, /**
 * Runs the commit/discard callbacks.
 * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
 * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
 * run's view, like they would have during the run: of the values that the current teardown context
 * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
 * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
 * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null> | null} callbacks
 */
Js = function(t) {
  t === null || t.size === 0 || (da(() => {
    for (const [a, s] of t) {
      if (s === null) {
        a(this);
        continue;
      }
      var r = Bl();
      for (const [i, o] of s)
        r.reverted_values.has(i) && r.reverted_values.set(i, o);
      try {
        a(this);
      } finally {
        ge = r.parent;
      }
    }
  }), t.clear());
}, /**
 * @param {Effect} effect
 * @param {number} status
 */
Ll = function(t, r) {
  (t.f & He) === 0 && Pt(t, r), b(this, Rt).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
Bs = function(t = !1) {
  var r = this.records;
  if (r !== null) {
    this.records = null;
    for (const [s, i] of r)
      if ((s.f & (Se | dt)) === 0) {
        var a = !1;
        t && !a && Yi(s, i), rv(s);
      }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
dd = function() {
}, Ya = function() {
  if (this.linked) {
    var t = this.prev, r = this.next;
    t === null ? ua = r : t.next = r, r === null ? ha = t : r.prev = t, this.linked = !1, ae(this, K, Bs).call(this);
  }
};
let Rr = $l, vd = null;
function ud(e) {
  return cd(e);
}
function cd(e) {
  var t = $a, r = ze !== ke ? ze : null;
  $a = !0;
  try {
    for (var a; ; ) {
      if (Zo(), ke === null)
        return (
          /** @type {T} */
          a
        );
      ke.flush();
    }
  } finally {
    $a = t, ze = r;
  }
}
function fd() {
  try {
    Ho();
  } catch (e) {
    ns(e, Is);
  }
}
var ql = !1, Gr = null;
let Nt = null, Jt = null;
function pd(e) {
  if ((e.f & (va | Yr)) !== va) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function En(e, t = null) {
  var r = e.length;
  if (r === 0) return t;
  for (var a = 0; a < r; ) {
    var s = e[a++];
    if ((s.f & (dt | xt)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !(ke != null && ke.is_skipped(s)) && !pd(s) && hn(s)) {
      Nt = /* @__PURE__ */ new Set();
      var i = il;
      if (ol(s), s.edges === null && s.first === null && s.nodes === null && s.teardown === null && s.ac === null && is(s), (Nt == null ? void 0 : Nt.size) > 0) {
        var o = ge;
        t !== null && Bl(t);
        var u = Jt;
        Jt = new Map(t);
        try {
          for (const f of Nt) {
            if ((f.f & (dt | xt)) !== 0 || ke != null && ke.is_skipped(f)) continue;
            const v = [f];
            let c = f.parent;
            for (; c !== null; )
              Nt.has(c) && (Nt.delete(c), v.push(c)), c = c.parent;
            for (let h = v.length - 1; h >= 0; h--) {
              const w = v[h];
              (w.f & (dt | xt)) !== 0 || ke != null && ke.is_skipped(w) || ol(w);
            }
          }
        } finally {
          Jt = u, Nt == null || Nt.clear(), ge = o;
        }
      }
      if (il !== i && ke !== null && Gr !== null)
        for (const f of Gr) {
          var p = ke.current.get(f);
          p !== void 0 && p.wv > i && (t ?? (t = /* @__PURE__ */ new Map())).set(f, p);
        }
    }
    Gr == null || Gr.clear();
  }
  return Nt = null, t;
}
function _d(e, t) {
  for (var r = e.next; r !== null && (r.is_fork || !r.current.has(t)); )
    r = r.next;
  return r;
}
function hd(e, t) {
  pn(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | Ut : e.f & ~Ut, (e.f & Se) !== 0 && (e.f |= Vt, _l(
    /** @type {Derived} */
    e
  ));
}
let bd = !1;
function md(e) {
  var t = ze;
  ze = null;
  try {
    return e();
  } finally {
    ze = t;
  }
}
function bi(e, t) {
  Pt(e, 0);
  for (var r = e.first; r !== null; )
    bi(r), r = r.next;
}
function sl(e, t) {
  var r = {
    f: 0,
    v: e,
    reactions: null,
    equals: ri,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function E(e, t) {
  const r = sl(e);
  return Fi(r), r;
}
// @__NO_SIDE_EFFECTS__
function gd(e, t = !1, r = !0) {
  const a = sl(e);
  return t || (a.equals = ai), a;
}
function oa(e) {
  if (ye !== null) {
    var t = ye.f;
    ((t & Ns) !== 0 || !pr && (t & (Se | er | Da)) !== 0) && ii() && (_r === null || !_r.has(e)) && Ko();
  }
}
function y(e, t) {
  return oa(e), Ct(e, t);
}
function Ct(e, t) {
  return Us(e, t, Tl);
}
function Us(e, t, r = null) {
  var a = e.equals(t) && (e.f & Ut) === 0, s = vt == null ? void 0 : vt.get(e);
  if (!a || s !== void 0) {
    var i = Rr.ensure();
    (e.f & (Se | He | Vt)) === (Se | He) && nn(
      /** @type {Derived} */
      e
    ), i.capture(e, t, a, !1, r), Ee !== null && (Ee.f & (He | jt | zt | Lt)) === 0 && Kd(e);
  } else br && on(e);
  return t;
}
function tl(e) {
  Ct(e, e.v + 1);
}
function qn(e) {
  var t = br && e.wv <= os ? ge == null ? void 0 : ge.reverted_values.get(e) : void 0;
  return (t ?? (vt == null ? void 0 : vt.get(e)) ?? e).v;
}
function Et(e) {
  if (typeof e != "object" || e === null || Xa in e || $n in e)
    return e;
  const t = Zn(e);
  if (t !== Sn && t !== So)
    return e;
  var r = /* @__PURE__ */ new Map(), a = fa(e), s = /* @__PURE__ */ E(0), i = qr, o = (f) => {
    if (qr === i)
      return f();
    var v = ye, c = qr;
    hr(null), On(i);
    var h = f();
    return hr(v), On(c), h;
  }, u = (
    /** @type {any} */
    e
  );
  a && r.set("length", /* @__PURE__ */ E(
    /** @type {any[]} */
    e.length
  ));
  var p = (f, v) => o(() => {
    var c = v != null && v.writable ? v.value : gt, h = /* @__PURE__ */ E(c);
    try {
      h.v = Et(c);
    } catch {
    }
    return h;
  });
  return new Proxy(u, {
    defineProperty(f, v, c) {
      (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && Wo(), oa(s);
      var h = r.get(v);
      return h === void 0 ? o(() => {
        var w = /* @__PURE__ */ E(c.value);
        return r.set(v, w), w;
      }) : Ct(h, Et(c.value)), !0;
    },
    deleteProperty(f, v) {
      oa(s);
      var c = r.get(v);
      if (c === void 0) {
        var h = Sr(f, v);
        if (h === void 0) return !0;
        c = p(v, h), r.set(v, c);
      } else if (Ka(c) === gt)
        return br && on(c, s), !0;
      return Ct(c, gt), tl(s), !0;
    },
    get(f, v, c) {
      if (v === Xa)
        return e;
      var h = r.get(v);
      if (h === void 0) {
        var w = v in f, j = w ? Sr(f, v) : void 0;
        (!w || j != null && j.writable || !j && ye !== null) && (h = o(() => {
          var _ = j ? Et(f[v]) : gt, S = /* @__PURE__ */ E(_);
          return S;
        }), r.set(v, h));
      }
      if (h !== void 0) {
        var F = l(h);
        return F !== gt ? F : Reflect.get(
          t,
          v,
          c
        );
      }
      return Reflect.get(f, v, c);
    },
    getOwnPropertyDescriptor(f, v) {
      var j;
      (j = this.has) == null || j.call(this, f, v);
      var c = Reflect.getOwnPropertyDescriptor(f, v), h = r.get(v);
      if (h === void 0 && c === void 0 && ye !== null && (h = p(v, c), r.set(v, h)), h !== void 0) {
        var w = l(h);
        if (w === gt)
          return;
        if (c && "value" in c)
          c.value = w;
        else
          return {
            enumerable: !0,
            configurable: !0,
            value: w,
            writable: !0
          };
      }
      return c;
    },
    has(f, v) {
      var j;
      if (v === Xa)
        return !0;
      var c = r.get(v), h = c === void 0 && Reflect.has(f, v);
      if (c !== void 0 || (Ee !== null || ye !== null) && (!h || (j = Sr(f, v)) != null && j.writable)) {
        c === void 0 && (c = o(() => {
          var F = h ? Et(f[v]) : gt, _ = /* @__PURE__ */ E(F);
          return _;
        }), r.set(v, c));
        var w = l(c);
        return w !== gt || v in t;
      }
      return h;
    },
    set(f, v, c, h) {
      oa(s);
      var w = r.get(v), j = Sr(f, v), F = w === void 0 ? j !== void 0 : Ka(w) !== gt;
      if (!F && j === void 0 && v in f) {
        var _ = Sr(t, v) ?? Sr(Sn, v);
        if (!(_ != null && _.writable) || !Ts(f)) return !0;
      }
      if (a && v === "length")
        for (var S = c; S < Ka(
          /** @type {Source<number>} */
          w
        ); S += 1) {
          var R = r.get(S + "");
          R === void 0 && S in f && (R = p(S + "", Sr(f, S)), r.set(S + "", R)), R !== void 0 && Ct(R, gt);
        }
      if (w === void 0)
        (!F || j != null && j.writable) && (w = p(v, j), Ct(w, Et(c)), r.set(v, w));
      else {
        var P = o(() => Et(c));
        Ct(w, P);
      }
      if (j != null && j.set && j.set.call(h, c), !F) {
        if (a && typeof v == "string" && xd(v)) {
          var L = (
            /** @type {Source<number>} */
            r.get("length")
          ), $ = Number(v);
          $ >= Ka(L) && Ct(L, $ + 1);
        }
        tl(s);
      }
      return !0;
    },
    ownKeys(f) {
      l(s);
      var v = Reflect.ownKeys(f).filter((w) => {
        var j = r.get(w);
        return j === void 0 || qn(j) !== gt;
      });
      for (var [c, h] of r)
        qn(h) !== gt && !jo.call(f, c) && v.push(c);
      return v;
    },
    setPrototypeOf() {
      Qo();
    }
  });
}
function xd(e) {
  var t = +e >>> 0;
  return t !== 4294967295 && String(t) === e;
}
function Vl(e) {
  try {
    if (e !== null && typeof e == "object" && Xa in e)
      return e[Xa];
  } catch {
  }
  return e;
}
function mi(e, t) {
  return Object.is(Vl(e), Vl(t));
}
var Rn, gi = li, xi = li;
function yd() {
  if (Rn === void 0) {
    Rn = window;
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    gi = Sr(t, "firstChild").get, xi = Sr(t, "nextSibling").get, Ts(e) && (e[Cs] = void 0, e[Dl] = null, e[Ls] = void 0, e.__e = void 0), Ts(r) && (r[Qa] = void 0);
  }
}
function wd(e) {
  return document.createTextNode(e);
}
function Ta() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function nl(e) {
  return (
    /** @type {TemplateNode | null} */
    gi.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function hl(e) {
  return (
    /** @type {TemplateNode | null} */
    xi.call(e)
  );
}
function d(e, t) {
  return /* @__PURE__ */ nl(e);
}
function mt(e, t = !1) {
  {
    var r = /* @__PURE__ */ nl(e);
    return jd(r) && qi(r) === "" ? /* @__PURE__ */ hl(r) : r;
  }
}
function x(e, t = !1) {
  return /* @__PURE__ */ nl(e);
}
function n(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ hl(a);
  return a;
}
function kd(e) {
  e.textContent = "";
}
function yi() {
  if (Jt === null) return !1;
  var e = (
    /** @type {Effect} */
    Ee.f
  );
  return (e & Yr) !== 0;
}
function wi(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Hl() {
  return document.createDocumentFragment();
}
function Sd(e = "") {
  return document.createComment(e);
}
function ki(e, t, r = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, r);
    return;
  }
  return e.setAttribute(t, r);
}
function jd(e) {
  return e instanceof Comment;
}
function Si(e) {
  return e.nodeName;
}
function ji(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function Pi(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function Dr(e, t) {
  return e.appendChild(t);
}
function ls(e, t) {
  e.before(t);
}
function Ei(e) {
  e.remove();
}
function Pd(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function Ed(e, t) {
  e.textContent = t;
}
function qd(e, t) {
  e.nodeValue = t;
}
function qi(e) {
  return e.nodeValue;
}
function Rd(e, t) {
  if (t == null && typeof /** @type {any} */
  e.value == "number") {
    e.removeAttribute("value");
    return;
  }
  e.value = t ?? "";
}
function Dd(e, t) {
  e.checked = t;
}
function Od(e, t) {
  return e.getAttribute(t);
}
function ss(e, t) {
  e.removeAttribute(t);
}
function Td(e, t) {
  return e.hasAttribute(t);
}
function Md(e, t) {
  e.innerHTML = t;
}
function Nd(e, t) {
  return document.importNode(e, t);
}
function Cd(e, t) {
  e.style.cssText = t;
}
function Ld(e) {
  var t = Ee;
  if (t === null)
    return e;
  if ((t.f & Yr) === 0 && (t.f & va) === 0)
    throw e;
  ns(e, t);
}
function ns(e, t) {
  if (e === ti)
    throw e;
  if (!(t !== null && (t.f & dt) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Xn) !== 0 && (t.f & (dt | Gl)) === 0) {
        if ((t.f & Yr) === 0)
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
function Ad(e) {
  Ee === null && (ye === null && Vo(), Uo()), br && Bo();
}
function zd(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Xr(e, t) {
  var r = Ee;
  r !== null && (r.f & xt) !== 0 && (e |= xt);
  var a = {
    ctx: Ot,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | He | At,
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
    r: oi
  }, s = a;
  if ((e & va) !== 0)
    el !== null ? el.push(a) : Rr.ensure().schedule(a, He);
  else if (t !== null) {
    try {
      ol(a);
    } catch (o) {
      throw tr(a), o;
    }
    s.edges === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & pl) === 0 && (s = s.first, (e & er) !== 0 && (e & Ra) !== 0 && s !== null && (s.f |= Ra));
  }
  if (s !== null && (s.parent = r, r !== null && zd(s, r), ye !== null && (ye.f & Se) !== 0 && (e & Lt) === 0)) {
    var i = (
      /** @type {Derived} */
      ye
    );
    (i.effects ?? (i.effects = [])).push(s);
  }
  return a;
}
function Id() {
  return ye !== null && !pr;
}
function Gd(e) {
  const t = Xr(0, null);
  return Pt(t, 0), t.teardown = e, t;
}
function Fd(e) {
  Ad();
  var t = (
    /** @type {Effect} */
    Ee.f
  ), r = !ye && (t & zt) !== 0 && Ot !== null && !Ot.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Ot
    );
    (a.e ?? (a.e = [])).push(e);
  } else
    return Ri(e);
}
function Ri(e) {
  return Xr(va, e);
}
function Jd(e) {
  Rr.ensure();
  const t = Xr(Lt | pl, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Ma(t, () => {
      tr(t), a(void 0);
    }) : (tr(t), a(void 0));
  });
}
function Di(e) {
  return Xr(va, e);
}
function Oi(e, t = 0) {
  return Xr(t, e);
}
function I(e, t = [], r = [], a = []) {
  $o(a, t, r, (s) => {
    Xr(0, () => {
      e(...s.map(l));
    });
  });
}
function vn(e, t = 0) {
  var r = Xr(er | t, e);
  return r;
}
function Wr(e) {
  return Xr(zt | pl, e);
}
function Ti(e) {
  var t = e.teardown;
  if (t !== null) {
    e.teardown = null;
    const r = br, a = os, s = ge, i = ye;
    Dn(!0), hr(null);
    try {
      t.call(null);
    } catch (o) {
      ns(o, e.parent);
    } finally {
      Dn(r, a), zs(s), hr(i);
    }
  }
}
function un(e, t = !1, r = null) {
  var a = r === null ? e.first : r.next;
  for (r === null && (e.first = e.last = null); a !== null; ) {
    var s = a.next;
    (a.f & Lt) !== 0 ? (r !== null && is(a), Mi(a)) : tr(a, t), a = s;
  }
}
function Bd(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Lt) !== 0 ? (is(t), Mi(t)) : (t.f & zt) === 0 && tr(t), t = r;
  }
}
function Mi(e) {
  e.parent = e.prev = e.next = null, nd(e);
}
function tr(e, t = !0) {
  var r = !1;
  try {
    t && e.nodes !== null && e.nodes.end !== null && (Ud(
      e.nodes.start,
      /** @type {TemplateNode} */
      e.nodes.end
    ), r = !0), e.f |= Gl, un(e, t && !r), bn(e);
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        i.stop();
    Ti(e);
  } finally {
  }
  e.f ^= Gl, e.f |= dt;
  var s = e.parent;
  s !== null && s.first !== null && is(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Ud(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ hl(e);
    Ei(
      /** @type {ChildNode} */
      e
    ), e = r;
  }
}
function is(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r)), e.prev = e.next = null;
}
function Ma(e, t, r = !0) {
  var a = [];
  e.f |= Il, Ni(e, a, !0);
  var s = () => {
    r && tr(e), t && t();
  }, i = a.length;
  if (i > 0) {
    var o = ge, u = () => {
      var v;
      if (!--i) {
        var f = ge;
        try {
          o && ((v = o.derived_cache) == null || v.clear(), zs(o)), s();
        } finally {
          o && zs(f);
        }
      }
    };
    for (var p of a)
      p.out(u);
  } else
    s();
}
function Ni(e, t, r) {
  if ((e.f & xt) === 0) {
    e.f ^= xt;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const u of a)
        (u.is_global || r) && t.push(u);
    for (var s = e.first; s !== null; ) {
      var i = s.next;
      if ((s.f & (Lt | lt)) === 0) {
        var o = (s.f & Ra) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & zt) !== 0 && (e.f & er) !== 0;
        Ni(s, t, o ? r : !1);
      }
      s = i;
    }
  }
}
function Qr(e) {
  if ((e.f & (Il | xt)) !== 0) {
    var t = (e.f & lt) === 0;
    t && (e.f &= ~Il), Ci(e, !0, t);
  }
}
function Ci(e, t, r) {
  e.f &= ~xt;
  var a = Oa;
  ((e.f & (He | jt)) !== 0 || a) && Rr.ensure().schedule(e, jt);
  for (var s = e.first; s !== null; ) {
    var i = s.next, o = (s.f & Ra) !== 0 || (s.f & zt) !== 0;
    (s.f & (Il | Lt | lt)) === 0 && Ci(s, o ? t : !1, r), s = i;
  }
  var u = e.nodes && e.nodes.t;
  if (r && u !== null)
    for (const p of u)
      (p.is_global || t) && p.in();
}
function Li(e, t) {
  if (e.nodes)
    try {
      for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
        var s = r === a ? null : /* @__PURE__ */ hl(r);
        Dr(t, r), r = s;
      }
    } finally {
    }
}
const Ai = /* @__PURE__ */ new Set(), Vs = /* @__PURE__ */ new Set();
let Wl = null;
function Vd(e) {
  Wl === null && (Wl = e, Node.prototype.addEventListener.call(document, "reset", e, !0), Or(["reset"]));
}
function Or(e) {
  for (var t = 0; t < e.length; t++)
    Ai.add(e[t]);
  for (var r of Vs)
    r(e);
}
const ks = /* @__PURE__ */ new WeakSet();
function Hd() {
  Vd(zi);
}
function Wd(e) {
  var t = Node.prototype.getRootNode.call(e);
  t !== document && Node.prototype.addEventListener.call(t, "reset", zi, !0);
}
function zi(e) {
  if (!(e.target instanceof HTMLFormElement) || ks.has(e)) return;
  const t = e.target;
  ks.add(e), Promise.resolve().then(function r() {
    var s;
    if (e.eventPhase !== Event.NONE) {
      setTimeout(r);
      return;
    }
    if (ks.delete(e), !e.defaultPrevented) {
      var a = (
        /** @type {HTMLFormControlsCollection} */
        Reflect.get(HTMLFormElement.prototype, "elements", t)
      );
      for (const i of a)
        (s = i[Ol]) == null || s.call(i);
    }
  });
}
function Qd(e) {
  var t = ye, r = Ee;
  hr(null), Zr(null);
  try {
    return e();
  } finally {
    hr(t), Zr(r);
  }
}
function cn(e, t, r, a = r) {
  e.addEventListener(t, () => {
    Wd(e), Qd(r);
  });
  const s = (
    /** @type {any} */
    e[Ol]
  );
  s ? e[Ol] = () => {
    s(), a(!0);
  } : e[Ol] = () => a(!0), Hd();
}
function Ii(e, t) {
  return t !== null && typeof t == "object" ? e.some((r) => r === t || Vl(r) === t) : e.includes(t);
}
function Fr(e, t) {
  if (fa(e) && t.some((o) => o !== null && typeof o == "object")) {
    var r = /* @__PURE__ */ new Map();
    for (var a of e) {
      var s = Vl(a);
      s !== a && r.set(s, a);
    }
    for (var i = 0; i < t.length; i++)
      t[i] = r.get(t[i]) ?? t[i];
  }
  return Et(t);
}
let br = !1, os = 0;
function Dn(e, t = il) {
  br = e, os = t;
}
let Gi = { v: void 0, wv: 0, e: !1, assigned: !1 }, ye = null, Al = null, pr = !1;
function hr(e) {
  ye = e;
}
let Ee = null;
function Zr(e) {
  Ee = e;
}
let _r = null;
function Fi(e) {
  ye !== null && ((ye.f & ll) !== 0 || (ye.f & Se) !== 0) && (_r ?? (_r = /* @__PURE__ */ new Set())).add(e);
}
let We = null, rl = null, vr = null;
function Kd(e) {
  Al !== null && (vr ?? (vr = [])).push(e);
}
let il = 1;
const Ji = [];
let Bt = 1, ma = 1;
function fn() {
  return ma - Bt - (We === null ? 0 : We.length);
}
let Yd = 0, qr = 0;
function On(e) {
  qr = e;
}
let Kr = 0, al = null, Ql = 0;
function pn() {
  (Kr !== 0 || vt !== null) && (al == null || al.clear(), Ql = dn());
}
function Zd() {
  Kr = 0, al = null;
}
function _n(e = !1) {
  return e || pn(), ++il;
}
function Bi(e) {
  return (e.f & Se) !== 0 && Jl(
    /** @type {Derived} */
    e
  ), e.wv;
}
function Hs(e, t, r = null) {
  if (e !== null) {
    Kr !== 0 && vt !== null && (Kr += t.length, Kr > 1e5 && (al ?? (al = /* @__PURE__ */ new Map())));
    for (var a = 0; a < t.length; a++) {
      var s = Bi(e[a]);
      if (ca(r)) return !0;
      if (s !== t[a]) return !1;
    }
  }
  return !0;
}
function Ui(e, t, r = null, a = null) {
  if (e !== null)
    for (var s = 0; s < e.length; s++) {
      if (ca(r)) return !1;
      var i = e[s];
      if ((i.f & Se) === 0) {
        if (Bi(i) > t) return !0;
        continue;
      }
      var o = (
        /** @type {Derived} */
        i
      );
      if (Jl(
        /** @type {Derived} */
        i
      ), ca(r)) return !1;
      if (o.wv > t) {
        var u = o === i ? (i.f & Vt) !== 0 : !("dv" in o);
        if (u) return !0;
        if (a === null)
          a = /* @__PURE__ */ new Set();
        else if (a.has(o))
          continue;
        if (Ui(
          /** @type {DerivedRecord} */
          o.deps,
          t,
          r,
          a
        ))
          return !0;
        a.add(o);
      }
    }
  return !1;
}
function Vi(e) {
  return (e.f & (er | Da)) !== 0 && (ze == null ? void 0 : ze.get_record(e)) || e;
}
function Hi(e) {
  var t = (e.f & Se) !== 0 ? (
    /** @type {Derived} */
    e.parent
  ) : (
    /** @type {Effect} */
    e
  );
  return ca(t) ? null : t;
}
function ca(e) {
  return e !== null && (e.f & dt) !== 0;
}
function hn(e) {
  var t = e.f;
  if ((t & (He | jt)) === 0)
    return !1;
  if ((t & (He | Vt)) === He) return !0;
  var r = Hi(e);
  if ((t & Vt) !== 0) {
    if (Ui(e.deps, e.wv, r)) return !0;
  } else {
    var a = Vi(e), s = a.deps, i = a.dv;
    if (i === null) return !0;
    if (Kr !== 0 && (t & (At | Se)) === Se && vt === null) {
      var o = (
        /** @type {Derived} */
        e
      ), u = Ql;
      if (o.mv === u) return !1;
      if (!Hs(s, i, r)) return !0;
      u === Ql && !ca(r) && (o.mv = u);
    } else if (!Hs(s, i, r))
      return !0;
  }
  return ca(r) || (t & At) !== 0 && Pt(e, 0), !1;
}
function Wi(e, t, r, a = He) {
  var s = e.reactions;
  if (s !== null && !(_r !== null && _r.has(e)))
    for (var i = 0; i < s.length; i++) {
      var o = s[i];
      if ((o.f & Se) !== 0) {
        var u = (
          /** @type {Derived} */
          o
        );
        if (u.mv === r) continue;
        u.mv = r, Wi(u, t, r, jt);
      } else t === o && Rr.ensure().schedule(t, a);
    }
}
let zr = null;
function Xd(e) {
  return (e & Da) === 0 && (e & (er | Yr)) !== (er | Yr) ? !1 : ze !== null && ze === ke;
}
function Qi(e) {
  var t = We, r = Bt, a = rl, s = vr, i = ye, o = Al, u = _r, p = Ot, f = pr, v = qr, c = e.f, h = e.deps;
  Bt = ma, We = /** @type {null | Value[]} */
  null, rl = null, vr = null, ye = (c & (zt | Lt)) === 0 ? e : null, _r = null, Al = e, Fl(e.ctx), pr = !1, qr = ++Yd;
  var w = zr;
  zr = null;
  try {
    e.f |= ll;
    var j = (
      /** @type {Function} */
      e.fn
    ), F = j();
    if (e.f |= Yr, Mn(e, c, F, !1), vr !== null && ii() && !pr && // bail out if the effect didn't read anything
    ma > Bt && (e.f & (Se | jt | He)) === 0)
      for (var _ = dn(), S = 0; S < /** @type {Source[]} */
      vr.length; S++)
        Wi(
          vr[S],
          /** @type {Effect} */
          e,
          _
        );
    return vr !== null && i !== null && i === o && i !== e && (s === null ? s = vr : s.push(.../** @type {Source[]} */
    vr)), F;
  } catch (P) {
    var R = P;
    try {
      bd && c & Se, R = Ld(P);
    } finally {
      Mn(e, c, R, R === P);
    }
    return R;
  } finally {
    zr == null || zr.signal, We !== null && Tn(We, We.length), h !== null && Tn(h, fn()), e.f ^= ll, ma = Bt, Bt = r, We = t, rl = a, vr = s, ye = i, Al = o, _r = u, Fl(p), pr = f, qr = v, zr = w;
  }
}
function Tn(e, t) {
  if (Bt === 1)
    for (let r = 0; r < t; r++) e[r].rv = 0;
  else
    for (let r = t - 1; r >= 0; r--) e[r].rv = /** @type {number} */
    Ji.pop();
}
function Mn(e, t, r, a) {
  var s = e.deps, i = ma - Bt, o = e.dv;
  if ((e.f & dt) === 0) {
    if ((t & Se) !== 0 && br) {
      sv(s, i, t, r, a);
      return;
    }
    if ((t & Se) !== 0 && vt === null && ua !== null && ua.next !== null && ev(
      /** @type {Derived} */
      e,
      t
    ), We === null && vt === null && o !== null && i === (s == null ? void 0 : s.length) && e.edges === s && (t & (er | Da)) === 0) {
      for (var u = 0; u < i; u++) o[u] = s[u].wv;
      o.length !== i && (o.length = i), (t & Se) !== 0 && Ki(
        /** @type {Derived} */
        e,
        r,
        a
      );
      return;
    }
    $d(e, t, i, r, a);
  }
}
function Ki(e, t, r) {
  var a = e.f & ~Vt;
  (r || (a & Ut) !== 0 || !e.equals(t)) && (e.v = t, e.wv = _n(!0), a = r ? a | Ut : a & ~Ut), e.f = a, _l(e);
}
function $d(e, t, r, a, s) {
  var P, L, $;
  var i = Xd(t), o = e.deps, u = o, p = fn();
  (We !== null || p !== (o == null ? void 0 : o.length)) && (u = p === 0 ? We : (
    /** @type {Value[]} */
    o.slice(0, p).concat(We ?? [])
  ));
  for (var f = (!i && vt === null ? e.dv : rl) ?? [], v, c = 0; c < r; c++) f[c] = /** @type {Value[]} */
  u[c].wv;
  f.length !== r && (f.length = r);
  var h = i || Zi(e), w = Id() && (e.f & At) !== 0, j = e.edges;
  if (i && j !== null) {
    if (We !== null) {
      e.edges = j = j.slice();
      for (v of We)
        Ca.call(j, v) || (j.push(v), w && (v.reactions ?? (v.reactions = [])).push(e));
    }
  } else if (!h && j === o) {
    if (j !== null)
      for (c = p; c < j.length; c++) Kl(e, j[c]);
    if (w && We !== null)
      for (v of We) (v.reactions ?? (v.reactions = [])).push(e);
    e.edges = u;
  } else {
    var F = new Set(u);
    if (h)
      for (var _ = ua; _ !== null; _ = _.next)
        for (v of ((L = (P = _.records) == null ? void 0 : P.get(e)) == null ? void 0 : L.deps) ?? []) F.add(v);
    var S = h ? Array.from(F) : u;
    for (v of j ?? [])
      F.delete(v) || Kl(e, v);
    if (w)
      for (v of F) (v.reactions ?? (v.reactions = [])).push(e);
    e.edges = S;
  }
  if (i) {
    var R = (
      /** @type {Batch} */
      ze
    );
    (R.records ?? (R.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & Se) !== 0 ? {
        deps: u,
        dv: f,
        v: a,
        e: s,
        wv: tv(
          /** @type {Derived} */
          e
        ),
        ac: zr
      } : { deps: u, dv: f, ac: zr }
    );
  } else
    e.deps = u, e.dv = f, (t & Se) !== 0 && (Ki(
      /** @type {Derived} */
      e,
      a,
      s
    ), ($ = ze == null ? void 0 : ze.records) == null || $.delete(e));
}
function ev(e, t) {
  var i;
  var r = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(r === null || r.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & Vt) !== 0)
  )
    for (var a, s = ua; s !== null; s = s.next)
      s !== ze && !((i = s.records) != null && i.has(e)) && (a ?? (a = {
        deps: e.deps,
        dv: r.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & Ut) !== 0
      }), (s.records ?? (s.records = /* @__PURE__ */ new Map())).set(e, a));
}
function tv(e, t, r, a) {
  return e.wv;
}
function Yi(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & Se) !== 0 ? t.dv.slice() : t.dv, (e.f & Se) !== 0) {
    var r = (
      /** @type {Derived} */
      e
    );
    r.v = t.v, r.wv = /** @type {number} */
    t.wv, r.f = (t.e ? r.f | Ut : r.f & ~Ut) & ~Vt, _l(r);
  }
  e.ac = t.ac ?? null, t.ac = null;
}
function Zi(e) {
  var r;
  for (var t = ua; t !== null; t = t.next)
    if ((r = t.records) != null && r.has(e)) return !0;
  return !1;
}
function rv(e) {
  var t = e.edges, r = e.deps;
  if (!(t === r || Zi(e))) {
    for (
      var a of
      /** @type {Value[]} */
      t
    )
      (r === null || !Ca.call(r, a)) && Kl(e, a);
    e.edges = r;
  }
}
function Xi(e, t) {
  var r = e.reactions ?? (e.reactions = []);
  Ca.call(r, t) || r.push(t);
}
function Kl(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = wo.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & Se) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (We === null || !Ca.call(We, t))) {
    var i = (
      /** @type {Derived} */
      t
    );
    (i.f & At) !== 0 && (i.f ^= At), i.v !== gt && _l(i), rd(i), bn(i);
  }
}
function bn(e) {
  var t = e.edges;
  if (t !== null)
    for (var r = 0; r < t.length; r++)
      Kl(e, t[r]);
}
function ol(e) {
  var t = e.f;
  if ((t & dt) === 0) {
    Pt(e, 0);
    var r = Ee;
    Ee = e;
    try {
      if ((t & (er | qo)) !== 0 ? Bd(e) : un(e), Ti(e), (e.f & dt) !== 0) return;
      var a = Qi(e);
      e.teardown = typeof a == "function" ? a : null, (t & (zt | Lt)) === 0 && (e.wv = il);
      var s;
    } finally {
      Ee = r;
    }
  }
}
async function av() {
  await Promise.resolve(), ud();
}
function l(e) {
  var t = e.f, r = (t & Se) !== 0, a = !1, s = null, i = !1;
  if (ye !== null && !pr) {
    var o = Ee !== null && (Ee.f & dt) !== 0;
    if (!o && (_r === null || !_r.has(e))) {
      a = r && (e.f & At) === 0 && (ye.f & At) !== 0;
      var u = ye.deps;
      if ((ye.f & ll) !== 0)
        e.rv < Bt && (Bt !== 1 && Ji.push(e.rv), e.rv = ma++, We !== null ? We.push(e) : (u === null || u[e.rv - Bt] !== e) && (We = [e])), i = !0;
      else {
        s = ye;
        var p = ye.edges;
        (p === null || !Ca.call(p, e)) && (ye.edges = p === null ? [e] : [...p, e]), Xi(e, ye);
      }
    }
  }
  if (br) {
    var f = eo(e);
    if (f !== void 0) {
      if (f.e) throw f.v;
      return f.v;
    }
  }
  var v;
  if (r) {
    var c = (
      /** @type {Derived} */
      e
    ), h = (t & Yr) === 0 && c.edges === null;
    if (a && (c.f |= At), (t & At) === 0 && !h) {
      var w = Kr === 0;
      w && (Kr = 1, Ql = dn());
      try {
        vt === null && Jl(c);
      } finally {
        w && Zd(), a && (di(c), $i(c));
      }
    } else
      Jl(c);
    if (v !== void 0 && i) {
      var j = e.rv - Bt, F = rl ?? (rl = new Array(j + 1)), _ = F[j];
      _ === void 0 ? F[j] = v.wv : _ !== v.wv && (F[j] = -1);
    }
  }
  if (s !== null && lv(s, e, v === void 0 ? e.wv : v.wv), v !== void 0 && v !== e) {
    if (v.e) throw v.v;
    return v.v;
  }
  if ((e.f & Ut) !== 0)
    throw e.v;
  return e.v;
}
function lv(e, t, r) {
  var a = Vi(e), s = a.deps;
  a.dv !== null && (s === null || !Ca.call(s, t)) && (a.deps = s === null ? [t] : [...s, t], a.dv.push(r));
}
function $i(e) {
  if (e.f |= At, e.edges !== null)
    for (const t of e.edges)
      Xi(t, e), (t.f & Se) !== 0 && (t.f & At) === 0 && (di(
        /** @type {Derived} */
        t
      ), $i(
        /** @type {Derived} */
        t
      ));
}
function sv(e, t, r, a, s) {
  for (var i = 0, o = fn(), u = 0; u < t; u++) {
    var p = u < o ? (
      /** @type {Value[]} */
      e[u]
    ) : (
      /** @type {Value[]} */
      We[u - o]
    );
    i = Math.max(i, to(p));
  }
  Gi = {
    v: a,
    wv: i,
    e: s,
    assigned: (r & Vt) !== 0
  };
}
function eo(e) {
  var w;
  var t = e.wv > os || ge == null ? void 0 : ge.reverted_values.get(e);
  if ((e.f & Se) === 0) return t;
  var r = (
    /** @type {Derived} */
    e
  ), a = (w = ge ?? Bl()).derived_cache ?? (w.derived_cache = /* @__PURE__ */ new Map()), s = a.get(r);
  if (s !== void 0) return s;
  var i = t ?? (vt == null ? void 0 : vt.get(r)), o = i === void 0 ? (r.f & Vt) !== 0 : i.assigned, u = i === void 0 && !o ? r.dv : null, p = r.deps ?? [], f = o || u !== null, v = (u == null ? void 0 : u.length) ?? p.length;
  i ?? (i = {
    v: r.v,
    wv: r.wv,
    e: (r.f & Ut) !== 0,
    assigned: (r.f & Vt) !== 0
  });
  for (var c = 0; f && c < v; c++) {
    var h = to(p[c]);
    f = u === null ? h <= i.wv : h === u[c];
  }
  return f ? s = i : (nn(r), s = Gi, i.wv < s.wv && !i.e && !s.e && r.equals.call(i, s.v) && (s.wv = i.wv)), a.set(r, s), s;
}
function to(e) {
  return (eo(e) ?? (vt == null ? void 0 : vt.get(e)) ?? e).wv;
}
function da(e) {
  var t = pr;
  try {
    return pr = !0, e();
  } finally {
    pr = t;
  }
}
const nv = ["touchstart", "touchmove"];
function iv(e) {
  return nv.includes(e);
}
const sa = Symbol("events"), Ss = Symbol("propagation stopped at");
function Z(e, t, r) {
  (t[sa] ?? (t[sa] = {}))[e] = r;
}
const Rl = /* @__PURE__ */ new Map();
function ov(e) {
  var t = /* @__PURE__ */ new Set(), r = (a) => {
    for (var s = 0; s < a.length; s++) {
      var i = a[s];
      if (Wl !== null && i === "reset") {
        for (const f of [e, Node.prototype.getRootNode.call(e)])
          Node.prototype.addEventListener.call(f, i, Wl, !0);
        continue;
      }
      if (!t.has(i)) {
        t.add(i);
        var o = iv(i);
        for (const f of [e, document]) {
          var u = Rl.get(f);
          u === void 0 && (u = /* @__PURE__ */ new Map(), Rl.set(f, u));
          var p = u.get(i);
          p === void 0 ? (Node.prototype.addEventListener.call(f, i, Nn, {
            passive: o
          }), u.set(i, 1)) : u.set(i, p + 1);
        }
      }
    }
  };
  return r(as(Ai)), Vs.add(r), () => {
    for (var a of t)
      for (const o of [e, document]) {
        var s = (
          /** @type {Map<string, number>} */
          Rl.get(o)
        ), i = (
          /** @type {number} */
          s.get(a)
        );
        --i == 0 ? (Node.prototype.removeEventListener.call(o, a, Nn), s.delete(a), s.size === 0 && Rl.delete(o)) : s.set(a, i);
      }
    Vs.delete(r);
  };
}
let js = null, Ps = !1;
function Nn(e) {
  var _, S;
  var t = this, r = e.cancelBubble;
  if (!(r && e[Ss] === t)) {
    r || delete e[Ss];
    var a = (
      /** @type {Node} */
      t.ownerDocument
    ), s = e.type, i = ((_ = e.composedPath) == null ? void 0 : _.call(e)) || [], o = (
      /** @type {null | Element} */
      i[0] || e.target
    );
    js = e, Ps || (Ps = !0, setTimeout(() => {
      Ps = !1, js = null;
    }));
    var u = 0, p = js === e && e[sa];
    if (p) {
      var f = i.indexOf(p);
      if (f !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[sa] = t;
        return;
      }
      var v = i.indexOf(t);
      if (v === -1)
        return;
      f <= v && (u = f);
    }
    if (o = /** @type {Element} */
    i[u] || e.target, o !== t) {
      Yn(e, "currentTarget", {
        configurable: !0,
        get() {
          return o || a;
        }
      });
      var c = ye, h = Ee;
      hr(null), Zr(null);
      try {
        for (var w, j = []; o !== null && o !== t; ) {
          try {
            var F = (S = o[sa]) == null ? void 0 : S[s];
            F != null && (!/** @type {any} */
            o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === o) && F.call(o, e);
          } catch (R) {
            w ? j.push(R) : w = R;
          }
          if (e.cancelBubble) {
            r || (e[Ss] = t);
            break;
          }
          u++, o = u < i.length ? (
            /** @type {Element} */
            i[u]
          ) : null;
        }
        if (w) {
          for (let R of j)
            queueMicrotask(() => {
              throw R;
            });
          throw w;
        }
      } finally {
        o = null, e[sa] = t, delete e.currentTarget, hr(c), Zr(h);
      }
    }
  }
}
var Qn;
const Es = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  ((Qn = globalThis == null ? void 0 : globalThis.window) == null ? void 0 : Qn.trustedTypes) && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function dv(e) {
  return (
    /** @type {string} */
    (Es == null ? void 0 : Es.createHTML(e)) ?? e
  );
}
function vv(e) {
  var t = wi("template");
  return Md(t, dv(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Yl(e, t) {
  var r = (
    /** @type {Effect} */
    Ee
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function O(e, t) {
  var r = (t & Co) !== 0, a, s = !e.startsWith("<!>");
  return () => {
    a === void 0 && (a = vv(s ? e : "<!>" + e), r || (a = /** @type {TemplateNode} */
    /* @__PURE__ */ nl(a)));
    var i = (
      /** @type {TemplateNode} */
      Nd(a, !0)
    );
    if (r) {
      var o = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ nl(i)
      ), u = (
        /** @type {TemplateNode} */
        ji(i)
      );
      Yl(o, u);
    } else
      Yl(i, i);
    return i;
  };
}
function Ue(e = "") {
  {
    var t = wd(e + "");
    return Yl(t, t), t;
  }
}
function mn() {
  var e = Hl(), t = Sd(""), r = Ta();
  return Dr(e, t), Dr(e, r), Yl(t, r), e;
}
function g(e, t) {
  e !== null && ls(
    e,
    /** @type {Node} */
    t
  );
}
var uv = Ra | pl, Ur, tn, Vr, wa, cr, ka, Sa, na, ja, rn, Pa, yt, fv, pv, ro, Ws, _v, Qs, ao, hv;
class cv {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, s) {
    ue(this, yt);
    /** @type {Boundary | null} */
    Ye(this, "parent");
    Ye(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    Ye(this, "transform_error");
    /** @type {TemplateNode} */
    ue(this, Ur);
    /** @type {TemplateNode | null} */
    ue(this, tn, null);
    /** @type {BoundaryProps} */
    ue(this, Vr);
    /** @type {((anchor: Node) => void)} */
    ue(this, wa);
    /** @type {Effect} */
    ue(this, cr);
    /** @type {Effect | null} */
    ue(this, ka, null);
    /** @type {Effect | null} */
    ue(this, Sa, null);
    /** @type {Effect | null} */
    ue(this, na, null);
    /** @type {DocumentFragment | null} */
    ue(this, ja, null);
    /**
     * The number of pending async deriveds/expressions. Public so that `pending()` can
     * create the `effect_pending` source with the current count
     */
    Ye(this, "local_pending_count", 0);
    ue(this, rn, !1);
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    ue(this, Pa, []);
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
     * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
     * @type {Source<number> | null}
     */
    Ye(this, "effect_pending", null);
    /**
     * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
     * @type {(() => void) | null}
     */
    Ye(this, "effect_pending_subscriber", null);
    var i;
    Be(this, Ur, t), Be(this, Vr, r), Be(this, wa, (o) => {
      var u = (
        /** @type {Effect} */
        Ee
      );
      u.b = this, u.f |= Xn, a(o);
    }), this.parent = /** @type {Effect} */
    Ee.b, this.transform_error = s ?? ((i = this.parent) == null ? void 0 : i.transform_error) ?? ((o) => o), Be(this, cr, vn(() => {
      ae(this, yt, Qs).call(this);
    }, uv));
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    b(this, Pa).push(t);
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    return t.is_boundary_ready(
      /** @type {Effect} */
      b(this, ka)
    );
  }
  reveal() {
    if (this.is_pending = !1, b(this, Sa) && Ma(b(this, Sa), () => {
      Be(this, Sa, null);
    }), b(this, ja))
      try {
        ls(b(this, Ur), b(this, ja)), Be(this, ja, null);
      } finally {
      }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(t) {
    for (const r of b(this, Pa))
      Pt(r, He), t.push(r);
    b(this, Pa).length = 0;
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
Ur = new WeakMap(), tn = new WeakMap(), Vr = new WeakMap(), wa = new WeakMap(), cr = new WeakMap(), ka = new WeakMap(), Sa = new WeakMap(), na = new WeakMap(), ja = new WeakMap(), rn = new WeakMap(), Pa = new WeakMap(), yt = new WeakSet(), fv = function() {
  try {
    Be(this, ka, Wr(() => b(this, wa).call(this, b(this, Ur))));
  } catch (t) {
    this.error(t);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
pv = function(t) {
  const r = da(() => b(this, Vr).failed), { reset: a, invoke_onerror: s } = ae(this, yt, ro).call(this, t);
  ln(s), r && Be(this, na, Wr(() => {
    r(
      b(this, Ur),
      () => t,
      () => a
    );
  }));
}, /**
 * Creates the `reset` function for a failed boundary, along with a function
 * that invokes `onerror` with it (if provided)
 * @param {unknown} error
 * @returns {{ reset: () => void, invoke_onerror: () => void }}
 */
ro = function(t) {
  var r = !1, a = !1;
  const s = () => {
    if (!ae(this, yt, Ws).call(this)) {
      if (r) {
        Io();
        return;
      }
      r = !0, a && Yo(), b(this, na) !== null && Ma(b(this, na), () => {
        Be(this, na, null);
      }), ae(this, yt, ao).call(this, () => {
        ae(this, yt, Qs).call(this);
      });
    }
  };
  return { reset: s, invoke_onerror: () => {
    var o, u;
    if (!ae(this, yt, Ws).call(this))
      try {
        a = !0, (u = (o = b(this, Vr)).onerror) == null || u.call(o, t, s), a = !1;
      } catch (p) {
        ns(p, b(this, cr) && b(this, cr).parent);
      }
  } };
}, Ws = function() {
  return (b(this, cr).f & (dt | Gl)) !== 0;
}, _v = function() {
  da(() => b(this, Vr).pending);
}, Qs = function() {
  try {
    this.local_pending_count = 0, Be(this, ka, Wr(() => {
      b(this, wa).call(this, b(this, Ur));
    }));
    const a = Oa ? da(() => b(this, Vr).pending) : void 0;
    var t = Rr.ensure(), r;
    a && this.is_ready(t);
  } catch (a) {
    this.error(a);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
ao = function(t) {
  var r = Ee, a = ye, s = Ot;
  Zr(b(this, cr)), hr(b(this, cr)), Fl(b(this, cr).ctx);
  try {
    return Rr.ensure().with_view(t);
  } finally {
    Zr(r), hr(a), Fl(s);
  }
}, /**
 * @param {unknown} error
 */
hv = function(t) {
};
function m(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Qa] ?? (e[Qa] = qi(e))) && (e[Qa] = r, qd(e, `${r}`));
}
function Cn(e, t) {
  return bv(e, t);
}
function bv(e, t) {
  try {
    return mv(e, t);
  } finally {
  }
}
function mv(e, { target: t, anchor: r, props: a = {}, events: s, context: i, intro: o = !0, transformError: u, renderer: p }) {
  var f = void 0, v = Jd(() => {
    var c = r ?? /** @type {Text} */
    Dr(
      /** @type {Node} */
      t,
      Ta()
    );
    new cv(
      /** @type {TemplateNode} */
      c,
      {
        pending: () => {
        }
      },
      (w) => {
        rr({});
        var j = (
          /** @type {ComponentContext} */
          Ot
        );
        i && (j.c = i), s && (a.$$events = s), f = e(w, a) || ni(), ar();
      },
      u
    );
    var h = p ? null : ov(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (h == null || h(), c !== r) {
        var w = Pi(
          /** @type {Node} */
          c
        );
        w && Pd(
          w,
          /** @type {ChildNode} */
          c
        );
      }
    };
  });
  return Ks.set(f, v), f;
}
let Ks = /* @__PURE__ */ new WeakMap();
function Ln(e, t) {
  const r = Ks.get(e);
  return r ? (Ks.delete(e), r(t)) : Promise.resolve();
}
var fr, Xt, $t, ia, ul, es, cl, fl, Ys, Ea;
class gv {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    ue(this, fl);
    /** @type {TemplateNode} */
    Ye(this, "anchor");
    /** @type {Map<Batch, Key>} */
    ue(this, fr, /* @__PURE__ */ new Map());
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
    ue(this, Xt, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    ue(this, $t, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    ue(this, ia, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    ue(this, ul, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    ue(this, es, null);
    /** @type {((batch: Batch) => void) | null} */
    ue(this, cl, null);
    /**
     * @param {Batch} batch
     */
    ue(this, Ea, (t) => {
      for (const a of b(this, fr).keys())
        (a === t || !a.linked) && b(this, fr).delete(a);
      const r = Array.from(b(this, fr).values());
      for (const [a, s] of b(this, $t))
        r.includes(a) || (tr(s.effect), b(this, $t).delete(a));
    });
    this.anchor = t, Be(this, ul, r), Be(this, es, oi);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      ke
    ), s = yi();
    if (r && !b(this, Xt).has(t) && !b(this, $t).has(t))
      if (s) {
        var i = Hl(), o = Ta();
        Dr(i, o);
        var u = Wr(() => r(o));
        u.f |= lt, a.unskip_new_effect(u), b(this, $t).set(t, { effect: u, fragment: i });
      } else
        b(this, Xt).set(
          t,
          Wr(() => r(this.anchor))
        );
    if (b(this, fr).set(a, t), s || Oa) {
      for (const [f, v] of b(this, Xt))
        f === t ? a.unskip_effect(v) : a.skip_effect(v);
      for (const [f, v] of b(this, $t))
        f === t ? a.unskip_effect(v.effect) : a.skip_effect(v.effect);
      b(this, cl) ?? Be(this, cl, ae(this, fl, Ys).bind(this, Ee)), a.oncommit(b(this, cl)), a.ondiscard(b(this, Ea));
    } else if (ae(this, fl, Ys).call(this, null, a), a !== null && a.has_skipped_branches) {
      var p = b(this, Xt).get(t);
      p !== void 0 && a.unskip_effect(p);
    }
  }
}
fr = new WeakMap(), Xt = new WeakMap(), $t = new WeakMap(), ia = new WeakMap(), ul = new WeakMap(), es = new WeakMap(), cl = new WeakMap(), fl = new WeakSet(), /**
 * @param {Effect | null} block The controlling block for deferred commits
 * @param {Batch} batch
 */
Ys = function(t, r) {
  if (b(this, fr).has(r)) {
    if (t && r.is_skipped(t)) {
      Pt(t, He), b(this, Ea).call(this, r);
      return;
    }
    try {
      var a = (
        /** @type {Key} */
        b(this, fr).get(r)
      ), s = b(this, Xt).get(a);
      if (s)
        Qr(s), b(this, ia).delete(a);
      else {
        var i = b(this, $t).get(a);
        i && (b(this, Xt).set(a, i.effect), b(this, $t).delete(a), Ei(
          /** @type {ChildNode} */
          ji(i.fragment)
        ), ls(this.anchor, i.fragment), s = i.effect, s.f &= ~lt, Qr(s));
      }
      b(this, Ea).call(this, r);
      for (const [o, u] of b(this, Xt)) {
        if (o === a || b(this, ia).has(o)) continue;
        const p = () => {
          if (Array.from(b(this, fr).values()).includes(o)) {
            var v = Hl();
            Li(u, v), u.f |= lt, Qr(u), Dr(v, Ta()), b(this, $t).set(o, { effect: u, fragment: v });
          } else
            tr(u);
          b(this, ia).delete(o), b(this, Xt).delete(o);
        };
        b(this, ul) || !s ? (b(this, ia).add(o), Ma(u, p, !1)) : p();
      }
    } finally {
    }
  }
}, Ea = new WeakMap();
function C(e, t, r = !1) {
  var a = new gv(e), s = r ? Ra : 0;
  function i(o, u) {
    a.ensure(o, u);
  }
  vn(() => {
    var o = !1;
    t((u, p = 0) => {
      o = !0, i(p, u);
    }), o || i(-1, null);
  }, s);
}
function gn(e) {
  return typeof e == "object" ? xv(e) : e ?? "";
}
const An = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function xv(e) {
  var t = [], r = /* @__PURE__ */ new Map();
  function a(o) {
    var u = t.length;
    if (t.push(o), !An.test(o)) {
      var p = r.get(o);
      p ? p.push(u) : r.set(o, [u]);
    }
  }
  function s() {
    for (t.pop(); t[t.length - 1] === ""; ) t.pop();
  }
  function i(o) {
    if (o) {
      if (typeof o == "string" || typeof o == "number") {
        t.length && a(" ");
        for (var u of ("" + o).match(
          /[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g
        ) || [])
          a(u);
      } else if (fa(o))
        for (var p = 0; p < o.length; p++)
          i(o[p]);
      else if (typeof o == "object")
        for (var f in o) {
          var v = o[f];
          if (v && f)
            i(f);
          else if (v === !1)
            for (var c of f.split(An)) {
              var h = r.get(c);
              if (h) {
                r.delete(c);
                for (var w of h)
                  w < t.length - 2 ? t[w] = t[w + 1] = "" : (s(), s());
              }
            }
        }
    }
  }
  return i(e), t.join("");
}
function yv(e, t, r) {
  var a = e == null ? "" : "" + e;
  return t && (a = a ? a + " " + t : t), a === "" ? null : a;
}
function wv(e, t) {
  return e == null ? null : String(e);
}
function kv(e, t, r) {
  for (var a = [], s = t.length, i, o = 0; o < s; o++) {
    let v = t[o];
    Ma(
      v,
      () => {
        if (i) {
          if (i.pending.delete(v), i.done.add(v), i.pending.size === 0) {
            var c = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Zs(e, as(i.done)), c.delete(i), c.size === 0 && (e.outrogroups = null);
          }
        } else
          a.push(v);
      },
      !1
    );
  }
  if (a.length === s) {
    var u = r !== null && e.pending.size === 0;
    if (u) {
      var p = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        Pi(p)
      );
      kd(f), Dr(f, p), e.items.clear();
    }
    Zs(e, t, !u);
  } else {
    i = {
      pending: new Set(t),
      done: new Set(a)
    };
    for (const v of a)
      i.pending.delete(v);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(i);
  }
}
function lo(e) {
  var t = /* @__PURE__ */ new Set();
  for (const r of e.pending.values())
    for (const a of r)
      t.add(
        /** @type {EachItem} */
        e.items.get(a).e
      );
  return t;
}
function Zs(e, t, r = !0) {
  for (var a = e.pending.size > 0 ? lo(e) : void 0, s = 0; s < t.length; s++) {
    var i = t[s];
    if (a != null && a.has(i)) {
      i.f |= lt;
      const o = Hl();
      Li(i, o), Qr(i), i !== e.effect.last && (Yt(e, i.prev, i.next), Yt(e, e.effect.last, i), Yt(e, i, null));
    } else
      tr(t[s], r);
  }
}
function Sv(e, t) {
  if (e.outrogroups !== null) {
    for (const r of e.outrogroups)
      if (r.pending.has(t) || r.done.has(t)) return !0;
  }
  return !1;
}
var zn = /* @__PURE__ */ new WeakMap(), In = {};
function Gn() {
  var e = zn.get(In);
  if (e) return e;
  var t = Ta();
  return zn.set(In, t), t;
}
function ba(e, t, r, a, s, i = null) {
  var o = e, u = /* @__PURE__ */ new Map(), p = (t & ei) !== 0;
  if (p) {
    var f = (
      /** @type {Element} */
      e
    );
    o = /** @type {Text} */
    Dr(f, Ta());
  }
  var v = null, c = /* @__PURE__ */ As(() => {
    var P = r();
    return (
      /** @type {V[]} */
      fa(P) ? P : P == null ? [] : as(P)
    );
  }), h = /* @__PURE__ */ new Map(), w = 0;
  function j(P) {
    if ((R.effect.f & dt) === 0) {
      try {
        if (R.pending.delete(P), w === 1) return;
        var L = l(c);
        R.fallback = v, jv(R, L, o, t, a), v !== null && (L.length === 0 ? (v.f & lt) === 0 ? Qr(v) : (v.f ^= lt, Za(v, null, o)) : Ma(v, () => {
          v = null;
        }));
      } finally {
      }
      _();
    }
  }
  function F(P) {
    R.pending.delete(P), (R.effect.f & dt) === 0 && _();
  }
  function _() {
    for (var P, L = R.effect.last; L !== null; ) {
      var $ = L.prev;
      if ((L.f & zt) !== 0 && L !== v) {
        if ((L.f & lt) === 0) break;
        P ?? (P = lo(R)), !P.has(L) && !Sv(R, L) && tr(L);
      }
      L = $;
    }
  }
  var S = vn(() => {
    for (var P = ++w === 1, L = (
      /** @type {V[]} */
      l(c)
    ), $ = L.length, ee = /* @__PURE__ */ new Set(), T = (
      /** @type {Batch} */
      ke
    ), W = yi() || Oa, N = 0; N < $; N += 1) {
      var A = L[N], le = a(A, N), te = P ? null : u.get(le);
      te ? (te.v && Us(te.v, A), te.i && Us(te.i, N), W && T.unskip_effect(te.e)) : (te = Pv(
        u,
        P ? o : Gn(),
        A,
        le,
        N,
        s,
        t,
        r
      ), P || (te.e.f |= lt), W && T.unskip_new_effect(te.e), u.set(le, te)), ee.add(le);
    }
    if ($ === 0 && i && !v && (P ? v = Wr(() => i(o)) : (v = Wr(() => i(Gn())), v.f |= lt, W && T.unskip_new_effect(v))), W && v !== null && ($ === 0 ? T.unskip_effect(v) : T.skip_effect(v)), $ > ee.size && Jo(), !P || W) {
      if (h.set(T, ee), W) {
        if (u.size !== ee.size)
          for (const [U, Ae] of u)
            ee.has(U) || T.skip_effect(Ae.e);
        T.oncommit(j), T.ondiscard(F);
      } else if (j(T), T !== null && T.has_skipped_branches) {
        for (const U of ee) {
          var xe = u.get(U);
          xe !== void 0 && T.unskip_effect(xe.e);
        }
        $ === 0 && v !== null && T.unskip_effect(v);
      }
    }
    l(c);
  }), R = { effect: S, flags: t, items: u, pending: h, outrogroups: null, fallback: v };
}
function Ha(e) {
  for (; e !== null && (e.f & zt) === 0; )
    e = e.next;
  return e;
}
function jv(e, t, r, a, s) {
  var le, te, xe, U, Ae, Te, X, q, G, re, pe, z;
  var i = (a & Mo) !== 0, o = t.length, u = e.items, p = Ha(e.effect.first), f, v = null, c, h = [], w = [], j, F, _, S;
  if (i)
    for (S = 0; S < o; S += 1)
      j = t[S], F = s(j, S), _ = /** @type {EachItem} */
      u.get(F).e, (_.f & lt) === 0 && ((te = (le = _.nodes) == null ? void 0 : le.a) == null || te.measure(), (c ?? (c = /* @__PURE__ */ new Set())).add(_));
  for (S = 0; S < o; S += 1) {
    if (j = t[S], F = s(j, S), _ = /** @type {EachItem} */
    u.get(F).e, e.outrogroups !== null)
      for (const B of e.outrogroups)
        B.pending.delete(_), B.done.delete(_);
    if ((_.f & xt) !== 0 && (Qr(_), i && ((U = (xe = _.nodes) == null ? void 0 : xe.a) == null || U.unfix(), (c ?? (c = /* @__PURE__ */ new Set())).delete(_))), (_.f & lt) !== 0)
      if (_.f ^= lt, i && ((Te = (Ae = _.nodes) == null ? void 0 : Ae.a) == null || Te.unfix()), _ === p)
        Za(_, null, r), Qr(_);
      else {
        var R = v ? v.next : p;
        _ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Yt(e, v, _), Yt(e, _, R), Za(_, R, r), Qr(_), v = _, h = [], w = [], p = Ha(v.next);
        continue;
      }
    if (_ !== p) {
      if (f !== void 0 && f.has(_)) {
        if (h.length < w.length) {
          var P = w[0], L;
          v = P.prev;
          var $ = h[0], ee = h[h.length - 1];
          for (L = 0; L < h.length; L += 1)
            Za(h[L], P, r);
          for (L = 0; L < w.length; L += 1)
            f.delete(w[L]);
          Yt(e, $.prev, ee.next), Yt(e, v, $), Yt(e, ee, P), p = P, v = ee, S -= 1, h = [], w = [];
        } else
          f.delete(_), Za(_, p, r), Yt(e, _.prev, _.next), Yt(e, _, v === null ? e.effect.first : v.next), Yt(e, v, _), v = _;
        continue;
      }
      for (h = [], w = []; p !== null && p !== _; )
        (f ?? (f = /* @__PURE__ */ new Set())).add(p), w.push(p), p = Ha(p.next);
      if (p === null)
        continue;
    }
    (_.f & lt) === 0 && h.push(_), v = _, p = Ha(_.next);
  }
  if (e.outrogroups !== null) {
    for (const B of e.outrogroups)
      B.pending.size === 0 && (Zs(e, as(B.done)), (X = e.outrogroups) == null || X.delete(B));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (p !== null || f !== void 0) {
    var T = [];
    if (f !== void 0)
      for (_ of f)
        (_.f & xt) === 0 && T.push(_);
    for (; p !== null; )
      (p.f & (xt | lt)) === 0 && p !== e.fallback && T.push(p), p = Ha(p.next);
    var W = T.length;
    if (W > 0) {
      var N = (a & ei) !== 0 && o === 0 ? r : null;
      if (i) {
        for (S = 0; S < W; S += 1) {
          var A = (q = T[S].nodes) == null ? void 0 : q.a;
          A == null || A.measure(), A == null || A.capture_size();
        }
        for (S = 0; S < W; S += 1) (re = (G = T[S].nodes) == null ? void 0 : G.a) == null || re.set_position();
        for (S = 0; S < W; S += 1) (z = (pe = T[S].nodes) == null ? void 0 : pe.a) == null || z.set_transform();
      }
      kv(e, T, N);
    }
  }
  i && ln(() => {
    var B, de;
    if (c !== void 0)
      for (_ of c)
        (de = (B = _.nodes) == null ? void 0 : B.a) == null || de.apply();
  });
}
function Pv(e, t, r, a, s, i, o, u) {
  var p = (o & Oo) !== 0 ? (o & No) === 0 ? /* @__PURE__ */ gd(r, !1, !1) : sl(r) : null, f = (o & To) !== 0 ? sl(s) : null;
  return {
    v: p,
    i: f,
    e: Wr(() => (i(t, p ?? r, f ?? s, u), () => {
      e.delete(a);
    }))
  };
}
function Za(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, i = t && (t.f & lt) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var o = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ hl(a)
      );
      if (ls(i, a), a === s)
        return;
      a = o;
    }
}
function Yt(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function mr(e, t) {
  Di(() => {
    var s, i;
    e = ((i = (s = Ee == null ? void 0 : Ee.parent) == null ? void 0 : s.nodes) == null ? void 0 : i.start) ?? e;
    var r = e.getRootNode(), a = (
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
    a.querySelector("#" + t.hash)) {
      const o = wi("style");
      o.id = t.hash, Ed(o, t.code), Dr(a, o);
    }
  });
}
function Ne(e, t, r, a, s, i) {
  var o = (
    /** @type {any} */
    e[Cs]
  );
  if (o !== r || o === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  an) {
    var u = yv(r, a);
    u == null ? ss(e, "class") : e.className = u, e[Cs] = r;
  }
  return i;
}
function ga(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Ls]
  );
  if (s !== t || an) {
    var i = wv(t);
    i == null ? ss(e, "style") : Cd(
      /** @type {HTMLElement} */
      e,
      i
    ), e[Ls] = t;
  }
  return a;
}
function Ev(e, t) {
  t ? Td(e, "selected") || ki(e, "selected", "") : ss(e, "selected");
}
function qv(e, t) {
  var r = e.__defaultValue, a = e.multiple, s = a ? r ?? [] : null;
  if (!(a && !fa(s))) {
    e.selectedIndex;
    for (var i of e.options) {
      var o = xa(i);
      Ev(
        i,
        a ? Ii(
          /** @type {any[]} */
          s,
          o
        ) : mi(o, r)
      );
    }
  }
}
function xn(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!fa(t))
      return zo();
    for (var a of e.options)
      a.selected = Ii(t, xa(a));
    return;
  }
  for (a of e.options) {
    var s = xa(a);
    if (mi(s, t)) {
      e.size > 1 && !a.selected ? e.selectedIndex = a.index : a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Er(e) {
  var t = new MutationObserver((r) => {
    r.every(Rv) || ("__defaultValue" in e && qv(e), "__value" in e && xn(e, e.__value));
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
  }), Gd(() => {
    t.disconnect();
  });
}
function Jr(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet(), s = !0;
  cn(e, "change", (i) => {
    var o = i ? "[selected]" : ":checked", u;
    if (e.multiple)
      u = [].map.call(e.querySelectorAll(o), xa);
    else {
      var p = e.querySelector(o) ?? // will fall back to first non-disabled option if no option is selected
      e.querySelector("option:not([disabled])");
      u = p && xa(p);
    }
    r(u), e.__value = u, ke !== null && a.add(ke);
  }), Di(() => {
    var i = t();
    if (e === document.activeElement && a.has(
      /** @type {Batch} */
      ze
    )) {
      if (e.multiple && fa(i))
        for (let u = 0; u < i.length; u++) i[u];
      return;
    }
    if (xn(e, i, s), s && i === void 0) {
      var o = e.querySelector(":checked");
      o !== null && (i = xa(o), r(i));
    }
    e.__value = i, s = !1;
  });
}
function xa(e) {
  return "__value" in e ? e.__value : e.value;
}
function Rv(e) {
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
const Dv = Symbol("is custom element"), Ov = Symbol("is html");
function Oe(e, t, r) {
  var a = ds(e);
  t in a && a[t] === r || (a[t] = r, e[t] = r);
}
function Wa(e, t) {
  var r = ds(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // Only skip when `value` is a string (e.g. `<input>` / `<textarea>`): numeric
  // getters like `progress.value` and `meter.value` return a clamped number (or `0`
  // when unset), so `element.value === value` can match even when the underlying
  // attribute is stale or missing.
  typeof t == "string" && /** @type {any} */
  e.value === t || Rd(e, t);
}
function Tv(e, t) {
  var r = ds(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && Dd(e, t);
}
function Me(e, t, r, a) {
  var s = ds(e), i = s[t];
  i !== (s[t] = r) && (r == null ? ss(e, t) : typeof r != "string" && Mv(e).has(t) ? e[t] = r : ki(e, t, r));
}
function ds(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Dl] ?? (e[Dl] = {
      [Dv]: Si(e).includes("-"),
      [Ov]: e.namespaceURI === Lo
    })
  );
}
var Fn = /* @__PURE__ */ new Map();
function Mv(e) {
  var t = Od(e, "is"), r = t || Si(e), a = Fn.get(r);
  if (a) return a;
  a = /* @__PURE__ */ new Set(), (!customElements || !(t || r.includes("-")) || customElements.get(t || r.toLowerCase())) && Fn.set(r, a);
  for (var s, i = e, o = Element.prototype; o !== i; ) {
    s = ko(i);
    for (var u in s)
      s[u].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      u !== "innerHTML" && u !== "textContent" && u !== "innerText" && a.add(u);
    i = Zn(i);
  }
  return a;
}
function oe(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  cn(e, "input", async (s) => {
    var i = s ? e.defaultValue : e.value;
    if (i = qs(e) ? Rs(i) : i, r(i), ke !== null && a.add(ke), await av(), i !== (i = t())) {
      var o = e.selectionStart, u = e.selectionEnd, p = e.value.length;
      if (e.value = i ?? "", u !== null) {
        var f = e.value.length;
        o === u && u === p && f > p ? (e.selectionStart = f, e.selectionEnd = f) : (e.selectionStart = o, e.selectionEnd = Math.min(u, f));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  da(t) == null && e.value && (r(qs(e) ? Rs(e.value) : e.value), ke !== null && a.add(ke)), Oi(() => {
    var s = t();
    e === document.activeElement && a.has(
      /** @type {Batch} */
      ze
    ) || qs(e) && s === Rs(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Ir(e, t, r = t) {
  cn(e, "change", (a) => {
    var s = a ? e.defaultChecked : e.checked;
    r(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  da(t) == null && r(e.checked), Oi(() => {
    var a = t();
    e.checked = !!a;
  });
}
function qs(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Rs(e) {
  return e === "" ? null : +e;
}
function Nv(e) {
  Ot === null && Fo(), Fd(() => {
    const t = da(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
yd();
const Cv = "5";
var Kn;
typeof window < "u" && ((Kn = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (Kn.v = /* @__PURE__ */ new Set())).add(Cv);
async function Ze(e, t, r = {}, a) {
  return await e.network.json(`tools/${t}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r),
    signal: a
  });
}
function so(e) {
  throw new Error(`Unhandled JobPhase: ${String(e)}`);
}
function Jn(e) {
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
      return so(e);
  }
}
function Lv(e) {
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
      return so(e);
  }
}
function Av(e) {
  return e === "planned" || e === "preempted";
}
function zv(e) {
  return e === "planned" || e === "preempted" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
}
function Ds(e) {
  return e === "succeeded";
}
function Iv(e) {
  return e === "planned" || e === "preempted" || e === "succeeded" || e === "cancelled" || e === "rejected_by_gate" || e === "failed";
}
function Gv(e) {
  return e.recipe ? e.recipe : e.train_dpo_path ? "sft-dpo-lora" : "sft-lora";
}
function Fv(e) {
  if (!(e != null && e.total) || e.total <= 0) return null;
  const t = e.completed ?? 0;
  return Math.min(100, Math.max(0, Math.round(t / e.total * 100)));
}
function no(e) {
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
function yn(e) {
  if (e == null || !Number.isFinite(e) || e < 0) return "—";
  if (e < 1024) return `${e} B`;
  const t = ["KiB", "MiB", "GiB", "TiB"];
  let r = e / 1024, a = 0;
  for (; r >= 1024 && a < t.length - 1; )
    r /= 1024, a += 1;
  return `${r >= 10 ? r.toFixed(1) : r.toFixed(2)} ${t[a]}`;
}
function Os(e) {
  return e == null || !Number.isFinite(e) || e < 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} GiB` : `${Math.round(e)} MiB`;
}
function Zl(e) {
  if (e == null || !Number.isFinite(e) || e <= 0) return "—";
  const t = new Date(e * 1e3);
  return Number.isNaN(t.getTime()) ? "—" : t.toISOString().replace("T", " ").slice(0, 16) + "Z";
}
function wr(e, t = "") {
  return Number.isFinite(e) ? `${e > 0 ? "+" : ""}${e.toFixed(1)}${t}` : "—";
}
function Jv(e) {
  const t = [], r = /\b['"]?loss['"]?\s*[:=]\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/i;
  for (const a of e) {
    const s = r.exec(a);
    if (!(s != null && s[1])) continue;
    const i = Number(s[1]);
    Number.isFinite(i) && i >= 0 && t.push(i);
  }
  return t;
}
function Xl(e) {
  return e.split(/\r?\n|,/).map((t) => t.trim()).filter((t) => t.length > 0);
}
function Bv(e) {
  const t = e.capturePath.trim(), r = e.outDir.trim();
  if (!t) throw new Error("Capture JSONL path is required.");
  if (!r) throw new Error("Dataset output directory is required.");
  if (e.mode === "open_traffic") {
    const s = e.holdoutTasksPath.trim();
    return {
      capture_paths: [t],
      out_dir: r,
      open_traffic: !0,
      ...s ? { holdout_tasks_path: s } : {},
      secret_policy: e.secretPolicy,
      recover_verified_drafts: e.recoverVerifiedDrafts
    };
  }
  const a = e.tasksPath.trim();
  if (!a)
    throw new Error("Benchmark tasks JSONL path is required unless open-traffic mode is selected.");
  return {
    capture_paths: [t],
    tasks_path: a,
    out_dir: r,
    open_traffic: !1,
    secret_policy: e.secretPolicy,
    recover_verified_drafts: e.recoverVerifiedDrafts
  };
}
function Uv(e) {
  const t = e.baseModel.trim(), r = e.trainSftPath.trim(), a = e.outputDir.trim(), s = e.trainDpoPath.trim();
  if (!t) throw new Error("Base model is required.");
  if (!r) throw new Error("SFT JSONL path is required.");
  if (!a) throw new Error("Output directory is required.");
  if (e.recipe === "sft-dpo-lora" && !s)
    throw new Error("DPO JSONL path is required for recipe 'sft-dpo-lora'.");
  return {
    base_model: t,
    recipe: e.recipe,
    train_sft_path: r,
    ...e.recipe === "sft-dpo-lora" ? { train_dpo_path: s } : {},
    output_dir: a,
    export_gguf: e.exportGguf
  };
}
function Vv(e) {
  const t = Xl(e.capturePathsRaw), r = e.workDir.trim(), a = e.baseModel.trim();
  if (t.length === 0) throw new Error("At least one capture JSONL path is required.");
  if (!r) throw new Error("Work directory is required.");
  if (!a) throw new Error("Base model is required.");
  if (!Number.isInteger(e.minExamples) || e.minExamples < 1)
    throw new Error("min_examples must be an integer >= 1.");
  const s = {
    capture_paths: t,
    work_dir: r,
    open_traffic: e.mode === "open_traffic",
    base_model: a,
    recipe: e.recipe,
    secret_policy: e.secretPolicy,
    recover_verified_drafts: e.recoverVerifiedDrafts,
    min_examples: e.minExamples,
    export_gguf: e.exportGguf,
    dry_run: e.dryRun
  };
  let i = s;
  if (e.mode === "open_traffic") {
    const o = e.holdoutTasksPath.trim();
    o && (i = { ...s, holdout_tasks_path: o });
  } else {
    const o = e.tasksPath.trim();
    o && (i = { ...s, tasks_path: o });
  }
  if (e.exportGguf && e.promoteAutoServe) {
    const o = e.promoteBaseReportPath.trim(), u = e.promoteTasksPath.trim();
    if (!o || !u)
      throw new Error(
        "Auto-serve promotion requires both base report path and benchmark tasks path."
      );
    const p = e.promoteSlotDir.trim();
    return {
      ...i,
      promote_auto_serve: !0,
      promote_base_report_path: o,
      promote_tasks_path: u,
      ...p ? { promote_slot_dir: p } : {}
    };
  }
  return i;
}
function Hv(e) {
  const t = e.path.trim();
  if (!t) throw new Error("Capture JSONL path is required.");
  const r = e.maxAgeDays.trim();
  let a;
  if (r.length > 0) {
    const s = Number(r);
    if (!Number.isInteger(s) || s < 1)
      throw new Error("Max age (days) must be a positive integer.");
    a = s;
  }
  if (a === void 0 && !e.dropSecrets)
    throw new Error("Specify max age (days) or enable dropping secret-bearing turns.");
  return {
    path: t,
    ...a !== void 0 ? { max_age_days: a } : {},
    drop_secrets: e.dropSecrets,
    check_emails: e.checkEmails,
    dry_run: e.dryRun
  };
}
function Wv(e) {
  const t = Xl(e.inputPathsRaw), r = e.outDir.trim();
  if (t.length === 0) throw new Error("At least one input dataset path is required.");
  if (!r) throw new Error("Dataset output directory is required.");
  const a = e.valPath.trim(), s = e.testPath.trim();
  return {
    input_paths: t,
    out_dir: r,
    format: e.format,
    ...a ? { val_path: a } : {},
    ...s ? { test_path: s } : {},
    secret_policy: e.secretPolicy,
    redact_emails: e.redactEmails
  };
}
function Qv(e) {
  const t = e.baseReportPath.trim(), r = e.tunedReportPath.trim();
  if (!t || !r)
    throw new Error("Both base and tuned evaluation report paths are required.");
  const a = e.minSliceCount.trim();
  let s;
  if (a.length > 0) {
    const i = Number(a);
    if (!Number.isInteger(i) || i < 1)
      throw new Error("Min slice count must be a positive integer.");
    s = i;
  }
  return {
    base_report_path: t,
    tuned_report_path: r,
    ...s !== void 0 ? { min_slice_count: s } : {}
  };
}
function Kv(e) {
  const t = e.baseUrl.trim(), r = e.model.trim(), a = e.tasksPath.trim(), s = e.outPath.trim(), i = e.splits.trim() || "eval,control";
  if (!t) throw new Error("Endpoint base URL is required.");
  if (!r) throw new Error("Model identifier is required.");
  if (!a) throw new Error("Benchmark tasks JSONL path is required.");
  if (!s) throw new Error("Output report JSON path is required.");
  const o = e.modelGguf.trim();
  return {
    base_url: t,
    model: r,
    tasks_path: a,
    out_path: s,
    ...o ? { model_gguf: o } : {},
    splits: i,
    max_tokens: e.maxTokens,
    timeout_secs: e.timeoutSecs
  };
}
function Yv(e) {
  const t = e.baseModel.trim(), r = e.adapterDir.trim(), a = e.workDir.trim(), s = e.quantType.trim() || "Q4_K_M";
  if (!t || !r || !a)
    throw new Error("Base model, adapter directory, and work directory are required.");
  return {
    base_model: t,
    adapter_dir: r,
    work_dir: a,
    quant_type: s
  };
}
function zl(e) {
  return e instanceof Error ? e.message : String(e);
}
function io(e) {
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
  return Object.entries(r).map(([a, s]) => `${a}: ${s}`).join("; ");
}
var Zv = /* @__PURE__ */ O('<label class="svelte-17jdxoj">Benchmark tasks JSONL path <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-17jdxoj"/></label>'), Xv = /* @__PURE__ */ O('<label class="svelte-17jdxoj">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-17jdxoj"/></label>'), $v = /* @__PURE__ */ O('<div class="span-2 svelte-17jdxoj"><dt class="svelte-17jdxoj">Time range</dt> <dd class="svelte-17jdxoj"> </dd></div>'), eu = /* @__PURE__ */ O('<dl class="inspect-grid svelte-17jdxoj"><div><dt class="svelte-17jdxoj">Lines (valid / total)</dt> <dd class="svelte-17jdxoj"> </dd></div> <div><dt class="svelte-17jdxoj">Synthesized / Multi-draft</dt> <dd class="svelte-17jdxoj"> </dd></div> <div><dt class="svelte-17jdxoj">Turns with secrets</dt> <dd> </dd></div> <div><dt class="svelte-17jdxoj">File size</dt> <dd class="svelte-17jdxoj"> </dd></div> <!></dl>'), tu = /* @__PURE__ */ O('<label class="svelte-17jdxoj">DPO JSONL path <input class="svelte-17jdxoj"/></label>'), ru = /* @__PURE__ */ O('<div class="two-col svelte-17jdxoj"><section class="panel svelte-17jdxoj" aria-label="Inspect and prepare captures"><h3 class="svelte-17jdxoj">Inspect &amp; Prepare Captures</h3> <div class="form svelte-17jdxoj"><label class="svelte-17jdxoj">Capture JSONL path <input placeholder="/path/to/moa-captures.jsonl" class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Verification mode <select class="svelte-17jdxoj"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <!> <div class="field-row svelte-17jdxoj"><label class="svelte-17jdxoj">Dataset output directory <input class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Secret policy <select class="svelte-17jdxoj"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <label class="chk svelte-17jdxoj"><input type="checkbox" class="svelte-17jdxoj"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <div class="row-actions svelte-17jdxoj"><button type="button" class="btn svelte-17jdxoj">Inspect</button> <button type="button" class="btn primary svelte-17jdxoj">Prepare Dataset</button></div> <!></div></section> <section class="panel svelte-17jdxoj" aria-label="Plan new distillation job"><h3 class="svelte-17jdxoj">Plan New Distillation Job</h3> <div class="form svelte-17jdxoj"><label class="svelte-17jdxoj">Base model <input class="svelte-17jdxoj"/></label> <label class="svelte-17jdxoj">Recipe <select class="svelte-17jdxoj"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class="svelte-17jdxoj">SFT JSONL path <input class="svelte-17jdxoj"/></label> <!> <label class="svelte-17jdxoj">Output directory <input class="svelte-17jdxoj"/></label> <label class="chk svelte-17jdxoj"><input type="checkbox" class="svelte-17jdxoj"/> <span>Export &amp; quantize GGUF after training</span></label> <div class="row-actions svelte-17jdxoj"><button type="button" class="btn primary svelte-17jdxoj">Plan Job</button></div></div></section></div>');
const au = {
  hash: "svelte-17jdxoj",
  code: `.two-col.svelte-17jdxoj {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-17jdxoj {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-17jdxoj h3:where(.svelte-17jdxoj) {font-size:1rem;margin:0;}.form.svelte-17jdxoj {display:grid;gap:10px;}.field-row.svelte-17jdxoj {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}.form.svelte-17jdxoj label:where(.svelte-17jdxoj) {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.form.svelte-17jdxoj label.chk:where(.svelte-17jdxoj) {align-items:center;display:flex;gap:8px;}input.svelte-17jdxoj,
  select.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-17jdxoj:focus-visible,
  select.svelte-17jdxoj:focus-visible,
  .btn.svelte-17jdxoj:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-17jdxoj {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-17jdxoj {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-17jdxoj:disabled {cursor:not-allowed;opacity:0.5;}.inspect-grid.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(2, minmax(0, 1fr));margin:2px 0 0;padding:10px 12px;}.inspect-grid.svelte-17jdxoj dt:where(.svelte-17jdxoj) {color:var(--md-muted);font-size:0.78rem;}.inspect-grid.svelte-17jdxoj dd:where(.svelte-17jdxoj) {font-size:0.85rem;font-weight:600;margin:2px 0 0;}.span-2.svelte-17jdxoj {grid-column:1 / -1;}.warn-text.svelte-17jdxoj {color:var(--md-warn);}`
};
function lu(e, t) {
  rr(t, !0), mr(e, au);
  let r = /* @__PURE__ */ E(""), a = /* @__PURE__ */ E("staging/dataset"), s = /* @__PURE__ */ E("open_traffic"), i = /* @__PURE__ */ E(""), o = /* @__PURE__ */ E(""), u = /* @__PURE__ */ E("redact"), p = /* @__PURE__ */ E(!0), f = /* @__PURE__ */ E("Qwen/Qwen3-4B"), v = /* @__PURE__ */ E("sft-dpo-lora"), c = /* @__PURE__ */ E("staging/dataset/train_sft.jsonl"), h = /* @__PURE__ */ E("staging/dataset/train_dpo.jsonl"), w = /* @__PURE__ */ E("staging/job-run"), j = /* @__PURE__ */ E(!0);
  const F = /* @__PURE__ */ he(() => t.busyOp === null && l(r).trim().length > 0 && l(a).trim().length > 0 && (l(s) === "open_traffic" || l(i).trim().length > 0)), _ = /* @__PURE__ */ he(() => t.busyOp === null && l(f).trim().length > 0 && l(c).trim().length > 0 && l(w).trim().length > 0 && (l(v) === "sft-lora" || l(h).trim().length > 0));
  async function S() {
    const D = Bv({
      capturePath: l(r),
      outDir: l(a),
      mode: l(s),
      tasksPath: l(i),
      holdoutTasksPath: l(o),
      secretPolicy: l(u),
      recoverVerifiedDrafts: l(p)
    });
    await t.onPrepareDataset(D) && (y(c, `${D.out_dir}/train_sft.jsonl`), y(h, `${D.out_dir}/train_dpo.jsonl`));
  }
  async function R() {
    const D = Uv({
      baseModel: l(f),
      recipe: l(v),
      trainSftPath: l(c),
      trainDpoPath: l(h),
      outputDir: l(w),
      exportGguf: l(j)
    });
    await t.onPlanJob(D);
  }
  var P = ru(), L = d(P), $ = n(d(L), 2), ee = d($), T = n(d(ee)), W = n(ee, 2), N = n(d(W)), A = d(N);
  A.value = A.__value = "open_traffic";
  var le = n(A);
  le.value = le.__value = "benchmark_tasks", Er(N);
  var te = n(W, 2);
  {
    var xe = (D) => {
      var Y = Zv(), me = n(d(Y));
      oe(me, () => l(i), (Ve) => y(i, Ve)), g(D, Y);
    }, U = (D) => {
      var Y = Xv(), me = n(d(Y));
      oe(me, () => l(o), (Ve) => y(o, Ve)), g(D, Y);
    };
    C(te, (D) => {
      l(s) === "benchmark_tasks" ? D(xe) : D(U, -1);
    });
  }
  var Ae = n(te, 2), Te = d(Ae), X = n(d(Te)), q = n(Te, 2), G = n(d(q)), re = d(G);
  re.value = re.__value = "redact";
  var pe = n(re);
  pe.value = pe.__value = "drop";
  var z = n(pe);
  z.value = z.__value = "off", Er(G);
  var B = n(Ae, 2), de = d(B), we = n(B, 2), qe = d(we), ie = n(qe, 2), be = n(we, 2);
  {
    var ce = (D) => {
      var Y = eu(), me = d(Y), Ve = n(d(me), 2), V = x(Ve), H = n(me, 2), ve = n(d(H), 2), fe = x(ve), rt = n(H, 2), k = n(d(rt), 2), Q = x(k, !0), ne = n(rt, 2), Je = n(d(ne), 2), je = x(Je, !0), at = n(ne, 2);
      {
        var Ke = (it) => {
          var Pe = $v(), Le = n(d(Pe), 2), ot = x(Le);
          I(
            (pt, Tt) => m(ot, `${pt ?? ""} →
                ${Tt ?? ""}`),
            [
              () => Zl(t.captureSummary.oldest_ts_unix_secs),
              () => Zl(t.captureSummary.newest_ts_unix_secs)
            ]
          ), g(it, Pe);
        };
        C(at, (it) => {
          (t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && it(Ke);
        });
      }
      I(
        (it) => {
          m(V, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), m(fe, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Ne(k, 1, gn(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-17jdxoj"), m(Q, t.captureSummary.turns_with_secrets), m(je, it);
        },
        [() => yn(t.captureSummary.file_bytes)]
      ), g(D, Y);
    };
    C(be, (D) => {
      t.captureSummary && D(ce);
    });
  }
  var _e = n(L, 2), Ce = n(d(_e), 2), Xe = d(Ce), ut = n(d(Xe)), $e = n(Xe, 2), ft = n(d($e)), wt = d(ft);
  wt.value = wt.__value = "sft-dpo-lora";
  var Qe = n(wt);
  Qe.value = Qe.__value = "sft-lora", Er(ft);
  var se = n($e, 2), Re = n(d(se)), st = n(se, 2);
  {
    var et = (D) => {
      var Y = tu(), me = n(d(Y));
      oe(me, () => l(h), (Ve) => y(h, Ve)), g(D, Y);
    };
    C(st, (D) => {
      l(v) === "sft-dpo-lora" && D(et);
    });
  }
  var Ge = n(st, 2), nt = n(d(Ge)), J = n(Ge, 2), De = d(J), Fe = n(J, 2), tt = x(Fe);
  I(
    (D) => {
      Oe(qe, "disabled", D), Oe(ie, "disabled", !l(F)), Oe(tt, "disabled", !l(_));
    },
    [() => !l(r).trim() || t.busyOp !== null]
  ), oe(T, () => l(r), (D) => y(r, D)), Jr(N, () => l(s), (D) => y(s, N.multiple ? Fr(l(s), D) : D)), oe(X, () => l(a), (D) => y(a, D)), Jr(G, () => l(u), (D) => y(u, G.multiple ? Fr(l(u), D) : D)), Ir(de, () => l(p), (D) => y(p, D)), Z("click", qe, () => t.onInspectCapture(l(r).trim())), Z("click", ie, S), oe(ut, () => l(f), (D) => y(f, D)), Jr(ft, () => l(v), (D) => y(v, ft.multiple ? Fr(l(v), D) : D)), oe(Re, () => l(c), (D) => y(c, D)), oe(nt, () => l(w), (D) => y(w, D)), Ir(De, () => l(j), (D) => y(j, D)), Z("click", tt, R), g(e, P), ar();
}
Or(["click"]);
var su = /* @__PURE__ */ O('<label class="svelte-1hxpfyd">Benchmark tasks JSONL path (optional, defaults to fleet_sql_tasks.jsonl) <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-1hxpfyd"/></label>'), nu = /* @__PURE__ */ O('<label class="svelte-1hxpfyd">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-1hxpfyd"/></label>'), iu = /* @__PURE__ */ O('<div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Base evaluation report JSON <input placeholder="staging/eval-base.json" class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Evaluation tasks JSONL <input placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl" class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Target slot dir (optional) <input placeholder="/var/lib/mesh-distill/slot" class="svelte-1hxpfyd"/></label></div>'), ou = /* @__PURE__ */ O('<label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Auto-serve candidate GGUF for Go/No-Go gate &amp; automatic slot promotion</span></label> <!>', 1), du = /* @__PURE__ */ O('<section class="panel svelte-1hxpfyd" aria-label="Distillation preview or launch report"><div class="panel-hdr svelte-1hxpfyd"><div class="title-row svelte-1hxpfyd"><h3 class="svelte-1hxpfyd">Distill Result</h3> <span> </span></div> <span class="muted svelte-1hxpfyd">Recipe: <code> </code></span></div> <p class="muted svelte-1hxpfyd"> </p> <dl class="metric-grid svelte-1hxpfyd"><div><dt class="svelte-1hxpfyd">Kept SFT Examples</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Kept DPO Pairs</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Recovered Drafts</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Blocked Eval Leaks</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Redacted / Dropped Secrets</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Capture Lines Read</dt> <dd class="svelte-1hxpfyd"> </dd></div></dl></section>'), vu = /* @__PURE__ */ O('<div class="span-2 svelte-1hxpfyd"><dt class="svelte-1hxpfyd">Timestamp Range</dt> <dd class="svelte-1hxpfyd"> </dd></div>'), uu = /* @__PURE__ */ O('<dl class="metric-grid svelte-1hxpfyd"><div><dt class="svelte-1hxpfyd">Valid / Total Lines</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Synthesized / Multi-Draft</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Turns With Secrets</dt> <dd> </dd></div> <div><dt class="svelte-1hxpfyd">File Size</dt> <dd class="svelte-1hxpfyd"> </dd></div> <!></dl>'), cu = /* @__PURE__ */ O('<div class="subcard svelte-1hxpfyd" aria-label="Capture prune result"><div class="panel-hdr svelte-1hxpfyd"><h4 class="svelte-1hxpfyd">Prune Summary</h4> <span> </span></div> <dl class="metric-grid svelte-1hxpfyd"><div><dt class="svelte-1hxpfyd">Before → Kept</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Removed (Age)</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Removed (Secrets)</dt> <dd class="svelte-1hxpfyd"> </dd></div></dl></div>'), fu = /* @__PURE__ */ O('<dl class="metric-grid svelte-1hxpfyd"><div><dt class="svelte-1hxpfyd">Kept Train / Val</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Redacted / Dropped</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div><dt class="svelte-1hxpfyd">Skipped Invalid</dt> <dd class="svelte-1hxpfyd"> </dd></div> <div class="span-2 svelte-1hxpfyd"><dt class="svelte-1hxpfyd">train_sft.jsonl SHA-256</dt> <dd class="svelte-1hxpfyd"><code> </code></dd></div></dl>'), pu = /* @__PURE__ */ O(`<div class="stack svelte-1hxpfyd"><div class="subtabs svelte-1hxpfyd" role="tablist" aria-label="Distillation and data tools"><button type="button" role="tab">One-Shot Distill</button> <button type="button" role="tab">Capture Hygiene</button> <button type="button" role="tab">Dataset Ingest</button> <button type="button" role="tab">Manual Prepare &amp; Plan</button></div> <div class="stack svelte-1hxpfyd"><section class="panel svelte-1hxpfyd" aria-label="One-shot distillation wizard"><h3 class="svelte-1hxpfyd">One-Shot Distillation Wizard</h3> <p class="muted svelte-1hxpfyd">Prepare MoA captures, verify the minimum yield gate, and launch an isolated preemptible
        training job (with optional dry-run preview before touching disk).</p> <div class="form svelte-1hxpfyd"><label class="svelte-1hxpfyd">Capture JSONL paths (one per line or comma-separated) <input placeholder="/path/to/moa-captures.jsonl" class="svelte-1hxpfyd"/></label> <div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Work directory <input class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Base model <input class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Recipe <select class="svelte-1hxpfyd"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label></div> <div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Verification mode <select class="svelte-1hxpfyd"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <label class="svelte-1hxpfyd">Secret policy <select class="svelte-1hxpfyd"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label> <label class="svelte-1hxpfyd">Min verified examples (yield gate) <input type="number" min="1" class="svelte-1hxpfyd"/></label></div> <!> <label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Export &amp; quantize GGUF after training</span></label> <!> <div class="row-actions svelte-1hxpfyd"><button type="button" class="btn svelte-1hxpfyd">Dry-Run Yield Preview</button> <button type="button" class="btn primary svelte-1hxpfyd">Start Distillation</button></div></div></section> <!></div> <div class="stack svelte-1hxpfyd"><section class="panel svelte-1hxpfyd" aria-label="Capture inspection and retention pruning"><h3 class="svelte-1hxpfyd">Capture Inspection &amp; Pruning</h3> <p class="muted svelte-1hxpfyd">Inspect MoA capture logs for secret hits and draft density, then atomically prune old or
        secret-bearing turns (always preview with Dry-Run first).</p> <div class="form svelte-1hxpfyd"><label class="svelte-1hxpfyd">Capture JSONL path <input placeholder="/path/to/moa-captures.jsonl" class="svelte-1hxpfyd"/></label> <div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Max age in days (optional) <input type="number" min="1" placeholder="30" class="svelte-1hxpfyd"/></label></div> <label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Drop turns matching credential/secret patterns</span></label> <label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Also treat email addresses as sensitive</span></label> <div class="row-actions svelte-1hxpfyd"><button type="button" class="btn svelte-1hxpfyd">Inspect File</button> <button type="button" class="btn svelte-1hxpfyd">Preview Prune (Dry-Run)</button> <button type="button" class="btn primary svelte-1hxpfyd">Apply Prune</button></div></div> <!> <!></section></div> <div class="stack svelte-1hxpfyd"><section class="panel svelte-1hxpfyd" aria-label="Ingest consented dataset"><h3 class="svelte-1hxpfyd">Ingest Consented External Dataset</h3> <p class="muted svelte-1hxpfyd">Normalize consented <code>chat</code>, <code>tools</code>, <code>completions</code>, or <code>text</code> JSONL files into secret-scrubbed <code>train_sft.jsonl</code> with split
        SHA-256 provenance.</p> <div class="form svelte-1hxpfyd"><label class="svelte-1hxpfyd">Input JSONL paths (one per line or comma-separated) <input placeholder="/path/to/consented-chat.jsonl" class="svelte-1hxpfyd"/></label> <div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Output directory <input class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Input format <select class="svelte-1hxpfyd"><option>auto (detect per line)</option><option>chat (messages[])</option><option>tools (messages[] + tools[])</option><option>completions (prompt + completion)</option><option>text (raw document)</option></select></label> <label class="svelte-1hxpfyd">Secret policy <select class="svelte-1hxpfyd"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <div class="field-row svelte-1hxpfyd"><label class="svelte-1hxpfyd">Validation JSONL path (optional) <input placeholder="/path/to/val.jsonl" class="svelte-1hxpfyd"/></label> <label class="svelte-1hxpfyd">Test JSONL path (optional, hashed only) <input placeholder="/path/to/test.jsonl" class="svelte-1hxpfyd"/></label></div> <label class="chk svelte-1hxpfyd"><input type="checkbox" class="svelte-1hxpfyd"/> <span>Also scrub or drop email addresses</span></label> <div class="row-actions svelte-1hxpfyd"><button type="button" class="btn primary svelte-1hxpfyd">Ingest Dataset</button></div></div> <!></section></div> <div><!></div></div>`);
const _u = {
  hash: "svelte-1hxpfyd",
  code: `.stack.svelte-1hxpfyd {display:grid;gap:14px;}.subtabs.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.subtab.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.subtab.active.svelte-1hxpfyd {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.panel.svelte-1hxpfyd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}.panel.svelte-1hxpfyd h3:where(.svelte-1hxpfyd),
  .subcard.svelte-1hxpfyd h4:where(.svelte-1hxpfyd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1hxpfyd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1hxpfyd {display:grid;gap:10px;}.field-row.svelte-1hxpfyd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hxpfyd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}input.svelte-1hxpfyd,
  select.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hxpfyd:focus-visible,
  select.svelte-1hxpfyd:focus-visible,
  .btn.svelte-1hxpfyd:focus-visible,
  .subtab.svelte-1hxpfyd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hxpfyd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hxpfyd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hxpfyd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hxpfyd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1hxpfyd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.subcard.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.metric-grid.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1hxpfyd dt:where(.svelte-1hxpfyd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1hxpfyd dd:where(.svelte-1hxpfyd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-1hxpfyd {grid-column:1 / -1;}.warn-text.svelte-1hxpfyd {color:var(--md-warn);}`
};
function hu(e, t) {
  rr(t, !0), mr(e, _u);
  let r = /* @__PURE__ */ E("distill"), a = /* @__PURE__ */ E(""), s = /* @__PURE__ */ E("staging/distill"), i = /* @__PURE__ */ E("open_traffic"), o = /* @__PURE__ */ E(""), u = /* @__PURE__ */ E(""), p = /* @__PURE__ */ E("Qwen/Qwen3-4B"), f = /* @__PURE__ */ E("sft-dpo-lora"), v = /* @__PURE__ */ E("redact"), c = /* @__PURE__ */ E(!0), h = /* @__PURE__ */ E(10), w = /* @__PURE__ */ E(!0), j = /* @__PURE__ */ E(!1), F = /* @__PURE__ */ E(""), _ = /* @__PURE__ */ E(""), S = /* @__PURE__ */ E(""), R = /* @__PURE__ */ E(""), P = /* @__PURE__ */ E("30"), L = /* @__PURE__ */ E(!0), $ = /* @__PURE__ */ E(!1), ee = /* @__PURE__ */ E(""), T = /* @__PURE__ */ E("staging/ingested"), W = /* @__PURE__ */ E("auto"), N = /* @__PURE__ */ E(""), A = /* @__PURE__ */ E(""), le = /* @__PURE__ */ E("redact"), te = /* @__PURE__ */ E(!1);
  const xe = /* @__PURE__ */ he(() => t.busyOp === null && Xl(l(a)).length > 0 && l(s).trim().length > 0 && l(p).trim().length > 0 && (!l(j) || !l(w) || l(F).trim().length > 0 && l(_).trim().length > 0)), U = /* @__PURE__ */ he(() => t.busyOp === null && l(R).trim().length > 0 && (l(P).trim().length > 0 || l(L))), Ae = /* @__PURE__ */ he(() => t.busyOp === null && Xl(l(ee)).length > 0 && l(T).trim().length > 0);
  async function Te(M) {
    const Ie = Vv({
      capturePathsRaw: l(a),
      workDir: l(s),
      mode: l(i),
      tasksPath: l(o),
      holdoutTasksPath: l(u),
      baseModel: l(p),
      recipe: l(f),
      secretPolicy: l(v),
      recoverVerifiedDrafts: l(c),
      minExamples: l(h),
      exportGguf: l(w),
      promoteAutoServe: l(j),
      promoteBaseReportPath: l(F),
      promoteTasksPath: l(_),
      promoteSlotDir: l(S),
      dryRun: M
    });
    await t.onDistill(Ie);
  }
  async function X(M) {
    const Ie = Hv({
      path: l(R),
      maxAgeDays: l(P),
      dropSecrets: l(L),
      checkEmails: l($),
      dryRun: M
    });
    await t.onPruneCapture(Ie);
  }
  async function q() {
    const M = Wv({
      inputPathsRaw: l(ee),
      outDir: l(T),
      format: l(W),
      valPath: l(N),
      testPath: l(A),
      secretPolicy: l(le),
      redactEmails: l(te)
    });
    await t.onIngestDataset(M);
  }
  function G(M) {
    return M === "dry_run_ready" || M === "started" || M === "completed" ? "good" : M === "insufficient_yield" || M === "preempted" ? "warn" : "bad";
  }
  var re = pu(), pe = d(re), z = d(pe), B = n(z, 2), de = n(B, 2), we = n(de, 2), qe = n(pe, 2), ie = d(qe), be = n(d(ie), 4), ce = d(be), _e = n(d(ce)), Ce = n(ce, 2), Xe = d(Ce), ut = n(d(Xe)), $e = n(Xe, 2), ft = n(d($e)), wt = n($e, 2), Qe = n(d(wt)), se = d(Qe);
  se.value = se.__value = "sft-dpo-lora";
  var Re = n(se);
  Re.value = Re.__value = "sft-lora", Er(Qe);
  var st = n(Ce, 2), et = d(st), Ge = n(d(et)), nt = d(Ge);
  nt.value = nt.__value = "open_traffic";
  var J = n(nt);
  J.value = J.__value = "benchmark_tasks", Er(Ge);
  var De = n(et, 2), Fe = n(d(De)), tt = d(Fe);
  tt.value = tt.__value = "redact";
  var D = n(tt);
  D.value = D.__value = "drop";
  var Y = n(D);
  Y.value = Y.__value = "off", Er(Fe);
  var me = n(De, 2), Ve = n(d(me)), V = n(st, 2);
  {
    var H = (M) => {
      var Ie = su(), ct = n(d(Ie));
      oe(ct, () => l(o), (St) => y(o, St)), g(M, Ie);
    }, ve = (M) => {
      var Ie = nu(), ct = n(d(Ie));
      oe(ct, () => l(u), (St) => y(u, St)), g(M, Ie);
    };
    C(V, (M) => {
      l(i) === "benchmark_tasks" ? M(H) : M(ve, -1);
    });
  }
  var fe = n(V, 2), rt = d(fe), k = n(fe, 2), Q = d(k), ne = n(k, 2);
  {
    var Je = (M) => {
      var Ie = ou(), ct = mt(Ie), St = d(ct), sr = n(ct, 2);
      {
        var Kt = (qt) => {
          var nr = iu(), Gt = d(nr), Ft = n(d(Gt)), ir = n(Gt, 2), or = n(d(ir)), dr = n(ir, 2), yr = n(d(dr));
          oe(Ft, () => l(F), (Mt) => y(F, Mt)), oe(or, () => l(_), (Mt) => y(_, Mt)), oe(yr, () => l(S), (Mt) => y(S, Mt)), g(qt, nr);
        };
        C(sr, (qt) => {
          l(j) && qt(Kt);
        });
      }
      Ir(St, () => l(j), (qt) => y(j, qt)), g(M, Ie);
    };
    C(ne, (M) => {
      l(w) && M(Je);
    });
  }
  var je = n(ne, 2), at = d(je), Ke = n(at, 2), it = n(ie, 2);
  {
    var Pe = (M) => {
      var Ie = du(), ct = d(Ie), St = d(ct), sr = n(d(St), 2), Kt = x(sr, !0), qt = n(St, 2), nr = n(d(qt)), Gt = x(nr, !0), Ft = n(ct, 2), ir = x(Ft, !0), or = n(Ft, 2), dr = d(or), yr = n(d(dr), 2), Mt = x(yr), kl = n(dr, 2), aa = n(d(kl), 2), Sl = x(aa, !0), jl = n(kl, 2), gs = n(d(jl), 2), xs = x(gs, !0), Pl = n(jl, 2), co = n(d(Pl), 2), fo = x(co, !0), wn = n(Pl, 2), po = n(d(wn), 2), _o = x(po), ho = n(wn, 2), bo = n(d(ho), 2), mo = x(bo, !0);
      I(
        (go) => {
          Ne(sr, 1, `pill ${go ?? ""}`, "svelte-1hxpfyd"), m(Kt, t.distillReport.status), m(Gt, t.distillReport.recipe), m(ir, t.distillReport.detail), m(Mt, `${t.distillReport.prepare_stats.kept_examples ?? ""} / min ${t.distillReport.min_examples ?? ""}`), m(Sl, t.distillReport.prepare_stats.kept_dpo_pairs), m(xs, t.distillReport.prepare_stats.kept_recovered_drafts), m(fo, t.distillReport.prepare_stats.skipped_eval_or_control_leak), m(_o, `${t.distillReport.prepare_stats.redacted_turns ?? ""} /
              ${t.distillReport.prepare_stats.skipped_secret_turns ?? ""}`), m(mo, t.distillReport.prepare_stats.capture_lines_read);
        },
        [() => G(t.distillReport.status)]
      ), g(M, Ie);
    };
    C(it, (M) => {
      t.distillReport && M(Pe);
    });
  }
  var Le = n(qe, 2), ot = d(Le), pt = n(d(ot), 4), Tt = d(pt), Ht = n(d(Tt)), Tr = n(Tt, 2), $r = d(Tr), Mr = n(d($r)), pa = n(Tr, 2), La = d(pa), ea = n(pa, 2), Aa = d(ea), za = n(ea, 2), Ia = d(za), Ga = n(Ia, 2), bl = n(Ga, 2), Fa = n(pt, 2);
  {
    var vs = (M) => {
      var Ie = uu(), ct = d(Ie), St = n(d(ct), 2), sr = x(St), Kt = n(ct, 2), qt = n(d(Kt), 2), nr = x(qt), Gt = n(Kt, 2), Ft = n(d(Gt), 2), ir = x(Ft, !0), or = n(Gt, 2), dr = n(d(or), 2), yr = x(dr, !0), Mt = n(or, 2);
      {
        var kl = (aa) => {
          var Sl = vu(), jl = n(d(Sl), 2), gs = x(jl);
          I(
            (xs, Pl) => m(gs, `${xs ?? ""} →
                ${Pl ?? ""}`),
            [
              () => Zl(t.captureSummary.oldest_ts_unix_secs),
              () => Zl(t.captureSummary.newest_ts_unix_secs)
            ]
          ), g(aa, Sl);
        };
        C(Mt, (aa) => {
          (t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && aa(kl);
        });
      }
      I(
        (aa) => {
          m(sr, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), m(nr, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Ne(Ft, 1, gn(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-1hxpfyd"), m(ir, t.captureSummary.turns_with_secrets), m(yr, aa);
        },
        [() => yn(t.captureSummary.file_bytes)]
      ), g(M, Ie);
    };
    C(Fa, (M) => {
      t.captureSummary && M(vs);
    });
  }
  var us = n(Fa, 2);
  {
    var cs = (M) => {
      var Ie = cu(), ct = d(Ie), St = n(d(ct), 2), sr = x(St, !0), Kt = n(ct, 2), qt = d(Kt), nr = n(d(qt), 2), Gt = x(nr), Ft = n(qt, 2), ir = n(d(Ft), 2), or = x(ir, !0), dr = n(Ft, 2), yr = n(d(dr), 2), Mt = x(yr, !0);
      I(() => {
        Ne(St, 1, `pill ${t.pruneSummary.dry_run ? "warn" : "good"}`, "svelte-1hxpfyd"), m(sr, t.pruneSummary.dry_run ? "DRY RUN" : "APPLIED"), m(Gt, `${t.pruneSummary.lines_before ?? ""} → ${t.pruneSummary.lines_kept ?? ""}`), m(or, t.pruneSummary.lines_removed_age), m(Mt, t.pruneSummary.lines_removed_secrets);
      }), g(M, Ie);
    };
    C(us, (M) => {
      t.pruneSummary && M(cs);
    });
  }
  var _t = n(Le, 2), It = d(_t), Wt = n(d(It), 4), Nr = d(Wt), gr = n(d(Nr)), lr = n(Nr, 2), Cr = d(lr), Ja = n(d(Cr)), ht = n(Cr, 2), xr = n(d(ht)), Lr = d(xr);
  Lr.value = Lr.__value = "auto";
  var ta = n(Lr);
  ta.value = ta.__value = "chat";
  var bt = n(ta);
  bt.value = bt.__value = "tools";
  var kt = n(bt);
  kt.value = kt.__value = "completions";
  var Ba = n(kt);
  Ba.value = Ba.__value = "text", Er(xr);
  var fs = n(ht, 2), ra = n(d(fs)), Ua = d(ra);
  Ua.value = Ua.__value = "redact";
  var _a = n(Ua);
  _a.value = _a.__value = "drop";
  var ml = n(_a);
  ml.value = ml.__value = "off", Er(ra);
  var Va = n(lr, 2), gl = d(Va), xl = n(d(gl)), ps = n(gl, 2), _s = n(d(ps)), yl = n(Va, 2), hs = d(yl), bs = n(yl, 2), Qt = x(bs), Ar = n(Wt, 2);
  {
    var ms = (M) => {
      var Ie = fu(), ct = d(Ie), St = n(d(ct), 2), sr = x(St), Kt = n(ct, 2), qt = n(d(Kt), 2), nr = x(qt), Gt = n(Kt, 2), Ft = n(d(Gt), 2), ir = x(Ft, !0), or = n(Gt, 2), dr = n(d(or), 2), yr = d(dr), Mt = x(yr, !0);
      I(() => {
        m(sr, `${t.ingestManifest.kept_examples ?? ""} / ${t.ingestManifest.kept_val_examples ?? ""}`), m(nr, `${t.ingestManifest.redacted_turns ?? ""} / ${t.ingestManifest.skipped_secret_turns ?? ""}`), m(ir, t.ingestManifest.skipped_invalid), m(Mt, t.ingestManifest.train_sft_sha256);
      }), g(M, Ie);
    };
    C(Ar, (M) => {
      t.ingestManifest && M(ms);
    });
  }
  var wl = n(_t, 2), uo = d(wl);
  lu(uo, {
    get busyOp() {
      return t.busyOp;
    },
    get captureSummary() {
      return t.captureSummary;
    },
    get onInspectCapture() {
      return t.onInspectCapture;
    },
    get onPrepareDataset() {
      return t.onPrepareDataset;
    },
    get onPlanJob() {
      return t.onPlanJob;
    }
  }), I(
    (M) => {
      Ne(z, 1, `subtab ${l(r) === "distill" ? "active" : ""}`, "svelte-1hxpfyd"), Me(z, "aria-selected", l(r) === "distill"), Ne(B, 1, `subtab ${l(r) === "hygiene" ? "active" : ""}`, "svelte-1hxpfyd"), Me(B, "aria-selected", l(r) === "hygiene"), Ne(de, 1, `subtab ${l(r) === "ingest" ? "active" : ""}`, "svelte-1hxpfyd"), Me(de, "aria-selected", l(r) === "ingest"), Ne(we, 1, `subtab ${l(r) === "manual" ? "active" : ""}`, "svelte-1hxpfyd"), Me(we, "aria-selected", l(r) === "manual"), Me(qe, "hidden", l(r) !== "distill"), Oe(at, "disabled", !l(xe)), Oe(Ke, "disabled", !l(xe)), Me(Le, "hidden", l(r) !== "hygiene"), Oe(Ia, "disabled", M), Oe(Ga, "disabled", !l(U)), Oe(bl, "disabled", !l(U)), Me(_t, "hidden", l(r) !== "ingest"), Oe(Qt, "disabled", !l(Ae)), Me(wl, "hidden", l(r) !== "manual");
    },
    [() => !l(R).trim() || t.busyOp !== null]
  ), Z("click", z, () => y(r, "distill")), Z("click", B, () => y(r, "hygiene")), Z("click", de, () => y(r, "ingest")), Z("click", we, () => y(r, "manual")), oe(_e, () => l(a), (M) => y(a, M)), oe(ut, () => l(s), (M) => y(s, M)), oe(ft, () => l(p), (M) => y(p, M)), Jr(Qe, () => l(f), (M) => y(f, Qe.multiple ? Fr(l(f), M) : M)), Jr(Ge, () => l(i), (M) => y(i, Ge.multiple ? Fr(l(i), M) : M)), Jr(Fe, () => l(v), (M) => y(v, Fe.multiple ? Fr(l(v), M) : M)), oe(Ve, () => l(h), (M) => y(h, M)), Ir(rt, () => l(c), (M) => y(c, M)), Ir(Q, () => l(w), (M) => y(w, M)), Z("click", at, () => Te(!0)), Z("click", Ke, () => Te(!1)), oe(Ht, () => l(R), (M) => y(R, M)), oe(Mr, () => l(P), (M) => y(P, M)), Ir(La, () => l(L), (M) => y(L, M)), Ir(Aa, () => l($), (M) => y($, M)), Z("click", Ia, () => t.onInspectCapture(l(R).trim())), Z("click", Ga, () => X(!0)), Z("click", bl, () => X(!1)), oe(gr, () => l(ee), (M) => y(ee, M)), oe(Ja, () => l(T), (M) => y(T, M)), Jr(xr, () => l(W), (M) => y(W, xr.multiple ? Fr(l(W), M) : M)), Jr(ra, () => l(le), (M) => y(le, ra.multiple ? Fr(l(le), M) : M)), oe(xl, () => l(N), (M) => y(N, M)), oe(_s, () => l(A), (M) => y(A, M)), Ir(hs, () => l(te), (M) => y(te, M)), Z("click", Qt, q), g(e, re), ar();
}
Or(["click"]);
var bu = /* @__PURE__ */ O('<button type="button" class="btn svelte-91ll7b">Use as Base</button> <button type="button" class="btn svelte-91ll7b">Use as Tuned</button>', 1), mu = /* @__PURE__ */ O('<span class="muted svelte-91ll7b"> </span>'), gu = /* @__PURE__ */ O('<div class="seg win svelte-91ll7b"></div>'), xu = /* @__PURE__ */ O('<div class="seg tie svelte-91ll7b"></div>'), yu = /* @__PURE__ */ O('<div class="seg loss svelte-91ll7b"></div>'), wu = /* @__PURE__ */ O('<div class="wlt-box svelte-91ll7b"><div class="panel-hdr svelte-91ll7b"><span class="k svelte-91ll7b">Paired Eval Win / Loss / Tie</span> <span class="muted svelte-91ll7b"> </span></div> <div class="wlt-bar svelte-91ll7b"><!> <!> <!></div></div>'), ku = /* @__PURE__ */ O('<tr><td class="svelte-91ll7b"><code> </code></td><td class="svelte-91ll7b"><span> </span></td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"><!></td></tr>'), Su = /* @__PURE__ */ O('<div class="table-wrap svelte-91ll7b"><table class="svelte-91ll7b"><thead><tr><th class="svelte-91ll7b">Slice</th><th class="svelte-91ll7b">Status</th><th class="svelte-91ll7b">Count</th><th class="svelte-91ll7b">Strict Pass Δ</th><th class="svelte-91ll7b">Reasoning Δ</th><th class="svelte-91ll7b">Grounding Δ</th><th class="svelte-91ll7b">W / L / T</th></tr></thead><tbody></tbody></table></div>'), ju = /* @__PURE__ */ O('<section class="panel svelte-91ll7b" aria-label="Comparison verdict"><div class="panel-hdr svelte-91ll7b"><div class="title-row svelte-91ll7b"><h3 class="svelte-91ll7b">Gate Verdict</h3> <span> </span></div> <!></div> <div class="gate-pills svelte-91ll7b" aria-label="Individual gate checks"><span> </span> <span> </span> <span> </span> <span> </span> <span> </span></div> <dl class="delta-grid svelte-91ll7b"><div><dt class="svelte-91ll7b">Eval Strict Pass Δ</dt> <dd class="svelte-91ll7b"> </dd></div> <div><dt class="svelte-91ll7b">Eval Reasoning Δ (/60)</dt> <dd class="svelte-91ll7b"> </dd></div> <div><dt class="svelte-91ll7b">Eval Style Δ (/40)</dt> <dd class="svelte-91ll7b"> </dd></div> <div><dt class="svelte-91ll7b">Control Strict Pass Δ</dt> <dd class="svelte-91ll7b"> </dd></div> <div><dt class="svelte-91ll7b">Grounding Violation Δ</dt> <dd class="svelte-91ll7b"> </dd></div> <div><dt class="svelte-91ll7b">Router Escalation Δ</dt> <dd class="svelte-91ll7b"> </dd></div></dl> <!> <!></section>'), Pu = /* @__PURE__ */ O('<tr><td class="svelte-91ll7b"><code> </code></td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td><td class="svelte-91ll7b"> </td></tr>'), Eu = /* @__PURE__ */ O('<section class="panel svelte-91ll7b" aria-label="Live grading summary"><h3 class="svelte-91ll7b">Live Grade Summary</h3> <div class="table-wrap svelte-91ll7b"><table class="svelte-91ll7b"><thead><tr><th class="svelte-91ll7b">Split</th><th class="svelte-91ll7b">Tasks</th><th class="svelte-91ll7b">Strict Pass</th><th class="svelte-91ll7b">Mean Score</th><th class="svelte-91ll7b">Reasoning /60</th><th class="svelte-91ll7b">Style /40</th><th class="svelte-91ll7b">Grounding</th><th class="svelte-91ll7b">Latency p50 / p95</th></tr></thead><tbody></tbody></table></div></section>'), qu = /* @__PURE__ */ O(`<div class="stack svelte-91ll7b"><div class="two-col svelte-91ll7b"><section class="panel svelte-91ll7b" aria-label="Go/No-Go report comparison"><h3 class="svelte-91ll7b">Go/No-Go Gate Comparison</h3> <p class="muted svelte-91ll7b">Compare Base vs. Tuned evaluation JSON reports against pre-registered reasoning, strict
        pass, control non-regression, grounding, and per-slice gates.</p> <div class="form svelte-91ll7b"><label class="svelte-91ll7b">Base report JSON path <input placeholder="staging/eval-base.json" class="svelte-91ll7b"/></label> <label class="svelte-91ll7b">Tuned report JSON path <input placeholder="staging/eval-tuned.json" class="svelte-91ll7b"/></label> <label class="svelte-91ll7b">Min slice count (optional, default 6) <input type="number" min="1" placeholder="6" class="svelte-91ll7b"/></label> <div class="row-actions svelte-91ll7b"><button type="button" class="btn primary svelte-91ll7b">Compare Reports</button></div></div></section> <section class="panel svelte-91ll7b" aria-label="Live endpoint grader"><h3 class="svelte-91ll7b">Live Endpoint Grader</h3> <p class="muted svelte-91ll7b">Grade any local OpenAI-compatible <code>/v1</code> endpoint on benchmark splits and save a
        reproducible evaluation report.</p> <div class="form svelte-91ll7b"><div class="field-row svelte-91ll7b"><label class="svelte-91ll7b">Endpoint base URL <input placeholder="http://127.0.0.1:9337/v1" class="svelte-91ll7b"/></label> <label class="svelte-91ll7b">Model ID <input placeholder="Qwen3-4B-Q4_K_M" class="svelte-91ll7b"/></label></div> <label class="svelte-91ll7b">Benchmark tasks JSONL path <input class="svelte-91ll7b"/></label> <div class="field-row svelte-91ll7b"><label class="svelte-91ll7b">Output report JSON path <input class="svelte-91ll7b"/></label> <label class="svelte-91ll7b">Splits <input placeholder="eval,control" class="svelte-91ll7b"/></label></div> <label class="svelte-91ll7b">Local GGUF path (optional, binds model SHA-256) <input placeholder="staging/export/model-Q4_K_M.gguf" class="svelte-91ll7b"/></label> <div class="row-actions svelte-91ll7b"><button type="button" class="btn primary svelte-91ll7b">Run Live Grade</button> <!></div></div></section></div> <!> <!></div>`);
const Ru = {
  hash: "svelte-91ll7b",
  code: `.stack.svelte-91ll7b {display:grid;gap:14px;}.two-col.svelte-91ll7b {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-91ll7b {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-91ll7b {align-items:center;display:flex;gap:10px;}.panel.svelte-91ll7b h3:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-91ll7b {color:var(--md-muted);font-size:0.85rem;margin:0;}.k.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.form.svelte-91ll7b {display:grid;gap:10px;}.field-row.svelte-91ll7b {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}label.svelte-91ll7b {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-91ll7b:focus-visible,
  .btn.svelte-91ll7b:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-91ll7b,
  .gate-pills.svelte-91ll7b {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-91ll7b:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-91ll7b {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-91ll7b {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-91ll7b {border-color:var(--md-bad);color:var(--md-bad);}.delta-grid.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px 14px;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));margin:0;padding:12px;}.delta-grid.svelte-91ll7b dt:where(.svelte-91ll7b) {color:var(--md-muted);font-size:0.78rem;}.delta-grid.svelte-91ll7b dd:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:2px 0 0;}.wlt-box.svelte-91ll7b {display:grid;gap:6px;}.wlt-bar.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:flex;height:10px;overflow:hidden;}.seg.win.svelte-91ll7b {background:var(--md-good);}.seg.tie.svelte-91ll7b {background:var(--md-border);}.seg.loss.svelte-91ll7b {background:var(--md-bad);}.table-wrap.svelte-91ll7b {overflow-x:auto;}table.svelte-91ll7b {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-91ll7b,
  td.svelte-91ll7b {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;}th.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}`
};
function Du(e, t) {
  rr(t, !0), mr(e, Ru);
  let r = /* @__PURE__ */ E(""), a = /* @__PURE__ */ E(""), s = /* @__PURE__ */ E(""), i = /* @__PURE__ */ E("http://127.0.0.1:9337/v1"), o = /* @__PURE__ */ E(""), u = /* @__PURE__ */ E("benchmarks/gate0/prompts/exec_tasks.jsonl"), p = /* @__PURE__ */ E("staging/eval-report.json"), f = /* @__PURE__ */ E(""), v = /* @__PURE__ */ E("eval,control"), c = 1024, h = 180, w = /* @__PURE__ */ E(null);
  const j = /* @__PURE__ */ he(() => t.busyOp === null && l(r).trim().length > 0 && l(a).trim().length > 0), F = /* @__PURE__ */ he(() => t.busyOp === null && l(i).trim().length > 0 && l(o).trim().length > 0 && l(u).trim().length > 0 && l(p).trim().length > 0), _ = /* @__PURE__ */ he(() => {
    var J;
    return ((J = t.compareResult) == null ? void 0 : J.verdict) ?? null;
  }), S = /* @__PURE__ */ he(() => {
    var J;
    return ((J = t.compareResult) == null ? void 0 : J.eval_win_loss_tie) ?? null;
  }), R = /* @__PURE__ */ he(() => l(S) ? l(S).wins + l(S).losses + l(S).ties : 0), P = /* @__PURE__ */ he(() => {
    var J;
    return (J = l(_)) != null && J.slices ? Object.entries(l(_).slices) : [];
  }), L = /* @__PURE__ */ he(() => t.gradeResult ? Object.entries(t.gradeResult) : []);
  function $(J) {
    return J === "PASS" ? "good" : J === "FAIL" ? "bad" : "neutral";
  }
  function ee() {
    const J = Qv({
      baseReportPath: l(r),
      tunedReportPath: l(a),
      minSliceCount: l(s)
    });
    t.onCompare(J);
  }
  async function T() {
    const J = Kv({
      baseUrl: l(i),
      model: l(o),
      tasksPath: l(u),
      outPath: l(p),
      modelGguf: l(f),
      splits: l(v),
      maxTokens: c,
      timeoutSecs: h
    });
    await t.onGrade(J) && y(w, Et(J.out_path));
  }
  var W = qu(), N = d(W), A = d(N), le = n(d(A), 4), te = d(le), xe = n(d(te)), U = n(te, 2), Ae = n(d(U)), Te = n(U, 2), X = n(d(Te)), q = n(Te, 2), G = x(q), re = n(A, 2), pe = n(d(re), 4), z = d(pe), B = d(z), de = n(d(B)), we = n(B, 2), qe = n(d(we)), ie = n(z, 2), be = n(d(ie)), ce = n(ie, 2), _e = d(ce), Ce = n(d(_e)), Xe = n(_e, 2), ut = n(d(Xe)), $e = n(ce, 2), ft = n(d($e)), wt = n($e, 2), Qe = d(wt), se = n(Qe, 2);
  {
    var Re = (J) => {
      var De = bu(), Fe = mt(De), tt = n(Fe, 2);
      Z("click", Fe, () => y(r, Et(l(w) ?? ""))), Z("click", tt, () => y(a, Et(l(w) ?? ""))), g(J, De);
    };
    C(se, (J) => {
      l(w) && J(Re);
    });
  }
  var st = n(N, 2);
  {
    var et = (J) => {
      var De = ju(), Fe = d(De), tt = d(Fe), D = n(d(tt), 2), Y = x(D, !0), me = n(tt, 2);
      {
        var Ve = (_t) => {
          var It = mu(), Wt = x(It);
          I(() => m(Wt, `Slices evaluated: ${l(_).slice_gate.evaluated_slices ?? ""} · skipped:
            ${l(_).slice_gate.skipped_slices ?? ""} (min n=${l(_).slice_gate.min_slice_count ?? ""})`)), g(_t, It);
        };
        C(me, (_t) => {
          l(_).slice_gate && _t(Ve);
        });
      }
      var V = n(Fe, 2), H = d(V), ve = x(H), fe = n(H, 2), rt = x(fe), k = n(fe, 2), Q = x(k), ne = n(k, 2), Je = x(ne), je = n(ne, 2), at = x(je), Ke = n(V, 2), it = d(Ke), Pe = n(d(it), 2), Le = x(Pe, !0), ot = n(it, 2), pt = n(d(ot), 2), Tt = x(pt, !0), Ht = n(ot, 2), Tr = n(d(Ht), 2), $r = x(Tr, !0), Mr = n(Ht, 2), pa = n(d(Mr), 2), La = x(pa, !0), ea = n(Mr, 2), Aa = n(d(ea), 2), za = x(Aa, !0), Ia = n(ea, 2), Ga = n(d(Ia), 2), bl = x(Ga, !0), Fa = n(Ke, 2);
      {
        var vs = (_t) => {
          var It = wu(), Wt = d(It), Nr = n(d(Wt), 2), gr = x(Nr), lr = n(Wt, 2), Cr = d(lr);
          {
            var Ja = (bt) => {
              var kt = gu();
              I(() => ga(kt, `width: ${l(S).wins / l(R) * 100}%`)), g(bt, kt);
            };
            C(Cr, (bt) => {
              l(S).wins > 0 && bt(Ja);
            });
          }
          var ht = n(Cr, 2);
          {
            var xr = (bt) => {
              var kt = xu();
              I(() => ga(kt, `width: ${l(S).ties / l(R) * 100}%`)), g(bt, kt);
            };
            C(ht, (bt) => {
              l(S).ties > 0 && bt(xr);
            });
          }
          var Lr = n(ht, 2);
          {
            var ta = (bt) => {
              var kt = yu();
              I(() => ga(kt, `width: ${l(S).losses / l(R) * 100}%`)), g(bt, kt);
            };
            C(Lr, (bt) => {
              l(S).losses > 0 && bt(ta);
            });
          }
          I(() => {
            m(gr, `${l(S).wins ?? ""}W · ${l(S).ties ?? ""}T · ${l(S).losses ?? ""}L (${l(R) ?? ""} tasks)`), Me(lr, "aria-label", `${l(S).wins ?? ""} wins, ${l(S).ties ?? ""} ties, ${l(S).losses ?? ""} losses`);
          }), g(_t, It);
        };
        C(Fa, (_t) => {
          l(R) > 0 && _t(vs);
        });
      }
      var us = n(Fa, 2);
      {
        var cs = (_t) => {
          var It = Su(), Wt = d(It), Nr = n(d(Wt));
          ba(Nr, 21, () => l(P), ([gr, lr]) => gr, (gr, lr) => {
            let Cr = /* @__PURE__ */ As(() => jn(l(lr), 2)), Ja = () => l(Cr)[0], ht = () => l(Cr)[1];
            var xr = ku(), Lr = d(xr), ta = d(Lr), bt = x(ta, !0), kt = n(Lr), Ba = d(kt), fs = x(Ba, !0), ra = n(kt), Ua = x(ra), _a = n(ra), ml = x(_a, !0), Va = n(_a), gl = x(Va, !0), xl = n(Va), ps = x(xl, !0), _s = n(xl), yl = d(_s);
            {
              var hs = (Qt) => {
                var Ar = Ue();
                I(() => m(Ar, `${ht().win_loss_tie.wins ?? ""}/${ht().win_loss_tie.losses ?? ""}/${ht().win_loss_tie.ties ?? ""}`)), g(Qt, Ar);
              }, bs = (Qt) => {
                var Ar = Ue("—");
                g(Qt, Ar);
              };
              C(yl, (Qt) => {
                ht().win_loss_tie ? Qt(hs) : Qt(bs, -1);
              });
            }
            I(
              (Qt, Ar, ms, wl) => {
                m(bt, Ja()), Ne(Ba, 1, `pill ${Qt ?? ""}`, "svelte-91ll7b"), m(fs, ht().status), m(Ua, `${ht().base_count ?? ""}/${ht().tuned_count ?? ""}`), m(ml, Ar), m(gl, ms), m(ps, wl);
              },
              [
                () => $(ht().status),
                () => wr(ht().strict_pass_pp_delta, " pp"),
                () => wr(ht().reasoning_delta),
                () => wr(ht().grounding_violation_pp_delta, " pp")
              ]
            ), g(gr, xr);
          }), g(_t, It);
        };
        C(us, (_t) => {
          l(P).length > 0 && _t(cs);
        });
      }
      I(
        (_t, It, Wt, Nr, gr, lr) => {
          Ne(D, 1, `pill ${l(_).decision === "GO" ? "good" : "bad"}`, "svelte-91ll7b"), m(Y, l(_).decision), Ne(H, 1, `pill ${l(_).gates.reasoning_gain ? "good" : "bad"}`, "svelte-91ll7b"), m(ve, `Reasoning Gain: ${l(_).gates.reasoning_gain ? "PASS" : "FAIL"}`), Ne(fe, 1, `pill ${l(_).gates.strict_pass_gain ? "good" : "bad"}`, "svelte-91ll7b"), m(rt, `Strict Pass: ${l(_).gates.strict_pass_gain ? "PASS" : "FAIL"}`), Ne(k, 1, `pill ${l(_).gates.no_control_regression ? "good" : "bad"}`, "svelte-91ll7b"), m(Q, `Control Holdout: ${l(_).gates.no_control_regression ? "PASS" : "FAIL"}`), Ne(ne, 1, `pill ${l(_).gates.no_grounding_regression ? "good" : "bad"}`, "svelte-91ll7b"), m(Je, `Grounding: ${l(_).gates.no_grounding_regression ? "PASS" : "FAIL"}`), Ne(je, 1, `pill ${l(_).gates.no_slice_regression ? "good" : "bad"}`, "svelte-91ll7b"), m(at, `Slices: ${l(_).gates.no_slice_regression ? "PASS" : "FAIL"}`), m(Le, _t), m(Tt, It), m($r, Wt), m(La, Nr), m(za, gr), m(bl, lr);
        },
        [
          () => wr(l(_).eval_strict_pass_pp_delta, " pp"),
          () => wr(l(_).eval_reasoning_delta),
          () => wr(l(_).eval_style_delta),
          () => wr(l(_).control_strict_pass_pp_delta, " pp"),
          () => wr(l(_).eval_grounding_violation_pp_delta, " pp"),
          () => wr(l(_).eval_escalation_pp_delta, " pp")
        ]
      ), g(J, De);
    };
    C(st, (J) => {
      l(_) && l(S) && J(et);
    });
  }
  var Ge = n(st, 2);
  {
    var nt = (J) => {
      var De = Eu(), Fe = n(d(De), 2), tt = d(Fe), D = n(d(tt));
      ba(D, 21, () => l(L), ([Y, me]) => Y, (Y, me) => {
        let Ve = /* @__PURE__ */ As(() => jn(l(me), 2)), V = () => l(Ve)[0], H = () => l(Ve)[1];
        var ve = Pu(), fe = d(ve), rt = d(fe), k = x(rt, !0), Q = n(fe), ne = x(Q, !0), Je = n(Q), je = x(Je), at = n(Je), Ke = x(at, !0), it = n(at), Pe = x(it, !0), Le = n(it), ot = x(Le, !0), pt = n(Le), Tt = x(pt), Ht = n(pt), Tr = x(Ht);
        I(
          ($r, Mr, pa, La, ea, Aa, za) => {
            m(k, V()), m(ne, H().count), m(je, `${H().strict_pass ?? ""}/${H().count ?? ""} (${$r ?? ""}%)`), m(Ke, Mr), m(Pe, pa), m(ot, La), m(Tt, `${ea ?? ""}%`), m(Tr, `${Aa ?? ""} / ${za ?? ""} ms`);
          },
          [
            () => H().strict_pass_pct.toFixed(1),
            () => H().mean_score.toFixed(1),
            () => H().mean_reasoning_score.toFixed(1),
            () => H().mean_style_score.toFixed(1),
            () => H().grounding_violation_pct.toFixed(1),
            () => H().latency_p50_ms.toFixed(0),
            () => H().latency_p95_ms.toFixed(0)
          ]
        ), g(Y, ve);
      }), g(J, De);
    };
    C(Ge, (J) => {
      l(L).length > 0 && J(nt);
    });
  }
  I(() => {
    Oe(G, "disabled", !l(j)), Oe(Qe, "disabled", !l(F));
  }), oe(xe, () => l(r), (J) => y(r, J)), oe(Ae, () => l(a), (J) => y(a, J)), oe(X, () => l(s), (J) => y(s, J)), Z("click", G, ee), oe(de, () => l(i), (J) => y(i, J)), oe(qe, () => l(o), (J) => y(o, J)), oe(be, () => l(u), (J) => y(u, J)), oe(Ce, () => l(p), (J) => y(p, J)), oe(ut, () => l(v), (J) => y(v, J)), oe(ft, () => l(f), (J) => y(f, J)), Z("click", Qe, T), g(e, W), ar();
}
Or(["click"]);
var Ou = /* @__PURE__ */ O('<div class="spark-wrap svelte-1p7ogni"><div class="spark-meta svelte-1p7ogni"><span class="k svelte-1p7ogni"> </span> <span class="nums svelte-1p7ogni"> <strong class="svelte-1p7ogni"> </strong> </span></div> <svg class="spark svelte-1p7ogni" preserveAspectRatio="none" role="img"><polyline fill="none" stroke="var(--md-accent)" stroke-width="2" vector-effect="non-scaling-stroke"></polyline></svg></div>');
const Tu = {
  hash: "svelte-1p7ogni",
  code: ".spark-wrap.svelte-1p7ogni {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:6px;padding:10px 12px;}.spark-meta.svelte-1p7ogni {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.k.svelte-1p7ogni {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.nums.svelte-1p7ogni {color:var(--md-muted);font-size:0.85rem;}.nums.svelte-1p7ogni strong:where(.svelte-1p7ogni) {color:var(--md-fg);font-weight:600;}.spark.svelte-1p7ogni {display:block;height:56px;width:100%;}"
};
function Mu(e, t) {
  rr(t, !0), mr(e, Tu);
  const r = 260, a = 56, s = 6, i = /* @__PURE__ */ he(() => {
    if (t.points.length === 0) return null;
    const f = Math.min(...t.points), v = Math.max(...t.points), c = v - f || 1, h = t.points.map((w, j) => {
      const F = t.points.length === 1 ? r / 2 : s + j / (t.points.length - 1) * (r - s * 2), _ = a - s - (w - f) / c * (a - s * 2);
      return `${F.toFixed(1)},${_.toFixed(1)}`;
    });
    return {
      first: t.points[0],
      last: t.points[t.points.length - 1],
      min: f,
      max: v,
      polyline: h.join(" ")
    };
  });
  var o = mn(), u = mt(o);
  {
    var p = (f) => {
      var v = Ou(), c = d(v), h = d(c), w = x(h), j = n(h, 2), F = d(j), _ = n(F), S = x(_, !0), R = n(_), P = n(c, 2);
      Me(P, "viewBox", "0 0 260 56");
      var L = x(P);
      I(
        ($, ee, T, W, N) => {
          m(w, `Worker Loss (${t.points.length ?? ""} pts)`), m(F, `start ${$ ?? ""} → latest `), m(S, ee), m(R, ` (min
        ${T ?? ""})`), Me(P, "aria-label", `Training loss sparkline from ${W ?? ""} to ${N ?? ""}`), Me(L, "points", l(i).polyline);
        },
        [
          () => l(i).first.toFixed(4),
          () => l(i).last.toFixed(4),
          () => l(i).min.toFixed(4),
          () => l(i).first.toFixed(4),
          () => l(i).last.toFixed(4)
        ]
      ), g(f, v);
    };
    C(u, (f) => {
      l(i) && f(p);
    });
  }
  g(e, o), ar();
}
const Nu = (e, t = Ms, r = Ms) => {
  var a = Iu(), s = mt(a);
  {
    var i = (v) => {
      var c = Cu(), h = d(c);
      Me(h, "aria-valuemin", 0), Me(h, "aria-valuemax", 100);
      var w = x(h), j = n(h, 2), F = d(j), _ = n(F);
      {
        var S = (R) => {
          var P = Ue();
          I(() => m(P, `(${t().progress.completed ?? ""}/${t().progress.total ?? ""})`)), g(R, P);
        };
        C(_, (R) => {
          var P, L;
          ((P = t().progress) == null ? void 0 : P.completed) != null && ((L = t().progress) == null ? void 0 : L.total) != null && R(S);
        });
      }
      I(() => {
        var R;
        Me(h, "aria-label", `${t().id ?? ""} progress`), Me(h, "aria-valuenow", r()), ga(w, `width: ${r() ?? ""}%`), m(F, `${((R = t().progress) == null ? void 0 : R.stage) ?? "" ?? ""} ${r() ?? ""}% `);
      }), g(v, c);
    }, o = (v) => {
      var c = Lu(), h = x(c, !0);
      I(() => m(h, t().progress.stage)), g(v, c);
    }, u = (v) => {
      var c = Au();
      g(v, c);
    };
    C(s, (v) => {
      var c;
      r() !== null ? v(i) : (c = t().progress) != null && c.stage ? v(o, 1) : v(u, -1);
    });
  }
  var p = n(s, 2);
  {
    var f = (v) => {
      var c = zu(), h = d(c);
      {
        var w = (R) => {
          var P = Ue();
          I((L) => m(P, `loss ${L ?? ""}`), [() => t().progress.loss.toFixed(4)]), g(R, P);
        };
        C(h, (R) => {
          var P;
          ((P = t().progress) == null ? void 0 : P.loss) != null && R(w);
        });
      }
      var j = n(h, 2);
      {
        var F = (R) => {
          var P = Ue("·");
          g(R, P);
        };
        C(j, (R) => {
          var P, L;
          ((P = t().progress) == null ? void 0 : P.loss) != null && ((L = t().progress) != null && L.message) && R(F);
        });
      }
      var _ = n(j, 2);
      {
        var S = (R) => {
          var P = Ue();
          I(() => m(P, t().progress.message)), g(R, P);
        };
        C(_, (R) => {
          var P;
          (P = t().progress) != null && P.message && R(S);
        });
      }
      g(v, c);
    };
    C(p, (v) => {
      var c, h;
      (((c = t().progress) == null ? void 0 : c.loss) != null || (h = t().progress) != null && h.message) && v(f);
    });
  }
  g(e, a);
};
var Cu = /* @__PURE__ */ O('<div class="prog svelte-66ywof"><div class="bar svelte-66ywof" role="progressbar"><div class="fill svelte-66ywof"></div></div> <span> <!></span></div>'), Lu = /* @__PURE__ */ O('<span class="muted svelte-66ywof"> </span>'), Au = /* @__PURE__ */ O('<span class="muted svelte-66ywof">—</span>'), zu = /* @__PURE__ */ O('<div class="muted svelte-66ywof"><!> <!> <!></div>'), Iu = /* @__PURE__ */ O("<!> <!>", 1), Gu = /* @__PURE__ */ O('<p class="muted svelte-66ywof">Loading distillation jobs…</p>'), Fu = /* @__PURE__ */ O('<p class="muted svelte-66ywof">No distillation jobs yet. Use <strong>Distill &amp; Data</strong> or run <code>mesh-distill distill</code>.</p>'), Bn = /* @__PURE__ */ O('<div class="detail svelte-66ywof"> </div>'), Un = /* @__PURE__ */ O('<button type="button" class="btn primary svelte-66ywof"> </button>'), Vn = /* @__PURE__ */ O('<button type="button" class="btn svelte-66ywof"> </button>'), Ju = /* @__PURE__ */ O('<button type="button" class="btn danger svelte-66ywof"> </button> <button type="button" class="btn svelte-66ywof">Keep</button>', 1), Bu = /* @__PURE__ */ O('<button type="button" class="btn svelte-66ywof">Delete</button>'), Uu = /* @__PURE__ */ O('<tr><td class="svelte-66ywof"><button type="button" class="link svelte-66ywof"> </button> <!> <!></td><td class="svelte-66ywof"><div> </div> <div class="muted svelte-66ywof"> </div></td><td class="svelte-66ywof"><span> </span></td><td class="svelte-66ywof"><!></td><td class="row-actions svelte-66ywof"><!> <!> <!> <button type="button" class="btn svelte-66ywof"> </button> <!></td></tr>'), Vu = /* @__PURE__ */ O('<div class="table-wrap svelte-66ywof"><table class="svelte-66ywof"><thead><tr><th class="svelte-66ywof">Job</th><th class="svelte-66ywof">Model &amp; Recipe</th><th class="svelte-66ywof">Phase</th><th class="svelte-66ywof">Progress</th><th class="svelte-66ywof">Actions</th></tr></thead><tbody></tbody></table></div>'), Hu = /* @__PURE__ */ O("· GGUF: <code> </code>", 1), Wu = /* @__PURE__ */ O("<li> </li>"), Qu = /* @__PURE__ */ O('<li class="step current svelte-66ywof"> </li>'), Ku = /* @__PURE__ */ O(`<div class="subcard svelte-66ywof"><h4 class="svelte-66ywof">Promote Job with Go/No-Go Reports</h4> <p class="muted svelte-66ywof">Provide Base and Tuned evaluation report JSON paths to run Go/No-Go verification and
          atomically promote this job's exported GGUF into the active slot.</p> <div class="inline-form svelte-66ywof"><label class="svelte-66ywof">Base report JSON (optional) <input placeholder="staging/eval-base.json" class="svelte-66ywof"/></label> <label class="svelte-66ywof">Tuned report JSON (optional) <input placeholder="staging/eval-tuned.json" class="svelte-66ywof"/></label> <label class="svelte-66ywof">Target slot dir (optional) <input placeholder="/var/lib/mesh-distill/slot" class="svelte-66ywof"/></label></div> <div class="row-actions svelte-66ywof"><button type="button" class="btn primary svelte-66ywof">Verify &amp; Promote Job</button></div></div>`), Yu = /* @__PURE__ */ O("· Gate: <strong> </strong>", 1), Zu = /* @__PURE__ */ O('<li class="svelte-66ywof"><span> </span> <strong> </strong> <span class="muted svelte-66ywof"> </span></li>'), Xu = /* @__PURE__ */ O('<p class="err-line svelte-66ywof"> </p>'), $u = /* @__PURE__ */ O('<div class="err-list svelte-66ywof"></div>'), ec = /* @__PURE__ */ O('<div class="subcard svelte-66ywof" aria-label="Bundle verification result"><div class="panel-hdr svelte-66ywof"><h4 class="svelte-66ywof">Bundle Integrity</h4> <span> </span></div> <p class="muted svelte-66ywof">Manifest: <code> </code> <!></p> <ul class="checks svelte-66ywof"></ul> <!></div>'), tc = /* @__PURE__ */ O('<pre class="logs svelte-66ywof"> </pre>'), rc = /* @__PURE__ */ O('<p class="muted svelte-66ywof"> </p>'), ac = /* @__PURE__ */ O('<p class="muted svelte-66ywof">No worker log lines recorded yet.</p>'), lc = /* @__PURE__ */ O('<h4 class="svelte-66ywof">Eval Server Log</h4> <pre class="logs svelte-66ywof"> </pre>', 1), sc = /* @__PURE__ */ O('<section class="panel svelte-66ywof"><div class="panel-hdr svelte-66ywof"><div><h3 class="svelte-66ywof"> </h3> <p class="muted svelte-66ywof">Output: <code> </code> <!></p></div> <div class="row-actions svelte-66ywof"><button type="button" class="btn svelte-66ywof">Verify Bundle</button> <!> <button type="button" class="btn svelte-66ywof">Close</button></div></div> <ol class="stepper svelte-66ywof" aria-label="Job lifecycle stages"><!> <!></ol> <!> <!> <!> <div class="log-controls svelte-66ywof"><label class="filter-label svelte-66ywof">Filter logs <input type="search" placeholder="Search worker or eval logs…" class="svelte-66ywof"/></label> <label class="tail-label svelte-66ywof">Tail lines <select class="svelte-66ywof"><option>80 lines</option><option>200 lines</option><option>500 lines</option></select></label></div> <!> <!></section>'), nc = /* @__PURE__ */ O('<section class="panel svelte-66ywof" aria-label="Distillation jobs"><!></section> <!>', 1);
const ic = {
  hash: "svelte-66ywof",
  code: `.panel.svelte-66ywof {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-66ywof {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel-hdr.svelte-66ywof h3:where(.svelte-66ywof),
  .panel.svelte-66ywof h4:where(.svelte-66ywof) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-66ywof,
  .detail.svelte-66ywof {color:var(--md-muted);font-size:0.85rem;margin:0;}.detail.svelte-66ywof {font-size:0.78rem;margin-top:2px;}.table-wrap.svelte-66ywof {overflow-x:auto;}table.svelte-66ywof {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-66ywof,
  td.svelte-66ywof {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;vertical-align:top;}th.svelte-66ywof {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}tr.selected.svelte-66ywof {background:var(--md-panel);}.link.svelte-66ywof {background:none;border:none;border-radius:var(--md-radius);color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.link.svelte-66ywof:focus-visible,
  .btn.svelte-66ywof:focus-visible,
  input.svelte-66ywof:focus-visible,
  select.svelte-66ywof:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-66ywof:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-66ywof {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-66ywof {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.prog.svelte-66ywof {display:grid;font-size:0.78rem;gap:4px;min-width:140px;}.bar.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-66ywof {background:var(--md-accent);height:100%;}.row-actions.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;}.stepper.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;}.step.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.step.done.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.step.current.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.subcard.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.inline-form.svelte-66ywof {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));}.log-controls.svelte-66ywof {display:flex;flex-wrap:wrap;gap:10px;}.filter-label.svelte-66ywof {flex:1;min-width:220px;}.tail-label.svelte-66ywof {min-width:130px;}label.svelte-66ywof {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-66ywof,
  select.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}.checks.svelte-66ywof {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.checks.svelte-66ywof li:where(.svelte-66ywof) {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:8px;}.err-list.svelte-66ywof {display:grid;gap:4px;}.err-line.svelte-66ywof {color:var(--md-bad);font-size:0.85rem;margin:0;}.logs.svelte-66ywof {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;max-height:280px;overflow:auto;padding:10px 12px;white-space:pre-wrap;}`
};
function oc(e, t) {
  rr(t, !0), mr(e, ic);
  const r = [
    { id: "planned", label: "Planned" },
    { id: "running_sft", label: "SFT" },
    { id: "running_dpo", label: "DPO" },
    { id: "exporting_gguf", label: "Export" },
    { id: "evaluating_gate", label: "Gate" },
    { id: "succeeded", label: "Succeeded" }
  ], a = /* @__PURE__ */ he(() => t.jobs.find((N) => N.id === t.selectedJobId) ?? null), s = /* @__PURE__ */ he(() => l(a) ? j(l(a).phase) : -1);
  let i = /* @__PURE__ */ E(""), o = /* @__PURE__ */ E(!1), u = /* @__PURE__ */ E(null), p = /* @__PURE__ */ E(""), f = /* @__PURE__ */ E(""), v = /* @__PURE__ */ E("");
  const c = /* @__PURE__ */ he(() => t.jobLogs ? Jv(t.jobLogs.worker_log_tail) : []), h = /* @__PURE__ */ he(() => {
    var le;
    const N = ((le = t.jobLogs) == null ? void 0 : le.worker_log_tail) ?? [], A = l(i).trim().toLowerCase();
    return A ? N.filter((te) => te.toLowerCase().includes(A)) : N;
  }), w = /* @__PURE__ */ he(() => {
    var le;
    const N = ((le = t.jobLogs) == null ? void 0 : le.eval_server_log_tail) ?? [], A = l(i).trim().toLowerCase();
    return A ? N.filter((te) => te.toLowerCase().includes(A)) : N;
  });
  function j(N) {
    return r.findIndex((A) => A.id === N);
  }
  function F(N) {
    var A;
    if ((A = N.spec.post_train) != null && A.promote) {
      t.onPromoteJob({ job_id: N.id });
      return;
    }
    t.selectedJobId !== N.id && t.onSelectJob(N.id), y(o, !0);
  }
  function _(N) {
    const A = l(p).trim(), le = l(f).trim(), te = l(v).trim();
    t.onPromoteJob({
      job_id: N,
      ...A ? { base_report_path: A } : {},
      ...le ? { tuned_report_path: le } : {},
      ...te ? { slot_dir: te } : {}
    });
  }
  var S = nc(), R = mt(S), P = d(R);
  {
    var L = (N) => {
      var A = Gu();
      g(N, A);
    }, $ = (N) => {
      var A = Fu();
      g(N, A);
    }, ee = (N) => {
      var A = Vu(), le = d(A), te = n(d(le));
      ba(te, 21, () => t.jobs, (xe) => xe.id, (xe, U) => {
        var Ae = Uu(), Te = d(Ae), X = d(Te), q = x(X, !0), G = n(X, 2);
        {
          var re = (D) => {
            var Y = Bn(), me = x(Y, !0);
            I(() => m(me, l(U).last_detail)), g(D, Y);
          };
          C(G, (D) => {
            l(U).last_detail && D(re);
          });
        }
        var pe = n(G, 2);
        {
          var z = (D) => {
            var Y = Bn(), me = x(Y);
            I(() => m(me, `Preempted ${l(U).preempt_count ?? ""}×`)), g(D, Y);
          };
          C(pe, (D) => {
            l(U).preempt_count > 0 && D(z);
          });
        }
        var B = n(Te), de = d(B), we = x(de, !0), qe = n(de, 2), ie = x(qe), be = n(B), ce = d(be), _e = x(ce, !0), Ce = n(be), Xe = d(Ce);
        {
          let D = /* @__PURE__ */ he(() => Fv(l(U).progress));
          Nu(Xe, () => l(U), () => l(D));
        }
        var ut = n(Ce), $e = d(ut);
        {
          var ft = (D) => {
            var Y = Un(), me = x(Y, !0);
            I(() => {
              Oe(Y, "disabled", t.busyOp !== null), m(me, t.busyJobId === l(U).id && t.busyOp === "Run job" ? "Starting…" : l(U).phase === "preempted" ? "Resume" : "Run");
            }), Z("click", Y, () => t.onRunJob(l(U).id)), g(D, Y);
          }, wt = /* @__PURE__ */ he(() => Av(l(U).phase));
          C($e, (D) => {
            l(wt) && D(ft);
          });
        }
        var Qe = n($e, 2);
        {
          var se = (D) => {
            var Y = Vn(), me = x(Y, !0);
            I(() => {
              Oe(Y, "disabled", t.busyOp !== null), m(me, t.busyJobId === l(U).id && t.busyOp === "Cancel job" ? "Cancelling…" : "Cancel");
            }), Z("click", Y, () => t.onCancelJob(l(U).id)), g(D, Y);
          }, Re = /* @__PURE__ */ he(() => zv(l(U).phase));
          C(Qe, (D) => {
            l(Re) && D(se);
          });
        }
        var st = n(Qe, 2);
        {
          var et = (D) => {
            var Y = Un(), me = x(Y, !0);
            I(() => {
              Oe(Y, "disabled", t.busyOp !== null), m(me, t.busyJobId === l(U).id && t.busyOp === "Promote job" ? "Promoting…" : "Promote");
            }), Z("click", Y, () => F(l(U))), g(D, Y);
          }, Ge = /* @__PURE__ */ he(() => Ds(l(U).phase));
          C(st, (D) => {
            l(Ge) && D(et);
          });
        }
        var nt = n(st, 2), J = x(nt, !0), De = n(nt, 2);
        {
          var Fe = (D) => {
            var Y = mn(), me = mt(Y);
            {
              var Ve = (H) => {
                var ve = Ju(), fe = mt(ve), rt = x(fe, !0), k = n(fe, 2);
                I(() => {
                  Oe(fe, "disabled", t.busyOp !== null), m(rt, t.busyJobId === l(U).id && t.busyOp === "Delete job" ? "Deleting…" : "Confirm Delete"), Oe(k, "disabled", t.busyOp !== null);
                }), Z("click", fe, () => {
                  y(u, null), t.onDeleteJob(l(U).id);
                }), Z("click", k, () => y(u, null)), g(H, ve);
              }, V = (H) => {
                var ve = Bu();
                I(() => Oe(ve, "disabled", t.busyOp !== null)), Z("click", ve, () => y(u, Et(l(U).id))), g(H, ve);
              };
              C(me, (H) => {
                l(u) === l(U).id ? H(Ve) : H(V, -1);
              });
            }
            g(D, Y);
          }, tt = /* @__PURE__ */ he(() => Iv(l(U).phase));
          C(De, (D) => {
            l(tt) && D(Fe);
          });
        }
        I(
          (D, Y, me) => {
            Ne(Ae, 1, gn(t.selectedJobId === l(U).id ? "selected" : ""), "svelte-66ywof"), Me(X, "aria-expanded", t.selectedJobId === l(U).id), m(q, l(U).id), m(we, l(U).spec.base_model), m(ie, `${D ?? ""} · ${l(U).spec.quant_type ?? ""}`), Ne(ce, 1, `pill ${Y ?? ""}`, "svelte-66ywof"), m(_e, me), m(J, t.selectedJobId === l(U).id ? "Hide Inspector" : "Inspect");
          },
          [
            () => Gv(l(U).spec),
            () => Lv(l(U).phase),
            () => Jn(l(U).phase)
          ]
        ), Z("click", X, () => {
          y(o, !1), t.onSelectJob(l(U).id);
        }), Z("click", nt, () => {
          y(o, !1), t.onSelectJob(l(U).id);
        }), g(xe, Ae);
      }), g(N, A);
    };
    C(P, (N) => {
      t.loading && t.jobs.length === 0 ? N(L) : t.jobs.length === 0 ? N($, 1) : N(ee, -1);
    });
  }
  var T = n(R, 2);
  {
    var W = (N) => {
      var A = sc(), le = d(A), te = d(le), xe = d(te), U = x(xe), Ae = n(xe, 2), Te = n(d(Ae)), X = x(Te, !0), q = n(Te, 2);
      {
        var G = (V) => {
          var H = Hu(), ve = n(mt(H)), fe = x(ve, !0);
          I(() => m(fe, l(a).promoted_gguf_path)), g(V, H);
        };
        C(q, (V) => {
          l(a).promoted_gguf_path && V(G);
        });
      }
      var re = n(te, 2), pe = d(re), z = n(pe, 2);
      {
        var B = (V) => {
          var H = Vn(), ve = x(H, !0);
          I(() => m(ve, l(o) ? "Hide Promote Options" : "Promote with Reports…")), Z("click", H, () => y(o, !l(o))), g(V, H);
        }, de = /* @__PURE__ */ he(() => Ds(l(a).phase));
        C(z, (V) => {
          l(de) && V(B);
        });
      }
      var we = n(z, 2), qe = n(le, 2), ie = d(qe);
      ba(ie, 19, () => r, (V) => V.id, (V, H, ve) => {
        var fe = Wu(), rt = x(fe, !0);
        I(() => {
          Ne(
            fe,
            1,
            `step ${l(s) === l(ve) ? "current" : l(s) > l(ve) ? "done" : ""}`,
            "svelte-66ywof"
          ), Me(fe, "aria-current", l(s) === l(ve) ? "step" : void 0), m(rt, l(H).label);
        }), g(V, fe);
      });
      var be = n(ie, 2);
      {
        var ce = (V) => {
          var H = Qu(), ve = x(H, !0);
          I((fe) => m(ve, fe), [() => Jn(l(a).phase)]), g(V, H);
        };
        C(be, (V) => {
          l(s) === -1 && V(ce);
        });
      }
      var _e = n(qe, 2);
      {
        var Ce = (V) => {
          var H = Ku(), ve = n(d(H), 4), fe = d(ve), rt = n(d(fe)), k = n(fe, 2), Q = n(d(k)), ne = n(k, 2), Je = n(d(ne)), je = n(ve, 2), at = x(je);
          I(() => Oe(at, "disabled", t.busyOp !== null)), oe(rt, () => l(p), (Ke) => y(p, Ke)), oe(Q, () => l(f), (Ke) => y(f, Ke)), oe(Je, () => l(v), (Ke) => y(v, Ke)), Z("click", at, () => _(l(a).id)), g(V, H);
        }, Xe = /* @__PURE__ */ he(() => l(o) && Ds(l(a).phase));
        C(_e, (V) => {
          l(Xe) && V(Ce);
        });
      }
      var ut = n(_e, 2);
      {
        var $e = (V) => {
          var H = ec(), ve = d(H), fe = n(d(ve), 2), rt = x(fe, !0), k = n(ve, 2), Q = n(d(k)), ne = x(Q, !0), Je = n(Q, 2);
          {
            var je = (Pe) => {
              var Le = Yu(), ot = n(mt(Le)), pt = x(ot, !0);
              I(() => m(pt, t.bundleReport.gate_decision)), g(Pe, Le);
            };
            C(Je, (Pe) => {
              t.bundleReport.gate_decision && Pe(je);
            });
          }
          var at = n(k, 2);
          ba(at, 21, () => t.bundleReport.checks, (Pe) => Pe.name, (Pe, Le) => {
            var ot = Zu(), pt = d(ot), Tt = x(pt, !0), Ht = n(pt, 2), Tr = x(Ht, !0), $r = n(Ht, 2), Mr = x($r, !0);
            I(() => {
              Ne(pt, 1, `pill ${l(Le).passed ? "good" : "bad"}`, "svelte-66ywof"), m(Tt, l(Le).passed ? "PASS" : "FAIL"), m(Tr, l(Le).name), m(Mr, l(Le).detail);
            }), g(Pe, ot);
          });
          var Ke = n(at, 2);
          {
            var it = (Pe) => {
              var Le = $u();
              ba(Le, 20, () => t.bundleReport.errors, (ot) => ot, (ot, pt) => {
                var Tt = Xu(), Ht = x(Tt, !0);
                I(() => m(Ht, pt)), g(ot, Tt);
              }), g(Pe, Le);
            };
            C(Ke, (Pe) => {
              t.bundleReport.errors.length > 0 && Pe(it);
            });
          }
          I(
            (Pe) => {
              Ne(
                fe,
                1,
                `pill ${t.bundleReport.status === "verified" ? "good" : t.bundleReport.status === "incomplete" ? "warn" : "bad"}`,
                "svelte-66ywof"
              ), m(rt, Pe), m(ne, t.bundleReport.manifest_path);
            },
            [() => t.bundleReport.status.toUpperCase()]
          ), g(V, H);
        };
        C(ut, (V) => {
          t.bundleReport && t.bundleReport.bundle_dir === l(a).spec.output_dir && V($e);
        });
      }
      var ft = n(ut, 2);
      {
        var wt = (V) => {
          Mu(V, {
            get points() {
              return l(c);
            }
          });
        };
        C(ft, (V) => {
          l(c).length >= 2 && V(wt);
        });
      }
      var Qe = n(ft, 2), se = d(Qe), Re = n(d(se)), st = n(se, 2), et = n(d(st)), Ge = d(et);
      Ge.value = Ge.__value = 80;
      var nt = n(Ge);
      nt.value = nt.__value = 200;
      var J = n(nt);
      J.value = J.__value = 500;
      var De;
      Er(et);
      var Fe = n(Qe, 2);
      {
        var tt = (V) => {
          var H = tc(), ve = x(H, !0);
          I((fe) => m(ve, fe), [() => l(h).join(`
`)]), g(V, H);
        }, D = (V) => {
          var H = rc(), ve = x(H);
          I(() => m(ve, `No worker log lines match "${l(i) ?? ""}".`)), g(V, H);
        }, Y = (V) => {
          var H = ac();
          g(V, H);
        };
        C(Fe, (V) => {
          l(h).length > 0 ? V(tt) : t.jobLogs && t.jobLogs.worker_log_tail.length > 0 ? V(D, 1) : V(Y, -1);
        });
      }
      var me = n(Fe, 2);
      {
        var Ve = (V) => {
          var H = lc(), ve = n(mt(H), 2), fe = x(ve, !0);
          I((rt) => m(fe, rt), [() => l(w).join(`
`)]), g(V, H);
        };
        C(me, (V) => {
          l(w).length > 0 && V(Ve);
        });
      }
      I(() => {
        Me(A, "aria-label", `Job inspector for ${l(a).id ?? ""}`), m(U, `Inspector · ${l(a).id ?? ""}`), m(X, l(a).spec.output_dir), Oe(pe, "disabled", t.busyOp !== null), De !== (De = t.logLines) && (et.value = (et.__value = De) ?? "", xn(et, De));
      }), Z("click", pe, () => t.onVerifyBundle(l(a).spec.output_dir)), Z("click", we, () => t.onSelectJob(l(a).id)), oe(Re, () => l(i), (V) => y(i, V)), Z("change", et, (V) => t.onChangeLogLines(Number(V.currentTarget.value))), g(N, A);
    };
    C(T, (N) => {
      l(a) && N(W);
    });
  }
  g(e, S), ar();
}
Or(["click", "change"]);
var dc = /* @__PURE__ */ O('<p class="muted svelte-1hqtlak"><code> </code></p>'), vc = /* @__PURE__ */ O('<button type="button" class="btn svelte-1hqtlak">Rollback to Previous</button>'), uc = /* @__PURE__ */ O('<span class="pill good svelte-1hqtlak">Present</span>'), cc = /* @__PURE__ */ O('<span class="pill bad svelte-1hqtlak">Missing on Disk</span>'), fc = /* @__PURE__ */ O('<span class="pill good svelte-1hqtlak">Verified</span>'), pc = /* @__PURE__ */ O('<span class="pill bad svelte-1hqtlak">Digest Mismatch</span>'), _c = /* @__PURE__ */ O('<span class="pill svelte-1hqtlak">Unchecked</span>'), hc = /* @__PURE__ */ O('<span class="muted svelte-1hqtlak">(file not on disk)</span>'), bc = /* @__PURE__ */ O("<code> </code> <!>", 1), mc = /* @__PURE__ */ O('<span class="muted svelte-1hqtlak">None recorded</span>'), gc = /* @__PURE__ */ O('<dl class="kv svelte-1hqtlak"><dt class="svelte-1hqtlak">Active GGUF</dt> <dd class="inline-meta svelte-1hqtlak"><code> </code> <!></dd> <dt class="svelte-1hqtlak">Size</dt> <dd class="svelte-1hqtlak"> </dd> <dt class="svelte-1hqtlak">SHA-256</dt> <dd class="inline-meta svelte-1hqtlak"><code> </code> <!></dd> <dt class="svelte-1hqtlak">Rollback Target</dt> <dd class="svelte-1hqtlak"><!></dd></dl>'), xc = /* @__PURE__ */ O(`<p class="muted svelte-1hqtlak">No promoted model in <code> </code> yet. Promote a verified
        job that passes the Go/No-Go gate to activate it here.</p>`), yc = /* @__PURE__ */ O('<dl class="kv svelte-1hqtlak"><dt class="svelte-1hqtlak">Fused SafeTensors</dt> <dd class="svelte-1hqtlak"><code> </code></dd> <dt class="svelte-1hqtlak">BF16 GGUF</dt> <dd class="svelte-1hqtlak"><code> </code></dd> <dt class="svelte-1hqtlak">Quantized GGUF</dt> <dd class="svelte-1hqtlak"><code> </code></dd></dl> <pre class="cmd svelte-1hqtlak"> </pre>', 1), wc = /* @__PURE__ */ O(`<div class="stack svelte-1hqtlak"><section class="panel svelte-1hqtlak" aria-label="Promoted model slot"><div class="panel-hdr svelte-1hqtlak"><div><h3 class="svelte-1hqtlak">Promoted Model Slot</h3> <!></div> <!></div> <!></section> <section class="panel svelte-1hqtlak" aria-label="GGUF export plan preview"><h3 class="svelte-1hqtlak">GGUF Export Plan Preview</h3> <p class="muted svelte-1hqtlak">Inspect the exact SafeTensors → BF16 GGUF → quantized GGUF paths and commands without
      modifying disk.</p> <div class="field-row svelte-1hqtlak"><label class="svelte-1hqtlak">Base model <input class="svelte-1hqtlak"/></label> <label class="svelte-1hqtlak">Adapter directory <input class="svelte-1hqtlak"/></label> <label class="svelte-1hqtlak">Work directory <input class="svelte-1hqtlak"/></label> <label class="svelte-1hqtlak">Quant type <input placeholder="Q4_K_M" class="svelte-1hqtlak"/></label></div> <div class="row-actions svelte-1hqtlak"><button type="button" class="btn primary svelte-1hqtlak">Preview Export Plan</button></div> <!></section></div>`);
const kc = {
  hash: "svelte-1hqtlak",
  code: `.stack.svelte-1hqtlak {display:grid;gap:14px;}.panel.svelte-1hqtlak {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hqtlak {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel.svelte-1hqtlak h3:where(.svelte-1hqtlak) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-1hqtlak {color:var(--md-muted);font-size:0.85rem;margin:0;}.kv.svelte-1hqtlak {display:grid;gap:10px 16px;grid-template-columns:minmax(130px, auto) 1fr;margin:0;}.kv.svelte-1hqtlak dt:where(.svelte-1hqtlak) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1hqtlak dd:where(.svelte-1hqtlak) {font-size:0.9rem;margin:0;word-break:break-all;}.inline-meta.svelte-1hqtlak,
  .row-actions.svelte-1hqtlak {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.field-row.svelte-1hqtlak {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hqtlak {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hqtlak:focus-visible,
  .btn.svelte-1hqtlak:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hqtlak {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hqtlak:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hqtlak {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hqtlak {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-1hqtlak {border-color:var(--md-bad);color:var(--md-bad);}.cmd.svelte-1hqtlak {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;white-space:pre-wrap;}`
};
function Sc(e, t) {
  rr(t, !0), mr(e, kc);
  let r = /* @__PURE__ */ E("Qwen/Qwen3-4B"), a = /* @__PURE__ */ E("staging/job-run/adapter"), s = /* @__PURE__ */ E("staging/job-run/export"), i = /* @__PURE__ */ E("Q4_K_M");
  const o = /* @__PURE__ */ he(() => t.busyOp === null && l(r).trim().length > 0 && l(a).trim().length > 0 && l(s).trim().length > 0);
  function u() {
    t.onPreviewExportPlan(Yv({
      baseModel: l(r),
      adapterDir: l(a),
      workDir: l(s),
      quantType: l(i)
    }));
  }
  var p = wc(), f = d(p), v = d(f), c = d(v), h = n(d(c), 2);
  {
    var w = (X) => {
      var q = dc(), G = d(q), re = x(G, !0);
      I(() => m(re, t.slot.slot_dir)), g(X, q);
    };
    C(h, (X) => {
      var q;
      (q = t.slot) != null && q.slot_dir && X(w);
    });
  }
  var j = n(c, 2);
  {
    var F = (X) => {
      var q = vc();
      I(() => Oe(q, "disabled", t.busyOp !== null)), Z("click", q, function(...G) {
        var re;
        (re = t.onRollback) == null || re.apply(this, G);
      }), g(X, q);
    };
    C(j, (X) => {
      var q;
      (q = t.slot) != null && q.rollback_available && X(F);
    });
  }
  var _ = n(v, 2);
  {
    var S = (X) => {
      var q = gc(), G = n(d(q), 2), re = d(G), pe = x(re, !0), z = n(re, 2);
      {
        var B = (se) => {
          var Re = uc();
          g(se, Re);
        }, de = (se) => {
          var Re = cc();
          g(se, Re);
        };
        C(z, (se) => {
          t.slot.active_file_exists ? se(B) : se(de, -1);
        });
      }
      var we = n(G, 4), qe = x(we, !0), ie = n(we, 4), be = d(ie), ce = x(be, !0), _e = n(be, 2);
      {
        var Ce = (se) => {
          var Re = fc();
          g(se, Re);
        }, Xe = (se) => {
          var Re = pc();
          g(se, Re);
        }, ut = (se) => {
          var Re = _c();
          g(se, Re);
        };
        C(_e, (se) => {
          t.slot.active_sha256_verified === !0 ? se(Ce) : t.slot.active_sha256_verified === !1 ? se(Xe, 1) : se(ut, -1);
        });
      }
      var $e = n(ie, 4), ft = d($e);
      {
        var wt = (se) => {
          var Re = bc(), st = mt(Re), et = x(st, !0), Ge = n(st, 2);
          {
            var nt = (J) => {
              var De = hc();
              g(J, De);
            };
            C(Ge, (J) => {
              t.slot.rollback_available || J(nt);
            });
          }
          I(() => m(et, t.slot.previous_gguf)), g(se, Re);
        }, Qe = (se) => {
          var Re = mc();
          g(se, Re);
        };
        C(ft, (se) => {
          t.slot.previous_gguf ? se(wt) : se(Qe, -1);
        });
      }
      I(
        (se) => {
          m(pe, t.slot.active_gguf ?? "—"), m(qe, se), m(ce, t.slot.active_sha256 ?? "—");
        },
        [() => yn(t.slot.active_file_bytes)]
      ), g(X, q);
    }, R = (X) => {
      var q = xc(), G = n(d(q)), re = x(G, !0);
      I(() => {
        var pe;
        return m(re, ((pe = t.slot) == null ? void 0 : pe.slot_dir) ?? "default slot");
      }), g(X, q);
    };
    C(_, (X) => {
      var q;
      (q = t.slot) != null && q.has_active ? X(S) : X(R, -1);
    });
  }
  var P = n(f, 2), L = n(d(P), 4), $ = d(L), ee = n(d($)), T = n($, 2), W = n(d(T)), N = n(T, 2), A = n(d(N)), le = n(N, 2), te = n(d(le)), xe = n(L, 2), U = x(xe), Ae = n(xe, 2);
  {
    var Te = (X) => {
      var q = yc(), G = mt(q), re = n(d(G), 2), pe = d(re), z = x(pe, !0), B = n(re, 4), de = d(B), we = x(de, !0), qe = n(B, 4), ie = d(qe), be = x(ie, !0), ce = n(G, 2), _e = x(ce);
      I(
        (Ce, Xe, ut) => {
          m(z, t.exportPlan.fused_safetensors_dir), m(we, t.exportPlan.bf16_gguf), m(be, t.exportPlan.quant_gguf), m(_e, `${Ce ?? ""}
${Xe ?? ""}
${ut ?? ""}`);
        },
        [
          () => t.exportPlan.convert_cmd.join(" "),
          () => t.exportPlan.quantize_cmd.join(" "),
          () => t.exportPlan.serve_verify_cmd.join(" ")
        ]
      ), g(X, q);
    };
    C(Ae, (X) => {
      t.exportPlan && X(Te);
    });
  }
  I(() => Oe(U, "disabled", !l(o))), oe(ee, () => l(r), (X) => y(r, X)), oe(W, () => l(a), (X) => y(a, X)), oe(A, () => l(s), (X) => y(s, X)), oe(te, () => l(i), (X) => y(i, X)), Z("click", U, u), g(e, p), ar();
}
Or(["click"]);
var jc = /* @__PURE__ */ O('<div class="item svelte-jm17rt"><div class="item-body svelte-jm17rt"><strong class="svelte-jm17rt">Enable idle-GPU inference observation</strong> <p class="svelte-jm17rt">In <code>~/.mesh-llm/config.toml</code>, add or update <code></code> under your existing <code>[[plugin]]</code> entry for <code> </code> (or add the full stanza below if none exists), then restart:</p> <pre class="snippet svelte-jm17rt"> </pre></div> <div class="btn-group svelte-jm17rt"><button type="button" class="btn svelte-jm17rt">Copy Line</button> <button type="button" class="btn svelte-jm17rt">Copy Stanza</button></div></div>'), Pc = /* @__PURE__ */ O(`<div class="item svelte-jm17rt"><div class="item-body svelte-jm17rt"><strong class="svelte-jm17rt">Install isolated Python training worker</strong> <p class="svelte-jm17rt">Missing packages: <code> </code>.
              Bootstrap the managed worker venv with:</p> <pre class="snippet svelte-jm17rt"></pre></div> <button type="button" class="btn svelte-jm17rt">Copy Command</button></div>`), Ec = /* @__PURE__ */ O('<section class="checklist svelte-jm17rt" aria-label="Setup checklist"><div class="checklist-hdr svelte-jm17rt"><h3 class="svelte-jm17rt">Setup Checklist</h3> <span class="sub svelte-jm17rt">Complete these items before starting local GPU training.</span></div> <div class="items svelte-jm17rt"><!> <!></div></section>');
const qc = {
  hash: "svelte-jm17rt",
  code: ".checklist.svelte-jm17rt {background:var(--md-panel-strong);border:1px solid var(--md-warn);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.checklist-hdr.svelte-jm17rt {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px 12px;}.checklist-hdr.svelte-jm17rt h3:where(.svelte-jm17rt) {color:var(--md-warn);font-size:1rem;font-weight:600;margin:0;}.sub.svelte-jm17rt {color:var(--md-muted);font-size:0.85rem;}.items.svelte-jm17rt {display:grid;gap:12px;}.item.svelte-jm17rt {align-items:flex-start;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-top:12px;}.item-body.svelte-jm17rt {display:grid;flex:1;gap:6px;min-width:240px;}.item-body.svelte-jm17rt strong:where(.svelte-jm17rt) {font-size:0.9rem;}.item-body.svelte-jm17rt p:where(.svelte-jm17rt) {color:var(--md-muted);font-size:0.85rem;margin:0;}.snippet.svelte-jm17rt {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;}.btn-group.svelte-jm17rt {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-jm17rt {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-jm17rt:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
function Rc(e, t) {
  rr(t, !0), mr(e, qc);
  const r = /* @__PURE__ */ he(() => t.status ? no(t.status.supervisor).needsGrant : !1), a = /* @__PURE__ */ he(() => {
    var h;
    return ((h = t.preflight) == null ? void 0 : h.worker_deps.missing_deps) ?? [];
  }), s = /* @__PURE__ */ he(() => t.preflight !== null && !t.preflight.worker_deps.ready_to_train), i = /* @__PURE__ */ he(() => {
    var h;
    return ((h = t.status) == null ? void 0 : h.plugin_name) ?? "mesh-distill";
  }), o = "allow_inference_observation = true", u = /* @__PURE__ */ he(() => `[[plugin]]
name = "${l(i)}"
${o}`), p = "mesh-distill setup-worker";
  var f = mn(), v = mt(f);
  {
    var c = (h) => {
      var w = Ec(), j = n(d(w), 2), F = d(j);
      {
        var _ = (P) => {
          var L = jc(), $ = d(L), ee = n(d($), 2), T = n(d(ee), 3);
          T.textContent = "allow_inference_observation = true";
          var W = n(T, 4), N = x(W, !0), A = n(ee, 2), le = x(A, !0), te = n($, 2), xe = d(te), U = n(xe, 2);
          I(() => {
            m(N, l(i)), m(le, l(u));
          }), Z("click", xe, () => t.onCopy("Observation setting", o)), Z("click", U, () => t.onCopy("Full TOML stanza", l(u))), g(P, L);
        };
        C(F, (P) => {
          l(r) && P(_);
        });
      }
      var S = n(F, 2);
      {
        var R = (P) => {
          var L = Pc(), $ = d(L), ee = n(d($), 2), T = n(d(ee)), W = x(T, !0), N = n(ee, 2);
          N.textContent = "mesh-distill setup-worker";
          var A = n($, 2);
          I((le) => m(W, le), [
            () => l(a).join(", ") || "training dependencies"
          ]), Z("click", A, () => t.onCopy("Setup command", p)), g(P, L);
        };
        C(S, (P) => {
          l(s) && P(R);
        });
      }
      g(h, w);
    };
    C(v, (h) => {
      (l(r) || l(s)) && h(c);
    });
  }
  g(e, f), ar();
}
Or(["click"]);
var Hn = /* @__PURE__ */ O("<span> </span>"), Dc = /* @__PURE__ */ O('· Job: <code class="svelte-197eovd"> </code>', 1), Oc = /* @__PURE__ */ O(" <!>", 1), Tc = /* @__PURE__ */ O(" <!> <!> <!> <!>", 1), Mc = /* @__PURE__ */ O("<!> <!>", 1), Nc = /* @__PURE__ */ O('<section class="stats svelte-197eovd" aria-label="System overview"><div class="stat svelte-197eovd"><span class="k svelte-197eovd">Supervisor</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div> <div class="stat svelte-197eovd"><span class="k svelte-197eovd">Compute &amp; Storage</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div> <div class="stat svelte-197eovd"><span class="k svelte-197eovd">Toolchain &amp; Worker</span> <span class="v svelte-197eovd"><!></span> <span class="hint svelte-197eovd"><!></span></div></section>');
const Cc = {
  hash: "svelte-197eovd",
  code: ".stats.svelte-197eovd {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.stat.svelte-197eovd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-197eovd {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.v.svelte-197eovd {font-size:1rem;font-weight:600;}.hint.svelte-197eovd {color:var(--md-muted);font-size:0.85rem;line-height:1.4;}code.svelte-197eovd {color:var(--md-fg);font-size:0.85rem;}.pill.svelte-197eovd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-197eovd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-197eovd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-197eovd {border-color:var(--md-bad);color:var(--md-bad);}"
};
function Lc(e, t) {
  rr(t, !0), mr(e, Cc);
  const r = /* @__PURE__ */ he(() => t.status ? no(t.status.supervisor) : null), a = /* @__PURE__ */ he(() => {
    var q, G;
    return ((G = (q = t.preflight) == null ? void 0 : q.gpus) == null ? void 0 : G[0]) ?? null;
  }), s = /* @__PURE__ */ he(() => t.preflight ? t.preflight.skippy_quantize_found ? "skippy-quantize" : t.preflight.llama_quantize_found ? "llama-quantize" : "no quantizer" : null);
  var i = Nc(), o = d(i), u = n(d(o), 2), p = d(u);
  {
    var f = (q) => {
      var G = Hn(), re = x(G, !0);
      I(() => {
        Ne(G, 1, `pill ${l(r).tone ?? ""}`, "svelte-197eovd"), m(re, l(r).pillLabel);
      }), g(q, G);
    }, v = (q) => {
      var G = Ue("—");
      g(q, G);
    };
    C(p, (q) => {
      l(r) ? q(f) : q(v, -1);
    });
  }
  var c = n(u, 2), h = d(c);
  {
    var w = (q) => {
      var G = Oc(), re = mt(G), pe = n(re);
      {
        var z = (B) => {
          var de = Dc(), we = n(mt(de)), qe = x(we, !0);
          I(() => m(qe, t.status.supervisor.active_job_id)), g(B, de);
        };
        C(pe, (B) => {
          t.status.supervisor.active_job_id && B(z);
        });
      }
      I(() => m(re, `Preemptions: ${t.status.supervisor.preemptions_total ?? ""}
        · Active inferences: ${t.status.supervisor.active_inference_count ?? ""} `)), g(q, G);
    }, j = (q) => {
      var G = Ue("Waiting for supervisor status…");
      g(q, G);
    };
    C(h, (q) => {
      t.status ? q(w) : q(j, -1);
    });
  }
  var F = n(o, 2), _ = n(d(F), 2), S = d(_);
  {
    var R = (q) => {
      var G = Ue();
      I(() => m(G, l(a).name)), g(q, G);
    }, P = (q) => {
      var G = Ue();
      I(() => m(G, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""}`)), g(q, G);
    }, L = (q) => {
      var G = Ue("—");
      g(q, G);
    };
    C(S, (q) => {
      l(a) ? q(R) : t.preflight ? q(P, 1) : q(L, -1);
    });
  }
  var $ = n(_, 2), ee = d($);
  {
    var T = (q) => {
      var G = Tc(), re = mt(G), pe = n(re);
      {
        var z = (ce) => {
          var _e = Ue();
          I((Ce) => m(_e, `· Disk: ${Ce ?? ""} free`), [() => Os(t.preflight.free_disk_mib)]), g(ce, _e);
        };
        C(pe, (ce) => {
          t.preflight.free_disk_mib != null && ce(z);
        });
      }
      var B = n(pe, 2);
      {
        var de = (ce) => {
          var _e = Ue();
          I((Ce) => m(_e, `· VRAM: ${Ce ?? ""} free`), [() => Os(l(a).vram_free_mib)]), g(ce, _e);
        };
        C(B, (ce) => {
          var _e;
          ((_e = l(a)) == null ? void 0 : _e.vram_free_mib) != null && ce(de);
        });
      }
      var we = n(B, 2);
      {
        var qe = (ce) => {
          var _e = Ue();
          I(() => m(_e, `· ${t.preflight.max_temp_celsius ?? ""}°C`)), g(ce, _e);
        };
        C(we, (ce) => {
          t.preflight.max_temp_celsius != null && ce(qe);
        });
      }
      var ie = n(we, 2);
      {
        var be = (ce) => {
          var _e = Ue();
          I((Ce) => m(_e, `· ${Ce ?? ""} W`), [() => (t.preflight.board_power_mw / 1e3).toFixed(1)]), g(ce, _e);
        };
        C(ie, (ce) => {
          t.preflight.board_power_mw != null && ce(be);
        });
      }
      I((ce) => m(re, `RAM: ${ce ?? ""} free `), [() => Os(t.preflight.mem_available_mib)]), g(q, G);
    }, W = (q) => {
      var G = Ue("Probing host hardware…");
      g(q, G);
    };
    C(ee, (q) => {
      t.preflight ? q(T) : q(W, -1);
    });
  }
  var N = n(F, 2), A = n(d(N), 2), le = d(A);
  {
    var te = (q) => {
      var G = Hn(), re = x(G, !0);
      I(() => {
        Ne(G, 1, `pill ${t.preflight.worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-197eovd"), m(re, t.preflight.worker_deps.ready_to_train ? "Worker Ready" : "Missing Deps");
      }), g(q, G);
    }, xe = (q) => {
      var G = Ue("—");
      g(q, G);
    };
    C(le, (q) => {
      t.preflight ? q(te) : q(xe, -1);
    });
  }
  var U = n(A, 2), Ae = d(U);
  {
    var Te = (q) => {
      var G = Mc(), re = mt(G);
      {
        var pe = (ie) => {
          var be = Ue();
          I(() => m(be, `Missing ${t.preflight.worker_deps.missing_deps.length ?? ""} Python packages`)), g(ie, be);
        }, z = (ie) => {
          var be = Ue();
          I(() => m(be, `PyTorch ${t.preflight.worker_deps.torch_version ?? ""}`)), g(ie, be);
        }, B = (ie) => {
          var be = Ue("MLX backend");
          g(ie, be);
        }, de = (ie) => {
          var be = Ue("Worker configured");
          g(ie, be);
        };
        C(re, (ie) => {
          t.preflight.worker_deps.missing_deps.length > 0 ? ie(pe) : t.preflight.worker_deps.torch_version ? ie(z, 1) : t.preflight.mlx_lm_found ? ie(B, 2) : ie(de, -1);
        });
      }
      var we = n(re, 2);
      {
        var qe = (ie) => {
          var be = Ue();
          I(() => m(be, `· ${l(s) ?? ""}`)), g(ie, be);
        };
        C(we, (ie) => {
          l(s) && ie(qe);
        });
      }
      g(q, G);
    }, X = (q) => {
      var G = Ue("Checking worker environment…");
      g(q, G);
    };
    C(Ae, (q) => {
      t.preflight ? q(Te) : q(X, -1);
    });
  }
  g(e, i), ar();
}
var Ac = /* @__PURE__ */ O('<span class="ver svelte-1qah6rb"> </span>'), zc = /* @__PURE__ */ O("<span> </span>"), Ic = /* @__PURE__ */ O('<div><div class="alert-body svelte-1qah6rb"><strong> </strong> <!></div> <button type="button" class="btn svelte-1qah6rb">Dismiss</button></div>'), Gc = /* @__PURE__ */ O('<div class="shell svelte-1qah6rb"><header class="page-hdr svelte-1qah6rb"><div><div class="title-row svelte-1qah6rb"><h2 class="svelte-1qah6rb"> </h2> <!></div> <p class="sub svelte-1qah6rb">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <button type="button" class="btn svelte-1qah6rb">Refresh</button></header> <!> <!> <nav class="tabs svelte-1qah6rb" aria-label="Distillation views"><button type="button"> </button> <button type="button">Evaluate &amp; Gate</button> <button type="button">Distill &amp; Data</button> <button type="button">Model Slot</button></nav> <!> <!> <div><!></div> <div><!></div> <div><!></div></div>');
const Fc = {
  hash: "svelte-1qah6rb",
  code: `.shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;width:100%;}.page-hdr.svelte-1qah6rb {align-items:flex-start;border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-bottom:12px;}.title-row.svelte-1qah6rb {align-items:center;display:flex;gap:8px;}.page-hdr.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:600;margin:0;}.ver.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.sub.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;margin:4px 0 0;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;padding-bottom:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.9rem;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.tab.svelte-1qah6rb:focus-visible,
  .btn.svelte-1qah6rb:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.alert.svelte-1qah6rb {align-items:flex-start;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);display:flex;flex-wrap:wrap;font-size:0.85rem;gap:10px;justify-content:space-between;padding:10px 12px;}.alert-body.svelte-1qah6rb {display:grid;gap:2px;min-width:0;}.alert.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.alert.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.alert.bad.svelte-1qah6rb {border-color:var(--md-bad);color:var(--md-bad);}`
};
function Jc(e, t) {
  rr(t, !0), mr(e, Fc);
  let r = /* @__PURE__ */ E("jobs"), a = /* @__PURE__ */ E(!0), s = /* @__PURE__ */ E(null), i = /* @__PURE__ */ E(null), o = /* @__PURE__ */ E(null), u = /* @__PURE__ */ E(null), p = /* @__PURE__ */ E(null), f = /* @__PURE__ */ E([]), v = /* @__PURE__ */ E(null), c = /* @__PURE__ */ E(null), h = /* @__PURE__ */ E(null), w = /* @__PURE__ */ E(80), j = /* @__PURE__ */ E(null), F = /* @__PURE__ */ E(null), _ = /* @__PURE__ */ E(null), S = /* @__PURE__ */ E(null), R = /* @__PURE__ */ E(null), P = /* @__PURE__ */ E(null), L = /* @__PURE__ */ E(null), $ = /* @__PURE__ */ E(null), ee = !0, T = null;
  async function W(k = !1, Q = !1) {
    var Je;
    if (Q && T !== null)
      return;
    T == null || T.abort();
    const ne = new AbortController();
    T = ne;
    try {
      const je = [
        Ze(t.host, "status", {}, ne.signal),
        Ze(t.host, "list_jobs", {}, ne.signal),
        Ze(t.host, "slot_status", {}, ne.signal)
      ];
      k && je.push(Ze(t.host, "check", {}, ne.signal));
      const [at, Ke, it, Pe] = await Promise.all(je);
      if (!ee || ne.signal.aborted) return;
      if (y(u, at), y(f, (Ke.jobs ?? []).slice()), y(v, it), Pe && y(p, Pe), l(c)) {
        const Le = await Ze(t.host, "job_logs", { job_id: l(c), lines: l(w) }, ne.signal);
        if (!ee || ne.signal.aborted) return;
        y(h, Le);
      }
      ((Je = l(s)) == null ? void 0 : Je.title) === "Refresh failed" && y(s, null);
    } catch (je) {
      if (ne.signal.aborted || !ee) return;
      y(s, {
        tone: "bad",
        title: "Refresh failed",
        detail: zl(je)
      });
    } finally {
      T === ne && (T = null), ee && !ne.signal.aborted && y(a, !1);
    }
  }
  function N(k, Q, ne) {
    y(s, { tone: k, title: Q, detail: ne }), t.host.notifications.show({
      title: Q,
      description: ne,
      tone: k === "good" ? "success" : k === "bad" ? "error" : "warning"
    });
  }
  async function A(k, Q, ne = null) {
    y(i, Et(k)), y(o, Et(ne)), y(s, null);
    try {
      return await Q(), await W(!1, !1), !0;
    } catch (Je) {
      const je = zl(Je);
      return N("bad", `${k} failed`, je), !1;
    } finally {
      y(i, null), y(o, null);
    }
  }
  async function le(k, Q) {
    try {
      y(h, await Ze(t.host, "job_logs", { job_id: k, lines: Q }));
    } catch (ne) {
      y(h, null), y(s, {
        tone: "bad",
        title: "Failed loading logs",
        detail: zl(ne)
      });
    }
  }
  async function te(k) {
    if (l(c) === k) {
      y(c, null), y(h, null);
      return;
    }
    y(c, Et(k)), await le(k, l(w));
  }
  function xe(k) {
    y(w, Et(k)), l(c) && le(l(c), k);
  }
  function U(k) {
    A(
      "Run job",
      async () => {
        await Ze(t.host, "run_job", { job_id: k }), N("good", "Training started", k);
      },
      k
    );
  }
  function Ae(k) {
    A(
      "Cancel job",
      async () => {
        await Ze(t.host, "cancel_job", { job_id: k }), N("warn", "Job cancelled", k);
      },
      k
    );
  }
  function Te(k) {
    A(
      "Promote job",
      async () => {
        await Ze(t.host, "promote_job", k), N("good", "Model promoted", k.job_id);
      },
      k.job_id
    );
  }
  function X(k) {
    A(
      "Delete job",
      async () => {
        await Ze(t.host, "delete_job", { job_id: k }), l(c) === k && (y(c, null), y(h, null)), N("good", "Job deleted", `${k} removed from job list (artifacts on disk kept)`);
      },
      k
    );
  }
  function q(k) {
    A("Verify bundle", async () => {
      const Q = await Ze(t.host, "verify_bundle", { path: k });
      y(j, Q), t.host.notifications.show({
        title: `Bundle ${Q.status}`,
        description: Q.manifest_path,
        tone: Q.status === "verified" ? "success" : "warning"
      });
    });
  }
  function G() {
    A("Rollback slot", async () => {
      await Ze(t.host, "rollback"), t.host.notifications.show({ title: "Rolled back active model slot", tone: "info" });
    });
  }
  function re(k) {
    A("Export plan", async () => {
      y($, await Ze(t.host, "export_plan", k));
    });
  }
  function pe(k) {
    A("Compare reports", async () => {
      const Q = await Ze(t.host, "compare", k);
      y(P, Q), t.host.notifications.show({
        title: `Go/No-Go: ${Q.verdict.decision}`,
        tone: Q.verdict.decision === "GO" ? "success" : "warning"
      });
    });
  }
  async function z(k) {
    return A("Grade endpoint", async () => {
      y(L, await Ze(t.host, "grade", k)), t.host.notifications.show({
        title: "Endpoint graded",
        description: k.out_path,
        tone: "success"
      });
    });
  }
  async function B(k) {
    var Je;
    const Q = k.dry_run ? "Dry-run distill" : "Start distillation";
    await A(Q, async () => {
      const je = await Ze(t.host, "distill", k);
      y(S, je), t.host.notifications.show({
        title: k.dry_run ? `Dry-run: ${je.status}` : `Distill: ${je.status}`,
        description: je.detail,
        tone: je.status === "dry_run_ready" || je.status === "started" || je.status === "completed" ? "success" : "warning"
      });
    }) && !k.dry_run && ((Je = l(S)) != null && Je.job) && y(r, "jobs");
  }
  function de(k) {
    A("Inspect capture", async () => {
      y(F, await Ze(t.host, "capture_inspect", { path: k }));
    });
  }
  async function we(k) {
    await A(k.dry_run ? "Preview capture prune" : "Prune capture", async () => {
      const Q = await Ze(t.host, "capture_prune", k);
      y(_, Q), t.host.notifications.show({
        title: Q.dry_run ? "Prune dry-run complete" : "Capture pruned",
        description: `${Q.lines_before} → ${Q.lines_kept} lines`,
        tone: Q.dry_run ? "info" : "success"
      });
    });
  }
  async function qe(k) {
    await A("Ingest dataset", async () => {
      const Q = await Ze(t.host, "ingest_dataset", k);
      y(R, Q), t.host.notifications.show({
        title: "Dataset ingested",
        description: `${Q.kept_examples} training examples written`,
        tone: "success"
      });
    });
  }
  async function ie(k) {
    return A("Prepare dataset", async () => {
      await Ze(t.host, "prepare", k), t.host.notifications.show({
        title: "Dataset prepared",
        description: k.out_dir,
        tone: "success"
      });
    });
  }
  async function be(k) {
    await A("Plan job", async () => {
      const ne = await Ze(t.host, "plan_job", k);
      t.host.notifications.show({ title: "Job planned", description: ne.id, tone: "success" });
    }) && y(r, "jobs");
  }
  async function ce(k, Q) {
    try {
      await navigator.clipboard.writeText(Q), t.host.notifications.show({ title: `${k} copied`, tone: "success" });
    } catch {
      t.host.notifications.show({
        title: "Could not access clipboard",
        description: "Select and copy the snippet manually.",
        tone: "warning"
      });
    }
  }
  Nv(() => {
    ee = !0, W(!0, !1);
    const k = window.setInterval(
      () => {
        W(!1, !0);
      },
      3e3
    );
    return () => {
      ee = !1, T == null || T.abort(), T = null, window.clearInterval(k);
    };
  });
  var _e = Gc(), Ce = d(_e), Xe = d(Ce), ut = d(Xe), $e = d(ut), ft = x($e, !0), wt = n($e, 2);
  {
    var Qe = (k) => {
      var Q = Ac(), ne = x(Q);
      I(() => m(ne, `v${l(u).version ?? ""}`)), g(k, Q);
    };
    C(wt, (k) => {
      var Q;
      (Q = l(u)) != null && Q.version && k(Qe);
    });
  }
  var se = n(Xe, 2), Re = n(Ce, 2);
  Lc(Re, {
    get status() {
      return l(u);
    },
    get preflight() {
      return l(p);
    }
  });
  var st = n(Re, 2);
  Rc(st, {
    get status() {
      return l(u);
    },
    get preflight() {
      return l(p);
    },
    onCopy: ce
  });
  var et = n(st, 2), Ge = d(et), nt = x(Ge), J = n(Ge, 2), De = n(J, 2), Fe = n(De, 2), tt = n(et, 2);
  {
    var D = (k) => {
      var Q = Ic(), ne = d(Q), Je = d(ne), je = x(Je, !0), at = n(Je, 2);
      {
        var Ke = (Pe) => {
          var Le = zc(), ot = x(Le, !0);
          I(() => m(ot, l(s).detail)), g(Pe, Le);
        };
        C(at, (Pe) => {
          l(s).detail && Pe(Ke);
        });
      }
      var it = n(ne, 2);
      I(() => {
        Ne(Q, 1, `alert ${l(s).tone ?? ""}`, "svelte-1qah6rb"), Me(Q, "role", l(s).tone === "bad" ? "alert" : "status"), m(je, l(s).title);
      }), Z("click", it, () => y(s, null)), g(k, Q);
    };
    C(tt, (k) => {
      l(s) && k(D);
    });
  }
  var Y = n(tt, 2);
  {
    var me = (k) => {
      oc(k, {
        get jobs() {
          return l(f);
        },
        get loading() {
          return l(a);
        },
        get busyOp() {
          return l(i);
        },
        get busyJobId() {
          return l(o);
        },
        get selectedJobId() {
          return l(c);
        },
        get jobLogs() {
          return l(h);
        },
        get logLines() {
          return l(w);
        },
        get bundleReport() {
          return l(j);
        },
        onSelectJob: te,
        onChangeLogLines: xe,
        onRunJob: U,
        onCancelJob: Ae,
        onPromoteJob: Te,
        onDeleteJob: X,
        onVerifyBundle: q
      });
    };
    C(Y, (k) => {
      l(r) === "jobs" && k(me);
    });
  }
  var Ve = n(Y, 2), V = d(Ve);
  Du(V, {
    get busyOp() {
      return l(i);
    },
    get compareResult() {
      return l(P);
    },
    get gradeResult() {
      return l(L);
    },
    onCompare: pe,
    onGrade: z
  });
  var H = n(Ve, 2), ve = d(H);
  hu(ve, {
    get busyOp() {
      return l(i);
    },
    get captureSummary() {
      return l(F);
    },
    get pruneSummary() {
      return l(_);
    },
    get distillReport() {
      return l(S);
    },
    get ingestManifest() {
      return l(R);
    },
    onDistill: B,
    onInspectCapture: de,
    onPruneCapture: we,
    onIngestDataset: qe,
    onPrepareDataset: ie,
    onPlanJob: be
  });
  var fe = n(H, 2), rt = d(fe);
  Sc(rt, {
    get slot() {
      return l(v);
    },
    get busyOp() {
      return l(i);
    },
    get exportPlan() {
      return l($);
    },
    onRollback: G,
    onPreviewExportPlan: re
  }), I(
    (k) => {
      ga(_e, k), m(ft, t.page.label), Oe(se, "disabled", l(i) !== null), Ne(Ge, 1, `tab ${l(r) === "jobs" ? "active" : ""}`, "svelte-1qah6rb"), Me(Ge, "aria-current", l(r) === "jobs" ? "page" : void 0), m(nt, `Jobs (${l(f).length ?? ""})`), Ne(J, 1, `tab ${l(r) === "evaluate" ? "active" : ""}`, "svelte-1qah6rb"), Me(J, "aria-current", l(r) === "evaluate" ? "page" : void 0), Ne(De, 1, `tab ${l(r) === "distill" ? "active" : ""}`, "svelte-1qah6rb"), Me(De, "aria-current", l(r) === "distill" ? "page" : void 0), Ne(Fe, 1, `tab ${l(r) === "slot" ? "active" : ""}`, "svelte-1qah6rb"), Me(Fe, "aria-current", l(r) === "slot" ? "page" : void 0), Me(Ve, "hidden", l(r) !== "evaluate"), Me(H, "hidden", l(r) !== "distill"), Me(fe, "hidden", l(r) !== "slot");
    },
    [() => io(t.host.appearance)]
  ), Z("click", se, () => W(!0, !1)), Z("click", Ge, () => y(r, "jobs")), Z("click", J, () => y(r, "evaluate")), Z("click", De, () => y(r, "distill")), Z("click", Fe, () => y(r, "slot")), g(e, _e), ar();
}
Or(["click"]);
var Bc = ["forEach", "isDisjointFrom", "isSubsetOf", "isSupersetOf"], Uc = ["difference", "intersection", "symmetricDifference", "union"], Wn = !1, qa, Dt, Hr, ts, Na, oo, vo;
const rs = class rs extends Set {
  /**
   * @param {Iterable<T> | null | undefined} [value]
   */
  constructor(r) {
    super();
    ue(this, Na);
    /** @type {Map<T, Source<boolean>>} */
    ue(this, qa, /* @__PURE__ */ new Map());
    ue(this, Dt, /* @__PURE__ */ E(0));
    ue(this, Hr, /* @__PURE__ */ E(0));
    ue(this, ts, qr || -1);
    if (r) {
      for (var a of r)
        super.add(a);
      b(this, Hr).v = super.size;
    }
    Wn || ae(this, Na, vo).call(this);
  }
  /** @param {T} value */
  has(r) {
    var a = super.has(r), s = b(this, qa), i = s.get(r);
    if (i === void 0) {
      if (!a)
        return l(b(this, Dt)), !1;
      i = ae(this, Na, oo).call(this, !0), s.set(r, i);
    }
    return l(i), a;
  }
  /** @param {T} value */
  add(r) {
    return oa(b(this, Dt)), super.has(r) || (super.add(r), Ct(b(this, Hr), super.size), tl(b(this, Dt))), this;
  }
  /** @param {T} value */
  delete(r) {
    var a = b(this, qa), s = a.get(r);
    oa(b(this, Dt));
    var i = super.delete(r);
    return s !== void 0 && (a.delete(r), Ct(s, !1)), i && (Ct(b(this, Hr), super.size), tl(b(this, Dt))), i;
  }
  clear() {
    if (oa(b(this, Dt)), super.size !== 0) {
      super.clear();
      var r = b(this, qa);
      for (var a of r.values())
        Ct(a, !1);
      r.clear(), Ct(b(this, Hr), 0), tl(b(this, Dt));
    }
  }
  keys() {
    return this.values();
  }
  values() {
    return l(b(this, Dt)), super.values();
  }
  entries() {
    return l(b(this, Dt)), super.entries();
  }
  [Symbol.iterator]() {
    return this.keys();
  }
  get size() {
    return l(b(this, Hr));
  }
};
qa = new WeakMap(), Dt = new WeakMap(), Hr = new WeakMap(), ts = new WeakMap(), Na = new WeakSet(), /**
 * If the source is being created inside the same reaction as the SvelteSet instance,
 * we use `state` so that it will not be a dependency of the reaction. Otherwise we
 * use `source` so it will be.
 *
 * @template T
 * @param {T} value
 * @returns {Source<T>}
 */
oo = function(r) {
  return qr === b(this, ts) ? /* @__PURE__ */ E(r) : sl(r);
}, // We init as part of the first instance so that we can treeshake this class
vo = function() {
  Wn = !0;
  var r = rs.prototype, a = Set.prototype;
  for (const s of Bc)
    r[s] = function(...i) {
      return l(b(this, Dt)), a[s].apply(this, i);
    };
  for (const s of Uc)
    r[s] = function(...i) {
      l(b(this, Dt));
      var o = (
        /** @type {Set<T>} */
        a[s].apply(this, i)
      );
      return new rs(o);
    };
};
let Xs = rs;
var Vc = /* @__PURE__ */ O('<section class="guardrails svelte-1d3b9og"><header class="hdr svelte-1d3b9og"><h3 class="svelte-1d3b9og"> </h3> <p class="sub svelte-1d3b9og">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class="grid svelte-1d3b9og"><label class="field toggle svelte-1d3b9og"><input type="checkbox" class="svelte-1d3b9og"/> <span>Preempt active training immediately when local inference starts</span></label> <div class="field svelte-1d3b9og"><label for="md-auto-resume">Auto-resume idle cooldown (s, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-auto-resume" type="number" min="0" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-temp">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class="row svelte-1d3b9og"><input id="md-max-temp" type="number" min="0" max="110" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-min-disk">Min free disk headroom (GiB, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-min-disk" type="number" min="0" max="10000" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-power">Max Jetson INA3221 power (mW, 0 disables)</label> <div class="row svelte-1d3b9og"><input id="md-max-power" type="number" min="0" max="1000000" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div> <div class="field svelte-1d3b9og"><label for="md-max-wall">Max wall time per job (s, 0 or 60–604800)</label> <div class="row svelte-1d3b9og"><input id="md-max-wall" type="number" min="0" max="604800" class="svelte-1d3b9og"/> <button type="button" class="svelte-1d3b9og">Save</button></div></div></div></section>');
const Hc = {
  hash: "svelte-1d3b9og",
  code: `.guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:12px;padding:14px 16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.sub.svelte-1d3b9og {color:var(--md-muted);font-size:0.85rem;margin:0;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;font-size:0.85rem;gap:6px;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type="number"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 10px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}input.svelte-1d3b9og:focus-visible,
  button.svelte-1d3b9og:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}`
};
function Wc(e, t) {
  rr(t, !0), mr(e, Hc);
  function r(z, B) {
    return B === "preempt_on_inference" ? !!(z.preempt_on_inference ?? !0) : Number(z[B] ?? 0);
  }
  let a = /* @__PURE__ */ E({}), s = /* @__PURE__ */ E({});
  const i = new Xs(), o = /* @__PURE__ */ he(() => {
    const z = t.host.config.visible.settings ?? {};
    return {
      preempt_on_inference: l(a).preempt_on_inference ?? r(z, "preempt_on_inference"),
      auto_resume_idle_secs: l(a).auto_resume_idle_secs ?? r(z, "auto_resume_idle_secs"),
      max_temp_celsius: l(a).max_temp_celsius ?? r(z, "max_temp_celsius"),
      min_free_disk_gib: l(a).min_free_disk_gib ?? r(z, "min_free_disk_gib"),
      max_power_mw: l(a).max_power_mw ?? r(z, "max_power_mw"),
      max_wall_secs: l(a).max_wall_secs ?? r(z, "max_wall_secs")
    };
  });
  function u(z) {
    const B = l(s)[z];
    return B !== void 0 ? B : l(o)[z];
  }
  function p(z, B) {
    y(s, { ...l(s), [z]: B });
  }
  function f(z) {
    if (!(z in l(s))) return;
    const B = { ...l(s) };
    delete B[z], y(s, B);
  }
  async function v(z, B) {
    i.add(z);
    try {
      const de = await t.host.config.requestMutation({
        plugin: t.host.plugin.name,
        settings: { [z]: B }
      }), we = de != null && de.settings && Object.hasOwn(de.settings, z) ? r(de.settings, z) : B;
      y(a, { ...l(a), [z]: we }), l(s)[z] === B && f(z), t.host.notifications.show({
        title: "Guardrail updated",
        description: `${z} = ${String(we)}`,
        tone: "success"
      });
    } catch (de) {
      l(s)[z] === B && f(z), t.host.notifications.show({
        title: "Failed updating guardrail",
        description: zl(de),
        tone: "error"
      });
    } finally {
      i.delete(z);
    }
  }
  var c = Vc(), h = d(c), w = d(h), j = x(w, !0), F = n(h, 2), _ = d(F), S = d(_), R = n(_, 2), P = n(d(R), 2), L = d(P), $ = n(L, 2), ee = n(R, 2), T = n(d(ee), 2), W = d(T), N = n(W, 2), A = n(ee, 2), le = n(d(A), 2), te = d(le), xe = n(te, 2), U = n(A, 2), Ae = n(d(U), 2), Te = d(Ae), X = n(Te, 2), q = n(U, 2), G = n(d(q), 2), re = d(G), pe = n(re, 2);
  I(
    (z, B, de, we, qe, ie, be, ce, _e, Ce, Xe, ut, $e) => {
      ga(c, z), m(j, t.section.title), Tv(S, B), Oe(S, "disabled", de), Wa(L, we), Oe($, "disabled", qe), Wa(W, ie), Oe(N, "disabled", be), Wa(te, ce), Oe(xe, "disabled", _e), Wa(Te, Ce), Oe(X, "disabled", Xe), Wa(re, ut), Oe(pe, "disabled", $e);
    },
    [
      () => io(t.host.appearance),
      () => u("preempt_on_inference"),
      () => i.has("preempt_on_inference"),
      () => u("auto_resume_idle_secs"),
      () => i.has("auto_resume_idle_secs"),
      () => u("max_temp_celsius"),
      () => i.has("max_temp_celsius"),
      () => u("min_free_disk_gib"),
      () => i.has("min_free_disk_gib"),
      () => u("max_power_mw"),
      () => i.has("max_power_mw"),
      () => u("max_wall_secs"),
      () => i.has("max_wall_secs")
    ]
  ), Z("change", S, (z) => {
    const B = z.currentTarget.checked;
    p("preempt_on_inference", B), v("preempt_on_inference", B);
  }), Z("input", L, (z) => p("auto_resume_idle_secs", Number(z.currentTarget.value))), Z("click", $, () => v("auto_resume_idle_secs", u("auto_resume_idle_secs"))), Z("input", W, (z) => p("max_temp_celsius", Number(z.currentTarget.value))), Z("click", N, () => v("max_temp_celsius", u("max_temp_celsius"))), Z("input", te, (z) => p("min_free_disk_gib", Number(z.currentTarget.value))), Z("click", xe, () => v("min_free_disk_gib", u("min_free_disk_gib"))), Z("input", Te, (z) => p("max_power_mw", Number(z.currentTarget.value))), Z("click", X, () => v("max_power_mw", u("max_power_mw"))), Z("input", re, (z) => p("max_wall_secs", Number(z.currentTarget.value))), Z("click", pe, () => v("max_wall_secs", u("max_wall_secs"))), g(e, c), ar();
}
Or(["change", "input", "click"]);
async function Yc(e) {
  return {
    pages: {
      jobs: ({ element: t, host: r, page: a }) => {
        const s = Cn(Jc, {
          target: t,
          props: { host: r, page: a }
        });
        return { unmount: () => Ln(s) };
      }
    },
    configSections: {
      guardrails: ({ element: t, host: r, section: a }) => {
        const s = Cn(Wc, {
          target: t,
          props: { host: r, section: a }
        });
        return { unmount: () => Ln(s) };
      }
    }
  };
}
export {
  Yc as registerMeshPluginUi
};
