// node_modules/svelte/src/internal/shared/utils.js
var re = Array.isArray, et = Array.prototype.indexOf, sf = Array.prototype.includes, m3 = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible, d = Object.prototype.hasOwnProperty, f = () => {};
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
var m = 2048, h = 4096, g = 8192, _ = 16384, v = 32768, y = 1 << 25, b = 65536, x = 1 << 19, S = 1 << 28, C = 1 << 21, w = 1 << 22, T = 1 << 23, E = 1 << 26, D = Symbol("$state"), O = Symbol("component"), k = Symbol("legacy props"), ee = Symbol("attributes"), A = Symbol("class"), j = Symbol("style"), te = Symbol("text"), ne = Symbol("form reset"), e = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), 
// node_modules/svelte/src/constants.js
ie = {}, ae = Symbol("uninitialized");
function oe(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
// node_modules/svelte/src/internal/client/dom/hydration.js
var M = !1;
function se(e) {
	M = e;
}
var ce = !1;
function le(e) {
	ce = e;
}
var N;
function ue(e) {
	if (e === null) throw oe(), ie;
	return N = e;
}
function de() {
	return ue(/* @__PURE__ */ sa(N));
}
function P(e) {
	if (M) {
		if (/* @__PURE__ */ sa(N) !== null) throw oe(), ie;
		N = e;
	}
}
function fe(e = 1) {
	if (M) {
		for (var t = e, n = N; t--;) n = /* @__PURE__ */ sa(n);
		N = n;
	}
}
function pe(e = !0) {
	for (var t = 0, n = N;;) {
		if (ga(n) === 8) {
			var r = ao(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ sa(n);
		e && io(n), n = i;
	}
}
function me(e) {
	if (!e || ga(e) !== 8) throw oe(), ie;
	return ao(e) ?? "";
}
// node_modules/svelte/src/internal/client/reactivity/equality.js
function he(e) {
	return e === this.v;
}
function ge(e) {
	return !function(e, t) {
		return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
	}(e, this.v);
}
function _e(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function t(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
// node_modules/svelte/src/internal/client/dom/task.js
var tt = [];
function nt() {
	var e = tt;
	tt = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function rt(e) {
	if (tt.length === 0 && !tr) {
		var t = tt;
		queueMicrotask(() => {
			t === tt && nt();
		});
	}
	tt.push(e);
}
function it() {
	for (; tt.length > 0;) nt();
}
// node_modules/svelte/src/internal/client/reactivity/status.js
var at = ~(m | h);
function ot(e, t) {
	e.f = e.f & at | t;
}
function st(e) {
	e.f & 512 || e.edges === null ? ot(e, 0) : ot(e, h);
}
// node_modules/svelte/src/internal/client/context.js
var ct = null;
function lt(e) {
	ct = e;
}
function ut(e, t = !1, n) {
	ct = {
		p: ct,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: el,
		l: null
	};
}
function dt(e) {
	var t = ct, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) _o(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, ct = t.p, ft(e);
}
function ft(e = {}) {
	return i(e, O, { value: !0 }), e;
}
function pt() {
	return !0;
}
// node_modules/svelte/src/internal/client/custom-renderer/state.js
var mt = null;
function ht(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function gt(e) {
	var t = 2 | m;
	return el !== null && (el.f |= x), {
		ctx: ct,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: he,
		f: t,
		fn: e,
		reactions: null,
		mv: 0,
		rv: 0,
		v: ae,
		wv: 0,
		parent: el,
		ac: null
	};
}
/*#__NO_SIDE_EFFECTS__*/
function F(e) {
	let t = /* @__PURE__ */ gt(e);
	return rl(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function _t(e) {
	let t = /* @__PURE__ */ gt(e);
	return t.equals = ge, t;
}
function en(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) ls(t[n]);
	}
}
function tn(e) {
	var t = el, n = e.parent;
	if (!dc && n !== null && e.v !== ae && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), st(e), e.v;
	tl(n);
	try {
		return en(e), pu(e);
	} finally {
		tl(t);
	}
}
function nn(e) {
	if (uu(e)) {
		var t = _n?.records, n = t?.get(e), r = n === void 0 ? null : cu(e);
		if (n !== void 0 && au(n.deps, n.dv, r)) {
			if (lu(r)) return;
			t.delete(e), ed(e, n);
		} else tn(e);
	}
}
function rn(e) {
	return e;
}
function an(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && od(t);
}
// node_modules/svelte/src/internal/client/reactivity/batch.js
var on = null, sn = null, cn = null, ln = null, un = null;
function dn(e) {
	un = e;
}
function fn(e) {
	var t = un = {
		reverted_values: new Map(un?.reverted_values),
		derived_cache: null,
		parent: un
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function pn(e, t) {
	for (var n = un; n !== null; n = n.parent) {
		var r = n.reverted_values;
		if (t !== void 0) {
			var i = r.get(e);
			if (i === void 0 || i.v === hn(e)) continue;
			r.set(t, {
				v: t.v,
				wv: ru(),
				e: !1,
				assigned: !1
			});
		}
		r.delete(e), n.derived_cache?.clear();
	}
}
var mn = null;
function hn(e) {
	return (mn?.get(e) ?? e).v;
}
var gn = null, _n = null, er = null, tr = !1, nr = null, rr = null, ir = 0, ar = 0;
function or() {
	return ++ar;
}
var sr = 1, cr = null, lr = 0, ur = [], dr = [], fr = class e {
	id = sr++;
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
		sn === null ? on = sn = this : (sn.next = this, this.prev = sn), sn = this;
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
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, h), this.revalidate_branch(t));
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
		if (cn = ln = this, this.#n !== null && this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (un?.derived_cache?.clear(), this.started = !0, cr = this.id, this.#a !== null) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = nr = [], r = [], i = rr = [];
		for (lr + 1; this.#o.length > 0;) {
			ir++ > 1e3 && (this.#C(), hr());
			var a = ++lr, o = this.#d(a);
			ur.push(o), dr.push(a);
			try {
				for (let e = 0; e < o.length; e++) {
					var s = o[e];
					s.f & 16384 || this.#m(s, n, r, a);
				}
			} catch (e) {
				let t = this.#l();
				if (t) this.#y(r), this.#y(n), this.#y(this.#o), this.#y(i);
				else {
					for (let e of this.#o) ot(e, 0);
					for (let e of i) ot(e, 0);
				}
				this.#o = [];
				for (let e of o) si(e, 0);
				throw t || this.discard(), e;
			} finally {
				ur.pop(), dr.pop();
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (cn = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 6144 && c.schedule(e, h);
		}
		if (rr = nr = null, this.merge_requests !== null && this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, ht).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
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
		var p = gr, m = _r;
		try {
			gr = !0, ri(n, ri(r));
		} finally {
			gr = p, _r = m;
		}
		this.#i?.resolve();
		var g = cn;
		if (this.#n?.size || this.#o.length !== 0 && g === null || this.#C(), g !== null && un !== null) for (let [e, t] of un.reverted_values) g.previous.get(e)?.wv !== t.wv && un.reverted_values.delete(e);
		return g;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : uu(i) && od(i);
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
			var n = e[t], r = n.f & (m | h);
			r !== 0 && (this.#v(n, n.dv === null ? h : r), ot(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === ae && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & T) !== 0,
			assigned: (e.f & E) !== 0
		}), a !== void 0 && this.previous.set(e, a)), dc ? pn(e) : a !== void 0 && (un?.reverted_values.set(e, a), un?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : ru(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & w) !== 0
		};
		this.current.set(e, s), gr && (_r ??= /* @__PURE__ */ new Set()).add(e), mn?.set(e, s), n && tu(), gn?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			tu(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | T : e.f & ~T, e.f & 2 && (e.f |= E, st(e));
		}(e, s), n || (ar++, this.mark(e, m, i));
	}
	deactivate() {
		cn = ln = _n = null;
	}
	flush() {
		var e = fn(this.previous);
		try {
			this.#f();
		} finally {
			ir = 0, rr = nr = er = null, un = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, ti?.size ? ti : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, ti?.size ? ti : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (dd(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = fn();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					un = t.parent;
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
		if (cn === null) {
			let t = cn = new e();
			ln === null && !tr && rt(() => {
				t.started || t.flush();
			});
		}
		return cn;
	}
	activate() {
		cn = this, _n = this, cr !== this.id && (cr = null);
	}
	with_view(e) {
		return _n === this ? e() : function(e) {
			var t = _n;
			_n = null;
			try {
				return e();
			} finally {
				_n = t;
			}
		}(() => (this.activate(), e()));
	}
	get_record(e) {
		return this.records?.get(e);
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) for (var i = pt(), a = r.length, o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== el) {
				var l = (c & m) === 0;
				if (es && c & 131072) {
					if (!this.is_fork) {
						l && ot(s, t);
						var u = s;
						ii.size === 0 && rt(ai), ii.set(u, this);
					}
				} else if (c & 2) {
					l && ot(s, t);
					var d = s;
					gn?.delete(d), d.mv !== ar && (d.mv = ar, this.mark(d, h, n));
				} else if (l) {
					var f = s;
					c & 16 && ei !== null && (ot(f, t), ei.add(f)), n === null ? this.schedule(f, t) : (ot(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		er = e, ln === this || !this.started && !this.is_fork && e === U || !this.started && !this.is_fork && this.prev === null && this.next === null && _n === null ? this.#x(e, t) : (e.f & 2097152 || (t = h), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || ot(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && ed(n, r), nd(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? on = t : e.next = t, t === null ? sn = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function pr(e) {
	return mr(e);
}
function mr(e) {
	var t = tr, n = _n === cn ? null : _n;
	tr = !0;
	try {
		var r;
		for (e && (mr(), r = e());;) {
			if (it(), cn === null) return r;
			cn.flush();
		}
	} finally {
		tr = t, _n = n;
	}
}
function hr() {
	try {
		_e();
	} catch (e) {
		mo(e, er);
	}
}
var gr = !1, _r = null, ei = null, ti = null;
function ni(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function ri(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !cn?.is_skipped(i) && !ni(i) && uu(i)) {
			ei = /* @__PURE__ */ new Set();
			var a = sl;
			if (od(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && us(i), ei?.size > 0) {
				var o = un;
				t !== null && fn(t);
				var s = ti;
				ti = new Map(t);
				try {
					for (let e of ei) {
						if (e.f & 24576 || cn?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) ei.has(n) && (ei.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || cn?.is_skipped(n) || od(n);
						}
					}
				} finally {
					ti = s, ei?.clear(), un = o;
				}
			}
			if (sl !== a && cn !== null && _r !== null) for (let e of _r) {
				var c = cn.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		_r?.clear();
	}
	return ei = null, t;
}
var ii = /* @__PURE__ */ new Map();
function ai() {
	pr(() => {
		let e = ii;
		ii = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = oi.get(t);
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || ot(t, h), uu(t) === !1) || pi(e);
		}
	});
}
var oi = /* @__PURE__ */ new WeakMap();
function si(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		ot(e, 0);
		for (var n = e.first; n !== null;) si(n, t), n = n.next;
	}
}
function ci(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: he,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function I(e, t) {
	let n = ci(e, t);
	return rl(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function li(e, t = !1, n = !0) {
	let r = ci(e);
	return t || (r.equals = ge), r;
}
function ui(e) {
	if (U !== null) {
		var t = U.f;
		(t & 131072 || !gc && t & 4194322) && pt() && (nl === null || !nl.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function L(e, t) {
	return ui(e), di(e, t);
}
function di(e, t) {
	return fi(e, t, rr);
}
function fi(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = mn?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = fr.ensure();
		(e.f & 67110914) == 2050 && tn(e), a.capture(e, t, r, !1, n), pt() && el !== null && !(el.f & 6240) && function(e) {
			hc !== null && (ol ??= []).push(e);
		}(e);
	} else dc && pn(e);
	return t;
}
function pi(e) {
	ui(e), mi(e);
}
function mi(e) {
	di(e, e.v + 1);
}
function hi(e) {
	return ((dc && e.wv <= fc ? un?.reverted_values.get(e) : void 0) ?? mn?.get(e) ?? e).v;
}
function R(e) {
	if (typeof e != "object" || !e || D in e || O in e) return e;
	let t = l(e);
	if (t !== s && t !== c) return e;
	var n = /* @__PURE__ */ new Map(), r = re(e), i = /* @__PURE__ */ I(0), o = null, f = pl, p = (e) => {
		if (pl === f) return e();
		var t = U, n = pl;
		_c(null), ml(f);
		var r = e();
		return _c(t), ml(n), r;
	};
	r && n.set("length", /* @__PURE__ */ I(e.length, o));
	var m = (e, t) => p(() => {
		var e = t?.writable ? t.value : ae, n = /* @__PURE__ */ I(e, o);
		try {
			n.v = R(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function(e) {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), ui(i);
			var a = n.get(t);
			return a === void 0 ? p(() => {
				var e = /* @__PURE__ */ I(r.value, o);
				return n.set(t, e), e;
			}) : di(a, R(r.value)), !0;
		},
		deleteProperty(e, t) {
			ui(i);
			var r = n.get(t);
			if (r === void 0) {
				var o = a(e, t);
				if (o === void 0) return !0;
				r = m(t, o), n.set(t, r);
			} else if (hn(r) === ae) return dc && pn(r, i), !0;
			return di(r, ae), mi(i), !0;
		},
		get(r, i, s) {
			if (i === D) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? a(r, i) : void 0;
				(!l || u?.writable || !u && U !== null) && (c = p(() => /* @__PURE__ */ I(u ? R(r[i]) : ae, o)), n.set(i, c));
			}
			if (c !== void 0) {
				var d = W(c);
				return d === ae ? Reflect.get(t, i, s) : d;
			}
			return Reflect.get(r, i, s);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && U !== null && (i = m(t, r), n.set(t, i)), i !== void 0) {
				var a = W(i);
				if (a === ae) return;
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
			if (r === D) return !0;
			var i = n.get(r), s = i === void 0 && Reflect.has(e, r);
			return i !== void 0 || (el !== null || U !== null) && (!s || a(e, r)?.writable) ? (i === void 0 && (i = p(() => /* @__PURE__ */ I(s ? R(e[r]) : ae, o)), n.set(r, i)), W(i) !== ae || r in t) : s;
		},
		set(e, o, c, l) {
			ui(i);
			var d = n.get(o), f = a(e, o), h = d === void 0 ? f !== void 0 : hn(d) !== ae;
			if (!h && f === void 0 && o in e && (!(a(t, o) ?? a(s, o))?.writable || !u(e))) return !0;
			if (r && o === "length") for (var g = c; g < hn(d); g += 1) {
				var _ = n.get(g + "");
				_ === void 0 && g in e && (_ = m(g + "", a(e, g)), n.set(g + "", _)), _ !== void 0 && di(_, ae);
			}
			if (d === void 0) (!h || f?.writable) && (d = m(o, f), di(d, R(c)), n.set(o, d));
			else {
				var v = p(() => R(c));
				di(d, v);
			}
			if (f?.set && f.set.call(l, c), !h) {
				if (r && typeof o == "string" && function(e) {
					var t = e >>> 0;
					return t !== 0xffffffff && String(t) === e;
				}(o)) {
					var y = n.get("length"), b = Number(o);
					b >= hn(y) && di(y, b + 1);
				}
				mi(i);
			}
			return !0;
		},
		ownKeys(e) {
			W(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || hi(t) !== ae;
			});
			for (var [r, a] of n) hi(a) !== ae && !d.call(e, r) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			(function(e) {
				throw Error("https://svelte.dev/e/state_prototype_fixed");
			})();
		}
	});
}
function gi(e) {
	try {
		if (typeof e == "object" && e && D in e) return e[D];
	} catch {}
	return e;
}
function _i(e, t) {
	return Object.is(gi(e), gi(t));
}
// node_modules/svelte/src/internal/client/dom/operations.js
var ea, ta, na = t, ra = t;
function ia() {
	return document.createTextNode("");
}
function aa() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function oa(e) {
	return na.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function sa(e) {
	return ra.call(e);
}
function z(e, t) {
	if (!M) return /* @__PURE__ */ oa(e);
	var n = /* @__PURE__ */ oa(N);
	if (n === null) n = no(N, ia());
	else if (t && ga(n) !== 3) {
		var r = ia();
		return ro(n, r), ue(r), r;
	}
	return t && ha(n), ue(n), n;
}
function ca(e, t = !1) {
	if (!M) {
		var n = /* @__PURE__ */ oa(e);
		return n instanceof Comment && ao(n) === "" ? /* @__PURE__ */ sa(n) : n;
	}
	if (t) {
		if (ga(N) !== 3) {
			var r = ia();
			return N && ro(N, r), ue(r), r;
		}
		ha(N);
	}
	return N;
}
function B(e, t = !1) {
	if (!M) return /* @__PURE__ */ oa(e);
	var n = z(e, t);
	return P(e), n;
}
function V(e, t = 1, n = !1) {
	let r = M ? N : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ sa(r);
	if (!M) return r;
	if (n) {
		if (ga(r) !== 3) {
			var a = ia();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : ro(r, a), ue(a), a;
		}
		ha(r);
	}
	return ue(r), r;
}
function la(e) {
	e.textContent = "";
}
function ua() {
	return ti !== null && (el.f & v) !== 0;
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
function lo(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function uo(e, t) {
	e.style.removeProperty(t);
}
function fo(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/svelte/src/internal/client/error-handling.js
function po(e) {
	var t = el;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	mo(e, t);
}
function mo(e, t) {
	if (e === ie) throw e;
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
function ho(e, t) {
	var n = el;
	n !== null && n.f & 8192 && (e |= g);
	var r = {
		ctx: ct,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | m | 512,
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
		r: mt
	}, i = r;
	if (e & 4) nr === null ? fr.ensure().schedule(r, m) : nr.push(r);
	else if (t !== null) {
		try {
			od(r);
		} catch (e) {
			throw ls(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= b));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), U !== null && U.f & 2 && !(e & 64))) {
		var a = U;
		(a.effects ??= []).push(i);
	}
	return r;
}
function go(e) {
	let t = ho(0, null);
	return ot(t, 0), t.teardown = e, t;
}
function _o(e) {
	return ho(4, e);
}
var es = !1;
function ts(e) {
	return ho(4, e);
}
function ns(e, t = 0) {
	return ho(t, e);
}
function H(e, t = [], n = [], r = []) {
	(
	// node_modules/svelte/src/internal/client/reactivity/async.js
	function(e, t, n, r) {
		r(t.map(pt() ? gt : _t));
	})(r, t, n, (t) => {
		ho(0, () => {
			e(...t.map(W));
		});
	});
}
function rs(e, t = 0) {
	return ho(16 | t, e);
}
function is(e) {
	return ho(32 | x, e);
}
function as(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = dc, r = fc, i = un, a = U;
		pc(!0), _c(null);
		try {
			t.call(null);
		} catch (t) {
			mo(t, e.parent);
		} finally {
			pc(n, r), dn(i), _c(a);
		}
	}
}
function os(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && us(r), cs(r)) : ls(r, t), r = i;
	}
}
function ss(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (us(t), cs(t)) : t.f & 32 || ls(t), t = n;
	}
}
function cs(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = dr.length - 1; t >= 0; t--) e.wv >= dr[t] && ur[t].push(e);
	}(e);
}
function ls(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (function(e, t) {
		for (; e !== null;) {
			var n = e === t ? null : /* @__PURE__ */ sa(e);
			io(e), e = n;
		}
	}(e.nodes.start, e.nodes.end), n = !0), e.f |= y, os(e, t && !n), ad(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	as(e), e.f ^= y, e.f |= _;
	var i = e.parent;
	i !== null && i.first !== null && us(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function us(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)), e.prev = e.next = null;
}
function ds(e, t, n = !0) {
	var r = [];
	e.f |= 256, fs(e, r, !0);
	var i = () => {
		n && ls(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = un, s = () => {
			if (!--a) {
				var e = un;
				try {
					o && (o.derived_cache?.clear(), dn(o)), i();
				} finally {
					o && dn(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function fs(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= g;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 268435520)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				fs(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function ps(e) {
	if (e.f & 8448) {
		var t = (e.f & S) === 0;
		t && (e.f &= -257), ms(e, !0, t);
	}
}
function ms(e, t, n) {
	e.f &= ~g, e.f & 6144 && fr.ensure().schedule(e, h);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 268435776 || ms(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function hs(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ sa(n);
		no(t, n), n = i;
	}
}
// node_modules/svelte/src/internal/client/legacy.js
var gs = null, 
// node_modules/svelte/src/internal/client/dom/elements/event-roots.js
_s = /* @__PURE__ */ new Set(), ec = /* @__PURE__ */ new Set(), tc = null;
function nc(e) {
	for (var t = 0; t < e.length; t++) _s.add(e[t]);
	for (var n of ec) n(e);
}
// node_modules/svelte/src/internal/client/dom/elements/misc.js
function rc(e) {
	M && /* @__PURE__ */ oa(e) !== null && la(e);
}
var ic = /* @__PURE__ */ new WeakSet();
function ac() {
	{
		let e = oc;
		tc === null && (tc = e, Node.prototype.addEventListener.call(document, "reset", e, !0), nc(["reset"]));
	}
}
function oc(e) {
	if (!(e.target instanceof HTMLFormElement) || ic.has(e)) return;
	let t = e.target;
	ic.add(e), Promise.resolve().then(function n() {
		if (e.eventPhase !== Event.NONE) setTimeout(n);
		else if (ic.delete(e), !e.defaultPrevented) {
			var r = Reflect.get(HTMLFormElement.prototype, "elements", t);
			for (let e of r) e[ne]?.();
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function sc(e) {
	var t = U, n = el;
	_c(null), tl(null);
	try {
		return e();
	} finally {
		_c(t), tl(n);
	}
}
function cc(e, t, n, r = n) {
	e.addEventListener(t, () => {
		(function(e) {
			var t = Node.prototype.getRootNode.call(e);
			t !== document && Node.prototype.addEventListener.call(t, "reset", oc, !0);
		})(e), sc(n);
	});
	let i = e[ne];
	e[ne] = i ? () => {
		i(), r(!0);
	} : () => r(!0), ac();
}
function lc(e, t) {
	return typeof t == "object" && t ? e.some((e) => e === t || gi(e) === t) : e.includes(t);
}
function uc(e, t) {
	if (re(e) && t.some((e) => typeof e == "object" && !!e)) {
		var n = /* @__PURE__ */ new Map();
		for (var r of e) {
			var i = gi(r);
			i !== r && n.set(i, r);
		}
		for (var a = 0; a < t.length; a++) t[a] = n.get(t[a]) ?? t[a];
	}
	return R(t);
}
// node_modules/svelte/src/internal/client/runtime.js
var dc = !1, fc = 0;
function pc(e, t = sl) {
	dc = e, fc = t;
}
var mc = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, U = null, hc = null, gc = !1;
function _c(e) {
	U = e;
}
var el = null;
function tl(e) {
	el = e;
}
var nl = null;
function rl(e) {
	U !== null && (U.f & 2097152 || U.f & 2) && (nl ??= /* @__PURE__ */ new Set()).add(e);
}
var il = null, al = null, ol = null, sl = 1, cl = [], ll = 1, ul = 1;
function dl() {
	return ul - ll - (il === null ? 0 : il.length);
}
var fl = 0, pl = 0;
function ml(e) {
	pl = e;
}
var hl = 0, gl = null, _l = 0, eu = 0;
function tu() {
	(hl !== 0 || mn !== null) && (gl?.clear(), eu++, _l = or());
}
function nu() {
	hl = 0, gl = null;
}
function ru(e = !1) {
	return e || tu(), ++sl;
}
function iu(e) {
	return mn === null ? (e.f & 2 && nn(e), e.wv) : e.f & 2 ? rn(e).wv : (mn.get(e) ?? e).wv;
}
function au(e, t, n = null) {
	if (e !== null) {
		hl !== 0 && mn !== null && (hl += t.length) > 1e5 && (gl ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = iu(e[r]);
			if (lu(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function ou(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (lu(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (mn === null ? nn(a) : o = rn(a), lu(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (ou(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (iu(a) > t) return !0;
	}
	return !1;
}
function su(e) {
	return !!(e.f & 4194320) && _n?.get_record(e) || e;
}
function cu(e) {
	var t = e.f & 2 ? e.parent : e;
	return lu(t) ? null : t;
}
function lu(e) {
	return e !== null && !!(e.f & 16384);
}
function uu(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = cu(e);
	if (t & 67108864) {
		if (ou(e.deps, e.wv, n)) return !0;
	} else {
		var r = su(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (hl !== 0 && (t & 514) == 2 && mn === null) {
			var o = e, s = _l;
			if (o.mv === s) return !1;
			if (!au(i, a, n)) return !0;
			s === _l && !lu(n) && (o.mv = s);
		} else if (!au(i, a, n)) return !0;
	}
	return lu(n) || t & 512 && ot(e, 0), !1;
}
function du(e, t, n, r = m) {
	var i = e.reactions;
	if (i !== null && !(nl !== null && nl.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, du(s, t, n, h);
		} else t === o && fr.ensure().schedule(t, r);
	}
}
var fu = null;
function pu(e) {
	var t = il, n = ll, r = al, i = ol, a = U, o = hc, s = nl, c = ct, l = gc, u = pl, d = e.f, f = e.deps;
	ll = ul, ol = al = il = null, U = d & 96 ? null : e, nl = null, hc = e, lt(e.ctx), gc = !1, pl = ++fl;
	var p = fu;
	fu = null;
	try {
		e.f |= C;
		var m = (0, e.fn)();
		if (e.f |= v, hu(e, d, m, !1), ol !== null && pt() && !gc && ul > ll && !(e.f & 6146)) for (var h = or(), g = 0; g < ol.length; g++) du(ol[g], e, h);
		return ol !== null && a !== null && a === o && a !== e && (i === null ? i = ol : i.push(...ol)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = po(t);
		} finally {
			hu(e, d, _, _ === t);
		}
		return _;
	} finally {
		fu?.signal, il !== null && mu(il, il.length), f !== null && mu(f, dl()), e.f ^= C, ul = ll, ll = n, il = t, al = r, ol = i, U = a, hc = o, nl = s, lt(c), gc = l, pl = u, fu = p;
	}
}
function mu(e, t) {
	if (ll === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = cl.pop();
}
function hu(e, t, n, r) {
	var i = e.deps, a = ul - ll, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && dc) (function(e, t, n, r, i) {
			for (var a = 0, o = dl(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : il[s - o];
				a = Math.max(a, ud(c));
			}
			mc = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & E) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && mn === null && on !== null && on.next !== null && _u(e, t), il === null && mn === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && gu(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : _n !== null && _n === cn, o = e.deps, s = o, c = dl();
			(il !== null || c !== o?.length) && (s = c === 0 ? il : o.slice(0, c).concat(il ?? []));
			var l = (!a && mn === null ? e.dv : al) ?? [];
			if (mn === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (mn.get(d) ?? d).wv;
			}
			if (mn !== null && t & 2) {
				var f = e, p = mn.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || _u(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || td(e), h = U !== null && !gc && !!(e.f & 512), g = e.edges;
			if (a && g !== null) {
				if (il !== null) {
					e.edges = g = g.slice();
					for (d of il) sf.call(g, d) || (g.push(d), h && (d.reactions ??= []).push(e));
				}
			} else if (!m && g === o) {
				if (g !== null) for (u = c; u < g.length; u++) id(e, g[u]);
				if (h && il !== null) for (d of il) (d.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var _ = new Set(s);
				if (m) for (var v = on; v !== null; v = v.next) for (d of v.records?.get(e)?.deps ?? []) _.add(d);
				var y = m ? Array.from(_) : s;
				for (d of g ?? []) _.delete(d) || id(e, d);
				if (h) for (d of _) (d.reactions ??= []).push(e);
				e.edges = y;
			}
			if (a) {
				var b = _n;
				(b.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
					deps: s,
					dv: l,
					v: r,
					e: i,
					wv: function(e, t, n, r) {
						return e.wv;
					}(e, b, r, i),
					ac: fu
				} : {
					deps: s,
					dv: l,
					ac: fu
				});
			} else e.deps = s, e.dv = l, t & 2 && (gu(e, r, i), _n?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function gu(e, t, n) {
	var r = e.f & ~E;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = ru(!0), r = n ? r | T : r & ~T), e.f = r, st(e);
}
function _u(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = on; i !== null; i = i.next) i !== _n && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & T) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function ed(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | T : n.f & ~T) & ~E, st(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function td(e) {
	for (var t = on; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function nd(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || td(e))) {
		for (var r of t) n !== null && sf.call(n, r) || id(e, r);
		e.edges = n;
	}
}
function rd(e, t) {
	var n = e.reactions ??= [];
	sf.call(n, t) || n.push(t);
}
function id(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = et.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (il === null || !sf.call(il, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, gn?.delete(a)), a.v !== ae && st(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), ad(t), os(t));
		}(a), ad(a);
	}
}
function ad(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) id(e, t[n]);
}
function od(e) {
	var t = e.f;
	if (!(t & 16384)) {
		ot(e, 0);
		var n = el;
		el = e;
		try {
			if (t & 16777232 ? ss(e) : os(e), as(e), e.f & 16384) return;
			var r = pu(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = sl);
		} finally {
			el = n;
		}
	}
}
async function sd() {
	await Promise.resolve(), pr();
}
function W(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	gs?.add(e);
	var i = null, a = !1;
	if (U !== null && !gc && !(el !== null && el.f & 16384) && (nl === null || !nl.has(e))) {
		r = n && !(e.f & 512) && !!(U.f & 512);
		var o = U.deps;
		if (U.f & 2097152) e.rv < ll && (ll !== 1 && cl.push(e.rv), e.rv = ul++, il === null ? (o === null || o[e.rv - ll] !== e) && (il = [e]) : il.push(e)), a = !0;
		else {
			i = U;
			var s = U.edges;
			s !== null && sf.call(s, e) || (U.edges = s === null ? [e] : [...s, e]), rd(e, U);
		}
	}
	if (dc) {
		var c = ld(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = !(t & 32768) && u.edges === null;
		if (r && (u.f |= 512), !(t & 512) && !d) {
			var f = hl === 0;
			f && (hl = 1, _l = or());
			try {
				mn === null ? nn(u) : l = rn(u);
			} finally {
				f && nu(), r && (an(u), cd(u));
			}
		} else mn === null ? nn(u) : l = rn(u);
		if (l !== void 0 && a) {
			var p = e.rv - ll, m = al ??= Array(p + 1), h = m[p];
			h === void 0 ? m[p] = l.wv : h !== l.wv && (m[p] = -1);
		}
	} else mn !== null && (l = mn.get(e));
	if (i !== null && function(e, t, n) {
		var r = su(e), i = r.deps;
		r.dv === null || i !== null && sf.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function cd(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) rd(t, e), t.f & 2 && !(t.f & 512) && (an(t), cd(t));
}
function ld(e) {
	var t = e.wv > fc ? void 0 : un?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (un ?? fn()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? mn?.get(e), a = i === void 0 ? (e.f & E) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
	i ??= {
		v: e.v,
		wv: e.wv,
		e: (e.f & T) !== 0,
		assigned: (e.f & E) !== 0
	};
	for (var u = 0; c && u < l; u++) {
		var d = ud(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (tn(e), r = mc, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function ud(e) {
	return (ld(e) ?? mn?.get(e) ?? e).wv;
}
function dd(e) {
	var t = gc;
	try {
		return gc = !0, e();
	} finally {
		gc = t;
	}
}
[.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")];
var fd = ["touchstart", "touchmove"];
function pd(e) {
	return fd.includes(e);
}
// node_modules/svelte/src/internal/client/dom/elements/events.js
var md = Symbol("events"), hd = Symbol("propagation stopped at");
function gd(e, t, n, r = {}) {
	var i = mt != null;
	function a(...e) {
		if (i) return sc(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || rf.call(t, a), r.capture || a[hd] !== t) return sc(() => n?.call(this, a));
	}
	return function(e, t, n, r) {
		e.addEventListener(t, n, r);
	}(t, e, a, r), a;
}
function _d(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = gd(e, t, n, a);
	mt == null && (t === document.body || t === window || t === document || typeof HTMLMediaElement < "u" && t instanceof HTMLMediaElement) && go(() => {
		{
			let n = t, r = e, i = o, s = a;
			n.removeEventListener(r, i, s);
		}
	});
}
function G(e, t, n) {
	(t[md] ??= {})[e] = n;
}
var ef = /* @__PURE__ */ new Map(), tf = null, nf = !1;
function rf(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[hd] === t)) {
		n || delete e[hd];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		tf = e, nf || (nf = !0, setTimeout(() => {
			nf = !1, tf = null;
		}));
		var c = 0, l = tf === e && e[md];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[md] = t;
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
			var f = U, p = el;
			_c(null), tl(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[md]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[hd] = t);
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
				s = null, e[md] = t, delete e.currentTarget, _c(f), tl(p);
			}
		}
	}
}
// node_modules/svelte/src/internal/client/dom/reconciler.js
var af = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
// node_modules/svelte/src/internal/client/dom/template.js
function of(e, t) {
	var n = el;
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
		if (M) return of(N, null), N;
		r === void 0 && (r = function(e) {
			var t, n = da("template");
			return n.innerHTML = (t = e.replaceAll("<!>", "<!---->"), af?.createHTML(t) ?? t), n.content;
		}(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ oa(r)));
		var t = function(e, t) {
			return document.importNode(e, t);
		}(r, !0);
		return n ? of(/* @__PURE__ */ oa(t), eo(t)) : of(t, t), t;
	};
}
function cf(e = "") {
	if (!M) {
		var t = function(e) {
			return document.createTextNode(e);
		}(e + "");
		return of(t, t), t;
	}
	var n = N;
	return ga(n) === 3 ? ha(n) : (ro(n, n = ia()), ue(n)), of(n, n), n;
}
function lf() {
	if (M) return of(N, null), N;
	var e = fa(), t = pa(""), n = aa();
	return no(e, t), no(e, n), of(t, n), e;
}
function K(e, t) {
	if (M) {
		var n = el;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = N), de();
	} else e !== null && ro(e, t);
}
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var uf = b | x, df = class {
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
			var t = el;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = el.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = rs(() => {
			if (M) {
				let e = me(this.#t);
				if (de(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, uf), M && (this.#e = N);
	}
	#u() {
		var e = M;
		try {
			this.#a = is(() => this.#r(this.#e));
		} catch (t) {
			e && se(!0), this.error(t);
		}
	}
	#d(e) {
		let t = dd(() => this.#n.failed), { reset: n, invoke_onerror: r } = this.#f(e);
		rt(r), t && (this.#s = is(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0, n && function(e) {
				throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
			}(), this.#s !== null && ds(this.#s, () => {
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
					mo(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (_ | y)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = is(() => {
				this.#r(this.#e);
			}), fr.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = el, n = U, r = ct;
		tl(this.#i), _c(this.#i), lt(this.#i.ctx);
		try {
			return fr.ensure().with_view(e);
		} finally {
			tl(t), _c(n), lt(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		this.is_pending = !1, this.#o && ds(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (ro(this.#e, this.#c), null);
	}
	queue_effects(e) {
		for (let t of this.#l) ot(t, m), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function q(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[te] ??= ao(e)) && (e[te] = n, e.nodeValue = `${n}`);
}
function ff(e, t) {
	return function(e, t) {
		var n = ce;
		le(!1);
		try {
			return pf(e, t);
		} finally {
			le(n);
		}
	}(e, t);
}
function pf(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = function(e) {
		fr.ensure();
		let t = ho(64 | x, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? ds(t, () => {
				ls(t), n(void 0);
			}) : (ls(t), n(void 0));
		});
	}(() => {
		var o = n ?? no(t, aa());
		new df(o, { pending: () => {} }, (t) => {
			ut({});
			var n = ct;
			if (a && (n.c = a), i && (r.$$events = i), M && of(t, null), l = e(t, r) || ft(), M && (el.nodes.end = N, N === null || ga(N) !== 8 || ao(N) !== "]")) throw oe(), ie;
			dt();
		}, s);
		var u = c ? null : function(e) {
			var t = /* @__PURE__ */ new Set(), n = (n) => {
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					if (tc !== null && i === "reset") for (let t of [e, Node.prototype.getRootNode.call(e)]) Node.prototype.addEventListener.call(t, i, tc, !0);
					else if (!t.has(i)) {
						t.add(i);
						var a = pd(i);
						for (let t of [e, document]) {
							var o = ef.get(t);
							o === void 0 && (o = /* @__PURE__ */ new Map(), ef.set(t, o));
							var s = o.get(i);
							s === void 0 ? (Node.prototype.addEventListener.call(t, i, rf, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
						}
					}
				}
			};
			return n(m3(_s)), ec.add(n), () => {
				for (var r of t) for (let t of [e, document]) {
					var i = ef.get(t), a = i.get(r);
					--a == 0 ? (Node.prototype.removeEventListener.call(t, r, rf), i.delete(r), i.size === 0 && ef.delete(t)) : i.set(r, a);
				}
				ec.delete(n);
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
	return mf.set(l, u), l;
}
var mf = /* @__PURE__ */ new WeakMap();
function hf(e, t) {
	let n = mf.get(e);
	return n ? (mf.delete(e), n(t)) : Promise.resolve();
}
// node_modules/svelte/src/internal/client/dom/blocks/branches.js
var gf = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	#o = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = mt;
	}
	#s(e, t) {
		if (this.#e.has(t)) {
			if (e && t.is_skipped(e)) ot(e, m), this.#c(t);
			else {
				var n = this.#e.get(t), r = this.#t.get(n);
				if (r) ps(r), this.#r.delete(n);
				else {
					var i = this.#n.get(n);
					i && (this.#t.set(n, i.effect), this.#n.delete(n), io(eo(i.fragment)), ro(this.anchor, i.fragment), r = i.effect, r.f &= ~S, ps(r));
				}
				this.#c(t);
				for (let [e, t] of this.#t) {
					if (e === n || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var n = fa();
							hs(t, n), t.f |= S, ps(t), no(n, aa()), this.#n.set(e, {
								effect: t,
								fragment: n
							});
						} else ls(t);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !r ? (this.#r.add(e), ds(t, i, !1)) : i();
				}
			}
		}
	}
	#c = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (ls(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = cn, r = ua();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = fa(), a = aa();
				no(i, a);
				var o = is(() => t(a));
				o.f |= S, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, is(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), M && (this.anchor = N), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			this.#o ??= this.#s.bind(this, el), n.oncommit(this.#o), n.ondiscard(this.#c);
		} else if (this.#s(null, n), n !== null && n.has_skipped_branches) {
			var s = this.#t.get(e);
			s !== void 0 && n.unskip_effect(s);
		}
	}
};
// node_modules/svelte/src/internal/client/dom/blocks/if.js
function J(e, t, n = !1) {
	var r;
	M && (r = N, de());
	var i = new gf(e);
	function a(e, t) {
		if (M) {
			var n = me(r);
			if (e !== parseInt(n.substring(1))) {
				var a = pe();
				ue(a), i.anchor = a, se(!1), i.ensure(e, t), se(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	rs(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? b : 0);
}
// node_modules/svelte/src/internal/shared/attributes.js
function _f(e) {
	return typeof e == "object" ? function(e) {
		var t = [], n = /* @__PURE__ */ new Map();
		function r(e) {
			var r = t.length;
			if (t.push(e), !ep.test(e)) {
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
				} else if (re(e)) for (var s = 0; s < e.length; s++) a(e[s]);
				else if (typeof e == "object") for (var c in e) {
					var l = e[c];
					if (l && c) a(c);
					else if (l === !1) for (var u of c.split(ep)) {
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
var ep = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function tp(e, t) {
	for (var n = 0; (n = e.indexOf(t, n)) >= 0;) {
		var r = n + t.length;
		if ((n === 0 || ep.test(e[n - 1])) && (r === e.length || ep.test(e[r]))) {
			if (r === e.length) return e.substring(0, n - 1);
			e = e.substring(0, n) + e.substring(r + 1);
		} else n = r;
	}
	return e;
}
function np(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function rp(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function ip(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function ap(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? ip(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= S, hs(a, fa()), ps(a), a !== e.effect.last && (mp(e, a.prev, a.next), mp(e, e.effect.last, a), mp(e, a, null))) : ls(t[i], n);
	}
}
function op(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var sp = /* @__PURE__ */ new WeakMap(), cp = {};
function lp() {
	var e = sp.get(mt ?? cp);
	if (e) return e;
	var t = aa();
	return sp.set(mt ?? cp, t), t;
}
function up(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = M ? ue(/* @__PURE__ */ oa(c)) : no(c, aa());
	}
	M && de();
	var l = null, u = /* @__PURE__ */ _t(() => {
		var e = n();
		return re(e) ? e : e == null ? [] : m3(e);
	}), d = /* @__PURE__ */ new Map(), f = 0;
	function p(e) {
		if (!(g.effect.f & 16384)) {
			if (g.pending.delete(e), f === 1) return;
			var n = W(u);
			g.fallback = l, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = dp(e.effect.first), l, u = null, d, f = [], p = [], m, h, g, _;
				if (a) for (_ = 0; _ < o; _ += 1) m = t[_], h = i(m, _), (g = s.get(h).e).f & 268435456 || (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
				for (_ = 0; _ < o; _ += 1) {
					if (m = t[_], h = i(m, _), g = s.get(h).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(g), t.done.delete(g);
					if (g.f & 8192 && (ps(g), a && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), g.f & 268435456) {
						if (g.f ^= S, a && g.nodes?.a?.unfix(), g === c) pp(g, null, n), ps(g);
						else {
							var v = u ? u.next : c;
							g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), mp(e, u, g), mp(e, g, v), pp(g, v, n), ps(g), u = g, f = [], p = [], c = dp(u.next);
							continue;
						}
					}
					if (g !== c) {
						if (l !== void 0 && l.has(g)) {
							if (f.length < p.length) {
								var y = p[0], b;
								u = y.prev;
								var x = f[0], C = f[f.length - 1];
								for (b = 0; b < f.length; b += 1) pp(f[b], y, n);
								for (b = 0; b < p.length; b += 1) l.delete(p[b]);
								mp(e, x.prev, C.next), mp(e, u, x), mp(e, C, y), c = y, u = C, --_, f = [], p = [];
							} else l.delete(g), pp(g, c, n), mp(e, g.prev, g.next), mp(e, g, u === null ? e.effect.first : u.next), mp(e, u, g), u = g;
							continue;
						}
						for (f = [], p = []; c !== null && c !== g;) (l ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = dp(c.next);
						if (c === null) continue;
					}
					g.f & 268435456 || f.push(g), u = g, c = dp(g.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (ap(e, m3(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var w = [];
					if (l !== void 0) for (g of l) g.f & 8192 || w.push(g);
					for (; c !== null;) !(c.f & 268443648) && c !== e.fallback && w.push(c), c = dp(c.next);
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
								ds(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											ap(e, m3(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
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
								ap(e, t, !s);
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
				a && rt(() => {
					if (d !== void 0) for (g of d) g.nodes?.a?.apply();
				});
			}(g, n, o, t, r), l !== null && (n.length === 0 ? l.f & 268435456 ? (l.f ^= S, pp(l, null, o)) : ps(l) : ds(l, () => {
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
				!(e ??= ip(g)).has(t) && !op(g, t) && ls(t);
			}
			t = n;
		}
	}
	var g = {
		effect: rs(() => {
			var e = ++f === 1, c = W(u), h = c.length;
			let g = !1;
			M && me(o) === "[!" != (h === 0) && (o = pe(), ue(o), se(!1), g = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = cn, y = ua() || !1, b = 0; b < h; b += 1) {
				M && ga(N) === 8 && ao(N) === "]" && (o = N, g = !0, se(!1));
				var x = c[b], C = r(x, b), w = e ? null : s.get(C);
				w ? (w.v && fi(w.v, x), w.i && fi(w.i, b), y && v.unskip_effect(w.e)) : (w = fp(s, e ? o : lp(), x, C, b, i, t, n), e || (w.e.f |= S), y && v.unskip_new_effect(w.e), s.set(C, w)), _.add(C);
			}
			if (h === 0 && a && !l && (e ? l = is(() => a(o)) : (l = is(() => a(lp())), l.f |= S, y && v.unskip_new_effect(l))), y && l !== null && (h === 0 ? v.unskip_effect(l) : v.skip_effect(l)), h > _.size && function(e) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}({
				a: "",
				b: "",
				value: ""
			}), M && h > 0 && ue(pe()), !e || y) {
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
			g && se(!0), W(u);
		}),
		flags: t,
		items: s,
		pending: d,
		outrogroups: null,
		fallback: l
	};
	M && (o = N);
}
function dp(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function fp(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? ci(n) : /* @__PURE__ */ li(n, !1, !1) : null, l = o & 2 ? ci(i) : null;
	return {
		v: c,
		i: l,
		e: is(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function pp(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 268435456) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ sa(r);
		if (ro(a, r), r === i) return;
		r = o;
	}
}
function mp(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/svelte/src/internal/client/dom/css.js
function hp(e, t) {
	ts(() => {
		e = el?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = da("style");
			e.id = t.hash, e.textContent = t.code, no(r, e);
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/class.js
function Y(e, t, n, r, i, a) {
	var o = e[A];
	if (M || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) for (var i of Object.keys(n)) n[i] ? r = r ? r + " " + i : i : r.length && (r = tp(r, i));
			return r === "" ? null : r;
		}(n, r, a);
		M && s === oo(e, "class") || (s == null ? so(e, "class") : t ? e.className = s : ma(e, "class", s)), e[A] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && fo(e, c, l);
	}
	return a;
}
// node_modules/svelte/src/internal/client/dom/elements/style.js
function gp(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? uo(e, i) : lo(e, i, a, r));
	}
}
function _p(e, t, n, r) {
	var i = e[j];
	if (M || i !== t) {
		var a = function(e, t) {
			if (t) {
				var n = "", r, i;
				if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
					e = String(e).trim();
					var a = !1, o = 0, s = [];
					r && s.push(...Object.keys(r).map(rp)), i && s.push(...Object.keys(i).map(rp));
					var c = 0, l = "", u = null;
					let t = e.length;
					for (var d = 0; d <= t; d++) {
						var f = e[d];
						if (a) a === f && (a = !1);
						else if (f === "/" && e[d + 1] === "*") {
							var p = e.indexOf("*/", d + 2);
							if (p === -1) break;
							l += e.slice(c, d), d = p + 1, c = d + 1;
						} else f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" ? o-- : o === 0 && (f === ":" && u === null ? u = rp((l + e.slice(c, d)).trim()) : (f === ";" || d === t) && (u !== null && !s.includes(u) && (l += e.slice(c, d), n += " " + l.trim() + ";"), c = d + 1, l = "", u = null));
					}
				}
				return r && (n += np(r)), i && (n += np(i, !0)), (n = n.trim()) === "" ? null : n;
			}
			return e == null ? null : String(e);
		}(t, r);
		M && a === oo(e, "style") || (a == null ? so(e, "style") : function(e, t) {
			e.style.cssText = t;
		}(e, a)), e[j] = t;
	} else r && (Array.isArray(r) ? (gp(e, n?.[0], r[0]), gp(e, n?.[1], r[1], "important")) : gp(e, n, r));
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function em(e, t) {
	t ? co(e, "selected") || ma(e, "selected", "") : so(e, "selected");
}
function tm(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!re(t)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var r of e.options) r.selected = lc(t, im(r));
	} else {
		for (r of e.options) if (_i(im(r), t)) {
			e.size > 1 && !r.selected ? e.selectedIndex = r.index : r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function nm(e) {
	var t = new MutationObserver((t) => {
		t.every(am) || ("__defaultValue" in e && function(e, t) {
			var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
			if (!r || re(i)) {
				e.selectedIndex;
				for (var a of e.options) {
					var o = im(a);
					em(a, r ? lc(i, o) : _i(o, n));
				}
			}
		}(e, !1), "__value" in e && tm(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), go(() => {
		t.disconnect();
	});
}
function rm(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	cc(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), im);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && im(o);
		}
		n(a), e.__value = a, cn !== null && r.add(cn);
	}), ts(() => {
		var a = t();
		if (e === document.activeElement && r.has(_n)) {
			if (e.multiple && re(a)) for (let e = 0; e < a.length; e++) a[e];
		} else {
			if (tm(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = im(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function im(e) {
	return "__value" in e ? e.__value : e.value;
}
function am(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/svelte/src/internal/client/dom/elements/attributes.js
var om = Symbol("is custom element"), sm = Symbol("is html"), cm = e ? "link" : "LINK";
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
		e[ne] = n, rt(n), ac();
	}
}
function Z(e, t, n) {
	var r = dm(e);
	t in r && r[t] === n || (r[t] = n, e[t] = n);
}
function lm(e, t) {
	var n = dm(e);
	n.value === (n.value = t ?? void 0) || mt == null && typeof t == "string" && e.value === t || function(e, t) {
		t == null && typeof e.value == "number" ? e.removeAttribute("value") : e.value = t ?? "";
	}(e, t);
}
function um(e, t) {
	var n = dm(e);
	n.checked !== (n.checked = t ?? void 0) && (e.checked = t);
}
function Q(e, t, n, r) {
	var i = dm(e);
	if (!(M && (i[t] = oo(e, t), t === "src" || t === "srcset" || t === "href" && _a(e) === cm))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? so(e, t) : typeof n != "string" && function(e) {
			var t = oo(e, "is"), n = t || _a(e), r = fm.get(n);
			if (r) return r;
			r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || fm.set(n, r);
			for (var i, a = e, s = Element.prototype; s !== a;) {
				for (var c in i = o(a)) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
				a = l(a);
			}
			return r;
		}(e).has(t) ? e[t] = n : (!M || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && ma(e, t, n));
	}
}
function dm(e) {
	return e[ee] ??= {
		[om]: _a(e).includes("-"),
		[sm]: mt == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var fm = /* @__PURE__ */ new Map();
// node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function $(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	cc(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = mm(e) ? hm(a) : a, n(a), cn !== null && r.add(cn), await sd(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (M && e.defaultValue !== e.value || dd(t) == null && e.value) && (n(mm(e) ? hm(e.value) : e.value), cn !== null && r.add(cn)), ns(() => {
		var n = t();
		e === document.activeElement && r.has(_n) || mm(e) && n === hm(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function pm(e, t, n = t) {
	cc(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (M && e.defaultChecked !== e.checked || dd(t) == null) && n(e.checked), ns(() => {
		e.checked = !!t();
	});
}
function mm(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function hm(e) {
	return e === "" ? null : +e;
}
// node_modules/svelte/src/internal/client/reactivity/store.js
var gm = !1;
// node_modules/svelte/src/internal/client/reactivity/props.js
function _m(e, t, n, r) {
	var i = !!(n & 8), o = !!(n & 16), s = r, c = !0, l = void 0, u = () => o ? (l ??= /* @__PURE__ */ gt(r), W(l)) : (c && (c = !1, s = o ? dd(r) : r), s);
	let d;
	if (i) {
		var f = D in e || k in e;
		d = a(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = function(e) {
		var t = gm;
		try {
			return gm = !1, [e(), gm];
		} finally {
			gm = t;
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
	var _ = (n & 1 ? gt : _t)(h);
	i && W(_);
	var v = el;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? W(_) : i ? R(e) : e;
			return L(_, n), s !== void 0 && (s = n), e;
		}
		return v.f & 16384 ? _.v : W(_);
	});
}
// node_modules/svelte/src/index-client.js
function eh(e) {
	ct === null && (
	// node_modules/svelte/src/internal/shared/errors.js
	function(e) {
		throw Error("https://svelte.dev/e/lifecycle_outside_component");
	})({ name: "onMount" }), function(e) {
		{
			let e = "$effect";
			el === null && (U === null && function(e) {
				throw Error("https://svelte.dev/e/effect_orphan");
			}({ rune: e }), function(e) {
				throw Error("https://svelte.dev/e/effect_in_unowned_derived");
			}()), dc && function(e) {
				throw Error("https://svelte.dev/e/effect_in_teardown");
			}({ rune: e });
		}
		var t = el.f;
		if (!U && t & 32 && ct !== null && !ct.i) {
			var n = ct;
			(n.e ??= []).push(e);
		} else return _o(e);
	}(() => {
		let t = dd(e);
		if (typeof t == "function") return t;
	});
}
// node_modules/svelte/src/internal/disclose-version.js
(function() {
	if (ea === void 0) {
		ea = window, ta = document;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		na = a(t, "firstChild").get, ra = a(t, "nextSibling").get, u(e) && (e[A] = void 0, e[ee] = null, e[j] = void 0, e.__e = void 0), u(n) && (n[te] = void 0);
	}
})(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// src/lib/api.ts
async function th(e, t, n = {}, r) {
	return await e.network.json(`tools/${t}`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(n),
		signal: r
	});
}
function nh(e) {
	throw Error(`Unhandled JobPhase: ${String(e)}`);
}
function rh(e) {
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
		default: return nh(e);
	}
}
function ih(e) {
	return e === "succeeded";
}
function ah(e) {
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
function oh(e) {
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
function sh(e) {
	return e == null || !Number.isFinite(e) || e < 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} GiB` : `${Math.round(e)} MiB`;
}
function ch(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = /* @__PURE__ */ new Date(e * 1e3);
	return Number.isNaN(t.getTime()) ? "—" : t.toISOString().replace("T", " ").slice(0, 16) + "Z";
}
function lh(e, t = "") {
	return Number.isFinite(e) ? `${e > 0 ? "+" : ""}${e.toFixed(1)}${t}` : "—";
}
function uh(e) {
	return e.split(/\r?\n|,/).map((e) => e.trim()).filter((e) => e.length > 0);
}
function dh(e) {
	return e instanceof Error ? e.message : String(e);
}
// src/lib/profiles.ts
var fh = [
	"Qwen/Qwen3-4B",
	"Qwen/Qwen3-1.7B",
	"Qwen/Qwen3-8B",
	"Qwen/Qwen2.5-3B-Instruct",
	"meta-llama/Llama-3.2-3B-Instruct"
], ph = [
	"Q4_K_M",
	"Q5_K_M",
	"Q6_K",
	"Q8_0",
	"BF16"
], mh = [
	{
		id: "edge",
		label: "Edge / 8 GB GPU",
		hardware_hint: "Jetson Orin Nano & 8–12 GB CUDA",
		builtin: !0,
		base_model: "Qwen/Qwen3-4B",
		recipe: "sft-dpo-lora",
		secret_policy: "redact",
		recover_verified_drafts: !0,
		min_examples: 10,
		max_seq_len: 2048,
		lora_r: 16,
		lora_alpha: 32,
		checkpoint_interval_steps: 25,
		max_wall_secs: 3600,
		quant_type: "Q4_K_M",
		export_gguf: !0
	},
	{
		id: "workstation",
		label: "Workstation / 16+ GB GPU",
		hardware_hint: "Desktop & server CUDA GPUs (16+ GiB VRAM)",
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
		export_gguf: !0
	},
	{
		id: "apple-silicon",
		label: "Apple Silicon (MLX)",
		hardware_hint: "macOS arm64 unified memory",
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
		export_gguf: !0
	}
];
function hh(e, t) {
	return e.find((e) => e.id === t) ?? mh.find((e) => e.id === t) ?? e[0] ?? mh[0];
}
function gh(e) {
	if (!e.builtin) return !1;
	let t = mh.find((t) => t.id === e.id);
	return t ? e.label !== t.label || e.hardware_hint !== t.hardware_hint || e.base_model !== t.base_model || e.recipe !== t.recipe || e.secret_policy !== t.secret_policy || e.recover_verified_drafts !== t.recover_verified_drafts || e.min_examples !== t.min_examples || e.max_seq_len !== t.max_seq_len || e.lora_r !== t.lora_r || e.lora_alpha !== t.lora_alpha || e.checkpoint_interval_steps !== t.checkpoint_interval_steps || e.max_wall_secs !== t.max_wall_secs || e.export_gguf !== t.export_gguf || e.quant_type !== t.quant_type : !1;
}
function _h(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = Math.round(e / 60), n = Math.floor(t / 60), r = t % 60;
	return n === 0 ? `${t}m` : r === 0 ? `${n}h` : `${n}h ${r}m`;
}
function eg(e) {
	if (!e) return {
		profile: "edge",
		reason: "Safe default for 8–12 GB GPUs until hardware probe completes."
	};
	if (e?.os === "macos" && e?.arch === "aarch64") return {
		profile: "apple-silicon",
		reason: "Apple Silicon detected — selects MLX SFT-only recipe automatically."
	};
	if (e.jetson_tegra) return {
		profile: "edge",
		reason: "NVIDIA Jetson detected — bounded 1h wall limit and Q4_K_M export."
	};
	let t = e.gpus.reduce((e, t) => Math.max(e, t.vram_total_mib ?? 0), 0);
	return t >= 16e3 ? {
		profile: "workstation",
		reason: `Detected ${Math.round(t / 1024)} GiB GPU — 2h wall cap and full SFT+DPO.`
	} : {
		profile: "edge",
		reason: "Conservative 8–12 GB GPU defaults with 1h wall cap and Q4_K_M export."
	};
}
var tg = "mesh-distill.ui-mode";
function ng(e) {
	if (!e) return "—";
	let t = e.split(/[\\/]/).filter(Boolean);
	return t[t.length - 1] ?? e;
}
// src/lib/theme.ts
function rg(e) {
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
var ig = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Benchmark tasks JSONL path <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), ag = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), og = /* @__PURE__ */ n("<div class=\"span-2 svelte-17jdxoj\"><dt class=\"svelte-17jdxoj\">Time range</dt> <dd class=\"svelte-17jdxoj\"> </dd></div>"), sg = /* @__PURE__ */ n("<dl class=\"inspect-grid svelte-17jdxoj\"><div><dt class=\"svelte-17jdxoj\">Lines (valid / total)</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Synthesized / Multi-draft</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Turns with secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-17jdxoj\">File size</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <!></dl>"), cg = /* @__PURE__ */ n("<option></option>"), lg = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">DPO JSONL path <input class=\"svelte-17jdxoj\"/></label>"), ug = /* @__PURE__ */ n("<div class=\"two-col svelte-17jdxoj\"><section class=\"panel svelte-17jdxoj\" aria-label=\"Inspect and prepare captures\"><h3 class=\"svelte-17jdxoj\">Inspect &amp; Prepare Captures</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Verification mode <select class=\"svelte-17jdxoj\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <!> <div class=\"field-row svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Dataset output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Secret policy <select class=\"svelte-17jdxoj\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn svelte-17jdxoj\">Inspect</button> <button type=\"button\" class=\"btn primary svelte-17jdxoj\">Prepare Dataset</button></div> <!></div></section> <section class=\"panel svelte-17jdxoj\" aria-label=\"Plan new distillation job\"><h3 class=\"svelte-17jdxoj\">Plan New Distillation Job</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Base model <input list=\"md-plan-models\" class=\"svelte-17jdxoj\"/></label> <datalist id=\"md-plan-models\"></datalist> <label class=\"svelte-17jdxoj\">Recipe <select class=\"svelte-17jdxoj\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class=\"svelte-17jdxoj\">SFT JSONL path <input class=\"svelte-17jdxoj\"/></label> <!> <label class=\"svelte-17jdxoj\">Output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Export &amp; quantize GGUF after training</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn primary svelte-17jdxoj\">Plan Job</button></div></div></section></div>"), dg = {
	hash: "svelte-17jdxoj",
	code: ".two-col.svelte-17jdxoj {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-17jdxoj {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-17jdxoj h3:where(.svelte-17jdxoj) {font-size:1rem;margin:0;}.form.svelte-17jdxoj {display:grid;gap:10px;}.field-row.svelte-17jdxoj {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}.form.svelte-17jdxoj label:where(.svelte-17jdxoj) {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.form.svelte-17jdxoj label.chk:where(.svelte-17jdxoj) {align-items:center;display:flex;gap:8px;}input.svelte-17jdxoj,\n  select.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-17jdxoj:focus-visible,\n  select.svelte-17jdxoj:focus-visible,\n  .btn.svelte-17jdxoj:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-17jdxoj {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-17jdxoj {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-17jdxoj:disabled {cursor:not-allowed;opacity:0.5;}.inspect-grid.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(2, minmax(0, 1fr));margin:2px 0 0;padding:10px 12px;}.inspect-grid.svelte-17jdxoj dt:where(.svelte-17jdxoj) {color:var(--md-muted);font-size:0.78rem;}.inspect-grid.svelte-17jdxoj dd:where(.svelte-17jdxoj) {font-size:0.85rem;font-weight:600;margin:2px 0 0;}.span-2.svelte-17jdxoj {grid-column:1 / -1;}.warn-text.svelte-17jdxoj {color:var(--md-warn);}"
};
nc(["click"]);
// src/components/ProfilePicker.svelte
var fg = /* @__PURE__ */ n("<span class=\"pill good svelte-wuhoor\">Recommended</span>"), pg = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Custom</span>"), mg = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Edited</span>"), hg = /* @__PURE__ */ n("<span class=\"pill warn svelte-wuhoor\">Unsaved</span>"), gg = /* @__PURE__ */ n("<span class=\"card-hw svelte-wuhoor\"> </span>"), _g = /* @__PURE__ */ n("<button type=\"button\" role=\"radio\"><div class=\"card-top svelte-wuhoor\"><span class=\"card-label svelte-wuhoor\"> </span> <div class=\"badges svelte-wuhoor\"><!> <!> <!></div></div> <!> <span class=\"card-summary svelte-wuhoor\"> </span></button>"), e_ = /* @__PURE__ */ n("<div class=\"picker svelte-wuhoor\"><div class=\"picker-hdr svelte-wuhoor\"><span class=\"picker-title svelte-wuhoor\">Hardware Profile</span> <span class=\"picker-hint svelte-wuhoor\"> </span></div> <div class=\"grid svelte-wuhoor\" role=\"radiogroup\" aria-label=\"Hardware training profile\" tabindex=\"-1\"></div></div>"), t_ = {
	hash: "svelte-wuhoor",
	code: ".picker.svelte-wuhoor {display:grid;gap:8px;}.picker-hdr.svelte-wuhoor {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.picker-title.svelte-wuhoor {color:var(--md-fg);font-size:0.85rem;font-weight:600;}.picker-hint.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.grid.svelte-wuhoor {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));}.card.svelte-wuhoor {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);cursor:pointer;display:grid;font:inherit;gap:4px;padding:10px 12px;text-align:left;}.card.selected.svelte-wuhoor {background:var(--md-panel-strong);border-color:var(--md-accent);}.card.svelte-wuhoor:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.card-top.svelte-wuhoor {align-items:center;display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;}.card-label.svelte-wuhoor {font-size:0.9rem;font-weight:600;}.badges.svelte-wuhoor {display:flex;flex-wrap:wrap;gap:4px;}.card-hw.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.card-summary.svelte-wuhoor {color:var(--md-fg);font-size:0.78rem;margin-top:2px;}.pill.svelte-wuhoor {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:1px 8px;}.pill.good.svelte-wuhoor {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-wuhoor {border-color:var(--md-warn);color:var(--md-warn);}"
};
nc(["keydown", "click"]);
// src/components/DistillWizardTab.svelte
var n_ = /* @__PURE__ */ n("<div class=\"subtabs svelte-1hxpfyd\" role=\"tablist\" aria-label=\"Distillation and data tools\"><button type=\"button\" role=\"tab\">One-Shot Distill</button> <button type=\"button\" role=\"tab\">Capture Hygiene</button> <button type=\"button\" role=\"tab\">Dataset Ingest</button> <button type=\"button\" role=\"tab\">Manual Prepare &amp; Plan</button></div>"), r_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button>"), i_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\">Save as New Profile…</button> <!>", 1), a_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-1hxpfyd\"> </button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Keep</button>", 1), o_ = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><!> <!></div>"), s_ = /* @__PURE__ */ n("<option></option>"), c_ = /* @__PURE__ */ n("<div class=\"subcard svelte-1hxpfyd\" aria-label=\"Save hardware profile\"><div class=\"panel-hdr svelte-1hxpfyd\"><h4 class=\"svelte-1hxpfyd\">Save Hardware Profile</h4> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Cancel</button></div> <p class=\"muted svelte-1hxpfyd\">Saves the current parameters to <code>profiles.json</code> (shared by CLI <code>--profile</code> and Web UI).</p> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Profile ID (lowercase, digits, - or _) <input placeholder=\"rtx4090-8b\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Display name <input placeholder=\"RTX 4090 8B Nightly\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Hardware note (optional) <input placeholder=\"24 GiB CUDA workstation\" class=\"svelte-1hxpfyd\"/></label></div> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Max sequence length <input type=\"number\" min=\"128\" max=\"65536\" step=\"128\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">LoRA rank (r) <input type=\"number\" min=\"4\" max=\"256\" step=\"4\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">LoRA alpha <input type=\"number\" min=\"4\" max=\"512\" step=\"4\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">GGUF quant type <input list=\"md-profile-quants\" placeholder=\"Q4_K_M\" class=\"svelte-1hxpfyd\"/></label></div> <datalist id=\"md-profile-quants\"></datalist> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Save Profile</button></div></div>"), l_ = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-1hxpfyd\"> </button>"), u_ = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected capture files\"><span class=\"chip-label svelte-1hxpfyd\">Detected:</span> <!></div>"), d_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\">Reset to profile defaults</button>"), f_ = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button> <!></div>"), p_ = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Benchmark tasks JSONL path (optional, defaults to fleet_sql_tasks.jsonl) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), m_ = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), h_ = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected task suites\"><span class=\"chip-label svelte-1hxpfyd\">Detected suites:</span> <!></div>"), g_ = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Base evaluation report JSON <input placeholder=\"staging/eval-base.json\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Evaluation tasks JSONL <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-1hxpfyd\"/></label></div>"), __ = /* @__PURE__ */ n("<label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Auto-serve candidate GGUF for Go/No-Go gate &amp; automatic slot promotion</span></label> <!>", 1), e1 = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Work directory <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Base model <input list=\"md-distill-models\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Recipe <select class=\"svelte-1hxpfyd\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label></div> <datalist id=\"md-distill-models\"></datalist> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Verification mode <select class=\"svelte-1hxpfyd\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <label class=\"svelte-1hxpfyd\">Secret policy <select class=\"svelte-1hxpfyd\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label> <label class=\"svelte-1hxpfyd\">Min verified examples (yield gate) <input type=\"number\" min=\"1\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\"> <input type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-1hxpfyd\"/></label></div> <!> <!> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Export &amp; quantize GGUF after training</span></label> <!>", 1), t1 = /* @__PURE__ */ n("<section class=\"panel svelte-1hxpfyd\" aria-label=\"Distillation preview or launch report\"><div class=\"panel-hdr svelte-1hxpfyd\"><div class=\"title-row svelte-1hxpfyd\"><h3 class=\"svelte-1hxpfyd\">Distill Result</h3> <span> </span></div> <span class=\"muted svelte-1hxpfyd\">Recipe: <code> </code></span></div> <p class=\"muted svelte-1hxpfyd\"> </p> <dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Kept SFT Examples</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Kept DPO Pairs</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Recovered Drafts</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Blocked Eval Leaks</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Redacted / Dropped Secrets</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Capture Lines Read</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div></dl></section>"), n1 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected capture files for hygiene\"><span class=\"chip-label svelte-1hxpfyd\">Detected:</span> <!></div>"), r1 = /* @__PURE__ */ n("<div class=\"span-2 svelte-1hxpfyd\"><dt class=\"svelte-1hxpfyd\">Timestamp Range</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div>"), i1 = /* @__PURE__ */ n("<span class=\"pill good svelte-1hxpfyd\">Synthesized</span>"), a1 = /* @__PURE__ */ n("<span class=\"pill svelte-1hxpfyd\"> </span>"), o1 = /* @__PURE__ */ n("<span class=\"pill warn svelte-1hxpfyd\">Secret redacted</span>"), s1 = /* @__PURE__ */ n("<p class=\"sample-line svelte-1hxpfyd\"><strong class=\"svelte-1hxpfyd\">Prompt:</strong> </p>"), c1 = /* @__PURE__ */ n("<p class=\"sample-line svelte-1hxpfyd\"><strong class=\"svelte-1hxpfyd\">Response:</strong> </p>"), l1 = /* @__PURE__ */ n("<article class=\"sample-item svelte-1hxpfyd\"><div class=\"sample-meta svelte-1hxpfyd\"><code> </code> <!> <!> <!></div> <!> <!></article>"), u1 = /* @__PURE__ */ n("<div class=\"subcard svelte-1hxpfyd\" aria-label=\"Sample captured turns\"><div class=\"panel-hdr svelte-1hxpfyd\"><h4 class=\"svelte-1hxpfyd\">Sample Captured Turns (Redacted)</h4> <span class=\"muted svelte-1hxpfyd\"> </span></div> <div class=\"sample-list svelte-1hxpfyd\"></div></div>"), d1 = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Valid / Total Lines</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Synthesized / Multi-Draft</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Turns With Secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-1hxpfyd\">File Size</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <!></dl> <!>", 1), f1 = /* @__PURE__ */ n("<div class=\"subcard svelte-1hxpfyd\" aria-label=\"Capture prune result\"><div class=\"panel-hdr svelte-1hxpfyd\"><h4 class=\"svelte-1hxpfyd\">Prune Summary</h4> <span> </span></div> <dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Before → Kept</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Removed (Age)</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Removed (Secrets)</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div></dl></div>"), p1 = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Kept Train / Val</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Redacted / Dropped</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Skipped Invalid</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div class=\"span-2 svelte-1hxpfyd\"><dt class=\"svelte-1hxpfyd\">train_sft.jsonl SHA-256</dt> <dd class=\"svelte-1hxpfyd\"><code> </code></dd></div></dl>"), m1 = /* @__PURE__ */ n("<div class=\"stack svelte-1hxpfyd\"><!> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"One-shot distillation wizard\"><h3 class=\"svelte-1hxpfyd\"> </h3> <p class=\"muted svelte-1hxpfyd\"><!></p> <!> <!> <!> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Capture JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1hxpfyd\"></textarea></label> <!> <!> <!> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\">Dry-Run Yield Preview</button> <button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Start Distillation</button></div></div></section> <!></div> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"Capture inspection and retention pruning\"><h3 class=\"svelte-1hxpfyd\">Capture Inspection &amp; Pruning</h3> <p class=\"muted svelte-1hxpfyd\">Inspect MoA capture logs for secret hits and draft density, then atomically prune old or\n        secret-bearing turns (always preview with Dry-Run first).</p> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1hxpfyd\"/></label> <!> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Max age in days (optional) <input type=\"number\" min=\"1\" placeholder=\"30\" class=\"svelte-1hxpfyd\"/></label></div> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Drop turns matching credential/secret patterns</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Also treat email addresses as sensitive</span></label> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\">Inspect File</button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Preview Prune (Dry-Run)</button> <button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Apply Prune</button></div></div> <!> <!></section></div> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"Ingest consented dataset\"><h3 class=\"svelte-1hxpfyd\">Ingest Consented External Dataset</h3> <p class=\"muted svelte-1hxpfyd\">Normalize consented <code>chat</code>, <code>tools</code>, <code>completions</code>, or <code>text</code> JSONL files into secret-scrubbed <code>train_sft.jsonl</code> with split\n        SHA-256 provenance.</p> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Input JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/consented-chat.jsonl\" class=\"svelte-1hxpfyd\"></textarea></label> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Output directory <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Input format <select class=\"svelte-1hxpfyd\"><option>auto (detect per line)</option><option>chat (messages[])</option><option>tools (messages[] + tools[])</option><option>completions (prompt + completion)</option><option>text (raw document)</option></select></label> <label class=\"svelte-1hxpfyd\">Secret policy <select class=\"svelte-1hxpfyd\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Validation JSONL path (optional) <input placeholder=\"/path/to/val.jsonl\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Test JSONL path (optional, hashed only) <input placeholder=\"/path/to/test.jsonl\" class=\"svelte-1hxpfyd\"/></label></div> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Also scrub or drop email addresses</span></label> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Ingest Dataset</button></div></div> <!></section></div> <div><!></div></div>"), h1 = {
	hash: "svelte-1hxpfyd",
	code: ".stack.svelte-1hxpfyd {display:grid;gap:14px;}.subtabs.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.subtab.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.subtab.active.svelte-1hxpfyd {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.panel.svelte-1hxpfyd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}.panel.svelte-1hxpfyd h3:where(.svelte-1hxpfyd),\n  .subcard.svelte-1hxpfyd h4:where(.svelte-1hxpfyd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1hxpfyd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1hxpfyd {display:grid;gap:10px;}.field-row.svelte-1hxpfyd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hxpfyd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}input.svelte-1hxpfyd,\n  select.svelte-1hxpfyd,\n  textarea.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}textarea.svelte-1hxpfyd {resize:vertical;}input.svelte-1hxpfyd:focus-visible,\n  select.svelte-1hxpfyd:focus-visible,\n  textarea.svelte-1hxpfyd:focus-visible,\n  .btn.svelte-1hxpfyd:focus-visible,\n  .subtab.svelte-1hxpfyd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hxpfyd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-1hxpfyd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hxpfyd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hxpfyd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1hxpfyd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.subcard.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.metric-grid.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1hxpfyd dt:where(.svelte-1hxpfyd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1hxpfyd dd:where(.svelte-1hxpfyd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-1hxpfyd {grid-column:1 / -1;}.warn-text.svelte-1hxpfyd {color:var(--md-warn);}.customize-row.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.chip-bar.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-1hxpfyd {color:var(--md-muted);font-size:0.78rem;}.chip.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}.chip.svelte-1hxpfyd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.sample-list.svelte-1hxpfyd {display:grid;gap:8px;}.sample-item.svelte-1hxpfyd {background:var(--md-panel-strong);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:4px;padding:8px 10px;}.sample-meta.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;font-size:0.78rem;}.sample-line.svelte-1hxpfyd {color:var(--md-muted);font-size:0.85rem;margin:0;word-break:break-word;}.sample-line.svelte-1hxpfyd strong:where(.svelte-1hxpfyd) {color:var(--md-fg);font-weight:600;}"
};
nc(["click"]);
// src/components/EvaluateGateTab.svelte
var g1 = /* @__PURE__ */ n("<span class=\"chip-pair svelte-91ll7b\"><code> </code> <button type=\"button\" class=\"chip svelte-91ll7b\">Base</button> <button type=\"button\" class=\"chip svelte-91ll7b\">Tuned</button></span>"), _1 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-91ll7b\" aria-label=\"Detected evaluation reports\"><span class=\"chip-label svelte-91ll7b\">Detected reports:</span> <!></div>"), e0 = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-91ll7b\"> </button>"), t0 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-91ll7b\" aria-label=\"Detected benchmark task suites\"><span class=\"chip-label svelte-91ll7b\">Detected suites:</span> <!></div>"), n0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-91ll7b\">Use as Base</button> <button type=\"button\" class=\"btn svelte-91ll7b\">Use as Tuned</button>", 1), r0 = /* @__PURE__ */ n("<span class=\"muted svelte-91ll7b\"> </span>"), i0 = /* @__PURE__ */ n("<div class=\"seg win svelte-91ll7b\"></div>"), a0 = /* @__PURE__ */ n("<div class=\"seg tie svelte-91ll7b\"></div>"), o0 = /* @__PURE__ */ n("<div class=\"seg loss svelte-91ll7b\"></div>"), s0 = /* @__PURE__ */ n("<div class=\"wlt-box svelte-91ll7b\"><div class=\"panel-hdr svelte-91ll7b\"><span class=\"k svelte-91ll7b\">Paired Eval Win / Loss / Tie</span> <span class=\"muted svelte-91ll7b\"> </span></div> <div class=\"wlt-bar svelte-91ll7b\"><!> <!> <!></div></div>"), c0 = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><span> </span></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"><!></td></tr>"), l0 = /* @__PURE__ */ n("<div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Slice</th><th class=\"svelte-91ll7b\">Status</th><th class=\"svelte-91ll7b\">Count</th><th class=\"svelte-91ll7b\">Strict Pass Δ</th><th class=\"svelte-91ll7b\">Reasoning Δ</th><th class=\"svelte-91ll7b\">Grounding Δ</th><th class=\"svelte-91ll7b\">W / L / T</th></tr></thead><tbody></tbody></table></div>"), u0 = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><span> </span></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"muted svelte-91ll7b\"><!></td></tr>"), d0 = /* @__PURE__ */ n("<div class=\"diff-section svelte-91ll7b\" aria-label=\"Task-by-task Base vs Tuned diff\"><div class=\"panel-hdr svelte-91ll7b\"><span class=\"k svelte-91ll7b\">Task-by-Task Base vs. Tuned Diff</span> <div class=\"chip-bar svelte-91ll7b\" role=\"group\" aria-label=\"Filter task diffs\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div></div> <div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Task</th><th class=\"svelte-91ll7b\">Slice</th><th class=\"svelte-91ll7b\">Outcome</th><th class=\"svelte-91ll7b\">Score (Base → Tuned)</th><th class=\"svelte-91ll7b\">Reasoning (/60)</th><th class=\"svelte-91ll7b\">Notes</th></tr></thead><tbody></tbody></table></div></div>"), f0 = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Comparison verdict\"><div class=\"panel-hdr svelte-91ll7b\"><div class=\"title-row svelte-91ll7b\"><h3 class=\"svelte-91ll7b\">Gate Verdict</h3> <span> </span></div> <!></div> <div class=\"gate-pills svelte-91ll7b\" aria-label=\"Individual gate checks\"><span> </span> <span> </span> <span> </span> <span> </span> <span> </span></div> <dl class=\"delta-grid svelte-91ll7b\"><div><dt class=\"svelte-91ll7b\">Eval Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Reasoning Δ (/60)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Style Δ (/40)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Control Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Grounding Violation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Router Escalation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div></dl> <!> <!> <!></section>"), p0 = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td></tr>"), m0 = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Live grading summary\"><h3 class=\"svelte-91ll7b\">Live Grade Summary</h3> <div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Split</th><th class=\"svelte-91ll7b\">Tasks</th><th class=\"svelte-91ll7b\">Strict Pass</th><th class=\"svelte-91ll7b\">Mean Score</th><th class=\"svelte-91ll7b\">Reasoning /60</th><th class=\"svelte-91ll7b\">Style /40</th><th class=\"svelte-91ll7b\">Grounding</th><th class=\"svelte-91ll7b\">Latency p50 / p95</th></tr></thead><tbody></tbody></table></div></section>"), h0 = /* @__PURE__ */ n("<div class=\"stack svelte-91ll7b\"><div class=\"two-col svelte-91ll7b\"><section class=\"panel svelte-91ll7b\" aria-label=\"Go/No-Go report comparison\"><h3 class=\"svelte-91ll7b\">Go/No-Go Gate Comparison</h3> <p class=\"muted svelte-91ll7b\">Compare Base vs. Tuned evaluation JSON reports against pre-registered reasoning, strict\n        pass, control non-regression, grounding, and per-slice gates.</p> <div class=\"form svelte-91ll7b\"><label class=\"svelte-91ll7b\">Base report JSON path <input placeholder=\"staging/eval-base.json\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Tuned report JSON path <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-91ll7b\"/></label> <!> <label class=\"svelte-91ll7b\">Min slice count (optional, default 6) <input type=\"number\" min=\"1\" placeholder=\"6\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Compare Reports</button></div></div></section> <section class=\"panel svelte-91ll7b\" aria-label=\"Live endpoint grader\"><h3 class=\"svelte-91ll7b\">Live Endpoint Grader</h3> <p class=\"muted svelte-91ll7b\">Grade any local OpenAI-compatible <code>/v1</code> endpoint on benchmark splits and save a\n        reproducible evaluation report.</p> <div class=\"form svelte-91ll7b\"><div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Endpoint base URL <input type=\"url\" placeholder=\"http://127.0.0.1:9337/v1\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Model ID <input placeholder=\"Qwen3-4B-Q4_K_M\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Benchmark tasks JSONL path <input class=\"svelte-91ll7b\"/></label> <!> <div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Output report JSON path <input class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Splits <input placeholder=\"eval,control\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Local GGUF path (optional, binds model SHA-256) <input placeholder=\"staging/export/model-Q4_K_M.gguf\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Run Live Grade</button> <!></div></div></section></div> <!> <!></div>"), g0 = {
	hash: "svelte-91ll7b",
	code: ".stack.svelte-91ll7b {display:grid;gap:14px;}.two-col.svelte-91ll7b {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-91ll7b {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-91ll7b {align-items:center;display:flex;gap:10px;}.panel.svelte-91ll7b h3:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-91ll7b {color:var(--md-muted);font-size:0.85rem;margin:0;}.k.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.form.svelte-91ll7b {display:grid;gap:10px;}.field-row.svelte-91ll7b {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}label.svelte-91ll7b {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-91ll7b:focus-visible,\n  .btn.svelte-91ll7b:focus-visible,\n  .chip.svelte-91ll7b:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.chip-bar.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;}.chip-pair.svelte-91ll7b {align-items:center;background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:inline-flex;font-size:0.78rem;gap:6px;padding:2px 6px 2px 10px;}.chip.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:2px 9px;}.chip.active.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.diff-section.svelte-91ll7b {display:grid;gap:8px;}.row-actions.svelte-91ll7b,\n  .gate-pills.svelte-91ll7b {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-91ll7b:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-91ll7b {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-91ll7b {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-91ll7b {border-color:var(--md-bad);color:var(--md-bad);}.delta-grid.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px 14px;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));margin:0;padding:12px;}.delta-grid.svelte-91ll7b dt:where(.svelte-91ll7b) {color:var(--md-muted);font-size:0.78rem;}.delta-grid.svelte-91ll7b dd:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:2px 0 0;}.wlt-box.svelte-91ll7b {display:grid;gap:6px;}.wlt-bar.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:flex;height:10px;overflow:hidden;}.seg.win.svelte-91ll7b {background:var(--md-good);}.seg.tie.svelte-91ll7b {background:var(--md-border);}.seg.loss.svelte-91ll7b {background:var(--md-bad);}.table-wrap.svelte-91ll7b {overflow-x:auto;}table.svelte-91ll7b {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-91ll7b,\n  td.svelte-91ll7b {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;}th.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}"
};
nc(["click"]);
// src/components/LossSparkline.svelte
var _0 = /* @__PURE__ */ n("<div class=\"spark-wrap svelte-1p7ogni\"><div class=\"spark-meta svelte-1p7ogni\"><span class=\"k svelte-1p7ogni\"> </span> <span class=\"nums svelte-1p7ogni\"> <strong class=\"svelte-1p7ogni\"> </strong> </span></div> <svg class=\"spark svelte-1p7ogni\" preserveAspectRatio=\"none\" role=\"img\"><polyline fill=\"none\" stroke=\"var(--md-accent)\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\"></polyline></svg></div>"), ev = {
	hash: "svelte-1p7ogni",
	code: ".spark-wrap.svelte-1p7ogni {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:6px;padding:10px 12px;}.spark-meta.svelte-1p7ogni {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.k.svelte-1p7ogni {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.nums.svelte-1p7ogni {color:var(--md-muted);font-size:0.85rem;}.nums.svelte-1p7ogni strong:where(.svelte-1p7ogni) {color:var(--md-fg);font-weight:600;}.spark.svelte-1p7ogni {display:block;height:56px;width:100%;}"
}, 
// src/components/JobsTab.svelte
tv = (e, t = f, n = f) => {
	var r = ov(), i = ca(r), a = (e) => {
		var r = nv(), i = z(r);
		Q(i, "aria-valuemin", 0), Q(i, "aria-valuemax", 100);
		var a = B(i), o = V(i, 2), s = z(o), c = V(s), l = (e) => {
			var n = cf();
			H(() => q(n, `(${t().progress.completed ?? ""}/${t().progress.total ?? ""})`)), K(e, n);
		};
		J(c, (e) => {
			t().progress?.completed != null && t().progress?.total != null && e(l);
		}), P(o), P(r), H(() => {
			Q(i, "aria-label", `${t().id ?? ""} progress`), Q(i, "aria-valuenow", n()), _p(a, `width: ${n() ?? ""}%`), q(s, `${t().progress?.stage ?? ""} ${n() ?? ""}% `);
		}), K(e, r);
	}, o = (e) => {
		var n = rv(), r = B(n, !0);
		H(() => q(r, t().progress.stage)), K(e, n);
	}, s = (e) => {
		K(e, iv());
	};
	J(i, (e) => {
		n() === null ? t().progress?.stage ? e(o, 1) : e(s, -1) : e(a);
	});
	var c = V(i, 2), l = (e) => {
		var n = av(), r = z(n), i = (e) => {
			var n = cf();
			H((e) => q(n, `loss ${e ?? ""}`), [() => t().progress.loss.toFixed(4)]), K(e, n);
		};
		J(r, (e) => {
			t().progress?.loss != null && e(i);
		});
		var a = V(r, 2), o = (e) => {
			K(e, cf("·"));
		};
		J(a, (e) => {
			t().progress?.loss != null && t().progress?.message && e(o);
		});
		var s = V(a, 2), c = (e) => {
			var n = cf();
			H(() => q(n, t().progress.message)), K(e, n);
		};
		J(s, (e) => {
			t().progress?.message && e(c);
		}), P(n), K(e, n);
	};
	J(c, (e) => {
		(t().progress?.loss != null || t().progress?.message) && e(l);
	}), K(e, r);
}, nv = /* @__PURE__ */ n("<div class=\"prog svelte-66ywof\"><div class=\"bar svelte-66ywof\" role=\"progressbar\"><div class=\"fill svelte-66ywof\"></div></div> <span> <!></span></div>"), rv = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\"> </span>"), iv = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\">—</span>"), av = /* @__PURE__ */ n("<div class=\"muted svelte-66ywof\"><!> <!> <!></div>"), ov = /* @__PURE__ */ n("<!> <!>", 1), sv = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">Loading distillation jobs…</p>"), cv = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">No distillation jobs yet. Use <strong>Distill &amp; Data</strong> or run <code>mesh-distill distill</code>.</p>"), lv = /* @__PURE__ */ n("<div class=\"detail svelte-66ywof\"> </div>"), uv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-66ywof\"> </button>"), dv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\"> </button>"), fv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-66ywof\"> </button> <button type=\"button\" class=\"btn svelte-66ywof\">Keep</button>", 1), pv = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\">Delete</button>"), mv = /* @__PURE__ */ n("<tr><td class=\"svelte-66ywof\"><button type=\"button\" class=\"link svelte-66ywof\"> </button> <!> <!></td><td class=\"svelte-66ywof\"><div> </div> <div class=\"muted svelte-66ywof\"> </div></td><td class=\"svelte-66ywof\"><span> </span></td><td class=\"svelte-66ywof\"><!></td><td class=\"row-actions svelte-66ywof\"><!> <!> <!> <button type=\"button\" class=\"btn svelte-66ywof\"> </button> <!></td></tr>"), hv = /* @__PURE__ */ n("<div class=\"table-wrap svelte-66ywof\"><table class=\"svelte-66ywof\"><thead><tr><th class=\"svelte-66ywof\">Job</th><th class=\"svelte-66ywof\">Model &amp; Recipe</th><th class=\"svelte-66ywof\">Phase</th><th class=\"svelte-66ywof\">Progress</th><th class=\"svelte-66ywof\">Actions</th></tr></thead><tbody></tbody></table></div>"), gv = /* @__PURE__ */ n("· GGUF: <code> </code>", 1), _v = /* @__PURE__ */ n("<li> </li>"), ey = /* @__PURE__ */ n("<li class=\"step current svelte-66ywof\"> </li>"), ty = /* @__PURE__ */ n("<div class=\"subcard svelte-66ywof\"><h4 class=\"svelte-66ywof\">Promote Job with Go/No-Go Reports</h4> <p class=\"muted svelte-66ywof\">Provide Base and Tuned evaluation report JSON paths to run Go/No-Go verification and\n          atomically promote this job's exported GGUF into the active slot.</p> <div class=\"inline-form svelte-66ywof\"><label class=\"svelte-66ywof\">Base report JSON (optional) <input placeholder=\"staging/eval-base.json\" class=\"svelte-66ywof\"/></label> <label class=\"svelte-66ywof\">Tuned report JSON (optional) <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-66ywof\"/></label> <label class=\"svelte-66ywof\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-66ywof\"/></label></div> <div class=\"row-actions svelte-66ywof\"><button type=\"button\" class=\"btn primary svelte-66ywof\">Verify &amp; Promote Job</button></div></div>"), ny = /* @__PURE__ */ n("· Gate: <strong> </strong>", 1), ry = /* @__PURE__ */ n("<li class=\"svelte-66ywof\"><span> </span> <strong> </strong> <span class=\"muted svelte-66ywof\"> </span></li>"), iy = /* @__PURE__ */ n("<p class=\"err-line svelte-66ywof\"> </p>"), ay = /* @__PURE__ */ n("<div class=\"err-list svelte-66ywof\"></div>"), oy = /* @__PURE__ */ n("<div class=\"subcard svelte-66ywof\" aria-label=\"Bundle verification result\"><div class=\"panel-hdr svelte-66ywof\"><h4 class=\"svelte-66ywof\">Bundle Integrity</h4> <span> </span></div> <p class=\"muted svelte-66ywof\">Manifest: <code> </code> <!></p> <ul class=\"checks svelte-66ywof\"></ul> <!></div>"), sy = /* @__PURE__ */ n("<pre class=\"logs svelte-66ywof\"> </pre>"), cy = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\"> </p>"), ly = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">No worker log lines recorded yet.</p>"), uy = /* @__PURE__ */ n("<h4 class=\"svelte-66ywof\">Eval Server Log</h4> <pre class=\"logs svelte-66ywof\"> </pre>", 1), dy = /* @__PURE__ */ n("<section class=\"panel svelte-66ywof\"><div class=\"panel-hdr svelte-66ywof\"><div><h3 class=\"svelte-66ywof\"> </h3> <p class=\"muted svelte-66ywof\">Output: <code> </code> <!></p></div> <div class=\"row-actions svelte-66ywof\"><button type=\"button\" class=\"btn svelte-66ywof\">Verify Bundle</button> <!> <button type=\"button\" class=\"btn svelte-66ywof\">Close</button></div></div> <ol class=\"stepper svelte-66ywof\" aria-label=\"Job lifecycle stages\"><!> <!></ol> <!> <!> <!> <div class=\"log-controls svelte-66ywof\"><label class=\"filter-label svelte-66ywof\">Filter logs <input type=\"search\" placeholder=\"Search worker or eval logs…\" class=\"svelte-66ywof\"/></label> <label class=\"tail-label svelte-66ywof\">Tail lines <select class=\"svelte-66ywof\"><option>80 lines</option><option>200 lines</option><option>500 lines</option></select></label></div> <!> <!></section>"), fy = /* @__PURE__ */ n("<section class=\"panel svelte-66ywof\" aria-label=\"Distillation jobs\"><!></section> <!>", 1), py = {
	hash: "svelte-66ywof",
	code: ".panel.svelte-66ywof {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-66ywof {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel-hdr.svelte-66ywof h3:where(.svelte-66ywof),\n  .panel.svelte-66ywof h4:where(.svelte-66ywof) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-66ywof,\n  .detail.svelte-66ywof {color:var(--md-muted);font-size:0.85rem;margin:0;}.detail.svelte-66ywof {font-size:0.78rem;margin-top:2px;}.table-wrap.svelte-66ywof {overflow-x:auto;}table.svelte-66ywof {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-66ywof,\n  td.svelte-66ywof {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;vertical-align:top;}th.svelte-66ywof {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}tr.selected.svelte-66ywof {background:var(--md-panel);}.link.svelte-66ywof {background:none;border:none;border-radius:var(--md-radius);color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.link.svelte-66ywof:focus-visible,\n  .btn.svelte-66ywof:focus-visible,\n  input.svelte-66ywof:focus-visible,\n  select.svelte-66ywof:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-66ywof:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-66ywof {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-66ywof {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.prog.svelte-66ywof {display:grid;font-size:0.78rem;gap:4px;min-width:140px;}.bar.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-66ywof {background:var(--md-accent);height:100%;}.row-actions.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;}.stepper.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;}.step.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.step.done.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.step.current.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.subcard.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.inline-form.svelte-66ywof {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));}.log-controls.svelte-66ywof {display:flex;flex-wrap:wrap;gap:10px;}.filter-label.svelte-66ywof {flex:1;min-width:220px;}.tail-label.svelte-66ywof {min-width:130px;}label.svelte-66ywof {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-66ywof,\n  select.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}.checks.svelte-66ywof {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.checks.svelte-66ywof li:where(.svelte-66ywof) {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:8px;}.err-list.svelte-66ywof {display:grid;gap:4px;}.err-line.svelte-66ywof {color:var(--md-bad);font-size:0.85rem;margin:0;}.logs.svelte-66ywof {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;max-height:280px;overflow:auto;padding:10px 12px;white-space:pre-wrap;}"
};
nc(["click", "change"]);
// src/components/ModelSlotTab.svelte
var my = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\"><code> </code></p>"), hy = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hqtlak\">Rollback to Previous</button>"), gy = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Present</span>"), _y = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Missing on Disk</span>"), e2 = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Verified</span>"), t2 = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Digest Mismatch</span>"), n2 = /* @__PURE__ */ n("<span class=\"pill svelte-1hqtlak\">Unchecked</span>"), r2 = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">(file not on disk)</span>"), i2 = /* @__PURE__ */ n("<code> </code> <!>", 1), a2 = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">None recorded</span>"), o2 = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Active GGUF</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Size</dt> <dd class=\"svelte-1hqtlak\"> </dd> <dt class=\"svelte-1hqtlak\">SHA-256</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Rollback Target</dt> <dd class=\"svelte-1hqtlak\"><!></dd></dl>"), s2 = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\">No promoted model in <code> </code> yet. Promote a verified\n        job that passes the Go/No-Go gate to activate it here.</p>"), c2 = /* @__PURE__ */ n("<option></option>"), l2 = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Fused SafeTensors</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">BF16 GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">Quantized GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd></dl> <pre class=\"cmd svelte-1hqtlak\"> </pre>", 1), u2 = /* @__PURE__ */ n("<div class=\"stack svelte-1hqtlak\"><section class=\"panel svelte-1hqtlak\" aria-label=\"Promoted model slot\"><div class=\"panel-hdr svelte-1hqtlak\"><div><h3 class=\"svelte-1hqtlak\">Promoted Model Slot</h3> <!></div> <!></div> <!></section> <section class=\"panel svelte-1hqtlak\" aria-label=\"GGUF export plan preview\"><h3 class=\"svelte-1hqtlak\">GGUF Export Plan Preview</h3> <p class=\"muted svelte-1hqtlak\">Inspect the exact SafeTensors → BF16 GGUF → quantized GGUF paths and commands without\n      modifying disk.</p> <div class=\"field-row svelte-1hqtlak\"><label class=\"svelte-1hqtlak\">Base model <input list=\"md-slot-models\" class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Adapter directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Work directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Quant type <input list=\"md-quant-types\" placeholder=\"Q4_K_M\" class=\"svelte-1hqtlak\"/></label></div> <datalist id=\"md-slot-models\"></datalist> <datalist id=\"md-quant-types\"></datalist> <div class=\"row-actions svelte-1hqtlak\"><button type=\"button\" class=\"btn primary svelte-1hqtlak\">Preview Export Plan</button></div> <!></section></div>"), d2 = {
	hash: "svelte-1hqtlak",
	code: ".stack.svelte-1hqtlak {display:grid;gap:14px;}.panel.svelte-1hqtlak {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hqtlak {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel.svelte-1hqtlak h3:where(.svelte-1hqtlak) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-1hqtlak {color:var(--md-muted);font-size:0.85rem;margin:0;}.kv.svelte-1hqtlak {display:grid;gap:10px 16px;grid-template-columns:minmax(130px, auto) 1fr;margin:0;}.kv.svelte-1hqtlak dt:where(.svelte-1hqtlak) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1hqtlak dd:where(.svelte-1hqtlak) {font-size:0.9rem;margin:0;word-break:break-all;}.inline-meta.svelte-1hqtlak,\n  .row-actions.svelte-1hqtlak {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.field-row.svelte-1hqtlak {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hqtlak {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hqtlak:focus-visible,\n  .btn.svelte-1hqtlak:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hqtlak {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hqtlak:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hqtlak {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hqtlak {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-1hqtlak {border-color:var(--md-bad);color:var(--md-bad);}.cmd.svelte-1hqtlak {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;white-space:pre-wrap;}"
};
nc(["click"]);
// src/components/SetupChecklist.svelte
var f2 = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\">Enable idle-GPU inference observation</strong> <p class=\"svelte-jm17rt\">In <code>~/.mesh-llm/config.toml</code>, add or update <code></code> under your existing <code>[[plugin]]</code> entry for <code> </code> (or add the full stanza below if none exists), then restart:</p> <pre class=\"snippet svelte-jm17rt\"> </pre></div> <div class=\"btn-group svelte-jm17rt\"><button type=\"button\" class=\"btn svelte-jm17rt\">Copy Line</button> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Stanza</button></div></div>"), p2 = /* @__PURE__ */ n("Capture inspection/pruning, dataset verification, live endpoint grading, Go/No-Go\n                comparison, and slot promotion all work on CPU. Local LoRA/DPO training requires an\n                NVIDIA CUDA or Apple Silicon GPU (missing packages: <code> </code>).", 1), m2 = /* @__PURE__ */ n("Missing packages: <code> </code>.\n                Bootstrap the managed worker venv with:", 1), h2 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-jm17rt\"> </button>"), g2 = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\"> </strong> <p class=\"svelte-jm17rt\"><!></p> <pre class=\"snippet svelte-jm17rt\"></pre></div> <div class=\"btn-group svelte-jm17rt\"><!> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Command</button></div></div>"), _2 = /* @__PURE__ */ n("<section class=\"checklist svelte-jm17rt\" aria-label=\"Setup checklist\"><div class=\"checklist-hdr svelte-jm17rt\"><h3 class=\"svelte-jm17rt\">Setup Checklist</h3> <span class=\"sub svelte-jm17rt\">Complete these items before starting local GPU training.</span></div> <div class=\"items svelte-jm17rt\"><!> <!></div></section>"), e4 = {
	hash: "svelte-jm17rt",
	code: ".checklist.svelte-jm17rt {background:var(--md-panel-strong);border:1px solid var(--md-warn);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.checklist-hdr.svelte-jm17rt {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px 12px;}.checklist-hdr.svelte-jm17rt h3:where(.svelte-jm17rt) {color:var(--md-warn);font-size:1rem;font-weight:600;margin:0;}.sub.svelte-jm17rt {color:var(--md-muted);font-size:0.85rem;}.items.svelte-jm17rt {display:grid;gap:12px;}.item.svelte-jm17rt {align-items:flex-start;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-top:12px;}.item-body.svelte-jm17rt {display:grid;flex:1;gap:6px;min-width:240px;}.item-body.svelte-jm17rt strong:where(.svelte-jm17rt) {font-size:0.9rem;}.item-body.svelte-jm17rt p:where(.svelte-jm17rt) {color:var(--md-muted);font-size:0.85rem;margin:0;}.snippet.svelte-jm17rt {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;}.btn-group.svelte-jm17rt {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-jm17rt {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-jm17rt {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-jm17rt:disabled {cursor:not-allowed;opacity:0.5;}.btn.svelte-jm17rt:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
nc(["click"]);
// src/components/StatusCards.svelte
var t4 = /* @__PURE__ */ n("<span> </span>"), n4 = /* @__PURE__ */ n("· Job: <code class=\"svelte-197eovd\"> </code>", 1), r4 = /* @__PURE__ */ n("· Auto-Distill on <!>", 1), i4 = /* @__PURE__ */ n(" <!> <!>", 1), a4 = /* @__PURE__ */ n(" <!> <!> <!> <!>", 1), o4 = /* @__PURE__ */ n("<!> <!>", 1), s4 = /* @__PURE__ */ n("<section class=\"stats svelte-197eovd\" aria-label=\"System overview\"><div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Supervisor</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Compute &amp; Storage</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Toolchain &amp; Worker</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div></section>"), c4 = {
	hash: "svelte-197eovd",
	code: ".stats.svelte-197eovd {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.stat.svelte-197eovd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-197eovd {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.v.svelte-197eovd {font-size:1rem;font-weight:600;}.hint.svelte-197eovd {color:var(--md-muted);font-size:0.85rem;line-height:1.4;}code.svelte-197eovd {color:var(--md-fg);font-size:0.85rem;}.pill.svelte-197eovd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-197eovd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-197eovd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-197eovd {border-color:var(--md-bad);color:var(--md-bad);}"
}, 
// src/DistillPage.svelte
l4 = /* @__PURE__ */ n("<span class=\"ver svelte-1qah6rb\"> </span>"), u4 = /* @__PURE__ */ n("<button type=\"button\">Evaluate &amp; Gate</button>"), d4 = /* @__PURE__ */ n("<button type=\"button\">Model Slot</button>"), f4 = /* @__PURE__ */ n("<span> </span>"), p4 = /* @__PURE__ */ n("<div><div class=\"alert-body svelte-1qah6rb\"><strong> </strong> <!></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Dismiss</button></div>"), m4 = /* @__PURE__ */ n("<code class=\"slot-strip-name svelte-1qah6rb\"> </code> <span> </span>", 1), h4 = /* @__PURE__ */ n("<span class=\"slot-strip-empty svelte-1qah6rb\">No promoted model yet</span>"), g4 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1qah6rb\">Rollback</button>"), _4 = /* @__PURE__ */ n("<section class=\"slot-strip svelte-1qah6rb\" aria-label=\"Promoted model slot summary\"><div class=\"slot-strip-info svelte-1qah6rb\"><span class=\"slot-strip-label svelte-1qah6rb\">Promoted Slot</span> <!></div> <div class=\"slot-strip-actions svelte-1qah6rb\"><!> <button type=\"button\" class=\"btn svelte-1qah6rb\">Slot Details</button></div></section>"), e3 = /* @__PURE__ */ n("<!> <!>", 1), t3 = /* @__PURE__ */ n("<div class=\"shell svelte-1qah6rb\"><header class=\"page-hdr svelte-1qah6rb\"><div><div class=\"title-row svelte-1qah6rb\"><h2 class=\"svelte-1qah6rb\"> </h2> <!></div> <p class=\"sub svelte-1qah6rb\">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <div class=\"hdr-actions svelte-1qah6rb\"><div class=\"mode-switch svelte-1qah6rb\" role=\"group\" aria-label=\"View mode\"><button type=\"button\">Simple</button> <button type=\"button\">Advanced</button></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Refresh</button></div></header> <!> <!> <nav class=\"tabs svelte-1qah6rb\" aria-label=\"Distillation views\"><button type=\"button\"> </button> <!> <button type=\"button\"> </button> <!></nav> <!> <!> <div><!></div> <div><!></div> <div><!></div></div>"), n3 = {
	hash: "svelte-1qah6rb",
	code: ".shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;width:100%;}.page-hdr.svelte-1qah6rb {align-items:flex-start;border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-bottom:12px;}.title-row.svelte-1qah6rb {align-items:center;display:flex;gap:8px;}.page-hdr.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:600;margin:0;}.ver.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.sub.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;margin:4px 0 0;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;padding-bottom:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.9rem;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.hdr-actions.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.mode-switch.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:inline-flex;padding:2px;}.mode-btn.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:4px 10px;}.mode-btn.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.mode-btn.svelte-1qah6rb:focus-visible,\n  .tab.svelte-1qah6rb:focus-visible,\n  .btn.svelte-1qah6rb:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.slot-strip.svelte-1qah6rb {align-items:center;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;padding:10px 14px;}.slot-strip-info.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;min-width:0;}.slot-strip-label.svelte-1qah6rb {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;}.slot-strip-name.svelte-1qah6rb {font-size:0.85rem;font-weight:600;}.slot-strip-empty.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;}.slot-strip-actions.svelte-1qah6rb {display:flex;flex-wrap:wrap;gap:8px;}.pill.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.alert.svelte-1qah6rb {align-items:flex-start;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);display:flex;flex-wrap:wrap;font-size:0.85rem;gap:10px;justify-content:space-between;padding:10px 12px;}.alert-body.svelte-1qah6rb {display:grid;gap:2px;min-width:0;}.alert.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.alert.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.alert.bad.svelte-1qah6rb {border-color:var(--md-bad);color:var(--md-bad);}"
};
function r3(e, t) {
	ut(t, !0), hp(e, n3);
	let n = /* @__PURE__ */ I(R(function() {
		try {
			return window.localStorage.getItem("mesh-distill.ui-mode") === "advanced" ? "advanced" : "simple";
		} catch {
			return "simple";
		}
	}())), r = /* @__PURE__ */ I("jobs"), i = /* @__PURE__ */ I(!0);
	function a(e) {
		L(n, R(e)), function(e) {
			try {
				window.localStorage.setItem(tg, e);
			} catch {}
		}(e), e === "simple" && (W(r) === "evaluate" || W(r) === "slot") && L(r, "jobs");
	}
	let o = /* @__PURE__ */ I(null), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(null), l = /* @__PURE__ */ I(null), u = /* @__PURE__ */ I(null), d = /* @__PURE__ */ I(mh), f = /* @__PURE__ */ I(null), m = /* @__PURE__ */ I([]), h = /* @__PURE__ */ I(null), g = /* @__PURE__ */ I(null), _ = /* @__PURE__ */ I(null), v = /* @__PURE__ */ I(80), y = /* @__PURE__ */ I(null), b = /* @__PURE__ */ I(null), x = /* @__PURE__ */ I(null), S = /* @__PURE__ */ I(null), C = /* @__PURE__ */ I(null), w = /* @__PURE__ */ I(null), T = /* @__PURE__ */ I(null), E = /* @__PURE__ */ I(null), D = !0, O = null, k = 0;
	async function ee(e = !1, n = !1) {
		if (n && (O !== null || document.hidden)) return;
		O?.abort();
		let r = new AbortController();
		O = r;
		try {
			let n = [
				th(t.host, "status", {}, r.signal),
				th(t.host, "list_jobs", {}, r.signal),
				th(t.host, "slot_status", {}, r.signal)
			];
			e && (n.push(th(t.host, "check", {}, r.signal)), n.push(th(t.host, "list_profiles", {}, r.signal).catch(() => null)), n.push(th(t.host, "discover_paths", {}, r.signal).catch(() => null)));
			let [i, a, s, c, p, y] = await Promise.all(n);
			if (!D || r.signal.aborted) return;
			L(l, i), L(m, (a.jobs ?? []).slice()), L(h, s), c && L(u, c);
			let b = p?.profiles;
			if (b && b.length > 0 && L(d, b.slice()), y && L(f, y), W(g)) {
				let e = await th(t.host, "job_logs", {
					job_id: W(g),
					lines: W(v)
				}, r.signal);
				if (!D || r.signal.aborted) return;
				L(_, e);
			}
			k = 0, (W(o)?.title === "Refresh failed" || W(o)?.title === "Connection interrupted") && L(o, null);
		} catch (e) {
			if (r.signal.aborted || !D) return;
			n ? (k += 1) >= 2 && L(o, {
				tone: "warn",
				title: "Connection interrupted",
				detail: `Retrying automatically… (${dh(e)})`
			}) : (k = 0, L(o, {
				tone: "bad",
				title: "Refresh failed",
				detail: dh(e)
			}));
		} finally {
			O === r && (O = null), D && !r.signal.aborted && L(i, !1);
		}
	}
	function A(e, n, r) {
		L(o, {
			tone: e,
			title: n,
			detail: r
		}), t.host.notifications.show({
			title: n,
			description: r,
			tone: e === "good" ? "success" : e === "bad" ? "error" : "warning"
		});
	}
	async function j(e, t, n = null, r = !1) {
		L(s, R(e)), L(c, R(n)), L(o, null);
		try {
			return await t(), await ee(r, !1), !0;
		} catch (t) {
			let n = dh(t);
			return A("bad", `${e} failed`, n), !1;
		} finally {
			L(s, null), L(c, null);
		}
	}
	async function te(e, n) {
		try {
			L(_, await th(t.host, "job_logs", {
				job_id: e,
				lines: n
			}));
		} catch (e) {
			L(_, null), L(o, {
				tone: "bad",
				title: "Failed loading logs",
				detail: dh(e)
			});
		}
	}
	async function ne(e) {
		W(g) === e ? (L(g, null), L(_, null)) : (L(g, R(e)), await te(e, W(v)));
	}
	function re(e) {
		L(v, R(e)), W(g) && te(W(g), e);
	}
	function ie(e) {
		j("Run job", async () => {
			await th(t.host, "run_job", { job_id: e }), A("good", "Training started", e);
		}, e);
	}
	function ae(e) {
		j("Cancel job", async () => {
			await th(t.host, "cancel_job", { job_id: e }), A("warn", "Job cancelled", e);
		}, e);
	}
	function oe(e) {
		j("Promote job", async () => {
			await th(t.host, "promote_job", e), A("good", "Model promoted", e.job_id);
		}, e.job_id);
	}
	function M(e) {
		j("Delete job", async () => {
			await th(t.host, "delete_job", { job_id: e }), W(g) === e && (L(g, null), L(_, null)), A("good", "Job deleted", `${e} removed from job list (artifacts on disk kept)`);
		}, e);
	}
	function se(e) {
		j("Verify bundle", async () => {
			let n = await th(t.host, "verify_bundle", { path: e });
			L(y, n), t.host.notifications.show({
				title: `Bundle ${n.status}`,
				description: n.manifest_path,
				tone: n.status === "verified" ? "success" : "warning"
			});
		});
	}
	function ce() {
		j("Rollback slot", async () => {
			await th(t.host, "rollback"), t.host.notifications.show({
				title: "Rolled back active model slot",
				tone: "info"
			});
		});
	}
	eh(() => {
		D = !0, ee(!0, !1);
		let e = window.setInterval(() => {
			ee(!1, !0);
		}, 3e3);
		return () => {
			D = !1, O?.abort(), O = null, window.clearInterval(e);
		};
	});
	var le = t3();
	_d("storage", ea, function(e) {
		if (e.key !== "mesh-distill.ui-mode") return;
		let t = e.newValue === "advanced" ? "advanced" : "simple";
		L(n, R(t)), t === "simple" && (W(r) === "evaluate" || W(r) === "slot") && L(r, "jobs");
	}), _d("visibilitychange", ta, function() {
		!document.hidden && D && ee(!1, !0);
	});
	var N = z(le), ue = z(N), de = z(ue), pe = z(de), me = B(pe, !0), he = V(pe, 2), ge = (e) => {
		var t = l4(), n = B(t);
		H(() => q(n, `v${W(l).version ?? ""}`)), K(e, t);
	};
	J(he, (e) => {
		W(l)?.version && e(ge);
	}), P(de), fe(2), P(ue);
	var _e = V(ue, 2), et = z(_e), tt = z(et), nt = V(tt, 2);
	P(et);
	var rt = V(et, 2);
	P(_e), P(N);
	var it = V(N, 2);
	(function(e, t) {
		ut(t, !0), hp(e, c4);
		let n = /* @__PURE__ */ F(() => t.status ? ah(t.status.supervisor) : null), r = /* @__PURE__ */ F(() => t.preflight?.gpus?.[0] ?? null), i = /* @__PURE__ */ F(() => t.preflight ? t.preflight.skippy_quantize_found ? "skippy-quantize" : t.preflight.llama_quantize_found ? "llama-quantize" : "no quantizer" : null);
		var a = s4(), o = z(a), s = V(z(o), 2), c = z(s), l = (e) => {
			var t = t4(), r = B(t, !0);
			H(() => {
				Y(t, 1, `pill ${W(n).tone ?? ""}`, "svelte-197eovd"), q(r, W(n).pillLabel);
			}), K(e, t);
		}, u = (e) => {
			K(e, cf("—"));
		};
		J(c, (e) => {
			W(n) ? e(l) : e(u, -1);
		}), P(s);
		var d = V(s, 2), f = z(d), p = (e) => {
			var n = i4(), r = ca(n), i = V(r), a = (e) => {
				var n = n4(), r = B(V(ca(n)), !0);
				H(() => q(r, t.status.supervisor.active_job_id)), K(e, n);
			};
			J(i, (e) => {
				t.status.supervisor.active_job_id && e(a);
			});
			var o = V(i, 2), s = (e) => {
				var n = r4(), r = V(ca(n)), i = (e) => {
					var n = cf();
					H(() => q(n, `(${t.status.supervisor.auto_distill_last_status ?? ""})`)), K(e, n);
				};
				J(r, (e) => {
					t.status.supervisor.auto_distill_last_status && e(i);
				}), K(e, n);
			};
			J(o, (e) => {
				t.status.supervisor.auto_distill_enabled && e(s);
			}), H(() => q(r, `Preemptions: ${t.status.supervisor.preemptions_total ?? ""}
        · Active inferences: ${t.status.supervisor.active_inference_count ?? ""} `)), K(e, n);
		}, m = (e) => {
			K(e, cf("Waiting for supervisor status…"));
		};
		J(f, (e) => {
			t.status ? e(p) : e(m, -1);
		}), P(d), P(o);
		var h = V(o, 2), g = V(z(h), 2), _ = z(g), v = (e) => {
			var t = cf();
			H(() => q(t, W(r).name)), K(e, t);
		}, y = (e) => {
			var n = cf();
			H(() => q(n, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""}`)), K(e, n);
		}, b = (e) => {
			K(e, cf("—"));
		};
		J(_, (e) => {
			W(r) ? e(v) : t.preflight ? e(y, 1) : e(b, -1);
		}), P(g);
		var x = V(g, 2), S = z(x), C = (e) => {
			var n = a4(), i = ca(n), a = V(i), o = (e) => {
				var n = cf();
				H((e) => q(n, `· Disk: ${e ?? ""} free`), [() => sh(t.preflight.free_disk_mib)]), K(e, n);
			};
			J(a, (e) => {
				t.preflight.free_disk_mib != null && e(o);
			});
			var s = V(a, 2), c = (e) => {
				var t = cf();
				H((e) => q(t, `· VRAM: ${e ?? ""} free`), [() => sh(W(r).vram_free_mib)]), K(e, t);
			};
			J(s, (e) => {
				W(r)?.vram_free_mib != null && e(c);
			});
			var l = V(s, 2), u = (e) => {
				var n = cf();
				H(() => q(n, `· ${t.preflight.max_temp_celsius ?? ""}°C`)), K(e, n);
			};
			J(l, (e) => {
				t.preflight.max_temp_celsius != null && e(u);
			});
			var d = V(l, 2), f = (e) => {
				var n = cf();
				H((e) => q(n, `· ${e ?? ""} W`), [() => (t.preflight.board_power_mw / 1e3).toFixed(1)]), K(e, n);
			};
			J(d, (e) => {
				t.preflight.board_power_mw != null && e(f);
			}), H((e) => q(i, `RAM: ${e ?? ""} free `), [() => sh(t.preflight.mem_available_mib)]), K(e, n);
		}, w = (e) => {
			K(e, cf("Probing host hardware…"));
		};
		J(S, (e) => {
			t.preflight ? e(C) : e(w, -1);
		}), P(x), P(h);
		var T = V(h, 2), E = V(z(T), 2), D = z(E), O = (e) => {
			var n = t4(), r = B(n, !0);
			H(() => {
				Y(n, 1, `pill ${t.preflight.worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-197eovd"), q(r, t.preflight.worker_deps.ready_to_train ? "Worker Ready" : "Missing Deps");
			}), K(e, n);
		}, k = (e) => {
			K(e, cf("—"));
		};
		J(D, (e) => {
			t.preflight ? e(O) : e(k, -1);
		}), P(E);
		var ee = V(E, 2), A = z(ee), j = (e) => {
			var n = o4(), r = ca(n), a = (e) => {
				var n = cf();
				H(() => q(n, `Missing ${t.preflight.worker_deps.missing_deps.length ?? ""} Python packages`)), K(e, n);
			}, o = (e) => {
				var n = cf();
				H(() => q(n, `PyTorch ${t.preflight.worker_deps.torch_version ?? ""}`)), K(e, n);
			}, s = (e) => {
				K(e, cf("MLX backend"));
			}, c = (e) => {
				K(e, cf("Worker configured"));
			};
			J(r, (e) => {
				t.preflight.worker_deps.missing_deps.length > 0 ? e(a) : t.preflight.worker_deps.torch_version ? e(o, 1) : t.preflight.mlx_lm_found ? e(s, 2) : e(c, -1);
			});
			var l = V(r, 2), u = (e) => {
				var t = cf();
				H(() => q(t, `· ${W(i) ?? ""}`)), K(e, t);
			};
			J(l, (e) => {
				W(i) && e(u);
			}), K(e, n);
		}, te = (e) => {
			K(e, cf("Checking worker environment…"));
		};
		J(A, (e) => {
			t.preflight ? e(j) : e(te, -1);
		}), P(ee), P(T), P(a), K(e, a), dt();
	})(it, {
		get status() {
			return W(l);
		},
		get preflight() {
			return W(u);
		}
	});
	var at = V(it, 2);
	(function(e, t) {
		ut(t, !0), hp(e, e4);
		let n = _m(t, "busyOp", 3, null), r = /* @__PURE__ */ F(() => t.status ? ah(t.status.supervisor).needsGrant : !1), i = /* @__PURE__ */ F(() => t.preflight?.worker_deps.missing_deps ?? []), a = /* @__PURE__ */ F(() => t.preflight !== null && !t.preflight.worker_deps.ready_to_train), o = /* @__PURE__ */ F(() => t.preflight !== null && t.preflight.gpus.length === 0), s = /* @__PURE__ */ F(() => t.status?.plugin_name ?? "mesh-distill"), c = "allow_inference_observation = true", l = /* @__PURE__ */ F(() => `[[plugin]]
name = "${W(s)}"
${c}`);
		var u = lf(), d = ca(u), f = (e) => {
			var u = _2(), d = V(z(u), 2), f = z(d), p = (e) => {
				var n = f2(), r = z(n), i = V(z(r), 2), a = V(z(i), 3);
				a.textContent = "allow_inference_observation = true";
				var o = B(V(a, 4), !0);
				fe(), P(i);
				var u = B(V(i, 2), !0);
				P(r);
				var d = V(r, 2), f = z(d), p = V(f, 2);
				P(d), P(n), H(() => {
					q(o, W(s)), q(u, W(l));
				}), G("click", f, () => t.onCopy("Observation setting", c)), G("click", p, () => t.onCopy("Full TOML stanza", W(l))), K(e, n);
			};
			J(f, (e) => {
				W(r) && e(p);
			});
			var m = V(f, 2), h = (e) => {
				var r = g2(), a = z(r), s = z(a), c = B(s, !0), l = V(s, 2), u = z(l), d = (e) => {
					var t = p2(), n = B(V(ca(t)), !0);
					fe(), H((e) => q(n, e), [() => W(i).join(", ") || "training dependencies"]), K(e, t);
				}, f = (e) => {
					var t = m2(), n = B(V(ca(t)), !0);
					fe(), H((e) => q(n, e), [() => W(i).join(", ") || "training dependencies"]), K(e, t);
				};
				J(u, (e) => {
					W(o) ? e(d) : e(f, -1);
				}), P(l);
				var p = V(l, 2);
				p.textContent = "mesh-distill setup-worker", P(a);
				var m = V(a, 2), h = z(m), g = (e) => {
					var r = h2(), i = B(r, !0);
					H(() => {
						Z(r, "disabled", n() !== null), q(i, n() === "Setup worker" ? "Installing worker…" : "Run Setup Worker");
					}), G("click", r, function(...e) {
						t.onSetupWorker?.apply(this, e);
					}), K(e, r);
				};
				J(h, (e) => {
					t.onSetupWorker && e(g);
				});
				var _ = V(h, 2);
				P(m), P(r), H(() => q(c, W(o) ? "No local CUDA or Apple Silicon GPU detected (CPU-only workstation)" : "Install isolated Python training worker")), G("click", _, () => t.onCopy("Setup command", "mesh-distill setup-worker")), K(e, r);
			};
			J(m, (e) => {
				W(a) && e(h);
			}), P(d), P(u), K(e, u);
		};
		J(d, (e) => {
			(W(r) || W(a)) && e(f);
		}), K(e, u), dt();
	})(at, {
		get status() {
			return W(l);
		},
		get preflight() {
			return W(u);
		},
		get busyOp() {
			return W(s);
		},
		onCopy: async function(e, n) {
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
		},
		onSetupWorker: function() {
			j("Setup worker", async () => {
				let e = await th(t.host, "setup_worker", {
					backend: "auto",
					dry_run: !1
				});
				A("good", "Worker environment ready", `${e.backend} venv at ${e.venv_dir}`);
			}, null, !0);
		}
	});
	var ot = V(at, 2), st = z(ot), ct = B(st), lt = V(st, 2), ft = (e) => {
		var t = u4();
		H(() => {
			Y(t, 1, _f(["tab", W(r) === "evaluate" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "evaluate" ? "page" : void 0);
		}), G("click", t, () => L(r, "evaluate")), K(e, t);
	};
	J(lt, (e) => {
		W(n) === "advanced" && e(ft);
	});
	var pt = V(lt, 2), mt = B(pt, !0), ht = V(pt, 2), gt = (e) => {
		var t = d4();
		H(() => {
			Y(t, 1, _f(["tab", W(r) === "slot" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "slot" ? "page" : void 0);
		}), G("click", t, () => L(r, "slot")), K(e, t);
	};
	J(ht, (e) => {
		W(n) === "advanced" && e(gt);
	}), P(ot);
	var en = V(ot, 2), tn = (e) => {
		var t = p4(), n = z(t), r = z(n), i = B(r, !0), a = V(r, 2), s = (e) => {
			var t = f4(), n = B(t, !0);
			H(() => q(n, W(o).detail)), K(e, t);
		};
		J(a, (e) => {
			W(o).detail && e(s);
		}), P(n);
		var c = V(n, 2);
		P(t), H(() => {
			Y(t, 1, `alert ${W(o).tone ?? ""}`, "svelte-1qah6rb"), Q(t, "role", W(o).tone === "bad" ? "alert" : "status"), q(i, W(o).title);
		}), G("click", c, () => L(o, null)), K(e, t);
	};
	J(en, (e) => {
		W(o) && e(tn);
	});
	var nn = V(en, 2), rn = (e) => {
		var t = e3(), o = ca(t), l = (e) => {
			var t = _4(), n = z(t), i = V(z(n), 2), o = (e) => {
				var t = m4(), n = ca(t), r = B(n, !0), i = V(n, 2), a = B(i, !0);
				H((e) => {
					q(r, e), Y(i, 1, _f(["pill", W(h).active_sha256_verified ? "good" : "warn"]), "svelte-1qah6rb"), q(a, W(h).active_sha256_verified ? "Verified" : "Unverified");
				}, [() => ng(W(h).active_gguf)]), K(e, t);
			}, c = (e) => {
				K(e, h4());
			};
			J(i, (e) => {
				W(h).has_active ? e(o) : e(c, -1);
			}), P(n);
			var l = V(n, 2), u = z(l), d = (e) => {
				var t = g4();
				H(() => Z(t, "disabled", W(s) !== null)), G("click", t, ce), K(e, t);
			};
			J(u, (e) => {
				W(h).rollback_available && e(d);
			});
			var f = V(u, 2);
			P(l), P(t), G("click", f, () => {
				a("advanced"), L(r, "slot");
			}), K(e, t);
		};
		J(o, (e) => {
			W(n) === "simple" && W(h) && e(l);
		}), function(e, t) {
			ut(t, !0), hp(e, py);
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
			], r = /* @__PURE__ */ F(() => t.jobs.find((e) => e.id === t.selectedJobId) ?? null), i = /* @__PURE__ */ F(() => W(r) ? function(e) {
				return n.findIndex((t) => t.id === e);
			}(W(r).phase) : -1), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(""), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ F(() => t.jobLogs ? function(e) {
				let t = [], n = /\b['"]?loss['"]?\s*[:=]\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/i;
				for (let r of e) {
					let e = n.exec(r);
					if (!e?.[1]) continue;
					let i = Number(e[1]);
					Number.isFinite(i) && i >= 0 && t.push(i);
				}
				return t;
			}(t.jobLogs.worker_log_tail) : []), f = /* @__PURE__ */ F(() => {
				let e = t.jobLogs?.worker_log_tail ?? [], n = W(a).trim().toLowerCase();
				return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
			}), p = /* @__PURE__ */ F(() => {
				let e = t.jobLogs?.eval_server_log_tail ?? [], n = W(a).trim().toLowerCase();
				return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
			});
			var m = fy(), h = ca(m), g = z(h), _ = (e) => {
				K(e, sv());
			}, v = (e) => {
				K(e, cv());
			}, y = (e) => {
				var n = hv(), r = z(n), i = V(z(r));
				up(i, 21, () => t.jobs, (e) => e.id, (e, n) => {
					var r = mv(), i = z(r), a = z(i), c = B(a, !0), l = V(a, 2), u = (e) => {
						var t = lv(), r = B(t, !0);
						H(() => q(r, W(n).last_detail)), K(e, t);
					};
					J(l, (e) => {
						W(n).last_detail && e(u);
					});
					var d = V(l, 2), f = (e) => {
						var t = lv(), r = B(t);
						H(() => q(r, `Preempted ${W(n).preempt_count ?? ""}×`)), K(e, t);
					};
					J(d, (e) => {
						W(n).preempt_count > 0 && e(f);
					}), P(i);
					var p = V(i), m = z(p), h = B(m, !0), g = B(V(m, 2));
					P(p);
					var _ = V(p), v = z(_), y = B(v, !0);
					P(_);
					var b = V(_), x = z(b);
					{
						let e = /* @__PURE__ */ F(() => function(e) {
							if (!e?.total || e.total <= 0) return null;
							let t = e.completed ?? 0;
							return Math.min(100, Math.max(0, Math.round(t / e.total * 100)));
						}(W(n).progress));
						tv(x, () => W(n), () => W(e));
					}
					P(b);
					var S = V(b), C = z(S), w = (e) => {
						var r = uv(), i = B(r, !0);
						H(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Run job" ? "Starting…" : W(n).phase === "preempted" ? "Resume" : "Run");
						}), G("click", r, () => t.onRunJob(W(n).id)), K(e, r);
					}, T = /* @__PURE__ */ F(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted";
					});
					J(C, (e) => {
						W(T) && e(w);
					});
					var E = V(C, 2), D = (e) => {
						var r = dv(), i = B(r, !0);
						H(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Cancel job" ? "Cancelling…" : "Cancel");
						}), G("click", r, () => t.onCancelJob(W(n).id)), K(e, r);
					}, O = /* @__PURE__ */ F(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
					});
					J(E, (e) => {
						W(O) && e(D);
					});
					var k = V(E, 2), ee = (e) => {
						var r = uv(), i = B(r, !0);
						H(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Promote job" ? "Promoting…" : "Promote");
						}), G("click", r, () => function(e) {
							e.spec.post_train?.promote ? t.onPromoteJob({ job_id: e.id }) : (t.selectedJobId !== e.id && t.onSelectJob(e.id), L(o, !0));
						}(W(n))), K(e, r);
					}, A = /* @__PURE__ */ F(() => ih(W(n).phase));
					J(k, (e) => {
						W(A) && e(ee);
					});
					var j = V(k, 2), te = B(j, !0), ne = V(j, 2), re = (e) => {
						var r = lf(), i = ca(r), a = (e) => {
							var r = fv(), i = ca(r), a = B(i, !0), o = V(i, 2);
							H(() => {
								Z(i, "disabled", t.busyOp !== null), q(a, t.busyJobId === W(n).id && t.busyOp === "Delete job" ? "Deleting…" : "Confirm Delete"), Z(o, "disabled", t.busyOp !== null);
							}), G("click", i, () => {
								L(s, null), t.onDeleteJob(W(n).id);
							}), G("click", o, () => L(s, null)), K(e, r);
						}, o = (e) => {
							var r = pv();
							H(() => Z(r, "disabled", t.busyOp !== null)), G("click", r, () => L(s, R(W(n).id))), K(e, r);
						};
						J(i, (e) => {
							W(s) === W(n).id ? e(a) : e(o, -1);
						}), K(e, r);
					}, ie = /* @__PURE__ */ F(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted" || e === "succeeded" || e === "cancelled" || e === "rejected_by_gate" || e === "failed";
					});
					J(ne, (e) => {
						W(ie) && e(re);
					}), P(S), P(r), H((e, i, o) => {
						Y(r, 1, _f(t.selectedJobId === W(n).id ? "selected" : ""), "svelte-66ywof"), Q(a, "aria-expanded", t.selectedJobId === W(n).id), q(c, W(n).id), q(h, W(n).spec.base_model), q(g, `${e ?? ""} · ${W(n).spec.quant_type ?? ""}`), Y(v, 1, `pill ${i ?? ""}`, "svelte-66ywof"), q(y, o), q(te, t.selectedJobId === W(n).id ? "Hide Inspector" : "Inspect");
					}, [
						() => {
							var e = W(n).spec;
							return e.recipe ? e.recipe : e.train_dpo_path ? "sft-dpo-lora" : "sft-lora";
						},
						() => function(e) {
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
								default: return nh(e);
							}
						}(W(n).phase),
						() => rh(W(n).phase)
					]), G("click", a, () => {
						L(o, !1), t.onSelectJob(W(n).id);
					}), G("click", j, () => {
						L(o, !1), t.onSelectJob(W(n).id);
					}), K(e, r);
				}), P(i), P(r), P(n), K(e, n);
			};
			J(g, (e) => {
				t.loading && t.jobs.length === 0 ? e(_) : t.jobs.length === 0 ? e(v, 1) : e(y, -1);
			}), P(h);
			var b = V(h, 2), x = (e) => {
				var s = dy(), m = z(s), h = z(m), g = z(h), _ = B(g), v = V(g, 2), y = V(z(v)), b = B(y, !0), x = V(y, 2), S = (e) => {
					var t = gv(), n = B(V(ca(t)), !0);
					H(() => q(n, W(r).promoted_gguf_path)), K(e, t);
				};
				J(x, (e) => {
					W(r).promoted_gguf_path && e(S);
				}), P(v), P(h);
				var C = V(h, 2), w = z(C), T = V(w, 2), E = (e) => {
					var t = dv(), n = B(t, !0);
					H(() => q(n, W(o) ? "Hide Promote Options" : "Promote with Reports…")), G("click", t, () => L(o, !W(o))), K(e, t);
				}, D = /* @__PURE__ */ F(() => ih(W(r).phase));
				J(T, (e) => {
					W(D) && e(E);
				});
				var O = V(T, 2);
				P(C), P(m);
				var k = V(m, 2), ee = z(k);
				up(ee, 19, () => n, (e) => e.id, (e, t, n) => {
					var r = _v(), a = B(r, !0);
					H(() => {
						Y(r, 1, `step ${W(i) === W(n) ? "current" : W(i) > W(n) ? "done" : ""}`, "svelte-66ywof"), Q(r, "aria-current", W(i) === W(n) ? "step" : void 0), q(a, W(t).label);
					}), K(e, r);
				});
				var A = V(ee, 2), j = (e) => {
					var t = ey(), n = B(t, !0);
					H((e) => q(n, e), [() => rh(W(r).phase)]), K(e, t);
				};
				J(A, (e) => {
					W(i) === -1 && e(j);
				}), P(k);
				var te = V(k, 2), ne = (e) => {
					var n = ty(), i = V(z(n), 4), a = z(i), o = V(z(a));
					X(o), P(a);
					var s = V(a, 2), d = V(z(s));
					X(d), P(s);
					var f = V(s, 2), p = V(z(f));
					X(p), P(f), P(i);
					var m = B(V(i, 2));
					P(n), H(() => Z(m, "disabled", t.busyOp !== null)), $(o, () => W(c), (e) => L(c, e)), $(d, () => W(l), (e) => L(l, e)), $(p, () => W(u), (e) => L(u, e)), G("click", m, () => function(e) {
						let n = W(c).trim(), r = W(l).trim(), i = W(u).trim();
						t.onPromoteJob({
							job_id: e,
							...n ? { base_report_path: n } : {},
							...r ? { tuned_report_path: r } : {},
							...i ? { slot_dir: i } : {}
						});
					}(W(r).id)), K(e, n);
				}, re = /* @__PURE__ */ F(() => W(o) && ih(W(r).phase));
				J(te, (e) => {
					W(re) && e(ne);
				});
				var ie = V(te, 2), ae = (e) => {
					var n = oy(), r = z(n), i = V(z(r), 2), a = B(i, !0);
					P(r);
					var o = V(r, 2), s = V(z(o)), c = B(s, !0), l = V(s, 2), u = (e) => {
						var n = ny(), r = B(V(ca(n)), !0);
						H(() => q(r, t.bundleReport.gate_decision)), K(e, n);
					};
					J(l, (e) => {
						t.bundleReport.gate_decision && e(u);
					}), P(o);
					var d = V(o, 2);
					up(d, 21, () => t.bundleReport.checks, (e) => e.name, (e, t) => {
						var n = ry(), r = z(n), i = B(r, !0), a = V(r, 2), o = B(a, !0), s = B(V(a, 2), !0);
						P(n), H(() => {
							Y(r, 1, `pill ${W(t).passed ? "good" : "bad"}`, "svelte-66ywof"), q(i, W(t).passed ? "PASS" : "FAIL"), q(o, W(t).name), q(s, W(t).detail);
						}), K(e, n);
					}), P(d);
					var f = V(d, 2), p = (e) => {
						var n = ay();
						up(n, 20, () => t.bundleReport.errors, (e) => e, (e, t) => {
							var n = iy(), r = B(n, !0);
							H(() => q(r, t)), K(e, n);
						}), P(n), K(e, n);
					};
					J(f, (e) => {
						t.bundleReport.errors.length > 0 && e(p);
					}), P(n), H((e) => {
						Y(i, 1, `pill ${t.bundleReport.status === "verified" ? "good" : t.bundleReport.status === "incomplete" ? "warn" : "bad"}`, "svelte-66ywof"), q(a, e), q(c, t.bundleReport.manifest_path);
					}, [() => t.bundleReport.status.toUpperCase()]), K(e, n);
				};
				J(ie, (e) => {
					t.bundleReport && t.bundleReport.bundle_dir === W(r).spec.output_dir && e(ae);
				});
				var oe = V(ie, 2), M = (e) => {
					(function(e, t) {
						ut(t, !0), hp(e, ev);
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
						var r = lf(), i = ca(r), a = (e) => {
							var r = _0(), i = z(r), a = z(i), o = B(a), s = V(a, 2), c = z(s), l = V(c), u = B(l, !0), d = V(l);
							P(s), P(i);
							var f = V(i, 2);
							Q(f, "viewBox", "0 0 260 56");
							var p = B(f);
							P(r), H((e, r, i, a, s) => {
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
						}), K(e, r), dt();
					})(e, { get points() {
						return W(d);
					} });
				};
				J(oe, (e) => {
					W(d).length >= 2 && e(M);
				});
				var se = V(oe, 2), ce = z(se), le = V(z(ce));
				X(le), P(ce);
				var N = V(ce, 2), ue = V(z(N)), de = z(ue);
				de.value = de.__value = 80;
				var fe = V(de);
				fe.value = fe.__value = 200;
				var pe = V(fe);
				pe.value = pe.__value = 500, P(ue);
				var me;
				nm(ue), P(N), P(se);
				var he = V(se, 2), ge = (e) => {
					var t = sy(), n = B(t, !0);
					H((e) => q(n, e), [() => W(f).join("\n")]), K(e, t);
				}, _e = (e) => {
					var t = cy(), n = B(t);
					H(() => q(n, `No worker log lines match "${W(a) ?? ""}".`)), K(e, t);
				}, et = (e) => {
					K(e, ly());
				};
				J(he, (e) => {
					W(f).length > 0 ? e(ge) : t.jobLogs && t.jobLogs.worker_log_tail.length > 0 ? e(_e, 1) : e(et, -1);
				});
				var tt = V(he, 2), nt = (e) => {
					var t = uy(), n = B(V(ca(t), 2), !0);
					H((e) => q(n, e), [() => W(p).join("\n")]), K(e, t);
				};
				J(tt, (e) => {
					W(p).length > 0 && e(nt);
				}), P(s), H(() => {
					Q(s, "aria-label", `Job inspector for ${W(r).id ?? ""}`), q(_, `Inspector · ${W(r).id ?? ""}`), q(b, W(r).spec.output_dir), Z(w, "disabled", t.busyOp !== null), me !== (me = t.logLines) && (ue.value = (ue.__value = me) ?? "", tm(ue, me));
				}), G("click", w, () => t.onVerifyBundle(W(r).spec.output_dir)), G("click", O, () => t.onSelectJob(W(r).id)), $(le, () => W(a), (e) => L(a, e)), G("change", ue, (e) => t.onChangeLogLines(Number(e.currentTarget.value))), K(e, s);
			};
			J(b, (e) => {
				W(r) && e(x);
			}), K(e, m), dt();
		}(V(o, 2), {
			get jobs() {
				return W(m);
			},
			get loading() {
				return W(i);
			},
			get busyOp() {
				return W(s);
			},
			get busyJobId() {
				return W(c);
			},
			get selectedJobId() {
				return W(g);
			},
			get jobLogs() {
				return W(_);
			},
			get logLines() {
				return W(v);
			},
			get bundleReport() {
				return W(y);
			},
			onSelectJob: ne,
			onChangeLogLines: re,
			onRunJob: ie,
			onCancelJob: ae,
			onPromoteJob: oe,
			onDeleteJob: M,
			onVerifyBundle: se
		}), K(e, t);
	};
	J(nn, (e) => {
		W(r) === "jobs" && e(rn);
	});
	var an = V(nn, 2);
	(function(e, t) {
		ut(t, !0), hp(e, g0);
		let n = _m(t, "discovered", 3, null), r = /* @__PURE__ */ I("all"), i = /* @__PURE__ */ I(""), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I("http://127.0.0.1:9337/v1"), c = /* @__PURE__ */ I(""), l = /* @__PURE__ */ I("benchmarks/gate0/prompts/exec_tasks.jsonl"), u = /* @__PURE__ */ I("staging/eval-report.json"), d = /* @__PURE__ */ I(""), f = /* @__PURE__ */ I("eval,control"), m = /* @__PURE__ */ I(null), h = /* @__PURE__ */ F(() => t.busyOp === null && W(i).trim().length > 0 && W(a).trim().length > 0), g = /* @__PURE__ */ F(() => t.busyOp === null && W(s).trim().length > 0 && W(c).trim().length > 0 && W(l).trim().length > 0 && W(u).trim().length > 0), _ = /* @__PURE__ */ F(() => t.compareResult?.verdict ?? null), v = /* @__PURE__ */ F(() => t.compareResult?.eval_win_loss_tie ?? null), y = /* @__PURE__ */ F(() => W(v) ? W(v).wins + W(v).losses + W(v).ties : 0), b = /* @__PURE__ */ F(() => W(_)?.slices ? Object.entries(W(_).slices) : []), x = /* @__PURE__ */ F(() => t.compareResult?.task_diffs ?? []), S = /* @__PURE__ */ F(() => W(r) === "all" ? W(x) : W(x).filter((e) => e.outcome === W(r))), C = /* @__PURE__ */ F(() => ({
			all: W(x).length,
			win: W(x).filter((e) => e.outcome === "win").length,
			loss: W(x).filter((e) => e.outcome === "loss").length,
			tie: W(x).filter((e) => e.outcome === "tie").length
		})), w = /* @__PURE__ */ F(() => t.gradeResult ? Object.entries(t.gradeResult) : []);
		var T = h0(), E = z(T), D = z(E), O = V(z(D), 4), k = z(O), ee = V(z(k));
		X(ee), P(k);
		var A = V(k, 2), j = V(z(A));
		X(j), P(A);
		var te = V(A, 2), ne = (e) => {
			var t = _1();
			up(V(z(t), 2), 16, () => n().eval_report_paths.slice(0, 6), (e) => e, (e, t) => {
				var n = g1(), r = z(n), o = B(r, !0), s = V(r, 2), c = V(s, 2);
				P(n), H((e, r, i) => {
					Q(n, "title", t), q(o, e), Q(s, "aria-label", r), Q(c, "aria-label", i);
				}, [
					() => ng(t),
					() => `Use ${ng(t)} as base report`,
					() => `Use ${ng(t)} as tuned report`
				]), G("click", s, () => L(i, R(t))), G("click", c, () => L(a, R(t))), K(e, n);
			}), P(t), K(e, t);
		};
		J(te, (e) => {
			n() && n().eval_report_paths.length > 0 && e(ne);
		});
		var re = V(te, 2), ie = V(z(re));
		X(ie), P(re);
		var ae = B(V(re, 2));
		P(O), P(D);
		var oe = V(D, 2), M = V(z(oe), 4), se = z(M), ce = z(se), le = V(z(ce));
		X(le), P(ce);
		var N = V(ce, 2), ue = V(z(N));
		X(ue), P(N), P(se);
		var de = V(se, 2), fe = V(z(de));
		X(fe), P(de);
		var pe = V(de, 2), me = (e) => {
			var t = t0();
			up(V(z(t), 2), 16, () => n().task_suite_paths.slice(0, 6), (e) => e, (e, t) => {
				var n = e0(), r = B(n, !0);
				H((e) => {
					Q(n, "title", t), q(r, e);
				}, [() => ng(t)]), G("click", n, () => L(l, R(t))), K(e, n);
			}), P(t), K(e, t);
		};
		J(pe, (e) => {
			n() && n().task_suite_paths.length > 0 && e(me);
		});
		var he = V(pe, 2), ge = z(he), _e = V(z(ge));
		X(_e), P(ge);
		var et = V(ge, 2), tt = V(z(et));
		X(tt), P(et), P(he);
		var nt = V(he, 2), rt = V(z(nt));
		X(rt), P(nt);
		var it = V(nt, 2), at = z(it), ot = V(at, 2), st = (e) => {
			var t = n0(), n = ca(t), r = V(n, 2);
			G("click", n, () => L(i, R(W(m) ?? ""))), G("click", r, () => L(a, R(W(m) ?? ""))), K(e, t);
		};
		J(ot, (e) => {
			W(m) && e(st);
		}), P(it), P(M), P(oe), P(E);
		var ct = V(E, 2), lt = (e) => {
			var t = f0(), n = z(t), i = z(n), a = V(z(i), 2), o = B(a, !0);
			P(i);
			var s = V(i, 2), c = (e) => {
				var t = r0(), n = B(t);
				H(() => q(n, `Slices evaluated: ${W(_).slice_gate.evaluated_slices ?? ""} · skipped:
            ${W(_).slice_gate.skipped_slices ?? ""} (min n=${W(_).slice_gate.min_slice_count ?? ""})`)), K(e, t);
			};
			J(s, (e) => {
				W(_).slice_gate && e(c);
			}), P(n);
			var l = V(n, 2), u = z(l), d = B(u), f = V(u, 2), m = B(f), h = V(f, 2), g = B(h), w = V(h, 2), T = B(w), E = V(w, 2), D = B(E);
			P(l);
			var O = V(l, 2), k = z(O), ee = B(V(z(k), 2), !0);
			P(k);
			var A = V(k, 2), j = B(V(z(A), 2), !0);
			P(A);
			var te = V(A, 2), ne = B(V(z(te), 2), !0);
			P(te);
			var re = V(te, 2), ie = B(V(z(re), 2), !0);
			P(re);
			var ae = V(re, 2), oe = B(V(z(ae), 2), !0);
			P(ae);
			var M = V(ae, 2), se = B(V(z(M), 2), !0);
			P(M), P(O);
			var ce = V(O, 2), le = (e) => {
				var t = s0(), n = z(t), r = B(V(z(n), 2));
				P(n);
				var i = V(n, 2), a = z(i), o = (e) => {
					var t = i0();
					H(() => _p(t, `width: ${W(v).wins / W(y) * 100}%`)), K(e, t);
				};
				J(a, (e) => {
					W(v).wins > 0 && e(o);
				});
				var s = V(a, 2), c = (e) => {
					var t = a0();
					H(() => _p(t, `width: ${W(v).ties / W(y) * 100}%`)), K(e, t);
				};
				J(s, (e) => {
					W(v).ties > 0 && e(c);
				});
				var l = V(s, 2), u = (e) => {
					var t = o0();
					H(() => _p(t, `width: ${W(v).losses / W(y) * 100}%`)), K(e, t);
				};
				J(l, (e) => {
					W(v).losses > 0 && e(u);
				}), P(i), P(t), H(() => {
					q(r, `${W(v).wins ?? ""}W · ${W(v).ties ?? ""}T · ${W(v).losses ?? ""}L (${W(y) ?? ""} tasks)`), Q(i, "aria-label", `${W(v).wins ?? ""} wins, ${W(v).ties ?? ""} ties, ${W(v).losses ?? ""} losses`);
				}), K(e, t);
			};
			J(ce, (e) => {
				W(y) > 0 && e(le);
			});
			var N = V(ce, 2), ue = (e) => {
				var t = l0(), n = z(t), r = V(z(n));
				up(r, 21, () => W(b), ([e, t]) => e, (e, t) => {
					let n = /* @__PURE__ */ _t(() => p(W(t), 2)), r = () => W(n)[1];
					var i = c0(), a = z(i), o = B(z(a), !0);
					P(a);
					var s = V(a), c = z(s), l = B(c, !0);
					P(s);
					var u = V(s), d = B(u), f = V(u), m = B(f, !0), h = V(f), g = B(h, !0), _ = V(h), v = B(_, !0), y = V(_), b = z(y), x = (e) => {
						var t = cf();
						H(() => q(t, `${r().win_loss_tie.wins ?? ""}/${r().win_loss_tie.losses ?? ""}/${r().win_loss_tie.ties ?? ""}`)), K(e, t);
					}, S = (e) => {
						K(e, cf("—"));
					};
					J(b, (e) => {
						r().win_loss_tie ? e(x) : e(S, -1);
					}), P(y), P(i), H((e, t, i, a) => {
						q(o, W(n)[0]), Y(c, 1, `pill ${e ?? ""}`, "svelte-91ll7b"), q(l, r().status), q(d, `${r().base_count ?? ""}/${r().tuned_count ?? ""}`), q(m, t), q(g, i), q(v, a);
					}, [
						() => {
							var e = r().status;
							return e === "PASS" ? "good" : e === "FAIL" ? "bad" : "neutral";
						},
						() => lh(r().strict_pass_pp_delta, " pp"),
						() => lh(r().reasoning_delta),
						() => lh(r().grounding_violation_pp_delta, " pp")
					]), K(e, i);
				}), P(r), P(n), P(t), K(e, t);
			};
			J(N, (e) => {
				W(b).length > 0 && e(ue);
			});
			var de = V(N, 2), fe = (e) => {
				var t = d0(), n = z(t), i = V(z(n), 2), a = z(i), o = B(a), s = V(a, 2), c = B(s), l = V(s, 2), u = B(l), d = V(l, 2), f = B(d);
				P(i), P(n);
				var p = V(n, 2), m = z(p), h = V(z(m));
				up(h, 21, () => W(S), (e) => e.task_id, (e, t) => {
					var n = u0(), r = z(n), i = B(z(r), !0);
					P(r);
					var a = V(r), o = B(z(a), !0);
					P(a);
					var s = V(a), c = z(s), l = B(c, !0);
					P(s);
					var u = V(s), d = B(u), f = V(u), p = B(f), m = V(f), h = z(m), g = (e) => {
						var n = cf();
						H((e) => q(n, e), [() => W(t).tuned_reasons.join("; ")]), K(e, n);
					}, _ = (e) => {
						var n = cf();
						H((e) => q(n, `Fixed: ${e ?? ""}`), [() => W(t).base_reasons.join("; ")]), K(e, n);
					}, v = (e) => {
						K(e, cf("—"));
					};
					J(h, (e) => {
						W(t).tuned_reasons && W(t).tuned_reasons.length > 0 ? e(g) : W(t).base_reasons && W(t).base_reasons.length > 0 ? e(_, 1) : e(v, -1);
					}), P(m), P(n), H((e) => {
						q(i, W(t).task_id), q(o, W(t).slice ?? "—"), Y(c, 1, _f([
							"pill",
							W(t).outcome === "win" && "good",
							W(t).outcome === "loss" && "bad"
						]), "svelte-91ll7b"), q(l, e), q(d, `${W(t).base_score ?? ""} → ${W(t).tuned_score ?? ""}
                      (${(W(t).score_delta >= 0 ? `+${W(t).score_delta}` : W(t).score_delta) ?? ""})`), q(p, `${W(t).base_reasoning ?? ""} → ${W(t).tuned_reasoning ?? ""}`);
					}, [() => W(t).outcome.toUpperCase()]), K(e, n);
				}), P(h), P(m), P(p), P(t), H(() => {
					Y(a, 1, _f(["chip", W(r) === "all" && "active"]), "svelte-91ll7b"), Q(a, "aria-pressed", W(r) === "all"), q(o, `All (${W(C).all ?? ""})`), Y(s, 1, _f(["chip", W(r) === "win" && "active"]), "svelte-91ll7b"), Q(s, "aria-pressed", W(r) === "win"), q(c, `Improved (${W(C).win ?? ""})`), Y(l, 1, _f(["chip", W(r) === "loss" && "active"]), "svelte-91ll7b"), Q(l, "aria-pressed", W(r) === "loss"), q(u, `Regressed (${W(C).loss ?? ""})`), Y(d, 1, _f(["chip", W(r) === "tie" && "active"]), "svelte-91ll7b"), Q(d, "aria-pressed", W(r) === "tie"), q(f, `Tied (${W(C).tie ?? ""})`);
				}), G("click", a, () => L(r, "all")), G("click", s, () => L(r, "win")), G("click", l, () => L(r, "loss")), G("click", d, () => L(r, "tie")), K(e, t);
			};
			J(de, (e) => {
				W(x).length > 0 && e(fe);
			}), P(t), H((e, t, n, r, i, s) => {
				Y(a, 1, `pill ${W(_).decision === "GO" ? "good" : "bad"}`, "svelte-91ll7b"), q(o, W(_).decision), Y(u, 1, `pill ${W(_).gates.reasoning_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(d, `Reasoning Gain: ${W(_).gates.reasoning_gain ? "PASS" : "FAIL"}`), Y(f, 1, `pill ${W(_).gates.strict_pass_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(m, `Strict Pass: ${W(_).gates.strict_pass_gain ? "PASS" : "FAIL"}`), Y(h, 1, `pill ${W(_).gates.no_control_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(g, `Control Holdout: ${W(_).gates.no_control_regression ? "PASS" : "FAIL"}`), Y(w, 1, `pill ${W(_).gates.no_grounding_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(T, `Grounding: ${W(_).gates.no_grounding_regression ? "PASS" : "FAIL"}`), Y(E, 1, `pill ${W(_).gates.no_slice_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(D, `Slices: ${W(_).gates.no_slice_regression ? "PASS" : "FAIL"}`), q(ee, e), q(j, t), q(ne, n), q(ie, r), q(oe, i), q(se, s);
			}, [
				() => lh(W(_).eval_strict_pass_pp_delta, " pp"),
				() => lh(W(_).eval_reasoning_delta),
				() => lh(W(_).eval_style_delta),
				() => lh(W(_).control_strict_pass_pp_delta, " pp"),
				() => lh(W(_).eval_grounding_violation_pp_delta, " pp"),
				() => lh(W(_).eval_escalation_pp_delta, " pp")
			]), K(e, t);
		};
		J(ct, (e) => {
			W(_) && W(v) && e(lt);
		});
		var ft = V(ct, 2), pt = (e) => {
			var t = m0(), n = V(z(t), 2), r = z(n), i = V(z(r));
			up(i, 21, () => W(w), ([e, t]) => e, (e, t) => {
				let n = /* @__PURE__ */ _t(() => p(W(t), 2)), r = () => W(n)[1];
				var i = p0(), a = z(i), o = B(z(a), !0);
				P(a);
				var s = V(a), c = B(s, !0), l = V(s), u = B(l), d = V(l), f = B(d, !0), m = V(d), h = B(m, !0), g = V(m), _ = B(g, !0), v = V(g), y = B(v), b = B(V(v));
				P(i), H((e, t, i, a, s, l, d) => {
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
		J(ft, (e) => {
			W(w).length > 0 && e(pt);
		}), P(T), H(() => {
			Z(ae, "disabled", !W(h)), Z(at, "disabled", !W(g));
		}), $(ee, () => W(i), (e) => L(i, e)), $(j, () => W(a), (e) => L(a, e)), $(ie, () => W(o), (e) => L(o, e)), G("click", ae, function() {
			let e = function(e) {
				let t = e.baseReportPath.trim(), n = e.tunedReportPath.trim();
				if (!t || !n) throw Error("Both base and tuned evaluation report paths are required.");
				let r = e.minSliceCount.trim(), i;
				if (r.length > 0) {
					let e = Number(r);
					if (!Number.isInteger(e) || e < 1) throw Error("Min slice count must be a positive integer.");
					i = e;
				}
				return {
					base_report_path: t,
					tuned_report_path: n,
					...i === void 0 ? {} : { min_slice_count: i }
				};
			}({
				baseReportPath: W(i),
				tunedReportPath: W(a),
				minSliceCount: W(o)
			});
			t.onCompare(e);
		}), $(le, () => W(s), (e) => L(s, e)), $(ue, () => W(c), (e) => L(c, e)), $(fe, () => W(l), (e) => L(l, e)), $(_e, () => W(u), (e) => L(u, e)), $(tt, () => W(f), (e) => L(f, e)), $(rt, () => W(d), (e) => L(d, e)), G("click", at, async function() {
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
				baseUrl: W(s),
				model: W(c),
				tasksPath: W(l),
				outPath: W(u),
				modelGguf: W(d),
				splits: W(f),
				maxTokens: 1024,
				timeoutSecs: 180
			});
			await t.onGrade(e) && L(m, R(e.out_path));
		}), K(e, T), dt();
	})(z(an), {
		get busyOp() {
			return W(s);
		},
		get discovered() {
			return W(f);
		},
		get compareResult() {
			return W(w);
		},
		get gradeResult() {
			return W(T);
		},
		onCompare: function(e) {
			j("Compare reports", async () => {
				let n = await th(t.host, "compare", e);
				L(w, n), t.host.notifications.show({
					title: `Go/No-Go: ${n.verdict.decision}`,
					tone: n.verdict.decision === "GO" ? "success" : "warning"
				});
			});
		},
		onGrade: async function(e) {
			return j("Grade endpoint", async () => {
				L(T, await th(t.host, "grade", e)), t.host.notifications.show({
					title: "Endpoint graded",
					description: e.out_path,
					tone: "success"
				});
			});
		}
	}), P(an);
	var on = V(an, 2), sn = z(on);
	{
		let e = /* @__PURE__ */ F(() => W(n) === "simple");
		(function(e, t) {
			ut(t, !0), hp(e, h1);
			let n = _m(t, "simpleMode", 3, !1), r = _m(t, "preflight", 3, null), i = _m(t, "profiles", 3, mh), a = _m(t, "discovered", 3, null), o = /* @__PURE__ */ I("distill"), s = /* @__PURE__ */ I(!1), c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ I(null), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ I(""), f = /* @__PURE__ */ I(""), p = /* @__PURE__ */ I(2048), m = /* @__PURE__ */ I(16), h = /* @__PURE__ */ I(32), g = /* @__PURE__ */ I("Q4_K_M"), _ = /* @__PURE__ */ F(() => eg(r()).profile), v = /* @__PURE__ */ F(() => eg(r()).reason), y = /* @__PURE__ */ F(() => W(_)), b = /* @__PURE__ */ F(() => hh(i(), W(y))), x = /* @__PURE__ */ I(""), S = /* @__PURE__ */ I("staging/distill"), C = /* @__PURE__ */ I("open_traffic"), w = /* @__PURE__ */ I(""), T = /* @__PURE__ */ I(""), E = /* @__PURE__ */ F(() => W(b).base_model), D = /* @__PURE__ */ F(() => W(b).recipe), O = /* @__PURE__ */ F(() => W(b).secret_policy), k = /* @__PURE__ */ F(() => W(b).recover_verified_drafts), ee = /* @__PURE__ */ F(() => W(b).min_examples), A = /* @__PURE__ */ F(() => W(b).export_gguf), j = /* @__PURE__ */ F(() => W(b).max_wall_secs), te = /* @__PURE__ */ F(() => W(b).checkpoint_interval_steps), ne = /* @__PURE__ */ I(!1), re = /* @__PURE__ */ I(""), ie = /* @__PURE__ */ I(""), ae = /* @__PURE__ */ I(""), oe = /* @__PURE__ */ F(() => function(e, t) {
				return t.baseModel.trim() !== e.base_model || t.recipe !== e.recipe || t.secretPolicy !== e.secret_policy || t.recoverVerifiedDrafts !== e.recover_verified_drafts || t.minExamples !== e.min_examples || t.exportGguf !== e.export_gguf || t.maxWallSecs !== e.max_wall_secs;
			}(W(b), {
				baseModel: W(E),
				recipe: W(D),
				secretPolicy: W(O),
				recoverVerifiedDrafts: W(k),
				minExamples: W(ee),
				exportGguf: W(A),
				maxWallSecs: W(j)
			})), M = /* @__PURE__ */ F(() => !W(b).builtin || gh(W(b))), se = /* @__PURE__ */ F(() => t.busyOp === null && t.onSaveProfile !== void 0 && W(u).trim().length > 0 && W(E).trim().length > 0);
			function ce(e) {
				let t = hh(i(), e);
				L(y, t.id), L(l, null), L(E, t.base_model), L(D, t.recipe), L(O, t.secret_policy), L(k, t.recover_verified_drafts), L(ee, t.min_examples), L(A, t.export_gguf), L(j, t.max_wall_secs), L(te, t.checkpoint_interval_steps);
			}
			function le(e) {
				L(l, null), e ? (L(u, `${W(b).id}-custom`), L(d, `${W(b).label} (Custom)`)) : (L(u, R(W(b).id)), L(d, R(W(b).label))), L(f, R(W(b).hardware_hint)), L(p, R(W(b).max_seq_len)), L(m, R(W(b).lora_r)), L(h, R(W(b).lora_alpha)), L(g, R(W(b).quant_type)), L(c, !0);
			}
			async function N() {
				if (!t.onSaveProfile) return;
				let e = W(u).trim().toLowerCase();
				await t.onSaveProfile({
					id: e,
					label: W(d).trim() || e,
					hardware_hint: W(f).trim(),
					base_model: W(E).trim(),
					recipe: W(D),
					secret_policy: W(O),
					recover_verified_drafts: W(k),
					min_examples: W(ee),
					max_seq_len: W(p),
					lora_r: W(m),
					lora_alpha: W(h),
					checkpoint_interval_steps: W(te),
					max_wall_secs: W(j),
					quant_type: W(g).trim() || W(b).quant_type,
					export_gguf: W(A)
				}) && (L(y, e), L(c, !1));
			}
			async function ue() {
				if (!t.onDeleteProfile) return;
				let e = W(b).id, n = W(b).builtin;
				await t.onDeleteProfile(e) && (L(l, null), n || ce(W(_)));
			}
			let de = /* @__PURE__ */ I(""), pe = /* @__PURE__ */ I("30"), me = /* @__PURE__ */ I(!0), he = /* @__PURE__ */ I(!1), ge = /* @__PURE__ */ I(""), _e = /* @__PURE__ */ I("staging/ingested"), et = /* @__PURE__ */ I("auto"), tt = /* @__PURE__ */ I(""), nt = /* @__PURE__ */ I(""), rt = /* @__PURE__ */ I("redact"), it = /* @__PURE__ */ I(!1), at = /* @__PURE__ */ F(() => t.busyOp === null && uh(W(x)).length > 0 && W(S).trim().length > 0 && W(E).trim().length > 0 && (!W(ne) || !W(A) || W(re).trim().length > 0 && W(ie).trim().length > 0)), ot = /* @__PURE__ */ F(() => t.busyOp === null && W(de).trim().length > 0 && (W(pe).trim().length > 0 || W(me))), st = /* @__PURE__ */ F(() => t.busyOp === null && uh(W(ge)).length > 0 && W(_e).trim().length > 0);
			async function ct(e) {
				let n = function(e) {
					let t = uh(e.capturePathsRaw), n = e.workDir.trim(), r = e.baseModel.trim();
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
					capturePathsRaw: W(x),
					workDir: W(S),
					profile: W(y),
					mode: W(C),
					tasksPath: W(w),
					holdoutTasksPath: W(T),
					baseModel: W(E),
					recipe: W(D),
					secretPolicy: W(O),
					recoverVerifiedDrafts: W(k),
					minExamples: W(ee),
					maxWallSecs: W(j),
					checkpointIntervalSteps: W(te),
					exportGguf: W(A),
					promoteAutoServe: W(ne),
					promoteBaseReportPath: W(re),
					promoteTasksPath: W(ie),
					promoteSlotDir: W(ae),
					dryRun: e
				});
				await t.onDistill(n);
			}
			async function lt(e) {
				let n = function(e) {
					let t = e.path.trim();
					if (!t) throw Error("Capture JSONL path is required.");
					let n = e.maxAgeDays.trim(), r;
					if (n.length > 0) {
						let e = Number(n);
						if (!Number.isInteger(e) || e < 1) throw Error("Max age (days) must be a positive integer.");
						r = e;
					}
					if (r === void 0 && !e.dropSecrets) throw Error("Specify max age (days) or enable dropping secret-bearing turns.");
					return {
						path: t,
						...r === void 0 ? {} : { max_age_days: r },
						drop_secrets: e.dropSecrets,
						check_emails: e.checkEmails,
						dry_run: e.dryRun
					};
				}({
					path: W(de),
					maxAgeDays: W(pe),
					dropSecrets: W(me),
					checkEmails: W(he),
					dryRun: e
				});
				await t.onPruneCapture(n);
			}
			var ft = m1(), pt = z(ft), mt = (e) => {
				var t = n_(), n = z(t), r = V(n, 2), i = V(r, 2), a = V(i, 2);
				P(t), H(() => {
					Y(n, 1, _f(["subtab", W(o) === "distill" && "active"]), "svelte-1hxpfyd"), Q(n, "aria-selected", W(o) === "distill"), Y(r, 1, _f(["subtab", W(o) === "hygiene" && "active"]), "svelte-1hxpfyd"), Q(r, "aria-selected", W(o) === "hygiene"), Y(i, 1, _f(["subtab", W(o) === "ingest" && "active"]), "svelte-1hxpfyd"), Q(i, "aria-selected", W(o) === "ingest"), Y(a, 1, _f(["subtab", W(o) === "manual" && "active"]), "svelte-1hxpfyd"), Q(a, "aria-selected", W(o) === "manual");
				}), G("click", n, () => L(o, "distill")), G("click", r, () => L(o, "hygiene")), G("click", i, () => L(o, "ingest")), G("click", a, () => L(o, "manual")), K(e, t);
			};
			J(pt, (e) => {
				n() || e(mt);
			});
			var ht = V(pt, 2), gt = z(ht), _t = z(gt), en = B(_t, !0), tn = V(_t, 2), nn = z(tn), rn = (e) => {
				K(e, cf("Pick a hardware profile, point at your MoA capture file, and preview or start bounded\n          idle-GPU training."));
			}, an = (e) => {
				K(e, cf("Prepare MoA captures, verify the minimum yield gate, and launch an isolated preemptible\n          training job (with optional dry-run preview before touching disk)."));
			};
			J(nn, (e) => {
				n() ? e(rn) : e(an, -1);
			}), P(tn);
			var on = V(tn, 2);
			(function(e, t) {
				ut(t, !0), hp(e, t_);
				var n = e_(), r = z(n), i = B(V(z(r), 2), !0);
				P(r);
				var a = V(r, 2);
				up(a, 21, () => t.profiles, (e) => e.id, (e, n) => {
					var r = _g(), i = z(r), a = z(i), o = B(a, !0), s = V(a, 2), c = z(s), l = (e) => {
						K(e, fg());
					};
					J(c, (e) => {
						t.recommended === W(n).id && e(l);
					});
					var u = V(c, 2), d = (e) => {
						K(e, pg());
					}, f = (e) => {
						K(e, mg());
					}, p = /* @__PURE__ */ F(() => gh(W(n)));
					J(u, (e) => {
						W(n).builtin ? W(p) && e(f, 1) : e(d);
					});
					var m = V(u, 2), h = (e) => {
						K(e, hg());
					};
					J(m, (e) => {
						t.selected === W(n).id && t.customized && e(h);
					}), P(s), P(i);
					var g = V(i, 2), _ = (e) => {
						var t = gg(), r = B(t, !0);
						H(() => q(r, W(n).hardware_hint)), K(e, t);
					};
					J(g, (e) => {
						W(n).hardware_hint && e(_);
					});
					var v = B(V(g, 2), !0);
					P(r), H((e) => {
						Q(r, "tabindex", t.selected === W(n).id ? 0 : -1), Y(r, 1, _f(["card", t.selected === W(n).id && "selected"]), "svelte-wuhoor"), Q(r, "aria-checked", t.selected === W(n).id), q(o, W(n).label), q(v, e);
					}, [() => {
						var e = W(n);
						return `${e.base_model.split("/").pop() ?? e.base_model} · ${e.recipe === "sft-dpo-lora" ? "SFT+DPO" : "SFT only"} · ${_h(e.max_wall_secs)} cap · ${e.quant_type}`;
					}]), G("click", r, () => t.onSelect(W(n).id)), K(e, r);
				}), P(a), P(n), H(() => q(i, t.recommendationReason)), G("keydown", a, function(e) {
					let n = t.profiles.findIndex((e) => e.id === t.selected), r = t.profiles.length;
					if (r === 0) return;
					let i = -1;
					if (e.key === "ArrowRight" || e.key === "ArrowDown" ? i = (n + 1) % r : e.key === "ArrowLeft" || e.key === "ArrowUp" ? i = (n - 1 + r) % r : e.key === "Home" ? i = 0 : e.key === "End" && (i = r - 1), i < 0) return;
					e.preventDefault();
					let a = t.profiles[i];
					a && (t.onSelect(a.id), e.currentTarget.querySelectorAll("[role=\"radio\"]")[i]?.focus());
				}), K(e, n), dt();
			})(on, {
				get profiles() {
					return i();
				},
				get selected() {
					return W(b).id;
				},
				get recommended() {
					return W(_);
				},
				get customized() {
					return W(oe);
				},
				get recommendationReason() {
					return W(v);
				},
				onSelect: ce
			});
			var sn = V(on, 2), cn = (e) => {
				var n = o_(), r = z(n), i = (e) => {
					var n = i_(), r = ca(n), i = V(r, 2), a = (e) => {
						var n = r_(), r = B(n);
						H(() => {
							Z(n, "disabled", t.busyOp !== null), q(r, `Update "${W(b).label ?? ""}"`);
						}), G("click", n, () => le(!1)), K(e, n);
					};
					J(i, (e) => {
						(W(oe) || !W(b).builtin) && e(a);
					}), H(() => Z(r, "disabled", t.busyOp !== null)), G("click", r, () => le(!0)), K(e, n);
				};
				J(r, (e) => {
					t.onSaveProfile && e(i);
				});
				var a = V(r, 2), o = (e) => {
					var n = lf(), r = ca(n), i = (e) => {
						var n = a_(), r = ca(n), i = B(r, !0), a = V(r, 2);
						H(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, W(b).builtin ? "Confirm Reset" : "Confirm Delete"), Z(a, "disabled", t.busyOp !== null);
						}), G("click", r, ue), G("click", a, () => L(l, null)), K(e, n);
					}, a = (e) => {
						var n = r_(), r = B(n, !0);
						H(() => {
							Z(n, "disabled", t.busyOp !== null), q(r, W(b).builtin ? "Reset Built-in" : "Delete Profile");
						}), G("click", n, () => L(l, R(W(b).id))), K(e, n);
					};
					J(r, (e) => {
						W(l) === W(b).id ? e(i) : e(a, -1);
					}), K(e, n);
				};
				J(a, (e) => {
					t.onDeleteProfile && W(M) && e(o);
				}), P(n), K(e, n);
			};
			J(sn, (e) => {
				(t.onSaveProfile || t.onDeleteProfile) && e(cn);
			});
			var ln = V(sn, 2), un = (e) => {
				var t = c_(), n = z(t), r = V(z(n), 2);
				P(n);
				var i = V(n, 4), a = z(i), o = V(z(a));
				X(o), P(a);
				var s = V(a, 2), l = V(z(s));
				X(l), P(s);
				var _ = V(s, 2), v = V(z(_));
				X(v), P(_), P(i);
				var y = V(i, 2), b = z(y), x = V(z(b));
				X(x), P(b);
				var S = V(b, 2), C = V(z(S));
				X(C), P(S);
				var w = V(S, 2), T = V(z(w));
				X(T), P(w);
				var E = V(w, 2), D = V(z(E));
				X(D), P(E), P(y);
				var O = V(y, 2);
				up(O, 20, () => ph, (e) => e, (e, t) => {
					var n = s_(), r = {};
					H(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), P(O);
				var k = B(V(O, 2));
				P(t), H(() => Z(k, "disabled", !W(se))), G("click", r, () => L(c, !1)), $(o, () => W(u), (e) => L(u, e)), $(l, () => W(d), (e) => L(d, e)), $(v, () => W(f), (e) => L(f, e)), $(x, () => W(p), (e) => L(p, e)), $(C, () => W(m), (e) => L(m, e)), $(T, () => W(h), (e) => L(h, e)), $(D, () => W(g), (e) => L(g, e)), G("click", k, N), K(e, t);
			};
			J(ln, (e) => {
				W(c) && t.onSaveProfile && e(un);
			});
			var dn = V(ln, 2), fn = z(dn), pn = V(z(fn));
			rc(pn), P(fn);
			var mn = V(fn, 2), hn = (e) => {
				var t = u_();
				up(V(z(t), 2), 16, () => a().capture_paths.slice(0, 6), (e) => e, (e, t) => {
					var n = l_(), r = B(n, !0);
					H((e) => {
						Q(n, "title", t), q(r, e);
					}, [() => ng(t)]), G("click", n, () => L(x, R(function(e, t) {
						let n = uh(e);
						return n.includes(t) ? e : n.length === 0 ? t : `${n.join("\n")}
${t}`;
					}(W(x), t)))), K(e, n);
				}), P(t), K(e, t);
			};
			J(mn, (e) => {
				a() && a().capture_paths.length > 0 && e(hn);
			});
			var gn = V(mn, 2), _n = (e) => {
				var t = f_(), n = z(t), r = B(n, !0), i = V(n, 2), a = (e) => {
					var t = d_();
					G("click", t, () => ce(W(b).id)), K(e, t);
				};
				J(i, (e) => {
					W(oe) && e(a);
				}), P(t), H(() => {
					Q(n, "aria-expanded", W(s)), q(r, W(s) ? "Hide parameters" : "Customize parameters");
				}), G("click", n, () => L(s, !W(s))), K(e, t);
			};
			J(gn, (e) => {
				n() && e(_n);
			});
			var er = V(gn, 2), tr = (e) => {
				var t = e1(), n = ca(t), r = z(n), i = V(z(r));
				X(i), P(r);
				var o = V(r, 2), s = V(z(o));
				X(s), P(o);
				var c = V(o, 2), l = V(z(c)), u = z(l);
				u.value = u.__value = "sft-dpo-lora";
				var d = V(u);
				d.value = d.__value = "sft-lora", P(l), nm(l), P(c), P(n);
				var f = V(n, 2);
				up(f, 20, () => fh, (e) => e, (e, t) => {
					var n = s_(), r = {};
					H(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), P(f);
				var p = V(f, 2), m = z(p), h = V(z(m)), g = z(h);
				g.value = g.__value = "open_traffic";
				var _ = V(g);
				_.value = _.__value = "benchmark_tasks", P(h), nm(h), P(m);
				var v = V(m, 2), y = V(z(v)), b = z(y);
				b.value = b.__value = "redact";
				var x = V(b);
				x.value = x.__value = "drop";
				var te = V(x);
				te.value = te.__value = "off", P(y), nm(y), P(v);
				var oe = V(v, 2), M = V(z(oe));
				X(M), P(oe);
				var se = V(oe, 2), ce = z(se), le = V(ce);
				X(le), P(se), P(p);
				var N = V(p, 2), ue = (e) => {
					var t = p_(), n = V(z(t));
					X(n), P(t), $(n, () => W(w), (e) => L(w, e)), K(e, t);
				}, de = (e) => {
					var t = m_(), n = V(z(t));
					X(n), P(t), $(n, () => W(T), (e) => L(T, e)), K(e, t);
				};
				J(N, (e) => {
					W(C) === "benchmark_tasks" ? e(ue) : e(de, -1);
				});
				var pe = V(N, 2), me = (e) => {
					var t = h_();
					up(V(z(t), 2), 16, () => a().task_suite_paths.slice(0, 6), (e) => e, (e, t) => {
						var n = l_(), r = B(n, !0);
						H((e) => {
							Q(n, "title", t), q(r, e);
						}, [() => ng(t)]), G("click", n, () => {
							W(C) === "benchmark_tasks" ? L(w, R(t)) : L(T, R(t));
						}), K(e, n);
					}), P(t), K(e, t);
				};
				J(pe, (e) => {
					a() && a().task_suite_paths.length > 0 && e(me);
				});
				var he = V(pe, 2), ge = z(he);
				X(ge), fe(2), P(he);
				var _e = V(he, 2), et = z(_e);
				X(et), fe(2), P(_e);
				var tt = V(_e, 2), nt = (e) => {
					var t = __(), n = ca(t), r = z(n);
					X(r), fe(2), P(n);
					var i = V(n, 2), a = (e) => {
						var t = g_(), n = z(t), r = V(z(n));
						X(r), P(n);
						var i = V(n, 2), a = V(z(i));
						X(a), P(i);
						var o = V(i, 2), s = V(z(o));
						X(s), P(o), P(t), $(r, () => W(re), (e) => L(re, e)), $(a, () => W(ie), (e) => L(ie, e)), $(s, () => W(ae), (e) => L(ae, e)), K(e, t);
					};
					J(i, (e) => {
						W(ne) && e(a);
					}), pm(r, () => W(ne), (e) => L(ne, e)), K(e, t);
				};
				J(tt, (e) => {
					W(A) && e(nt);
				}), H((e) => q(ce, `Max wall time (secs · ${e ?? ""}) `), [() => _h(W(j))]), $(i, () => W(S), (e) => L(S, e)), $(s, () => W(E), (e) => L(E, e)), rm(l, () => W(D), (e) => L(D, e)), rm(h, () => W(C), (e) => L(C, h.multiple ? uc(W(C), e) : e)), rm(y, () => W(O), (e) => L(O, e)), $(M, () => W(ee), (e) => L(ee, e)), $(le, () => W(j), (e) => L(j, e)), pm(ge, () => W(k), (e) => L(k, e)), pm(et, () => W(A), (e) => L(A, e)), K(e, t);
			};
			J(er, (e) => {
				(!n() || W(s)) && e(tr);
			});
			var nr = V(er, 2), rr = z(nr), ir = V(rr, 2);
			P(nr), P(dn), P(gt);
			var ar = V(gt, 2), or = (e) => {
				var n = t1(), r = z(n), i = z(r), a = V(z(i), 2), o = B(a, !0);
				P(i);
				var s = V(i, 2), c = B(V(z(s)), !0);
				P(s), P(r);
				var l = V(r, 2), u = B(l, !0), d = V(l, 2), f = z(d), p = B(V(z(f), 2));
				P(f);
				var m = V(f, 2), h = B(V(z(m), 2), !0);
				P(m);
				var g = V(m, 2), _ = B(V(z(g), 2), !0);
				P(g);
				var v = V(g, 2), y = B(V(z(v), 2), !0);
				P(v);
				var b = V(v, 2), x = B(V(z(b), 2));
				P(b);
				var S = V(b, 2), C = B(V(z(S), 2), !0);
				P(S), P(d), P(n), H((e) => {
					Y(a, 1, `pill ${e ?? ""}`, "svelte-1hxpfyd"), q(o, t.distillReport.status), q(c, t.distillReport.recipe), q(u, t.distillReport.detail), q(p, `${t.distillReport.prepare_stats.kept_examples ?? ""} / min ${t.distillReport.min_examples ?? ""}`), q(h, t.distillReport.prepare_stats.kept_dpo_pairs), q(_, t.distillReport.prepare_stats.kept_recovered_drafts), q(y, t.distillReport.prepare_stats.skipped_eval_or_control_leak), q(x, `${t.distillReport.prepare_stats.redacted_turns ?? ""} /
              ${t.distillReport.prepare_stats.skipped_secret_turns ?? ""}`), q(C, t.distillReport.prepare_stats.capture_lines_read);
				}, [() => {
					var e = t.distillReport.status;
					return e === "dry_run_ready" || e === "started" || e === "completed" ? "good" : e === "insufficient_yield" || e === "preempted" ? "warn" : "bad";
				}]), K(e, n);
			};
			J(ar, (e) => {
				t.distillReport && e(or);
			}), P(ht);
			var sr = V(ht, 2), cr = z(sr), lr = V(z(cr), 4), ur = z(lr), dr = V(z(ur));
			X(dr), P(ur);
			var fr = V(ur, 2), pr = (e) => {
				var t = n1();
				up(V(z(t), 2), 16, () => a().capture_paths.slice(0, 6), (e) => e, (e, t) => {
					var n = l_(), r = B(n, !0);
					H((e) => {
						Q(n, "title", t), q(r, e);
					}, [() => ng(t)]), G("click", n, () => L(de, R(t))), K(e, n);
				}), P(t), K(e, t);
			};
			J(fr, (e) => {
				a() && a().capture_paths.length > 0 && e(pr);
			});
			var mr = V(fr, 2), hr = z(mr), gr = V(z(hr));
			X(gr), P(hr), P(mr);
			var _r = V(mr, 2), ei = z(_r);
			X(ei), fe(2), P(_r);
			var ti = V(_r, 2), ni = z(ti);
			X(ni), fe(2), P(ti);
			var ri = V(ti, 2), ii = z(ri), ai = V(ii, 2), oi = V(ai, 2);
			P(ri), P(lr);
			var si = V(lr, 2), ci = (e) => {
				var n = d1(), r = ca(n), i = z(r), a = B(V(z(i), 2));
				P(i);
				var o = V(i, 2), s = B(V(z(o), 2));
				P(o);
				var c = V(o, 2), l = V(z(c), 2), u = B(l, !0);
				P(c);
				var d = V(c, 2), f = B(V(z(d), 2), !0);
				P(d);
				var p = V(d, 2), m = (e) => {
					var n = r1(), r = B(V(z(n), 2));
					P(n), H((e, t) => q(r, `${e ?? ""} →
                ${t ?? ""}`), [() => ch(t.captureSummary.oldest_ts_unix_secs), () => ch(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
				};
				J(p, (e) => {
					(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(m);
				}), P(r);
				var h = V(r, 2), g = (e) => {
					var n = u1(), r = z(n), i = B(V(z(r), 2));
					P(r);
					var a = V(r, 2);
					up(a, 21, () => t.captureSummary.sample_preview, (e) => e.line_number, (e, t) => {
						var n = l1(), r = z(n), i = z(r), a = B(i), o = V(i, 2), s = (e) => {
							K(e, i1());
						};
						J(o, (e) => {
							W(t).synthesized && e(s);
						});
						var c = V(o, 2), l = (e) => {
							var n = a1(), r = B(n);
							H(() => q(r, `${W(t).draft_count ?? ""} drafts`)), K(e, n);
						};
						J(c, (e) => {
							W(t).draft_count > 0 && e(l);
						});
						var u = V(c, 2), d = (e) => {
							K(e, o1());
						};
						J(u, (e) => {
							W(t).has_secret && e(d);
						}), P(r);
						var f = V(r, 2), p = (e) => {
							var n = s1(), r = V(z(n));
							P(n), H(() => q(r, ` ${W(t).prompt_preview ?? ""}`)), K(e, n);
						};
						J(f, (e) => {
							W(t).prompt_preview && e(p);
						});
						var m = V(f, 2), h = (e) => {
							var n = c1(), r = V(z(n));
							P(n), H(() => q(r, ` ${W(t).response_preview ?? ""}`)), K(e, n);
						};
						J(m, (e) => {
							W(t).response_preview && e(h);
						}), P(n), H(() => q(a, `Line #${W(t).line_number ?? ""}`)), K(e, n);
					}), P(a), P(n), H(() => q(i, `Showing first ${t.captureSummary.sample_preview.length ?? ""} of
                ${t.captureSummary.valid_json_lines ?? ""} valid turns`)), K(e, n);
				};
				J(h, (e) => {
					t.captureSummary.sample_preview && t.captureSummary.sample_preview.length > 0 && e(g);
				}), H((e) => {
					q(a, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(s, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(l, 1, _f(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-1hxpfyd"), q(u, t.captureSummary.turns_with_secrets), q(f, e);
				}, [() => oh(t.captureSummary.file_bytes)]), K(e, n);
			};
			J(si, (e) => {
				t.captureSummary && e(ci);
			});
			var li = V(si, 2), ui = (e) => {
				var n = f1(), r = z(n), i = V(z(r), 2), a = B(i, !0);
				P(r);
				var o = V(r, 2), s = z(o), c = B(V(z(s), 2));
				P(s);
				var l = V(s, 2), u = B(V(z(l), 2), !0);
				P(l);
				var d = V(l, 2), f = B(V(z(d), 2), !0);
				P(d), P(o), P(n), H(() => {
					Y(i, 1, `pill ${t.pruneSummary.dry_run ? "warn" : "good"}`, "svelte-1hxpfyd"), q(a, t.pruneSummary.dry_run ? "DRY RUN" : "APPLIED"), q(c, `${t.pruneSummary.lines_before ?? ""} → ${t.pruneSummary.lines_kept ?? ""}`), q(u, t.pruneSummary.lines_removed_age), q(f, t.pruneSummary.lines_removed_secrets);
				}), K(e, n);
			};
			J(li, (e) => {
				t.pruneSummary && e(ui);
			}), P(cr), P(sr);
			var di = V(sr, 2), fi = z(di), pi = V(z(fi), 4), mi = z(pi), hi = V(z(mi));
			rc(hi), P(mi);
			var gi = V(mi, 2), _i = z(gi), ea = V(z(_i));
			X(ea), P(_i);
			var ta = V(_i, 2), na = V(z(ta)), ra = z(na);
			ra.value = ra.__value = "auto";
			var ia = V(ra);
			ia.value = ia.__value = "chat";
			var aa = V(ia);
			aa.value = aa.__value = "tools";
			var oa = V(aa);
			oa.value = oa.__value = "completions";
			var sa = V(oa);
			sa.value = sa.__value = "text", P(na), nm(na), P(ta);
			var la = V(ta, 2), ua = V(z(la)), da = z(ua);
			da.value = da.__value = "redact";
			var fa = V(da);
			fa.value = fa.__value = "drop";
			var pa = V(fa);
			pa.value = pa.__value = "off", P(ua), nm(ua), P(la), P(gi);
			var ma = V(gi, 2), ha = z(ma), ga = V(z(ha));
			X(ga), P(ha);
			var _a = V(ha, 2), eo = V(z(_a));
			X(eo), P(_a), P(ma);
			var to = V(ma, 2), no = z(to);
			X(no), fe(2), P(to);
			var ro = B(V(to, 2));
			P(pi);
			var io = V(pi, 2), ao = (e) => {
				var n = p1(), r = z(n), i = B(V(z(r), 2));
				P(r);
				var a = V(r, 2), o = B(V(z(a), 2));
				P(a);
				var s = V(a, 2), c = B(V(z(s), 2), !0);
				P(s);
				var l = V(s, 2), u = V(z(l), 2), d = B(z(u), !0);
				P(u), P(l), P(n), H(() => {
					q(i, `${t.ingestManifest.kept_examples ?? ""} / ${t.ingestManifest.kept_val_examples ?? ""}`), q(o, `${t.ingestManifest.redacted_turns ?? ""} / ${t.ingestManifest.skipped_secret_turns ?? ""}`), q(c, t.ingestManifest.skipped_invalid), q(d, t.ingestManifest.train_sft_sha256);
				}), K(e, n);
			};
			J(io, (e) => {
				t.ingestManifest && e(ao);
			}), P(fi), P(di);
			var oo = V(di, 2);
			(function(e, t) {
				ut(t, !0), hp(e, dg);
				let n = /* @__PURE__ */ I(""), r = /* @__PURE__ */ I("staging/dataset"), i = /* @__PURE__ */ I("open_traffic"), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I("redact"), c = /* @__PURE__ */ I(!0), l = /* @__PURE__ */ I("Qwen/Qwen3-4B"), u = /* @__PURE__ */ I("sft-dpo-lora"), d = /* @__PURE__ */ I("staging/dataset/train_sft.jsonl"), f = /* @__PURE__ */ I("staging/dataset/train_dpo.jsonl"), p = /* @__PURE__ */ I("staging/job-run"), m = /* @__PURE__ */ I(!0), h = /* @__PURE__ */ F(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && (W(i) === "open_traffic" || W(a).trim().length > 0)), g = /* @__PURE__ */ F(() => t.busyOp === null && W(l).trim().length > 0 && W(d).trim().length > 0 && W(p).trim().length > 0 && (W(u) === "sft-lora" || W(f).trim().length > 0));
				var _ = ug(), v = z(_), y = V(z(v), 2), b = z(y), x = V(z(b));
				X(x), P(b);
				var S = V(b, 2), C = V(z(S)), w = z(C);
				w.value = w.__value = "open_traffic";
				var T = V(w);
				T.value = T.__value = "benchmark_tasks", P(C), nm(C), P(S);
				var E = V(S, 2), D = (e) => {
					var t = ig(), n = V(z(t));
					X(n), P(t), $(n, () => W(a), (e) => L(a, e)), K(e, t);
				}, O = (e) => {
					var t = ag(), n = V(z(t));
					X(n), P(t), $(n, () => W(o), (e) => L(o, e)), K(e, t);
				};
				J(E, (e) => {
					W(i) === "benchmark_tasks" ? e(D) : e(O, -1);
				});
				var k = V(E, 2), ee = z(k), A = V(z(ee));
				X(A), P(ee);
				var j = V(ee, 2), te = V(z(j)), ne = z(te);
				ne.value = ne.__value = "redact";
				var re = V(ne);
				re.value = re.__value = "drop";
				var ie = V(re);
				ie.value = ie.__value = "off", P(te), nm(te), P(j), P(k);
				var ae = V(k, 2), oe = z(ae);
				X(oe), fe(2), P(ae);
				var M = V(ae, 2), se = z(M), ce = V(se, 2);
				P(M);
				var le = V(M, 2), N = (e) => {
					var n = sg(), r = z(n), i = B(V(z(r), 2));
					P(r);
					var a = V(r, 2), o = B(V(z(a), 2));
					P(a);
					var s = V(a, 2), c = V(z(s), 2), l = B(c, !0);
					P(s);
					var u = V(s, 2), d = B(V(z(u), 2), !0);
					P(u);
					var f = V(u, 2), p = (e) => {
						var n = og(), r = B(V(z(n), 2));
						P(n), H((e, t) => q(r, `${e ?? ""} →
                ${t ?? ""}`), [() => ch(t.captureSummary.oldest_ts_unix_secs), () => ch(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
					};
					J(f, (e) => {
						(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(p);
					}), P(n), H((e) => {
						q(i, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(o, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(c, 1, _f(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-17jdxoj"), q(l, t.captureSummary.turns_with_secrets), q(d, e);
					}, [() => oh(t.captureSummary.file_bytes)]), K(e, n);
				};
				J(le, (e) => {
					t.captureSummary && e(N);
				}), P(y), P(v);
				var ue = V(v, 2), de = V(z(ue), 2), pe = z(de), me = V(z(pe));
				X(me), P(pe);
				var he = V(pe, 2);
				up(he, 20, () => fh, (e) => e, (e, t) => {
					var n = cg(), r = {};
					H(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), P(he);
				var ge = V(he, 2), _e = V(z(ge)), et = z(_e);
				et.value = et.__value = "sft-dpo-lora";
				var tt = V(et);
				tt.value = tt.__value = "sft-lora", P(_e), nm(_e), P(ge);
				var nt = V(ge, 2), rt = V(z(nt));
				X(rt), P(nt);
				var it = V(nt, 2), at = (e) => {
					var t = lg(), n = V(z(t));
					X(n), P(t), $(n, () => W(f), (e) => L(f, e)), K(e, t);
				};
				J(it, (e) => {
					W(u) === "sft-dpo-lora" && e(at);
				});
				var ot = V(it, 2), st = V(z(ot));
				X(st), P(ot);
				var ct = V(ot, 2), lt = z(ct);
				X(lt), fe(2), P(ct);
				var ft = B(V(ct, 2));
				P(de), P(ue), P(_), H((e) => {
					Z(se, "disabled", e), Z(ce, "disabled", !W(h)), Z(ft, "disabled", !W(g));
				}, [() => !W(n).trim() || t.busyOp !== null]), $(x, () => W(n), (e) => L(n, e)), rm(C, () => W(i), (e) => L(i, C.multiple ? uc(W(i), e) : e)), $(A, () => W(r), (e) => L(r, e)), rm(te, () => W(s), (e) => L(s, te.multiple ? uc(W(s), e) : e)), pm(oe, () => W(c), (e) => L(c, e)), G("click", se, () => t.onInspectCapture(W(n).trim())), G("click", ce, async function() {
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
				}), $(me, () => W(l), (e) => L(l, e)), rm(_e, () => W(u), (e) => L(u, _e.multiple ? uc(W(u), e) : e)), $(rt, () => W(d), (e) => L(d, e)), $(st, () => W(p), (e) => L(p, e)), pm(lt, () => W(m), (e) => L(m, e)), G("click", ft, async function() {
					let e = function(e) {
						let t = e.baseModel.trim(), n = e.trainSftPath.trim(), r = e.outputDir.trim(), i = e.trainDpoPath.trim();
						if (!t) throw Error("Base model is required.");
						if (!n) throw Error("SFT JSONL path is required.");
						if (!r) throw Error("Output directory is required.");
						if (e.recipe === "sft-dpo-lora" && !i) throw Error("DPO JSONL path is required for recipe 'sft-dpo-lora'.");
						return {
							base_model: t,
							recipe: e.recipe,
							train_sft_path: n,
							...e.recipe === "sft-dpo-lora" ? { train_dpo_path: i } : {},
							output_dir: r,
							export_gguf: e.exportGguf
						};
					}({
						baseModel: W(l),
						recipe: W(u),
						trainSftPath: W(d),
						trainDpoPath: W(f),
						outputDir: W(p),
						exportGguf: W(m)
					});
					await t.onPlanJob(e);
				}), K(e, _), dt();
			})(z(oo), {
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
			}), P(oo), P(ft), H((e) => {
				Q(ht, "hidden", !n() && W(o) !== "distill"), q(en, n() ? "Quick Distill" : "One-Shot Distillation Wizard"), Z(rr, "disabled", !W(at)), Z(ir, "disabled", !W(at)), Q(sr, "hidden", n() || W(o) !== "hygiene"), Z(ii, "disabled", e), Z(ai, "disabled", !W(ot)), Z(oi, "disabled", !W(ot)), Q(di, "hidden", n() || W(o) !== "ingest"), Z(ro, "disabled", !W(st)), Q(oo, "hidden", n() || W(o) !== "manual");
			}, [() => !W(de).trim() || t.busyOp !== null]), $(pn, () => W(x), (e) => L(x, e)), G("click", rr, () => ct(!0)), G("click", ir, () => ct(!1)), $(dr, () => W(de), (e) => L(de, e)), $(gr, () => W(pe), (e) => L(pe, e)), pm(ei, () => W(me), (e) => L(me, e)), pm(ni, () => W(he), (e) => L(he, e)), G("click", ii, () => t.onInspectCapture(W(de).trim())), G("click", ai, () => lt(!0)), G("click", oi, () => lt(!1)), $(hi, () => W(ge), (e) => L(ge, e)), $(ea, () => W(_e), (e) => L(_e, e)), rm(na, () => W(et), (e) => L(et, na.multiple ? uc(W(et), e) : e)), rm(ua, () => W(rt), (e) => L(rt, ua.multiple ? uc(W(rt), e) : e)), $(ga, () => W(tt), (e) => L(tt, e)), $(eo, () => W(nt), (e) => L(nt, e)), pm(no, () => W(it), (e) => L(it, e)), G("click", ro, async function() {
				let e = function(e) {
					let t = uh(e.inputPathsRaw), n = e.outDir.trim();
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
					inputPathsRaw: W(ge),
					outDir: W(_e),
					format: W(et),
					valPath: W(tt),
					testPath: W(nt),
					secretPolicy: W(rt),
					redactEmails: W(it)
				});
				await t.onIngestDataset(e);
			}), K(e, ft), dt();
		})(sn, {
			get busyOp() {
				return W(s);
			},
			get simpleMode() {
				return W(e);
			},
			get preflight() {
				return W(u);
			},
			get profiles() {
				return W(d);
			},
			get discovered() {
				return W(f);
			},
			get captureSummary() {
				return W(b);
			},
			get pruneSummary() {
				return W(x);
			},
			get distillReport() {
				return W(S);
			},
			get ingestManifest() {
				return W(C);
			},
			onDistill: async function(e) {
				await j(e.dry_run ? "Dry-run distill" : "Start distillation", async () => {
					let n = await th(t.host, "distill", e);
					L(S, n), t.host.notifications.show({
						title: e.dry_run ? `Dry-run: ${n.status}` : `Distill: ${n.status}`,
						description: n.detail,
						tone: n.status === "dry_run_ready" || n.status === "started" || n.status === "completed" ? "success" : "warning"
					});
				}) && !e.dry_run && W(S)?.job && L(r, "jobs");
			},
			onSaveProfile: async function(e) {
				return j("Save profile", async () => {
					let n = await th(t.host, "save_profile", e);
					n.profiles.length > 0 && L(d, n.profiles.slice()), A("good", "Profile saved", `${n.profile.label} (${n.profile.id})`);
				});
			},
			onDeleteProfile: async function(e) {
				return j("Delete profile", async () => {
					let n = await th(t.host, "delete_profile", { id: e });
					n.profiles.length > 0 && L(d, n.profiles.slice()), A("good", n.reset_to_builtin ? "Built-in profile reset" : "Profile deleted", n.deleted_id);
				});
			},
			onInspectCapture: function(e) {
				j("Inspect capture", async () => {
					L(b, await th(t.host, "capture_inspect", { path: e }));
				});
			},
			onPruneCapture: async function(e) {
				await j(e.dry_run ? "Preview capture prune" : "Prune capture", async () => {
					let n = await th(t.host, "capture_prune", e);
					L(x, n), t.host.notifications.show({
						title: n.dry_run ? "Prune dry-run complete" : "Capture pruned",
						description: `${n.lines_before} → ${n.lines_kept} lines`,
						tone: n.dry_run ? "info" : "success"
					});
				});
			},
			onIngestDataset: async function(e) {
				await j("Ingest dataset", async () => {
					let n = await th(t.host, "ingest_dataset", e);
					L(C, n), t.host.notifications.show({
						title: "Dataset ingested",
						description: `${n.kept_examples} training examples written`,
						tone: "success"
					});
				});
			},
			onPrepareDataset: async function(e) {
				return j("Prepare dataset", async () => {
					await th(t.host, "prepare", e), t.host.notifications.show({
						title: "Dataset prepared",
						description: e.out_dir,
						tone: "success"
					});
				});
			},
			onPlanJob: async function(e) {
				await j("Plan job", async () => {
					let n = await th(t.host, "plan_job", e);
					t.host.notifications.show({
						title: "Job planned",
						description: n.id,
						tone: "success"
					});
				}) && L(r, "jobs");
			}
		});
	}
	P(on);
	var cn = V(on, 2);
	(function(e, t) {
		ut(t, !0), hp(e, d2);
		let n = /* @__PURE__ */ I("Qwen/Qwen3-4B"), r = /* @__PURE__ */ I("staging/job-run/adapter"), i = /* @__PURE__ */ I("staging/job-run/export"), a = /* @__PURE__ */ I("Q4_K_M"), o = /* @__PURE__ */ F(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && W(i).trim().length > 0);
		var s = u2(), c = z(s), l = z(c), u = z(l), d = V(z(u), 2), f = (e) => {
			var n = my(), r = B(z(n), !0);
			P(n), H(() => q(r, t.slot.slot_dir)), K(e, n);
		};
		J(d, (e) => {
			t.slot?.slot_dir && e(f);
		}), P(u);
		var p = V(u, 2), m = (e) => {
			var n = hy();
			H(() => Z(n, "disabled", t.busyOp !== null)), G("click", n, function(...e) {
				t.onRollback?.apply(this, e);
			}), K(e, n);
		};
		J(p, (e) => {
			t.slot?.rollback_available && e(m);
		}), P(l);
		var h = V(l, 2), g = (e) => {
			var n = o2(), r = V(z(n), 2), i = z(r), a = B(i, !0), o = V(i, 2), s = (e) => {
				K(e, gy());
			}, c = (e) => {
				K(e, _y());
			};
			J(o, (e) => {
				t.slot.active_file_exists ? e(s) : e(c, -1);
			}), P(r);
			var l = V(r, 4), u = B(l, !0), d = V(l, 4), f = z(d), p = B(f, !0), m = V(f, 2), h = (e) => {
				K(e, e2());
			}, g = (e) => {
				K(e, t2());
			}, _ = (e) => {
				K(e, n2());
			};
			J(m, (e) => {
				t.slot.active_sha256_verified === !0 ? e(h) : t.slot.active_sha256_verified === !1 ? e(g, 1) : e(_, -1);
			}), P(d);
			var v = V(d, 4), y = z(v), b = (e) => {
				var n = i2(), r = ca(n), i = B(r, !0), a = V(r, 2), o = (e) => {
					K(e, r2());
				};
				J(a, (e) => {
					t.slot.rollback_available || e(o);
				}), H(() => q(i, t.slot.previous_gguf)), K(e, n);
			}, x = (e) => {
				K(e, a2());
			};
			J(y, (e) => {
				t.slot.previous_gguf ? e(b) : e(x, -1);
			}), P(v), P(n), H((e) => {
				q(a, t.slot.active_gguf ?? "—"), q(u, e), q(p, t.slot.active_sha256 ?? "—");
			}, [() => oh(t.slot.active_file_bytes)]), K(e, n);
		}, _ = (e) => {
			var n = s2(), r = B(V(z(n)), !0);
			fe(), P(n), H(() => q(r, t.slot?.slot_dir ?? "default slot")), K(e, n);
		};
		J(h, (e) => {
			t.slot?.has_active ? e(g) : e(_, -1);
		}), P(c);
		var v = V(c, 2), y = V(z(v), 4), b = z(y), x = V(z(b));
		X(x), P(b);
		var S = V(b, 2), C = V(z(S));
		X(C), P(S);
		var w = V(S, 2), T = V(z(w));
		X(T), P(w);
		var E = V(w, 2), D = V(z(E));
		X(D), P(E), P(y);
		var O = V(y, 2);
		up(O, 20, () => fh, (e) => e, (e, t) => {
			var n = c2(), r = {};
			H(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), P(O);
		var k = V(O, 2);
		up(k, 20, () => ph, (e) => e, (e, t) => {
			var n = c2(), r = {};
			H(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), P(k);
		var ee = V(k, 2), A = B(ee), j = V(ee, 2), te = (e) => {
			var n = l2(), r = ca(n), i = V(z(r), 2), a = B(z(i), !0);
			P(i);
			var o = V(i, 4), s = B(z(o), !0);
			P(o);
			var c = V(o, 4), l = B(z(c), !0);
			P(c), P(r);
			var u = B(V(r, 2));
			H((e, n, r) => {
				q(a, t.exportPlan.fused_safetensors_dir), q(s, t.exportPlan.bf16_gguf), q(l, t.exportPlan.quant_gguf), q(u, `${e ?? ""}
${n ?? ""}
${r ?? ""}`);
			}, [
				() => t.exportPlan.convert_cmd.join(" "),
				() => t.exportPlan.quantize_cmd.join(" "),
				() => t.exportPlan.serve_verify_cmd.join(" ")
			]), K(e, n);
		};
		J(j, (e) => {
			t.exportPlan && e(te);
		}), P(v), P(s), H(() => Z(A, "disabled", !W(o))), $(x, () => W(n), (e) => L(n, e)), $(C, () => W(r), (e) => L(r, e)), $(T, () => W(i), (e) => L(i, e)), $(D, () => W(a), (e) => L(a, e)), G("click", A, function() {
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
				baseModel: W(n),
				adapterDir: W(r),
				workDir: W(i),
				quantType: W(a)
			}));
		}), K(e, s), dt();
	})(z(cn), {
		get slot() {
			return W(h);
		},
		get busyOp() {
			return W(s);
		},
		get exportPlan() {
			return W(E);
		},
		onRollback: ce,
		onPreviewExportPlan: function(e) {
			j("Export plan", async () => {
				L(E, await th(t.host, "export_plan", e));
			});
		}
	}), P(cn), P(le), H((e) => {
		_p(le, e), q(me, t.page.label), Y(tt, 1, _f(["mode-btn", W(n) === "simple" && "active"]), "svelte-1qah6rb"), Q(tt, "aria-pressed", W(n) === "simple"), Y(nt, 1, _f(["mode-btn", W(n) === "advanced" && "active"]), "svelte-1qah6rb"), Q(nt, "aria-pressed", W(n) === "advanced"), Z(rt, "disabled", W(s) !== null), Y(st, 1, _f(["tab", W(r) === "jobs" && "active"]), "svelte-1qah6rb"), Q(st, "aria-current", W(r) === "jobs" ? "page" : void 0), q(ct, `Jobs (${W(m).length ?? ""})`), Y(pt, 1, _f(["tab", W(r) === "distill" && "active"]), "svelte-1qah6rb"), Q(pt, "aria-current", W(r) === "distill" ? "page" : void 0), q(mt, W(n) === "simple" ? "Quick Distill" : "Distill & Data"), Q(an, "hidden", W(n) !== "advanced" || W(r) !== "evaluate"), Q(on, "hidden", W(r) !== "distill"), Q(cn, "hidden", W(n) !== "advanced" || W(r) !== "slot");
	}, [() => rg(t.host.appearance)]), G("click", tt, () => a("simple")), G("click", nt, () => a("advanced")), G("click", rt, () => ee(!0, !1)), G("click", st, () => L(r, "jobs")), G("click", pt, () => L(r, "distill")), K(e, le), dt();
}
nc(["click"]);
// node_modules/svelte/src/reactivity/set.js
var i3 = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], a3 = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], o3 = !1, s3 = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ I(0);
	#n = /* @__PURE__ */ I(0);
	#r = pl || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		o3 || this.#a();
	}
	#i(e) {
		return pl === this.#r ? /* @__PURE__ */ I(e) : ci(e);
	}
	#a() {
		o3 = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of i3) t[e] = function(...t) {
			return W(this.#t), n[e].apply(this, t);
		};
		for (let r of a3) t[r] = function(...t) {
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
		return ui(this.#t), super.has(e) || (super.add(e), di(this.#n, super.size), mi(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		ui(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), di(n, !1)), r && (di(this.#n, super.size), mi(this.#t)), r;
	}
	clear() {
		if (ui(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) di(t, !1);
			e.clear(), di(this.#n, 0), mi(this.#t);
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
c3 = /* @__PURE__ */ n("<section class=\"guardrails svelte-1d3b9og\"><header class=\"hdr svelte-1d3b9og\"><h3 class=\"svelte-1d3b9og\"> </h3> <p class=\"sub svelte-1d3b9og\">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class=\"grid svelte-1d3b9og\"><label class=\"field toggle svelte-1d3b9og\"><input type=\"checkbox\" class=\"svelte-1d3b9og\"/> <span>Preempt active training immediately when local inference starts</span></label> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-resume\">Auto-resume idle cooldown (s, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-resume\" type=\"number\" min=\"0\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-temp\">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-temp\" type=\"number\" min=\"0\" max=\"110\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-min-disk\">Min free disk headroom (GiB, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-min-disk\" type=\"number\" min=\"0\" max=\"10000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-power\">Max Jetson / desktop NVIDIA GPU power (mW, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-power\" type=\"number\" min=\"0\" max=\"1000000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-wall\">Max wall time per job (s, 0 or 60–604800)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-wall\" type=\"number\" min=\"0\" max=\"604800\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div></div> <div class=\"divider svelte-1d3b9og\"></div> <header class=\"hdr svelte-1d3b9og\"><h4 class=\"svelte-1d3b9og\">Autonomous Idle-GPU Auto-Distill (Opt-In)</h4> <p class=\"sub svelte-1d3b9og\">When enabled, idle GPUs periodically check for new MoA captures and launch bounded training\n      automatically using your chosen hardware profile.</p></header> <div class=\"grid svelte-1d3b9og\"><label class=\"field toggle svelte-1d3b9og\"><input type=\"checkbox\" class=\"svelte-1d3b9og\"/> <span>Enable autonomous idle-GPU distillation when new captures accumulate</span></label> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-cap\">Watched capture JSONL path (optional, defaults to env)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-cap\" type=\"text\" placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-min\">Auto-distill min verified examples (1–100000)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-min\" type=\"number\" min=\"1\" max=\"100000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-profile\">Auto-distill hardware profile ID</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-profile\" type=\"text\" placeholder=\"edge\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-cooldown\">Auto-distill cooldown (s, 60–604800)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-cooldown\" type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div></div></section>"), l3 = {
	hash: "svelte-1d3b9og",
	code: ".guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:12px;padding:14px 16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og),\n  .hdr.svelte-1d3b9og h4:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.divider.svelte-1d3b9og {border-top:1px solid var(--md-border-soft);}.sub.svelte-1d3b9og {color:var(--md-muted);font-size:0.85rem;margin:0;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;font-size:0.85rem;gap:6px;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type=\"number\"].svelte-1d3b9og,\n  input[type=\"text\"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 10px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}input.svelte-1d3b9og:focus-visible,\n  button.svelte-1d3b9og:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}"
};
function u3(e, t) {
	ut(t, !0), hp(e, l3);
	function n(e, t) {
		return t === "preempt_on_inference" ? !!(e.preempt_on_inference ?? !0) : t === "auto_distill_enabled" ? !!(e.auto_distill_enabled ?? !1) : t === "auto_distill_capture_path" ? String(e.auto_distill_capture_path ?? "") : t === "auto_distill_profile" ? String(e.auto_distill_profile ?? "edge") : Number(t === "auto_distill_min_examples" ? e.auto_distill_min_examples ?? 25 : t === "auto_distill_cooldown_secs" ? e.auto_distill_cooldown_secs ?? 3600 : e[t] ?? 0);
	}
	let r = /* @__PURE__ */ I({}), i = /* @__PURE__ */ I({}), a = new s3(), o = /* @__PURE__ */ F(() => {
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
				description: dh(n),
				tone: "error"
			});
		} finally {
			a.delete(e);
		}
	}
	var d = c3(), f = z(d), p = B(z(f), !0);
	fe(2), P(f);
	var m = V(f, 2), h = z(m), g = z(h);
	X(g), fe(2), P(h);
	var _ = V(h, 2), v = V(z(_), 2), y = z(v);
	X(y);
	var b = V(y, 2);
	P(v), P(_);
	var x = V(_, 2), S = V(z(x), 2), C = z(S);
	X(C);
	var w = V(C, 2);
	P(S), P(x);
	var T = V(x, 2), E = V(z(T), 2), D = z(E);
	X(D);
	var O = V(D, 2);
	P(E), P(T);
	var k = V(T, 2), ee = V(z(k), 2), A = z(ee);
	X(A);
	var j = V(A, 2);
	P(ee), P(k);
	var te = V(k, 2), ne = V(z(te), 2), re = z(ne);
	X(re);
	var ie = V(re, 2);
	P(ne), P(te), P(m);
	var ae = V(m, 6), oe = z(ae), M = z(oe);
	X(M), fe(2), P(oe);
	var se = V(oe, 2), ce = V(z(se), 2), le = z(ce);
	X(le);
	var N = V(le, 2);
	P(ce), P(se);
	var ue = V(se, 2), de = V(z(ue), 2), pe = z(de);
	X(pe);
	var me = V(pe, 2);
	P(de), P(ue);
	var he = V(ue, 2), ge = V(z(he), 2), _e = z(ge);
	X(_e);
	var et = V(_e, 2);
	P(ge), P(he);
	var tt = V(he, 2), nt = V(z(tt), 2), rt = z(nt);
	X(rt);
	var it = V(rt, 2);
	P(nt), P(tt), P(ae), P(d), H((e, n, r, i, a, o, s, c, l, u, f, m, h, _, v, x, S, T, E, k, ee, te, ne) => {
		_p(d, e), q(p, t.section.title), um(g, n), Z(g, "disabled", r), lm(y, i), Z(b, "disabled", a), lm(C, o), Z(w, "disabled", s), lm(D, c), Z(O, "disabled", l), lm(A, u), Z(j, "disabled", f), lm(re, m), Z(ie, "disabled", h), um(M, _), Z(M, "disabled", v), lm(le, x), Z(N, "disabled", S), lm(pe, T), Z(me, "disabled", E), lm(_e, k), Z(et, "disabled", ee), lm(rt, te), Z(it, "disabled", ne);
	}, [
		() => rg(t.host.appearance),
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
	}), G("input", y, (e) => c("auto_resume_idle_secs", Number(e.currentTarget.value))), G("click", b, () => u("auto_resume_idle_secs", s("auto_resume_idle_secs"))), G("input", C, (e) => c("max_temp_celsius", Number(e.currentTarget.value))), G("click", w, () => u("max_temp_celsius", s("max_temp_celsius"))), G("input", D, (e) => c("min_free_disk_gib", Number(e.currentTarget.value))), G("click", O, () => u("min_free_disk_gib", s("min_free_disk_gib"))), G("input", A, (e) => c("max_power_mw", Number(e.currentTarget.value))), G("click", j, () => u("max_power_mw", s("max_power_mw"))), G("input", re, (e) => c("max_wall_secs", Number(e.currentTarget.value))), G("click", ie, () => u("max_wall_secs", s("max_wall_secs"))), G("change", M, (e) => {
		let t = e.currentTarget.checked;
		c("auto_distill_enabled", t), u("auto_distill_enabled", t);
	}), G("input", le, (e) => c("auto_distill_capture_path", e.currentTarget.value)), G("click", N, () => u("auto_distill_capture_path", s("auto_distill_capture_path"))), G("input", pe, (e) => c("auto_distill_min_examples", Number(e.currentTarget.value))), G("click", me, () => u("auto_distill_min_examples", s("auto_distill_min_examples"))), G("input", _e, (e) => c("auto_distill_profile", e.currentTarget.value)), G("click", et, () => u("auto_distill_profile", s("auto_distill_profile"))), G("input", rt, (e) => c("auto_distill_cooldown_secs", Number(e.currentTarget.value))), G("click", it, () => u("auto_distill_cooldown_secs", s("auto_distill_cooldown_secs"))), K(e, d), dt();
}
nc([
	"change",
	"input",
	"click"
]);
// src/components/LogsDistillContribution.svelte
var d3 = /* @__PURE__ */ n("<span class=\"contrib svelte-6nevnw\"><button type=\"button\"> </button></span>"), f3 = {
	hash: "svelte-6nevnw",
	code: ".contrib.svelte-6nevnw {display:inline-flex;align-items:center;}.pill-btn.svelte-6nevnw {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;font-weight:600;padding:2px 10px;white-space:nowrap;}.pill-btn.good.svelte-6nevnw {border-color:var(--md-good);color:var(--md-good);}.pill-btn.warn.svelte-6nevnw {border-color:var(--md-warn);color:var(--md-warn);}.pill-btn.svelte-6nevnw:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
function p3(e, t) {
	ut(t, !0), hp(e, f3);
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
	eh(() => {
		let e = new AbortController();
		return th(t.host, "status", {}, e.signal).then((t) => {
			e.signal.aborted || L(n, t);
		}).catch(() => {}), () => e.abort();
	});
	var a = d3(), o = z(a), s = B(o, !0);
	P(a), H((e) => {
		_p(a, e), Y(o, 1, _f(["pill-btn", W(r).tone]), "svelte-6nevnw"), Q(o, "title", W(i)), q(s, W(r).label);
	}, [() => rg(t.host.appearance)]), G("click", o, () => t.host.navigation.openPluginPage("jobs")), K(e, a), dt();
}
nc(["click"]);
// src/register-mesh-plugin-ui.ts
async function r(e) {
	return {
		pages: { jobs: ({ element: e, host: t, page: n }) => {
			let r = ff(r3, {
				target: e,
				props: {
					host: t,
					page: n
				}
			});
			return { unmount: () => hf(r) };
		} },
		configSections: { guardrails: ({ element: e, host: t, section: n }) => {
			let r = ff(u3, {
				target: e,
				props: {
					host: t,
					section: n
				}
			});
			return { unmount: () => hf(r) };
		} },
		contributions: { "logs-distill": ({ element: e, host: t, subject: n }) => {
			let r = ff(p3, {
				target: e,
				props: {
					host: t,
					subject: n
				}
			});
			return { unmount: () => hf(r) };
		} }
	};
}
export { r as registerMeshPluginUi };
