// node_modules/svelte/src/internal/shared/utils.js
var ae = Array.isArray, tt = Array.prototype.indexOf, ff = Array.prototype.includes, mf = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible, d = Object.prototype.hasOwnProperty, f = () => {};
function p(e, t) {
	if (Array.isArray(e)) return e;
	if (t === void 0) return Array.from(e);
	if (!(Symbol.iterator in Object(e))) {
		let n = Math.min(t, e.length);
		return Array.from({ length: n }, (t, n) => e[n]);
	}
	let n = [];
	for (let r of e) if (n.push(r), n.length === t) break;
	return n;
}
// node_modules/svelte/src/internal/client/constants.js
var m = 1 << 24, h = 2048, g = 4096, _ = 8192, v = 16384, y = 32768, b = 1 << 25, x = 65536, S = 1 << 19, C = 1 << 28, w = 1 << 21, T = 1 << 22, E = 1 << 23, D = 1 << 26, O = Symbol("$state"), k = Symbol("component"), ee = Symbol("legacy props"), A = Symbol("attributes"), te = Symbol("class"), ne = Symbol("style"), re = Symbol("text"), ie = Symbol("form reset"), e = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), 
// node_modules/svelte/src/constants.js
oe = {}, j = Symbol("uninitialized");
function se(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
// node_modules/svelte/src/internal/client/dom/hydration.js
var M = !1;
function ce(e) {
	M = e;
}
var le = !1;
function ue(e) {
	le = e;
}
var N;
function de(e) {
	if (e === null) throw se(), oe;
	return N = e;
}
function fe() {
	return de(/* @__PURE__ */ ca(N));
}
function P(e) {
	if (M) {
		if (/* @__PURE__ */ ca(N) !== null) throw se(), oe;
		N = e;
	}
}
function pe(e = 1) {
	if (M) {
		for (var t = e, n = N; t--;) n = /* @__PURE__ */ ca(n);
		N = n;
	}
}
function me(e = !0) {
	for (var t = 0, n = N;;) {
		if (ga(n) === 8) {
			var r = ao(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ ca(n);
		e && io(n), n = i;
	}
}
function he(e) {
	if (!e || ga(e) !== 8) throw se(), oe;
	return ao(e) ?? "";
}
// node_modules/svelte/src/internal/client/reactivity/equality.js
function ge(e) {
	return e === this.v;
}
function _e(e) {
	return !function(e, t) {
		return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
	}(e, this.v);
}
function et(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function t(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
// node_modules/svelte/src/internal/client/dom/task.js
var nt = [];
function rt() {
	var e = nt;
	nt = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function it(e) {
	if (nt.length === 0 && !nr) {
		var t = nt;
		queueMicrotask(() => {
			t === nt && rt();
		});
	}
	nt.push(e);
}
function at() {
	for (; nt.length > 0;) rt();
}
// node_modules/svelte/src/internal/client/reactivity/status.js
var ot = ~(h | g);
function st(e, t) {
	e.f = e.f & ot | t;
}
function ct(e) {
	e.f & 512 || e.edges === null ? st(e, 0) : st(e, g);
}
// node_modules/svelte/src/internal/client/context.js
var lt = null;
function ut(e) {
	lt = e;
}
function dt(e, t = !1, n) {
	lt = {
		p: lt,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: il,
		l: null
	};
}
function ft(e) {
	var t = lt, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) ts(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, lt = t.p, pt(e);
}
function pt(e = {}) {
	return i(e, k, { value: !0 }), e;
}
function mt() {
	return !0;
}
// node_modules/svelte/src/internal/client/custom-renderer/state.js
var ht = null;
function gt(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function _t(e) {
	var t = 2 | h;
	return il !== null && (il.f |= S), {
		ctx: lt,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: ge,
		f: t,
		fn: e,
		reactions: null,
		mv: 0,
		rv: 0,
		v: j,
		wv: 0,
		parent: il,
		ac: null
	};
}
/*#__NO_SIDE_EFFECTS__*/
function F(e) {
	let t = /* @__PURE__ */ _t(e);
	return sl(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function en(e) {
	let t = /* @__PURE__ */ _t(e);
	return t.equals = _e, t;
}
function tn(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) fs(t[n]);
	}
}
function nn(e) {
	var t = il, n = e.parent;
	if (!mc && n !== null && e.v !== j && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), ct(e), e.v;
	al(n);
	try {
		return tn(e), _u(e);
	} finally {
		al(t);
	}
}
function rn(e) {
	if (mu(e)) {
		var t = er?.records, n = t?.get(e), r = n === void 0 ? null : fu(e);
		if (n !== void 0 && lu(n.deps, n.dv, r)) {
			if (pu(r)) return;
			t.delete(e), id(e, n);
		} else nn(e);
	}
}
function an(e) {
	return e;
}
function on(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && ud(t);
}
// node_modules/svelte/src/internal/client/reactivity/batch.js
var sn = null, cn = null, ln = null, un = null, dn = null;
function fn(e) {
	dn = e;
}
function pn(e) {
	var t = dn = {
		reverted_values: new Map(dn?.reverted_values),
		derived_cache: null,
		parent: dn
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function mn(e, t) {
	for (var n = dn; n !== null; n = n.parent) {
		var r = n.reverted_values;
		if (t !== void 0) {
			var i = r.get(e);
			if (i === void 0 || i.v === gn(e)) continue;
			r.set(t, {
				v: t.v,
				wv: su(),
				e: !1,
				assigned: !1
			});
		}
		r.delete(e), n.derived_cache?.clear();
	}
}
var hn = null;
function gn(e) {
	return (hn?.get(e) ?? e).v;
}
var _n = null, er = null, tr = null, nr = !1, rr = null, ir = null, ar = 0, or = 0;
function sr() {
	return ++or;
}
var cr = 1, lr = null, ur = 0, dr = [], fr = [], pr = class e {
	id = cr++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = null;
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	records = null;
	folded = [];
	#e = null;
	#t = null;
	#n = null;
	#r = [];
	#i = null;
	#a = null;
	#o = [];
	#s = null;
	#c = null;
	is_fork = !1;
	merged = null;
	merge_requests = null;
	constructor() {
		cn === null ? sn = cn = this : (cn.next = this, this.prev = cn), cn = this;
	}
	#l() {
		return !1;
	}
	#u(e) {
		if (this.#s?.has(e)) return !0;
		if (this.#c?.has(e)) return !1;
		if (e.f & 268435456) return !0;
		for (var t = this.folded.length - 1; t >= 0; t--) {
			var n = this.folded[t];
			if (n.#s?.has(e)) return !0;
			if (n.#c?.has(e)) return !1;
		}
		return !1;
	}
	is_skipped(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#u(t)) return !0;
		return !1;
	}
	is_blocked_by(e, t = null) {
		return !1;
	}
	is_boundary_ready(e) {
		return !0;
	}
	skip_effect(e) {
		(this.#s ??= /* @__PURE__ */ new Set()).add(e), this.#c?.delete(e);
	}
	unskip_effect(e) {
		(this.#s?.delete(e) || !this.#c?.has(e) && e.f & 268435456) && this.revalidate_branch(e), (this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	get has_skipped_branches() {
		return this.#s !== null && this.#s.size > 0;
	}
	unskip_new_effect(e) {
		(this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	revalidate_branch(e) {
		for (var t = e.first; t !== null; t = t.next) {
			var n = t.f;
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, g), this.revalidate_branch(t));
		}
	}
	#d(e) {
		var t = [];
		for (let i of this.#o) if (!(i.f & 24576 || !(i.f & 6144))) {
			for (var n = i, r = !1; n.parent !== null;) if ((n = n.parent).f & 96) {
				if (n.wv === e) {
					r = !0;
					break;
				}
				n.wv = e;
			}
			r || t.push(n);
		}
		return this.#o = [], t;
	}
	#f() {
		for (var e = this; e !== null;) e = e.#p();
	}
	#p() {
		if (ln = un = this, this.#n !== null && this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (dn?.derived_cache?.clear(), this.started = !0, lr = this.id, this.#a !== null) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = rr = [], r = [], i = ir = [];
		for (ur + 1; this.#o.length > 0;) {
			ar++ > 1e3 && (this.#C(), gr());
			var a = ++ur, o = this.#d(a);
			dr.push(o), fr.push(a);
			try {
				for (let e = 0; e < o.length; e++) {
					var s = o[e];
					s.f & 16384 || this.#m(s, n, r, a);
				}
			} catch (e) {
				let t = this.#l();
				if (t) this.#y(r), this.#y(n), this.#y(this.#o), this.#y(i);
				else {
					for (let e of this.#o) st(e, 0);
					for (let e of i) st(e, 0);
				}
				this.#o = [];
				for (let e of o) ci(e, 0);
				throw t || this.discard(), e;
			} finally {
				dr.pop(), fr.pop();
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (ln = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 6144 && c.schedule(e, g);
		}
		if (ir = rr = null, this.merge_requests !== null && this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, gt).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
			if (this.merge_requests.clear(), e.length > 0) {
				this.#y(r), this.#y(n);
				for (var l = this, u = e.length; u--;) {
					var d = e[u];
					d !== l && (d.#_(l), l = d);
				}
				return l;
			}
		}
		let f = this.#h();
		if (f) return this.#y(r), this.#y(n), f.#_(this), f;
		this.#S(!0), this.#b(this.#e);
		var p = _r, m = ei;
		try {
			_r = !0, ii(n, ii(r));
		} finally {
			_r = p, ei = m;
		}
		this.#i?.resolve();
		var h = ln;
		if (this.#n?.size || this.#o.length !== 0 && h === null || this.#C(), h !== null && dn !== null) for (let [e, t] of dn.reverted_values) h.previous.get(e)?.wv !== t.wv && dn.reverted_values.delete(e);
		return h;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : mu(i) && ud(i);
				var s = i.first;
				if (s !== null) {
					i = s;
					continue;
				}
			}
			for (; i !== null;) {
				var c = i.next;
				if (c !== null) {
					i = c;
					break;
				}
				i = i.parent;
			}
		}
	}
	#h() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#g(e)) return e;
		return null;
	}
	#g(e) {
		for (let t of this.current.keys()) if (e.current.has(t)) return !0;
		return !1;
	}
	#_(e) {
		if (e.merge_requests !== null) {
			for (let t of e.merge_requests) (this.merge_requests ??= /* @__PURE__ */ new Set()).add(t);
			e.merge_requests.clear();
		}
		for (let [t, n] of e.current) {
			if (!this.previous.has(t)) {
				let n = e.previous.get(t);
				n && this.previous.set(t, n);
			}
			this.current.set(t, n);
		}
		for (let [t, n] of e.records ?? []) t.f & 16 || (this.records?.get(t), (this.records ??= /* @__PURE__ */ new Map()).set(t, n), e.records?.delete(t));
		if (e.#r.length > 0) {
			for (let t of e.#r) this.#r.push(t);
			e.#r.length = 0;
		}
		if (e.#a !== null) {
			for (let [t, n] of e.#a) this.#v(t, n);
			e.#a.clear();
		}
		let t = () => e.discard();
		this.oncommit(t), this.ondiscard(t), e.merged = this, e.#C();
	}
	#v(e, t) {
		(t === 2048 || this.#a?.get(e) !== 2048) && (this.#a ??= /* @__PURE__ */ new Map()).set(e, t);
	}
	#y(e) {
		for (var t = 0; t < e.length; t += 1) {
			var n = e[t], r = n.f & (h | g);
			r !== 0 && (this.#v(n, n.dv === null ? g : r), st(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === j && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & E) !== 0,
			assigned: (e.f & D) !== 0
		}), a !== void 0 && this.previous.set(e, a)), mc ? mn(e) : a !== void 0 && (dn?.reverted_values.set(e, a), dn?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : su(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & T) !== 0
		};
		this.current.set(e, s), _r && (ei ??= /* @__PURE__ */ new Set()).add(e), hn?.set(e, s), n && au(), _n?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			au(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | E : e.f & ~E, e.f & 2 && (e.f |= D, ct(e));
		}(e, s), n || (or++, this.mark(e, h, i));
	}
	deactivate() {
		ln = un = er = null;
	}
	flush() {
		var e = pn(this.previous);
		try {
			this.#f();
		} finally {
			ar = 0, ir = rr = tr = null, dn = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, ni?.size ? ni : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, ni?.size ? ni : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (hd(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = pn();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					dn = t.parent;
				}
			}
		}), e.clear());
	}
	settled() {
		return (this.#i ??= function() {
			var e, t;
			return {
				promise: new Promise((n, r) => {
					e = n, t = r;
				}),
				resolve: e,
				reject: t
			};
		}()).promise;
	}
	static ensure() {
		if (ln === null) {
			let t = ln = new e();
			un === null && !nr && it(() => {
				t.started || t.flush();
			});
		}
		return ln;
	}
	activate() {
		ln = this, er = this, lr !== this.id && (lr = null);
	}
	with_view(e) {
		return er === this ? e() : function(e) {
			var t = er;
			er = null;
			try {
				return e();
			} finally {
				er = t;
			}
		}(() => (this.activate(), e()));
	}
	get_record(e) {
		return this.records?.get(e);
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) for (var i = mt(), a = r.length, o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== il) {
				var l = (c & h) === 0;
				if (ns && c & 131072) {
					if (!this.is_fork) {
						l && st(s, t);
						var u = s;
						ai.size === 0 && it(oi), ai.set(u, this);
					}
				} else if (c & 2) {
					l && st(s, t);
					var d = s;
					_n?.delete(d), d.mv !== or && (d.mv = or, this.mark(d, g, n));
				} else if (l) {
					var f = s;
					c & 16 && ti !== null && (st(f, t), ti.add(f)), n === null ? this.schedule(f, t) : (st(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		tr = e, un === this || !this.started && !this.is_fork && e === el || !this.started && !this.is_fork && this.prev === null && this.next === null && er === null ? this.#x(e, t) : (e.f & 2097152 || (t = g), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || st(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && id(n, r), od(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? sn = t : e.next = t, t === null ? cn = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function mr(e) {
	return hr(e);
}
function hr(e) {
	var t = nr, n = er === ln ? null : er;
	nr = !0;
	try {
		var r;
		for (e && (hr(), r = e());;) {
			if (at(), ln === null) return r;
			ln.flush();
		}
	} finally {
		nr = t, er = n;
	}
}
function gr() {
	try {
		et();
	} catch (e) {
		ho(e, tr);
	}
}
var _r = !1, ei = null, ti = null, ni = null;
function ri(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function ii(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !ln?.is_skipped(i) && !ri(i) && mu(i)) {
			ti = /* @__PURE__ */ new Set();
			var a = dl;
			if (ud(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && ps(i), ti?.size > 0) {
				var o = dn;
				t !== null && pn(t);
				var s = ni;
				ni = new Map(t);
				try {
					for (let e of ti) {
						if (e.f & 24576 || ln?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) ti.has(n) && (ti.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || ln?.is_skipped(n) || ud(n);
						}
					}
				} finally {
					ni = s, ti?.clear(), dn = o;
				}
			}
			if (dl !== a && ln !== null && ei !== null) for (let e of ei) {
				var c = ln.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		ei?.clear();
	}
	return ti = null, t;
}
var ai = /* @__PURE__ */ new Map();
function oi() {
	mr(() => {
		let e = ai;
		ai = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = si.get(t);
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || st(t, g), mu(t) === !1) || mi(e);
		}
	});
}
var si = /* @__PURE__ */ new WeakMap();
function ci(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		st(e, 0);
		for (var n = e.first; n !== null;) ci(n, t), n = n.next;
	}
}
function li(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: ge,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function I(e, t) {
	let n = li(e, t);
	return sl(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function ui(e, t = !1, n = !0) {
	let r = li(e);
	return t || (r.equals = _e), r;
}
function di(e) {
	if (el !== null) {
		var t = el.f;
		(t & 131072 || !nl && t & 4194322) && mt() && (ol === null || !ol.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function L(e, t) {
	return di(e), fi(e, t);
}
function fi(e, t) {
	return pi(e, t, ir);
}
function pi(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = hn?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = pr.ensure();
		(e.f & 67110914) == 2050 && nn(e), a.capture(e, t, r, !1, n), mt() && il !== null && !(il.f & 6240) && function(e) {
			tl !== null && (ul ??= []).push(e);
		}(e);
	} else mc && mn(e);
	return t;
}
function mi(e) {
	di(e), hi(e);
}
function hi(e) {
	fi(e, e.v + 1);
}
function gi(e) {
	return ((mc && e.wv <= hc ? dn?.reverted_values.get(e) : void 0) ?? hn?.get(e) ?? e).v;
}
function R(e) {
	if (typeof e != "object" || !e || O in e || k in e) return e;
	let t = l(e);
	if (t !== s && t !== c) return e;
	var n = /* @__PURE__ */ new Map(), r = ae(e), i = /* @__PURE__ */ I(0), o = null, f = _l, p = (e) => {
		if (_l === f) return e();
		var t = el, n = _l;
		rl(null), eu(f);
		var r = e();
		return rl(t), eu(n), r;
	};
	r && n.set("length", /* @__PURE__ */ I(e.length, o));
	var m = (e, t) => p(() => {
		var e = t?.writable ? t.value : j, n = /* @__PURE__ */ I(e, o);
		try {
			n.v = R(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function(e) {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), di(i);
			var a = n.get(t);
			return a === void 0 ? p(() => {
				var e = /* @__PURE__ */ I(r.value, o);
				return n.set(t, e), e;
			}) : fi(a, R(r.value)), !0;
		},
		deleteProperty(e, t) {
			di(i);
			var r = n.get(t);
			if (r === void 0) {
				var o = a(e, t);
				if (o === void 0) return !0;
				r = m(t, o), n.set(t, r);
			} else if (gn(r) === j) return mc && mn(r, i), !0;
			return fi(r, j), hi(i), !0;
		},
		get(r, i, s) {
			if (i === O) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? a(r, i) : void 0;
				(!l || u?.writable || !u && el !== null) && (c = p(() => /* @__PURE__ */ I(u ? R(r[i]) : j, o)), n.set(i, c));
			}
			if (c !== void 0) {
				var d = W(c);
				return d === j ? Reflect.get(t, i, s) : d;
			}
			return Reflect.get(r, i, s);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && el !== null && (i = m(t, r), n.set(t, i)), i !== void 0) {
				var a = W(i);
				if (a === j) return;
				if (r && "value" in r) r.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return r;
		},
		has(e, r) {
			if (r === O) return !0;
			var i = n.get(r), s = i === void 0 && Reflect.has(e, r);
			return i !== void 0 || (il !== null || el !== null) && (!s || a(e, r)?.writable) ? (i === void 0 && (i = p(() => /* @__PURE__ */ I(s ? R(e[r]) : j, o)), n.set(r, i)), W(i) !== j || r in t) : s;
		},
		set(e, o, c, l) {
			di(i);
			var d = n.get(o), f = a(e, o), h = d === void 0 ? f !== void 0 : gn(d) !== j;
			if (!h && f === void 0 && o in e && (!(a(t, o) ?? a(s, o))?.writable || !u(e))) return !0;
			if (r && o === "length") for (var g = c; g < gn(d); g += 1) {
				var _ = n.get(g + "");
				_ === void 0 && g in e && (_ = m(g + "", a(e, g)), n.set(g + "", _)), _ !== void 0 && fi(_, j);
			}
			if (d === void 0) (!h || f?.writable) && (d = m(o, f), fi(d, R(c)), n.set(o, d));
			else {
				var v = p(() => R(c));
				fi(d, v);
			}
			if (f?.set && f.set.call(l, c), !h) {
				if (r && typeof o == "string" && function(e) {
					var t = e >>> 0;
					return t !== 0xffffffff && String(t) === e;
				}(o)) {
					var y = n.get("length"), b = Number(o);
					b >= gn(y) && fi(y, b + 1);
				}
				hi(i);
			}
			return !0;
		},
		ownKeys(e) {
			W(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || gi(t) !== j;
			});
			for (var [r, a] of n) gi(a) !== j && !d.call(e, r) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			(function(e) {
				throw Error("https://svelte.dev/e/state_prototype_fixed");
			})();
		}
	});
}
function _i(e) {
	try {
		if (typeof e == "object" && e && O in e) return e[O];
	} catch {}
	return e;
}
function ea(e, t) {
	return Object.is(_i(e), _i(t));
}
// node_modules/svelte/src/internal/client/dom/operations.js
var ta, na, ra = t, ia = t;
function aa() {
	return document.createTextNode("");
}
function oa() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function sa(e) {
	return ra.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function ca(e) {
	return ia.call(e);
}
function z(e, t) {
	if (!M) return /* @__PURE__ */ sa(e);
	var n = /* @__PURE__ */ sa(N);
	if (n === null) n = no(N, aa());
	else if (t && ga(n) !== 3) {
		var r = aa();
		return ro(n, r), de(r), r;
	}
	return t && ha(n), de(n), n;
}
function B(e, t = !1) {
	if (!M) {
		var n = /* @__PURE__ */ sa(e);
		return n instanceof Comment && ao(n) === "" ? /* @__PURE__ */ ca(n) : n;
	}
	if (t) {
		if (ga(N) !== 3) {
			var r = aa();
			return N && ro(N, r), de(r), r;
		}
		ha(N);
	}
	return N;
}
function V(e, t = !1) {
	if (!M) return /* @__PURE__ */ sa(e);
	var n = z(e, t);
	return P(e), n;
}
function H(e, t = 1, n = !1) {
	let r = M ? N : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ ca(r);
	if (!M) return r;
	if (n) {
		if (ga(r) !== 3) {
			var a = aa();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : ro(r, a), de(a), a;
		}
		ha(r);
	}
	return de(r), r;
}
function la(e) {
	e.textContent = "";
}
function ua() {
	return ni !== null && (il.f & y) !== 0;
}
function da(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function fa() {
	return document.createDocumentFragment();
}
function pa(e = "") {
	return document.createComment(e);
}
function ma(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function ha(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && ga(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function ga(e) {
	if (e != null) return e.nodeType;
}
function _a(e) {
	return e.nodeName;
}
function eo(e) {
	return e.lastChild;
}
function to(e) {
	return e.parentNode;
}
function no(e, t) {
	return e.appendChild(t);
}
function ro(e, t) {
	e.before(t);
}
function io(e) {
	e.remove();
}
function ao(e) {
	return e.nodeValue;
}
function oo(e, t) {
	return e.getAttribute(t);
}
function so(e, t) {
	e.removeAttribute(t);
}
function co(e, t) {
	return e.hasAttribute(t);
}
function lo(e, t) {
	return document.importNode(e, t);
}
function uo(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function fo(e, t) {
	e.style.removeProperty(t);
}
function po(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/svelte/src/internal/client/error-handling.js
function mo(e) {
	var t = il;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	ho(e, t);
}
function ho(e, t) {
	if (e === oe) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
function go(e, t) {
	var n = il;
	n !== null && n.f & 8192 && (e |= _);
	var r = {
		ctx: lt,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | h | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null,
		r: ht
	}, i = r;
	if (e & 4) rr === null ? pr.ensure().schedule(r, h) : rr.push(r);
	else if (t !== null) {
		try {
			ud(r);
		} catch (e) {
			throw fs(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= x));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), el !== null && el.f & 2 && !(e & 64))) {
		var a = el;
		(a.effects ??= []).push(i);
	}
	return r;
}
function _o(e) {
	let t = go(0, null);
	return st(t, 0), t.teardown = e, t;
}
function es(e) {
	{
		let e = "$effect";
		il === null && (el === null && function(e) {
			throw Error("https://svelte.dev/e/effect_orphan");
		}({ rune: e }), function(e) {
			throw Error("https://svelte.dev/e/effect_in_unowned_derived");
		}()), mc && function(e) {
			throw Error("https://svelte.dev/e/effect_in_teardown");
		}({ rune: e });
	}
	var t = il.f;
	if (!el && t & 32 && lt !== null && !lt.i) {
		var n = lt;
		(n.e ??= []).push(e);
	} else return ts(e);
}
function ts(e) {
	return go(4, e);
}
var ns = !1;
function rs(e) {
	return go(4, e);
}
function is(e, t = 0) {
	return go(t, e);
}
function U(e, t = [], n = [], r = []) {
	(
	// node_modules/svelte/src/internal/client/reactivity/async.js
	function(e, t, n, r) {
		r(t.map(mt() ? _t : en));
	})(r, t, n, (t) => {
		go(0, () => {
			e(...t.map(W));
		});
	});
}
function as(e, t = 0) {
	return go(16 | t, e);
}
function os(e, t = 0) {
	return go(m | t, e);
}
function ss(e) {
	return go(32 | S, e);
}
function cs(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = mc, r = hc, i = dn, a = el;
		gc(!0), rl(null);
		try {
			t.call(null);
		} catch (t) {
			ho(t, e.parent);
		} finally {
			gc(n, r), fn(i), rl(a);
		}
	}
}
function ls(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && ps(r), ds(r)) : fs(r, t), r = i;
	}
}
function us(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (ps(t), ds(t)) : t.f & 32 || fs(t), t = n;
	}
}
function ds(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = fr.length - 1; t >= 0; t--) e.wv >= fr[t] && dr[t].push(e);
	}(e);
}
function fs(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (function(e, t) {
		for (; e !== null;) {
			var n = e === t ? null : /* @__PURE__ */ ca(e);
			io(e), e = n;
		}
	}(e.nodes.start, e.nodes.end), n = !0), e.f |= b, ls(e, t && !n), ld(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	cs(e), e.f ^= b, e.f |= v;
	var i = e.parent;
	i !== null && i.first !== null && ps(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ps(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)), e.prev = e.next = null;
}
function ms(e, t, n = !0) {
	var r = [];
	e.f |= 256, hs(e, r, !0);
	var i = () => {
		n && fs(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = dn, s = () => {
			if (!--a) {
				var e = dn;
				try {
					o && (o.derived_cache?.clear(), fn(o)), i();
				} finally {
					o && fn(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function hs(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= _;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 268435520)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				hs(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function gs(e) {
	if (e.f & 8448) {
		var t = (e.f & C) === 0;
		t && (e.f &= -257), _s(e, !0, t);
	}
}
function _s(e, t, n) {
	e.f &= ~_, e.f & 6144 && pr.ensure().schedule(e, g);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 268435776 || _s(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function ec(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ ca(n);
		no(t, n), n = i;
	}
}
// node_modules/svelte/src/internal/client/legacy.js
var tc = null, 
// node_modules/svelte/src/internal/client/dom/elements/event-roots.js
nc = /* @__PURE__ */ new Set(), rc = /* @__PURE__ */ new Set(), ic = null;
function ac(e) {
	for (var t = 0; t < e.length; t++) nc.add(e[t]);
	for (var n of rc) n(e);
}
// node_modules/svelte/src/internal/client/dom/elements/misc.js
function oc(e) {
	M && /* @__PURE__ */ sa(e) !== null && la(e);
}
var sc = /* @__PURE__ */ new WeakSet();
function cc() {
	{
		let e = lc;
		ic === null && (ic = e, Node.prototype.addEventListener.call(document, "reset", e, !0), ac(["reset"]));
	}
}
function lc(e) {
	if (!(e.target instanceof HTMLFormElement) || sc.has(e)) return;
	let t = e.target;
	sc.add(e), Promise.resolve().then(function n() {
		if (e.eventPhase !== Event.NONE) setTimeout(n);
		else if (sc.delete(e), !e.defaultPrevented) {
			var r = Reflect.get(HTMLFormElement.prototype, "elements", t);
			for (let e of r) e[ie]?.();
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function uc(e) {
	var t = el, n = il;
	rl(null), al(null);
	try {
		return e();
	} finally {
		rl(t), al(n);
	}
}
function dc(e, t, n, r = n) {
	e.addEventListener(t, () => {
		(function(e) {
			var t = Node.prototype.getRootNode.call(e);
			t !== document && Node.prototype.addEventListener.call(t, "reset", lc, !0);
		})(e), uc(n);
	});
	let i = e[ie];
	e[ie] = i ? () => {
		i(), r(!0);
	} : () => r(!0), cc();
}
function fc(e, t) {
	return typeof t == "object" && t ? e.some((e) => e === t || _i(e) === t) : e.includes(t);
}
function pc(e, t) {
	if (ae(e) && t.some((e) => typeof e == "object" && !!e)) {
		var n = /* @__PURE__ */ new Map();
		for (var r of e) {
			var i = _i(r);
			i !== r && n.set(i, r);
		}
		for (var a = 0; a < t.length; a++) t[a] = n.get(t[a]) ?? t[a];
	}
	return R(t);
}
// node_modules/svelte/src/internal/client/runtime.js
var mc = !1, hc = 0;
function gc(e, t = dl) {
	mc = e, hc = t;
}
var _c = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, el = null, tl = null, nl = !1;
function rl(e) {
	el = e;
}
var il = null;
function al(e) {
	il = e;
}
var ol = null;
function sl(e) {
	el !== null && (el.f & 2097152 || el.f & 2) && (ol ??= /* @__PURE__ */ new Set()).add(e);
}
var cl = null, ll = null, ul = null, dl = 1, fl = [], pl = 1, ml = 1;
function hl() {
	return ml - pl - (cl === null ? 0 : cl.length);
}
var gl = 0, _l = 0;
function eu(e) {
	_l = e;
}
var tu = 0, nu = null, ru = 0, iu = 0;
function au() {
	(tu !== 0 || hn !== null) && (nu?.clear(), iu++, ru = sr());
}
function ou() {
	tu = 0, nu = null;
}
function su(e = !1) {
	return e || au(), ++dl;
}
function cu(e) {
	return hn === null ? (e.f & 2 && rn(e), e.wv) : e.f & 2 ? an(e).wv : (hn.get(e) ?? e).wv;
}
function lu(e, t, n = null) {
	if (e !== null) {
		tu !== 0 && hn !== null && (tu += t.length) > 1e5 && (nu ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = cu(e[r]);
			if (pu(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function uu(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (pu(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (hn === null ? rn(a) : o = an(a), pu(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (uu(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (cu(a) > t) return !0;
	}
	return !1;
}
function du(e) {
	return !!(e.f & 4194320) && er?.get_record(e) || e;
}
function fu(e) {
	var t = e.f & 2 ? e.parent : e;
	return pu(t) ? null : t;
}
function pu(e) {
	return e !== null && !!(e.f & 16384);
}
function mu(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = fu(e);
	if (t & 67108864) {
		if (uu(e.deps, e.wv, n)) return !0;
	} else {
		var r = du(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (tu !== 0 && (t & 514) == 2 && hn === null) {
			var o = e, s = ru;
			if (o.mv === s) return !1;
			if (!lu(i, a, n)) return !0;
			s === ru && !pu(n) && (o.mv = s);
		} else if (!lu(i, a, n)) return !0;
	}
	return pu(n) || t & 512 && st(e, 0), !1;
}
function hu(e, t, n, r = h) {
	var i = e.reactions;
	if (i !== null && !(ol !== null && ol.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, hu(s, t, n, g);
		} else t === o && pr.ensure().schedule(t, r);
	}
}
var gu = null;
function _u(e) {
	var t = cl, n = pl, r = ll, i = ul, a = el, o = tl, s = ol, c = lt, l = nl, u = _l, d = e.f, f = e.deps;
	pl = ml, ul = ll = cl = null, el = d & 96 ? null : e, ol = null, tl = e, ut(e.ctx), nl = !1, _l = ++gl;
	var p = gu;
	gu = null;
	try {
		e.f |= w;
		var m = (0, e.fn)();
		if (e.f |= y, td(e, d, m, !1), ul !== null && mt() && !nl && ml > pl && !(e.f & 6146)) for (var h = sr(), g = 0; g < ul.length; g++) hu(ul[g], e, h);
		return ul !== null && a !== null && a === o && a !== e && (i === null ? i = ul : i.push(...ul)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = mo(t);
		} finally {
			td(e, d, _, _ === t);
		}
		return _;
	} finally {
		gu?.signal, cl !== null && ed(cl, cl.length), f !== null && ed(f, hl()), e.f ^= w, ml = pl, pl = n, cl = t, ll = r, ul = i, el = a, tl = o, ol = s, ut(c), nl = l, _l = u, gu = p;
	}
}
function ed(e, t) {
	if (pl === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = fl.pop();
}
function td(e, t, n, r) {
	var i = e.deps, a = ml - pl, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && mc) (function(e, t, n, r, i) {
			for (var a = 0, o = hl(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : cl[s - o];
				a = Math.max(a, md(c));
			}
			_c = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & D) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && hn === null && sn !== null && sn.next !== null && rd(e, t), cl === null && hn === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && nd(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : er !== null && er === ln, o = e.deps, s = o, c = hl();
			(cl !== null || c !== o?.length) && (s = c === 0 ? cl : o.slice(0, c).concat(cl ?? []));
			var l = (!a && hn === null ? e.dv : ll) ?? [];
			if (hn === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (hn.get(d) ?? d).wv;
			}
			if (hn !== null && t & 2) {
				var f = e, p = hn.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || rd(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || ad(e), h = el !== null && !nl && !!(e.f & 512), g = e.edges;
			if (a && g !== null) {
				if (cl !== null) {
					e.edges = g = g.slice();
					for (d of cl) ff.call(g, d) || (g.push(d), h && (d.reactions ??= []).push(e));
				}
			} else if (!m && g === o) {
				if (g !== null) for (u = c; u < g.length; u++) cd(e, g[u]);
				if (h && cl !== null) for (d of cl) (d.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var _ = new Set(s);
				if (m) for (var v = sn; v !== null; v = v.next) for (d of v.records?.get(e)?.deps ?? []) _.add(d);
				var y = m ? Array.from(_) : s;
				for (d of g ?? []) _.delete(d) || cd(e, d);
				if (h) for (d of _) (d.reactions ??= []).push(e);
				e.edges = y;
			}
			if (a) {
				var b = er;
				(b.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
					deps: s,
					dv: l,
					v: r,
					e: i,
					wv: function(e, t, n, r) {
						return e.wv;
					}(e, b, r, i),
					ac: gu
				} : {
					deps: s,
					dv: l,
					ac: gu
				});
			} else e.deps = s, e.dv = l, t & 2 && (nd(e, r, i), er?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function nd(e, t, n) {
	var r = e.f & ~D;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = su(!0), r = n ? r | E : r & ~E), e.f = r, ct(e);
}
function rd(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = sn; i !== null; i = i.next) i !== er && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & E) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function id(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | E : n.f & ~E) & ~D, ct(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function ad(e) {
	for (var t = sn; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function od(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || ad(e))) {
		for (var r of t) n !== null && ff.call(n, r) || cd(e, r);
		e.edges = n;
	}
}
function sd(e, t) {
	var n = e.reactions ??= [];
	ff.call(n, t) || n.push(t);
}
function cd(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = tt.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (cl === null || !ff.call(cl, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, _n?.delete(a)), a.v !== j && ct(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), ld(t), ls(t));
		}(a), ld(a);
	}
}
function ld(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) cd(e, t[n]);
}
function ud(e) {
	var t = e.f;
	if (!(t & 16384)) {
		st(e, 0);
		var n = il;
		il = e;
		try {
			if (t & 16777232 ? us(e) : ls(e), cs(e), e.f & 16384) return;
			var r = _u(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = dl);
		} finally {
			il = n;
		}
	}
}
async function dd() {
	await Promise.resolve(), mr();
}
function W(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	tc?.add(e);
	var i = null, a = !1;
	if (el !== null && !nl && !(il !== null && il.f & 16384) && (ol === null || !ol.has(e))) {
		r = n && !(e.f & 512) && !!(el.f & 512);
		var o = el.deps;
		if (el.f & 2097152) e.rv < pl && (pl !== 1 && fl.push(e.rv), e.rv = ml++, cl === null ? (o === null || o[e.rv - pl] !== e) && (cl = [e]) : cl.push(e)), a = !0;
		else {
			i = el;
			var s = el.edges;
			s !== null && ff.call(s, e) || (el.edges = s === null ? [e] : [...s, e]), sd(e, el);
		}
	}
	if (mc) {
		var c = pd(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = !(t & 32768) && u.edges === null;
		if (r && (u.f |= 512), !(t & 512) && !d) {
			var f = tu === 0;
			f && (tu = 1, ru = sr());
			try {
				hn === null ? rn(u) : l = an(u);
			} finally {
				f && ou(), r && (on(u), fd(u));
			}
		} else hn === null ? rn(u) : l = an(u);
		if (l !== void 0 && a) {
			var p = e.rv - pl, m = ll ??= Array(p + 1), h = m[p];
			h === void 0 ? m[p] = l.wv : h !== l.wv && (m[p] = -1);
		}
	} else hn !== null && (l = hn.get(e));
	if (i !== null && function(e, t, n) {
		var r = du(e), i = r.deps;
		r.dv === null || i !== null && ff.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function fd(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) sd(t, e), t.f & 2 && !(t.f & 512) && (on(t), fd(t));
}
function pd(e) {
	var t = e.wv > hc ? void 0 : dn?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (dn ?? pn()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? hn?.get(e), a = i === void 0 ? (e.f & D) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
	i ??= {
		v: e.v,
		wv: e.wv,
		e: (e.f & E) !== 0,
		assigned: (e.f & D) !== 0
	};
	for (var u = 0; c && u < l; u++) {
		var d = md(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (nn(e), r = _c, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function md(e) {
	return (pd(e) ?? hn?.get(e) ?? e).wv;
}
function hd(e) {
	var t = nl;
	try {
		return nl = !0, e();
	} finally {
		nl = t;
	}
}
[.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")];
var gd = ["touchstart", "touchmove"];
function _d(e) {
	return gd.includes(e);
}
// node_modules/svelte/src/internal/client/dom/elements/events.js
var ef = Symbol("events"), tf = Symbol("propagation stopped at");
function nf(e, t, n, r = {}) {
	var i = ht != null;
	function a(...e) {
		if (i) return uc(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || cf.call(t, a), r.capture || a[tf] !== t) return uc(() => n?.call(this, a));
	}
	return function(e, t, n, r) {
		e.addEventListener(t, n, r);
	}(t, e, a, r), a;
}
function rf(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = nf(e, t, n, a);
	ht == null && (t === document.body || t === window || t === document || typeof HTMLMediaElement < "u" && t instanceof HTMLMediaElement) && _o(() => {
		{
			let n = t, r = e, i = o, s = a;
			n.removeEventListener(r, i, s);
		}
	});
}
function G(e, t, n) {
	(t[ef] ??= {})[e] = n;
}
var af = /* @__PURE__ */ new Map(), of = null, sf = !1;
function cf(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[tf] === t)) {
		n || delete e[tf];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		of = e, sf || (sf = !0, setTimeout(() => {
			sf = !1, of = null;
		}));
		var c = 0, l = of === e && e[ef];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[ef] = t;
				return;
			}
			var d = o.indexOf(t);
			if (d === -1) return;
			u <= d && (c = u);
		}
		if ((s = o[c] || e.target) !== t) {
			i(e, "currentTarget", {
				configurable: !0,
				get() {
					return s || r;
				}
			});
			var f = el, p = il;
			rl(null), al(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[ef]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[tf] = t);
						break;
					}
					c++, s = c < o.length ? o[c] : null;
				}
				if (m) {
					for (let e of h) queueMicrotask(() => {
						throw e;
					});
					throw m;
				}
			} finally {
				s = null, e[ef] = t, delete e.currentTarget, rl(f), al(p);
			}
		}
	}
}
// node_modules/svelte/src/internal/client/dom/reconciler.js
var lf = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function uf(e) {
	var t, n = da("template");
	return n.innerHTML = (t = e.replaceAll("<!>", "<!---->"), lf?.createHTML(t) ?? t), n.content;
}
// node_modules/svelte/src/internal/client/dom/template.js
function df(e, t) {
	var n = il;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function n(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (M) return df(N, null), N;
		r === void 0 && (r = uf(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ sa(r)));
		var t = lo(r, !0);
		return n ? df(/* @__PURE__ */ sa(t), eo(t)) : df(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function pf(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (M) return df(N, null), N;
		if (!o) {
			var e = /* @__PURE__ */ sa(uf(a));
			if (i) for (o = fa(); /* @__PURE__ */ sa(e);) no(o, /* @__PURE__ */ sa(e));
			else o = /* @__PURE__ */ sa(e);
		}
		var t = lo(o, !0);
		return i ? df(/* @__PURE__ */ sa(t), eo(t)) : df(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function r(e, t) {
	return /* @__PURE__ */ pf(e, t, "svg");
}
function hf(e = "") {
	if (!M) {
		var t = function(e) {
			return document.createTextNode(e);
		}(e + "");
		return df(t, t), t;
	}
	var n = N;
	return ga(n) === 3 ? ha(n) : (ro(n, n = aa()), de(n)), df(n, n), n;
}
function gf() {
	if (M) return df(N, null), N;
	var e = fa(), t = pa(""), n = oa();
	return no(e, t), no(e, n), df(t, n), e;
}
function K(e, t) {
	if (M) {
		var n = il;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = N), fe();
	} else e !== null && ro(e, t);
}
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var _f = x | S, ep = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = M ? N : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	local_pending_count = 0;
	#l = [];
	effect_pending = null;
	effect_pending_subscriber = null;
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = il;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = il.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = as(() => {
			if (M) {
				let e = he(this.#t);
				if (fe(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, _f), M && (this.#e = N);
	}
	#u() {
		var e = M;
		try {
			this.#a = ss(() => this.#r(this.#e));
		} catch (t) {
			e && ce(!0), this.error(t);
		}
	}
	#d(e) {
		let t = hd(() => this.#n.failed), { reset: n, invoke_onerror: r } = this.#f(e);
		it(r), t && (this.#s = ss(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0, n && function(e) {
				throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
			}(), this.#s !== null && ms(this.#s, () => {
				this.#s = null;
			}), this.#h(() => {
				this.#m();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#p()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					ho(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (v | b)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = ss(() => {
				this.#r(this.#e);
			}), pr.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = il, n = el, r = lt;
		al(this.#i), rl(this.#i), ut(this.#i.ctx);
		try {
			return pr.ensure().with_view(e);
		} finally {
			al(t), rl(n), ut(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		this.is_pending = !1, this.#o && ms(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (ro(this.#e, this.#c), null);
	}
	queue_effects(e) {
		for (let t of this.#l) st(t, h), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function q(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[re] ??= ao(e)) && (e[re] = n, e.nodeValue = `${n}`);
}
function tp(e, t) {
	return function(e, t) {
		var n = le;
		ue(!1);
		try {
			return np(e, t);
		} finally {
			ue(n);
		}
	}(e, t);
}
function np(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = function(e) {
		pr.ensure();
		let t = go(64 | S, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? ms(t, () => {
				fs(t), n(void 0);
			}) : (fs(t), n(void 0));
		});
	}(() => {
		var o = n ?? no(t, oa());
		new ep(o, { pending: () => {} }, (t) => {
			dt({});
			var n = lt;
			if (a && (n.c = a), i && (r.$$events = i), M && df(t, null), l = e(t, r) || pt(), M && (il.nodes.end = N, N === null || ga(N) !== 8 || ao(N) !== "]")) throw se(), oe;
			ft();
		}, s);
		var u = c ? null : function(e) {
			var t = /* @__PURE__ */ new Set(), n = (n) => {
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					if (ic !== null && i === "reset") for (let t of [e, Node.prototype.getRootNode.call(e)]) Node.prototype.addEventListener.call(t, i, ic, !0);
					else if (!t.has(i)) {
						t.add(i);
						var a = _d(i);
						for (let t of [e, document]) {
							var o = af.get(t);
							o === void 0 && (o = /* @__PURE__ */ new Map(), af.set(t, o));
							var s = o.get(i);
							s === void 0 ? (Node.prototype.addEventListener.call(t, i, cf, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
						}
					}
				}
			};
			return n(mf(nc)), rc.add(n), () => {
				for (var r of t) for (let t of [e, document]) {
					var i = af.get(t), a = i.get(r);
					--a == 0 ? (Node.prototype.removeEventListener.call(t, r, cf), i.delete(r), i.size === 0 && af.delete(t)) : i.set(r, a);
				}
				rc.delete(n);
			};
		}(t);
		return () => {
			if (u?.(), o !== n) {
				var e = to(o);
				e && function(e, t) {
					return e.removeChild(t);
				}(e, o);
			}
		};
	});
	return rp.set(l, u), l;
}
var rp = /* @__PURE__ */ new WeakMap();
function ip(e, t) {
	let n = rp.get(e);
	return n ? (rp.delete(e), n(t)) : Promise.resolve();
}
// node_modules/svelte/src/internal/client/dom/blocks/branches.js
var ap = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	#o = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = ht;
	}
	#s(e, t) {
		if (this.#e.has(t)) {
			if (e && t.is_skipped(e)) st(e, h), this.#c(t);
			else {
				var n = this.#e.get(t), r = this.#t.get(n);
				if (r) gs(r), this.#r.delete(n);
				else {
					var i = this.#n.get(n);
					i && (this.#t.set(n, i.effect), this.#n.delete(n), io(eo(i.fragment)), ro(this.anchor, i.fragment), r = i.effect, r.f &= ~C, gs(r));
				}
				this.#c(t);
				for (let [e, t] of this.#t) {
					if (e === n || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var n = fa();
							ec(t, n), t.f |= C, gs(t), no(n, oa()), this.#n.set(e, {
								effect: t,
								fragment: n
							});
						} else fs(t);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !r ? (this.#r.add(e), ms(t, i, !1)) : i();
				}
			}
		}
	}
	#c = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (fs(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = ln, r = ua();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = fa(), a = oa();
				no(i, a);
				var o = ss(() => t(a));
				o.f |= C, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, ss(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), M && (this.anchor = N), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			this.#o ??= this.#s.bind(this, il), n.oncommit(this.#o), n.ondiscard(this.#c);
		} else if (this.#s(null, n), n !== null && n.has_skipped_branches) {
			var s = this.#t.get(e);
			s !== void 0 && n.unskip_effect(s);
		}
	}
};
// node_modules/svelte/src/internal/client/dom/blocks/if.js
function J(e, t, n = !1) {
	var r;
	M && (r = N, fe());
	var i = new ap(e);
	function a(e, t) {
		if (M) {
			var n = he(r);
			if (e !== parseInt(n.substring(1))) {
				var a = me();
				de(a), i.anchor = a, ce(!1), i.ensure(e, t), ce(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	as(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? x : 0);
}
// node_modules/svelte/src/internal/client/dom/blocks/key.js
var op = Symbol("NaN");
// node_modules/svelte/src/internal/shared/attributes.js
function sp(e) {
	return typeof e == "object" ? function(e) {
		var t = [], n = /* @__PURE__ */ new Map();
		function r(e) {
			var r = t.length;
			if (t.push(e), !cp.test(e)) {
				var i = n.get(e);
				i ? i.push(r) : n.set(e, [r]);
			}
		}
		function i() {
			for (t.pop(); t[t.length - 1] === "";) t.pop();
		}
		function a(e) {
			if (e) {
				if (typeof e == "string" || typeof e == "number") {
					t.length && r(" ");
					for (var o of ("" + e).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || []) r(o);
				} else if (ae(e)) for (var s = 0; s < e.length; s++) a(e[s]);
				else if (typeof e == "object") for (var c in e) {
					var l = e[c];
					if (l && c) a(c);
					else if (l === !1) for (var u of c.split(cp)) {
						var d = n.get(u);
						if (d) {
							n.delete(u);
							for (var f of d) f < t.length - 2 ? t[f] = t[f + 1] = "" : (i(), i());
						}
					}
				}
			}
		}
		return a(e), t.join("");
	}(e) : e ?? "";
}
var cp = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function lp(e, t) {
	for (var n = 0; (n = e.indexOf(t, n)) >= 0;) {
		var r = n + t.length;
		if ((n === 0 || cp.test(e[n - 1])) && (r === e.length || cp.test(e[r]))) {
			if (r === e.length) return e.substring(0, n - 1);
			e = e.substring(0, n) + e.substring(r + 1);
		} else n = r;
	}
	return e;
}
function up(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function dp(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function fp(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function pp(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? fp(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= C, ec(a, fa()), gs(a), a !== e.effect.last && (im(e, a.prev, a.next), im(e, e.effect.last, a), im(e, a, null))) : fs(t[i], n);
	}
}
function mp(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var hp = /* @__PURE__ */ new WeakMap(), gp = {};
function _p() {
	var e = hp.get(ht ?? gp);
	if (e) return e;
	var t = oa();
	return hp.set(ht ?? gp, t), t;
}
function em(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = M ? de(/* @__PURE__ */ sa(c)) : no(c, oa());
	}
	M && fe();
	var l = null, u = /* @__PURE__ */ en(() => {
		var e = n();
		return ae(e) ? e : e == null ? [] : mf(e);
	}), d = /* @__PURE__ */ new Map(), f = 0;
	function p(e) {
		if (!(g.effect.f & 16384)) {
			if (g.pending.delete(e), f === 1) return;
			var n = W(u);
			g.fallback = l, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = tm(e.effect.first), l, u = null, d, f = [], p = [], m, h, g, _;
				if (a) for (_ = 0; _ < o; _ += 1) m = t[_], h = i(m, _), (g = s.get(h).e).f & 268435456 || (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
				for (_ = 0; _ < o; _ += 1) {
					if (m = t[_], h = i(m, _), g = s.get(h).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(g), t.done.delete(g);
					if (g.f & 8192 && (gs(g), a && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), g.f & 268435456) {
						if (g.f ^= C, a && g.nodes?.a?.unfix(), g === c) rm(g, null, n), gs(g);
						else {
							var v = u ? u.next : c;
							g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), im(e, u, g), im(e, g, v), rm(g, v, n), gs(g), u = g, f = [], p = [], c = tm(u.next);
							continue;
						}
					}
					if (g !== c) {
						if (l !== void 0 && l.has(g)) {
							if (f.length < p.length) {
								var y = p[0], b;
								u = y.prev;
								var x = f[0], S = f[f.length - 1];
								for (b = 0; b < f.length; b += 1) rm(f[b], y, n);
								for (b = 0; b < p.length; b += 1) l.delete(p[b]);
								im(e, x.prev, S.next), im(e, u, x), im(e, S, y), c = y, u = S, --_, f = [], p = [];
							} else l.delete(g), rm(g, c, n), im(e, g.prev, g.next), im(e, g, u === null ? e.effect.first : u.next), im(e, u, g), u = g;
							continue;
						}
						for (f = [], p = []; c !== null && c !== g;) (l ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = tm(c.next);
						if (c === null) continue;
					}
					g.f & 268435456 || f.push(g), u = g, c = tm(g.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (pp(e, mf(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var w = [];
					if (l !== void 0) for (g of l) g.f & 8192 || w.push(g);
					for (; c !== null;) !(c.f & 268443648) && c !== e.fallback && w.push(c), c = tm(c.next);
					var T = w.length;
					if (T > 0) {
						var E = r & 4 && o === 0 ? n : null;
						if (a) {
							for (_ = 0; _ < T; _ += 1) {
								var D = w[_].nodes?.a;
								D?.measure(), D?.capture_size();
							}
							for (_ = 0; _ < T; _ += 1) w[_].nodes?.a?.set_position();
							for (_ = 0; _ < T; _ += 1) w[_].nodes?.a?.set_transform();
						}
						(
						// node_modules/svelte/src/internal/client/dom/blocks/each.js
						function(e, t, n) {
							for (var r = [], i = t.length, a, o = 0; o < i; o++) {
								let n = t[o];
								ms(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											pp(e, mf(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
										}
									} else r.push(n);
								}, !1);
							}
							if (r.length === i) {
								var s = n !== null && e.pending.size === 0;
								if (s) {
									var c = n, l = to(c);
									la(l), no(l, c), e.items.clear();
								}
								pp(e, t, !s);
							} else {
								a = {
									pending: new Set(t),
									done: new Set(r)
								};
								for (let e of r) a.pending.delete(e);
								(e.outrogroups ??= /* @__PURE__ */ new Set()).add(a);
							}
						})(e, w, E);
					}
				}
				a && it(() => {
					if (d !== void 0) for (g of d) g.nodes?.a?.apply();
				});
			}(g, n, o, t, r), l !== null && (n.length === 0 ? l.f & 268435456 ? (l.f ^= C, rm(l, null, o)) : gs(l) : ms(l, () => {
				l = null;
			})), h();
		}
	}
	function m(e) {
		g.pending.delete(e), g.effect.f & 16384 || h();
	}
	function h() {
		for (var e, t = g.effect.last; t !== null;) {
			var n = t.prev;
			if (t.f & 32 && t !== l) {
				if (!(t.f & 268435456)) break;
				!(e ??= fp(g)).has(t) && !mp(g, t) && fs(t);
			}
			t = n;
		}
	}
	var g = {
		effect: as(() => {
			var e = ++f === 1, c = W(u), h = c.length;
			let g = !1;
			M && he(o) === "[!" != (h === 0) && (o = me(), de(o), ce(!1), g = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = ln, y = ua() || !1, b = 0; b < h; b += 1) {
				M && ga(N) === 8 && ao(N) === "]" && (o = N, g = !0, ce(!1));
				var x = c[b], S = r(x, b), w = e ? null : s.get(S);
				w ? (w.v && pi(w.v, x), w.i && pi(w.i, b), y && v.unskip_effect(w.e)) : (w = nm(s, e ? o : _p(), x, S, b, i, t, n), e || (w.e.f |= C), y && v.unskip_new_effect(w.e), s.set(S, w)), _.add(S);
			}
			if (h === 0 && a && !l && (e ? l = ss(() => a(o)) : (l = ss(() => a(_p())), l.f |= C, y && v.unskip_new_effect(l))), y && l !== null && (h === 0 ? v.unskip_effect(l) : v.skip_effect(l)), h > _.size && function(e) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}({
				a: "",
				b: "",
				value: ""
			}), M && h > 0 && de(me()), !e || y) {
				if (d.set(v, _), y) {
					if (s.size !== _.size) for (let [e, t] of s) _.has(e) || v.skip_effect(t.e);
					v.oncommit(p), v.ondiscard(m);
				} else if (p(v), v !== null && v.has_skipped_branches) {
					for (let e of _) {
						var T = s.get(e);
						T !== void 0 && v.unskip_effect(T.e);
					}
					h === 0 && l !== null && v.unskip_effect(l);
				}
			}
			g && ce(!0), W(u);
		}),
		flags: t,
		items: s,
		pending: d,
		outrogroups: null,
		fallback: l
	};
	M && (o = N);
}
function tm(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function nm(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? li(n) : /* @__PURE__ */ ui(n, !1, !1) : null, l = o & 2 ? li(i) : null;
	return {
		v: c,
		i: l,
		e: ss(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function rm(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 268435456) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ ca(r);
		if (ro(a, r), r === i) return;
		r = o;
	}
}
function im(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/svelte/src/internal/client/dom/css.js
function am(e, t) {
	rs(() => {
		e = il?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = da("style");
			e.id = t.hash, e.textContent = t.code, no(r, e);
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/class.js
function Y(e, t, n, r, i, a) {
	var o = e[te];
	if (M || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) for (var i of Object.keys(n)) n[i] ? r = r ? r + " " + i : i : r.length && (r = lp(r, i));
			return r === "" ? null : r;
		}(n, r, a);
		M && s === oo(e, "class") || (s == null ? so(e, "class") : t ? e.className = s : ma(e, "class", s)), e[te] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && po(e, c, l);
	}
	return a;
}
// node_modules/svelte/src/internal/client/dom/elements/style.js
function om(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? fo(e, i) : uo(e, i, a, r));
	}
}
function sm(e, t, n, r) {
	var i = e[ne];
	if (M || i !== t) {
		var a = function(e, t) {
			if (t) {
				var n = "", r, i;
				if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
					e = String(e).trim();
					var a = !1, o = 0, s = [];
					r && s.push(...Object.keys(r).map(dp)), i && s.push(...Object.keys(i).map(dp));
					var c = 0, l = "", u = null;
					let t = e.length;
					for (var d = 0; d <= t; d++) {
						var f = e[d];
						if (a) a === f && (a = !1);
						else if (f === "/" && e[d + 1] === "*") {
							var p = e.indexOf("*/", d + 2);
							if (p === -1) break;
							l += e.slice(c, d), d = p + 1, c = d + 1;
						} else f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" ? o-- : o === 0 && (f === ":" && u === null ? u = dp((l + e.slice(c, d)).trim()) : (f === ";" || d === t) && (u !== null && !s.includes(u) && (l += e.slice(c, d), n += " " + l.trim() + ";"), c = d + 1, l = "", u = null));
					}
				}
				return r && (n += up(r)), i && (n += up(i, !0)), (n = n.trim()) === "" ? null : n;
			}
			return e == null ? null : String(e);
		}(t, r);
		M && a === oo(e, "style") || (a == null ? so(e, "style") : function(e, t) {
			e.style.cssText = t;
		}(e, a)), e[ne] = t;
	} else r && (Array.isArray(r) ? (om(e, n?.[0], r[0]), om(e, n?.[1], r[1], "important")) : om(e, n, r));
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function cm(e, t) {
	t ? co(e, "selected") || ma(e, "selected", "") : so(e, "selected");
}
function lm(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!ae(t)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var r of e.options) r.selected = fc(t, fm(r));
	} else {
		for (r of e.options) if (ea(fm(r), t)) {
			e.size > 1 && !r.selected ? e.selectedIndex = r.index : r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function um(e) {
	var t = new MutationObserver((t) => {
		t.every(pm) || ("__defaultValue" in e && function(e, t) {
			var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
			if (!r || ae(i)) {
				e.selectedIndex;
				for (var a of e.options) {
					var o = fm(a);
					cm(a, r ? fc(i, o) : ea(o, n));
				}
			}
		}(e, !1), "__value" in e && lm(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), _o(() => {
		t.disconnect();
	});
}
function dm(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	dc(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), fm);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && fm(o);
		}
		n(a), e.__value = a, ln !== null && r.add(ln);
	}), rs(() => {
		var a = t();
		if (e === document.activeElement && r.has(er)) {
			if (e.multiple && ae(a)) for (let e = 0; e < a.length; e++) a[e];
		} else {
			if (lm(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = fm(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function fm(e) {
	return "__value" in e ? e.__value : e.value;
}
function pm(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/svelte/src/internal/client/dom/elements/attributes.js
var mm = Symbol("is custom element"), hm = Symbol("is html"), gm = e ? "link" : "LINK";
function X(e) {
	if (M) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, co(e, "value")) {
					var n = e.value, r = /^(email|number|password|search|tel|text|url)$/.test(e.type);
					r && (e.value = n), Q(e, "value", null), r || (e.value = n);
				}
				if (co(e, "checked")) {
					var i = e.checked;
					Q(e, "checked", null), e.checked = i;
				}
			}
		};
		e[ie] = n, it(n), cc();
	}
}
function Z(e, t, n) {
	var r = th(e);
	t in r && r[t] === n || (r[t] = n, e[t] = n);
}
function _m(e, t) {
	var n = th(e);
	n.value === (n.value = t ?? void 0) || ht == null && typeof t == "string" && e.value === t || function(e, t) {
		t == null && typeof e.value == "number" ? e.removeAttribute("value") : e.value = t ?? "";
	}(e, t);
}
function eh(e, t) {
	var n = th(e);
	n.checked !== (n.checked = t ?? void 0) && (e.checked = t);
}
function Q(e, t, n, r) {
	var i = th(e);
	if (!(M && (i[t] = oo(e, t), t === "src" || t === "srcset" || t === "href" && _a(e) === gm))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? so(e, t) : typeof n != "string" && function(e) {
			var t = oo(e, "is"), n = t || _a(e), r = nh.get(n);
			if (r) return r;
			r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || nh.set(n, r);
			for (var i, a = e, s = Element.prototype; s !== a;) {
				for (var c in i = o(a)) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
				a = l(a);
			}
			return r;
		}(e).has(t) ? e[t] = n : (!M || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && ma(e, t, n));
	}
}
function th(e) {
	return e[A] ??= {
		[mm]: _a(e).includes("-"),
		[hm]: ht == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var nh = /* @__PURE__ */ new Map();
// node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function $(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	dc(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = ih(e) ? ah(a) : a, n(a), ln !== null && r.add(ln), await dd(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (M && e.defaultValue !== e.value || hd(t) == null && e.value) && (n(ih(e) ? ah(e.value) : e.value), ln !== null && r.add(ln)), is(() => {
		var n = t();
		e === document.activeElement && r.has(er) || ih(e) && n === ah(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function rh(e, t, n = t) {
	dc(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (M && e.defaultChecked !== e.checked || hd(t) == null) && n(e.checked), is(() => {
		e.checked = !!t();
	});
}
function ih(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function ah(e) {
	return e === "" ? null : +e;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function oh(e, t) {
	return e === t || e?.[O] === t;
}
function sh(e = pt(), t, n, r) {
	var i = lt.r, a = il;
	return rs(() => {
		var o, s;
		return is(() => {
			o = s, s = r?.() || [], hd(() => {
				oh(n(...s), e) || (t(e, ...s), o && oh(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && oh(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// node_modules/svelte/src/internal/client/reactivity/store.js
var ch = !1;
// node_modules/svelte/src/internal/client/reactivity/props.js
function lh(e, t, n, r) {
	var i = !!(n & 8), o = !!(n & 16), s = r, c = !0, l = void 0, u = () => o ? (l ??= /* @__PURE__ */ _t(r), W(l)) : (c && (c = !1, s = o ? hd(r) : r), s);
	let d;
	if (i) {
		var f = O in e || ee in e;
		d = a(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = function(e) {
		var t = ch;
		try {
			return ch = !1, [e(), ch];
		} finally {
			ch = t;
		}
	}(() => e[t]) : p = e[t], p === void 0 && r !== void 0 && (p = u(), d && (function(e) {
		throw Error("https://svelte.dev/e/props_invalid_value");
	}({ key: t }), d(p)));
	var h = () => {
		var n = e[t];
		return n === void 0 ? u() : (c = !0, n);
	};
	if (!(n & 4)) return h;
	if (d) {
		var g = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!t || g || m) && d(t ? h() : e), e) : h();
		});
	}
	var _ = (n & 1 ? _t : en)(h);
	i && W(_);
	var v = il;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? W(_) : i ? R(e) : e;
			return L(_, n), s !== void 0 && (s = n), e;
		}
		return v.f & 16384 ? _.v : W(_);
	});
}
// node_modules/svelte/src/index-client.js
function uh(e) {
	lt === null && (
	// node_modules/svelte/src/internal/shared/errors.js
	function(e) {
		throw Error("https://svelte.dev/e/lifecycle_outside_component");
	})({ name: "onMount" }), es(() => {
		let t = hd(e);
		if (typeof t == "function") return t;
	});
}
// node_modules/svelte/src/internal/disclose-version.js
(function() {
	if (ta === void 0) {
		ta = window, na = document;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		ra = a(t, "firstChild").get, ia = a(t, "nextSibling").get, u(e) && (e[te] = void 0, e[A] = null, e[ne] = void 0, e.__e = void 0), u(n) && (n[re] = void 0);
	}
})(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// src/lib/payloads.ts
function dh(e) {
	return e.split(/\r?\n|,/).map((e) => e.trim()).filter((e) => e.length > 0);
}
function fh(e, t, n) {
	let r = String(e ?? "").trim();
	if (r.length === 0) return;
	let i = Number(r);
	if (!Number.isInteger(i) || i < 1 || n !== void 0 && i > n) throw Error(n === void 0 ? `${t} must be a positive integer.` : `${t} must be an integer between 1 and ${n}.`);
	return i;
}
function ph(e) {
	let t = e.baseReportPath.trim(), n = e.tunedReportPath.trim();
	if (!t || !n) throw Error("Both base and tuned evaluation report paths are required.");
	let r = fh(e.minSliceCount, "Min slice count");
	return {
		base_report_path: t,
		tuned_report_path: n,
		...r === void 0 ? {} : { min_slice_count: r }
	};
}
// src/lib/api.ts
async function mh(e, t, n = {}, r) {
	return await e.network.json(`tools/${t}`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(n),
		signal: r
	});
}
function hh(e) {
	throw Error(`Unhandled JobPhase: ${String(e)}`);
}
function gh(e) {
	switch (e) {
		case "planned": return "Planned";
		case "running_sft": return "Running SFT";
		case "running_dpo": return "Running DPO";
		case "exporting_gguf": return "Exporting GGUF";
		case "evaluating_gate": return "Evaluating Gate";
		case "succeeded": return "Succeeded";
		case "preempted": return "Preempted";
		case "cancelled": return "Cancelled";
		case "rejected_by_gate": return "Rejected by Gate";
		case "failed": return "Failed";
		default: return hh(e);
	}
}
function _h(e) {
	switch (e) {
		case "succeeded": return "good";
		case "running_sft":
		case "running_dpo":
		case "exporting_gguf":
		case "evaluating_gate":
		case "preempted": return "warn";
		case "failed":
		case "cancelled":
		case "rejected_by_gate": return "bad";
		case "planned": return "neutral";
		default: return hh(e);
	}
}
function eg(e) {
	return e === "planned" || e === "preempted";
}
function tg(e) {
	return e === "planned" || e === "preempted" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
}
function ng(e) {
	return e === "succeeded";
}
function rg(e) {
	return e === "planned" || e === "preempted" || e === "succeeded" || e === "cancelled" || e === "rejected_by_gate" || e === "failed";
}
function ig(e) {
	return e.recipe ? e.recipe : e.train_dpo_path ? "sft-dpo-lora" : "sft-lora";
}
function ag(e) {
	if (!e?.total || e.total <= 0) return null;
	let t = e.completed ?? 0;
	return Math.min(100, Math.max(0, Math.round(t / e.total * 100)));
}
function og(e) {
	let t = e.observation_state;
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
function sg(e) {
	if (e == null || !Number.isFinite(e) || e < 0) return "—";
	if (e < 1024) return `${e} B`;
	let t = [
		"KiB",
		"MiB",
		"GiB",
		"TiB"
	], n = e / 1024, r = 0;
	for (; n >= 1024 && r < t.length - 1;) n /= 1024, r += 1;
	return `${n >= 10 ? n.toFixed(1) : n.toFixed(2)} ${t[r]}`;
}
function cg(e) {
	return e == null || !Number.isFinite(e) || e < 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} GiB` : `${Math.round(e)} MiB`;
}
function lg(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = /* @__PURE__ */ new Date(e * 1e3);
	return Number.isNaN(t.getTime()) ? "—" : t.toISOString().replace("T", " ").slice(0, 16) + "Z";
}
function ug(e, t = "") {
	return Number.isFinite(e) ? `${e > 0 ? "+" : ""}${e.toFixed(1)}${t}` : "—";
}
function dg(e) {
	let t = [], n = /\b['"]?loss['"]?\s*[:=]\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/i;
	for (let r of e) {
		let e = n.exec(r);
		if (!e?.[1]) continue;
		let i = Number(e[1]);
		Number.isFinite(i) && i >= 0 && t.push(i);
	}
	return t;
}
function fg(e) {
	return e instanceof Error ? e.message : String(e);
}
// src/lib/profiles.ts
var pg = [
	"Qwen/Qwen3-1.7B",
	"Qwen/Qwen3-4B",
	"Qwen/Qwen3-8B",
	"Qwen/Qwen3-14B",
	"Qwen/Qwen2.5-0.5B-Instruct",
	"Qwen/Qwen2.5-3B-Instruct",
	"meta-llama/Llama-3.2-3B-Instruct"
], mg = [
	"Q4_K_M",
	"Q5_K_M",
	"Q6_K",
	"Q8_0",
	"BF16"
], hg = [
	{
		id: "edge",
		label: "Edge / 8–12 GB GPU",
		hardware_hint: "Jetson Orin Nano & 8–12 GB CUDA GPUs",
		builtin: !0,
		base_model: "Qwen/Qwen3-1.7B",
		recipe: "orpo-lora",
		secret_policy: "redact",
		recover_verified_drafts: !0,
		min_examples: 10,
		max_seq_len: 2048,
		lora_r: 16,
		lora_alpha: 32,
		checkpoint_interval_steps: 25,
		max_wall_secs: 3600,
		quant_type: "Q4_K_M",
		export_gguf: !0,
		packing: !1,
		use_liger_kernel: !1,
		allow_cpu_fallback: !1
	},
	{
		id: "apu-rocm",
		label: "AMD APU / ROCm",
		hardware_hint: "Ryzen 8700G, Strix Halo & ROCm unified RAM",
		builtin: !0,
		base_model: "Qwen/Qwen3-1.7B",
		recipe: "orpo-lora",
		secret_policy: "redact",
		recover_verified_drafts: !0,
		min_examples: 10,
		max_seq_len: 2048,
		lora_r: 16,
		lora_alpha: 32,
		checkpoint_interval_steps: 25,
		max_wall_secs: 3600,
		quant_type: "Q4_K_M",
		export_gguf: !0,
		packing: !1,
		use_liger_kernel: !1,
		allow_cpu_fallback: !1
	},
	{
		id: "workstation",
		label: "Workstation / 16–24 GB GPU",
		hardware_hint: "RTX 4080/4090, RX 7900 XTX, Colab T4/L4",
		builtin: !0,
		base_model: "Qwen/Qwen3-4B",
		recipe: "sft-dpo-lora",
		secret_policy: "redact",
		recover_verified_drafts: !0,
		min_examples: 10,
		max_seq_len: 2048,
		lora_r: 16,
		lora_alpha: 32,
		checkpoint_interval_steps: 50,
		max_wall_secs: 7200,
		quant_type: "Q4_K_M",
		export_gguf: !0,
		packing: !0,
		use_liger_kernel: !1,
		allow_cpu_fallback: !1
	},
	{
		id: "datacenter",
		label: "Datacenter / 40–80+ GB GPU",
		hardware_hint: "A100, H100, L40S, Colab/HF A100",
		builtin: !0,
		base_model: "Qwen/Qwen3-8B",
		recipe: "sft-dpo-lora",
		secret_policy: "redact",
		recover_verified_drafts: !0,
		min_examples: 10,
		max_seq_len: 4096,
		lora_r: 32,
		lora_alpha: 64,
		checkpoint_interval_steps: 100,
		max_wall_secs: 14400,
		quant_type: "Q6_K",
		export_gguf: !0,
		packing: !0,
		use_liger_kernel: !1,
		allow_cpu_fallback: !1
	},
	{
		id: "apple-silicon",
		label: "Apple Silicon (16–24 GB MLX)",
		hardware_hint: "macOS arm64 unified memory (M1–M4)",
		builtin: !0,
		base_model: "Qwen/Qwen3-4B",
		recipe: "sft-lora",
		secret_policy: "redact",
		recover_verified_drafts: !0,
		min_examples: 10,
		max_seq_len: 2048,
		lora_r: 16,
		lora_alpha: 32,
		checkpoint_interval_steps: 25,
		max_wall_secs: 3600,
		quant_type: "Q4_K_M",
		export_gguf: !0,
		packing: !1,
		use_liger_kernel: !1,
		allow_cpu_fallback: !1
	},
	{
		id: "apple-silicon-pro",
		label: "Apple Silicon Pro / Max (36+ GB MLX)",
		hardware_hint: "macOS arm64 Max / Ultra / Studio (36–128+ GB)",
		builtin: !0,
		base_model: "Qwen/Qwen3-8B",
		recipe: "sft-lora",
		secret_policy: "redact",
		recover_verified_drafts: !0,
		min_examples: 10,
		max_seq_len: 4096,
		lora_r: 32,
		lora_alpha: 64,
		checkpoint_interval_steps: 50,
		max_wall_secs: 7200,
		quant_type: "Q5_K_M",
		export_gguf: !0,
		packing: !1,
		use_liger_kernel: !1,
		allow_cpu_fallback: !1
	},
	{
		id: "cpu-smoke",
		label: "CPU-Only Fallback",
		hardware_hint: "No AI GPU — small-model smoke tests",
		builtin: !0,
		base_model: "Qwen/Qwen2.5-0.5B-Instruct",
		recipe: "sft-lora",
		secret_policy: "redact",
		recover_verified_drafts: !0,
		min_examples: 10,
		max_seq_len: 1024,
		lora_r: 8,
		lora_alpha: 16,
		checkpoint_interval_steps: 10,
		max_wall_secs: 1800,
		quant_type: "Q4_K_M",
		export_gguf: !0,
		packing: !1,
		use_liger_kernel: !1,
		allow_cpu_fallback: !0
	}
];
function gg(e, t) {
	return e.find((e) => e.id === t) ?? hg.find((e) => e.id === t) ?? e[0] ?? hg[0];
}
function _g(e) {
	if (!e.builtin) return !1;
	let t = hg.find((t) => t.id === e.id);
	return t ? e.label !== t.label || e.hardware_hint !== t.hardware_hint || e.base_model !== t.base_model || e.recipe !== t.recipe || e.secret_policy !== t.secret_policy || e.recover_verified_drafts !== t.recover_verified_drafts || e.min_examples !== t.min_examples || e.max_seq_len !== t.max_seq_len || e.lora_r !== t.lora_r || e.lora_alpha !== t.lora_alpha || e.checkpoint_interval_steps !== t.checkpoint_interval_steps || e.max_wall_secs !== t.max_wall_secs || e.export_gguf !== t.export_gguf || e.quant_type !== t.quant_type || !!e.packing !== t.packing || !!e.use_liger_kernel !== t.use_liger_kernel || !!e.allow_cpu_fallback !== t.allow_cpu_fallback : !1;
}
function e_(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = Math.round(e / 60), n = Math.floor(t / 60), r = t % 60;
	return n === 0 ? `${t}m` : r === 0 ? `${n}h` : `${n}h ${r}m`;
}
function t_(e) {
	let t = e.base_model.split("/").pop() ?? e.base_model, n = e.recipe === "sft-dpo-lora" ? "SFT+DPO" : e.recipe === "orpo-lora" ? "ORPO" : "SFT only", r = e_(e.max_wall_secs), i = [];
	e.packing && i.push("packing"), e.use_liger_kernel && i.push("Liger"), e.allow_cpu_fallback && i.push("CPU fallback");
	let a = i.length > 0 ? ` · ${i.join(", ")}` : "";
	return `${t} · ${n} · ${r} cap · ${e.quant_type}${a}`;
}
var n_ = 36e3, r_ = 36e3, i_ = 38e3, a_ = 15e3, o_ = [
	"780m",
	"890m",
	"8060s",
	"radeon graphics",
	"phoenix",
	"hawk",
	"strix",
	"rembrandt",
	"van gogh"
];
function s_(e) {
	return Math.floor((e + 512) / 1024);
}
function c_(e) {
	if (!e) return {
		profile: "edge",
		reason: "Safe default for 8–12 GB GPUs until hardware probe completes."
	};
	if (e?.os === "macos" && e?.arch === "aarch64") {
		let t = e.mem_total_mib ?? 0;
		return t >= n_ ? {
			profile: "apple-silicon-pro",
			reason: `Apple Silicon with ${s_(t)} GiB unified memory — selects MLX 8B Pro/Max preset.`
		} : {
			profile: "apple-silicon",
			reason: "Apple Silicon detected — selects MLX SFT-only recipe automatically."
		};
	}
	if (e.jetson_tegra) {
		let t = e.mem_total_mib ?? 0;
		return t >= r_ ? {
			profile: "workstation",
			reason: `High-memory NVIDIA Jetson (${s_(t)} GiB unified) — selects 4B SFT+DPO workstation preset.`
		} : {
			profile: "edge",
			reason: "NVIDIA Jetson detected — bounded 1h wall limit, reference-free ORPO, and Q4_K_M export."
		};
	}
	let t = e.gpus.reduce((e, t) => Math.max(e, t.vram_total_mib ?? 0), 0);
	return e.worker_deps?.rocm_available || e.worker_deps?.accelerator_backend === "rocm" || e.gpus.some((e) => function(e) {
		let t = e.toLowerCase();
		return t.includes("amd") || t.includes("radeon") || t.includes("instinct");
	}(e.name)) ? e.gpus.some((e) => e.unified_memory || function(e) {
		let t = e.toLowerCase();
		return o_.some((e) => t.includes(e));
	}(e.name)) || t === 0 ? {
		profile: "apu-rocm",
		reason: "AMD APU / ROCm unified memory detected — selects 1.7B reference-free ORPO preset."
	} : t >= i_ ? {
		profile: "datacenter",
		reason: `Detected ${s_(t)} GiB ROCm GPU — selects 8B datacenter preset with sequence packing.`
	} : t >= a_ ? {
		profile: "workstation",
		reason: `Detected ${s_(t)} GiB ROCm GPU — selects 4B workstation preset with sequence packing.`
	} : {
		profile: "edge",
		reason: `Detected ${s_(t)} GiB ROCm GPU — conservative 8–12 GB preset with reference-free ORPO.`
	} : e.gpus.length > 0 ? t >= i_ ? {
		profile: "datacenter",
		reason: `Detected ${s_(t)} GiB GPU — selects 8B datacenter preset with 4096 context and packing.`
	} : t >= a_ ? {
		profile: "workstation",
		reason: `Detected ${s_(t)} GiB GPU — 2h wall cap, full SFT+DPO, and sequence packing.`
	} : {
		profile: "edge",
		reason: "Conservative 8–12 GB GPU defaults with 1h wall cap and reference-free ORPO."
	} : e.worker_deps?.cuda_available || e.worker_deps?.xpu_available ? {
		profile: "edge",
		reason: "PyTorch GPU accelerator detected — conservative 8–12 GB defaults."
	} : {
		profile: "cpu-smoke",
		reason: "No AI GPU detected — selects CPU-only 0.5B smoke profile with opt-in CPU fallback."
	};
}
var l_ = "mesh-distill.ui-mode";
function u_(e) {
	if (!e) return "—";
	let t = e.split(/[\\/]/).filter(Boolean);
	return t[t.length - 1] ?? e;
}
// src/lib/theme.ts
function d_(e) {
	let t = e.tokens, n = {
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
	return Object.entries(n).map(([e, t]) => `${e}: ${t}`).join("; ");
}
// src/components/CaptureAndPlanTab.svelte
var f_ = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Benchmark tasks JSONL path <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), p_ = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), m_ = /* @__PURE__ */ n("<div class=\"span-2 svelte-17jdxoj\"><dt class=\"svelte-17jdxoj\">Time range</dt> <dd class=\"svelte-17jdxoj\"> </dd></div>"), h_ = /* @__PURE__ */ n("<dl class=\"inspect-grid svelte-17jdxoj\"><div><dt class=\"svelte-17jdxoj\">Lines (valid / total)</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Synthesized / Multi-draft</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Turns with secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-17jdxoj\">File size</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <!></dl>"), g_ = /* @__PURE__ */ n("<option></option>"), __ = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\"> <input class=\"svelte-17jdxoj\"/></label>"), e1 = /* @__PURE__ */ n("<div class=\"two-col svelte-17jdxoj\"><section class=\"panel svelte-17jdxoj\" aria-label=\"Inspect and prepare captures\"><h3 class=\"svelte-17jdxoj\">Inspect &amp; Prepare Captures</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Verification mode <select class=\"svelte-17jdxoj\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <!> <div class=\"field-row svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Dataset output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Secret policy <select class=\"svelte-17jdxoj\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn svelte-17jdxoj\">Inspect</button> <button type=\"button\" class=\"btn primary svelte-17jdxoj\">Prepare Dataset</button></div> <!></div></section> <section class=\"panel svelte-17jdxoj\" aria-label=\"Plan new distillation job\"><h3 class=\"svelte-17jdxoj\">Plan New Distillation Job</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Base model <input list=\"md-plan-models\" class=\"svelte-17jdxoj\"/></label> <datalist id=\"md-plan-models\"></datalist> <label class=\"svelte-17jdxoj\">Recipe <select class=\"svelte-17jdxoj\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>orpo-lora (Single-stage reference-free ORPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class=\"svelte-17jdxoj\">SFT JSONL path <input class=\"svelte-17jdxoj\"/></label> <!> <label class=\"svelte-17jdxoj\">Output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Enable TRL sequence packing (faster SFT on short examples)</span></label> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Enable Liger fused kernels (requires <code>liger-kernel</code>)</span></label> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Allow CPU-only LoRA fallback when no GPU is detected</span></label> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Export &amp; quantize GGUF after training</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn primary svelte-17jdxoj\">Plan Job</button></div></div></section></div>"), t1 = {
	hash: "svelte-17jdxoj",
	code: ".two-col.svelte-17jdxoj {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-17jdxoj {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-17jdxoj h3:where(.svelte-17jdxoj) {font-size:1rem;margin:0;}.form.svelte-17jdxoj {display:grid;gap:10px;}.field-row.svelte-17jdxoj {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}.form.svelte-17jdxoj label:where(.svelte-17jdxoj) {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.form.svelte-17jdxoj label.chk:where(.svelte-17jdxoj) {align-items:center;display:flex;gap:8px;}input.svelte-17jdxoj,\n  select.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-17jdxoj:focus-visible,\n  select.svelte-17jdxoj:focus-visible,\n  .btn.svelte-17jdxoj:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-17jdxoj {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-17jdxoj {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-17jdxoj:disabled {cursor:not-allowed;opacity:0.5;}.inspect-grid.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(2, minmax(0, 1fr));margin:2px 0 0;padding:10px 12px;}.inspect-grid.svelte-17jdxoj dt:where(.svelte-17jdxoj) {color:var(--md-muted);font-size:0.78rem;}.inspect-grid.svelte-17jdxoj dd:where(.svelte-17jdxoj) {font-size:0.85rem;font-weight:600;margin:2px 0 0;}.span-2.svelte-17jdxoj {grid-column:1 / -1;}.warn-text.svelte-17jdxoj {color:var(--md-warn);}"
};
ac(["click"]);
// src/components/CaptureHygienePanel.svelte
var n1 = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-5504rd\"> </button>"), r1 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-5504rd\" aria-label=\"Detected capture files for hygiene\"><span class=\"chip-label svelte-5504rd\">Detected:</span> <!></div>"), i1 = /* @__PURE__ */ n("<div class=\"span-2 svelte-5504rd\"><dt class=\"svelte-5504rd\">Timestamp Range</dt> <dd class=\"svelte-5504rd\"> </dd></div>"), a1 = /* @__PURE__ */ n("<span class=\"pill good svelte-5504rd\">Synthesized</span>"), o1 = /* @__PURE__ */ n("<span class=\"pill svelte-5504rd\"> </span>"), s1 = /* @__PURE__ */ n("<span class=\"pill warn svelte-5504rd\">Secret redacted</span>"), c1 = /* @__PURE__ */ n("<p class=\"sample-line svelte-5504rd\"><strong class=\"svelte-5504rd\">Prompt:</strong> </p>"), l1 = /* @__PURE__ */ n("<p class=\"sample-line svelte-5504rd\"><strong class=\"svelte-5504rd\">Response:</strong> </p>"), u1 = /* @__PURE__ */ n("<article class=\"sample-item svelte-5504rd\"><div class=\"sample-meta svelte-5504rd\"><code> </code> <!> <!> <!></div> <!> <!></article>"), d1 = /* @__PURE__ */ n("<div class=\"subcard svelte-5504rd\" aria-label=\"Sample captured turns\"><div class=\"panel-hdr svelte-5504rd\"><h4 class=\"svelte-5504rd\">Sample Captured Turns (Redacted)</h4> <span class=\"muted svelte-5504rd\"> </span></div> <div class=\"sample-list svelte-5504rd\"></div></div>"), f1 = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-5504rd\"><div><dt class=\"svelte-5504rd\">Valid / Total Lines</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Synthesized / Multi-Draft</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Turns With Secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-5504rd\">File Size</dt> <dd class=\"svelte-5504rd\"> </dd></div> <!></dl> <!>", 1), p1 = /* @__PURE__ */ n("<div class=\"subcard svelte-5504rd\" aria-label=\"Capture prune result\"><div class=\"panel-hdr svelte-5504rd\"><h4 class=\"svelte-5504rd\">Prune Summary</h4> <span> </span></div> <dl class=\"metric-grid svelte-5504rd\"><div><dt class=\"svelte-5504rd\">Before → Kept</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Removed (Age)</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Removed (Secrets)</dt> <dd class=\"svelte-5504rd\"> </dd></div></dl></div>"), m1 = /* @__PURE__ */ n("<section class=\"panel svelte-5504rd\" aria-label=\"Capture inspection and retention pruning\"><h3 class=\"svelte-5504rd\">Capture Inspection &amp; Pruning</h3> <p class=\"muted svelte-5504rd\">Inspect MoA capture logs for secret hits and draft density, then atomically prune old or\n    secret-bearing turns (always preview with Dry-Run first).</p> <div class=\"form svelte-5504rd\"><label class=\"svelte-5504rd\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-5504rd\"/></label> <!> <div class=\"field-row svelte-5504rd\"><label class=\"svelte-5504rd\">Max age in days (optional) <input type=\"number\" min=\"1\" placeholder=\"30\" class=\"svelte-5504rd\"/></label></div> <label class=\"chk svelte-5504rd\"><input type=\"checkbox\" class=\"svelte-5504rd\"/> <span>Drop turns matching credential/secret patterns</span></label> <label class=\"chk svelte-5504rd\"><input type=\"checkbox\" class=\"svelte-5504rd\"/> <span>Also treat email addresses as sensitive</span></label> <div class=\"row-actions svelte-5504rd\"><button type=\"button\" class=\"btn svelte-5504rd\">Inspect File</button> <button type=\"button\" class=\"btn svelte-5504rd\">Preview Prune (Dry-Run)</button> <button type=\"button\" class=\"btn primary svelte-5504rd\">Apply Prune</button></div></div> <!> <!></section>"), h1 = {
	hash: "svelte-5504rd",
	code: ".panel.svelte-5504rd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-5504rd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.panel.svelte-5504rd h3:where(.svelte-5504rd),\n  .subcard.svelte-5504rd h4:where(.svelte-5504rd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-5504rd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-5504rd {display:grid;gap:10px;}.field-row.svelte-5504rd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-5504rd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-5504rd {align-items:center;display:flex;gap:8px;}input.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-5504rd:focus-visible,\n  .btn.svelte-5504rd:focus-visible,\n  .chip.svelte-5504rd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-5504rd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-5504rd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-5504rd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-5504rd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-5504rd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-5504rd {border-color:var(--md-warn);color:var(--md-warn);}.subcard.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.metric-grid.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-5504rd dt:where(.svelte-5504rd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-5504rd dd:where(.svelte-5504rd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-5504rd {grid-column:1 / -1;}.warn-text.svelte-5504rd {color:var(--md-warn);}.chip-bar.svelte-5504rd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-5504rd {color:var(--md-muted);font-size:0.78rem;}.chip.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}.sample-list.svelte-5504rd {display:grid;gap:8px;}.sample-item.svelte-5504rd {background:var(--md-panel-strong);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:4px;padding:8px 10px;}.sample-meta.svelte-5504rd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;font-size:0.78rem;}.sample-line.svelte-5504rd {color:var(--md-muted);font-size:0.85rem;margin:0;word-break:break-word;}.sample-line.svelte-5504rd strong:where(.svelte-5504rd) {color:var(--md-fg);font-weight:600;}"
};
ac(["click"]);
// src/components/DatasetIngestPanel.svelte
var g1 = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-1awknn6\"><div><dt class=\"svelte-1awknn6\">Kept Train / Val</dt> <dd class=\"svelte-1awknn6\"> </dd></div> <div><dt class=\"svelte-1awknn6\">Redacted / Dropped</dt> <dd class=\"svelte-1awknn6\"> </dd></div> <div><dt class=\"svelte-1awknn6\">Skipped Invalid</dt> <dd class=\"svelte-1awknn6\"> </dd></div> <div class=\"span-2 svelte-1awknn6\"><dt class=\"svelte-1awknn6\">train_sft.jsonl SHA-256</dt> <dd class=\"svelte-1awknn6\"><code> </code></dd></div></dl>"), _1 = /* @__PURE__ */ n("<section class=\"panel svelte-1awknn6\" aria-label=\"Ingest consented dataset\"><h3 class=\"svelte-1awknn6\">Ingest Consented External Dataset</h3> <p class=\"muted svelte-1awknn6\">Normalize consented <code>chat</code>, <code>tools</code>, <code>completions</code>, or <code>text</code> JSONL files into secret-scrubbed <code>train_sft.jsonl</code> with split\n    SHA-256 provenance.</p> <div class=\"form svelte-1awknn6\"><label class=\"svelte-1awknn6\">Input JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/consented-chat.jsonl\" class=\"svelte-1awknn6\"></textarea></label> <div class=\"field-row svelte-1awknn6\"><label class=\"svelte-1awknn6\">Output directory <input class=\"svelte-1awknn6\"/></label> <label class=\"svelte-1awknn6\">Input format <select class=\"svelte-1awknn6\"><option>auto (detect per line)</option><option>chat (messages[])</option><option>tools (messages[] + tools[])</option><option>completions (prompt + completion)</option><option>text (raw document)</option></select></label> <label class=\"svelte-1awknn6\">Secret policy <select class=\"svelte-1awknn6\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <div class=\"field-row svelte-1awknn6\"><label class=\"svelte-1awknn6\">Validation JSONL path (optional) <input placeholder=\"/path/to/val.jsonl\" class=\"svelte-1awknn6\"/></label> <label class=\"svelte-1awknn6\">Test JSONL path (optional, hashed only) <input placeholder=\"/path/to/test.jsonl\" class=\"svelte-1awknn6\"/></label></div> <label class=\"chk svelte-1awknn6\"><input type=\"checkbox\" class=\"svelte-1awknn6\"/> <span>Also scrub or drop email addresses</span></label> <div class=\"row-actions svelte-1awknn6\"><button type=\"button\" class=\"btn primary svelte-1awknn6\">Ingest Dataset</button></div></div> <!></section>"), e0 = {
	hash: "svelte-1awknn6",
	code: ".panel.svelte-1awknn6 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-1awknn6 h3:where(.svelte-1awknn6) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1awknn6 {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1awknn6 {display:grid;gap:10px;}.field-row.svelte-1awknn6 {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1awknn6 {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1awknn6 {align-items:center;display:flex;gap:8px;}input.svelte-1awknn6,\n  select.svelte-1awknn6,\n  textarea.svelte-1awknn6 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}textarea.svelte-1awknn6 {resize:vertical;}input.svelte-1awknn6:focus-visible,\n  select.svelte-1awknn6:focus-visible,\n  textarea.svelte-1awknn6:focus-visible,\n  .btn.svelte-1awknn6:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1awknn6 {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1awknn6 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1awknn6 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1awknn6:disabled {cursor:not-allowed;opacity:0.5;}.metric-grid.svelte-1awknn6 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1awknn6 dt:where(.svelte-1awknn6) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1awknn6 dd:where(.svelte-1awknn6) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-1awknn6 {grid-column:1 / -1;}"
};
ac(["click"]);
// src/components/HfModelSearch.svelte
var t0 = /* @__PURE__ */ n("<span class=\"pill warn svelte-16q2rif\">Gated</span>"), n0 = /* @__PURE__ */ n("<li class=\"hf-item svelte-16q2rif\"><div class=\"hf-meta svelte-16q2rif\"><code> </code> <span class=\"muted svelte-16q2rif\"> </span> <!></div> <button type=\"button\" class=\"btn sm svelte-16q2rif\">Use Model</button></li>"), r0 = /* @__PURE__ */ n("<ul class=\"hf-list svelte-16q2rif\"></ul>"), i0 = /* @__PURE__ */ n("<div class=\"hf-panel svelte-16q2rif\" aria-label=\"Hugging Face Hub model search\"><div class=\"hf-row svelte-16q2rif\"><input placeholder=\"Search Hugging Face models (e.g. Qwen3, Llama-3.2)…\" class=\"svelte-16q2rif\"/> <button type=\"button\" class=\"btn primary sm svelte-16q2rif\"> </button></div> <!></div>"), a0 = /* @__PURE__ */ n("<div class=\"hf-box svelte-16q2rif\"><button type=\"button\" class=\"btn sm svelte-16q2rif\"> </button> <!></div>"), o0 = {
	hash: "svelte-16q2rif",
	code: ".hf-box.svelte-16q2rif {display:grid;gap:8px;}.hf-panel.svelte-16q2rif {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:grid;gap:8px;padding:10px;}.hf-row.svelte-16q2rif {display:flex;flex-wrap:wrap;gap:8px;}input.svelte-16q2rif {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1 1 200px;font:inherit;font-size:0.85rem;min-width:0;padding:5px 9px;}input.svelte-16q2rif:focus-visible,\n  .btn.svelte-16q2rif:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.hf-list.svelte-16q2rif {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.hf-item.svelte-16q2rif {align-items:center;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;padding-top:6px;}.hf-meta.svelte-16q2rif {align-items:center;display:flex;flex-wrap:wrap;gap:8px;font-size:0.85rem;}.muted.svelte-16q2rif {color:var(--md-muted);font-size:0.78rem;}.btn.svelte-16q2rif {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;justify-self:start;padding:4px 10px;}.btn.primary.svelte-16q2rif {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-16q2rif:disabled {cursor:not-allowed;opacity:0.55;}.pill.warn.svelte-16q2rif {border:1px solid var(--md-warn);border-radius:999px;color:var(--md-warn);font-size:0.78rem;padding:1px 7px;}"
};
ac(["click", "keydown"]);
// src/components/ProfileEditorCard.svelte
var s0 = /* @__PURE__ */ n("<option></option>"), c0 = /* @__PURE__ */ n("<p class=\"val-err svelte-160n7ou\" role=\"alert\"> </p>"), l0 = /* @__PURE__ */ n("<div class=\"subcard svelte-160n7ou\" aria-label=\"Save hardware profile\"><div class=\"panel-hdr svelte-160n7ou\"><h4 class=\"svelte-160n7ou\">Save Hardware Profile</h4> <button type=\"button\" class=\"btn svelte-160n7ou\">Cancel</button></div> <p class=\"muted svelte-160n7ou\">Saves all profile parameters to <code>profiles.json</code> (shared by CLI <code>--profile</code> and Web UI).</p> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\">Profile ID (lowercase, digits, - or _) <input placeholder=\"rtx4090-8b\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Display name <input placeholder=\"RTX 4090 8B Nightly\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Hardware note (optional) <input placeholder=\"24 GiB CUDA workstation\" class=\"svelte-160n7ou\"/></label></div> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\">Base model <input list=\"md-profile-models\" placeholder=\"Qwen/Qwen3-4B\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Recipe <select class=\"svelte-160n7ou\"><option>sft-dpo-lora (SFT + Draft DPO)</option><option>orpo-lora (Single-stage reference-free ORPO)</option><option>sft-lora (SFT only)</option></select></label> <label class=\"svelte-160n7ou\">Secret policy <select class=\"svelte-160n7ou\"><option>redact</option><option>drop</option><option>off</option></select></label></div> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\"> <input type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Min verified examples <input type=\"number\" min=\"1\" max=\"100000\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Checkpoint interval (steps) <input type=\"number\" min=\"1\" max=\"10000\" class=\"svelte-160n7ou\"/></label></div> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\">Max sequence length <input type=\"number\" min=\"128\" max=\"65536\" step=\"128\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">LoRA rank (r) <input type=\"number\" min=\"4\" max=\"256\" step=\"4\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">LoRA alpha <input type=\"number\" min=\"4\" max=\"512\" step=\"4\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">GGUF quant type <input list=\"md-profile-quants\" placeholder=\"Q4_K_M\" class=\"svelte-160n7ou\"/></label></div> <div class=\"checks-row svelte-160n7ou\"><label class=\"chk svelte-160n7ou\"><input type=\"checkbox\" class=\"svelte-160n7ou\"/> <span>Export &amp; quantize GGUF</span></label> <label class=\"chk svelte-160n7ou\"><input type=\"checkbox\" class=\"svelte-160n7ou\"/> <span>Recover verified worker drafts</span></label> <label class=\"chk svelte-160n7ou\"><input type=\"checkbox\" class=\"svelte-160n7ou\"/> <span>TRL sequence packing</span></label> <label class=\"chk svelte-160n7ou\"><input type=\"checkbox\" class=\"svelte-160n7ou\"/> <span>Liger fused kernels</span></label> <label class=\"chk svelte-160n7ou\"><input type=\"checkbox\" class=\"svelte-160n7ou\"/> <span>Allow CPU-only fallback</span></label></div> <datalist id=\"md-profile-models\"></datalist> <datalist id=\"md-profile-quants\"></datalist> <!> <div class=\"row-actions svelte-160n7ou\"><button type=\"button\" class=\"btn primary svelte-160n7ou\">Save Profile</button></div></div>"), u0 = {
	hash: "svelte-160n7ou",
	code: ".subcard.svelte-160n7ou {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.panel-hdr.svelte-160n7ou {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.subcard.svelte-160n7ou h4:where(.svelte-160n7ou) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-160n7ou {color:var(--md-muted);font-size:0.85rem;margin:0;}.val-err.svelte-160n7ou {color:var(--md-bad);font-size:0.85rem;margin:0;}.field-row.svelte-160n7ou {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(170px, 1fr));}.checks-row.svelte-160n7ou,\n  .row-actions.svelte-160n7ou {display:flex;flex-wrap:wrap;gap:12px;}label.svelte-160n7ou {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-160n7ou {align-items:center;display:flex;gap:8px;}input.svelte-160n7ou,\n  select.svelte-160n7ou {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-160n7ou:focus-visible,\n  select.svelte-160n7ou:focus-visible,\n  .btn.svelte-160n7ou:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-160n7ou {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-160n7ou {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-160n7ou:disabled {cursor:not-allowed;opacity:0.5;}"
};
ac(["click"]);
// src/components/ProfilePicker.svelte
var d0 = /* @__PURE__ */ n("<span class=\"pill good svelte-wuhoor\">Auto</span>"), f0 = /* @__PURE__ */ n("<span class=\"pill good svelte-wuhoor\">Recommended</span>"), p0 = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Custom</span>"), m0 = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Edited</span>"), h0 = /* @__PURE__ */ n("<span class=\"pill warn svelte-wuhoor\">Unsaved</span>"), g0 = /* @__PURE__ */ n("<span class=\"card-hw svelte-wuhoor\"> </span>"), _0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-wuhoor\">Use Auto</button>"), ev = /* @__PURE__ */ n("<div class=\"empty-state svelte-wuhoor\"><span class=\"card-hw svelte-wuhoor\"><!></span> <button type=\"button\" class=\"btn svelte-wuhoor\">Show all profiles</button></div>"), tv = /* @__PURE__ */ n("<button type=\"button\" role=\"radio\"><div class=\"card-top svelte-wuhoor\"><span class=\"card-label svelte-wuhoor\">Auto (Hardware-Detected)</span> <div class=\"badges svelte-wuhoor\"><span class=\"pill good svelte-wuhoor\"> </span></div></div> <span class=\"card-hw svelte-wuhoor\"> </span></button>"), nv = /* @__PURE__ */ n("<button type=\"button\" role=\"radio\"><div class=\"card-top svelte-wuhoor\"><div class=\"row-title svelte-wuhoor\"><span class=\"card-label svelte-wuhoor\"> </span> <code class=\"row-id svelte-wuhoor\"> </code></div> <div class=\"badges svelte-wuhoor\"><!> <!> <!></div></div> <div class=\"row-meta svelte-wuhoor\"><!> <span class=\"card-summary svelte-wuhoor\"> </span></div></button>"), rv = /* @__PURE__ */ n("<div class=\"profile-list svelte-wuhoor\" role=\"radiogroup\" aria-label=\"Hardware training profile\" tabindex=\"-1\"><!> <!></div>"), iv = /* @__PURE__ */ n("<div id=\"md-profile-browser\" class=\"browser svelte-wuhoor\"><div class=\"browser-toolbar svelte-wuhoor\"><input type=\"search\" class=\"search-input svelte-wuhoor\" aria-label=\"Filter hardware profiles\" placeholder=\"Search profiles, models, or hardware…\"/> <div class=\"filter-pills svelte-wuhoor\" role=\"group\" aria-label=\"Profile category filter\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div></div> <!></div>"), av = /* @__PURE__ */ n("<div class=\"picker svelte-wuhoor\"><div class=\"picker-hdr svelte-wuhoor\"><span class=\"picker-title svelte-wuhoor\">Hardware Profile</span> <span class=\"picker-hint svelte-wuhoor\"> </span></div> <div class=\"active-card svelte-wuhoor\" aria-label=\"Selected hardware profile summary\"><div class=\"active-main svelte-wuhoor\"><div class=\"card-top svelte-wuhoor\"><span class=\"card-label svelte-wuhoor\"><!></span> <div class=\"badges svelte-wuhoor\"><!> <!> <!></div></div> <!> <span class=\"card-summary svelte-wuhoor\"> </span></div> <div class=\"active-actions svelte-wuhoor\"><!> <button type=\"button\" class=\"btn svelte-wuhoor\" aria-controls=\"md-profile-browser\"> </button></div></div> <!></div>"), ov = {
	hash: "svelte-wuhoor",
	code: ".picker.svelte-wuhoor {display:grid;gap:8px;}.picker-hdr.svelte-wuhoor {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.picker-title.svelte-wuhoor {color:var(--md-fg);font-size:0.85rem;font-weight:600;}.picker-hint.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.active-card.svelte-wuhoor {align-items:center;background:var(--md-panel);border:1px solid var(--md-accent);border-radius:var(--md-radius-lg);display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;padding:10px 12px;}.active-main.svelte-wuhoor {display:grid;flex:1 1 260px;gap:3px;min-width:0;}.active-actions.svelte-wuhoor {display:flex;flex-wrap:wrap;gap:6px;}.browser.svelte-wuhoor {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:10px;}.browser-toolbar.svelte-wuhoor {align-items:center;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.search-input.svelte-wuhoor {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1 1 200px;font:inherit;font-size:0.85rem;min-width:0;padding:6px 10px;}.filter-pills.svelte-wuhoor {display:flex;flex-wrap:wrap;gap:6px;}.filter-btn.svelte-wuhoor {background:var(--md-panel-strong);border:1px solid var(--md-border-soft);border-radius:999px;color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.78rem;padding:4px 10px;}.filter-btn.active.svelte-wuhoor {border-color:var(--md-accent);color:var(--md-fg);font-weight:600;}.profile-list.svelte-wuhoor {display:grid;gap:6px;max-height:290px;overflow-y:auto;padding-right:2px;}.row.svelte-wuhoor {background:var(--md-panel-strong);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;display:grid;font:inherit;gap:3px;padding:8px 10px;text-align:left;}.row.selected.svelte-wuhoor {background:var(--md-panel);border-color:var(--md-accent);}.row.svelte-wuhoor:focus-visible,\n  .btn.svelte-wuhoor:focus-visible,\n  .filter-btn.svelte-wuhoor:focus-visible,\n  .search-input.svelte-wuhoor:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.card-top.svelte-wuhoor {align-items:center;display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;}.row-title.svelte-wuhoor {align-items:baseline;display:flex;flex-wrap:wrap;gap:6px;}.row-id.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.row-meta.svelte-wuhoor {display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:space-between;}.card-label.svelte-wuhoor {font-size:0.9rem;font-weight:600;}.badges.svelte-wuhoor {display:flex;flex-wrap:wrap;gap:4px;}.card-hw.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.card-summary.svelte-wuhoor {color:var(--md-fg);font-size:0.78rem;}.empty-state.svelte-wuhoor {align-items:center;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;padding:6px 2px;}.btn.svelte-wuhoor {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:5px 10px;}.pill.svelte-wuhoor {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:1px 8px;}.pill.good.svelte-wuhoor {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-wuhoor {border-color:var(--md-warn);color:var(--md-warn);}"
};
ac(["click", "keydown"]);
// src/components/DistillWizardTab.svelte
var sv = /* @__PURE__ */ n("<div class=\"subtabs svelte-1hxpfyd\" role=\"tablist\" aria-label=\"Distillation and data tools\"><button type=\"button\" role=\"tab\">One-Shot Distill</button> <button type=\"button\" role=\"tab\">Capture Hygiene</button> <button type=\"button\" role=\"tab\">Dataset Ingest</button> <button type=\"button\" role=\"tab\">Manual Prepare &amp; Plan</button></div>"), cv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Save as New Profile…</button>", 1), lv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-1hxpfyd\"> </button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Keep</button>", 1), uv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button>"), dv = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><!> <!></div>"), fv = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-1hxpfyd\"> </button>"), pv = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected capture files\"><span class=\"chip-label svelte-1hxpfyd\">Detected:</span> <!></div>"), mv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\">Reset to profile defaults</button>"), hv = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button> <!></div>"), gv = /* @__PURE__ */ n("<option></option>"), _v = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Benchmark tasks JSONL path (optional, defaults to fleet_sql_tasks.jsonl) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), ey = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), ty = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected task suites\"><span class=\"chip-label svelte-1hxpfyd\">Detected suites:</span> <!></div>"), ny = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Base evaluation report JSON <input placeholder=\"staging/eval-base.json\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Evaluation tasks JSONL <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-1hxpfyd\"/></label></div>"), ry = /* @__PURE__ */ n("<label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Auto-serve candidate GGUF for Go/No-Go gate &amp; automatic slot promotion</span></label> <!>", 1), iy = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Work directory <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Base model <input list=\"md-distill-models\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Recipe <select class=\"svelte-1hxpfyd\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>orpo-lora (Single-stage reference-free ORPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label></div> <datalist id=\"md-distill-models\"></datalist> <!> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Verification mode <select class=\"svelte-1hxpfyd\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <label class=\"svelte-1hxpfyd\">Secret policy <select class=\"svelte-1hxpfyd\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label> <label class=\"svelte-1hxpfyd\">Min verified examples (yield gate) <input type=\"number\" min=\"1\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\"> <input type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-1hxpfyd\"/></label></div> <!> <!> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Enable TRL sequence packing (faster SFT on short examples)</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Enable Liger fused kernels (requires <code>liger-kernel</code>)</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Allow CPU-only LoRA fallback when no GPU is detected</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Export &amp; quantize GGUF after training</span></label> <!>", 1), ay = /* @__PURE__ */ n("<section class=\"panel svelte-1hxpfyd\" aria-label=\"Distillation preview or launch report\"><div class=\"panel-hdr svelte-1hxpfyd\"><div class=\"title-row svelte-1hxpfyd\"><h3 class=\"svelte-1hxpfyd\">Distill Result</h3> <span> </span></div> <span class=\"muted svelte-1hxpfyd\">Recipe: <code> </code></span></div> <p class=\"muted svelte-1hxpfyd\"> </p> <dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Kept SFT Examples</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Kept DPO Pairs</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Recovered Drafts</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Blocked Eval Leaks</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Redacted / Dropped Secrets</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Capture Lines Read</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div></dl></section>"), oy = /* @__PURE__ */ n("<div class=\"stack svelte-1hxpfyd\"><!> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"One-shot distillation wizard\"><h3 class=\"svelte-1hxpfyd\"> </h3> <p class=\"muted svelte-1hxpfyd\"><!></p> <!> <!> <!> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Capture JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1hxpfyd\"></textarea></label> <!> <!> <!> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\">Dry-Run Yield Preview</button> <button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Start Distillation</button></div></div></section> <!></div> <div class=\"stack svelte-1hxpfyd\"><!></div> <div class=\"stack svelte-1hxpfyd\"><!></div> <div><!></div></div>"), sy = {
	hash: "svelte-1hxpfyd",
	code: ".stack.svelte-1hxpfyd {display:grid;gap:14px;}.stack[hidden].svelte-1hxpfyd {display:none;}.subtabs.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.subtab.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.subtab.active.svelte-1hxpfyd {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.panel.svelte-1hxpfyd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}.panel.svelte-1hxpfyd h3:where(.svelte-1hxpfyd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1hxpfyd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1hxpfyd {display:grid;gap:10px;}.field-row.svelte-1hxpfyd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hxpfyd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}input.svelte-1hxpfyd,\n  select.svelte-1hxpfyd,\n  textarea.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}textarea.svelte-1hxpfyd {resize:vertical;}input.svelte-1hxpfyd:focus-visible,\n  select.svelte-1hxpfyd:focus-visible,\n  textarea.svelte-1hxpfyd:focus-visible,\n  .btn.svelte-1hxpfyd:focus-visible,\n  .subtab.svelte-1hxpfyd:focus-visible,\n  .chip.svelte-1hxpfyd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1hxpfyd,\n  .customize-row.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hxpfyd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-1hxpfyd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hxpfyd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hxpfyd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1hxpfyd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.metric-grid.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1hxpfyd dt:where(.svelte-1hxpfyd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1hxpfyd dd:where(.svelte-1hxpfyd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.chip-bar.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-1hxpfyd {color:var(--md-muted);font-size:0.78rem;}.chip.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}"
};
ac(["click"]);
// src/components/ReportLeaderboard.svelte
var cy = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-q9tvsh\">Refresh Reports</button>"), ly = /* @__PURE__ */ n("<p class=\"muted svelte-q9tvsh\">No evaluation JSON reports found yet. Run <strong>Live Endpoint Grader</strong> above to save\n      base and tuned reports for side-by-side comparison.</p>"), uy = /* @__PURE__ */ n("<span class=\"muted svelte-q9tvsh\">—</span>"), dy = /* @__PURE__ */ n("<span class=\"pill bad svelte-q9tvsh\">Invalid</span>"), fy = /* @__PURE__ */ n("<span class=\"pill good svelte-q9tvsh\"> </span>"), py = /* @__PURE__ */ n("<span class=\"pill svelte-q9tvsh\">Unbound</span>"), my = /* @__PURE__ */ n("<button type=\"button\" class=\"btn sm primary svelte-q9tvsh\">vs #1</button>"), hy = /* @__PURE__ */ n("<tr><td class=\"rank svelte-q9tvsh\"> </td><td class=\"svelte-q9tvsh\"><div class=\"model-cell svelte-q9tvsh\"><strong> </strong> <code class=\"file-tag svelte-q9tvsh\"> </code></div></td><td class=\"svelte-q9tvsh\"><strong> </strong> <span class=\"muted svelte-q9tvsh\"> </span></td><td class=\"svelte-q9tvsh\"> </td><td class=\"svelte-q9tvsh\"><!></td><td class=\"svelte-q9tvsh\"><!></td><td class=\"svelte-q9tvsh\"><div class=\"row-actions svelte-q9tvsh\"><button type=\"button\" class=\"btn sm svelte-q9tvsh\">Base</button> <button type=\"button\" class=\"btn sm svelte-q9tvsh\">Tuned</button> <!></div></td></tr>"), gy = /* @__PURE__ */ n("<div class=\"table-wrap svelte-q9tvsh\"><table class=\"svelte-q9tvsh\"><thead><tr><th class=\"svelte-q9tvsh\">#</th><th class=\"svelte-q9tvsh\">Model &amp; File</th><th class=\"svelte-q9tvsh\">Eval Strict</th><th class=\"svelte-q9tvsh\">Reasoning</th><th class=\"svelte-q9tvsh\">Control</th><th class=\"svelte-q9tvsh\">Digest</th><th class=\"svelte-q9tvsh\">Actions</th></tr></thead><tbody></tbody></table></div>"), _y = /* @__PURE__ */ n("<section class=\"panel svelte-q9tvsh\" aria-label=\"Evaluation report leaderboard\"><div class=\"panel-hdr svelte-q9tvsh\"><div><h3 class=\"svelte-q9tvsh\"> </h3> <p class=\"muted svelte-q9tvsh\">Discovered evaluation JSON reports ranked by eval strict-pass % and reasoning score.</p></div> <!></div> <!></section>"), e2 = {
	hash: "svelte-q9tvsh",
	code: ".panel.svelte-q9tvsh {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-q9tvsh {align-items:flex-start;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.panel.svelte-q9tvsh h3:where(.svelte-q9tvsh) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-q9tvsh {color:var(--md-muted);font-size:0.85rem;margin:0;}.table-wrap.svelte-q9tvsh {overflow-x:auto;}table.svelte-q9tvsh {border-collapse:collapse;font-size:0.85rem;width:100%;}th.svelte-q9tvsh,\n  td.svelte-q9tvsh {border-bottom:1px solid var(--md-border-soft);padding:8px 10px;text-align:left;vertical-align:middle;}th.svelte-q9tvsh {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}.rank.svelte-q9tvsh {color:var(--md-muted);font-variant-numeric:tabular-nums;width:28px;}.model-cell.svelte-q9tvsh {display:grid;gap:2px;}.file-tag.svelte-q9tvsh {color:var(--md-muted);font-size:0.78rem;}.row-actions.svelte-q9tvsh {display:flex;flex-wrap:wrap;gap:6px;}.btn.svelte-q9tvsh {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.sm.svelte-q9tvsh {font-size:0.78rem;padding:3px 8px;}.btn.primary.svelte-q9tvsh {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-q9tvsh:disabled {cursor:not-allowed;opacity:0.55;}.btn.svelte-q9tvsh:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.pill.svelte-q9tvsh {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 8px;}.pill.good.svelte-q9tvsh {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-q9tvsh {border-color:var(--md-bad);color:var(--md-bad);}"
};
ac(["click"]);
// src/components/EvaluateGateTab.svelte
var t2 = /* @__PURE__ */ n("<span class=\"chip-pair svelte-91ll7b\"><code> </code> <button type=\"button\" class=\"chip svelte-91ll7b\">Base</button> <button type=\"button\" class=\"chip svelte-91ll7b\">Tuned</button></span>"), n2 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-91ll7b\" aria-label=\"Detected evaluation reports\"><span class=\"chip-label svelte-91ll7b\">Detected reports:</span> <!></div>"), r2 = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-91ll7b\"> </button>"), i2 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-91ll7b\" aria-label=\"Detected benchmark task suites\"><span class=\"chip-label svelte-91ll7b\">Detected suites:</span> <!></div>"), a2 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-91ll7b\">Use as Base</button> <button type=\"button\" class=\"btn svelte-91ll7b\">Use as Tuned</button>", 1), o2 = /* @__PURE__ */ n("<span class=\"muted svelte-91ll7b\"> </span>"), s2 = /* @__PURE__ */ n("<div class=\"seg win svelte-91ll7b\"></div>"), c2 = /* @__PURE__ */ n("<div class=\"seg tie svelte-91ll7b\"></div>"), l2 = /* @__PURE__ */ n("<div class=\"seg loss svelte-91ll7b\"></div>"), u2 = /* @__PURE__ */ n("<div class=\"wlt-box svelte-91ll7b\"><div class=\"panel-hdr svelte-91ll7b\"><span class=\"k svelte-91ll7b\">Paired Eval Win / Loss / Tie</span> <span class=\"muted svelte-91ll7b\"> </span></div> <div class=\"wlt-bar svelte-91ll7b\"><!> <!> <!></div></div>"), d2 = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><span> </span></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"><!></td></tr>"), f2 = /* @__PURE__ */ n("<div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Slice</th><th class=\"svelte-91ll7b\">Status</th><th class=\"svelte-91ll7b\">Count</th><th class=\"svelte-91ll7b\">Strict Pass Δ</th><th class=\"svelte-91ll7b\">Reasoning Δ</th><th class=\"svelte-91ll7b\">Grounding Δ</th><th class=\"svelte-91ll7b\">W / L / T</th></tr></thead><tbody></tbody></table></div>"), p2 = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><span> </span></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"muted svelte-91ll7b\"><!></td></tr>"), m2 = /* @__PURE__ */ n("<div class=\"diff-section svelte-91ll7b\" aria-label=\"Task-by-task Base vs Tuned diff\"><div class=\"panel-hdr svelte-91ll7b\"><span class=\"k svelte-91ll7b\">Task-by-Task Base vs. Tuned Diff</span> <div class=\"chip-bar svelte-91ll7b\" role=\"group\" aria-label=\"Filter task diffs\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div></div> <div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Task</th><th class=\"svelte-91ll7b\">Slice</th><th class=\"svelte-91ll7b\">Outcome</th><th class=\"svelte-91ll7b\">Score (Base → Tuned)</th><th class=\"svelte-91ll7b\">Reasoning (/60)</th><th class=\"svelte-91ll7b\">Notes</th></tr></thead><tbody></tbody></table></div></div>"), h2 = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Comparison verdict\"><div class=\"panel-hdr svelte-91ll7b\"><div class=\"title-row svelte-91ll7b\"><h3 class=\"svelte-91ll7b\">Gate Verdict</h3> <span> </span></div> <!></div> <div class=\"gate-pills svelte-91ll7b\" aria-label=\"Individual gate checks\"><span> </span> <span> </span> <span> </span> <span> </span> <span> </span></div> <dl class=\"delta-grid svelte-91ll7b\"><div><dt class=\"svelte-91ll7b\">Eval Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Reasoning Δ (/60)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Style Δ (/40)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Control Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Grounding Violation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Router Escalation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div></dl> <!> <!> <!></section>"), g2 = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td></tr>"), _2 = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Live grading summary\"><h3 class=\"svelte-91ll7b\">Live Grade Summary</h3> <div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Split</th><th class=\"svelte-91ll7b\">Tasks</th><th class=\"svelte-91ll7b\">Strict Pass</th><th class=\"svelte-91ll7b\">Mean Score</th><th class=\"svelte-91ll7b\">Reasoning /60</th><th class=\"svelte-91ll7b\">Style /40</th><th class=\"svelte-91ll7b\">Grounding</th><th class=\"svelte-91ll7b\">Latency p50 / p95</th></tr></thead><tbody></tbody></table></div></section>"), e4 = /* @__PURE__ */ n("<div class=\"stack svelte-91ll7b\"><div class=\"two-col svelte-91ll7b\"><section class=\"panel svelte-91ll7b\" aria-label=\"Go/No-Go report comparison\"><h3 class=\"svelte-91ll7b\">Go/No-Go Gate Comparison</h3> <p class=\"muted svelte-91ll7b\">Compare Base vs. Tuned evaluation JSON reports against pre-registered reasoning, strict\n        pass, control non-regression, grounding, and per-slice gates.</p> <div class=\"form svelte-91ll7b\"><label class=\"svelte-91ll7b\">Base report JSON path <input placeholder=\"staging/eval-base.json\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Tuned report JSON path <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-91ll7b\"/></label> <!> <label class=\"svelte-91ll7b\">Min slice count (optional, default 6) <input type=\"number\" min=\"1\" placeholder=\"6\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Compare Reports</button></div></div></section> <section class=\"panel svelte-91ll7b\" aria-label=\"Live endpoint grader\"><h3 class=\"svelte-91ll7b\">Live Endpoint Grader</h3> <p class=\"muted svelte-91ll7b\">Grade any local OpenAI-compatible <code>/v1</code> endpoint on benchmark splits and save a\n        reproducible evaluation report.</p> <div class=\"form svelte-91ll7b\"><div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Endpoint base URL <input type=\"url\" placeholder=\"http://127.0.0.1:9337/v1\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Model ID <input placeholder=\"Qwen3-4B-Q4_K_M\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Benchmark tasks JSONL path <input class=\"svelte-91ll7b\"/></label> <!> <div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Output report JSON path <input class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Splits <input placeholder=\"eval,control\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Local GGUF path (optional, binds model SHA-256) <input placeholder=\"staging/export/model-Q4_K_M.gguf\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Run Live Grade</button> <!></div></div></section></div> <!> <!> <!></div>"), t4 = {
	hash: "svelte-91ll7b",
	code: ".stack.svelte-91ll7b {display:grid;gap:14px;}.two-col.svelte-91ll7b {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-91ll7b {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-91ll7b {align-items:center;display:flex;gap:10px;}.panel.svelte-91ll7b h3:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-91ll7b {color:var(--md-muted);font-size:0.85rem;margin:0;}.k.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.form.svelte-91ll7b {display:grid;gap:10px;}.field-row.svelte-91ll7b {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}label.svelte-91ll7b {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-91ll7b:focus-visible,\n  .btn.svelte-91ll7b:focus-visible,\n  .chip.svelte-91ll7b:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.chip-bar.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;}.chip-pair.svelte-91ll7b {align-items:center;background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:inline-flex;font-size:0.78rem;gap:6px;padding:2px 6px 2px 10px;}.chip.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:2px 9px;}.chip.active.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.diff-section.svelte-91ll7b {display:grid;gap:8px;}.row-actions.svelte-91ll7b,\n  .gate-pills.svelte-91ll7b {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-91ll7b:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-91ll7b {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-91ll7b {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-91ll7b {border-color:var(--md-bad);color:var(--md-bad);}.delta-grid.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px 14px;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));margin:0;padding:12px;}.delta-grid.svelte-91ll7b dt:where(.svelte-91ll7b) {color:var(--md-muted);font-size:0.78rem;}.delta-grid.svelte-91ll7b dd:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:2px 0 0;}.wlt-box.svelte-91ll7b {display:grid;gap:6px;}.wlt-bar.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:flex;height:10px;overflow:hidden;}.seg.win.svelte-91ll7b {background:var(--md-good);}.seg.tie.svelte-91ll7b {background:var(--md-border);}.seg.loss.svelte-91ll7b {background:var(--md-bad);}.table-wrap.svelte-91ll7b {overflow-x:auto;}table.svelte-91ll7b {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-91ll7b,\n  td.svelte-91ll7b {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;}th.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}"
};
ac(["click"]);
// src/components/LossSparkline.svelte
var n4 = /* @__PURE__ */ n("<div class=\"spark-wrap svelte-1p7ogni\"><div class=\"spark-meta svelte-1p7ogni\"><span class=\"k svelte-1p7ogni\"> </span> <span class=\"nums svelte-1p7ogni\"> <strong class=\"svelte-1p7ogni\"> </strong> </span></div> <svg class=\"spark svelte-1p7ogni\" preserveAspectRatio=\"none\" role=\"img\"><polyline fill=\"none\" stroke=\"var(--md-accent)\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\"></polyline></svg></div>"), r4 = {
	hash: "svelte-1p7ogni",
	code: ".spark-wrap.svelte-1p7ogni {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:6px;padding:10px 12px;}.spark-meta.svelte-1p7ogni {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.k.svelte-1p7ogni {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.nums.svelte-1p7ogni {color:var(--md-muted);font-size:0.85rem;}.nums.svelte-1p7ogni strong:where(.svelte-1p7ogni) {color:var(--md-fg);font-weight:600;}.spark.svelte-1p7ogni {display:block;height:56px;width:100%;}"
}, 
// src/components/JobInspector.svelte
i4 = /* @__PURE__ */ n("· GGUF: <code> </code>", 1), a4 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-7itlk8\">Evaluate in Gate</button>"), o4 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-7itlk8\"> </button>"), s4 = /* @__PURE__ */ n("<li> </li>"), c4 = /* @__PURE__ */ n("<li class=\"step current svelte-7itlk8\"> </li>"), l4 = /* @__PURE__ */ n("<span class=\"muted svelte-7itlk8\">@ <code> </code></span>"), u4 = /* @__PURE__ */ n("<dt class=\"svelte-7itlk8\"> </dt> <dd class=\"svelte-7itlk8\"> </dd>", 1), d4 = /* @__PURE__ */ n("<dt class=\"svelte-7itlk8\">Acceleration &amp; Fallback</dt> <dd class=\"svelte-7itlk8\"> </dd>", 1), f4 = /* @__PURE__ */ n("<dt class=\"svelte-7itlk8\">DPO Dataset</dt> <dd class=\"svelte-7itlk8\"><code> </code></dd>", 1), p4 = /* @__PURE__ */ n("<dt class=\"svelte-7itlk8\">Last Detail</dt> <dd class=\"svelte-7itlk8\"> </dd>", 1), m4 = /* @__PURE__ */ n("<div class=\"subcard svelte-7itlk8\" aria-label=\"Job configuration and hyperparameters\"><h4 class=\"svelte-7itlk8\">Job Configuration</h4> <dl class=\"kv svelte-7itlk8\"><dt class=\"svelte-7itlk8\">Base Model</dt> <dd class=\"svelte-7itlk8\"><code> </code> <!></dd> <dt class=\"svelte-7itlk8\">Recipe &amp; Quant</dt> <dd class=\"svelte-7itlk8\"><code> </code> · <code> </code></dd> <dt class=\"svelte-7itlk8\">LoRA / Context</dt> <dd class=\"svelte-7itlk8\"> </dd> <!> <!> <dt class=\"svelte-7itlk8\">Guardrails &amp; Runs</dt> <dd class=\"svelte-7itlk8\"> <!> <!></dd> <dt class=\"svelte-7itlk8\">Timestamps</dt> <dd class=\"svelte-7itlk8\"> </dd> <dt class=\"svelte-7itlk8\">SFT Dataset</dt> <dd class=\"svelte-7itlk8\"><code> </code></dd> <!> <!></dl></div>"), h4 = /* @__PURE__ */ n("<div class=\"subcard svelte-7itlk8\"><h4 class=\"svelte-7itlk8\">Promote Job with Go/No-Go Reports</h4> <p class=\"muted svelte-7itlk8\">Provide Base and Tuned evaluation report JSON paths to run Go/No-Go verification and\n        atomically promote this job's exported GGUF into the active slot.</p> <div class=\"inline-form svelte-7itlk8\"><label class=\"svelte-7itlk8\">Base report JSON (optional) <input placeholder=\"staging/eval-base.json\" class=\"svelte-7itlk8\"/></label> <label class=\"svelte-7itlk8\">Tuned report JSON (optional) <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-7itlk8\"/></label> <label class=\"svelte-7itlk8\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-7itlk8\"/></label></div> <div class=\"row-actions svelte-7itlk8\"><button type=\"button\" class=\"btn primary svelte-7itlk8\">Verify &amp; Promote Job</button></div></div>"), g4 = /* @__PURE__ */ n("· Gate: <strong> </strong>", 1), _4 = /* @__PURE__ */ n("<li class=\"svelte-7itlk8\"><span> </span> <strong> </strong> <span class=\"muted svelte-7itlk8\"> </span></li>"), e3 = /* @__PURE__ */ n("<p class=\"err-line svelte-7itlk8\"> </p>"), t3 = /* @__PURE__ */ n("<div class=\"err-list svelte-7itlk8\"></div>"), n3 = /* @__PURE__ */ n("<div class=\"subcard svelte-7itlk8\" aria-label=\"Bundle verification result\"><div class=\"panel-hdr svelte-7itlk8\"><h4 class=\"svelte-7itlk8\">Bundle Integrity</h4> <span> </span></div> <p class=\"muted svelte-7itlk8\">Manifest: <code> </code> <!></p> <ul class=\"checks svelte-7itlk8\"></ul> <!></div>"), r3 = /* @__PURE__ */ n("<button type=\"button\"> </button>"), i3 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-7itlk8\">Copy Logs</button>"), a3 = /* @__PURE__ */ n("<pre class=\"logs svelte-7itlk8\"> </pre>"), o3 = /* @__PURE__ */ n("<p class=\"muted svelte-7itlk8\"> </p>"), s3 = /* @__PURE__ */ n("<p class=\"muted svelte-7itlk8\">No worker log lines recorded yet.</p>"), c3 = /* @__PURE__ */ n("<h4 class=\"svelte-7itlk8\">Eval Server Log</h4> <pre class=\"logs svelte-7itlk8\"> </pre>", 1), l3 = /* @__PURE__ */ n("<section class=\"panel svelte-7itlk8\"><div class=\"panel-hdr svelte-7itlk8\"><div><h3 class=\"svelte-7itlk8\"> </h3> <p class=\"muted svelte-7itlk8\">Output: <code> </code> <!></p></div> <div class=\"row-actions svelte-7itlk8\"><button type=\"button\" class=\"btn svelte-7itlk8\"> </button> <button type=\"button\" class=\"btn svelte-7itlk8\">Verify Bundle</button> <!> <!> <button type=\"button\" class=\"btn svelte-7itlk8\">Close</button></div></div> <ol class=\"stepper svelte-7itlk8\" aria-label=\"Job lifecycle stages\"><!> <!></ol> <!> <!> <!> <!> <div class=\"log-controls svelte-7itlk8\"><label class=\"filter-label svelte-7itlk8\">Filter logs <input type=\"search\" placeholder=\"Search worker or eval logs…\" class=\"svelte-7itlk8\"/></label> <label class=\"tail-label svelte-7itlk8\">Tail lines <select class=\"svelte-7itlk8\"><option>80 lines</option><option>200 lines</option><option>500 lines</option></select></label> <!> <button type=\"button\" class=\"btn svelte-7itlk8\"> </button> <!></div> <!> <!></section>"), u3 = {
	hash: "svelte-7itlk8",
	code: ".panel.svelte-7itlk8 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-7itlk8 {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel-hdr.svelte-7itlk8 h3:where(.svelte-7itlk8),\n  .panel.svelte-7itlk8 h4:where(.svelte-7itlk8) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-7itlk8 {color:var(--md-muted);font-size:0.85rem;margin:0;}.row-actions.svelte-7itlk8 {display:flex;flex-wrap:wrap;gap:6px;}.btn.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-7itlk8 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-7itlk8:disabled {cursor:not-allowed;opacity:0.5;}.btn.svelte-7itlk8:focus-visible,\n  input.svelte-7itlk8:focus-visible,\n  select.svelte-7itlk8:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.pill.svelte-7itlk8 {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-7itlk8 {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-7itlk8 {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-7itlk8 {border-color:var(--md-bad);color:var(--md-bad);}.stepper.svelte-7itlk8 {display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;}.step.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.step.done.svelte-7itlk8 {border-color:var(--md-good);color:var(--md-good);}.step.current.svelte-7itlk8 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.subcard.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.inline-form.svelte-7itlk8 {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));}.log-controls.svelte-7itlk8 {display:flex;flex-wrap:wrap;gap:10px;}.filter-label.svelte-7itlk8 {flex:1;min-width:220px;}.tail-label.svelte-7itlk8 {min-width:130px;}label.svelte-7itlk8 {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-7itlk8,\n  select.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}.checks.svelte-7itlk8 {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.checks.svelte-7itlk8 li:where(.svelte-7itlk8) {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:8px;}.err-list.svelte-7itlk8 {display:grid;gap:4px;}.err-line.svelte-7itlk8 {color:var(--md-bad);font-size:0.85rem;margin:0;}.kv.svelte-7itlk8 {display:grid;gap:6px 12px;grid-template-columns:minmax(120px, auto) 1fr;margin:0;}.kv.svelte-7itlk8 dt:where(.svelte-7itlk8) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-7itlk8 dd:where(.svelte-7itlk8) {font-size:0.85rem;margin:0;word-break:break-word;}.logs.svelte-7itlk8 {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;max-height:280px;overflow:auto;padding:10px 12px;white-space:pre-wrap;}"
};
ac(["click", "change"]);
// src/components/LossCompareChart.svelte
var d3 = /* @__PURE__ */ n("<span class=\"muted svelte-2vyu8m\"> </span>"), f3 = /* @__PURE__ */ n("<span class=\"muted svelte-2vyu8m\">No numeric loss points loaded for the selected job(s).</span>"), p3 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-2vyu8m\">Clear Comparison</button>"), m3 = /* @__PURE__ */ r("<circle r=\"3.5\"></circle>"), h3 = /* @__PURE__ */ r("<polyline fill=\"none\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\"></polyline>"), g3 = /* @__PURE__ */ n("<li class=\"svelte-2vyu8m\"><span class=\"swatch svelte-2vyu8m\"></span> <code> </code> <span class=\"muted svelte-2vyu8m\"> </span> <span class=\"nums svelte-2vyu8m\"> <strong class=\"svelte-2vyu8m\"> </strong> </span></li>"), _3 = /* @__PURE__ */ n("<svg class=\"compare-svg svelte-2vyu8m\" preserveAspectRatio=\"none\" role=\"img\"></svg> <ul class=\"legend svelte-2vyu8m\"></ul>", 1), e6 = /* @__PURE__ */ n("<li class=\"svelte-2vyu8m\"><code> </code> <span class=\"muted svelte-2vyu8m\"> </span> <span> </span></li>"), t6 = /* @__PURE__ */ n("<ul class=\"legend svelte-2vyu8m\"></ul>"), n6 = /* @__PURE__ */ n("<section class=\"compare-card svelte-2vyu8m\" aria-label=\"Multi-run loss comparison\"><div class=\"compare-head svelte-2vyu8m\"><div><h4 class=\"svelte-2vyu8m\"> </h4> <!></div> <!></div> <!> <!></section>"), r6 = {
	hash: "svelte-2vyu8m",
	code: ".compare-card.svelte-2vyu8m {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:10px;padding:14px 16px;}.compare-head.svelte-2vyu8m {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.compare-head.svelte-2vyu8m h4:where(.svelte-2vyu8m) {font-size:1rem;margin:0 0 2px;}.muted.svelte-2vyu8m {color:var(--md-muted);font-size:0.85rem;}.err.svelte-2vyu8m {color:var(--md-bad);font-size:0.85rem;}.compare-svg.svelte-2vyu8m {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:block;height:104px;width:100%;}.legend.svelte-2vyu8m {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.legend.svelte-2vyu8m li:where(.svelte-2vyu8m) {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:8px;}.swatch.svelte-2vyu8m {border-radius:999px;display:inline-block;height:8px;width:18px;}.nums.svelte-2vyu8m {color:var(--md-muted);margin-left:auto;}.nums.svelte-2vyu8m strong:where(.svelte-2vyu8m) {color:var(--md-fg);}.btn.svelte-2vyu8m {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:5px 10px;}"
};
ac(["click"]);
// src/components/JobsTab.svelte
var i6 = (e, t = f, n = f) => {
	var r = l6(), i = B(r), a = (e) => {
		var r = a6(), i = z(r);
		Q(i, "aria-valuemin", 0), Q(i, "aria-valuemax", 100);
		var a = V(i), o = H(i, 2), s = z(o), c = H(s), l = (e) => {
			var n = hf();
			U(() => q(n, `(${t().progress.completed ?? ""}/${t().progress.total ?? ""})`)), K(e, n);
		};
		J(c, (e) => {
			t().progress?.completed != null && t().progress?.total != null && e(l);
		}), P(o), P(r), U(() => {
			Q(i, "aria-label", `${t().id ?? ""} progress`), Q(i, "aria-valuenow", n()), sm(a, `width: ${n() ?? ""}%`), q(s, `${t().progress?.stage ?? ""} ${n() ?? ""}% `);
		}), K(e, r);
	}, o = (e) => {
		var n = o6(), r = V(n, !0);
		U(() => q(r, t().progress.stage)), K(e, n);
	}, s = (e) => {
		K(e, s6());
	};
	J(i, (e) => {
		n() === null ? t().progress?.stage ? e(o, 1) : e(s, -1) : e(a);
	});
	var c = H(i, 2), l = (e) => {
		var n = c6(), r = z(n), i = (e) => {
			var n = hf();
			U((e) => q(n, `loss ${e ?? ""}`), [() => t().progress.loss.toFixed(4)]), K(e, n);
		};
		J(r, (e) => {
			t().progress?.loss != null && e(i);
		});
		var a = H(r, 2), o = (e) => {
			K(e, hf("·"));
		};
		J(a, (e) => {
			t().progress?.loss != null && t().progress?.message && e(o);
		});
		var s = H(a, 2), c = (e) => {
			var n = hf();
			U(() => q(n, t().progress.message)), K(e, n);
		};
		J(s, (e) => {
			t().progress?.message && e(c);
		}), P(n), K(e, n);
	};
	J(c, (e) => {
		(t().progress?.loss != null || t().progress?.message) && e(l);
	}), K(e, r);
}, a6 = /* @__PURE__ */ n("<div class=\"prog svelte-66ywof\"><div class=\"bar svelte-66ywof\" role=\"progressbar\"><div class=\"fill svelte-66ywof\"></div></div> <span> <!></span></div>"), o6 = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\"> </span>"), s6 = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\">—</span>"), c6 = /* @__PURE__ */ n("<div class=\"muted svelte-66ywof\"><!> <!> <!></div>"), l6 = /* @__PURE__ */ n("<!> <!>", 1), u6 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">Loading distillation jobs…</p>"), d6 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">No distillation jobs yet. Use <strong>Distill &amp; Data</strong> or run <code>mesh-distill distill</code>.</p>"), f6 = /* @__PURE__ */ n("<div class=\"toolbar svelte-66ywof\"><div class=\"chip-bar svelte-66ywof\" role=\"group\" aria-label=\"Filter jobs by status\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div> <input type=\"search\" class=\"job-search svelte-66ywof\" aria-label=\"Search jobs\" placeholder=\"Filter by ID, model, or detail…\"/></div>"), p6 = /* @__PURE__ */ n("<div class=\"empty-filter svelte-66ywof\"><p class=\"muted svelte-66ywof\">No jobs match the current filter.</p> <button type=\"button\" class=\"btn svelte-66ywof\">Reset filters</button></div>"), m6 = /* @__PURE__ */ n("<div class=\"detail svelte-66ywof\"> </div>"), h6 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-66ywof\"> </button>"), g6 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\"> </button>"), _6 = /* @__PURE__ */ n("<button type=\"button\"> </button>"), eb = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-66ywof\"> </button> <button type=\"button\" class=\"btn svelte-66ywof\">Keep</button>", 1), tb = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\">Delete</button>"), nb = /* @__PURE__ */ n("<tr><td class=\"svelte-66ywof\"><button type=\"button\" class=\"link svelte-66ywof\"> </button> <!> <!></td><td class=\"svelte-66ywof\"><div> </div> <div class=\"muted svelte-66ywof\"> </div></td><td class=\"svelte-66ywof\"><span> </span></td><td class=\"svelte-66ywof\"><!></td><td class=\"row-actions svelte-66ywof\"><!> <!> <!> <button type=\"button\" class=\"btn svelte-66ywof\"> </button> <!> <!></td></tr>"), rb = /* @__PURE__ */ n("<div class=\"table-wrap svelte-66ywof\"><table class=\"svelte-66ywof\"><thead><tr><th class=\"svelte-66ywof\">Job</th><th class=\"svelte-66ywof\">Model &amp; Recipe</th><th class=\"svelte-66ywof\">Phase</th><th class=\"svelte-66ywof\">Progress</th><th class=\"svelte-66ywof\">Actions</th></tr></thead><tbody></tbody></table></div>"), ib = /* @__PURE__ */ n("<section class=\"panel svelte-66ywof\" aria-label=\"Distillation jobs\"><!></section> <!> <!>", 1), ab = {
	hash: "svelte-66ywof",
	code: ".panel.svelte-66ywof {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.toolbar.svelte-66ywof {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.chip-bar.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;}.chip.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}.chip.active.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.job-search.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;font-size:0.85rem;min-width:210px;padding:5px 10px;}.muted.svelte-66ywof,\n  .detail.svelte-66ywof {color:var(--md-muted);font-size:0.85rem;margin:0;}.detail.svelte-66ywof {font-size:0.78rem;margin-top:2px;}.table-wrap.svelte-66ywof {overflow-x:auto;}table.svelte-66ywof {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-66ywof,\n  td.svelte-66ywof {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;vertical-align:top;}th.svelte-66ywof {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}tr.selected.svelte-66ywof {background:var(--md-panel);}.link.svelte-66ywof {background:none;border:none;border-radius:var(--md-radius);color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.link.svelte-66ywof:focus-visible,\n  .btn.svelte-66ywof:focus-visible,\n  .chip.svelte-66ywof:focus-visible,\n  .job-search.svelte-66ywof:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-66ywof:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-66ywof {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-66ywof {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.prog.svelte-66ywof {display:grid;font-size:0.78rem;gap:4px;min-width:140px;}.bar.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-66ywof {background:var(--md-accent);height:100%;}.row-actions.svelte-66ywof,\n  .empty-filter.svelte-66ywof {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.btn.active-cmp.svelte-66ywof {border-color:var(--md-accent);color:var(--md-accent);}"
};
ac(["click"]);
// src/components/DirectPromoteCard.svelte
var ob = /* @__PURE__ */ n("<div class=\"field-row svelte-16bedfl\"><label class=\"svelte-16bedfl\">Candidate GGUF path <input placeholder=\"staging/export/model-Q4_K_M.gguf\" class=\"svelte-16bedfl\"/></label> <label class=\"svelte-16bedfl\">Base eval report JSON <input placeholder=\"staging/eval-base.json\" class=\"svelte-16bedfl\"/></label> <label class=\"svelte-16bedfl\">Tuned eval report JSON <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-16bedfl\"/></label></div> <div class=\"field-row svelte-16bedfl\"><label class=\"svelte-16bedfl\">Target slot directory (optional) <input placeholder=\"Default promoted slot\" class=\"svelte-16bedfl\"/></label> <label class=\"checkbox-row svelte-16bedfl\"><input type=\"checkbox\" class=\"svelte-16bedfl\"/> <span>Allow promotion when tuned report omits model_sha256</span></label></div> <div class=\"row-actions svelte-16bedfl\"><button type=\"button\" class=\"btn primary svelte-16bedfl\"> </button></div>", 1), sb = /* @__PURE__ */ n("<section class=\"panel svelte-16bedfl\" aria-label=\"Promote standalone GGUF candidate\"><div class=\"panel-hdr svelte-16bedfl\"><div><h3 class=\"svelte-16bedfl\">Promote Standalone GGUF</h3> <p class=\"muted svelte-16bedfl\">Atomically promote any local GGUF file into the active slot after verifying Base vs. Tuned\n        Go/No-Go evaluation reports, even without a tracked distillation job.</p></div> <button type=\"button\" class=\"btn svelte-16bedfl\"> </button></div> <!></section>"), cb = {
	hash: "svelte-16bedfl",
	code: ".panel.svelte-16bedfl {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-16bedfl {align-items:flex-start;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.panel.svelte-16bedfl h3:where(.svelte-16bedfl) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-16bedfl {color:var(--md-muted);font-size:0.85rem;margin:0;}.field-row.svelte-16bedfl {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(190px, 1fr));}label.svelte-16bedfl {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.checkbox-row.svelte-16bedfl {align-items:center;display:flex;gap:8px;}input.svelte-16bedfl:not([type=\"checkbox\"]) {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-16bedfl:focus-visible,\n  .btn.svelte-16bedfl:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-16bedfl {display:flex;gap:8px;}.btn.svelte-16bedfl {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-16bedfl {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-16bedfl:disabled {cursor:not-allowed;opacity:0.55;}"
};
ac(["click", "input"]);
// src/components/ModelTestPlayground.svelte
var lb = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-oprjg8\"> </button>"), ub = /* @__PURE__ */ n("<span class=\"pill svelte-oprjg8\"> </span>"), db = /* @__PURE__ */ n("<div class=\"reply-box svelte-oprjg8\" aria-label=\"Model test response\"><div class=\"reply-meta svelte-oprjg8\"><strong> </strong> <span class=\"pill svelte-oprjg8\"> </span> <!></div> <pre class=\"reply-text svelte-oprjg8\"> </pre></div>"), fb = /* @__PURE__ */ n("<section class=\"panel svelte-oprjg8\" aria-label=\"Test promoted model playground\"><h3 class=\"svelte-oprjg8\">Quick Smoke-Test Playground</h3> <p class=\"muted svelte-oprjg8\">Send a single bounded prompt to your local OpenAI-compatible <code>/v1</code> endpoint to\n    sanity-check the active promoted model without leaving the console.</p> <div class=\"chip-bar svelte-oprjg8\" aria-label=\"Preset smoke-test prompts\"><span class=\"chip-label svelte-oprjg8\">Presets:</span> <!></div> <div class=\"field-row svelte-oprjg8\"><label class=\"svelte-oprjg8\">Endpoint base URL <input type=\"url\" placeholder=\"http://127.0.0.1:9337/v1\" class=\"svelte-oprjg8\"/></label> <label class=\"svelte-oprjg8\">Model to test <input placeholder=\"Qwen3-4B-Q4_K_M\" class=\"svelte-oprjg8\"/></label> <label class=\"svelte-oprjg8\">Max tokens (1–1024) <input type=\"number\" min=\"1\" max=\"1024\" class=\"svelte-oprjg8\"/></label></div> <label class=\"svelte-oprjg8\">Test prompt <textarea rows=\"3\" placeholder=\"Enter a prompt to test the model…\" class=\"svelte-oprjg8\"></textarea></label> <div class=\"row-actions svelte-oprjg8\"><button type=\"button\" class=\"btn primary svelte-oprjg8\"> </button></div> <!></section>"), pb = {
	hash: "svelte-oprjg8",
	code: ".panel.svelte-oprjg8 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-oprjg8 h3:where(.svelte-oprjg8) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-oprjg8 {color:var(--md-muted);font-size:0.85rem;margin:0;}.field-row.svelte-oprjg8 {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-oprjg8 {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-oprjg8,\n  textarea.svelte-oprjg8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-oprjg8:focus-visible,\n  textarea.svelte-oprjg8:focus-visible,\n  .btn.svelte-oprjg8:focus-visible,\n  .chip.svelte-oprjg8:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.chip-bar.svelte-oprjg8 {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-oprjg8 {color:var(--md-muted);font-size:0.78rem;}.chip.svelte-oprjg8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}.row-actions.svelte-oprjg8 {display:flex;gap:8px;}.btn.svelte-oprjg8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-oprjg8 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-oprjg8:disabled {cursor:not-allowed;opacity:0.55;}.reply-box.svelte-oprjg8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:grid;gap:8px;padding:10px 12px;}.reply-meta.svelte-oprjg8 {align-items:center;display:flex;flex-wrap:wrap;gap:8px;font-size:0.85rem;}.pill.svelte-oprjg8 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 8px;}.reply-text.svelte-oprjg8 {font-size:0.85rem;margin:0;max-height:240px;overflow:auto;white-space:pre-wrap;word-break:break-word;}"
};
function mb(e, t) {
	dt(t, !0), am(e, pb);
	let n = [
		{
			label: "JSON Check",
			prompt: "Return a valid JSON object {\"status\": \"ok\", \"checks\": [1, 2, 3]} and nothing else."
		},
		{
			label: "SQL Query",
			prompt: "Write a read-only SQLite SELECT query to return the top 5 customers by total order_amount from orders(customer_id, order_amount)."
		},
		{
			label: "Reasoning Sanity",
			prompt: "A server processes 12 requests/sec and pauses for 5 seconds every minute. How many requests does it complete in 1 minute? Show brief reasoning and final integer."
		}
	], r = /* @__PURE__ */ F(() => {
		let e = t.slot?.active_gguf;
		return e ? u_(e).replace(/\.gguf$/i, "") || "promoted" : "Qwen3-4B-Q4_K_M";
	}), i = /* @__PURE__ */ I("http://127.0.0.1:9337/v1"), a = /* @__PURE__ */ F(() => W(r)), o = /* @__PURE__ */ I(R(n[0]?.prompt ?? "")), s = /* @__PURE__ */ I(256), c = /* @__PURE__ */ F(() => String(W(s) ?? "").trim()), l = /* @__PURE__ */ F(() => {
		if (W(c).length === 0) return !0;
		let e = Number(W(c));
		return Number.isInteger(e) && e >= 1 && e <= 1024;
	}), u = /* @__PURE__ */ F(() => t.busyOp === null && W(i).trim().length > 0 && W(a).trim().length > 0 && W(o).trim().length > 0 && W(l));
	var d = fb(), f = H(z(d), 4);
	em(H(z(f), 2), 17, () => n, (e) => e.label, (e, t) => {
		var n = lb(), r = V(n, !0);
		U(() => q(r, W(t).label)), G("click", n, () => L(o, R(W(t).prompt))), K(e, n);
	}), P(f);
	var p = H(f, 2), m = z(p), h = H(z(m));
	X(h), P(m);
	var g = H(m, 2), _ = H(z(g));
	X(_), P(g);
	var v = H(g, 2), y = H(z(v));
	X(y), P(v), P(p);
	var b = H(p, 2), x = H(z(b));
	oc(x), P(b);
	var S = H(b, 2), C = z(S), w = V(C, !0);
	P(S);
	var T = H(S, 2), E = (e) => {
		var n = db(), r = z(n), i = z(r), a = V(i, !0), o = H(i, 2), s = V(o), c = H(o, 2), l = (e) => {
			var n = ub(), r = V(n);
			U(() => q(r, `${t.probeResult.prompt_tokens ?? ""}→${t.probeResult.completion_tokens ?? "?"} tok`)), K(e, n);
		};
		J(c, (e) => {
			t.probeResult.prompt_tokens !== null && t.probeResult.prompt_tokens !== void 0 && e(l);
		}), P(r);
		var u = V(H(r, 2), !0);
		P(n), U((e) => {
			q(a, t.probeResult.model), q(s, `${e ?? ""} ms`), q(u, t.probeResult.reply);
		}, [() => t.probeResult.latency_ms.toFixed(1)]), K(e, n);
	};
	J(T, (e) => {
		t.probeResult && e(E);
	}), P(d), U(() => {
		Z(C, "disabled", !W(u)), q(w, t.busyOp === "Test endpoint" ? "Testing…" : "Send Test Prompt");
	}), $(h, () => W(i), (e) => L(i, e)), $(_, () => W(a), (e) => L(a, e)), $(y, () => W(s), (e) => L(s, e)), $(x, () => W(o), (e) => L(o, e)), G("click", C, function() {
		t.onTestEndpoint(function(e) {
			let t = e.baseUrl.trim(), n = e.model.trim(), r = e.prompt.trim();
			if (!t) throw Error("Endpoint base URL is required.");
			if (!n) throw Error("Model identifier is required.");
			if (!r) throw Error("Test prompt is required.");
			let i = e.systemPrompt?.trim(), a = fh(e.maxTokens, "Max tokens", 1024);
			return {
				base_url: t,
				model: n,
				prompt: r,
				...i ? { system_prompt: i } : {},
				...a === void 0 ? {} : { max_tokens: a }
			};
		}({
			baseUrl: W(i),
			model: W(a),
			prompt: W(o),
			maxTokens: W(c)
		}));
	}), K(e, d), ft();
}
ac(["click"]);
// src/components/StageHfCard.svelte
var hb = /* @__PURE__ */ n("<div class=\"kind-switch svelte-ybmjne\" role=\"group\" aria-label=\"Hugging Face repository type\"><button type=\"button\">Model Repo</button> <button type=\"button\">Dataset Repo</button></div>"), gb = /* @__PURE__ */ n("<option></option>"), _b = /* @__PURE__ */ n("<div class=\"field-row svelte-ybmjne\"><label class=\"svelte-ybmjne\">Base eval report JSON <input placeholder=\"staging/eval-base.json\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Tuned eval report JSON <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Output staging directory <input class=\"svelte-ybmjne\"/></label></div> <div class=\"field-row svelte-ybmjne\"><label class=\"svelte-ybmjne\">Target HF model repo ID <input placeholder=\"org/Qwen3-4B-MoA-Distill-GGUF\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Base model ID <input list=\"md-stage-hf-models\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Linked HF dataset repo ID <input placeholder=\"org/moa-distill-dataset\" class=\"svelte-ybmjne\"/></label></div> <datalist id=\"md-stage-hf-models\"></datalist> <div class=\"field-row svelte-ybmjne\"><label class=\"svelte-ybmjne\">Quantized GGUF filename <input class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Adapter directory (optional) <input placeholder=\"staging/job-run/adapter\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Quantized by (optional) <input placeholder=\"your-hf-handle\" class=\"svelte-ybmjne\"/></label></div> <div class=\"row-actions svelte-ybmjne\"><button type=\"button\" class=\"btn primary svelte-ybmjne\"> </button></div>", 1), e8 = /* @__PURE__ */ n("<div class=\"field-row svelte-ybmjne\"><label class=\"svelte-ybmjne\">Prepared dataset directory <input placeholder=\"staging/prepared\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Benchmark tasks JSONL <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Output staging directory <input class=\"svelte-ybmjne\"/></label></div> <div class=\"field-row svelte-ybmjne\"><label class=\"svelte-ybmjne\">Target HF dataset repo ID <input placeholder=\"org/moa-distill-dataset\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Linked HF model repo ID (optional) <input placeholder=\"org/Qwen3-4B-MoA-Distill-GGUF\" class=\"svelte-ybmjne\"/></label> <label class=\"svelte-ybmjne\">Domain summary (optional) <input placeholder=\"SQLite, jq, and CLI tasks\" class=\"svelte-ybmjne\"/></label></div> <div class=\"row-actions svelte-ybmjne\"><button type=\"button\" class=\"btn primary svelte-ybmjne\"> </button></div>", 1), t8 = /* @__PURE__ */ n("<!> <!>", 1), n8 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-ybmjne\">Copy Command</button>"), r8 = /* @__PURE__ */ n("<div class=\"result-box svelte-ybmjne\" aria-label=\"Staged Hugging Face bundle summary\"><div class=\"panel-hdr svelte-ybmjne\"><p class=\"muted svelte-ybmjne\">Staged to <code> </code>. Upload manually when ready:</p> <!></div> <pre class=\"cmd svelte-ybmjne\"> </pre></div>"), i8 = /* @__PURE__ */ n("<section class=\"panel svelte-ybmjne\" aria-label=\"Stage sanitized Hugging Face repository\"><div class=\"panel-hdr svelte-ybmjne\"><div><h3 class=\"svelte-ybmjne\">Stage for Hugging Face Hub</h3> <p class=\"muted svelte-ybmjne\">Generate sanitized, host-path-free Model or Dataset repo directories locally without\n        uploading or sending credentials.</p></div> <button type=\"button\" class=\"btn svelte-ybmjne\"> </button></div> <!> <!></section>"), a8 = {
	hash: "svelte-ybmjne",
	code: ".panel.svelte-ybmjne {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-ybmjne {align-items:flex-start;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.panel.svelte-ybmjne h3:where(.svelte-ybmjne) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-ybmjne {color:var(--md-muted);font-size:0.85rem;margin:0;}.kind-switch.svelte-ybmjne {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:inline-flex;justify-self:start;padding:2px;}.kind-btn.svelte-ybmjne {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:4px 10px;}.kind-btn.active.svelte-ybmjne {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.field-row.svelte-ybmjne {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(190px, 1fr));}label.svelte-ybmjne {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-ybmjne {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-ybmjne:focus-visible,\n  .btn.svelte-ybmjne:focus-visible,\n  .kind-btn.svelte-ybmjne:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-ybmjne {display:flex;gap:8px;}.btn.svelte-ybmjne {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-ybmjne {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-ybmjne:disabled {cursor:not-allowed;opacity:0.55;}.result-box.svelte-ybmjne {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:grid;gap:6px;padding:10px 12px;}.cmd.svelte-ybmjne {font-size:0.85rem;margin:0;overflow-x:auto;white-space:pre-wrap;word-break:break-all;}"
};
ac(["click", "input"]);
// src/components/ModelSlotTab.svelte
var o8 = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\"><code> </code></p>"), s8 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hqtlak\">Rollback to Previous</button>"), c8 = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Present</span>"), l8 = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Missing on Disk</span>"), u8 = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Verified</span>"), d8 = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Digest Mismatch</span>"), f8 = /* @__PURE__ */ n("<span class=\"pill svelte-1hqtlak\">Unchecked</span>"), p8 = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">(file not on disk)</span>"), m8 = /* @__PURE__ */ n("<code> </code> <!>", 1), h8 = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">None recorded</span>"), g8 = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Active GGUF</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Size</dt> <dd class=\"svelte-1hqtlak\"> </dd> <dt class=\"svelte-1hqtlak\">SHA-256</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Rollback Target</dt> <dd class=\"svelte-1hqtlak\"><!></dd></dl>"), _8 = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\">No promoted model in <code> </code> yet. Promote a verified\n        job that passes the Go/No-Go gate to activate it here.</p>"), ex = /* @__PURE__ */ n("<option></option>"), tx = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Fused SafeTensors</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">BF16 GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">Quantized GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd></dl> <pre class=\"cmd svelte-1hqtlak\"> </pre>", 1), nx = /* @__PURE__ */ n("<div class=\"stack svelte-1hqtlak\"><section class=\"panel svelte-1hqtlak\" aria-label=\"Promoted model slot\"><div class=\"panel-hdr svelte-1hqtlak\"><div><h3 class=\"svelte-1hqtlak\">Promoted Model Slot</h3> <!></div> <!></div> <!></section> <!> <!> <!> <section class=\"panel svelte-1hqtlak\" aria-label=\"GGUF export plan preview\"><h3 class=\"svelte-1hqtlak\">GGUF Export Plan Preview</h3> <p class=\"muted svelte-1hqtlak\">Inspect the exact SafeTensors → BF16 GGUF → quantized GGUF paths and commands without\n      modifying disk.</p> <div class=\"field-row svelte-1hqtlak\"><label class=\"svelte-1hqtlak\">Base model <input list=\"md-slot-models\" class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Adapter directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Work directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Quant type <input list=\"md-quant-types\" placeholder=\"Q4_K_M\" class=\"svelte-1hqtlak\"/></label></div> <datalist id=\"md-slot-models\"></datalist> <datalist id=\"md-quant-types\"></datalist> <div class=\"row-actions svelte-1hqtlak\"><button type=\"button\" class=\"btn primary svelte-1hqtlak\">Preview Export Plan</button></div> <!></section></div>"), rx = {
	hash: "svelte-1hqtlak",
	code: ".stack.svelte-1hqtlak {display:grid;gap:14px;}.panel.svelte-1hqtlak {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hqtlak {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel.svelte-1hqtlak h3:where(.svelte-1hqtlak) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-1hqtlak {color:var(--md-muted);font-size:0.85rem;margin:0;}.kv.svelte-1hqtlak {display:grid;gap:10px 16px;grid-template-columns:minmax(130px, auto) 1fr;margin:0;}.kv.svelte-1hqtlak dt:where(.svelte-1hqtlak) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1hqtlak dd:where(.svelte-1hqtlak) {font-size:0.9rem;margin:0;word-break:break-all;}.inline-meta.svelte-1hqtlak,\n  .row-actions.svelte-1hqtlak {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.field-row.svelte-1hqtlak {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hqtlak {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hqtlak:focus-visible,\n  .btn.svelte-1hqtlak:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hqtlak {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hqtlak:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hqtlak {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hqtlak {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-1hqtlak {border-color:var(--md-bad);color:var(--md-bad);}.cmd.svelte-1hqtlak {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;white-space:pre-wrap;}"
};
ac(["click"]);
// src/components/SetupChecklist.svelte
var ix = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\">Enable idle-GPU inference observation</strong> <p class=\"svelte-jm17rt\">In <code>~/.mesh-llm/config.toml</code>, add or update <code></code> under your existing <code>[[plugin]]</code> entry for <code> </code> (or add the full stanza below if none exists), then restart:</p> <pre class=\"snippet svelte-jm17rt\"> </pre></div> <div class=\"btn-group svelte-jm17rt\"><button type=\"button\" class=\"btn svelte-jm17rt\">Copy Line</button> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Stanza</button></div></div>"), ax = /* @__PURE__ */ n(" <code> </code>)", 1), ox = /* @__PURE__ */ n("Capture inspection/pruning, dataset verification, live endpoint grading, Go/No-Go\n                comparison, and slot promotion all work on CPU. Local LoRA/DPO training requires an\n                NVIDIA CUDA or Apple Silicon GPU<!>.", 1), sx = /* @__PURE__ */ n("Missing packages: <code> </code>.\n                Bootstrap the managed worker venv with:", 1), cx = /* @__PURE__ */ n("<pre class=\"snippet svelte-jm17rt\"></pre>"), lx = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-jm17rt\"> </button>"), ux = /* @__PURE__ */ n("<div class=\"btn-group svelte-jm17rt\"><!> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Command</button></div>"), dx = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\"> </strong> <p class=\"svelte-jm17rt\"><!></p> <!></div> <!></div>"), fx = /* @__PURE__ */ n("<section class=\"checklist svelte-jm17rt\" aria-label=\"Setup checklist\"><div class=\"checklist-hdr svelte-jm17rt\"><h3 class=\"svelte-jm17rt\">Setup Checklist</h3> <span class=\"sub svelte-jm17rt\">Complete these items before starting local GPU training.</span></div> <div class=\"items svelte-jm17rt\"><!> <!></div></section>"), px = {
	hash: "svelte-jm17rt",
	code: ".checklist.svelte-jm17rt {background:var(--md-panel-strong);border:1px solid var(--md-warn);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.checklist-hdr.svelte-jm17rt {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px 12px;}.checklist-hdr.svelte-jm17rt h3:where(.svelte-jm17rt) {color:var(--md-warn);font-size:1rem;font-weight:600;margin:0;}.sub.svelte-jm17rt {color:var(--md-muted);font-size:0.85rem;}.items.svelte-jm17rt {display:grid;gap:12px;}.item.svelte-jm17rt {align-items:flex-start;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-top:12px;}.item-body.svelte-jm17rt {display:grid;flex:1;gap:6px;min-width:240px;}.item-body.svelte-jm17rt strong:where(.svelte-jm17rt) {font-size:0.9rem;}.item-body.svelte-jm17rt p:where(.svelte-jm17rt) {color:var(--md-muted);font-size:0.85rem;margin:0;}.snippet.svelte-jm17rt {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;}.btn-group.svelte-jm17rt {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-jm17rt {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-jm17rt {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-jm17rt:disabled {cursor:not-allowed;opacity:0.5;}.btn.svelte-jm17rt:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
ac(["click"]);
// src/components/StatusCards.svelte
var mx = /* @__PURE__ */ n("<span> </span>"), hx = /* @__PURE__ */ n("· Job: <code class=\"svelte-197eovd\"> </code>", 1), gx = /* @__PURE__ */ n("· Auto-Distill on <!>", 1), _x = /* @__PURE__ */ n(" <!> <!>", 1), e5 = /* @__PURE__ */ n("<span class=\"pill svelte-197eovd\">Unified</span>"), t5 = /* @__PURE__ */ n(" <!>", 1), n5 = /* @__PURE__ */ n("<!> <!> <!> <!>", 1), r5 = /* @__PURE__ */ n("<span class=\"pill svelte-197eovd\"> </span>"), i5 = /* @__PURE__ */ n("<span class=\"pill good svelte-197eovd\">Liger</span>"), a5 = /* @__PURE__ */ n("<span> </span> <!> <!>", 1), o5 = /* @__PURE__ */ n("<!> <!>", 1), s5 = /* @__PURE__ */ n("<section class=\"stats svelte-197eovd\" aria-label=\"System overview\"><div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Supervisor</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Compute &amp; Storage</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Toolchain &amp; Worker</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div></section>"), c5 = {
	hash: "svelte-197eovd",
	code: ".stats.svelte-197eovd {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.stat.svelte-197eovd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-197eovd {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.v.svelte-197eovd {font-size:1rem;font-weight:600;}.hint.svelte-197eovd {color:var(--md-muted);font-size:0.85rem;line-height:1.4;}code.svelte-197eovd {color:var(--md-fg);font-size:0.85rem;}.pill.svelte-197eovd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-197eovd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-197eovd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-197eovd {border-color:var(--md-bad);color:var(--md-bad);}"
}, 
// src/components/SystemDiagnosticsCard.svelte
l5 = /* @__PURE__ */ n("<span class=\"muted svelte-1o18m09\"> </span>"), u5 = /* @__PURE__ */ n("<dl class=\"kv svelte-1o18m09\"><dt class=\"svelte-1o18m09\">Inference Preemption</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Auto-Resume Cooldown</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Max GPU / SoC Temp</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Max Board / GPU Power</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Min Free Disk</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Max Wall Time</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Auto-Distill</dt> <dd class=\"svelte-1o18m09\"><span> </span> <!></dd> <dt class=\"svelte-1o18m09\">Jobs Directory</dt> <dd class=\"svelte-1o18m09\"><code> </code></dd></dl>"), d5 = /* @__PURE__ */ n("<p class=\"muted svelte-1o18m09\">Waiting for supervisor status…</p>"), f5 = /* @__PURE__ */ n("<span class=\"pill good svelte-1o18m09\">Jetson Tegra</span>"), p5 = /* @__PURE__ */ n("<span class=\"pill svelte-1o18m09\">Unified</span>"), m5 = /* @__PURE__ */ n("<div class=\"gpu-line svelte-1o18m09\"><strong> </strong> <!></div>"), h5 = /* @__PURE__ */ n("<span class=\"muted svelte-1o18m09\">No CUDA/Metal GPU detected (CPU-only host)</span>"), g5 = /* @__PURE__ */ n("<dl class=\"kv svelte-1o18m09\"><dt class=\"svelte-1o18m09\">Platform</dt> <dd class=\"svelte-1o18m09\"> <!></dd> <dt class=\"svelte-1o18m09\">GPUs</dt> <dd class=\"svelte-1o18m09\"><!></dd> <dt class=\"svelte-1o18m09\">RAM</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Swap Free</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Free Disk</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Temperature</dt> <dd class=\"svelte-1o18m09\"> </dd> <dt class=\"svelte-1o18m09\">Board / GPU Power</dt> <dd class=\"svelte-1o18m09\"> </dd></dl>"), _5 = /* @__PURE__ */ n("<p class=\"muted svelte-1o18m09\">Probing host hardware…</p>"), e7 = /* @__PURE__ */ n("<span class=\"pill good svelte-1o18m09\">CUDA Ready</span>"), t7 = /* @__PURE__ */ n("<span class=\"pill good svelte-1o18m09\">Apple Silicon MLX</span>"), n7 = /* @__PURE__ */ n("<span class=\"pill warn svelte-1o18m09\">CPU / Not Ready</span>"), r7 = /* @__PURE__ */ n("<span> </span>"), i7 = /* @__PURE__ */ n("<dl class=\"kv svelte-1o18m09\"><dt class=\"svelte-1o18m09\">Worker Python</dt> <dd class=\"svelte-1o18m09\"><code> </code> <!></dd> <dt class=\"svelte-1o18m09\">Backend</dt> <dd class=\"svelte-1o18m09\"><!></dd> <dt class=\"svelte-1o18m09\">Quantizers</dt> <dd class=\"pill-list svelte-1o18m09\"><span> </span> <span> </span></dd> <dt class=\"svelte-1o18m09\">Host Binaries</dt> <dd class=\"svelte-1o18m09\"><code> </code> <!> <!></dd></dl> <div class=\"pill-list svelte-1o18m09\" aria-label=\"Python worker package availability\"></div>", 1), a7 = /* @__PURE__ */ n("<p class=\"muted svelte-1o18m09\">Checking Python worker packages…</p>"), o7 = /* @__PURE__ */ n("<section class=\"panel svelte-1o18m09\" aria-label=\"System diagnostics and active guardrails\"><div class=\"panel-hdr svelte-1o18m09\"><div><h3 class=\"svelte-1o18m09\">System Diagnostics &amp; Active Guardrails</h3> <p class=\"muted svelte-1o18m09\">Live hardware telemetry, Python worker toolchain, and admission limits. Edit guardrails or\n        Auto-Distill under Mesh-LLM Settings → Integrations → Distillation Guardrails.</p></div> <button type=\"button\" class=\"btn svelte-1o18m09\">Close</button></div> <div class=\"diag-grid svelte-1o18m09\"><div class=\"subcard svelte-1o18m09\"><h4 class=\"svelte-1o18m09\">Guardrails &amp; Auto-Distill</h4> <!></div> <div class=\"subcard svelte-1o18m09\"><h4 class=\"svelte-1o18m09\">Compute, Memory &amp; Sensors</h4> <!></div> <div class=\"subcard svelte-1o18m09\"><h4 class=\"svelte-1o18m09\">Worker &amp; Export Toolchain</h4> <!></div></div></section>"), s7 = {
	hash: "svelte-1o18m09",
	code: ".panel.svelte-1o18m09 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1o18m09 {align-items:flex-start;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.panel.svelte-1o18m09 h3:where(.svelte-1o18m09),\n  .panel.svelte-1o18m09 h4:where(.svelte-1o18m09) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-1o18m09 {color:var(--md-muted);font-size:0.85rem;margin:0;}.diag-grid.svelte-1o18m09 {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));}.subcard.svelte-1o18m09 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.kv.svelte-1o18m09 {display:grid;gap:6px 12px;grid-template-columns:minmax(110px, auto) 1fr;margin:0;}.kv.svelte-1o18m09 dt:where(.svelte-1o18m09) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1o18m09 dd:where(.svelte-1o18m09) {font-size:0.85rem;margin:0;word-break:break-word;}.gpu-line.svelte-1o18m09 {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.pill-list.svelte-1o18m09 {display:flex;flex-wrap:wrap;gap:6px;}.pill.svelte-1o18m09 {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1o18m09 {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1o18m09 {border-color:var(--md-warn);color:var(--md-warn);}.pill.neutral.svelte-1o18m09 {border-color:var(--md-border);color:var(--md-muted);}.btn.svelte-1o18m09 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1o18m09:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
ac(["click"]);
// src/components/WorkflowGuideBanner.svelte
var c7 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-23jk41\"> </button>"), l7 = /* @__PURE__ */ n("<li class=\"svelte-23jk41\"><div class=\"extra-copy svelte-23jk41\"><strong> </strong> <code class=\"tool-tag svelte-23jk41\"> </code> <span class=\"muted svelte-23jk41\"> </span></div> <button type=\"button\" class=\"btn svelte-23jk41\"> </button></li>"), u7 = /* @__PURE__ */ n("<ol class=\"extra-steps svelte-23jk41\"></ol>"), d7 = /* @__PURE__ */ n("<section class=\"guide-banner svelte-23jk41\" aria-label=\"Recommended next step\"><div class=\"guide-main svelte-23jk41\"><div class=\"guide-head svelte-23jk41\"><span class=\"pill accent svelte-23jk41\">Next Step</span> <strong> </strong> <code class=\"tool-tag svelte-23jk41\"> </code></div> <p class=\"muted svelte-23jk41\"> </p></div> <div class=\"guide-actions svelte-23jk41\"><button type=\"button\" class=\"btn primary svelte-23jk41\"> </button> <!> <button type=\"button\" class=\"btn svelte-23jk41\">Hide</button></div> <!></section>"), f7 = {
	hash: "svelte-23jk41",
	code: ".guide-banner.svelte-23jk41 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:10px;padding:12px 16px;}.guide-main.svelte-23jk41 {display:grid;gap:4px;}.guide-head.svelte-23jk41 {align-items:center;display:flex;flex-wrap:wrap;font-size:0.9rem;gap:8px;}.guide-actions.svelte-23jk41 {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.muted.svelte-23jk41 {color:var(--md-muted);font-size:0.85rem;margin:0;}.pill.svelte-23jk41 {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.accent.svelte-23jk41 {border-color:var(--md-accent);color:var(--md-accent);}.tool-tag.svelte-23jk41 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-muted);font-size:0.78rem;padding:2px 6px;}.extra-steps.svelte-23jk41 {border-top:1px solid var(--md-border-soft);display:grid;gap:8px;list-style:none;margin:0;padding:10px 0 0;}.extra-steps.svelte-23jk41 li:where(.svelte-23jk41) {align-items:center;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.extra-copy.svelte-23jk41 {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:6px;}.btn.svelte-23jk41 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-23jk41 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-23jk41:disabled {cursor:not-allowed;opacity:0.55;}.btn.svelte-23jk41:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
ac(["click"]);
// src/DistillPage.svelte
var p7 = /* @__PURE__ */ n("<span class=\"ver svelte-1qah6rb\"> </span>"), m7 = /* @__PURE__ */ n("<button type=\"button\">Evaluate &amp; Gate</button>"), h7 = /* @__PURE__ */ n("<button type=\"button\">Model Slot</button>"), g7 = /* @__PURE__ */ n("<span> </span>"), _7 = /* @__PURE__ */ n("<div><div class=\"alert-body svelte-1qah6rb\"><strong> </strong> <!></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Dismiss</button></div>"), e9 = /* @__PURE__ */ n("<code class=\"slot-strip-name svelte-1qah6rb\"> </code> <span> </span>", 1), t9 = /* @__PURE__ */ n("<span class=\"slot-strip-empty svelte-1qah6rb\">No promoted model yet</span>"), n9 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1qah6rb\">Rollback</button>"), r9 = /* @__PURE__ */ n("<section class=\"slot-strip svelte-1qah6rb\" aria-label=\"Promoted model slot summary\"><div class=\"slot-strip-info svelte-1qah6rb\"><span class=\"slot-strip-label svelte-1qah6rb\">Promoted Slot</span> <!></div> <div class=\"slot-strip-actions svelte-1qah6rb\"><button type=\"button\" class=\"btn svelte-1qah6rb\"> </button> <!> <button type=\"button\" class=\"btn svelte-1qah6rb\">Slot Details</button></div></section> <!>", 1), i9 = /* @__PURE__ */ n("<!> <!>", 1), a9 = /* @__PURE__ */ n("<div class=\"shell svelte-1qah6rb\"><header class=\"page-hdr svelte-1qah6rb\"><div><div class=\"title-row svelte-1qah6rb\"><h2 class=\"svelte-1qah6rb\"> </h2> <!></div> <p class=\"sub svelte-1qah6rb\">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <div class=\"hdr-actions svelte-1qah6rb\"><div class=\"mode-switch svelte-1qah6rb\" role=\"group\" aria-label=\"View mode\"><button type=\"button\">Simple</button> <button type=\"button\">Advanced</button></div> <button type=\"button\">Diagnostics</button> <button type=\"button\" class=\"btn svelte-1qah6rb\">Refresh</button></div></header> <!> <!> <!> <!> <nav class=\"tabs svelte-1qah6rb\" aria-label=\"Distillation views\"><button type=\"button\"> </button> <!> <button type=\"button\"> </button> <!></nav> <!> <!> <div><!></div> <div><!></div> <div><!></div></div>"), o9 = {
	hash: "svelte-1qah6rb",
	code: ".shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;width:100%;}.page-hdr.svelte-1qah6rb {align-items:flex-start;border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-bottom:12px;}.title-row.svelte-1qah6rb {align-items:center;display:flex;gap:8px;}.page-hdr.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:600;margin:0;}.ver.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.sub.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;margin:4px 0 0;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;padding-bottom:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.9rem;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.hdr-actions.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.mode-switch.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:inline-flex;padding:2px;}.mode-btn.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:4px 10px;}.mode-btn.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.mode-btn.svelte-1qah6rb:focus-visible,\n  .tab.svelte-1qah6rb:focus-visible,\n  .btn.svelte-1qah6rb:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.slot-strip.svelte-1qah6rb {align-items:center;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;padding:10px 14px;}.slot-strip-info.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;min-width:0;}.slot-strip-label.svelte-1qah6rb {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;}.slot-strip-name.svelte-1qah6rb {font-size:0.85rem;font-weight:600;}.slot-strip-empty.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;}.slot-strip-actions.svelte-1qah6rb {display:flex;flex-wrap:wrap;gap:8px;}.pill.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.active-btn.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-accent);color:var(--md-fg);font-weight:600;}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.alert.svelte-1qah6rb {align-items:flex-start;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);display:flex;flex-wrap:wrap;font-size:0.85rem;gap:10px;justify-content:space-between;padding:10px 12px;}.alert-body.svelte-1qah6rb {display:grid;gap:2px;min-width:0;}.alert.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.alert.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.alert.bad.svelte-1qah6rb {border-color:var(--md-bad);color:var(--md-bad);}"
};
function s9(e, t) {
	dt(t, !0), am(e, o9);
	let n = /* @__PURE__ */ I(R(function() {
		try {
			return window.localStorage.getItem("mesh-distill.ui-mode") === "advanced" ? "advanced" : "simple";
		} catch {
			return "simple";
		}
	}())), r = /* @__PURE__ */ I("jobs"), i = /* @__PURE__ */ I(!0), a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(!1);
	function s(e) {
		L(n, R(e)), function(e) {
			try {
				window.localStorage.setItem(l_, e);
			} catch {}
		}(e), e === "simple" && (W(r) === "evaluate" || W(r) === "slot") && L(r, "jobs");
	}
	let c = /* @__PURE__ */ I(null), l = /* @__PURE__ */ I(null), u = /* @__PURE__ */ I(null), d = /* @__PURE__ */ I(null), f = /* @__PURE__ */ I(null), m = /* @__PURE__ */ I(hg), h = /* @__PURE__ */ I(null), g = /* @__PURE__ */ I([]), _ = /* @__PURE__ */ I(null), v = /* @__PURE__ */ I(null), y = /* @__PURE__ */ I(null), b = /* @__PURE__ */ I(80), x = /* @__PURE__ */ I(null), S = /* @__PURE__ */ I(null), C = /* @__PURE__ */ I(null), w = /* @__PURE__ */ I(null), T = /* @__PURE__ */ I(null), E = /* @__PURE__ */ I(null), D = /* @__PURE__ */ I(null), O = /* @__PURE__ */ I([]), k = /* @__PURE__ */ I(R([])), ee = /* @__PURE__ */ I(null), A = /* @__PURE__ */ I(null), te = /* @__PURE__ */ I(null), ne = /* @__PURE__ */ I([]), re = /* @__PURE__ */ I(null), ie = /* @__PURE__ */ I(null), ae = 0, oe = !0, j = null, se = 0, ce = 0;
	async function le(e = !1, n = !1) {
		if (n && (j !== null || document.hidden)) return;
		j?.abort();
		let r = new AbortController();
		j = r;
		try {
			let n = [
				mh(t.host, "status", {}, r.signal),
				mh(t.host, "list_jobs", {}, r.signal),
				mh(t.host, "slot_status", {}, r.signal)
			];
			e && (n.push(mh(t.host, "check", {}, r.signal)), n.push(mh(t.host, "list_profiles", {}, r.signal).catch(() => null)), n.push(mh(t.host, "discover_paths", {}, r.signal).catch(() => null)), n.push(mh(t.host, "list_reports", W(k).length > 0 ? { extra_paths: W(k) } : {}, r.signal).catch(() => null)), n.push(mh(t.host, "workflow_guide", { include_guide_markdown: !1 }, r.signal).catch(() => null)));
			let [i, a, o, s, l, u, p, x] = await Promise.all(n);
			if (!oe || r.signal.aborted) return;
			L(d, i), L(g, (a.jobs ?? []).slice()), L(_, o), s && L(f, s);
			let S = l?.profiles;
			S && S.length > 0 && L(m, S.slice()), u && L(h, u);
			let C = p?.reports;
			C && L(O, C.slice()), x && L(te, x);
			let w = W(v);
			if (w) {
				let e = ++ce, n = await mh(t.host, "job_logs", {
					job_id: w,
					lines: W(b)
				}, r.signal);
				if (!oe || r.signal.aborted) return;
				W(v) === w && e === ce && L(y, n);
			}
			se = 0, (W(c)?.title === "Refresh failed" || W(c)?.title === "Connection interrupted") && L(c, null);
		} catch (e) {
			if (r.signal.aborted || !oe) return;
			n ? (se += 1) >= 2 && L(c, {
				tone: "warn",
				title: "Connection interrupted",
				detail: `Retrying automatically… (${fg(e)})`
			}) : (se = 0, L(c, {
				tone: "bad",
				title: "Refresh failed",
				detail: fg(e)
			}));
		} finally {
			j === r && (j = null), oe && !r.signal.aborted && L(i, !1);
		}
	}
	function ue(e, n, r) {
		L(c, {
			tone: e,
			title: n,
			detail: r
		}), t.host.notifications.show({
			title: n,
			description: r,
			tone: e === "good" ? "success" : e === "bad" ? "error" : "warning"
		});
	}
	async function N(e, t, n = null, r = !1) {
		L(l, R(e)), L(u, R(n)), L(c, null);
		try {
			return await t(), await le(r, !1), !0;
		} catch (t) {
			let n = fg(t);
			return ue("bad", `${e} failed`, n), !1;
		} finally {
			L(l, null), L(u, null);
		}
	}
	function de() {
		N("Setup worker", async () => {
			let e = await mh(t.host, "setup_worker", {
				backend: "auto",
				dry_run: !1
			});
			ue("good", "Worker environment ready", `${e.backend} venv at ${e.venv_dir}`);
		}, null, !0);
	}
	async function me(e, n) {
		let r = ++ce;
		try {
			let i = await mh(t.host, "job_logs", {
				job_id: e,
				lines: n
			});
			if (!oe || W(v) !== e || r !== ce) return;
			L(y, i);
		} catch (t) {
			if (!oe || W(v) !== e || r !== ce) return;
			L(y, null), L(c, {
				tone: "bad",
				title: "Failed loading logs",
				detail: fg(t)
			});
		}
	}
	async function he(e) {
		W(v) === e ? (ce += 1, L(v, null), L(y, null)) : (L(v, R(e)), L(y, null), await me(e, W(b)));
	}
	function ge(e) {
		L(b, R(e)), W(v) && me(W(v), e);
	}
	function _e() {
		let e = W(v);
		if (!e) return;
		let n = ++ce;
		mh(t.host, "job_logs", {
			job_id: e,
			lines: W(b)
		}).then((t) => {
			oe && W(v) === e && n === ce && L(y, t);
		}).catch(() => {});
	}
	async function et(e) {
		try {
			return await mh(t.host, "job_logs", {
				job_id: e,
				lines: 200
			});
		} catch {
			return null;
		}
	}
	function tt(e) {
		N("Run job", async () => {
			await mh(t.host, "run_job", { job_id: e }), ue("good", "Training started", e);
		}, e);
	}
	function nt(e) {
		N("Cancel job", async () => {
			await mh(t.host, "cancel_job", { job_id: e }), ue("warn", "Job cancelled", e);
		}, e);
	}
	function rt(e) {
		N("Promote job", async () => {
			await mh(t.host, "promote_job", e), ue("good", "Model promoted", e.job_id);
		}, e.job_id);
	}
	function it(e) {
		N("Delete job", async () => {
			await mh(t.host, "delete_job", { job_id: e }), W(v) === e && (L(v, null), L(y, null)), ue("good", "Job deleted", `${e} removed from job list (artifacts on disk kept)`);
		}, e);
	}
	function at(e) {
		N("Verify bundle", async () => {
			let n = await mh(t.host, "verify_bundle", { path: e });
			L(x, n), t.host.notifications.show({
				title: `Bundle ${n.status}`,
				description: n.manifest_path,
				tone: n.status === "verified" ? "success" : "warning"
			});
		});
	}
	function ot(e) {
		let t = e.spec.post_train?.promote, n = W(h)?.eval_report_paths ?? [], i = t?.base_report_path ?? n.find((e) => e.toLowerCase().includes("base")) ?? n[0], a = t?.tuned_report_path ?? n.find((t) => t.toLowerCase().includes("tuned") || t.startsWith(e.spec.output_dir)) ?? n.find((e) => e !== i);
		ae += 1, L(ie, {
			id: ae,
			basePath: i,
			tunedPath: a
		}), s("advanced"), L(r, "evaluate");
	}
	function st() {
		N("Rollback slot", async () => {
			await mh(t.host, "rollback"), t.host.notifications.show({
				title: "Rolled back active model slot",
				tone: "info"
			});
		});
	}
	function ct(e) {
		N("Test endpoint", async () => {
			L(ee, await mh(t.host, "test_endpoint", e)), ue("good", "Model responded", `${W(ee).model} · ${W(ee).latency_ms.toFixed(1)} ms`);
		});
	}
	async function lt(e, n) {
		try {
			await navigator.clipboard.writeText(n), t.host.notifications.show({
				title: `${e} copied`,
				tone: "success"
			});
		} catch {
			t.host.notifications.show({
				title: "Could not access clipboard",
				description: "Select and copy the snippet manually.",
				tone: "warning"
			});
		}
	}
	uh(() => {
		oe = !0, le(!0, !1);
		let e = window.setInterval(() => {
			le(!1, !0);
		}, 3e3);
		return () => {
			oe = !1, j?.abort(), j = null, window.clearInterval(e);
		};
	});
	var ut = a9();
	rf("storage", ta, function(e) {
		if (e.key !== "mesh-distill.ui-mode") return;
		let t = e.newValue === "advanced" ? "advanced" : "simple";
		L(n, R(t)), t === "simple" && (W(r) === "evaluate" || W(r) === "slot") && L(r, "jobs");
	}), rf("visibilitychange", na, function() {
		!document.hidden && oe && le(!1, !0);
	});
	var pt = z(ut), ht = z(pt), gt = z(ht), _t = z(gt), tn = V(_t, !0), nn = H(_t, 2), rn = (e) => {
		var t = p7(), n = V(t);
		U(() => q(n, `v${W(d).version ?? ""}`)), K(e, t);
	};
	J(nn, (e) => {
		W(d)?.version && e(rn);
	}), P(gt), pe(2), P(ht);
	var an = H(ht, 2), on = z(an), sn = z(on), cn = H(sn, 2);
	P(on);
	var ln = H(on, 2), un = H(ln, 2);
	P(an), P(pt);
	var dn = H(pt, 2);
	(function(e, t) {
		dt(t, !0), am(e, c5);
		let n = /* @__PURE__ */ F(() => t.status ? og(t.status.supervisor) : null), r = /* @__PURE__ */ F(() => t.preflight?.gpus?.[0] ?? null), i = /* @__PURE__ */ F(() => t.preflight ? t.preflight.skippy_quantize_found ? "skippy-quantize" : t.preflight.llama_quantize_found ? "llama-quantize" : "no quantizer" : null);
		var a = s5(), o = z(a), s = H(z(o), 2), c = z(s), l = (e) => {
			var t = mx(), r = V(t, !0);
			U(() => {
				Y(t, 1, `pill ${W(n).tone ?? ""}`, "svelte-197eovd"), q(r, W(n).pillLabel);
			}), K(e, t);
		}, u = (e) => {
			K(e, hf("—"));
		};
		J(c, (e) => {
			W(n) ? e(l) : e(u, -1);
		}), P(s);
		var d = H(s, 2), f = z(d), p = (e) => {
			var n = _x(), r = B(n), i = H(r), a = (e) => {
				var n = hx(), r = V(H(B(n)), !0);
				U(() => q(r, t.status.supervisor.active_job_id)), K(e, n);
			};
			J(i, (e) => {
				t.status.supervisor.active_job_id && e(a);
			});
			var o = H(i, 2), s = (e) => {
				var n = gx(), r = H(B(n)), i = (e) => {
					var n = hf();
					U(() => q(n, `(${t.status.supervisor.auto_distill_last_status ?? ""})`)), K(e, n);
				};
				J(r, (e) => {
					t.status.supervisor.auto_distill_last_status && e(i);
				}), K(e, n);
			};
			J(o, (e) => {
				t.status.supervisor.auto_distill_enabled && e(s);
			}), U(() => q(r, `Preemptions: ${t.status.supervisor.preemptions_total ?? ""}
        · Active inferences: ${t.status.supervisor.active_inference_count ?? ""} `)), K(e, n);
		}, m = (e) => {
			K(e, hf("Waiting for supervisor status…"));
		};
		J(f, (e) => {
			t.status ? e(p) : e(m, -1);
		}), P(d), P(o);
		var h = H(o, 2), g = H(z(h), 2), _ = z(g), v = (e) => {
			var t = t5(), n = B(t), i = H(n), a = (e) => {
				K(e, e5());
			};
			J(i, (e) => {
				W(r).unified_memory && e(a);
			}), U(() => q(n, `${W(r).name ?? ""} `)), K(e, t);
		}, y = (e) => {
			var n = hf();
			U(() => q(n, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""}`)), K(e, n);
		}, b = (e) => {
			K(e, hf("—"));
		};
		J(_, (e) => {
			W(r) ? e(v) : t.preflight ? e(y, 1) : e(b, -1);
		}), P(g);
		var x = H(g, 2), S = z(x), C = (e) => {
			var n = n5(), i = B(n), a = (e) => {
				var n = hf();
				U((e) => q(n, `Unified Mem: ${e ?? ""} free`), [() => cg(t.preflight.mem_available_mib)]), K(e, n);
			}, o = (e) => {
				var n = t5(), i = B(n), a = H(i), o = (e) => {
					var t = hf();
					U((e) => q(t, `· VRAM: ${e ?? ""} free`), [() => cg(W(r).vram_free_mib)]), K(e, t);
				};
				J(a, (e) => {
					W(r)?.vram_free_mib != null && e(o);
				}), U((e) => q(i, `RAM: ${e ?? ""} free `), [() => cg(t.preflight.mem_available_mib)]), K(e, n);
			};
			J(i, (e) => {
				W(r)?.unified_memory ? e(a) : e(o, -1);
			});
			var s = H(i, 2), c = (e) => {
				var n = hf();
				U((e) => q(n, `· Disk: ${e ?? ""} free`), [() => cg(t.preflight.free_disk_mib)]), K(e, n);
			};
			J(s, (e) => {
				t.preflight.free_disk_mib != null && e(c);
			});
			var l = H(s, 2), u = (e) => {
				var n = hf();
				U(() => q(n, `· ${t.preflight.max_temp_celsius ?? ""}°C`)), K(e, n);
			};
			J(l, (e) => {
				t.preflight.max_temp_celsius != null && e(u);
			});
			var d = H(l, 2), f = (e) => {
				var n = hf();
				U((e) => q(n, `· ${e ?? ""} W`), [() => (t.preflight.board_power_mw / 1e3).toFixed(1)]), K(e, n);
			};
			J(d, (e) => {
				t.preflight.board_power_mw != null && e(f);
			}), K(e, n);
		}, w = (e) => {
			K(e, hf("Probing host hardware…"));
		};
		J(S, (e) => {
			t.preflight ? e(C) : e(w, -1);
		}), P(x), P(h);
		var T = H(h, 2), E = H(z(T), 2), D = z(E), O = (e) => {
			var n = a5(), r = B(n), i = V(r, !0), a = H(r, 2), o = (e) => {
				var n = r5(), r = V(n, !0);
				U((e) => q(r, e), [() => t.preflight.worker_deps.accelerator_backend.toUpperCase()]), K(e, n);
			};
			J(a, (e) => {
				t.preflight.worker_deps.accelerator_backend && e(o);
			});
			var s = H(a, 2), c = (e) => {
				K(e, i5());
			};
			J(s, (e) => {
				t.preflight.worker_deps.liger_kernel_found && e(c);
			}), U(() => {
				Y(r, 1, `pill ${t.preflight.worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-197eovd"), q(i, t.preflight.worker_deps.ready_to_train ? "Worker Ready" : "Missing Deps");
			}), K(e, n);
		}, k = (e) => {
			K(e, hf("—"));
		};
		J(D, (e) => {
			t.preflight ? e(O) : e(k, -1);
		}), P(E);
		var ee = H(E, 2), A = z(ee), te = (e) => {
			var n = o5(), r = B(n), a = (e) => {
				var n = hf();
				U(() => q(n, `Missing ${t.preflight.worker_deps.missing_deps.length ?? ""} Python packages`)), K(e, n);
			}, o = (e) => {
				var n = hf();
				U(() => q(n, `PyTorch ${t.preflight.worker_deps.torch_version ?? ""}`)), K(e, n);
			}, s = (e) => {
				K(e, hf("MLX backend"));
			}, c = (e) => {
				K(e, hf("Worker configured"));
			};
			J(r, (e) => {
				t.preflight.worker_deps.missing_deps.length > 0 ? e(a) : t.preflight.worker_deps.torch_version ? e(o, 1) : t.preflight.mlx_lm_found ? e(s, 2) : e(c, -1);
			});
			var l = H(r, 2), u = (e) => {
				var t = hf();
				U(() => q(t, `· ${W(i) ?? ""}`)), K(e, t);
			};
			J(l, (e) => {
				W(i) && e(u);
			}), K(e, n);
		}, ne = (e) => {
			K(e, hf("Checking worker environment…"));
		};
		J(A, (e) => {
			t.preflight ? e(te) : e(ne, -1);
		}), P(ee), P(T), P(a), K(e, a), ft();
	})(dn, {
		get status() {
			return W(d);
		},
		get preflight() {
			return W(f);
		}
	});
	var fn = H(dn, 2), pn = (e) => {
		(function(e, t) {
			dt(t, !0), am(e, s7);
			let n = /* @__PURE__ */ F(() => t.status?.supervisor ?? null), r = /* @__PURE__ */ F(() => t.preflight?.worker_deps ?? null), i = /* @__PURE__ */ F(() => W(r) ? [
				{
					name: "torch",
					ok: !!W(r).torch_version
				},
				{
					name: "transformers",
					ok: W(r).transformers_found
				},
				{
					name: "peft",
					ok: W(r).peft_found
				},
				{
					name: "trl",
					ok: W(r).trl_found
				},
				{
					name: "bitsandbytes",
					ok: W(r).bitsandbytes_found
				},
				{
					name: "datasets",
					ok: W(r).datasets_found
				},
				{
					name: "accelerate",
					ok: W(r).accelerate_found
				},
				{
					name: "mlx_lm",
					ok: W(r).mlx_lm_found
				}
			] : []);
			var a = o7(), o = z(a), s = H(z(o), 2);
			P(o);
			var c = H(o, 2), l = z(c), u = H(z(l), 2), d = (e) => {
				var r = u5(), i = H(z(r), 2), a = V(i, !0), o = H(i, 4), s = V(o, !0), c = H(o, 4), l = V(c, !0), u = H(c, 4), d = V(u, !0), f = H(u, 4), p = V(f, !0), m = H(f, 4), h = V(m, !0), g = H(m, 4), _ = z(g), v = V(_, !0), y = H(_, 2), b = (e) => {
					var t = l5(), r = V(t, !0);
					U(() => q(r, W(n).auto_distill_last_status)), K(e, t);
				};
				J(y, (e) => {
					W(n).auto_distill_last_status && e(b);
				}), P(g);
				var x = H(g, 4), S = V(z(x), !0);
				P(x), P(r), U((e) => {
					q(a, W(n).preempt_policy === "preempt_on_inference" ? "Enabled (yields immediately)" : "Allow concurrent"), q(s, W(n).auto_resume_idle_secs > 0 ? `${W(n).auto_resume_idle_secs} s` : "Disabled"), q(l, W(n).max_temp_celsius ? `${W(n).max_temp_celsius}°C` : "No ceiling"), q(d, e), q(p, W(n).min_free_disk_gib ? `${W(n).min_free_disk_gib} GiB` : "No ceiling"), q(h, W(n).max_wall_secs ? `${W(n).max_wall_secs} s` : "No ceiling"), Y(_, 1, sp(["pill", W(n).auto_distill_enabled ? "good" : "neutral"]), "svelte-1o18m09"), q(v, W(n).auto_distill_enabled ? "Enabled" : "Off"), q(S, t.status?.jobs_dir ?? "—");
				}, [() => W(n).max_power_mw ? `${(W(n).max_power_mw / 1e3).toFixed(1)} W` : "No ceiling"]), K(e, r);
			}, f = (e) => {
				K(e, d5());
			};
			J(u, (e) => {
				W(n) ? e(d) : e(f, -1);
			}), P(l);
			var p = H(l, 2), m = H(z(p), 2), h = (e) => {
				var n = g5(), r = H(z(n), 2), i = z(r), a = H(i), o = (e) => {
					K(e, f5());
				};
				J(a, (e) => {
					t.preflight.jetson_tegra && e(o);
				}), P(r);
				var s = H(r, 4), c = z(s), l = (e) => {
					var n = gf();
					em(B(n), 17, () => t.preflight.gpus, (e) => e.name, (e, t) => {
						var n = m5(), r = z(n), i = V(r, !0), a = H(r, 2), o = (e) => {
							K(e, p5());
						}, s = (e) => {
							var n = l5(), r = V(n);
							U((e, t) => q(r, `${e ?? ""} / ${t ?? ""} VRAM`), [() => cg(W(t).vram_free_mib), () => cg(W(t).vram_total_mib)]), K(e, n);
						};
						J(a, (e) => {
							W(t).unified_memory ? e(o) : W(t).vram_total_mib != null && e(s, 1);
						}), P(n), U(() => q(i, W(t).name)), K(e, n);
					}), K(e, n);
				}, u = (e) => {
					K(e, h5());
				};
				J(c, (e) => {
					t.preflight.gpus.length > 0 ? e(l) : e(u, -1);
				}), P(s);
				var d = H(s, 4), f = V(d), p = H(d, 4), m = V(p, !0), h = H(p, 4), g = V(h, !0), _ = H(h, 4), v = V(_, !0), y = V(H(_, 4), !0);
				P(n), U((e, n, r, a, o) => {
					q(i, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""} `), q(f, `${e ?? ""} free / ${n ?? ""} total`), q(m, r), q(g, a), q(v, t.preflight.max_temp_celsius == null ? "—" : `${t.preflight.max_temp_celsius}°C`), q(y, o);
				}, [
					() => cg(t.preflight.mem_available_mib),
					() => cg(t.preflight.mem_total_mib),
					() => cg(t.preflight.swap_free_mib),
					() => cg(t.preflight.free_disk_mib),
					() => t.preflight.board_power_mw == null ? "—" : `${(t.preflight.board_power_mw / 1e3).toFixed(2)} W`
				]), K(e, n);
			}, g = (e) => {
				K(e, _5());
			};
			J(m, (e) => {
				t.preflight ? e(h) : e(g, -1);
			}), P(p);
			var _ = H(p, 2), v = H(z(_), 2), y = (e) => {
				var n = i7(), a = B(n), o = H(z(a), 2), s = z(o), c = V(s, !0), l = H(s, 2), u = (e) => {
					var n = l5(), r = V(n);
					U(() => q(r, `(${t.preflight.worker_python_version ?? ""})`)), K(e, n);
				};
				J(l, (e) => {
					t.preflight.worker_python_version && e(u);
				}), P(o);
				var d = H(o, 4), f = z(d), p = (e) => {
					K(e, e7());
				}, m = (e) => {
					K(e, t7());
				}, h = (e) => {
					K(e, n7());
				};
				J(f, (e) => {
					W(r).cuda_available ? e(p) : W(r).mlx_lm_found ? e(m, 1) : e(h, -1);
				}), P(d);
				var g = H(d, 4), _ = z(g), v = V(_), y = H(_, 2), b = V(y);
				P(g);
				var x = H(g, 4), S = z(x), C = V(S, !0), w = H(S, 2), T = (e) => {
					var n = l5(), r = V(n);
					U(() => q(r, `(${t.preflight.mesh_llm_version ?? ""})`)), K(e, n);
				};
				J(w, (e) => {
					t.preflight.mesh_llm_version && e(T);
				});
				var E = H(w, 2), D = (e) => {
					var n = l5(), r = V(n);
					U(() => q(r, `· ${t.preflight.jq_version ?? ""}`)), K(e, n);
				};
				J(E, (e) => {
					t.preflight.jq_version && e(D);
				}), P(x), P(a);
				var O = H(a, 2);
				em(O, 21, () => W(i), (e) => e.name, (e, t) => {
					var n = r7(), r = V(n);
					U(() => {
						Y(n, 1, sp(["pill", W(t).ok ? "good" : "warn"]), "svelte-1o18m09"), q(r, `${W(t).name ?? ""}: ${W(t).ok ? "ok" : "missing"}`);
					}), K(e, n);
				}), P(O), U(() => {
					q(c, W(r).resolved_python), Y(_, 1, sp(["pill", t.preflight.llama_quantize_found ? "good" : "neutral"]), "svelte-1o18m09"), q(v, `llama-quantize: ${t.preflight.llama_quantize_found ? "OK" : "missing"}`), Y(y, 1, sp(["pill", t.preflight.skippy_quantize_found ? "good" : "neutral"]), "svelte-1o18m09"), q(b, `skippy-quantize: ${t.preflight.skippy_quantize_found ? "OK" : "missing"}`), q(C, t.preflight.resolved_mesh_llm_bin);
				}), K(e, n);
			}, b = (e) => {
				K(e, a7());
			};
			J(v, (e) => {
				t.preflight && W(r) ? e(y) : e(b, -1);
			}), P(_), P(c), P(a), G("click", s, function(...e) {
				t.onClose?.apply(this, e);
			}), K(e, a), ft();
		})(e, {
			get status() {
				return W(d);
			},
			get preflight() {
				return W(f);
			},
			onClose: () => L(a, !1)
		});
	};
	J(fn, (e) => {
		W(a) && e(pn);
	});
	var mn = H(fn, 2);
	(function(e, t) {
		dt(t, !0), am(e, px);
		let n = lh(t, "busyOp", 3, null), r = /* @__PURE__ */ F(() => t.status ? og(t.status.supervisor).needsGrant : !1), i = /* @__PURE__ */ F(() => t.preflight?.worker_deps.missing_deps ?? []), a = /* @__PURE__ */ F(() => t.preflight !== null && !t.preflight.worker_deps.ready_to_train), o = /* @__PURE__ */ F(() => t.preflight !== null && t.preflight.gpus.length === 0), s = /* @__PURE__ */ F(() => t.status?.plugin_name ?? "mesh-distill"), c = "allow_inference_observation = true", l = /* @__PURE__ */ F(() => `[[plugin]]
name = "${W(s)}"
${c}`);
		var u = gf(), d = B(u), f = (e) => {
			var u = fx(), d = H(z(u), 2), f = z(d), p = (e) => {
				var n = ix(), r = z(n), i = H(z(r), 2), a = H(z(i), 3);
				a.textContent = "allow_inference_observation = true";
				var o = V(H(a, 4), !0);
				pe(), P(i);
				var u = V(H(i, 2), !0);
				P(r);
				var d = H(r, 2), f = z(d), p = H(f, 2);
				P(d), P(n), U(() => {
					q(o, W(s)), q(u, W(l));
				}), G("click", f, () => t.onCopy("Observation setting", c)), G("click", p, () => t.onCopy("Full TOML stanza", W(l))), K(e, n);
			};
			J(f, (e) => {
				W(r) && e(p);
			});
			var m = H(f, 2), h = (e) => {
				var r = dx(), s = z(r), c = z(s), l = V(c, !0), u = H(c, 2), d = z(u), f = (e) => {
					var t = ox(), n = H(B(t)), r = (e) => {
						var t = ax(), n = B(t);
						n.nodeValue = " (missing packages: ";
						var r = V(H(n), !0);
						pe(), U((e) => q(r, e), [() => W(i).join(", ") || "training dependencies"]), K(e, t);
					};
					J(n, (e) => {
						W(a) && e(r);
					}), pe(), K(e, t);
				}, p = (e) => {
					var t = sx(), n = V(H(B(t)), !0);
					pe(), U((e) => q(n, e), [() => W(i).join(", ") || "training dependencies"]), K(e, t);
				};
				J(d, (e) => {
					W(o) ? e(f) : e(p, -1);
				}), P(u);
				var m = H(u, 2), h = (e) => {
					var t = cx();
					t.textContent = "mesh-distill setup-worker", K(e, t);
				};
				J(m, (e) => {
					W(a) && e(h);
				}), P(s);
				var g = H(s, 2), _ = (e) => {
					var r = ux(), i = z(r), a = (e) => {
						var r = lx(), i = V(r, !0);
						U(() => {
							Z(r, "disabled", n() !== null), q(i, n() === "Setup worker" ? "Installing worker…" : "Run Setup Worker");
						}), G("click", r, function(...e) {
							t.onSetupWorker?.apply(this, e);
						}), K(e, r);
					};
					J(i, (e) => {
						t.onSetupWorker && e(a);
					});
					var o = H(i, 2);
					P(r), G("click", o, () => t.onCopy("Setup command", "mesh-distill setup-worker")), K(e, r);
				};
				J(g, (e) => {
					W(a) && e(_);
				}), P(r), U(() => q(l, W(o) ? "No local CUDA or Apple Silicon GPU detected (CPU-only workstation)" : "Install isolated Python training worker")), K(e, r);
			};
			J(m, (e) => {
				(W(a) || W(o)) && e(h);
			}), P(d), P(u), K(e, u);
		};
		J(d, (e) => {
			(W(r) || W(a) || W(o)) && e(f);
		}), K(e, u), ft();
	})(mn, {
		get status() {
			return W(d);
		},
		get preflight() {
			return W(f);
		},
		get busyOp() {
			return W(l);
		},
		onCopy: lt,
		onSetupWorker: de
	});
	var hn = H(mn, 2);
	{
		let e = /* @__PURE__ */ F(() => W(f) !== null && !W(f).worker_deps.ready_to_train);
		(function(e, t) {
			dt(t, !0), am(e, f7);
			let n = lh(t, "hideSetupWorker", 3, !1), r = /* @__PURE__ */ I(!1), i = /* @__PURE__ */ I(!1), a = /* @__PURE__ */ F(() => (t.guide?.recommended_next_steps ?? []).filter((e) => !(n() && e.tool === "setup_worker"))), o = /* @__PURE__ */ F(() => W(a)[0] ?? null), s = /* @__PURE__ */ F(() => W(a).slice(1));
			function c(e) {
				switch (e) {
					case "setup_worker": return "Run Worker Setup";
					case "distill":
					case "prepare":
					case "ingest_dataset":
					case "discover_paths": return "Open Distill & Data";
					case "compare":
					case "grade":
					case "list_reports": return "Open Evaluate & Gate";
					case "test_endpoint":
					case "promote":
					case "stage_hf_model":
					case "stage_hf_dataset": return "Open Model Slot";
					case "job_logs":
					case "job_status":
					case "run_job":
					case "promote_job": return "Open Job";
					default: return "Go";
				}
			}
			var l = gf(), u = B(l), d = (e) => {
				var n = d7(), a = z(n), l = z(a), u = H(z(l), 2), d = V(u, !0), f = V(H(u, 2), !0);
				P(l);
				var p = V(H(l, 2), !0);
				P(a);
				var m = H(a, 2), h = z(m), g = V(h, !0), _ = H(h, 2), v = (e) => {
					var t = c7(), n = V(t, !0);
					U(() => {
						Q(t, "aria-expanded", W(i)), q(n, W(i) ? "Fewer" : `+${W(s).length} More`);
					}), G("click", t, () => L(i, !W(i))), K(e, t);
				};
				J(_, (e) => {
					W(s).length > 0 && e(v);
				});
				var y = H(_, 2);
				P(m);
				var b = H(m, 2), x = (e) => {
					var n = u7();
					em(n, 21, () => W(s), (e) => e.tool + ":" + e.action, (e, n) => {
						var r = l7(), i = z(r), a = z(i), o = V(a, !0), s = H(a, 2), l = V(s, !0), u = V(H(s, 2), !0);
						P(i);
						var d = H(i, 2), f = V(d, !0);
						P(r), U((e) => {
							q(o, W(n).action), q(l, W(n).tool), q(u, W(n).reason), Z(d, "disabled", t.busyOp !== null), q(f, e);
						}, [() => c(W(n).tool)]), G("click", d, () => t.onJumpToStep(W(n))), K(e, r);
					}), P(n), K(e, n);
				};
				J(b, (e) => {
					W(i) && W(s).length > 0 && e(x);
				}), P(n), U((e) => {
					q(d, W(o).action), q(f, W(o).tool), q(p, W(o).reason), Z(h, "disabled", t.busyOp !== null), q(g, e);
				}, [() => c(W(o).tool)]), G("click", h, () => t.onJumpToStep(W(o))), G("click", y, () => L(r, !0)), K(e, n);
			};
			J(u, (e) => {
				W(o) && !W(r) && e(d);
			}), K(e, l), ft();
		})(hn, {
			get guide() {
				return W(te);
			},
			get busyOp() {
				return W(l);
			},
			get hideSetupWorker() {
				return W(e);
			},
			onJumpToStep: function(e) {
				let t = typeof e.suggested_args.job_id == "string" ? e.suggested_args.job_id : null;
				switch (e.tool) {
					case "setup_worker":
						de();
						break;
					case "distill":
					case "prepare":
					case "ingest_dataset":
					case "discover_paths":
						L(r, "distill");
						break;
					case "compare":
					case "grade":
					case "list_reports":
						s("advanced"), L(r, "evaluate");
						break;
					case "test_endpoint":
					case "promote":
					case "stage_hf_model":
					case "stage_hf_dataset":
						s("advanced"), L(r, "slot");
						break;
					case "job_logs":
					case "job_status":
					case "run_job":
					case "promote_job":
						L(r, "jobs"), t && (L(v, R(t)), me(t, W(b)));
						break;
					default: le(!0, !1);
				}
			}
		});
	}
	var gn = H(hn, 2), _n = z(gn), er = V(_n), tr = H(_n, 2), nr = (e) => {
		var t = m7();
		U(() => {
			Y(t, 1, sp(["tab", W(r) === "evaluate" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "evaluate" ? "page" : void 0);
		}), G("click", t, () => L(r, "evaluate")), K(e, t);
	};
	J(tr, (e) => {
		W(n) === "advanced" && e(nr);
	});
	var rr = H(tr, 2), ir = V(rr, !0), ar = H(rr, 2), or = (e) => {
		var t = h7();
		U(() => {
			Y(t, 1, sp(["tab", W(r) === "slot" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "slot" ? "page" : void 0);
		}), G("click", t, () => L(r, "slot")), K(e, t);
	};
	J(ar, (e) => {
		W(n) === "advanced" && e(or);
	}), P(gn);
	var sr = H(gn, 2), cr = (e) => {
		var t = _7(), n = z(t), r = z(n), i = V(r, !0), a = H(r, 2), o = (e) => {
			var t = g7(), n = V(t, !0);
			U(() => q(n, W(c).detail)), K(e, t);
		};
		J(a, (e) => {
			W(c).detail && e(o);
		}), P(n);
		var s = H(n, 2);
		P(t), U(() => {
			Y(t, 1, `alert ${W(c).tone ?? ""}`, "svelte-1qah6rb"), Q(t, "role", W(c).tone === "bad" ? "alert" : "status"), q(i, W(c).title);
		}), G("click", s, () => L(c, null)), K(e, t);
	};
	J(sr, (e) => {
		W(c) && e(cr);
	});
	var lr = H(sr, 2), ur = (e) => {
		var t = i9(), a = B(t), c = (e) => {
			var t = r9(), n = B(t), i = z(n), a = H(z(i), 2), c = (e) => {
				var t = e9(), n = B(t), r = V(n, !0), i = H(n, 2), a = V(i, !0);
				U((e) => {
					q(r, e), Y(i, 1, sp(["pill", W(_).active_sha256_verified ? "good" : "warn"]), "svelte-1qah6rb"), q(a, W(_).active_sha256_verified ? "Verified" : "Unverified");
				}, [() => u_(W(_).active_gguf)]), K(e, t);
			}, u = (e) => {
				K(e, t9());
			};
			J(a, (e) => {
				W(_).has_active ? e(c) : e(u, -1);
			}), P(i);
			var d = H(i, 2), f = z(d), p = V(f, !0), m = H(f, 2), h = (e) => {
				var t = n9();
				U(() => Z(t, "disabled", W(l) !== null)), G("click", t, st), K(e, t);
			};
			J(m, (e) => {
				W(_).rollback_available && e(h);
			});
			var g = H(m, 2);
			P(d), P(n);
			var v = H(n, 2), y = (e) => {
				mb(e, {
					get slot() {
						return W(_);
					},
					get busyOp() {
						return W(l);
					},
					get probeResult() {
						return W(ee);
					},
					onTestEndpoint: ct
				});
			};
			J(v, (e) => {
				W(o) && e(y);
			}), U(() => {
				Q(f, "aria-expanded", W(o)), q(p, W(o) ? "Hide Test" : "Test Model");
			}), G("click", f, () => L(o, !W(o))), G("click", g, () => {
				s("advanced"), L(r, "slot");
			}), K(e, t);
		};
		J(a, (e) => {
			W(n) === "simple" && W(_) && e(c);
		}), function(e, t) {
			dt(t, !0), am(e, ab);
			let n = /* @__PURE__ */ F(() => t.jobs.find((e) => e.id === t.selectedJobId) ?? null), r = /* @__PURE__ */ I(!1), i = /* @__PURE__ */ I(null), a = /* @__PURE__ */ I("all"), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I(R([])), c = /* @__PURE__ */ I(R({})), l = /* @__PURE__ */ I(R({})), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ F(() => W(s).filter((e) => t.jobs.some((t) => t.id === e)));
			async function f(e) {
				let n = W(d);
				if (n.includes(e)) {
					L(s, R(n.filter((t) => t !== e))), u.set(e, (u.get(e) ?? 0) + 1);
					let { [e]: t, ...r } = W(l);
					L(l, R(r));
					return;
				}
				if (n.length >= 4) return;
				L(s, R([...n, e]));
				let r = (u.get(e) ?? 0) + 1;
				u.set(e, r);
				let { [e]: i, ...a } = W(l);
				if (L(l, R(a)), t.onFetchJobLogs) {
					let n = await t.onFetchJobLogs(e);
					if (u.get(e) !== r || !W(d).includes(e)) return;
					n ? L(c, R({
						...W(c),
						[e]: dg(n.worker_log_tail)
					})) : L(l, R({
						...W(l),
						[e]: "Failed to load worker logs for comparison."
					}));
				}
			}
			let p = /* @__PURE__ */ F(() => {
				let e = [];
				for (let n of W(d)) {
					let r = t.jobs.find((e) => e.id === n);
					r && e.push({
						jobId: n,
						recipe: ig(r.spec),
						points: W(c)[n] ?? [],
						error: W(l)[n] ?? null
					});
				}
				return e;
			});
			function m(e) {
				return e === "planned" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
			}
			function h(e) {
				return e === "preempted" || e === "failed" || e === "rejected_by_gate" || e === "cancelled";
			}
			let g = /* @__PURE__ */ F(() => ({
				all: t.jobs.length,
				active: t.jobs.filter((e) => m(e.phase)).length,
				succeeded: t.jobs.filter((e) => e.phase === "succeeded").length,
				attention: t.jobs.filter((e) => h(e.phase)).length
			})), _ = /* @__PURE__ */ F(() => {
				let e = W(o).trim().toLowerCase();
				return t.jobs.filter((t) => W(a) === "active" && !m(t.phase) || W(a) === "succeeded" && t.phase !== "succeeded" || W(a) === "attention" && !h(t.phase) ? !1 : !e || t.id.toLowerCase().includes(e) || t.spec.base_model.toLowerCase().includes(e) || ig(t.spec).toLowerCase().includes(e) || (t.last_detail ?? "").toLowerCase().includes(e));
			});
			function v(e) {
				e.spec.post_train?.promote ? t.onPromoteJob({ job_id: e.id }) : (t.selectedJobId !== e.id && t.onSelectJob(e.id), L(r, !0));
			}
			var y = ib(), b = B(y), x = z(b), S = (e) => {
				K(e, u6());
			}, C = (e) => {
				K(e, d6());
			}, w = (e) => {
				var n = l6(), s = B(n), c = (e) => {
					var t = f6(), n = z(t), r = z(n), i = V(r), s = H(r, 2), c = V(s), l = H(s, 2), u = V(l), d = H(l, 2), f = V(d);
					P(n);
					var p = H(n, 2);
					X(p), P(t), U(() => {
						Y(r, 1, sp(["chip", W(a) === "all" && "active"]), "svelte-66ywof"), Q(r, "aria-pressed", W(a) === "all"), q(i, `All (${W(g).all ?? ""})`), Y(s, 1, sp(["chip", W(a) === "active" && "active"]), "svelte-66ywof"), Q(s, "aria-pressed", W(a) === "active"), q(c, `Active (${W(g).active ?? ""})`), Y(l, 1, sp(["chip", W(a) === "succeeded" && "active"]), "svelte-66ywof"), Q(l, "aria-pressed", W(a) === "succeeded"), q(u, `Succeeded (${W(g).succeeded ?? ""})`), Y(d, 1, sp(["chip", W(a) === "attention" && "active"]), "svelte-66ywof"), Q(d, "aria-pressed", W(a) === "attention"), q(f, `Needs Attention (${W(g).attention ?? ""})`);
					}), G("click", r, () => L(a, "all")), G("click", s, () => L(a, "active")), G("click", l, () => L(a, "succeeded")), G("click", d, () => L(a, "attention")), $(p, () => W(o), (e) => L(o, e)), K(e, t);
				}, l = /* @__PURE__ */ F(() => t.jobs.length > 1 || W(a) !== "all" || W(o).trim().length > 0);
				J(s, (e) => {
					W(l) && e(c);
				});
				var u = H(s, 2), p = (e) => {
					var t = p6(), n = H(z(t), 2);
					P(t), G("click", n, () => {
						L(a, "all"), L(o, "");
					}), K(e, t);
				}, m = (e) => {
					var n = rb(), a = z(n), o = H(z(a));
					em(o, 21, () => W(_), (e) => e.id, (e, n) => {
						var a = nb(), o = z(a), s = z(o), c = V(s, !0), l = H(s, 2), u = (e) => {
							var t = m6(), r = V(t, !0);
							U(() => q(r, W(n).last_detail)), K(e, t);
						};
						J(l, (e) => {
							W(n).last_detail && e(u);
						});
						var p = H(l, 2), m = (e) => {
							var t = m6(), r = V(t);
							U(() => q(r, `Preempted ${W(n).preempt_count ?? ""}×`)), K(e, t);
						};
						J(p, (e) => {
							W(n).preempt_count > 0 && e(m);
						}), P(o);
						var h = H(o), g = z(h), _ = V(g, !0), y = V(H(g, 2));
						P(h);
						var b = H(h), x = z(b), S = V(x, !0);
						P(b);
						var C = H(b), w = z(C);
						{
							let e = /* @__PURE__ */ F(() => ag(W(n).progress));
							i6(w, () => W(n), () => W(e));
						}
						P(C);
						var T = H(C), E = z(T), D = (e) => {
							var r = h6(), i = V(r, !0);
							U(() => {
								Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Run job" ? "Starting…" : W(n).phase === "preempted" ? "Resume" : "Run");
							}), G("click", r, () => t.onRunJob(W(n).id)), K(e, r);
						}, O = /* @__PURE__ */ F(() => eg(W(n).phase));
						J(E, (e) => {
							W(O) && e(D);
						});
						var k = H(E, 2), ee = (e) => {
							var r = g6(), i = V(r, !0);
							U(() => {
								Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Cancel job" ? "Cancelling…" : "Cancel");
							}), G("click", r, () => t.onCancelJob(W(n).id)), K(e, r);
						}, A = /* @__PURE__ */ F(() => tg(W(n).phase));
						J(k, (e) => {
							W(A) && e(ee);
						});
						var te = H(k, 2), ne = (e) => {
							var r = h6(), i = V(r, !0);
							U(() => {
								Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Promote job" ? "Promoting…" : "Promote");
							}), G("click", r, () => v(W(n))), K(e, r);
						}, re = /* @__PURE__ */ F(() => ng(W(n).phase));
						J(te, (e) => {
							W(re) && e(ne);
						});
						var ie = H(te, 2), ae = V(ie, !0), oe = H(ie, 2), j = (e) => {
							var t = _6(), r = V(t, !0);
							U((e, n, i, a) => {
								Y(t, 1, e, "svelte-66ywof"), Q(t, "aria-pressed", n), Z(t, "disabled", i), q(r, a);
							}, [
								() => sp(["btn", W(d).includes(W(n).id) && "active-cmp"]),
								() => W(d).includes(W(n).id),
								() => !W(d).includes(W(n).id) && W(d).length >= 4,
								() => W(d).includes(W(n).id) ? "Comparing" : "Compare"
							]), G("click", t, () => void f(W(n).id)), K(e, t);
						};
						J(oe, (e) => {
							t.jobs.length > 1 && t.onFetchJobLogs && e(j);
						});
						var se = H(oe, 2), M = (e) => {
							var r = gf(), a = B(r), o = (e) => {
								var r = eb(), a = B(r), o = V(a, !0), s = H(a, 2);
								U(() => {
									Z(a, "disabled", t.busyOp !== null), q(o, t.busyJobId === W(n).id && t.busyOp === "Delete job" ? "Deleting…" : "Confirm Delete"), Z(s, "disabled", t.busyOp !== null);
								}), G("click", a, () => {
									L(i, null), t.onDeleteJob(W(n).id);
								}), G("click", s, () => L(i, null)), K(e, r);
							}, s = (e) => {
								var r = tb();
								U(() => Z(r, "disabled", t.busyOp !== null)), G("click", r, () => L(i, R(W(n).id))), K(e, r);
							};
							J(a, (e) => {
								W(i) === W(n).id ? e(o) : e(s, -1);
							}), K(e, r);
						}, ce = /* @__PURE__ */ F(() => rg(W(n).phase));
						J(se, (e) => {
							W(ce) && e(M);
						}), P(T), P(a), U((e, r, i) => {
							Y(a, 1, sp(t.selectedJobId === W(n).id ? "selected" : ""), "svelte-66ywof"), Q(s, "aria-expanded", t.selectedJobId === W(n).id), q(c, W(n).id), q(_, W(n).spec.base_model), q(y, `${e ?? ""} · ${W(n).spec.quant_type ?? ""}`), Y(x, 1, `pill ${r ?? ""}`, "svelte-66ywof"), q(S, i), q(ae, t.selectedJobId === W(n).id ? "Hide Inspector" : "Inspect");
						}, [
							() => ig(W(n).spec),
							() => _h(W(n).phase),
							() => gh(W(n).phase)
						]), G("click", s, () => {
							L(r, !1), t.onSelectJob(W(n).id);
						}), G("click", ie, () => {
							L(r, !1), t.onSelectJob(W(n).id);
						}), K(e, a);
					}), P(o), P(a), P(n), K(e, n);
				};
				J(u, (e) => {
					W(_).length === 0 ? e(p) : e(m, -1);
				}), K(e, n);
			};
			J(x, (e) => {
				t.loading && t.jobs.length === 0 ? e(S) : t.jobs.length === 0 ? e(C, 1) : e(w, -1);
			}), P(b);
			var T = H(b, 2), E = (e) => {
				(function(e, t) {
					dt(t, !0), am(e, r6);
					let n = [
						{
							stroke: "var(--md-accent)",
							dash: ""
						},
						{
							stroke: "var(--md-good)",
							dash: "6 3"
						},
						{
							stroke: "var(--md-warn)",
							dash: "2 3"
						},
						{
							stroke: "var(--md-bad)",
							dash: "8 3 2 3"
						}
					], r = /* @__PURE__ */ F(() => {
						let e = t.series.filter((e) => e.points.length > 0);
						if (e.length === 0) return null;
						let r = e.flatMap((e) => e.points), i = Math.min(...r), a = Math.max(...r), o = a - i || 1;
						return {
							min: i,
							max: a,
							lines: e.map((e, t) => {
								let r = n[t % n.length], a = e.points.map((t, n) => {
									let r = e.points.length === 1 ? 210 : 10 + n / (e.points.length - 1) * 400, a = 94 - (t - i) / o * 84;
									return {
										x: r,
										y: a,
										pair: `${r.toFixed(1)},${a.toFixed(1)}`
									};
								});
								return {
									jobId: e.jobId,
									recipe: e.recipe,
									count: e.points.length,
									first: e.points[0],
									last: e.points[e.points.length - 1],
									min: Math.min(...e.points),
									stroke: r.stroke,
									dash: r.dash,
									polyline: a.map((e) => e.pair).join(" "),
									singlePoint: a.length === 1 ? a[0] : null
								};
							})
						};
					}), i = /* @__PURE__ */ F(() => t.series.filter((e) => e.points.length === 0));
					var a = gf(), o = B(a), s = (e) => {
						var n = n6(), a = z(n), o = z(a), s = z(o), c = V(s), l = H(s, 2), u = (e) => {
							var t = d3(), n = V(t);
							U((e, t) => q(n, `Shared Y scale: ${e ?? ""} – ${t ?? ""} (normalized step progress)`), [() => W(r).min.toFixed(4), () => W(r).max.toFixed(4)]), K(e, t);
						}, d = (e) => {
							K(e, f3());
						};
						J(l, (e) => {
							W(r) ? e(u) : e(d, -1);
						}), P(o);
						var f = H(o, 2), p = (e) => {
							var n = p3();
							G("click", n, function(...e) {
								t.onClear?.apply(this, e);
							}), K(e, n);
						};
						J(f, (e) => {
							t.onClear && e(p);
						}), P(a);
						var m = H(a, 2), h = (e) => {
							var t = _3(), n = B(t);
							Q(n, "viewBox", "0 0 420 104"), em(n, 21, () => W(r).lines, (e) => e.jobId, (e, t) => {
								var n = gf(), r = B(n), i = (e) => {
									var n = m3();
									U((e, r) => {
										Q(n, "cx", e), Q(n, "cy", r), Q(n, "fill", W(t).stroke);
									}, [() => W(t).singlePoint.x.toFixed(1), () => W(t).singlePoint.y.toFixed(1)]), K(e, n);
								}, a = (e) => {
									var n = h3();
									U(() => {
										Q(n, "points", W(t).polyline), Q(n, "stroke", W(t).stroke), Q(n, "stroke-dasharray", W(t).dash || void 0);
									}), K(e, n);
								};
								J(r, (e) => {
									W(t).singlePoint ? e(i) : e(a, -1);
								}), K(e, n);
							}), P(n);
							var i = H(n, 2);
							em(i, 21, () => W(r).lines, (e) => e.jobId, (e, t) => {
								var n = g3(), r = z(n);
								let i;
								var a = H(r, 2), o = V(a, !0), s = H(a, 2), c = V(s), l = H(s, 2), u = z(l), d = H(u), f = V(d, !0), p = H(d);
								P(l), P(n), U((e, n, a) => {
									i = sm(r, "", i, { background: W(t).stroke }), q(o, W(t).jobId), q(c, `(${W(t).recipe ?? ""} · ${W(t).count ?? ""} pts)`), q(u, `${e ?? ""} → `), q(f, n), q(p, ` (min
              ${a ?? ""})`);
								}, [
									() => W(t).first.toFixed(4),
									() => W(t).last.toFixed(4),
									() => W(t).min.toFixed(4)
								]), K(e, n);
							}), P(i), U((e) => Q(n, "aria-label", `Overlaid training loss curves for ${e ?? ""}`), [() => W(r).lines.map((e) => e.jobId).join(", ")]), K(e, t);
						};
						J(m, (e) => {
							W(r) && e(h);
						});
						var g = H(m, 2), _ = (e) => {
							var t = t6();
							em(t, 21, () => W(i), (e) => e.jobId, (e, t) => {
								var n = e6(), r = z(n), i = V(r, !0), a = H(r, 2), o = V(a), s = H(a, 2), c = V(s, !0);
								P(n), U(() => {
									q(i, W(t).jobId), q(o, `(${W(t).recipe ?? ""})`), Y(s, 1, sp(W(t).error ? "err" : "muted"), "svelte-2vyu8m"), q(c, W(t).error ?? "No logged loss points yet");
								}), K(e, n);
							}), P(t), K(e, t);
						};
						J(g, (e) => {
							W(i).length > 0 && e(_);
						}), P(n), U(() => q(c, `Multi-Run Loss Overlay (${(W(r) ? W(r).lines.length : 0) ?? ""} runs)`)), K(e, n);
					};
					J(o, (e) => {
						(W(r) || W(i).length > 0) && e(s);
					}), K(e, a), ft();
				})(e, {
					get series() {
						return W(p);
					},
					onClear: () => L(s, R([]))
				});
			};
			J(T, (e) => {
				W(p).length > 0 && e(E);
			});
			var D = H(T, 2), O = (e) => {
				var i = gf();
				(function(e, t, n) {
					M && fe();
					var r = new ap(e), i = !mt();
					as(() => {
						var e = t();
						e !== e && (e = op), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
					});
				})(B(i), () => W(n).id, (e) => {
					(function(e, t) {
						dt(t, !0), am(e, u3);
						let n = [
							{
								id: "planned",
								label: "Planned"
							},
							{
								id: "running_sft",
								label: "SFT"
							},
							{
								id: "running_dpo",
								label: "DPO"
							},
							{
								id: "exporting_gguf",
								label: "Export"
							},
							{
								id: "evaluating_gate",
								label: "Gate"
							},
							{
								id: "succeeded",
								label: "Succeeded"
							}
						], r = lh(t, "showPromoteForm", 15, !1), i = /* @__PURE__ */ I(""), a = /* @__PURE__ */ I(null), o = /* @__PURE__ */ I(!0), s = /* @__PURE__ */ I(!1), c = /* @__PURE__ */ I(""), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ F(() => {
							var e;
							return W(a)?.jobId === t.job.id ? W(a).enabled : (e = t.job.phase) === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
						});
						es(() => {
							if (!W(d) || !t.onRefreshLogs) return;
							let e = setInterval(() => {
								document.hidden || t.onRefreshLogs();
							}, 1500);
							return () => clearInterval(e);
						});
						let f = /* @__PURE__ */ F(() => n.findIndex((e) => e.id === t.job.phase)), p = /* @__PURE__ */ F(() => t.jobLogs ? dg(t.jobLogs.worker_log_tail) : []), m = /* @__PURE__ */ F(() => {
							let e = t.jobLogs?.worker_log_tail ?? [], n = W(i).trim().toLowerCase();
							return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
						});
						function h(e) {
							let t = W(m).length, n = W(m).at(-1);
							W(o) && t > 0 && n !== void 0 && (e.scrollTop = e.scrollHeight);
						}
						let g = /* @__PURE__ */ F(() => {
							let e = t.jobLogs?.eval_server_log_tail ?? [], n = W(i).trim().toLowerCase();
							return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
						});
						function _() {
							let e = W(c).trim(), n = W(l).trim(), r = W(u).trim();
							t.onPromoteJob({
								job_id: t.job.id,
								...e ? { base_report_path: e } : {},
								...n ? { tuned_report_path: n } : {},
								...r ? { slot_dir: r } : {}
							});
						}
						var v = l3(), y = z(v), b = z(y), x = z(b), S = V(x), C = H(x, 2), w = H(z(C)), T = V(w, !0), E = H(w, 2), D = (e) => {
							var n = i4(), r = V(H(B(n)), !0);
							U(() => q(r, t.job.promoted_gguf_path)), K(e, n);
						};
						J(E, (e) => {
							t.job.promoted_gguf_path && e(D);
						}), P(C), P(b);
						var O = H(b, 2), k = z(O), ee = V(k, !0), A = H(k, 2), te = H(A, 2), ne = (e) => {
							var n = a4();
							G("click", n, () => t.onOpenInGate(t.job)), K(e, n);
						}, re = /* @__PURE__ */ F(() => t.onOpenInGate && ng(t.job.phase));
						J(te, (e) => {
							W(re) && e(ne);
						});
						var ie = H(te, 2), ae = (e) => {
							var t = o4(), n = V(t, !0);
							U(() => q(n, r() ? "Hide Promote Options" : "Promote with Reports…")), G("click", t, () => r(!r())), K(e, t);
						}, oe = /* @__PURE__ */ F(() => ng(t.job.phase));
						J(ie, (e) => {
							W(oe) && e(ae);
						});
						var j = H(ie, 2);
						P(O), P(y);
						var se = H(y, 2), M = z(se);
						em(M, 19, () => n, (e) => e.id, (e, t, n) => {
							var r = s4(), i = V(r, !0);
							U(() => {
								Y(r, 1, sp([
									"step",
									W(f) === W(n) && "current",
									W(f) > W(n) && "done"
								]), "svelte-7itlk8"), Q(r, "aria-current", W(f) === W(n) ? "step" : void 0), q(i, W(t).label);
							}), K(e, r);
						});
						var ce = H(M, 2), le = (e) => {
							var n = c4(), r = V(n, !0);
							U((e) => q(r, e), [() => gh(t.job.phase)]), K(e, n);
						};
						J(ce, (e) => {
							W(f) === -1 && e(le);
						}), P(se);
						var ue = H(se, 2), N = (e) => {
							var n = m4(), r = H(z(n), 2), i = H(z(r), 2), a = z(i), o = V(a, !0), s = H(a, 2), c = (e) => {
								var n = l4(), r = V(H(z(n)), !0);
								P(n), U(() => q(r, t.job.spec.base_model_revision)), K(e, n);
							};
							J(s, (e) => {
								t.job.spec.base_model_revision && e(c);
							}), P(i);
							var l = H(i, 4), u = z(l), d = V(u, !0), f = V(H(u, 2), !0);
							P(l);
							var p = H(l, 4), m = V(p), h = H(p, 2), g = (e) => {
								var n = u4(), r = B(n), i = V(r, !0), a = V(H(r, 2));
								U((e, n) => {
									q(i, e), q(a, `beta=${t.job.spec.dpo_beta ?? ""}, lr=${n ?? ""}, epochs=${t.job.spec.dpo_epochs ?? ""}`);
								}, [() => ig(t.job.spec) === "orpo-lora" ? "ORPO Params" : "DPO Params", () => ig(t.job.spec) === "orpo-lora" ? t.job.spec.learning_rate : t.job.spec.dpo_learning_rate]), K(e, n);
							}, _ = /* @__PURE__ */ F(() => ig(t.job.spec) === "sft-dpo-lora" || ig(t.job.spec) === "orpo-lora");
							J(h, (e) => {
								W(_) && e(g);
							});
							var v = H(h, 2), y = (e) => {
								var n = d4(), r = V(H(B(n), 2), !0);
								U((e) => q(r, e), [() => [
									t.job.spec.packing ? "packing" : null,
									t.job.spec.use_liger_kernel ? "liger-kernel" : null,
									t.job.spec.allow_cpu_fallback ? "cpu-fallback" : null
								].filter(Boolean).join(" · ")]), K(e, n);
							};
							J(v, (e) => {
								(t.job.spec.packing || t.job.spec.use_liger_kernel || t.job.spec.allow_cpu_fallback) && e(y);
							});
							var b = H(v, 4), x = z(b), S = H(x), C = (e) => {
								var n = hf();
								U(() => q(n, `· Checkpoint every ${t.job.spec.checkpoint_interval_steps ?? ""} steps`)), K(e, n);
							};
							J(S, (e) => {
								t.job.spec.checkpoint_interval_steps && e(C);
							});
							var w = H(S, 2), T = (e) => {
								var n = hf();
								U(() => q(n, `· Max wall ${t.job.spec.max_wall_secs ?? ""} s`)), K(e, n);
							};
							J(w, (e) => {
								t.job.spec.max_wall_secs && e(T);
							}), P(b);
							var E = H(b, 4), D = V(E), O = H(E, 4), k = V(z(O), !0);
							P(O);
							var ee = H(O, 2), A = (e) => {
								var n = f4(), r = H(B(n), 2), i = V(z(r), !0);
								P(r), U(() => q(i, t.job.spec.train_dpo_path)), K(e, n);
							};
							J(ee, (e) => {
								t.job.spec.train_dpo_path && e(A);
							});
							var te = H(ee, 2), ne = (e) => {
								var n = p4(), r = V(H(B(n), 2), !0);
								U(() => q(r, t.job.last_detail)), K(e, n);
							};
							J(te, (e) => {
								t.job.last_detail && e(ne);
							}), P(r), P(n), U((e, n, r) => {
								q(o, t.job.spec.base_model), q(d, e), q(f, t.job.spec.quant_type), q(m, `r=${t.job.spec.lora_r ?? ""}, alpha=${t.job.spec.lora_alpha ?? ""}, max_seq_len=${t.job.spec.max_seq_len ?? ""},
          lr=${t.job.spec.learning_rate ?? ""}, sft_epochs=${t.job.spec.sft_epochs ?? ""}`), q(x, `Preemptions: ${t.job.preempt_count ?? ""} `), q(D, `Created ${n ?? ""} · Updated ${r ?? ""}`), q(k, t.job.spec.train_sft_path);
							}, [
								() => ig(t.job.spec),
								() => lg(t.job.created_at_unix_secs),
								() => lg(t.job.updated_at_unix_secs)
							]), K(e, n);
						};
						J(ue, (e) => {
							W(s) && e(N);
						});
						var de = H(ue, 2), fe = (e) => {
							var n = h4(), r = H(z(n), 4), i = z(r), a = H(z(i));
							X(a), P(i);
							var o = H(i, 2), s = H(z(o));
							X(s), P(o);
							var d = H(o, 2), f = H(z(d));
							X(f), P(d), P(r);
							var p = V(H(r, 2));
							P(n), U(() => Z(p, "disabled", t.busyOp !== null)), $(a, () => W(c), (e) => L(c, e)), $(s, () => W(l), (e) => L(l, e)), $(f, () => W(u), (e) => L(u, e)), G("click", p, _), K(e, n);
						}, pe = /* @__PURE__ */ F(() => r() && ng(t.job.phase));
						J(de, (e) => {
							W(pe) && e(fe);
						});
						var me = H(de, 2), he = (e) => {
							var n = n3(), r = z(n), i = H(z(r), 2), a = V(i, !0);
							P(r);
							var o = H(r, 2), s = H(z(o)), c = V(s, !0), l = H(s, 2), u = (e) => {
								var n = g4(), r = V(H(B(n)), !0);
								U(() => q(r, t.bundleReport.gate_decision)), K(e, n);
							};
							J(l, (e) => {
								t.bundleReport.gate_decision && e(u);
							}), P(o);
							var d = H(o, 2);
							em(d, 21, () => t.bundleReport.checks, (e) => e.name, (e, t) => {
								var n = _4(), r = z(n), i = V(r, !0), a = H(r, 2), o = V(a, !0), s = V(H(a, 2), !0);
								P(n), U(() => {
									Y(r, 1, sp(["pill", W(t).passed ? "good" : "bad"]), "svelte-7itlk8"), q(i, W(t).passed ? "PASS" : "FAIL"), q(o, W(t).name), q(s, W(t).detail);
								}), K(e, n);
							}), P(d);
							var f = H(d, 2), p = (e) => {
								var n = t3();
								em(n, 20, () => t.bundleReport.errors, (e) => e, (e, t) => {
									var n = e3(), r = V(n, !0);
									U(() => q(r, t)), K(e, n);
								}), P(n), K(e, n);
							};
							J(f, (e) => {
								t.bundleReport.errors.length > 0 && e(p);
							}), P(n), U((e) => {
								Y(i, 1, sp(["pill", t.bundleReport.status === "verified" ? "good" : t.bundleReport.status === "incomplete" ? "warn" : "bad"]), "svelte-7itlk8"), q(a, e), q(c, t.bundleReport.manifest_path);
							}, [() => t.bundleReport.status.toUpperCase()]), K(e, n);
						};
						J(me, (e) => {
							t.bundleReport && t.bundleReport.bundle_dir === t.job.spec.output_dir && e(he);
						});
						var ge = H(me, 2), _e = (e) => {
							(function(e, t) {
								dt(t, !0), am(e, r4);
								let n = /* @__PURE__ */ F(() => {
									if (t.points.length === 0) return null;
									let e = Math.min(...t.points), n = Math.max(...t.points), r = n - e || 1, i = t.points.map((n, i) => {
										let a = t.points.length === 1 ? 130 : 6 + i / (t.points.length - 1) * 248, o = 50 - (n - e) / r * 44;
										return `${a.toFixed(1)},${o.toFixed(1)}`;
									});
									return {
										first: t.points[0],
										last: t.points[t.points.length - 1],
										min: e,
										max: n,
										polyline: i.join(" ")
									};
								});
								var r = gf(), i = B(r), a = (e) => {
									var r = n4(), i = z(r), a = z(i), o = V(a), s = H(a, 2), c = z(s), l = H(c), u = V(l, !0), d = H(l);
									P(s), P(i);
									var f = H(i, 2);
									Q(f, "viewBox", "0 0 260 56");
									var p = V(f);
									P(r), U((e, r, i, a, s) => {
										q(o, `Worker Loss (${t.points.length ?? ""} pts)`), q(c, `start ${e ?? ""} → latest `), q(u, r), q(d, ` (min
        ${i ?? ""})`), Q(f, "aria-label", `Training loss sparkline from ${a ?? ""} to ${s ?? ""}`), Q(p, "points", W(n).polyline);
									}, [
										() => W(n).first.toFixed(4),
										() => W(n).last.toFixed(4),
										() => W(n).min.toFixed(4),
										() => W(n).first.toFixed(4),
										() => W(n).last.toFixed(4)
									]), K(e, r);
								};
								J(i, (e) => {
									W(n) && e(a);
								}), K(e, r), ft();
							})(e, { get points() {
								return W(p);
							} });
						};
						J(ge, (e) => {
							W(p).length >= 2 && e(_e);
						});
						var et = H(ge, 2), tt = z(et), nt = H(z(tt));
						X(nt), P(tt);
						var rt = H(tt, 2), it = H(z(rt)), at = z(it);
						at.value = at.__value = 80;
						var ot = H(at);
						ot.value = ot.__value = 200;
						var st = H(ot);
						st.value = st.__value = 500, P(it);
						var ct;
						um(it), P(rt);
						var lt = H(rt, 2), ut = (e) => {
							var n = r3(), r = V(n, !0);
							U(() => {
								Y(n, 1, sp(["btn", W(d) && "primary"]), "svelte-7itlk8"), Q(n, "aria-pressed", W(d)), q(r, W(d) ? "Live Tail: On" : "Live Tail: Paused");
							}), G("click", n, () => L(a, R({
								jobId: t.job.id,
								enabled: !W(d)
							}))), K(e, n);
						};
						J(lt, (e) => {
							t.onRefreshLogs && e(ut);
						});
						var pt = H(lt, 2), mt = V(pt, !0), ht = H(pt, 2), gt = (e) => {
							var n = i3();
							G("click", n, () => t.onCopy("Worker logs", W(m).join("\n"))), K(e, n);
						};
						J(ht, (e) => {
							t.onCopy && W(m).length > 0 && e(gt);
						}), P(et);
						var _t = H(et, 2), en = (e) => {
							var t = a3(), n = V(t, !0);
							(
							// node_modules/svelte/src/internal/client/dom/elements/attachments.js
							function(e, t) {
								var n = void 0, r;
								os(() => {
									n !== (n = t()) && (r &&= (fs(r), null), n && (r = ss(() => {
										rs(() => n(e));
									})));
								});
							})(t, () => h), U((e) => q(n, e), [() => W(m).join("\n")]), K(e, t);
						}, tn = (e) => {
							var t = o3(), n = V(t);
							U(() => q(n, `No worker log lines match "${W(i) ?? ""}".`)), K(e, t);
						}, nn = (e) => {
							K(e, s3());
						};
						J(_t, (e) => {
							W(m).length > 0 ? e(en) : t.jobLogs && t.jobLogs.worker_log_tail.length > 0 ? e(tn, 1) : e(nn, -1);
						});
						var rn = H(_t, 2), an = (e) => {
							var t = c3(), n = V(H(B(t), 2), !0);
							U((e) => q(n, e), [() => W(g).join("\n")]), K(e, t);
						};
						J(rn, (e) => {
							W(g).length > 0 && e(an);
						}), P(v), U(() => {
							Q(v, "aria-label", `Job inspector for ${t.job.id ?? ""}`), q(S, `Inspector · ${t.job.id ?? ""}`), q(T, t.job.spec.output_dir), Q(k, "aria-expanded", W(s)), q(ee, W(s) ? "Hide Config" : "Config"), Z(A, "disabled", t.busyOp !== null), ct !== (ct = t.logLines) && (it.value = (it.__value = ct) ?? "", lm(it, ct)), Q(pt, "aria-pressed", W(o)), q(mt, W(o) ? "Follow Bottom: On" : "Follow Bottom: Off");
						}), G("click", k, () => L(s, !W(s))), G("click", A, () => t.onVerifyBundle(t.job.spec.output_dir)), G("click", j, function(...e) {
							t.onClose?.apply(this, e);
						}), $(nt, () => W(i), (e) => L(i, e)), G("change", it, (e) => t.onChangeLogLines(Number(e.currentTarget.value))), G("click", pt, () => L(o, !W(o))), K(e, v), ft();
					})(e, {
						get job() {
							return W(n);
						},
						get busyOp() {
							return t.busyOp;
						},
						get jobLogs() {
							return t.jobLogs;
						},
						get logLines() {
							return t.logLines;
						},
						get onRefreshLogs() {
							return t.onRefreshLogs;
						},
						get bundleReport() {
							return t.bundleReport;
						},
						get onChangeLogLines() {
							return t.onChangeLogLines;
						},
						get onPromoteJob() {
							return t.onPromoteJob;
						},
						get onVerifyBundle() {
							return t.onVerifyBundle;
						},
						get onOpenInGate() {
							return t.onOpenInGate;
						},
						get onCopy() {
							return t.onCopy;
						},
						onClose: () => t.onSelectJob(W(n).id),
						get showPromoteForm() {
							return W(r);
						},
						set showPromoteForm(e) {
							L(r, R(e));
						}
					});
				}), K(e, i);
			};
			J(D, (e) => {
				W(n) && e(O);
			}), K(e, y), ft();
		}(H(a, 2), {
			get jobs() {
				return W(g);
			},
			get loading() {
				return W(i);
			},
			get busyOp() {
				return W(l);
			},
			get busyJobId() {
				return W(u);
			},
			get selectedJobId() {
				return W(v);
			},
			get jobLogs() {
				return W(y);
			},
			get logLines() {
				return W(b);
			},
			get bundleReport() {
				return W(x);
			},
			onSelectJob: he,
			onChangeLogLines: ge,
			onRefreshLogs: _e,
			onFetchJobLogs: et,
			onRunJob: tt,
			onCancelJob: nt,
			onPromoteJob: rt,
			onDeleteJob: it,
			onVerifyBundle: at,
			onOpenInGate: ot,
			onCopy: lt
		}), K(e, t);
	};
	J(lr, (e) => {
		W(r) === "jobs" && e(ur);
	});
	var dr = H(lr, 2);
	(function(e, t) {
		dt(t, !0), am(e, t4);
		let n = lh(t, "discovered", 3, null), r = lh(t, "reports", 19, () => []), i = lh(t, "prefillRequest", 3, null), a = /* @__PURE__ */ I("all"), o = /* @__PURE__ */ F(() => i()?.basePath ?? ""), s = /* @__PURE__ */ F(() => i()?.tunedPath ?? ""), c = /* @__PURE__ */ I(""), l = /* @__PURE__ */ I("http://127.0.0.1:9337/v1"), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ I("benchmarks/gate0/prompts/exec_tasks.jsonl"), f = /* @__PURE__ */ I("staging/eval-report.json"), m = /* @__PURE__ */ I(""), h = /* @__PURE__ */ I("eval,control"), g = /* @__PURE__ */ I(null), _ = /* @__PURE__ */ F(() => String(W(c) ?? "").trim()), v = /* @__PURE__ */ F(() => {
			if (W(_).length === 0) return !0;
			let e = Number(W(_));
			return Number.isInteger(e) && e >= 1;
		}), y = /* @__PURE__ */ F(() => t.busyOp === null && W(o).trim().length > 0 && W(s).trim().length > 0 && W(v)), b = /* @__PURE__ */ F(() => t.busyOp === null && W(l).trim().length > 0 && W(u).trim().length > 0 && W(d).trim().length > 0 && W(f).trim().length > 0), x = /* @__PURE__ */ F(() => t.compareResult?.verdict ?? null), S = /* @__PURE__ */ F(() => t.compareResult?.eval_win_loss_tie ?? null), C = /* @__PURE__ */ F(() => W(S) ? W(S).wins + W(S).losses + W(S).ties : 0), w = /* @__PURE__ */ F(() => W(x)?.slices ? Object.entries(W(x).slices) : []), T = /* @__PURE__ */ F(() => t.compareResult?.task_diffs ?? []), E = /* @__PURE__ */ F(() => W(a) === "all" ? W(T) : W(T).filter((e) => e.outcome === W(a))), D = /* @__PURE__ */ F(() => ({
			all: W(T).length,
			win: W(T).filter((e) => e.outcome === "win").length,
			loss: W(T).filter((e) => e.outcome === "loss").length,
			tie: W(T).filter((e) => e.outcome === "tie").length
		})), O = /* @__PURE__ */ F(() => t.gradeResult ? Object.entries(t.gradeResult) : []);
		var k = e4(), ee = z(k), A = z(ee), te = H(z(A), 4), ne = z(te), re = H(z(ne));
		X(re), P(ne);
		var ie = H(ne, 2), ae = H(z(ie));
		X(ae), P(ie);
		var oe = H(ie, 2), j = (e) => {
			var t = n2();
			em(H(z(t), 2), 16, () => n().eval_report_paths.slice(0, 6), (e) => e, (e, t) => {
				var n = t2(), r = z(n), i = V(r, !0), a = H(r, 2), c = H(a, 2);
				P(n), U((e, r, o) => {
					Q(n, "title", t), q(i, e), Q(a, "aria-label", r), Q(c, "aria-label", o);
				}, [
					() => u_(t),
					() => `Use ${u_(t)} as base report`,
					() => `Use ${u_(t)} as tuned report`
				]), G("click", a, () => L(o, t)), G("click", c, () => L(s, t)), K(e, n);
			}), P(t), K(e, t);
		};
		J(oe, (e) => {
			n() && n().eval_report_paths.length > 0 && e(j);
		});
		var se = H(oe, 2), M = H(z(se));
		X(M), P(se);
		var ce = V(H(se, 2));
		P(te), P(A);
		var le = H(A, 2), ue = H(z(le), 4), N = z(ue), de = z(N), fe = H(z(de));
		X(fe), P(de);
		var me = H(de, 2), he = H(z(me));
		X(he), P(me), P(N);
		var ge = H(N, 2), _e = H(z(ge));
		X(_e), P(ge);
		var et = H(ge, 2), tt = (e) => {
			var t = i2();
			em(H(z(t), 2), 16, () => n().task_suite_paths.slice(0, 6), (e) => e, (e, t) => {
				var n = r2(), r = V(n, !0);
				U((e) => {
					Q(n, "title", t), q(r, e);
				}, [() => u_(t)]), G("click", n, () => L(d, R(t))), K(e, n);
			}), P(t), K(e, t);
		};
		J(et, (e) => {
			n() && n().task_suite_paths.length > 0 && e(tt);
		});
		var nt = H(et, 2), rt = z(nt), it = H(z(rt));
		X(it), P(rt);
		var at = H(rt, 2), ot = H(z(at));
		X(ot), P(at), P(nt);
		var st = H(nt, 2), ct = H(z(st));
		X(ct), P(st);
		var lt = H(st, 2), ut = z(lt), pt = H(ut, 2), mt = (e) => {
			var t = a2(), n = B(t), r = H(n, 2);
			G("click", n, () => L(o, W(g) ?? "")), G("click", r, () => L(s, W(g) ?? "")), K(e, t);
		};
		J(pt, (e) => {
			W(g) && e(mt);
		}), P(lt), P(ue), P(le), P(ee);
		var ht = H(ee, 2);
		(function(e, t) {
			dt(t, !0), am(e, e2);
			let n = /* @__PURE__ */ F(() => t.reports[0] ?? null);
			var r = _y(), i = z(r), a = z(i), o = V(z(a));
			pe(2), P(a);
			var s = H(a, 2), c = (e) => {
				var n = cy();
				U(() => Z(n, "disabled", t.busyOp !== null)), G("click", n, function(...e) {
					t.onRefresh?.apply(this, e);
				}), K(e, n);
			};
			J(s, (e) => {
				t.onRefresh && e(c);
			}), P(i);
			var l = H(i, 2), u = (e) => {
				K(e, ly());
			}, d = (e) => {
				var r = gy(), i = z(r), a = H(z(i));
				em(a, 23, () => t.reports, (e) => e.path, (e, r, i) => {
					var a = hy(), o = z(a), s = V(o, !0), c = H(o), l = z(c), u = z(l), d = V(u, !0), f = H(u, 2), p = V(f, !0);
					P(l), P(c);
					var m = H(c), h = z(m), g = V(h), _ = V(H(h, 2));
					P(m);
					var v = H(m), y = V(v, !0), b = H(v), x = z(b), S = (e) => {
						var t = hf();
						U((e) => q(t, `${e ?? ""}%`), [() => W(r).control_strict_pass_pct.toFixed(1)]), K(e, t);
					}, C = (e) => {
						K(e, uy());
					};
					J(x, (e) => {
						W(r).control_strict_pass_pct !== null && W(r).control_strict_pass_pct !== void 0 ? e(S) : e(C, -1);
					}), P(b);
					var w = H(b), T = z(w), E = (e) => {
						K(e, dy());
					}, D = (e) => {
						var t = fy(), n = V(t, !0);
						U((e) => {
							Q(t, "title", W(r).model_sha256), q(n, e);
						}, [() => W(r).model_sha256.slice(0, 8)]), K(e, t);
					}, O = (e) => {
						K(e, py());
					};
					J(T, (e) => {
						W(r).valid_summary ? W(r).model_sha256 ? e(D, 1) : e(O, -1) : e(E);
					}), P(w);
					var k = H(w), ee = z(k), A = z(ee), te = H(A, 2), ne = H(te, 2), re = (e) => {
						var i = my();
						U(() => Z(i, "disabled", t.busyOp !== null)), G("click", i, () => t.onComparePair(W(r).path, W(n).path)), K(e, i);
					};
					J(ne, (e) => {
						W(n) && W(n).path !== W(r).path && e(re);
					}), P(ee), P(k), P(a), U((e, t) => {
						q(s, W(i) + 1), q(d, W(r).model), Q(f, "title", W(r).path), q(p, W(r).file_name), q(g, `${e ?? ""}%`), q(_, `(${W(r).eval_count ?? ""})`), q(y, t);
					}, [() => W(r).eval_strict_pass_pct.toFixed(1), () => W(r).eval_mean_reasoning.toFixed(1)]), G("click", A, () => t.onSelectBase(W(r).path)), G("click", te, () => t.onSelectTuned(W(r).path)), K(e, a);
				}), P(a), P(i), P(r), K(e, r);
			};
			J(l, (e) => {
				t.reports.length === 0 ? e(u) : e(d, -1);
			}), P(r), U(() => q(o, `Experiment Leaderboard (${t.reports.length ?? ""})`)), K(e, r), ft();
		})(ht, {
			get reports() {
				return r();
			},
			get busyOp() {
				return t.busyOp;
			},
			onSelectBase: (e) => L(o, e),
			onSelectTuned: (e) => L(s, e),
			onComparePair: (e, n) => {
				L(o, e), L(s, n), t.onCompare(ph({
					baseReportPath: e,
					tunedReportPath: n,
					minSliceCount: W(_)
				}));
			},
			get onRefresh() {
				return t.onRefreshReports;
			}
		});
		var gt = H(ht, 2), _t = (e) => {
			var t = h2(), n = z(t), r = z(n), i = H(z(r), 2), o = V(i, !0);
			P(r);
			var s = H(r, 2), c = (e) => {
				var t = o2(), n = V(t);
				U(() => q(n, `Slices evaluated: ${W(x).slice_gate.evaluated_slices ?? ""} · skipped:
            ${W(x).slice_gate.skipped_slices ?? ""} (min n=${W(x).slice_gate.min_slice_count ?? ""})`)), K(e, t);
			};
			J(s, (e) => {
				W(x).slice_gate && e(c);
			}), P(n);
			var l = H(n, 2), u = z(l), d = V(u), f = H(u, 2), m = V(f), h = H(f, 2), g = V(h), _ = H(h, 2), v = V(_), y = H(_, 2), b = V(y);
			P(l);
			var O = H(l, 2), k = z(O), ee = V(H(z(k), 2), !0);
			P(k);
			var A = H(k, 2), te = V(H(z(A), 2), !0);
			P(A);
			var ne = H(A, 2), re = V(H(z(ne), 2), !0);
			P(ne);
			var ie = H(ne, 2), ae = V(H(z(ie), 2), !0);
			P(ie);
			var oe = H(ie, 2), j = V(H(z(oe), 2), !0);
			P(oe);
			var se = H(oe, 2), M = V(H(z(se), 2), !0);
			P(se), P(O);
			var ce = H(O, 2), le = (e) => {
				var t = u2(), n = z(t), r = V(H(z(n), 2));
				P(n);
				var i = H(n, 2), a = z(i), o = (e) => {
					var t = s2();
					U(() => sm(t, `width: ${W(S).wins / W(C) * 100}%`)), K(e, t);
				};
				J(a, (e) => {
					W(S).wins > 0 && e(o);
				});
				var s = H(a, 2), c = (e) => {
					var t = c2();
					U(() => sm(t, `width: ${W(S).ties / W(C) * 100}%`)), K(e, t);
				};
				J(s, (e) => {
					W(S).ties > 0 && e(c);
				});
				var l = H(s, 2), u = (e) => {
					var t = l2();
					U(() => sm(t, `width: ${W(S).losses / W(C) * 100}%`)), K(e, t);
				};
				J(l, (e) => {
					W(S).losses > 0 && e(u);
				}), P(i), P(t), U(() => {
					q(r, `${W(S).wins ?? ""}W · ${W(S).ties ?? ""}T · ${W(S).losses ?? ""}L (${W(C) ?? ""} tasks)`), Q(i, "aria-label", `${W(S).wins ?? ""} wins, ${W(S).ties ?? ""} ties, ${W(S).losses ?? ""} losses`);
				}), K(e, t);
			};
			J(ce, (e) => {
				W(C) > 0 && e(le);
			});
			var ue = H(ce, 2), N = (e) => {
				var t = f2(), n = z(t), r = H(z(n));
				em(r, 21, () => W(w), ([e, t]) => e, (e, t) => {
					let n = /* @__PURE__ */ en(() => p(W(t), 2)), r = () => W(n)[1];
					var i = d2(), a = z(i), o = V(z(a), !0);
					P(a);
					var s = H(a), c = z(s), l = V(c, !0);
					P(s);
					var u = H(s), d = V(u), f = H(u), m = V(f, !0), h = H(f), g = V(h, !0), _ = H(h), v = V(_, !0), y = H(_), b = z(y), x = (e) => {
						var t = hf();
						U(() => q(t, `${r().win_loss_tie.wins ?? ""}/${r().win_loss_tie.losses ?? ""}/${r().win_loss_tie.ties ?? ""}`)), K(e, t);
					}, S = (e) => {
						K(e, hf("—"));
					};
					J(b, (e) => {
						r().win_loss_tie ? e(x) : e(S, -1);
					}), P(y), P(i), U((e, t, i, a) => {
						q(o, W(n)[0]), Y(c, 1, `pill ${e ?? ""}`, "svelte-91ll7b"), q(l, r().status), q(d, `${r().base_count ?? ""}/${r().tuned_count ?? ""}`), q(m, t), q(g, i), q(v, a);
					}, [
						() => {
							var e = r().status;
							return e === "PASS" ? "good" : e === "FAIL" ? "bad" : "neutral";
						},
						() => ug(r().strict_pass_pp_delta, " pp"),
						() => ug(r().reasoning_delta),
						() => ug(r().grounding_violation_pp_delta, " pp")
					]), K(e, i);
				}), P(r), P(n), P(t), K(e, t);
			};
			J(ue, (e) => {
				W(w).length > 0 && e(N);
			});
			var de = H(ue, 2), fe = (e) => {
				var t = m2(), n = z(t), r = H(z(n), 2), i = z(r), o = V(i), s = H(i, 2), c = V(s), l = H(s, 2), u = V(l), d = H(l, 2), f = V(d);
				P(r), P(n);
				var p = H(n, 2), m = z(p), h = H(z(m));
				em(h, 21, () => W(E), (e) => e.task_id, (e, t) => {
					var n = p2(), r = z(n), i = V(z(r), !0);
					P(r);
					var a = H(r), o = V(z(a), !0);
					P(a);
					var s = H(a), c = z(s), l = V(c, !0);
					P(s);
					var u = H(s), d = V(u), f = H(u), p = V(f), m = H(f), h = z(m), g = (e) => {
						var n = hf();
						U((e) => q(n, e), [() => W(t).tuned_reasons.join("; ")]), K(e, n);
					}, _ = (e) => {
						var n = hf();
						U((e) => q(n, `Fixed: ${e ?? ""}`), [() => W(t).base_reasons.join("; ")]), K(e, n);
					}, v = (e) => {
						K(e, hf("—"));
					};
					J(h, (e) => {
						W(t).tuned_reasons && W(t).tuned_reasons.length > 0 ? e(g) : W(t).base_reasons && W(t).base_reasons.length > 0 ? e(_, 1) : e(v, -1);
					}), P(m), P(n), U((e) => {
						q(i, W(t).task_id), q(o, W(t).slice ?? "—"), Y(c, 1, sp([
							"pill",
							W(t).outcome === "win" && "good",
							W(t).outcome === "loss" && "bad"
						]), "svelte-91ll7b"), q(l, e), q(d, `${W(t).base_score ?? ""} → ${W(t).tuned_score ?? ""}
                      (${(W(t).score_delta >= 0 ? `+${W(t).score_delta}` : W(t).score_delta) ?? ""})`), q(p, `${W(t).base_reasoning ?? ""} → ${W(t).tuned_reasoning ?? ""}`);
					}, [() => W(t).outcome.toUpperCase()]), K(e, n);
				}), P(h), P(m), P(p), P(t), U(() => {
					Y(i, 1, sp(["chip", W(a) === "all" && "active"]), "svelte-91ll7b"), Q(i, "aria-pressed", W(a) === "all"), q(o, `All (${W(D).all ?? ""})`), Y(s, 1, sp(["chip", W(a) === "win" && "active"]), "svelte-91ll7b"), Q(s, "aria-pressed", W(a) === "win"), q(c, `Improved (${W(D).win ?? ""})`), Y(l, 1, sp(["chip", W(a) === "loss" && "active"]), "svelte-91ll7b"), Q(l, "aria-pressed", W(a) === "loss"), q(u, `Regressed (${W(D).loss ?? ""})`), Y(d, 1, sp(["chip", W(a) === "tie" && "active"]), "svelte-91ll7b"), Q(d, "aria-pressed", W(a) === "tie"), q(f, `Tied (${W(D).tie ?? ""})`);
				}), G("click", i, () => L(a, "all")), G("click", s, () => L(a, "win")), G("click", l, () => L(a, "loss")), G("click", d, () => L(a, "tie")), K(e, t);
			};
			J(de, (e) => {
				W(T).length > 0 && e(fe);
			}), P(t), U((e, t, n, r, a, s) => {
				Y(i, 1, `pill ${W(x).decision === "GO" ? "good" : "bad"}`, "svelte-91ll7b"), q(o, W(x).decision), Y(u, 1, `pill ${W(x).gates.reasoning_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(d, `Reasoning Gain: ${W(x).gates.reasoning_gain ? "PASS" : "FAIL"}`), Y(f, 1, `pill ${W(x).gates.strict_pass_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(m, `Strict Pass: ${W(x).gates.strict_pass_gain ? "PASS" : "FAIL"}`), Y(h, 1, `pill ${W(x).gates.no_control_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(g, `Control Holdout: ${W(x).gates.no_control_regression ? "PASS" : "FAIL"}`), Y(_, 1, `pill ${W(x).gates.no_grounding_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(v, `Grounding: ${W(x).gates.no_grounding_regression ? "PASS" : "FAIL"}`), Y(y, 1, `pill ${W(x).gates.no_slice_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(b, `Slices: ${W(x).gates.no_slice_regression ? "PASS" : "FAIL"}`), q(ee, e), q(te, t), q(re, n), q(ae, r), q(j, a), q(M, s);
			}, [
				() => ug(W(x).eval_strict_pass_pp_delta, " pp"),
				() => ug(W(x).eval_reasoning_delta),
				() => ug(W(x).eval_style_delta),
				() => ug(W(x).control_strict_pass_pp_delta, " pp"),
				() => ug(W(x).eval_grounding_violation_pp_delta, " pp"),
				() => ug(W(x).eval_escalation_pp_delta, " pp")
			]), K(e, t);
		};
		J(gt, (e) => {
			W(x) && W(S) && e(_t);
		});
		var tn = H(gt, 2), nn = (e) => {
			var t = _2(), n = H(z(t), 2), r = z(n), i = H(z(r));
			em(i, 21, () => W(O), ([e, t]) => e, (e, t) => {
				let n = /* @__PURE__ */ en(() => p(W(t), 2)), r = () => W(n)[1];
				var i = g2(), a = z(i), o = V(z(a), !0);
				P(a);
				var s = H(a), c = V(s, !0), l = H(s), u = V(l), d = H(l), f = V(d, !0), m = H(d), h = V(m, !0), g = H(m), _ = V(g, !0), v = H(g), y = V(v), b = V(H(v));
				P(i), U((e, t, i, a, s, l, d) => {
					q(o, W(n)[0]), q(c, r().count), q(u, `${r().strict_pass ?? ""}/${r().count ?? ""} (${e ?? ""}%)`), q(f, t), q(h, i), q(_, a), q(y, `${s ?? ""}%`), q(b, `${l ?? ""} / ${d ?? ""} ms`);
				}, [
					() => r().strict_pass_pct.toFixed(1),
					() => r().mean_score.toFixed(1),
					() => r().mean_reasoning_score.toFixed(1),
					() => r().mean_style_score.toFixed(1),
					() => r().grounding_violation_pct.toFixed(1),
					() => r().latency_p50_ms.toFixed(0),
					() => r().latency_p95_ms.toFixed(0)
				]), K(e, i);
			}), P(i), P(r), P(n), P(t), K(e, t);
		};
		J(tn, (e) => {
			W(O).length > 0 && e(nn);
		}), P(k), U(() => {
			Z(ce, "disabled", !W(y)), Z(ut, "disabled", !W(b));
		}), $(re, () => W(o), (e) => L(o, e)), $(ae, () => W(s), (e) => L(s, e)), $(M, () => W(c), (e) => L(c, e)), G("click", ce, function() {
			let e = ph({
				baseReportPath: W(o),
				tunedReportPath: W(s),
				minSliceCount: W(_)
			});
			t.onCompare(e);
		}), $(fe, () => W(l), (e) => L(l, e)), $(he, () => W(u), (e) => L(u, e)), $(_e, () => W(d), (e) => L(d, e)), $(it, () => W(f), (e) => L(f, e)), $(ot, () => W(h), (e) => L(h, e)), $(ct, () => W(m), (e) => L(m, e)), G("click", ut, async function() {
			let e = function(e) {
				let t = e.baseUrl.trim(), n = e.model.trim(), r = e.tasksPath.trim(), i = e.outPath.trim(), a = e.splits.trim() || "eval,control";
				if (!t) throw Error("Endpoint base URL is required.");
				if (!n) throw Error("Model identifier is required.");
				if (!r) throw Error("Benchmark tasks JSONL path is required.");
				if (!i) throw Error("Output report JSON path is required.");
				let o = e.modelGguf.trim();
				return {
					base_url: t,
					model: n,
					tasks_path: r,
					out_path: i,
					...o ? { model_gguf: o } : {},
					splits: a,
					max_tokens: e.maxTokens,
					timeout_secs: e.timeoutSecs
				};
			}({
				baseUrl: W(l),
				model: W(u),
				tasksPath: W(d),
				outPath: W(f),
				modelGguf: W(m),
				splits: W(h),
				maxTokens: 1024,
				timeoutSecs: 180
			});
			await t.onGrade(e) && L(g, R(e.out_path));
		}), K(e, k), ft();
	})(z(dr), {
		get busyOp() {
			return W(l);
		},
		get discovered() {
			return W(h);
		},
		get reports() {
			return W(O);
		},
		get prefillRequest() {
			return W(ie);
		},
		get compareResult() {
			return W(E);
		},
		get gradeResult() {
			return W(D);
		},
		onCompare: function(e) {
			N("Compare reports", async () => {
				let n = await mh(t.host, "compare", e);
				L(E, n), t.host.notifications.show({
					title: `Go/No-Go: ${n.verdict.decision}`,
					tone: n.verdict.decision === "GO" ? "success" : "warning"
				});
			});
		},
		onGrade: async function(e) {
			return N("Grade endpoint", async () => {
				L(D, await mh(t.host, "grade", e)), W(k).includes(e.out_path) || L(k, R([...W(k), e.out_path]));
				let n = await mh(t.host, "list_reports", { extra_paths: W(k) }).catch(() => null);
				n?.reports && L(O, n.reports.slice()), t.host.notifications.show({
					title: "Endpoint graded",
					description: e.out_path,
					tone: "success"
				});
			});
		},
		onRefreshReports: function() {
			N("Refresh reports", async () => {
				let e = await mh(t.host, "list_reports", W(k).length > 0 ? { extra_paths: W(k) } : {});
				L(O, e.reports.slice());
			});
		}
	}), P(dr);
	var fr = H(dr, 2), pr = z(fr);
	{
		let e = /* @__PURE__ */ F(() => W(n) === "simple");
		(function(e, t) {
			dt(t, !0), am(e, sy);
			let n = lh(t, "simpleMode", 3, !1), r = lh(t, "preflight", 3, null), i = lh(t, "profiles", 3, hg), a = lh(t, "discovered", 3, null), o = lh(t, "hfResults", 19, () => []), s = /* @__PURE__ */ I("distill"), c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ I(!1), u = /* @__PURE__ */ I(!1), d = /* @__PURE__ */ I(null), f = /* @__PURE__ */ F(() => c_(r()).profile), p = /* @__PURE__ */ F(() => c_(r()).reason), m = /* @__PURE__ */ I("auto"), h = /* @__PURE__ */ F(() => W(m) === "auto"), g = /* @__PURE__ */ F(() => W(h) ? W(f) : W(m)), _ = /* @__PURE__ */ F(() => gg(i(), W(g))), v = /* @__PURE__ */ I(""), y = /* @__PURE__ */ I("staging/distill"), b = /* @__PURE__ */ I("open_traffic"), x = /* @__PURE__ */ I(""), S = /* @__PURE__ */ I(""), C = /* @__PURE__ */ F(() => W(_).base_model), w = /* @__PURE__ */ F(() => W(_).recipe), T = /* @__PURE__ */ F(() => W(_).secret_policy), E = /* @__PURE__ */ F(() => W(_).recover_verified_drafts), D = /* @__PURE__ */ F(() => W(_).min_examples), O = /* @__PURE__ */ F(() => W(_).export_gguf), k = /* @__PURE__ */ F(() => W(_).max_wall_secs), ee = /* @__PURE__ */ F(() => W(_).checkpoint_interval_steps), A = /* @__PURE__ */ F(() => !!W(_).packing), te = /* @__PURE__ */ F(() => !!W(_).use_liger_kernel), ne = /* @__PURE__ */ F(() => !!W(_).allow_cpu_fallback), re = /* @__PURE__ */ I(!1), ie = /* @__PURE__ */ I(""), ae = /* @__PURE__ */ I(""), oe = /* @__PURE__ */ I(""), j = /* @__PURE__ */ F(() => function(e, t) {
				return t.baseModel.trim() !== e.base_model || t.recipe !== e.recipe || t.secretPolicy !== e.secret_policy || t.recoverVerifiedDrafts !== e.recover_verified_drafts || t.minExamples !== e.min_examples || t.exportGguf !== e.export_gguf || t.maxWallSecs !== e.max_wall_secs || t.packing !== void 0 && t.packing !== !!e.packing || t.useLigerKernel !== void 0 && t.useLigerKernel !== !!e.use_liger_kernel || t.allowCpuFallback !== void 0 && t.allowCpuFallback !== !!e.allow_cpu_fallback;
			}(W(_), {
				baseModel: W(C),
				recipe: W(w),
				secretPolicy: W(T),
				recoverVerifiedDrafts: W(E),
				minExamples: W(D),
				exportGguf: W(O),
				maxWallSecs: W(k),
				packing: W(A),
				useLigerKernel: W(te),
				allowCpuFallback: W(ne)
			})), se = /* @__PURE__ */ F(() => !W(_).builtin || _g(W(_))), M = /* @__PURE__ */ F(() => ({
				id: W(u) ? `${W(_).id}-custom` : W(_).id,
				label: W(u) ? `${W(_).label} (Custom)` : W(_).label,
				hardware_hint: W(_).hardware_hint,
				base_model: W(C),
				recipe: W(w),
				secret_policy: W(T),
				recover_verified_drafts: W(E),
				min_examples: W(D),
				max_seq_len: W(_).max_seq_len,
				lora_r: W(_).lora_r,
				lora_alpha: W(_).lora_alpha,
				checkpoint_interval_steps: W(ee),
				max_wall_secs: W(k),
				quant_type: W(_).quant_type,
				export_gguf: W(O),
				packing: W(A),
				use_liger_kernel: W(te),
				allow_cpu_fallback: W(ne)
			}));
			function ce(e) {
				L(C, e.base_model), L(w, e.recipe), L(T, e.secret_policy), L(E, e.recover_verified_drafts), L(D, e.min_examples), L(O, e.export_gguf), L(k, e.max_wall_secs), L(ee, e.checkpoint_interval_steps), L(A, !!e.packing), L(te, !!e.use_liger_kernel), L(ne, !!e.allow_cpu_fallback);
			}
			function le() {
				L(m, "auto"), L(d, null), ce(gg(i(), W(f)));
			}
			function ue(e) {
				L(d, null), L(u, R(e)), L(l, !0);
			}
			async function N(e) {
				t.onSaveProfile && await t.onSaveProfile(e) && (L(m, R(W(h) && e.id === W(f) ? "auto" : e.id)), L(l, !1));
			}
			async function de() {
				if (!t.onDeleteProfile) return;
				let e = W(_).id, n = W(_).builtin;
				await t.onDeleteProfile(e) && (L(d, null), n || le());
			}
			let fe = /* @__PURE__ */ F(() => t.busyOp === null && dh(W(v)).length > 0 && W(y).trim().length > 0 && W(C).trim().length > 0 && Number.isInteger(W(D)) && W(D) >= 1 && Number.isInteger(W(k)) && W(k) >= 60 && W(k) <= 604800 && (!W(re) || !W(O) || W(ie).trim().length > 0 && W(ae).trim().length > 0));
			async function me(e) {
				let n = function(e) {
					let t = dh(e.capturePathsRaw), n = e.workDir.trim(), r = e.baseModel.trim();
					if (t.length === 0) throw Error("At least one capture JSONL path is required.");
					if (!n) throw Error("Work directory is required.");
					if (!r) throw Error("Base model is required.");
					if (!Number.isInteger(e.minExamples) || e.minExamples < 1) throw Error("min_examples must be an integer >= 1.");
					let i = {
						capture_paths: t,
						work_dir: n,
						...e.profile ? { profile: e.profile } : {},
						open_traffic: e.mode === "open_traffic",
						base_model: r,
						recipe: e.recipe,
						secret_policy: e.secretPolicy,
						recover_verified_drafts: e.recoverVerifiedDrafts,
						min_examples: e.minExamples,
						...e.checkpointIntervalSteps != null && e.checkpointIntervalSteps > 0 ? { checkpoint_interval_steps: e.checkpointIntervalSteps } : {},
						...e.maxWallSecs != null && e.maxWallSecs >= 60 ? { max_wall_secs: e.maxWallSecs } : {},
						...e.packing === void 0 ? {} : { packing: e.packing },
						...e.useLigerKernel === void 0 ? {} : { use_liger_kernel: e.useLigerKernel },
						...e.allowCpuFallback === void 0 ? {} : { allow_cpu_fallback: e.allowCpuFallback },
						export_gguf: e.exportGguf,
						dry_run: e.dryRun
					}, a = i;
					if (e.mode === "open_traffic") {
						let t = e.holdoutTasksPath.trim();
						t && (a = {
							...i,
							holdout_tasks_path: t
						});
					} else {
						let t = e.tasksPath.trim();
						t && (a = {
							...i,
							tasks_path: t
						});
					}
					if (e.exportGguf && e.promoteAutoServe) {
						let t = e.promoteBaseReportPath.trim(), n = e.promoteTasksPath.trim();
						if (!t || !n) throw Error("Auto-serve promotion requires both base report path and benchmark tasks path.");
						let r = e.promoteSlotDir.trim();
						return {
							...a,
							promote_auto_serve: !0,
							promote_base_report_path: t,
							promote_tasks_path: n,
							...r ? { promote_slot_dir: r } : {}
						};
					}
					return a;
				}({
					capturePathsRaw: W(v),
					workDir: W(y),
					profile: W(g),
					mode: W(b),
					tasksPath: W(x),
					holdoutTasksPath: W(S),
					baseModel: W(C),
					recipe: W(w),
					secretPolicy: W(T),
					recoverVerifiedDrafts: W(E),
					minExamples: W(D),
					maxWallSecs: W(k),
					checkpointIntervalSteps: W(ee),
					packing: W(A),
					useLigerKernel: W(te),
					allowCpuFallback: W(ne),
					exportGguf: W(O),
					promoteAutoServe: W(re),
					promoteBaseReportPath: W(ie),
					promoteTasksPath: W(ae),
					promoteSlotDir: W(oe),
					dryRun: e
				});
				await t.onDistill(n);
			}
			var he = oy(), ge = z(he), _e = (e) => {
				var t = sv(), n = z(t), r = H(n, 2), i = H(r, 2), a = H(i, 2);
				P(t), U(() => {
					Y(n, 1, sp(["subtab", W(s) === "distill" && "active"]), "svelte-1hxpfyd"), Q(n, "aria-selected", W(s) === "distill"), Y(r, 1, sp(["subtab", W(s) === "hygiene" && "active"]), "svelte-1hxpfyd"), Q(r, "aria-selected", W(s) === "hygiene"), Y(i, 1, sp(["subtab", W(s) === "ingest" && "active"]), "svelte-1hxpfyd"), Q(i, "aria-selected", W(s) === "ingest"), Y(a, 1, sp(["subtab", W(s) === "manual" && "active"]), "svelte-1hxpfyd"), Q(a, "aria-selected", W(s) === "manual");
				}), G("click", n, () => L(s, "distill")), G("click", r, () => L(s, "hygiene")), G("click", i, () => L(s, "ingest")), G("click", a, () => L(s, "manual")), K(e, t);
			};
			J(ge, (e) => {
				n() || e(_e);
			});
			var et = H(ge, 2), tt = z(et), nt = z(tt), rt = V(nt, !0), it = H(nt, 2), at = z(it), ot = (e) => {
				K(e, hf("Pick a hardware profile, point at your MoA capture file, and preview or start bounded\n          idle-GPU training."));
			}, st = (e) => {
				K(e, hf("Prepare MoA captures, verify the minimum yield gate, and launch an isolated preemptible\n          training job (with optional dry-run preview before touching disk)."));
			};
			J(at, (e) => {
				n() ? e(ot) : e(st, -1);
			}), P(it);
			var ct = H(it, 2);
			(function(e, t) {
				dt(t, !0), am(e, ov);
				let n = lh(t, "autoMode", 3, !0), r = /* @__PURE__ */ I(!1), i = /* @__PURE__ */ I(""), a = /* @__PURE__ */ I("all"), o = /* @__PURE__ */ I(void 0), s = /* @__PURE__ */ F(() => gg(t.profiles, t.selected)), c = /* @__PURE__ */ F(() => gg(t.profiles, t.recommended)), l = /* @__PURE__ */ F(() => t.profiles.filter((e) => e.builtin).length), u = /* @__PURE__ */ F(() => t.profiles.length - W(l)), d = /* @__PURE__ */ F(() => {
					let e = W(i).trim().toLowerCase();
					return t.profiles.filter((t) => W(a) === "builtin" && !t.builtin || W(a) === "custom" && t.builtin ? !1 : !e || t.id.toLowerCase().includes(e) || t.label.toLowerCase().includes(e) || t.hardware_hint.toLowerCase().includes(e) || t.base_model.toLowerCase().includes(e) || t.recipe.toLowerCase().includes(e));
				}), f = /* @__PURE__ */ F(() => {
					if (!t.onSelectAuto || W(a) === "custom") return !1;
					let e = W(i).trim().toLowerCase();
					return !e || "auto".includes(e) || "hardware".includes(e) || W(c).label.toLowerCase().includes(e) || W(c).id.toLowerCase().includes(e);
				}), p = /* @__PURE__ */ F(() => {
					let e = [];
					W(f) && e.push("__auto__");
					for (let t of W(d)) e.push(t.id);
					return e;
				}), m = /* @__PURE__ */ F(() => n() && W(f) ? "__auto__" : W(s).id), h = /* @__PURE__ */ F(() => W(p).includes(W(m)) ? W(m) : W(p)[0] ?? "");
				function g() {
					L(r, !1), W(o)?.focus();
				}
				function _(e, n) {
					e === "__auto__" ? t.onSelectAuto?.() : t.onSelect(e), n && g();
				}
				function v(e) {
					if (e.key === "Escape") {
						e.preventDefault(), g();
						return;
					}
					let t = W(p).length;
					if (t === 0) return;
					let n = Math.max(0, W(p).indexOf(W(h))), r = -1;
					if (e.key === "ArrowRight" || e.key === "ArrowDown" ? r = (n + 1) % t : e.key === "ArrowLeft" || e.key === "ArrowUp" ? r = (n - 1 + t) % t : e.key === "Home" ? r = 0 : e.key === "End" && (r = t - 1), r < 0) return;
					e.preventDefault();
					let i = W(p)[r];
					i && (_(i, !1), e.currentTarget.querySelectorAll("[role=\"radio\"]")[r]?.focus());
				}
				function y() {
					L(i, ""), L(a, "all");
				}
				var b = av(), x = z(b), S = V(H(z(x), 2), !0);
				P(x);
				var C = H(x, 2), w = z(C), T = z(w), E = z(T), D = z(E), O = (e) => {
					var t = hf();
					U(() => q(t, `Auto → ${W(s).label ?? ""}`)), K(e, t);
				}, k = (e) => {
					var t = hf();
					U(() => q(t, W(s).label)), K(e, t);
				};
				J(D, (e) => {
					n() ? e(O) : e(k, -1);
				}), P(E);
				var ee = H(E, 2), A = z(ee), te = (e) => {
					K(e, d0());
				}, ne = (e) => {
					K(e, f0());
				};
				J(A, (e) => {
					n() ? e(te) : t.recommended === W(s).id && e(ne, 1);
				});
				var re = H(A, 2), ie = (e) => {
					K(e, p0());
				}, ae = (e) => {
					K(e, m0());
				}, oe = /* @__PURE__ */ F(() => _g(W(s)));
				J(re, (e) => {
					W(s).builtin ? W(oe) && e(ae, 1) : e(ie);
				});
				var j = H(re, 2), se = (e) => {
					K(e, h0());
				};
				J(j, (e) => {
					t.customized && e(se);
				}), P(ee), P(T);
				var M = H(T, 2), ce = (e) => {
					var t = g0(), n = V(t, !0);
					U(() => q(n, W(s).hardware_hint)), K(e, t);
				};
				J(M, (e) => {
					W(s).hardware_hint && e(ce);
				});
				var le = V(H(M, 2), !0);
				P(w);
				var ue = H(w, 2), N = z(ue), de = (e) => {
					var n = _0();
					G("click", n, () => t.onSelectAuto()), K(e, n);
				};
				J(N, (e) => {
					!n() && t.onSelectAuto && e(de);
				});
				var fe = H(N, 2), pe = V(fe, !0);
				sh(fe, (e) => L(o, e), () => W(o)), P(ue), P(C);
				var me = H(C, 2), he = (e) => {
					var r = iv(), o = z(r), s = z(o);
					X(s);
					var m = H(s, 2), g = z(m), b = V(g), x = H(g, 2), S = V(x), C = H(x, 2), w = V(C);
					P(m), P(o);
					var T = H(o, 2), E = (e) => {
						var t = ev(), n = z(t), r = z(n), o = (e) => {
							K(e, hf("No custom profiles saved yet. Use \"Save as New Profile…\" below to add one."));
						}, s = (e) => {
							var t = hf();
							U((e) => q(t, `No profiles match "${e ?? ""}".`), [() => W(i).trim()]), K(e, t);
						};
						J(r, (e) => {
							W(a) === "custom" && W(u) === 0 ? e(o) : e(s, -1);
						}), P(n);
						var c = H(n, 2);
						P(t), G("click", c, y), K(e, t);
					}, D = (e) => {
						var r = rv(), i = z(r), a = (e) => {
							var r = tv(), i = z(r), a = H(z(i), 2), o = V(z(a));
							P(a), P(i);
							var s = V(H(i, 2), !0);
							P(r), U(() => {
								Q(r, "tabindex", W(h) === "__auto__" ? 0 : -1), Y(r, 1, sp(["row", n() && "selected"]), "svelte-wuhoor"), Q(r, "aria-checked", n()), q(o, `→ ${W(c).label ?? ""}`), q(s, t.recommendationReason);
							}), G("click", r, () => _("__auto__", !0)), K(e, r);
						};
						J(i, (e) => {
							W(f) && e(a);
						}), em(H(i, 2), 17, () => W(d), (e) => e.id, (e, r) => {
							var i = nv(), a = z(i), o = z(a), s = z(o), c = V(s, !0), l = V(H(s, 2), !0);
							P(o);
							var u = H(o, 2), d = z(u), f = (e) => {
								K(e, f0());
							};
							J(d, (e) => {
								t.recommended === W(r).id && e(f);
							});
							var p = H(d, 2), m = (e) => {
								K(e, p0());
							}, g = (e) => {
								K(e, m0());
							}, v = /* @__PURE__ */ F(() => _g(W(r)));
							J(p, (e) => {
								W(r).builtin ? W(v) && e(g, 1) : e(m);
							});
							var y = H(p, 2), b = (e) => {
								K(e, h0());
							};
							J(y, (e) => {
								!n() && t.selected === W(r).id && t.customized && e(b);
							}), P(u), P(a);
							var x = H(a, 2), S = z(x), C = (e) => {
								var t = g0(), n = V(t, !0);
								U(() => q(n, W(r).hardware_hint)), K(e, t);
							};
							J(S, (e) => {
								W(r).hardware_hint && e(C);
							});
							var w = V(H(S, 2), !0);
							P(x), P(i), U((e) => {
								Q(i, "tabindex", W(h) === W(r).id ? 0 : -1), Y(i, 1, sp(["row", !n() && t.selected === W(r).id && "selected"]), "svelte-wuhoor"), Q(i, "aria-checked", !n() && t.selected === W(r).id), q(c, W(r).label), q(l, W(r).id), q(w, e);
							}, [() => t_(W(r))]), G("click", i, () => _(W(r).id, !0)), K(e, i);
						}), P(r), G("keydown", r, v), K(e, r);
					};
					J(T, (e) => {
						W(p).length === 0 ? e(E) : e(D, -1);
					}), P(r), U(() => {
						Y(g, 1, sp(["filter-btn", W(a) === "all" && "active"]), "svelte-wuhoor"), Q(g, "aria-pressed", W(a) === "all"), q(b, `All (${t.profiles.length ?? ""})`), Y(x, 1, sp(["filter-btn", W(a) === "builtin" && "active"]), "svelte-wuhoor"), Q(x, "aria-pressed", W(a) === "builtin"), q(S, `Built-in (${W(l) ?? ""})`), Y(C, 1, sp(["filter-btn", W(a) === "custom" && "active"]), "svelte-wuhoor"), Q(C, "aria-pressed", W(a) === "custom"), q(w, `Custom (${W(u) ?? ""})`);
					}), $(s, () => W(i), (e) => L(i, e)), G("click", g, () => L(a, "all")), G("click", x, () => L(a, "builtin")), G("click", C, () => L(a, "custom")), K(e, r);
				};
				J(me, (e) => {
					W(r) && e(he);
				}), P(b), U((e) => {
					q(S, t.recommendationReason), q(le, e), Q(fe, "aria-expanded", W(r)), q(pe, W(r) ? "Hide Profiles" : `Browse Profiles (${t.profiles.length})`);
				}, [() => t_(W(s))]), G("click", fe, () => L(r, !W(r))), K(e, b), ft();
			})(ct, {
				get profiles() {
					return i();
				},
				get selected() {
					return W(_).id;
				},
				get autoMode() {
					return W(h);
				},
				get recommended() {
					return W(f);
				},
				get customized() {
					return W(j);
				},
				get recommendationReason() {
					return W(p);
				},
				onSelect: function(e) {
					let t = gg(i(), e);
					L(m, R(t.id)), L(d, null), ce(t);
				},
				onSelectAuto: le
			});
			var lt = H(ct, 2), ut = (e) => {
				var n = dv(), r = z(n), i = (e) => {
					var n = cv(), r = B(n), i = V(r), a = H(r, 2);
					U(() => {
						Z(r, "disabled", t.busyOp !== null), q(i, `Edit "${W(_).label ?? ""}"`), Z(a, "disabled", t.busyOp !== null);
					}), G("click", r, () => ue(!1)), G("click", a, () => ue(!0)), K(e, n);
				};
				J(r, (e) => {
					t.onSaveProfile && e(i);
				});
				var a = H(r, 2), o = (e) => {
					var n = gf(), r = B(n), i = (e) => {
						var n = lv(), r = B(n), i = V(r, !0), a = H(r, 2);
						U(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, W(_).builtin ? "Confirm Reset" : "Confirm Delete"), Z(a, "disabled", t.busyOp !== null);
						}), G("click", r, de), G("click", a, () => L(d, null)), K(e, n);
					}, a = (e) => {
						var n = uv(), r = V(n, !0);
						U(() => {
							Z(n, "disabled", t.busyOp !== null), q(r, W(_).builtin ? "Reset Built-in" : "Delete Profile");
						}), G("click", n, () => L(d, R(W(_).id))), K(e, n);
					};
					J(r, (e) => {
						W(d) === W(_).id ? e(i) : e(a, -1);
					}), K(e, n);
				};
				J(a, (e) => {
					t.onDeleteProfile && W(se) && e(o);
				}), P(n), K(e, n);
			};
			J(lt, (e) => {
				(t.onSaveProfile || t.onDeleteProfile) && e(ut);
			});
			var pt = H(lt, 2), mt = (e) => {
				(function(e, t) {
					dt(t, !0), am(e, u0);
					let n = /* @__PURE__ */ F(() => t.initialDraft.id), r = /* @__PURE__ */ F(() => t.initialDraft.label), i = /* @__PURE__ */ F(() => t.initialDraft.hardware_hint), a = /* @__PURE__ */ F(() => t.initialDraft.base_model), o = /* @__PURE__ */ F(() => t.initialDraft.recipe), s = /* @__PURE__ */ F(() => t.initialDraft.secret_policy), c = /* @__PURE__ */ F(() => t.initialDraft.recover_verified_drafts), l = /* @__PURE__ */ F(() => t.initialDraft.min_examples), u = /* @__PURE__ */ F(() => t.initialDraft.max_seq_len), d = /* @__PURE__ */ F(() => t.initialDraft.lora_r), f = /* @__PURE__ */ F(() => t.initialDraft.lora_alpha), p = /* @__PURE__ */ F(() => t.initialDraft.checkpoint_interval_steps), m = /* @__PURE__ */ F(() => t.initialDraft.max_wall_secs), h = /* @__PURE__ */ F(() => t.initialDraft.quant_type), g = /* @__PURE__ */ F(() => t.initialDraft.export_gguf), _ = /* @__PURE__ */ F(() => t.initialDraft.packing), v = /* @__PURE__ */ F(() => t.initialDraft.use_liger_kernel), y = /* @__PURE__ */ F(() => t.initialDraft.allow_cpu_fallback), b = /* @__PURE__ */ F(() => {
						let e = W(n).trim().toLowerCase();
						return e.length === 0 ? "Profile ID is required." : e === "auto" ? "Profile ID \"auto\" is reserved for automatic hardware selection." : W(a).trim().length === 0 ? "Base model is required." : !Number.isInteger(W(l)) || W(l) < 1 || W(l) > 1e5 ? "Min verified examples must be an integer between 1 and 100,000." : !Number.isInteger(W(m)) || W(m) < 60 || W(m) > 604800 ? "Max wall time must be an integer between 60 and 604,800 seconds." : !Number.isInteger(W(p)) || W(p) < 1 || W(p) > 1e4 ? "Checkpoint interval must be an integer between 1 and 10,000 steps." : !Number.isInteger(W(u)) || W(u) < 128 || W(u) > 65536 ? "Max sequence length must be an integer between 128 and 65,536." : !Number.isInteger(W(d)) || W(d) < 4 || W(d) > 256 ? "LoRA rank (r) must be an integer between 4 and 256." : !Number.isInteger(W(f)) || W(f) < 4 || W(f) > 512 ? "LoRA alpha must be an integer between 4 and 512." : null;
					}), x = /* @__PURE__ */ F(() => t.busyOp === null && W(b) === null);
					var S = l0(), C = z(S), w = H(z(C), 2);
					P(C);
					var T = H(C, 4), E = z(T), D = H(z(E));
					X(D), P(E);
					var O = H(E, 2), k = H(z(O));
					X(k), P(O);
					var ee = H(O, 2), A = H(z(ee));
					X(A), P(ee), P(T);
					var te = H(T, 2), ne = z(te), re = H(z(ne));
					X(re), P(ne);
					var ie = H(ne, 2), ae = H(z(ie)), oe = z(ae);
					oe.value = oe.__value = "sft-dpo-lora";
					var j = H(oe);
					j.value = j.__value = "orpo-lora";
					var se = H(j);
					se.value = se.__value = "sft-lora", P(ae), um(ae), P(ie);
					var M = H(ie, 2), ce = H(z(M)), le = z(ce);
					le.value = le.__value = "redact";
					var ue = H(le);
					ue.value = ue.__value = "drop";
					var N = H(ue);
					N.value = N.__value = "off", P(ce), um(ce), P(M), P(te);
					var de = H(te, 2), fe = z(de), me = z(fe), he = H(me);
					X(he), P(fe);
					var ge = H(fe, 2), _e = H(z(ge));
					X(_e), P(ge);
					var et = H(ge, 2), tt = H(z(et));
					X(tt), P(et), P(de);
					var nt = H(de, 2), rt = z(nt), it = H(z(rt));
					X(it), P(rt);
					var at = H(rt, 2), ot = H(z(at));
					X(ot), P(at);
					var st = H(at, 2), ct = H(z(st));
					X(ct), P(st);
					var lt = H(st, 2), ut = H(z(lt));
					X(ut), P(lt), P(nt);
					var pt = H(nt, 2), mt = z(pt), ht = z(mt);
					X(ht), pe(2), P(mt);
					var gt = H(mt, 2), _t = z(gt);
					X(_t), pe(2), P(gt);
					var en = H(gt, 2), tn = z(en);
					X(tn), pe(2), P(en);
					var nn = H(en, 2), rn = z(nn);
					X(rn), pe(2), P(nn);
					var an = H(nn, 2), on = z(an);
					X(on), pe(2), P(an), P(pt);
					var sn = H(pt, 2);
					em(sn, 20, () => pg, (e) => e, (e, t) => {
						var n = s0(), r = {};
						U(() => {
							r !== (r = t) && (n.value = (n.__value = r) ?? "");
						}), K(e, n);
					}), P(sn);
					var cn = H(sn, 2);
					em(cn, 20, () => mg, (e) => e, (e, t) => {
						var n = s0(), r = {};
						U(() => {
							r !== (r = t) && (n.value = (n.__value = r) ?? "");
						}), K(e, n);
					}), P(cn);
					var ln = H(cn, 2), un = (e) => {
						var t = c0(), n = V(t, !0);
						U(() => q(n, W(b))), K(e, t);
					};
					J(ln, (e) => {
						W(b) && e(un);
					});
					var dn = V(H(ln, 2));
					P(S), U((e) => {
						q(me, `Max wall time (secs · ${e ?? ""}) `), Z(dn, "disabled", !W(x));
					}, [() => e_(W(m))]), G("click", w, function(...e) {
						t.onCancel?.apply(this, e);
					}), $(D, () => W(n), (e) => L(n, e)), $(k, () => W(r), (e) => L(r, e)), $(A, () => W(i), (e) => L(i, e)), $(re, () => W(a), (e) => L(a, e)), dm(ae, () => W(o), (e) => L(o, e)), dm(ce, () => W(s), (e) => L(s, e)), $(he, () => W(m), (e) => L(m, e)), $(_e, () => W(l), (e) => L(l, e)), $(tt, () => W(p), (e) => L(p, e)), $(it, () => W(u), (e) => L(u, e)), $(ot, () => W(d), (e) => L(d, e)), $(ct, () => W(f), (e) => L(f, e)), $(ut, () => W(h), (e) => L(h, e)), rh(ht, () => W(g), (e) => L(g, e)), rh(_t, () => W(c), (e) => L(c, e)), rh(tn, () => W(_), (e) => L(_, e)), rh(rn, () => W(v), (e) => L(v, e)), rh(on, () => W(y), (e) => L(y, e)), G("click", dn, async function() {
						let e = W(n).trim().toLowerCase();
						await t.onSave({
							id: e,
							label: W(r).trim() || e,
							hardware_hint: W(i).trim(),
							base_model: W(a).trim(),
							recipe: W(o),
							secret_policy: W(s),
							recover_verified_drafts: W(c),
							min_examples: W(l),
							max_seq_len: W(u),
							lora_r: W(d),
							lora_alpha: W(f),
							checkpoint_interval_steps: W(p),
							max_wall_secs: W(m),
							quant_type: W(h).trim() || t.initialDraft.quant_type,
							export_gguf: W(g),
							packing: W(_),
							use_liger_kernel: W(v),
							allow_cpu_fallback: W(y)
						});
					}), K(e, S), ft();
				})(e, {
					get busyOp() {
						return t.busyOp;
					},
					get initialDraft() {
						return W(M);
					},
					onSave: N,
					onCancel: () => L(l, !1)
				});
			};
			J(pt, (e) => {
				W(l) && t.onSaveProfile && e(mt);
			});
			var ht = H(pt, 2), gt = z(ht), _t = H(z(gt));
			oc(_t), P(gt);
			var en = H(gt, 2), tn = (e) => {
				var t = pv();
				em(H(z(t), 2), 16, () => a().capture_paths.slice(0, 6), (e) => e, (e, t) => {
					var n = fv(), r = V(n, !0);
					U((e) => {
						Q(n, "title", t), q(r, e);
					}, [() => u_(t)]), G("click", n, () => L(v, R(function(e, t) {
						let n = dh(e);
						return n.includes(t) ? e : n.length === 0 ? t : `${n.join("\n")}
${t}`;
					}(W(v), t)))), K(e, n);
				}), P(t), K(e, t);
			};
			J(en, (e) => {
				a() && a().capture_paths.length > 0 && e(tn);
			});
			var nn = H(en, 2), rn = (e) => {
				var t = hv(), n = z(t), r = V(n, !0), i = H(n, 2), a = (e) => {
					var t = mv();
					G("click", t, () => ce(W(_))), K(e, t);
				};
				J(i, (e) => {
					W(j) && e(a);
				}), P(t), U(() => {
					Q(n, "aria-expanded", W(c)), q(r, W(c) ? "Hide parameters" : "Customize parameters");
				}), G("click", n, () => L(c, !W(c))), K(e, t);
			};
			J(nn, (e) => {
				n() && e(rn);
			});
			var an = H(nn, 2), on = (e) => {
				var n = iy(), r = B(n), i = z(r), s = H(z(i));
				X(s), P(i);
				var c = H(i, 2), l = H(z(c));
				X(l), P(c);
				var u = H(c, 2), d = H(z(u)), f = z(d);
				f.value = f.__value = "sft-dpo-lora";
				var p = H(f);
				p.value = p.__value = "orpo-lora";
				var m = H(p);
				m.value = m.__value = "sft-lora", P(d), um(d), P(u), P(r);
				var h = H(r, 2);
				em(h, 20, () => pg, (e) => e, (e, t) => {
					var n = gv(), r = {};
					U(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), P(h);
				var g = H(h, 2), _ = (e) => {
					(function(e, t) {
						dt(t, !0), am(e, o0);
						let n = /* @__PURE__ */ I(!1), r = /* @__PURE__ */ I("Qwen3-4B");
						function i(e) {
							return e >= 1e6 ? `${(e / 1e6).toFixed(1)}M` : e >= 1e3 ? `${(e / 1e3).toFixed(1)}k` : String(e);
						}
						function a() {
							if (t.busyOp !== null) return;
							let e = W(r).trim();
							e && t.onSearch(e);
						}
						var o = a0(), s = z(o), c = V(s, !0), l = H(s, 2), u = (e) => {
							var o = i0(), s = z(o), c = z(s);
							X(c);
							var l = H(c, 2), u = V(l, !0);
							P(s);
							var d = H(s, 2), f = (e) => {
								var r = r0();
								em(r, 21, () => t.results, (e) => e.id, (e, r) => {
									var a = n0(), o = z(a), s = z(o), c = V(s, !0), l = H(s, 2), u = V(l), d = H(l, 2), f = (e) => {
										K(e, t0());
									};
									J(d, (e) => {
										W(r).gated && e(f);
									}), P(o);
									var p = H(o, 2);
									P(a), U((e, t) => {
										q(c, W(r).id), q(u, `${e ?? ""} dl · ${t ?? ""} likes`);
									}, [() => i(W(r).downloads), () => i(W(r).likes)]), G("click", p, () => {
										t.onPickModel(W(r).id), L(n, !1);
									}), K(e, a);
								}), P(r), K(e, r);
							};
							J(d, (e) => {
								t.results.length > 0 && e(f);
							}), P(o), U((e) => {
								Z(l, "disabled", e), q(u, t.busyOp === "Search Hugging Face" ? "Searching…" : "Search Hub");
							}, [() => t.busyOp !== null || W(r).trim().length === 0]), G("keydown", c, (e) => {
								e.key === "Enter" && (e.preventDefault(), a());
							}), $(c, () => W(r), (e) => L(r, e)), G("click", l, a), K(e, o);
						};
						J(l, (e) => {
							W(n) && e(u);
						}), P(o), U(() => {
							Q(s, "aria-expanded", W(n)), q(c, W(n) ? "Hide Hugging Face Search" : "Browse Hugging Face Models…");
						}), G("click", s, () => L(n, !W(n))), K(e, o), ft();
					})(e, {
						get busyOp() {
							return t.busyOp;
						},
						get results() {
							return o();
						},
						get onSearch() {
							return t.onSearchHf;
						},
						onPickModel: (e) => L(C, e)
					});
				};
				J(g, (e) => {
					t.onSearchHf && e(_);
				});
				var v = H(g, 2), ee = z(v), j = H(z(ee)), se = z(j);
				se.value = se.__value = "open_traffic";
				var M = H(se);
				M.value = M.__value = "benchmark_tasks", P(j), um(j), P(ee);
				var ce = H(ee, 2), le = H(z(ce)), ue = z(le);
				ue.value = ue.__value = "redact";
				var N = H(ue);
				N.value = N.__value = "drop";
				var de = H(N);
				de.value = de.__value = "off", P(le), um(le), P(ce);
				var fe = H(ce, 2), me = H(z(fe));
				X(me), P(fe);
				var he = H(fe, 2), ge = z(he), _e = H(ge);
				X(_e), P(he), P(v);
				var et = H(v, 2), tt = (e) => {
					var t = _v(), n = H(z(t));
					X(n), P(t), $(n, () => W(x), (e) => L(x, e)), K(e, t);
				}, nt = (e) => {
					var t = ey(), n = H(z(t));
					X(n), P(t), $(n, () => W(S), (e) => L(S, e)), K(e, t);
				};
				J(et, (e) => {
					W(b) === "benchmark_tasks" ? e(tt) : e(nt, -1);
				});
				var rt = H(et, 2), it = (e) => {
					var t = ty();
					em(H(z(t), 2), 16, () => a().task_suite_paths.slice(0, 6), (e) => e, (e, t) => {
						var n = fv(), r = V(n, !0);
						U((e) => {
							Q(n, "title", t), q(r, e);
						}, [() => u_(t)]), G("click", n, () => {
							W(b) === "benchmark_tasks" ? L(x, R(t)) : L(S, R(t));
						}), K(e, n);
					}), P(t), K(e, t);
				};
				J(rt, (e) => {
					a() && a().task_suite_paths.length > 0 && e(it);
				});
				var at = H(rt, 2), ot = z(at);
				X(ot), pe(2), P(at);
				var st = H(at, 2), ct = z(st);
				X(ct), pe(2), P(st);
				var lt = H(st, 2), ut = z(lt);
				X(ut), pe(2), P(lt);
				var pt = H(lt, 2), mt = z(pt);
				X(mt), pe(2), P(pt);
				var ht = H(pt, 2), gt = z(ht);
				X(gt), pe(2), P(ht);
				var _t = H(ht, 2), F = (e) => {
					var t = ry(), n = B(t), r = z(n);
					X(r), pe(2), P(n);
					var i = H(n, 2), a = (e) => {
						var t = ny(), n = z(t), r = H(z(n));
						X(r), P(n);
						var i = H(n, 2), a = H(z(i));
						X(a), P(i);
						var o = H(i, 2), s = H(z(o));
						X(s), P(o), P(t), $(r, () => W(ie), (e) => L(ie, e)), $(a, () => W(ae), (e) => L(ae, e)), $(s, () => W(oe), (e) => L(oe, e)), K(e, t);
					};
					J(i, (e) => {
						W(re) && e(a);
					}), rh(r, () => W(re), (e) => L(re, e)), K(e, t);
				};
				J(_t, (e) => {
					W(O) && e(F);
				}), U((e) => q(ge, `Max wall time (secs · ${e ?? ""}) `), [() => e_(W(k))]), $(s, () => W(y), (e) => L(y, e)), $(l, () => W(C), (e) => L(C, e)), dm(d, () => W(w), (e) => L(w, e)), dm(j, () => W(b), (e) => L(b, j.multiple ? pc(W(b), e) : e)), dm(le, () => W(T), (e) => L(T, e)), $(me, () => W(D), (e) => L(D, e)), $(_e, () => W(k), (e) => L(k, e)), rh(ot, () => W(E), (e) => L(E, e)), rh(ct, () => W(A), (e) => L(A, e)), rh(ut, () => W(te), (e) => L(te, e)), rh(mt, () => W(ne), (e) => L(ne, e)), rh(gt, () => W(O), (e) => L(O, e)), K(e, n);
			};
			J(an, (e) => {
				(!n() || W(c)) && e(on);
			});
			var sn = H(an, 2), cn = z(sn), ln = H(cn, 2);
			P(sn), P(ht), P(tt);
			var un = H(tt, 2), dn = (e) => {
				var n = ay(), r = z(n), i = z(r), a = H(z(i), 2), o = V(a, !0);
				P(i);
				var s = H(i, 2), c = V(H(z(s)), !0);
				P(s), P(r);
				var l = H(r, 2), u = V(l, !0), d = H(l, 2), f = z(d), p = V(H(z(f), 2));
				P(f);
				var m = H(f, 2), h = V(H(z(m), 2), !0);
				P(m);
				var g = H(m, 2), _ = V(H(z(g), 2), !0);
				P(g);
				var v = H(g, 2), y = V(H(z(v), 2), !0);
				P(v);
				var b = H(v, 2), x = V(H(z(b), 2));
				P(b);
				var S = H(b, 2), C = V(H(z(S), 2), !0);
				P(S), P(d), P(n), U((e) => {
					Y(a, 1, `pill ${e ?? ""}`, "svelte-1hxpfyd"), q(o, t.distillReport.status), q(c, t.distillReport.recipe), q(u, t.distillReport.detail), q(p, `${t.distillReport.prepare_stats.kept_examples ?? ""} / min ${t.distillReport.min_examples ?? ""}`), q(h, t.distillReport.prepare_stats.kept_dpo_pairs), q(_, t.distillReport.prepare_stats.kept_recovered_drafts), q(y, t.distillReport.prepare_stats.skipped_eval_or_control_leak), q(x, `${t.distillReport.prepare_stats.redacted_turns ?? ""} /
              ${t.distillReport.prepare_stats.skipped_secret_turns ?? ""}`), q(C, t.distillReport.prepare_stats.capture_lines_read);
				}, [() => {
					var e = t.distillReport.status;
					return e === "dry_run_ready" || e === "started" || e === "completed" ? "good" : e === "insufficient_yield" || e === "preempted" ? "warn" : "bad";
				}]), K(e, n);
			};
			J(un, (e) => {
				t.distillReport && e(dn);
			}), P(et);
			var fn = H(et, 2);
			(function(e, t) {
				dt(t, !0), am(e, h1);
				let n = lh(t, "discovered", 3, null), r = /* @__PURE__ */ I(""), i = /* @__PURE__ */ I("30"), a = /* @__PURE__ */ I(!0), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ F(() => String(W(i) ?? "").trim()), c = /* @__PURE__ */ F(() => {
					if (W(s).length === 0) return !0;
					let e = Number(W(s));
					return Number.isInteger(e) && e >= 1;
				}), l = /* @__PURE__ */ F(() => t.busyOp === null && W(r).trim().length > 0 && W(c) && (W(s).length > 0 || W(a)));
				async function u(e) {
					let n = function(e) {
						let t = e.path.trim();
						if (!t) throw Error("Capture JSONL path is required.");
						let n = fh(e.maxAgeDays, "Max age (days)");
						if (n === void 0 && !e.dropSecrets) throw Error("Specify max age (days) or enable dropping secret-bearing turns.");
						return {
							path: t,
							...n === void 0 ? {} : { max_age_days: n },
							drop_secrets: e.dropSecrets,
							check_emails: e.checkEmails,
							dry_run: e.dryRun
						};
					}({
						path: W(r),
						maxAgeDays: W(s),
						dropSecrets: W(a),
						checkEmails: W(o),
						dryRun: e
					});
					await t.onPruneCapture(n);
				}
				var d = m1(), f = H(z(d), 4), p = z(f), m = H(z(p));
				X(m), P(p);
				var h = H(p, 2), g = (e) => {
					var t = r1();
					em(H(z(t), 2), 16, () => n().capture_paths.slice(0, 6), (e) => e, (e, t) => {
						var n = n1(), i = V(n, !0);
						U((e) => {
							Q(n, "title", t), q(i, e);
						}, [() => u_(t)]), G("click", n, () => L(r, R(t))), K(e, n);
					}), P(t), K(e, t);
				};
				J(h, (e) => {
					n() && n().capture_paths.length > 0 && e(g);
				});
				var _ = H(h, 2), v = z(_), y = H(z(v));
				X(y), P(v), P(_);
				var b = H(_, 2), x = z(b);
				X(x), pe(2), P(b);
				var S = H(b, 2), C = z(S);
				X(C), pe(2), P(S);
				var w = H(S, 2), T = z(w), E = H(T, 2), D = H(E, 2);
				P(w), P(f);
				var O = H(f, 2), k = (e) => {
					var n = f1(), r = B(n), i = z(r), a = V(H(z(i), 2));
					P(i);
					var o = H(i, 2), s = V(H(z(o), 2));
					P(o);
					var c = H(o, 2), l = H(z(c), 2), u = V(l, !0);
					P(c);
					var d = H(c, 2), f = V(H(z(d), 2), !0);
					P(d);
					var p = H(d, 2), m = (e) => {
						var n = i1(), r = V(H(z(n), 2));
						P(n), U((e, t) => q(r, `${e ?? ""} →
            ${t ?? ""}`), [() => lg(t.captureSummary.oldest_ts_unix_secs), () => lg(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
					};
					J(p, (e) => {
						(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(m);
					}), P(r);
					var h = H(r, 2), g = (e) => {
						var n = d1(), r = z(n), i = V(H(z(r), 2));
						P(r);
						var a = H(r, 2);
						em(a, 21, () => t.captureSummary.sample_preview, (e) => e.line_number, (e, t) => {
							var n = u1(), r = z(n), i = z(r), a = V(i), o = H(i, 2), s = (e) => {
								K(e, a1());
							};
							J(o, (e) => {
								W(t).synthesized && e(s);
							});
							var c = H(o, 2), l = (e) => {
								var n = o1(), r = V(n);
								U(() => q(r, `${W(t).draft_count ?? ""} drafts`)), K(e, n);
							};
							J(c, (e) => {
								W(t).draft_count > 0 && e(l);
							});
							var u = H(c, 2), d = (e) => {
								K(e, s1());
							};
							J(u, (e) => {
								W(t).has_secret && e(d);
							}), P(r);
							var f = H(r, 2), p = (e) => {
								var n = c1(), r = H(z(n));
								P(n), U(() => q(r, ` ${W(t).prompt_preview ?? ""}`)), K(e, n);
							};
							J(f, (e) => {
								W(t).prompt_preview && e(p);
							});
							var m = H(f, 2), h = (e) => {
								var n = l1(), r = H(z(n));
								P(n), U(() => q(r, ` ${W(t).response_preview ?? ""}`)), K(e, n);
							};
							J(m, (e) => {
								W(t).response_preview && e(h);
							}), P(n), U(() => q(a, `Line #${W(t).line_number ?? ""}`)), K(e, n);
						}), P(a), P(n), U(() => q(i, `Showing first ${t.captureSummary.sample_preview.length ?? ""} of
            ${t.captureSummary.valid_json_lines ?? ""} valid turns`)), K(e, n);
					};
					J(h, (e) => {
						t.captureSummary.sample_preview && t.captureSummary.sample_preview.length > 0 && e(g);
					}), U((e) => {
						q(a, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(s, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(l, 1, sp(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-5504rd"), q(u, t.captureSummary.turns_with_secrets), q(f, e);
					}, [() => sg(t.captureSummary.file_bytes)]), K(e, n);
				};
				J(O, (e) => {
					t.captureSummary && e(k);
				});
				var ee = H(O, 2), A = (e) => {
					var n = p1(), r = z(n), i = H(z(r), 2), a = V(i, !0);
					P(r);
					var o = H(r, 2), s = z(o), c = V(H(z(s), 2));
					P(s);
					var l = H(s, 2), u = V(H(z(l), 2), !0);
					P(l);
					var d = H(l, 2), f = V(H(z(d), 2), !0);
					P(d), P(o), P(n), U(() => {
						Y(i, 1, sp(["pill", t.pruneSummary.dry_run ? "warn" : "good"]), "svelte-5504rd"), q(a, t.pruneSummary.dry_run ? "DRY RUN" : "APPLIED"), q(c, `${t.pruneSummary.lines_before ?? ""} → ${t.pruneSummary.lines_kept ?? ""}`), q(u, t.pruneSummary.lines_removed_age), q(f, t.pruneSummary.lines_removed_secrets);
					}), K(e, n);
				};
				J(ee, (e) => {
					t.pruneSummary && e(A);
				}), P(d), U((e) => {
					Z(T, "disabled", e), Z(E, "disabled", !W(l)), Z(D, "disabled", !W(l));
				}, [() => !W(r).trim() || t.busyOp !== null]), $(m, () => W(r), (e) => L(r, e)), $(y, () => W(i), (e) => L(i, e)), rh(x, () => W(a), (e) => L(a, e)), rh(C, () => W(o), (e) => L(o, e)), G("click", T, () => t.onInspectCapture(W(r).trim())), G("click", E, () => u(!0)), G("click", D, () => u(!1)), K(e, d), ft();
			})(z(fn), {
				get busyOp() {
					return t.busyOp;
				},
				get discovered() {
					return a();
				},
				get captureSummary() {
					return t.captureSummary;
				},
				get pruneSummary() {
					return t.pruneSummary;
				},
				get onInspectCapture() {
					return t.onInspectCapture;
				},
				get onPruneCapture() {
					return t.onPruneCapture;
				}
			}), P(fn);
			var pn = H(fn, 2);
			(function(e, t) {
				dt(t, !0), am(e, e0);
				let n = /* @__PURE__ */ I(""), r = /* @__PURE__ */ I("staging/ingested"), i = /* @__PURE__ */ I("auto"), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I("redact"), c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ F(() => t.busyOp === null && dh(W(n)).length > 0 && W(r).trim().length > 0);
				var u = _1(), d = H(z(u), 4), f = z(d), p = H(z(f));
				oc(p), P(f);
				var m = H(f, 2), h = z(m), g = H(z(h));
				X(g), P(h);
				var _ = H(h, 2), v = H(z(_)), y = z(v);
				y.value = y.__value = "auto";
				var b = H(y);
				b.value = b.__value = "chat";
				var x = H(b);
				x.value = x.__value = "tools";
				var S = H(x);
				S.value = S.__value = "completions";
				var C = H(S);
				C.value = C.__value = "text", P(v), um(v), P(_);
				var w = H(_, 2), T = H(z(w)), E = z(T);
				E.value = E.__value = "redact";
				var D = H(E);
				D.value = D.__value = "drop";
				var O = H(D);
				O.value = O.__value = "off", P(T), um(T), P(w), P(m);
				var k = H(m, 2), ee = z(k), A = H(z(ee));
				X(A), P(ee);
				var te = H(ee, 2), ne = H(z(te));
				X(ne), P(te), P(k);
				var re = H(k, 2), ie = z(re);
				X(ie), pe(2), P(re);
				var ae = V(H(re, 2));
				P(d);
				var oe = H(d, 2), j = (e) => {
					var n = g1(), r = z(n), i = V(H(z(r), 2));
					P(r);
					var a = H(r, 2), o = V(H(z(a), 2));
					P(a);
					var s = H(a, 2), c = V(H(z(s), 2), !0);
					P(s);
					var l = H(s, 2), u = H(z(l), 2), d = V(z(u), !0);
					P(u), P(l), P(n), U(() => {
						q(i, `${t.ingestManifest.kept_examples ?? ""} / ${t.ingestManifest.kept_val_examples ?? ""}`), q(o, `${t.ingestManifest.redacted_turns ?? ""} / ${t.ingestManifest.skipped_secret_turns ?? ""}`), q(c, t.ingestManifest.skipped_invalid), q(d, t.ingestManifest.train_sft_sha256);
					}), K(e, n);
				};
				J(oe, (e) => {
					t.ingestManifest && e(j);
				}), P(u), U(() => Z(ae, "disabled", !W(l))), $(p, () => W(n), (e) => L(n, e)), $(g, () => W(r), (e) => L(r, e)), dm(v, () => W(i), (e) => L(i, v.multiple ? pc(W(i), e) : e)), dm(T, () => W(s), (e) => L(s, T.multiple ? pc(W(s), e) : e)), $(A, () => W(a), (e) => L(a, e)), $(ne, () => W(o), (e) => L(o, e)), rh(ie, () => W(c), (e) => L(c, e)), G("click", ae, async function() {
					let e = function(e) {
						let t = dh(e.inputPathsRaw), n = e.outDir.trim();
						if (t.length === 0) throw Error("At least one input dataset path is required.");
						if (!n) throw Error("Dataset output directory is required.");
						let r = e.valPath.trim(), i = e.testPath.trim();
						return {
							input_paths: t,
							out_dir: n,
							format: e.format,
							...r ? { val_path: r } : {},
							...i ? { test_path: i } : {},
							secret_policy: e.secretPolicy,
							redact_emails: e.redactEmails
						};
					}({
						inputPathsRaw: W(n),
						outDir: W(r),
						format: W(i),
						valPath: W(a),
						testPath: W(o),
						secretPolicy: W(s),
						redactEmails: W(c)
					});
					await t.onIngestDataset(e);
				}), K(e, u), ft();
			})(z(pn), {
				get busyOp() {
					return t.busyOp;
				},
				get ingestManifest() {
					return t.ingestManifest;
				},
				get onIngestDataset() {
					return t.onIngestDataset;
				}
			}), P(pn);
			var mn = H(pn, 2);
			(function(e, t) {
				dt(t, !0), am(e, t1);
				let n = /* @__PURE__ */ I(""), r = /* @__PURE__ */ I("staging/dataset"), i = /* @__PURE__ */ I("open_traffic"), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I("redact"), c = /* @__PURE__ */ I(!0), l = /* @__PURE__ */ I("Qwen/Qwen3-4B"), u = /* @__PURE__ */ I("sft-dpo-lora"), d = /* @__PURE__ */ I("staging/dataset/train_sft.jsonl"), f = /* @__PURE__ */ I("staging/dataset/train_dpo.jsonl"), p = /* @__PURE__ */ I("staging/job-run"), m = /* @__PURE__ */ I(!1), h = /* @__PURE__ */ I(!1), g = /* @__PURE__ */ I(!1), _ = /* @__PURE__ */ I(!0), v = /* @__PURE__ */ F(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && (W(i) === "open_traffic" || W(a).trim().length > 0)), y = /* @__PURE__ */ F(() => t.busyOp === null && W(l).trim().length > 0 && W(d).trim().length > 0 && W(p).trim().length > 0 && (W(u) === "sft-lora" || W(f).trim().length > 0));
				var b = e1(), x = z(b), S = H(z(x), 2), C = z(S), w = H(z(C));
				X(w), P(C);
				var T = H(C, 2), E = H(z(T)), D = z(E);
				D.value = D.__value = "open_traffic";
				var O = H(D);
				O.value = O.__value = "benchmark_tasks", P(E), um(E), P(T);
				var k = H(T, 2), ee = (e) => {
					var t = f_(), n = H(z(t));
					X(n), P(t), $(n, () => W(a), (e) => L(a, e)), K(e, t);
				}, A = (e) => {
					var t = p_(), n = H(z(t));
					X(n), P(t), $(n, () => W(o), (e) => L(o, e)), K(e, t);
				};
				J(k, (e) => {
					W(i) === "benchmark_tasks" ? e(ee) : e(A, -1);
				});
				var te = H(k, 2), ne = z(te), re = H(z(ne));
				X(re), P(ne);
				var ie = H(ne, 2), ae = H(z(ie)), oe = z(ae);
				oe.value = oe.__value = "redact";
				var j = H(oe);
				j.value = j.__value = "drop";
				var se = H(j);
				se.value = se.__value = "off", P(ae), um(ae), P(ie), P(te);
				var M = H(te, 2), ce = z(M);
				X(ce), pe(2), P(M);
				var le = H(M, 2), ue = z(le), N = H(ue, 2);
				P(le);
				var de = H(le, 2), fe = (e) => {
					var n = h_(), r = z(n), i = V(H(z(r), 2));
					P(r);
					var a = H(r, 2), o = V(H(z(a), 2));
					P(a);
					var s = H(a, 2), c = H(z(s), 2), l = V(c, !0);
					P(s);
					var u = H(s, 2), d = V(H(z(u), 2), !0);
					P(u);
					var f = H(u, 2), p = (e) => {
						var n = m_(), r = V(H(z(n), 2));
						P(n), U((e, t) => q(r, `${e ?? ""} →
                ${t ?? ""}`), [() => lg(t.captureSummary.oldest_ts_unix_secs), () => lg(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
					};
					J(f, (e) => {
						(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(p);
					}), P(n), U((e) => {
						q(i, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(o, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(c, 1, sp(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-17jdxoj"), q(l, t.captureSummary.turns_with_secrets), q(d, e);
					}, [() => sg(t.captureSummary.file_bytes)]), K(e, n);
				};
				J(de, (e) => {
					t.captureSummary && e(fe);
				}), P(S), P(x);
				var me = H(x, 2), he = H(z(me), 2), ge = z(he), _e = H(z(ge));
				X(_e), P(ge);
				var et = H(ge, 2);
				em(et, 20, () => pg, (e) => e, (e, t) => {
					var n = g_(), r = {};
					U(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), P(et);
				var tt = H(et, 2), nt = H(z(tt)), rt = z(nt);
				rt.value = rt.__value = "sft-dpo-lora";
				var it = H(rt);
				it.value = it.__value = "orpo-lora";
				var at = H(it);
				at.value = at.__value = "sft-lora", P(nt), um(nt), P(tt);
				var ot = H(tt, 2), st = H(z(ot));
				X(st), P(ot);
				var ct = H(ot, 2), lt = (e) => {
					var t = __(), n = z(t), r = H(n);
					X(r), P(t), U(() => q(n, `${W(u) === "orpo-lora" ? "Preference pairs JSONL path (ORPO)" : "DPO JSONL path"} `)), $(r, () => W(f), (e) => L(f, e)), K(e, t);
				};
				J(ct, (e) => {
					(W(u) === "sft-dpo-lora" || W(u) === "orpo-lora") && e(lt);
				});
				var ut = H(ct, 2), pt = H(z(ut));
				X(pt), P(ut);
				var mt = H(ut, 2), ht = z(mt);
				X(ht), pe(2), P(mt);
				var gt = H(mt, 2), _t = z(gt);
				X(_t), pe(2), P(gt);
				var en = H(gt, 2), tn = z(en);
				X(tn), pe(2), P(en);
				var nn = H(en, 2), rn = z(nn);
				X(rn), pe(2), P(nn);
				var an = V(H(nn, 2));
				P(he), P(me), P(b), U((e) => {
					Z(ue, "disabled", e), Z(N, "disabled", !W(v)), Z(an, "disabled", !W(y));
				}, [() => !W(n).trim() || t.busyOp !== null]), $(w, () => W(n), (e) => L(n, e)), dm(E, () => W(i), (e) => L(i, E.multiple ? pc(W(i), e) : e)), $(re, () => W(r), (e) => L(r, e)), dm(ae, () => W(s), (e) => L(s, ae.multiple ? pc(W(s), e) : e)), rh(ce, () => W(c), (e) => L(c, e)), G("click", ue, () => t.onInspectCapture(W(n).trim())), G("click", N, async function() {
					let e = function(e) {
						let t = e.capturePath.trim(), n = e.outDir.trim();
						if (!t) throw Error("Capture JSONL path is required.");
						if (!n) throw Error("Dataset output directory is required.");
						if (e.mode === "open_traffic") {
							let r = e.holdoutTasksPath.trim();
							return {
								capture_paths: [t],
								out_dir: n,
								open_traffic: !0,
								...r ? { holdout_tasks_path: r } : {},
								secret_policy: e.secretPolicy,
								recover_verified_drafts: e.recoverVerifiedDrafts
							};
						}
						let r = e.tasksPath.trim();
						if (!r) throw Error("Benchmark tasks JSONL path is required unless open-traffic mode is selected.");
						return {
							capture_paths: [t],
							tasks_path: r,
							out_dir: n,
							open_traffic: !1,
							secret_policy: e.secretPolicy,
							recover_verified_drafts: e.recoverVerifiedDrafts
						};
					}({
						capturePath: W(n),
						outDir: W(r),
						mode: W(i),
						tasksPath: W(a),
						holdoutTasksPath: W(o),
						secretPolicy: W(s),
						recoverVerifiedDrafts: W(c)
					});
					await t.onPrepareDataset(e) && (L(d, `${e.out_dir}/train_sft.jsonl`), L(f, `${e.out_dir}/train_dpo.jsonl`));
				}), $(_e, () => W(l), (e) => L(l, e)), dm(nt, () => W(u), (e) => L(u, nt.multiple ? pc(W(u), e) : e)), $(st, () => W(d), (e) => L(d, e)), $(pt, () => W(p), (e) => L(p, e)), rh(ht, () => W(m), (e) => L(m, e)), rh(_t, () => W(h), (e) => L(h, e)), rh(tn, () => W(g), (e) => L(g, e)), rh(rn, () => W(_), (e) => L(_, e)), G("click", an, async function() {
					let e = function(e) {
						let t = e.baseModel.trim(), n = e.trainSftPath.trim(), r = e.outputDir.trim(), i = e.trainDpoPath.trim();
						if (!t) throw Error("Base model is required.");
						if (!n) throw Error("SFT JSONL path is required.");
						if (!r) throw Error("Output directory is required.");
						let a = e.recipe === "sft-dpo-lora" || e.recipe === "orpo-lora";
						if (a && !i) throw Error(`DPO JSONL path is required for recipe '${e.recipe}'.`);
						return {
							base_model: t,
							recipe: e.recipe,
							train_sft_path: n,
							...a ? { train_dpo_path: i } : {},
							output_dir: r,
							...e.packing === void 0 ? {} : { packing: e.packing },
							...e.useLigerKernel === void 0 ? {} : { use_liger_kernel: e.useLigerKernel },
							...e.allowCpuFallback === void 0 ? {} : { allow_cpu_fallback: e.allowCpuFallback },
							export_gguf: e.exportGguf
						};
					}({
						baseModel: W(l),
						recipe: W(u),
						trainSftPath: W(d),
						trainDpoPath: W(f),
						outputDir: W(p),
						packing: W(m),
						useLigerKernel: W(h),
						allowCpuFallback: W(g),
						exportGguf: W(_)
					});
					await t.onPlanJob(e);
				}), K(e, b), ft();
			})(z(mn), {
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
			}), P(mn), P(he), U(() => {
				Q(et, "hidden", !n() && W(s) !== "distill"), q(rt, n() ? "Quick Distill" : "One-Shot Distillation Wizard"), Z(cn, "disabled", !W(fe)), Z(ln, "disabled", !W(fe)), Q(fn, "hidden", n() || W(s) !== "hygiene"), Q(pn, "hidden", n() || W(s) !== "ingest"), Q(mn, "hidden", n() || W(s) !== "manual");
			}), $(_t, () => W(v), (e) => L(v, e)), G("click", cn, () => me(!0)), G("click", ln, () => me(!1)), K(e, he), ft();
		})(pr, {
			get busyOp() {
				return W(l);
			},
			get simpleMode() {
				return W(e);
			},
			get preflight() {
				return W(f);
			},
			get profiles() {
				return W(m);
			},
			get discovered() {
				return W(h);
			},
			get hfResults() {
				return W(ne);
			},
			get captureSummary() {
				return W(S);
			},
			get pruneSummary() {
				return W(C);
			},
			get distillReport() {
				return W(w);
			},
			get ingestManifest() {
				return W(T);
			},
			onDistill: async function(e) {
				await N(e.dry_run ? "Dry-run distill" : "Start distillation", async () => {
					let n = await mh(t.host, "distill", e);
					L(w, n), t.host.notifications.show({
						title: e.dry_run ? `Dry-run: ${n.status}` : `Distill: ${n.status}`,
						description: n.detail,
						tone: n.status === "dry_run_ready" || n.status === "started" || n.status === "completed" ? "success" : "warning"
					});
				}) && !e.dry_run && W(w)?.job && L(r, "jobs");
			},
			onSaveProfile: async function(e) {
				return N("Save profile", async () => {
					let n = await mh(t.host, "save_profile", e);
					n.profiles.length > 0 && L(m, n.profiles.slice()), ue("good", "Profile saved", `${n.profile.label} (${n.profile.id})`);
				});
			},
			onDeleteProfile: async function(e) {
				return N("Delete profile", async () => {
					let n = await mh(t.host, "delete_profile", { id: e });
					n.profiles.length > 0 && L(m, n.profiles.slice()), ue("good", n.reset_to_builtin ? "Built-in profile reset" : "Profile deleted", n.deleted_id);
				});
			},
			onSearchHf: function(e) {
				N("Search Hugging Face", async () => {
					let n = await mh(t.host, "search_hf", {
						query: e,
						kind: "models",
						limit: 8
					});
					L(ne, n.items.slice()), W(ne).length === 0 && ue("warn", "No Hugging Face models found", e);
				});
			},
			onInspectCapture: function(e) {
				N("Inspect capture", async () => {
					L(S, await mh(t.host, "capture_inspect", { path: e }));
				});
			},
			onPruneCapture: async function(e) {
				await N(e.dry_run ? "Preview capture prune" : "Prune capture", async () => {
					let n = await mh(t.host, "capture_prune", e);
					L(C, n), t.host.notifications.show({
						title: n.dry_run ? "Prune dry-run complete" : "Capture pruned",
						description: `${n.lines_before} → ${n.lines_kept} lines`,
						tone: n.dry_run ? "info" : "success"
					});
				});
			},
			onIngestDataset: async function(e) {
				await N("Ingest dataset", async () => {
					let n = await mh(t.host, "ingest_dataset", e);
					L(T, n), t.host.notifications.show({
						title: "Dataset ingested",
						description: `${n.kept_examples} training examples written`,
						tone: "success"
					});
				});
			},
			onPrepareDataset: async function(e) {
				return N("Prepare dataset", async () => {
					await mh(t.host, "prepare", e), t.host.notifications.show({
						title: "Dataset prepared",
						description: e.out_dir,
						tone: "success"
					});
				});
			},
			onPlanJob: async function(e) {
				await N("Plan job", async () => {
					let n = await mh(t.host, "plan_job", e);
					t.host.notifications.show({
						title: "Job planned",
						description: n.id,
						tone: "success"
					});
				}) && L(r, "jobs");
			}
		});
	}
	P(fr);
	var mr = H(fr, 2);
	(function(e, t) {
		dt(t, !0), am(e, rx);
		let n = lh(t, "discovered", 3, null), r = lh(t, "probeResult", 3, null), i = lh(t, "stageResult", 3, null), a = /* @__PURE__ */ I("Qwen/Qwen3-4B"), o = /* @__PURE__ */ I("staging/job-run/adapter"), s = /* @__PURE__ */ I("staging/job-run/export"), c = /* @__PURE__ */ I("Q4_K_M"), l = /* @__PURE__ */ F(() => t.busyOp === null && W(a).trim().length > 0 && W(o).trim().length > 0 && W(s).trim().length > 0);
		var u = nx(), d = z(u), f = z(d), p = z(f), m = H(z(p), 2), h = (e) => {
			var n = o8(), r = V(z(n), !0);
			P(n), U(() => q(r, t.slot.slot_dir)), K(e, n);
		};
		J(m, (e) => {
			t.slot?.slot_dir && e(h);
		}), P(p);
		var g = H(p, 2), _ = (e) => {
			var n = s8();
			U(() => Z(n, "disabled", t.busyOp !== null)), G("click", n, function(...e) {
				t.onRollback?.apply(this, e);
			}), K(e, n);
		};
		J(g, (e) => {
			t.slot?.rollback_available && e(_);
		}), P(f);
		var v = H(f, 2), y = (e) => {
			var n = g8(), r = H(z(n), 2), i = z(r), a = V(i, !0), o = H(i, 2), s = (e) => {
				K(e, c8());
			}, c = (e) => {
				K(e, l8());
			};
			J(o, (e) => {
				t.slot.active_file_exists ? e(s) : e(c, -1);
			}), P(r);
			var l = H(r, 4), u = V(l, !0), d = H(l, 4), f = z(d), p = V(f, !0), m = H(f, 2), h = (e) => {
				K(e, u8());
			}, g = (e) => {
				K(e, d8());
			}, _ = (e) => {
				K(e, f8());
			};
			J(m, (e) => {
				t.slot.active_sha256_verified === !0 ? e(h) : t.slot.active_sha256_verified === !1 ? e(g, 1) : e(_, -1);
			}), P(d);
			var v = H(d, 4), y = z(v), b = (e) => {
				var n = m8(), r = B(n), i = V(r, !0), a = H(r, 2), o = (e) => {
					K(e, p8());
				};
				J(a, (e) => {
					t.slot.rollback_available || e(o);
				}), U(() => q(i, t.slot.previous_gguf)), K(e, n);
			}, x = (e) => {
				K(e, h8());
			};
			J(y, (e) => {
				t.slot.previous_gguf ? e(b) : e(x, -1);
			}), P(v), P(n), U((e) => {
				q(a, t.slot.active_gguf ?? "—"), q(u, e), q(p, t.slot.active_sha256 ?? "—");
			}, [() => sg(t.slot.active_file_bytes)]), K(e, n);
		}, b = (e) => {
			var n = _8(), r = V(H(z(n)), !0);
			pe(), P(n), U(() => q(r, t.slot?.slot_dir ?? "default slot")), K(e, n);
		};
		J(v, (e) => {
			t.slot?.has_active ? e(y) : e(b, -1);
		}), P(d);
		var x = H(d, 2), S = (e) => {
			mb(e, {
				get slot() {
					return t.slot;
				},
				get busyOp() {
					return t.busyOp;
				},
				get probeResult() {
					return r();
				},
				get onTestEndpoint() {
					return t.onTestEndpoint;
				}
			});
		};
		J(x, (e) => {
			t.onTestEndpoint && e(S);
		});
		var C = H(x, 2), w = (e) => {
			(function(e, t) {
				dt(t, !0), am(e, cb);
				let n = lh(t, "discovered", 3, null), r = /* @__PURE__ */ I(!1), i = /* @__PURE__ */ I(""), a = /* @__PURE__ */ I(null), o = /* @__PURE__ */ I(null), s = /* @__PURE__ */ I(""), c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ F(() => n()?.eval_report_paths.find((e) => e.toLowerCase().includes("base")) ?? n()?.eval_report_paths[0] ?? ""), u = /* @__PURE__ */ F(() => n()?.eval_report_paths.find((e) => e.toLowerCase().includes("tuned")) ?? n()?.eval_report_paths[1] ?? ""), d = /* @__PURE__ */ F(() => W(a) ?? W(l)), f = /* @__PURE__ */ F(() => W(o) ?? W(u)), p = /* @__PURE__ */ F(() => t.busyOp === null && W(i).trim().length > 0 && W(d).trim().length > 0 && W(f).trim().length > 0);
				function m() {
					t.onPromote(function(e) {
						let t = e.candidateGguf.trim(), n = e.baseReportPath.trim(), r = e.tunedReportPath.trim();
						if (!t || !n || !r) throw Error("Candidate GGUF path, base report path, and tuned report path are required.");
						let i = e.slotDir?.trim();
						return {
							candidate_gguf: t,
							base_report_path: n,
							tuned_report_path: r,
							...i ? { slot_dir: i } : {},
							...e.allowUnverifiedDigest ? { allow_unverified_digest: !0 } : {}
						};
					}({
						candidateGguf: W(i),
						baseReportPath: W(d),
						tunedReportPath: W(f),
						slotDir: W(s),
						allowUnverifiedDigest: W(c)
					}));
				}
				var h = sb(), g = z(h), _ = H(z(g), 2), v = V(_, !0);
				P(g);
				var y = H(g, 2), b = (e) => {
					var n = ob(), r = B(n), l = z(r), u = H(z(l));
					X(u), P(l);
					var h = H(l, 2), g = H(z(h));
					X(g), P(h);
					var _ = H(h, 2), v = H(z(_));
					X(v), P(_), P(r);
					var y = H(r, 2), b = z(y), x = H(z(b));
					X(x), P(b);
					var S = H(b, 2), C = z(S);
					X(C), pe(2), P(S), P(y);
					var w = H(y, 2), T = z(w), E = V(T, !0);
					P(w), U(() => {
						_m(g, W(d)), _m(v, W(f)), Z(T, "disabled", !W(p)), q(E, t.busyOp === "Promote GGUF" ? "Verifying & Promoting…" : "Verify Gate & Promote GGUF");
					}), $(u, () => W(i), (e) => L(i, e)), G("input", g, (e) => L(a, R(e.currentTarget.value))), G("input", v, (e) => L(o, R(e.currentTarget.value))), $(x, () => W(s), (e) => L(s, e)), rh(C, () => W(c), (e) => L(c, e)), G("click", T, m), K(e, n);
				};
				J(y, (e) => {
					W(r) && e(b);
				}), P(h), U(() => {
					Q(_, "aria-expanded", W(r)), q(v, W(r) ? "Hide Form" : "Promote GGUF…");
				}), G("click", _, () => L(r, !W(r))), K(e, h), ft();
			})(e, {
				get discovered() {
					return n();
				},
				get busyOp() {
					return t.busyOp;
				},
				get onPromote() {
					return t.onPromote;
				}
			});
		};
		J(C, (e) => {
			t.onPromote && e(w);
		});
		var T = H(C, 2), E = (e) => {
			(function(e, t) {
				dt(t, !0), am(e, a8);
				let n = lh(t, "discovered", 3, null), r = /* @__PURE__ */ I(!1), i = /* @__PURE__ */ I("model"), a = /* @__PURE__ */ I(null), o = /* @__PURE__ */ I(null), s = /* @__PURE__ */ I("staging/hf-model-repo"), c = /* @__PURE__ */ I("your-org/Qwen3-4B-MoA-Distill-GGUF"), l = /* @__PURE__ */ I("Qwen/Qwen3-4B"), u = /* @__PURE__ */ I("your-org/moa-distill-dataset"), d = /* @__PURE__ */ I(null), f = /* @__PURE__ */ I(""), p = /* @__PURE__ */ I(""), m = /* @__PURE__ */ I("staging/prepared"), h = /* @__PURE__ */ I(null), g = /* @__PURE__ */ I("staging/hf-dataset-repo"), _ = /* @__PURE__ */ I("your-org/moa-distill-dataset"), v = /* @__PURE__ */ I("your-org/Qwen3-4B-MoA-Distill-GGUF"), y = /* @__PURE__ */ I(""), b = /* @__PURE__ */ F(() => n()?.eval_report_paths.find((e) => e.toLowerCase().includes("base")) ?? n()?.eval_report_paths[0] ?? ""), x = /* @__PURE__ */ F(() => n()?.eval_report_paths.find((e) => e.toLowerCase().includes("tuned")) ?? n()?.eval_report_paths[1] ?? ""), S = /* @__PURE__ */ F(() => t.slot?.active_gguf ? u_(t.slot.active_gguf) : "model-Q4_K_M.gguf"), C = /* @__PURE__ */ F(() => n()?.task_suite_paths[0] ?? ""), w = /* @__PURE__ */ F(() => W(a) ?? W(b)), T = /* @__PURE__ */ F(() => W(o) ?? W(x)), E = /* @__PURE__ */ F(() => W(d) ?? W(S)), D = /* @__PURE__ */ F(() => W(h) ?? W(C)), O = /* @__PURE__ */ F(() => t.busyOp === null && W(w).trim().length > 0 && W(T).trim().length > 0 && W(s).trim().length > 0 && W(c).trim().length > 0 && W(l).trim().length > 0 && W(u).trim().length > 0 && W(E).trim().length > 0), k = /* @__PURE__ */ F(() => t.busyOp === null && t.onStageHfDataset !== void 0 && W(m).trim().length > 0 && W(D).trim().length > 0 && W(g).trim().length > 0 && W(_).trim().length > 0);
				function ee() {
					t.onStageHfModel(function(e) {
						let t = e.baseReportPath.trim(), n = e.tunedReportPath.trim(), r = e.outDir.trim(), i = e.repoId.trim(), a = e.baseModel.trim(), o = e.datasetRepoId.trim(), s = e.quantGgufName.trim();
						if (!t || !n || !r || !i || !a || !o || !s) throw Error("Base/tuned reports, output directory, repo ID, base model, dataset repo ID, and GGUF filename are required.");
						let c = e.adapterDir?.trim(), l = e.quantGgufSha256?.trim(), u = e.quantizedBy?.trim();
						return {
							base_report_path: t,
							tuned_report_path: n,
							out_dir: r,
							repo_id: i,
							base_model: a,
							dataset_repo_id: o,
							quant_gguf_name: s,
							...c ? { adapter_dir: c } : {},
							...l ? { quant_gguf_sha256: l } : {},
							...e.quantGgufBytes != null && e.quantGgufBytes > 0 ? { quant_gguf_bytes: e.quantGgufBytes } : {},
							...u ? { quantized_by: u } : {}
						};
					}({
						baseReportPath: W(w),
						tunedReportPath: W(T),
						outDir: W(s),
						repoId: W(c),
						baseModel: W(l),
						datasetRepoId: W(u),
						quantGgufName: W(E),
						adapterDir: W(f),
						quantGgufSha256: t.slot?.active_sha256,
						quantGgufBytes: t.slot?.active_file_bytes,
						quantizedBy: W(p)
					}));
				}
				function A() {
					t.onStageHfDataset && t.onStageHfDataset(function(e) {
						let t = e.preparedDir.trim(), n = e.tasksPath.trim(), r = e.outDir.trim(), i = e.repoId.trim();
						if (!t || !n || !r || !i) throw Error("Prepared directory, benchmark tasks path, output directory, and repo ID are required.");
						let a = e.modelRepoId?.trim(), o = e.domainSummary?.trim(), s = e.captureNote?.trim();
						return {
							prepared_dir: t,
							tasks_path: n,
							out_dir: r,
							repo_id: i,
							...a ? { model_repo_id: a } : {},
							...o ? { domain_summary: o } : {},
							...s ? { capture_note: s } : {}
						};
					}({
						preparedDir: W(m),
						tasksPath: W(D),
						outDir: W(g),
						repoId: W(_),
						modelRepoId: W(v),
						domainSummary: W(y)
					}));
				}
				var te = i8(), ne = z(te), re = H(z(ne), 2), ie = V(re, !0);
				P(ne);
				var ae = H(ne, 2), oe = (e) => {
					var n = t8(), r = B(n), b = (e) => {
						var t = hb(), n = z(t), r = H(n, 2);
						P(t), U(() => {
							Y(n, 1, sp(["kind-btn", W(i) === "model" && "active"]), "svelte-ybmjne"), Q(n, "aria-pressed", W(i) === "model"), Y(r, 1, sp(["kind-btn", W(i) === "dataset" && "active"]), "svelte-ybmjne"), Q(r, "aria-pressed", W(i) === "dataset");
						}), G("click", n, () => L(i, "model")), G("click", r, () => L(i, "dataset")), K(e, t);
					};
					J(r, (e) => {
						t.onStageHfDataset && e(b);
					});
					var x = H(r, 2), S = (e) => {
						var n = _b(), r = B(n), i = z(r), m = H(z(i));
						X(m), P(i);
						var h = H(i, 2), g = H(z(h));
						X(g), P(h);
						var _ = H(h, 2), v = H(z(_));
						X(v), P(_), P(r);
						var y = H(r, 2), b = z(y), x = H(z(b));
						X(x), P(b);
						var S = H(b, 2), C = H(z(S));
						X(C), P(S);
						var D = H(S, 2), k = H(z(D));
						X(k), P(D), P(y);
						var A = H(y, 2);
						em(A, 20, () => pg, (e) => e, (e, t) => {
							var n = gb(), r = {};
							U(() => {
								r !== (r = t) && (n.value = (n.__value = r) ?? "");
							}), K(e, n);
						}), P(A);
						var te = H(A, 2), ne = z(te), re = H(z(ne));
						X(re), P(ne);
						var ie = H(ne, 2), ae = H(z(ie));
						X(ae), P(ie);
						var oe = H(ie, 2), j = H(z(oe));
						X(j), P(oe), P(te);
						var se = H(te, 2), M = z(se), ce = V(M, !0);
						P(se), U(() => {
							_m(m, W(w)), _m(g, W(T)), _m(re, W(E)), Z(M, "disabled", !W(O)), q(ce, t.busyOp === "Stage HF model" ? "Staging…" : "Stage Sanitized Model Repo");
						}), G("input", m, (e) => L(a, R(e.currentTarget.value))), G("input", g, (e) => L(o, R(e.currentTarget.value))), $(v, () => W(s), (e) => L(s, e)), $(x, () => W(c), (e) => L(c, e)), $(C, () => W(l), (e) => L(l, e)), $(k, () => W(u), (e) => L(u, e)), G("input", re, (e) => L(d, R(e.currentTarget.value))), $(ae, () => W(f), (e) => L(f, e)), $(j, () => W(p), (e) => L(p, e)), G("click", M, ee), K(e, n);
					}, C = (e) => {
						var n = e8(), r = B(n), i = z(r), a = H(z(i));
						X(a), P(i);
						var o = H(i, 2), s = H(z(o));
						X(s), P(o);
						var c = H(o, 2), l = H(z(c));
						X(l), P(c), P(r);
						var u = H(r, 2), d = z(u), f = H(z(d));
						X(f), P(d);
						var p = H(d, 2), b = H(z(p));
						X(b), P(p);
						var x = H(p, 2), S = H(z(x));
						X(S), P(x), P(u);
						var C = H(u, 2), w = z(C), T = V(w, !0);
						P(C), U(() => {
							_m(s, W(D)), Z(w, "disabled", !W(k)), q(T, t.busyOp === "Stage HF dataset" ? "Staging…" : "Stage Sanitized Dataset Repo");
						}), $(a, () => W(m), (e) => L(m, e)), G("input", s, (e) => L(h, R(e.currentTarget.value))), $(l, () => W(g), (e) => L(g, e)), $(f, () => W(_), (e) => L(_, e)), $(b, () => W(v), (e) => L(v, e)), $(S, () => W(y), (e) => L(y, e)), G("click", w, A), K(e, n);
					};
					J(x, (e) => {
						W(i) === "model" ? e(S) : e(C, -1);
					}), K(e, n);
				};
				J(ae, (e) => {
					W(r) && e(oe);
				});
				var j = H(ae, 2), se = (e) => {
					var n = r8(), r = z(n), i = z(r), a = V(H(z(i)), !0);
					pe(), P(i);
					var o = H(i, 2), s = (e) => {
						var n = n8();
						G("click", n, () => t.onCopy("HF upload command", t.stageResult.upload_cmd)), K(e, n);
					};
					J(o, (e) => {
						t.onCopy && e(s);
					}), P(r);
					var c = V(H(r, 2), !0);
					P(n), U(() => {
						q(a, t.stageResult.staged_dir), q(c, t.stageResult.upload_cmd);
					}), K(e, n);
				};
				J(j, (e) => {
					t.stageResult && e(se);
				}), P(te), U(() => {
					Q(re, "aria-expanded", W(r)), q(ie, W(r) ? "Hide Form" : "Configure Staging…");
				}), G("click", re, () => L(r, !W(r))), K(e, te), ft();
			})(e, {
				get slot() {
					return t.slot;
				},
				get discovered() {
					return n();
				},
				get busyOp() {
					return t.busyOp;
				},
				get stageResult() {
					return i();
				},
				get onStageHfModel() {
					return t.onStageHfModel;
				},
				get onStageHfDataset() {
					return t.onStageHfDataset;
				},
				get onCopy() {
					return t.onCopy;
				}
			});
		};
		J(T, (e) => {
			t.onStageHfModel && e(E);
		});
		var D = H(T, 2), O = H(z(D), 4), k = z(O), ee = H(z(k));
		X(ee), P(k);
		var A = H(k, 2), te = H(z(A));
		X(te), P(A);
		var ne = H(A, 2), re = H(z(ne));
		X(re), P(ne);
		var ie = H(ne, 2), ae = H(z(ie));
		X(ae), P(ie), P(O);
		var oe = H(O, 2);
		em(oe, 20, () => pg, (e) => e, (e, t) => {
			var n = ex(), r = {};
			U(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), P(oe);
		var j = H(oe, 2);
		em(j, 20, () => mg, (e) => e, (e, t) => {
			var n = ex(), r = {};
			U(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), P(j);
		var se = H(j, 2), M = V(se), ce = H(se, 2), le = (e) => {
			var n = tx(), r = B(n), i = H(z(r), 2), a = V(z(i), !0);
			P(i);
			var o = H(i, 4), s = V(z(o), !0);
			P(o);
			var c = H(o, 4), l = V(z(c), !0);
			P(c), P(r);
			var u = V(H(r, 2));
			U((e, n, r) => {
				q(a, t.exportPlan.fused_safetensors_dir), q(s, t.exportPlan.bf16_gguf), q(l, t.exportPlan.quant_gguf), q(u, `${e ?? ""}
${n ?? ""}
${r ?? ""}`);
			}, [
				() => t.exportPlan.convert_cmd.join(" "),
				() => t.exportPlan.quantize_cmd.join(" "),
				() => t.exportPlan.serve_verify_cmd.join(" ")
			]), K(e, n);
		};
		J(ce, (e) => {
			t.exportPlan && e(le);
		}), P(D), P(u), U(() => Z(M, "disabled", !W(l))), $(ee, () => W(a), (e) => L(a, e)), $(te, () => W(o), (e) => L(o, e)), $(re, () => W(s), (e) => L(s, e)), $(ae, () => W(c), (e) => L(c, e)), G("click", M, function() {
			t.onPreviewExportPlan(function(e) {
				let t = e.baseModel.trim(), n = e.adapterDir.trim(), r = e.workDir.trim(), i = e.quantType.trim() || "Q4_K_M";
				if (!t || !n || !r) throw Error("Base model, adapter directory, and work directory are required.");
				return {
					base_model: t,
					adapter_dir: n,
					work_dir: r,
					quant_type: i
				};
			}({
				baseModel: W(a),
				adapterDir: W(o),
				workDir: W(s),
				quantType: W(c)
			}));
		}), K(e, u), ft();
	})(z(mr), {
		get slot() {
			return W(_);
		},
		get discovered() {
			return W(h);
		},
		get busyOp() {
			return W(l);
		},
		get exportPlan() {
			return W(re);
		},
		get probeResult() {
			return W(ee);
		},
		get stageResult() {
			return W(A);
		},
		onRollback: st,
		onPromote: function(e) {
			N("Promote GGUF", async () => {
				await mh(t.host, "promote", e), ue("good", "Standalone GGUF promoted", u_(e.candidate_gguf));
			});
		},
		onPreviewExportPlan: function(e) {
			N("Export plan", async () => {
				L(re, await mh(t.host, "export_plan", e));
			});
		},
		onTestEndpoint: ct,
		onStageHfModel: function(e) {
			N("Stage HF model", async () => {
				L(A, await mh(t.host, "stage_hf_model", e)), ue("good", "Model staged for Hugging Face", W(A).staged_dir);
			});
		},
		onStageHfDataset: function(e) {
			N("Stage HF dataset", async () => {
				L(A, await mh(t.host, "stage_hf_dataset", e)), ue("good", "Dataset staged for Hugging Face", W(A).staged_dir);
			});
		},
		onCopy: lt
	}), P(mr), P(ut), U((e) => {
		sm(ut, e), q(tn, t.page.label), Y(sn, 1, sp(["mode-btn", W(n) === "simple" && "active"]), "svelte-1qah6rb"), Q(sn, "aria-pressed", W(n) === "simple"), Y(cn, 1, sp(["mode-btn", W(n) === "advanced" && "active"]), "svelte-1qah6rb"), Q(cn, "aria-pressed", W(n) === "advanced"), Y(ln, 1, sp(["btn", W(a) && "active-btn"]), "svelte-1qah6rb"), Q(ln, "aria-expanded", W(a)), Z(un, "disabled", W(l) !== null), Y(_n, 1, sp(["tab", W(r) === "jobs" && "active"]), "svelte-1qah6rb"), Q(_n, "aria-current", W(r) === "jobs" ? "page" : void 0), q(er, `Jobs (${W(g).length ?? ""})`), Y(rr, 1, sp(["tab", W(r) === "distill" && "active"]), "svelte-1qah6rb"), Q(rr, "aria-current", W(r) === "distill" ? "page" : void 0), q(ir, W(n) === "simple" ? "Quick Distill" : "Distill & Data"), Q(dr, "hidden", W(n) !== "advanced" || W(r) !== "evaluate"), Q(fr, "hidden", W(r) !== "distill"), Q(mr, "hidden", W(n) !== "advanced" || W(r) !== "slot");
	}, [() => d_(t.host.appearance)]), G("click", sn, () => s("simple")), G("click", cn, () => s("advanced")), G("click", ln, () => L(a, !W(a))), G("click", un, () => le(!0, !1)), G("click", _n, () => L(r, "jobs")), G("click", rr, () => L(r, "distill")), K(e, ut), ft();
}
ac(["click"]);
// node_modules/svelte/src/reactivity/set.js
var c9 = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], l9 = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], u9 = !1, d9 = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ I(0);
	#n = /* @__PURE__ */ I(0);
	#r = _l || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		u9 || this.#a();
	}
	#i(e) {
		return _l === this.#r ? /* @__PURE__ */ I(e) : li(e);
	}
	#a() {
		u9 = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of c9) t[e] = function(...t) {
			return W(this.#t), n[e].apply(this, t);
		};
		for (let r of l9) t[r] = function(...t) {
			W(this.#t);
			var i = n[r].apply(this, t);
			return new e(i);
		};
	}
	has(e) {
		var t = super.has(e), n = this.#e, r = n.get(e);
		if (r === void 0) {
			if (!t) return W(this.#t), !1;
			r = this.#i(!0), n.set(e, r);
		}
		return W(r), t;
	}
	add(e) {
		return di(this.#t), super.has(e) || (super.add(e), fi(this.#n, super.size), hi(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		di(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), fi(n, !1)), r && (fi(this.#n, super.size), hi(this.#t)), r;
	}
	clear() {
		if (di(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) fi(t, !1);
			e.clear(), fi(this.#n, 0), hi(this.#t);
		}
	}
	keys() {
		return this.values();
	}
	values() {
		return W(this.#t), super.values();
	}
	entries() {
		return W(this.#t), super.entries();
	}
	[Symbol.iterator]() {
		return this.keys();
	}
	get size() {
		return W(this.#n);
	}
}, 
// src/GuardrailsSection.svelte
f9 = /* @__PURE__ */ n("<section class=\"guardrails svelte-1d3b9og\"><header class=\"hdr svelte-1d3b9og\"><h3 class=\"svelte-1d3b9og\"> </h3> <p class=\"sub svelte-1d3b9og\">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class=\"grid svelte-1d3b9og\"><label class=\"field toggle svelte-1d3b9og\"><input type=\"checkbox\" class=\"svelte-1d3b9og\"/> <span>Preempt active training immediately when local inference starts</span></label> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-resume\">Auto-resume idle cooldown (s, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-resume\" type=\"number\" min=\"0\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-temp\">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-temp\" type=\"number\" min=\"0\" max=\"110\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-min-disk\">Min free disk headroom (GiB, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-min-disk\" type=\"number\" min=\"0\" max=\"10000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-power\">Max Jetson / desktop NVIDIA GPU power (mW, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-power\" type=\"number\" min=\"0\" max=\"1000000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-wall\">Max wall time per job (s, 0 or 60–604800)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-wall\" type=\"number\" min=\"0\" max=\"604800\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div></div> <div class=\"divider svelte-1d3b9og\"></div> <header class=\"hdr svelte-1d3b9og\"><h4 class=\"svelte-1d3b9og\">Autonomous Idle-GPU Auto-Distill (Opt-In)</h4> <p class=\"sub svelte-1d3b9og\">When enabled, idle GPUs periodically check for new MoA captures and launch bounded training\n      automatically using your chosen hardware profile.</p></header> <div class=\"grid svelte-1d3b9og\"><label class=\"field toggle svelte-1d3b9og\"><input type=\"checkbox\" class=\"svelte-1d3b9og\"/> <span>Enable autonomous idle-GPU distillation when new captures accumulate</span></label> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-cap\">Watched capture JSONL path (optional, defaults to env)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-cap\" type=\"text\" placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-min\">Auto-distill min verified examples (1–100000)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-min\" type=\"number\" min=\"1\" max=\"100000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-profile\">Auto-distill hardware profile ID</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-profile\" type=\"text\" placeholder=\"edge\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-cooldown\">Auto-distill cooldown (s, 60–604800)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-cooldown\" type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div></div></section>"), p9 = {
	hash: "svelte-1d3b9og",
	code: ".guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:12px;padding:14px 16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og),\n  .hdr.svelte-1d3b9og h4:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.divider.svelte-1d3b9og {border-top:1px solid var(--md-border-soft);}.sub.svelte-1d3b9og {color:var(--md-muted);font-size:0.85rem;margin:0;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;font-size:0.85rem;gap:6px;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type=\"number\"].svelte-1d3b9og,\n  input[type=\"text\"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 10px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}input.svelte-1d3b9og:focus-visible,\n  button.svelte-1d3b9og:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}"
};
function m9(e, t) {
	dt(t, !0), am(e, p9);
	function n(e, t) {
		return t === "preempt_on_inference" ? !!(e.preempt_on_inference ?? !0) : t === "auto_distill_enabled" ? !!(e.auto_distill_enabled ?? !1) : t === "auto_distill_capture_path" ? String(e.auto_distill_capture_path ?? "") : t === "auto_distill_profile" ? String(e.auto_distill_profile ?? "edge") : Number(t === "auto_distill_min_examples" ? e.auto_distill_min_examples ?? 25 : t === "auto_distill_cooldown_secs" ? e.auto_distill_cooldown_secs ?? 3600 : e[t] ?? 0);
	}
	let r = /* @__PURE__ */ I({}), i = /* @__PURE__ */ I({}), a = new d9(), o = /* @__PURE__ */ F(() => {
		let e = t.host.config.visible.settings ?? {};
		return {
			preempt_on_inference: W(r).preempt_on_inference ?? n(e, "preempt_on_inference"),
			auto_resume_idle_secs: W(r).auto_resume_idle_secs ?? n(e, "auto_resume_idle_secs"),
			max_temp_celsius: W(r).max_temp_celsius ?? n(e, "max_temp_celsius"),
			min_free_disk_gib: W(r).min_free_disk_gib ?? n(e, "min_free_disk_gib"),
			max_power_mw: W(r).max_power_mw ?? n(e, "max_power_mw"),
			max_wall_secs: W(r).max_wall_secs ?? n(e, "max_wall_secs"),
			auto_distill_enabled: W(r).auto_distill_enabled ?? n(e, "auto_distill_enabled"),
			auto_distill_capture_path: W(r).auto_distill_capture_path ?? n(e, "auto_distill_capture_path"),
			auto_distill_min_examples: W(r).auto_distill_min_examples ?? n(e, "auto_distill_min_examples"),
			auto_distill_profile: W(r).auto_distill_profile ?? n(e, "auto_distill_profile"),
			auto_distill_cooldown_secs: W(r).auto_distill_cooldown_secs ?? n(e, "auto_distill_cooldown_secs")
		};
	});
	function s(e) {
		let t = W(i)[e];
		return t === void 0 ? W(o)[e] : t;
	}
	function c(e, t) {
		L(i, {
			...W(i),
			[e]: t
		});
	}
	function l(e) {
		if (!(e in W(i))) return;
		let t = { ...W(i) };
		delete t[e], L(i, t);
	}
	async function u(e, o) {
		a.add(e);
		try {
			let a = await t.host.config.requestMutation({
				plugin: t.host.plugin.name,
				settings: { [e]: o }
			}), s = a?.settings && Object.hasOwn(a.settings, e) ? n(a.settings, e) : o;
			L(r, {
				...W(r),
				[e]: s
			}), W(i)[e] === o && l(e), t.host.notifications.show({
				title: "Guardrail updated",
				description: `${e} = ${String(s)}`,
				tone: "success"
			});
		} catch (n) {
			W(i)[e] === o && l(e), t.host.notifications.show({
				title: "Failed updating guardrail",
				description: fg(n),
				tone: "error"
			});
		} finally {
			a.delete(e);
		}
	}
	var d = f9(), f = z(d), p = V(z(f), !0);
	pe(2), P(f);
	var m = H(f, 2), h = z(m), g = z(h);
	X(g), pe(2), P(h);
	var _ = H(h, 2), v = H(z(_), 2), y = z(v);
	X(y);
	var b = H(y, 2);
	P(v), P(_);
	var x = H(_, 2), S = H(z(x), 2), C = z(S);
	X(C);
	var w = H(C, 2);
	P(S), P(x);
	var T = H(x, 2), E = H(z(T), 2), D = z(E);
	X(D);
	var O = H(D, 2);
	P(E), P(T);
	var k = H(T, 2), ee = H(z(k), 2), A = z(ee);
	X(A);
	var te = H(A, 2);
	P(ee), P(k);
	var ne = H(k, 2), re = H(z(ne), 2), ie = z(re);
	X(ie);
	var ae = H(ie, 2);
	P(re), P(ne), P(m);
	var oe = H(m, 6), j = z(oe), se = z(j);
	X(se), pe(2), P(j);
	var M = H(j, 2), ce = H(z(M), 2), le = z(ce);
	X(le);
	var ue = H(le, 2);
	P(ce), P(M);
	var N = H(M, 2), de = H(z(N), 2), fe = z(de);
	X(fe);
	var me = H(fe, 2);
	P(de), P(N);
	var he = H(N, 2), ge = H(z(he), 2), _e = z(ge);
	X(_e);
	var et = H(_e, 2);
	P(ge), P(he);
	var tt = H(he, 2), nt = H(z(tt), 2), rt = z(nt);
	X(rt);
	var it = H(rt, 2);
	P(nt), P(tt), P(oe), P(d), U((e, n, r, i, a, o, s, c, l, u, f, m, h, _, v, x, S, T, E, k, ee, ne, re) => {
		sm(d, e), q(p, t.section.title), eh(g, n), Z(g, "disabled", r), _m(y, i), Z(b, "disabled", a), _m(C, o), Z(w, "disabled", s), _m(D, c), Z(O, "disabled", l), _m(A, u), Z(te, "disabled", f), _m(ie, m), Z(ae, "disabled", h), eh(se, _), Z(se, "disabled", v), _m(le, x), Z(ue, "disabled", S), _m(fe, T), Z(me, "disabled", E), _m(_e, k), Z(et, "disabled", ee), _m(rt, ne), Z(it, "disabled", re);
	}, [
		() => d_(t.host.appearance),
		() => s("preempt_on_inference"),
		() => a.has("preempt_on_inference"),
		() => s("auto_resume_idle_secs"),
		() => a.has("auto_resume_idle_secs"),
		() => s("max_temp_celsius"),
		() => a.has("max_temp_celsius"),
		() => s("min_free_disk_gib"),
		() => a.has("min_free_disk_gib"),
		() => s("max_power_mw"),
		() => a.has("max_power_mw"),
		() => s("max_wall_secs"),
		() => a.has("max_wall_secs"),
		() => s("auto_distill_enabled"),
		() => a.has("auto_distill_enabled"),
		() => s("auto_distill_capture_path"),
		() => a.has("auto_distill_capture_path"),
		() => s("auto_distill_min_examples"),
		() => a.has("auto_distill_min_examples"),
		() => s("auto_distill_profile"),
		() => a.has("auto_distill_profile"),
		() => s("auto_distill_cooldown_secs"),
		() => a.has("auto_distill_cooldown_secs")
	]), G("change", g, (e) => {
		let t = e.currentTarget.checked;
		c("preempt_on_inference", t), u("preempt_on_inference", t);
	}), G("input", y, (e) => c("auto_resume_idle_secs", Number(e.currentTarget.value))), G("click", b, () => u("auto_resume_idle_secs", s("auto_resume_idle_secs"))), G("input", C, (e) => c("max_temp_celsius", Number(e.currentTarget.value))), G("click", w, () => u("max_temp_celsius", s("max_temp_celsius"))), G("input", D, (e) => c("min_free_disk_gib", Number(e.currentTarget.value))), G("click", O, () => u("min_free_disk_gib", s("min_free_disk_gib"))), G("input", A, (e) => c("max_power_mw", Number(e.currentTarget.value))), G("click", te, () => u("max_power_mw", s("max_power_mw"))), G("input", ie, (e) => c("max_wall_secs", Number(e.currentTarget.value))), G("click", ae, () => u("max_wall_secs", s("max_wall_secs"))), G("change", se, (e) => {
		let t = e.currentTarget.checked;
		c("auto_distill_enabled", t), u("auto_distill_enabled", t);
	}), G("input", le, (e) => c("auto_distill_capture_path", e.currentTarget.value)), G("click", ue, () => u("auto_distill_capture_path", s("auto_distill_capture_path"))), G("input", fe, (e) => c("auto_distill_min_examples", Number(e.currentTarget.value))), G("click", me, () => u("auto_distill_min_examples", s("auto_distill_min_examples"))), G("input", _e, (e) => c("auto_distill_profile", e.currentTarget.value)), G("click", et, () => u("auto_distill_profile", s("auto_distill_profile"))), G("input", rt, (e) => c("auto_distill_cooldown_secs", Number(e.currentTarget.value))), G("click", it, () => u("auto_distill_cooldown_secs", s("auto_distill_cooldown_secs"))), K(e, d), ft();
}
ac([
	"change",
	"input",
	"click"
]);
// src/components/LogsDistillContribution.svelte
var h9 = /* @__PURE__ */ n("<span class=\"contrib svelte-6nevnw\"><button type=\"button\"> </button></span>"), g9 = {
	hash: "svelte-6nevnw",
	code: ".contrib.svelte-6nevnw {display:inline-flex;align-items:center;}.pill-btn.svelte-6nevnw {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;font-weight:600;padding:2px 10px;white-space:nowrap;}.pill-btn.good.svelte-6nevnw {border-color:var(--md-good);color:var(--md-good);}.pill-btn.warn.svelte-6nevnw {border-color:var(--md-warn);color:var(--md-warn);}.pill-btn.svelte-6nevnw:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
function _9(e, t) {
	dt(t, !0), am(e, g9);
	let n = /* @__PURE__ */ I(null), r = /* @__PURE__ */ F(() => {
		let e = W(n)?.supervisor;
		return e ? e.active_job_id ? {
			label: `Training ${e.active_job_id}`,
			tone: "warn"
		} : e.idle_gpu ? {
			label: "Distill · Idle GPU",
			tone: "good"
		} : {
			label: `Distill · ${e.active_inference_count} active`,
			tone: "neutral"
		} : {
			label: "Distillation",
			tone: "neutral"
		};
	}), i = /* @__PURE__ */ F(() => t.subject.slot === "logs_request" ? `Open Distillation console (request ${t.subject.requestId})` : "Open Distillation console");
	uh(() => {
		let e = new AbortController();
		return mh(t.host, "status", {}, e.signal).then((t) => {
			e.signal.aborted || L(n, t);
		}).catch(() => {}), () => e.abort();
	});
	var a = h9(), o = z(a), s = V(o, !0);
	P(a), U((e) => {
		sm(a, e), Y(o, 1, sp(["pill-btn", W(r).tone]), "svelte-6nevnw"), Q(o, "title", W(i)), q(s, W(r).label);
	}, [() => d_(t.host.appearance)]), G("click", o, () => t.host.navigation.openPluginPage("jobs")), K(e, a), ft();
}
ac(["click"]);
// src/register-mesh-plugin-ui.ts
async function eS(e) {
	return {
		pages: { jobs: ({ element: e, host: t, page: n }) => {
			let r = tp(s9, {
				target: e,
				props: {
					host: t,
					page: n
				}
			});
			return { unmount: () => ip(r) };
		} },
		configSections: { guardrails: ({ element: e, host: t, section: n }) => {
			let r = tp(m9, {
				target: e,
				props: {
					host: t,
					section: n
				}
			});
			return { unmount: () => ip(r) };
		} },
		contributions: { "logs-distill": ({ element: e, host: t, subject: n }) => {
			let r = tp(_9, {
				target: e,
				props: {
					host: t,
					subject: n
				}
			});
			return { unmount: () => ip(r) };
		} }
	};
}
export { eS as registerMeshPluginUi };
