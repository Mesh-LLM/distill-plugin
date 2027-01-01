// node_modules/svelte/src/internal/shared/utils.js
var oe = Array.isArray, nt = Array.prototype.indexOf, gd = Array.prototype.includes, mv = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible, d = Object.prototype.hasOwnProperty, f = () => {};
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
var m = 2048, h = 4096, g = 8192, _ = 16384, v = 32768, y = 1 << 25, b = 65536, x = 1 << 19, S = 1 << 28, C = 1 << 21, w = 1 << 22, T = 1 << 23, E = 1 << 26, D = Symbol("$state"), ee = Symbol("component"), te = Symbol("attributes"), ne = Symbol("class"), re = Symbol("style"), ie = Symbol("text"), ae = Symbol("form reset"), e = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), 
// node_modules/svelte/src/constants.js
se = {}, O = Symbol("uninitialized");
function ce(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
// node_modules/svelte/src/internal/client/dom/hydration.js
var k = !1;
function le(e) {
	k = e;
}
var ue = !1;
function de(e) {
	ue = e;
}
var A;
function fe(e) {
	if (e === null) throw ce(), se;
	return A = e;
}
function pe() {
	return fe(/* @__PURE__ */ oa(A));
}
function j(e) {
	if (k) {
		if (/* @__PURE__ */ oa(A) !== null) throw ce(), se;
		A = e;
	}
}
function me(e = 1) {
	if (k) {
		for (var t = e, n = A; t--;) n = /* @__PURE__ */ oa(n);
		A = n;
	}
}
function he(e = !0) {
	for (var t = 0, n = A;;) {
		if (ma(n) === 8) {
			var r = ro(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ oa(n);
		e && no(n), n = i;
	}
}
function ge(e) {
	if (!e || ma(e) !== 8) throw ce(), se;
	return ro(e) ?? "";
}
// node_modules/svelte/src/internal/client/reactivity/equality.js
function _e(e) {
	return e === this.v;
}
function et(e) {
	return !function(e, t) {
		return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
	}(e, this.v);
}
function tt(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function t(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
// node_modules/svelte/src/internal/client/dom/task.js
var rt = [];
function it() {
	var e = rt;
	rt = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function at(e) {
	if (rt.length === 0 && !er) {
		var t = rt;
		queueMicrotask(() => {
			t === rt && it();
		});
	}
	rt.push(e);
}
function ot() {
	for (; rt.length > 0;) it();
}
// node_modules/svelte/src/internal/client/reactivity/status.js
var st = ~(m | h);
function M(e, t) {
	e.f = e.f & st | t;
}
function ct(e) {
	e.f & 512 || e.edges === null ? M(e, 0) : M(e, h);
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
		r: U,
		l: null
	};
}
function ft(e) {
	var t = lt, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) mo(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, lt = t.p, pt(e);
}
function pt(e = {}) {
	return i(e, ee, { value: !0 }), e;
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
	var t = 2 | m;
	return U !== null && (U.f |= x), {
		ctx: lt,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: _e,
		f: t,
		fn: e,
		reactions: null,
		mv: 0,
		rv: 0,
		v: O,
		wv: 0,
		parent: U,
		ac: null
	};
}
/*#__NO_SIDE_EFFECTS__*/
function N(e) {
	let t = /* @__PURE__ */ _t(e);
	return hc(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function en(e) {
	let t = /* @__PURE__ */ _t(e);
	return t.equals = et, t;
}
function tn(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) os(t[n]);
	}
}
function nn(e) {
	var t = U, n = e.parent;
	if (!oc && n !== null && e.v !== O && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), ct(e), e.v;
	pc(n);
	try {
		return tn(e), su(e);
	} finally {
		pc(t);
	}
}
function rn(e) {
	if (iu(e)) {
		var t = gn?.records, n = t?.get(e), r = n === void 0 ? null : nu(e);
		if (n !== void 0 && _l(n.deps, n.dv, r)) {
			if (ru(r)) return;
			t.delete(e), fu(e, n);
		} else nn(e);
	}
}
function an(e) {
	return e;
}
function on(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && ed(t);
}
// node_modules/svelte/src/internal/client/reactivity/batch.js
var sn = null, cn = null, P = null, ln = null, un = null;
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
			if (i === void 0 || i.v === mn(e)) continue;
			r.set(t, {
				v: t.v,
				wv: hl(),
				e: !1,
				assigned: !1
			});
		}
		r.delete(e), n.derived_cache?.clear();
	}
}
var F = null;
function mn(e) {
	return (F?.get(e) ?? e).v;
}
var hn = null, gn = null, _n = null, er = !1, tr = null, nr = null, rr = 0, ir = 0;
function ar() {
	return ++ir;
}
var or = 1, sr = null, cr = 0, lr = [], ur = [], dr = class e {
	id = or++;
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
		if (P = ln = this, this.#n !== null && this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (un?.derived_cache?.clear(), this.started = !0, sr = this.id, this.#a !== null) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = tr = [], r = [], i = nr = [];
		for (cr + 1; this.#o.length > 0;) {
			rr++ > 1e3 && (this.#C(), mr());
			var a = ++cr, o = this.#d(a);
			lr.push(o), ur.push(a);
			try {
				for (let e = 0; e < o.length; e++) {
					var s = o[e];
					s.f & 16384 || this.#m(s, n, r, a);
				}
			} catch (e) {
				let t = this.#l();
				if (t) this.#y(r), this.#y(n), this.#y(this.#o), this.#y(i);
				else {
					for (let e of this.#o) M(e, 0);
					for (let e of i) M(e, 0);
				}
				this.#o = [];
				for (let e of o) oi(e, 0);
				throw t || this.discard(), e;
			} finally {
				lr.pop(), ur.pop();
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (P = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 6144 && c.schedule(e, h);
		}
		if (nr = tr = null, this.merge_requests !== null && this.merge_requests.size > 0) {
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
		var p = hr, m = gr;
		try {
			hr = !0, ni(n, ni(r));
		} finally {
			hr = p, gr = m;
		}
		this.#i?.resolve();
		var g = P;
		if (this.#n?.size || this.#o.length !== 0 && g === null || this.#C(), g !== null && un !== null) for (let [e, t] of un.reverted_values) g.previous.get(e)?.wv !== t.wv && un.reverted_values.delete(e);
		return g;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : iu(i) && ed(i);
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
			r !== 0 && (this.#v(n, n.dv === null ? h : r), M(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === O && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & T) !== 0,
			assigned: (e.f & E) !== 0
		}), a !== void 0 && this.previous.set(e, a)), oc ? pn(e) : a !== void 0 && (un?.reverted_values.set(e, a), un?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : hl(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & w) !== 0
		};
		this.current.set(e, s), hr && (gr ??= /* @__PURE__ */ new Set()).add(e), F?.set(e, s), n && pl(), hn?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			pl(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | T : e.f & ~T, e.f & 2 && (e.f |= E, ct(e));
		}(e, s), n || (ir++, this.mark(e, m, i));
	}
	deactivate() {
		P = ln = gn = null;
	}
	flush() {
		var e = fn(this.previous);
		try {
			this.#f();
		} finally {
			rr = 0, nr = tr = _n = null, un = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, ei?.size ? ei : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, ei?.size ? ei : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (ad(() => {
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
		if (P === null) {
			let t = P = new e();
			ln === null && !er && at(() => {
				t.started || t.flush();
			});
		}
		return P;
	}
	activate() {
		P = this, gn = this, sr !== this.id && (sr = null);
	}
	with_view(e) {
		return gn === this ? e() : function(e) {
			var t = gn;
			gn = null;
			try {
				return e();
			} finally {
				gn = t;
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
			if (i || s !== U) {
				var l = (c & m) === 0;
				if (ho && c & 131072) {
					if (!this.is_fork) {
						l && M(s, t);
						var u = s;
						ri.size === 0 && at(ii), ri.set(u, this);
					}
				} else if (c & 2) {
					l && M(s, t);
					var d = s;
					hn?.delete(d), d.mv !== ir && (d.mv = ir, this.mark(d, h, n));
				} else if (l) {
					var f = s;
					c & 16 && _r !== null && (M(f, t), _r.add(f)), n === null ? this.schedule(f, t) : (M(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		_n = e, ln === this || !this.started && !this.is_fork && e === H || !this.started && !this.is_fork && this.prev === null && this.next === null && gn === null ? this.#x(e, t) : (e.f & 2097152 || (t = h), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || M(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && fu(n, r), mu(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? sn = t : e.next = t, t === null ? cn = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function fr(e) {
	return pr(e);
}
function pr(e) {
	var t = er, n = gn === P ? null : gn;
	er = !0;
	try {
		var r;
		for (e && (pr(), r = e());;) {
			if (ot(), P === null) return r;
			P.flush();
		}
	} finally {
		er = t, gn = n;
	}
}
function mr() {
	try {
		tt();
	} catch (e) {
		fo(e, _n);
	}
}
var hr = !1, gr = null, _r = null, ei = null;
function ti(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function ni(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !P?.is_skipped(i) && !ti(i) && iu(i)) {
			_r = /* @__PURE__ */ new Set();
			var a = tl;
			if (ed(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && ss(i), _r?.size > 0) {
				var o = un;
				t !== null && fn(t);
				var s = ei;
				ei = new Map(t);
				try {
					for (let e of _r) {
						if (e.f & 24576 || P?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) _r.has(n) && (_r.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || P?.is_skipped(n) || ed(n);
						}
					}
				} finally {
					ei = s, _r?.clear(), un = o;
				}
			}
			if (tl !== a && P !== null && gr !== null) for (let e of gr) {
				var c = P.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		gr?.clear();
	}
	return _r = null, t;
}
var ri = /* @__PURE__ */ new Map();
function ii() {
	fr(() => {
		let e = ri;
		ri = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = ai.get(t);
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || M(t, h), iu(t) === !1) || fi(e);
		}
	});
}
var ai = /* @__PURE__ */ new WeakMap();
function oi(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		M(e, 0);
		for (var n = e.first; n !== null;) oi(n, t), n = n.next;
	}
}
function si(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: _e,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function I(e, t) {
	let n = si(e, t);
	return hc(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function ci(e, t = !1, n = !0) {
	let r = si(e);
	return t || (r.equals = et), r;
}
function li(e) {
	if (H !== null) {
		var t = H.f;
		(t & 131072 || !dc && t & 4194322) && mt() && (mc === null || !mc.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function L(e, t) {
	return li(e), ui(e, t);
}
function ui(e, t) {
	return di(e, t, nr);
}
function di(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = F?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = dr.ensure();
		(e.f & 67110914) == 2050 && nn(e), a.capture(e, t, r, !1, n), mt() && U !== null && !(U.f & 6240) && function(e) {
			uc !== null && (el ??= []).push(e);
		}(e);
	} else oc && pn(e);
	return t;
}
function fi(e) {
	li(e), pi(e);
}
function pi(e) {
	ui(e, e.v + 1);
}
function mi(e) {
	return ((oc && e.wv <= sc ? un?.reverted_values.get(e) : void 0) ?? F?.get(e) ?? e).v;
}
function hi(e) {
	if (typeof e != "object" || !e || D in e || ee in e) return e;
	let t = l(e);
	if (t !== s && t !== c) return e;
	var n = /* @__PURE__ */ new Map(), r = oe(e), i = /* @__PURE__ */ I(0), o = null, f = sl, p = (e) => {
		if (sl === f) return e();
		var t = H, n = sl;
		fc(null), cl(f);
		var r = e();
		return fc(t), cl(n), r;
	};
	r && n.set("length", /* @__PURE__ */ I(e.length, o));
	var m = (e, t) => p(() => {
		var e = t?.writable ? t.value : O, n = /* @__PURE__ */ I(e, o);
		try {
			n.v = hi(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function(e) {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), li(i);
			var a = n.get(t);
			return a === void 0 ? p(() => {
				var e = /* @__PURE__ */ I(r.value, o);
				return n.set(t, e), e;
			}) : ui(a, hi(r.value)), !0;
		},
		deleteProperty(e, t) {
			li(i);
			var r = n.get(t);
			if (r === void 0) {
				var o = a(e, t);
				if (o === void 0) return !0;
				r = m(t, o), n.set(t, r);
			} else if (mn(r) === O) return oc && pn(r, i), !0;
			return ui(r, O), pi(i), !0;
		},
		get(r, i, s) {
			if (i === D) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? a(r, i) : void 0;
				(!l || u?.writable || !u && H !== null) && (c = p(() => /* @__PURE__ */ I(u ? hi(r[i]) : O, o)), n.set(i, c));
			}
			if (c !== void 0) {
				var d = W(c);
				return d === O ? Reflect.get(t, i, s) : d;
			}
			return Reflect.get(r, i, s);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && H !== null && (i = m(t, r), n.set(t, i)), i !== void 0) {
				var a = W(i);
				if (a === O) return;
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
			return i !== void 0 || (U !== null || H !== null) && (!s || a(e, r)?.writable) ? (i === void 0 && (i = p(() => /* @__PURE__ */ I(s ? hi(e[r]) : O, o)), n.set(r, i)), W(i) !== O || r in t) : s;
		},
		set(e, o, c, l) {
			li(i);
			var d = n.get(o), f = a(e, o), h = d === void 0 ? f !== void 0 : mn(d) !== O;
			if (!h && f === void 0 && o in e && (!(a(t, o) ?? a(s, o))?.writable || !u(e))) return !0;
			if (r && o === "length") for (var g = c; g < mn(d); g += 1) {
				var _ = n.get(g + "");
				_ === void 0 && g in e && (_ = m(g + "", a(e, g)), n.set(g + "", _)), _ !== void 0 && ui(_, O);
			}
			if (d === void 0) (!h || f?.writable) && (d = m(o, f), ui(d, hi(c)), n.set(o, d));
			else {
				var v = p(() => hi(c));
				ui(d, v);
			}
			if (f?.set && f.set.call(l, c), !h) {
				if (r && typeof o == "string" && function(e) {
					var t = e >>> 0;
					return t !== 0xffffffff && String(t) === e;
				}(o)) {
					var y = n.get("length"), b = Number(o);
					b >= mn(y) && ui(y, b + 1);
				}
				pi(i);
			}
			return !0;
		},
		ownKeys(e) {
			W(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || mi(t) !== O;
			});
			for (var [r, a] of n) mi(a) !== O && !d.call(e, r) && t.push(r);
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
var ea, ta = t, na = t;
function ra() {
	return document.createTextNode("");
}
function ia() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function aa(e) {
	return ta.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function oa(e) {
	return na.call(e);
}
function R(e, t) {
	if (!k) return /* @__PURE__ */ aa(e);
	var n = /* @__PURE__ */ aa(A);
	if (n === null) n = eo(A, ra());
	else if (t && ma(n) !== 3) {
		var r = ra();
		return to(n, r), fe(r), r;
	}
	return t && pa(n), fe(n), n;
}
function sa(e, t = !1) {
	if (!k) {
		var n = /* @__PURE__ */ aa(e);
		return n instanceof Comment && ro(n) === "" ? /* @__PURE__ */ oa(n) : n;
	}
	if (t) {
		if (ma(A) !== 3) {
			var r = ra();
			return A && to(A, r), fe(r), r;
		}
		pa(A);
	}
	return A;
}
function z(e, t = !1) {
	if (!k) return /* @__PURE__ */ aa(e);
	var n = R(e, t);
	return j(e), n;
}
function B(e, t = 1, n = !1) {
	let r = k ? A : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ oa(r);
	if (!k) return r;
	if (n) {
		if (ma(r) !== 3) {
			var a = ra();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : to(r, a), fe(a), a;
		}
		pa(r);
	}
	return fe(r), r;
}
function ca() {
	return ei !== null && (U.f & v) !== 0;
}
function la(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function ua() {
	return document.createDocumentFragment();
}
function da(e = "") {
	return document.createComment(e);
}
function fa(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function pa(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && ma(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function ma(e) {
	if (e != null) return e.nodeType;
}
function ha(e) {
	return e.nodeName;
}
function ga(e) {
	return e.lastChild;
}
function _a(e) {
	return e.parentNode;
}
function eo(e, t) {
	return e.appendChild(t);
}
function to(e, t) {
	e.before(t);
}
function no(e) {
	e.remove();
}
function ro(e) {
	return e.nodeValue;
}
function io(e, t) {
	return e.getAttribute(t);
}
function ao(e, t) {
	e.removeAttribute(t);
}
function oo(e, t) {
	return e.hasAttribute(t);
}
function so(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function co(e, t) {
	e.style.removeProperty(t);
}
function lo(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/svelte/src/internal/client/error-handling.js
function uo(e) {
	var t = U;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	fo(e, t);
}
function fo(e, t) {
	if (e === se) throw e;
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
function po(e, t) {
	var n = U;
	n !== null && n.f & 8192 && (e |= g);
	var r = {
		ctx: lt,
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
		r: ht
	}, i = r;
	if (e & 4) tr === null ? dr.ensure().schedule(r, m) : tr.push(r);
	else if (t !== null) {
		try {
			ed(r);
		} catch (e) {
			throw os(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= b));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), H !== null && H.f & 2 && !(e & 64))) {
		var a = H;
		(a.effects ??= []).push(i);
	}
	return r;
}
function mo(e) {
	return po(4, e);
}
var ho = !1;
function go(e) {
	return po(4, e);
}
function _o(e, t = 0) {
	return po(t, e);
}
function V(e, t = [], n = [], r = []) {
	(
	// node_modules/svelte/src/internal/client/reactivity/async.js
	function(e, t, n, r) {
		r(t.map(mt() ? _t : en));
	})(r, t, n, (t) => {
		po(0, () => {
			e(...t.map(W));
		});
	});
}
function es(e, t = 0) {
	return po(16 | t, e);
}
function ts(e) {
	return po(32 | x, e);
}
function ns(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = oc, r = sc, i = un, a = H;
		cc(!0), fc(null);
		try {
			t.call(null);
		} catch (t) {
			fo(t, e.parent);
		} finally {
			cc(n, r), dn(i), fc(a);
		}
	}
}
function rs(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && ss(r), as(r)) : os(r, t), r = i;
	}
}
function is(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (ss(t), as(t)) : t.f & 32 || os(t), t = n;
	}
}
function as(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = ur.length - 1; t >= 0; t--) e.wv >= ur[t] && lr[t].push(e);
	}(e);
}
function os(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (function(e, t) {
		for (; e !== null;) {
			var n = e === t ? null : /* @__PURE__ */ oa(e);
			no(e), e = n;
		}
	}(e.nodes.start, e.nodes.end), n = !0), e.f |= y, rs(e, t && !n), _u(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	ns(e), e.f ^= y, e.f |= _;
	var i = e.parent;
	i !== null && i.first !== null && ss(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ss(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)), e.prev = e.next = null;
}
function cs(e, t, n = !0) {
	var r = [];
	e.f |= 256, ls(e, r, !0);
	var i = () => {
		n && os(e), t && t();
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
function ls(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= g;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 268435520)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				ls(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function us(e) {
	if (e.f & 8448) {
		var t = (e.f & S) === 0;
		t && (e.f &= -257), ds(e, !0, t);
	}
}
function ds(e, t, n) {
	e.f &= ~g, e.f & 6144 && dr.ensure().schedule(e, h);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 268435776 || ds(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function fs(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ oa(n);
		eo(t, n), n = i;
	}
}
// node_modules/svelte/src/internal/client/legacy.js
var ps = null, 
// node_modules/svelte/src/internal/client/dom/elements/event-roots.js
ms = /* @__PURE__ */ new Set(), hs = /* @__PURE__ */ new Set(), gs = null;
function _s(e) {
	for (var t = 0; t < e.length; t++) ms.add(e[t]);
	for (var n of hs) n(e);
}
// node_modules/svelte/src/internal/client/dom/elements/misc.js
var ec = /* @__PURE__ */ new WeakSet();
function tc() {
	{
		let e = nc;
		gs === null && (gs = e, Node.prototype.addEventListener.call(document, "reset", e, !0), _s(["reset"]));
	}
}
function nc(e) {
	if (!(e.target instanceof HTMLFormElement) || ec.has(e)) return;
	let t = e.target;
	ec.add(e), Promise.resolve().then(function n() {
		if (e.eventPhase !== Event.NONE) setTimeout(n);
		else if (ec.delete(e), !e.defaultPrevented) {
			var r = Reflect.get(HTMLFormElement.prototype, "elements", t);
			for (let e of r) e[ae]?.();
		}
	});
}
function rc(e, t, n, r = n) {
	e.addEventListener(t, () => {
		(function(e) {
			var t = Node.prototype.getRootNode.call(e);
			t !== document && Node.prototype.addEventListener.call(t, "reset", nc, !0);
		})(e), (
		// node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
		function(e) {
			var t = H, n = U;
			fc(null), pc(null);
			try {
				return e();
			} finally {
				fc(t), pc(n);
			}
		})(n);
	});
	let i = e[ae];
	e[ae] = i ? () => {
		i(), r(!0);
	} : () => r(!0), tc();
}
function ic(e, t) {
	return typeof t == "object" && t ? e.some((e) => e === t || gi(e) === t) : e.includes(t);
}
function ac(e, t) {
	if (oe(e) && t.some((e) => typeof e == "object" && !!e)) {
		var n = /* @__PURE__ */ new Map();
		for (var r of e) {
			var i = gi(r);
			i !== r && n.set(i, r);
		}
		for (var a = 0; a < t.length; a++) t[a] = n.get(t[a]) ?? t[a];
	}
	return hi(t);
}
// node_modules/svelte/src/internal/client/runtime.js
var oc = !1, sc = 0;
function cc(e, t = tl) {
	oc = e, sc = t;
}
var lc = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, H = null, uc = null, dc = !1;
function fc(e) {
	H = e;
}
var U = null;
function pc(e) {
	U = e;
}
var mc = null;
function hc(e) {
	H !== null && (H.f & 2097152 || H.f & 2) && (mc ??= /* @__PURE__ */ new Set()).add(e);
}
var gc = null, _c = null, el = null, tl = 1, nl = [], rl = 1, il = 1;
function al() {
	return il - rl - (gc === null ? 0 : gc.length);
}
var ol = 0, sl = 0;
function cl(e) {
	sl = e;
}
var ll = 0, ul = null, dl = 0, fl = 0;
function pl() {
	(ll !== 0 || F !== null) && (ul?.clear(), fl++, dl = ar());
}
function ml() {
	ll = 0, ul = null;
}
function hl(e = !1) {
	return e || pl(), ++tl;
}
function gl(e) {
	return F === null ? (e.f & 2 && rn(e), e.wv) : e.f & 2 ? an(e).wv : (F.get(e) ?? e).wv;
}
function _l(e, t, n = null) {
	if (e !== null) {
		ll !== 0 && F !== null && (ll += t.length) > 1e5 && (ul ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = gl(e[r]);
			if (ru(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function eu(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (ru(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (F === null ? rn(a) : o = an(a), ru(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (eu(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (gl(a) > t) return !0;
	}
	return !1;
}
function tu(e) {
	return !!(e.f & 4194320) && gn?.get_record(e) || e;
}
function nu(e) {
	var t = e.f & 2 ? e.parent : e;
	return ru(t) ? null : t;
}
function ru(e) {
	return e !== null && !!(e.f & 16384);
}
function iu(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = nu(e);
	if (t & 67108864) {
		if (eu(e.deps, e.wv, n)) return !0;
	} else {
		var r = tu(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (ll !== 0 && (t & 514) == 2 && F === null) {
			var o = e, s = dl;
			if (o.mv === s) return !1;
			if (!_l(i, a, n)) return !0;
			s === dl && !ru(n) && (o.mv = s);
		} else if (!_l(i, a, n)) return !0;
	}
	return ru(n) || t & 512 && M(e, 0), !1;
}
function au(e, t, n, r = m) {
	var i = e.reactions;
	if (i !== null && !(mc !== null && mc.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, au(s, t, n, h);
		} else t === o && dr.ensure().schedule(t, r);
	}
}
var ou = null;
function su(e) {
	var t = gc, n = rl, r = _c, i = el, a = H, o = uc, s = mc, c = lt, l = dc, u = sl, d = e.f, f = e.deps;
	rl = il, el = _c = gc = null, H = d & 96 ? null : e, mc = null, uc = e, ut(e.ctx), dc = !1, sl = ++ol;
	var p = ou;
	ou = null;
	try {
		e.f |= C;
		var m = (0, e.fn)();
		if (e.f |= v, lu(e, d, m, !1), el !== null && mt() && !dc && il > rl && !(e.f & 6146)) for (var h = ar(), g = 0; g < el.length; g++) au(el[g], e, h);
		return el !== null && a !== null && a === o && a !== e && (i === null ? i = el : i.push(...el)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = uo(t);
		} finally {
			lu(e, d, _, _ === t);
		}
		return _;
	} finally {
		ou?.signal, gc !== null && cu(gc, gc.length), f !== null && cu(f, al()), e.f ^= C, il = rl, rl = n, gc = t, _c = r, el = i, H = a, uc = o, mc = s, ut(c), dc = l, sl = u, ou = p;
	}
}
function cu(e, t) {
	if (rl === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = nl.pop();
}
function lu(e, t, n, r) {
	var i = e.deps, a = il - rl, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && oc) (function(e, t, n, r, i) {
			for (var a = 0, o = al(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : gc[s - o];
				a = Math.max(a, id(c));
			}
			lc = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & E) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && F === null && sn !== null && sn.next !== null && du(e, t), gc === null && F === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && uu(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : gn !== null && gn === P, o = e.deps, s = o, c = al();
			(gc !== null || c !== o?.length) && (s = c === 0 ? gc : o.slice(0, c).concat(gc ?? []));
			var l = (!a && F === null ? e.dv : _c) ?? [];
			if (F === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (F.get(d) ?? d).wv;
			}
			if (F !== null && t & 2) {
				var f = e, p = F.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || du(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || pu(e), h = H !== null && !dc && !!(e.f & 512), g = e.edges;
			if (a && g !== null) {
				if (gc !== null) {
					e.edges = g = g.slice();
					for (d of gc) gd.call(g, d) || (g.push(d), h && (d.reactions ??= []).push(e));
				}
			} else if (!m && g === o) {
				if (g !== null) for (u = c; u < g.length; u++) gu(e, g[u]);
				if (h && gc !== null) for (d of gc) (d.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var _ = new Set(s);
				if (m) for (var v = sn; v !== null; v = v.next) for (d of v.records?.get(e)?.deps ?? []) _.add(d);
				var y = m ? Array.from(_) : s;
				for (d of g ?? []) _.delete(d) || gu(e, d);
				if (h) for (d of _) (d.reactions ??= []).push(e);
				e.edges = y;
			}
			if (a) {
				var b = gn;
				(b.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
					deps: s,
					dv: l,
					v: r,
					e: i,
					wv: function(e, t, n, r) {
						return e.wv;
					}(e, b, r, i),
					ac: ou
				} : {
					deps: s,
					dv: l,
					ac: ou
				});
			} else e.deps = s, e.dv = l, t & 2 && (uu(e, r, i), gn?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function uu(e, t, n) {
	var r = e.f & ~E;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = hl(!0), r = n ? r | T : r & ~T), e.f = r, ct(e);
}
function du(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = sn; i !== null; i = i.next) i !== gn && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & T) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function fu(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | T : n.f & ~T) & ~E, ct(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function pu(e) {
	for (var t = sn; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function mu(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || pu(e))) {
		for (var r of t) n !== null && gd.call(n, r) || gu(e, r);
		e.edges = n;
	}
}
function hu(e, t) {
	var n = e.reactions ??= [];
	gd.call(n, t) || n.push(t);
}
function gu(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = nt.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (gc === null || !gd.call(gc, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, hn?.delete(a)), a.v !== O && ct(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), _u(t), rs(t));
		}(a), _u(a);
	}
}
function _u(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) gu(e, t[n]);
}
function ed(e) {
	var t = e.f;
	if (!(t & 16384)) {
		M(e, 0);
		var n = U;
		U = e;
		try {
			if (t & 16777232 ? is(e) : rs(e), ns(e), e.f & 16384) return;
			var r = su(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = tl);
		} finally {
			U = n;
		}
	}
}
async function td() {
	await Promise.resolve(), fr();
}
function W(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	ps?.add(e);
	var i = null, a = !1;
	if (H !== null && !dc && !(U !== null && U.f & 16384) && (mc === null || !mc.has(e))) {
		r = n && !(e.f & 512) && !!(H.f & 512);
		var o = H.deps;
		if (H.f & 2097152) e.rv < rl && (rl !== 1 && nl.push(e.rv), e.rv = il++, gc === null ? (o === null || o[e.rv - rl] !== e) && (gc = [e]) : gc.push(e)), a = !0;
		else {
			i = H;
			var s = H.edges;
			s !== null && gd.call(s, e) || (H.edges = s === null ? [e] : [...s, e]), hu(e, H);
		}
	}
	if (oc) {
		var c = rd(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = !(t & 32768) && u.edges === null;
		if (r && (u.f |= 512), !(t & 512) && !d) {
			var f = ll === 0;
			f && (ll = 1, dl = ar());
			try {
				F === null ? rn(u) : l = an(u);
			} finally {
				f && ml(), r && (on(u), nd(u));
			}
		} else F === null ? rn(u) : l = an(u);
		if (l !== void 0 && a) {
			var p = e.rv - rl, m = _c ??= Array(p + 1), h = m[p];
			h === void 0 ? m[p] = l.wv : h !== l.wv && (m[p] = -1);
		}
	} else F !== null && (l = F.get(e));
	if (i !== null && function(e, t, n) {
		var r = tu(e), i = r.deps;
		r.dv === null || i !== null && gd.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function nd(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) hu(t, e), t.f & 2 && !(t.f & 512) && (on(t), nd(t));
}
function rd(e) {
	var t = e.wv > sc ? void 0 : un?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (un ?? fn()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? F?.get(e), a = i === void 0 ? (e.f & E) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
	i ??= {
		v: e.v,
		wv: e.wv,
		e: (e.f & T) !== 0,
		assigned: (e.f & E) !== 0
	};
	for (var u = 0; c && u < l; u++) {
		var d = id(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (nn(e), r = lc, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function id(e) {
	return (rd(e) ?? F?.get(e) ?? e).wv;
}
function ad(e) {
	var t = dc;
	try {
		return dc = !0, e();
	} finally {
		dc = t;
	}
}
[.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")];
var od = ["touchstart", "touchmove"];
function sd(e) {
	return od.includes(e);
}
// node_modules/svelte/src/internal/client/dom/elements/events.js
var cd = Symbol("events"), ld = Symbol("propagation stopped at");
function G(e, t, n) {
	(t[cd] ??= {})[e] = n;
}
var ud = /* @__PURE__ */ new Map(), dd = null, fd = !1;
function pd(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[ld] === t)) {
		n || delete e[ld];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		dd = e, fd || (fd = !0, setTimeout(() => {
			fd = !1, dd = null;
		}));
		var c = 0, l = dd === e && e[cd];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[cd] = t;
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
			var f = H, p = U;
			fc(null), pc(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[cd]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[ld] = t);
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
				s = null, e[cd] = t, delete e.currentTarget, fc(f), pc(p);
			}
		}
	}
}
// node_modules/svelte/src/internal/client/dom/reconciler.js
var md = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
// node_modules/svelte/src/internal/client/dom/template.js
function hd(e, t) {
	var n = U;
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
		if (k) return hd(A, null), A;
		r === void 0 && (r = function(e) {
			var t, n = la("template");
			return n.innerHTML = (t = e.replaceAll("<!>", "<!---->"), md?.createHTML(t) ?? t), n.content;
		}(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ aa(r)));
		var t = function(e, t) {
			return document.importNode(e, t);
		}(r, !0);
		return n ? hd(/* @__PURE__ */ aa(t), ga(t)) : hd(t, t), t;
	};
}
function _d(e = "") {
	if (!k) {
		var t = function(e) {
			return document.createTextNode(e);
		}(e + "");
		return hd(t, t), t;
	}
	var n = A;
	return ma(n) === 3 ? pa(n) : (to(n, n = ra()), fe(n)), hd(n, n), n;
}
function ef() {
	if (k) return hd(A, null), A;
	var e = ua(), t = da(""), n = ia();
	return eo(e, t), eo(e, n), hd(t, n), e;
}
function K(e, t) {
	if (k) {
		var n = U;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = A), pe();
	} else e !== null && to(e, t);
}
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var tf = b | x, nf = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = k ? A : null;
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
			var t = U;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = U.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = es(() => {
			if (k) {
				let e = ge(this.#t);
				if (pe(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, tf), k && (this.#e = A);
	}
	#u() {
		var e = k;
		try {
			this.#a = ts(() => this.#r(this.#e));
		} catch (t) {
			e && le(!0), this.error(t);
		}
	}
	#d(e) {
		let t = ad(() => this.#n.failed), { reset: n, invoke_onerror: r } = this.#f(e);
		at(r), t && (this.#s = ts(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0, n && function(e) {
				throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
			}(), this.#s !== null && cs(this.#s, () => {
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
					fo(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (_ | y)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = ts(() => {
				this.#r(this.#e);
			}), dr.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = U, n = H, r = lt;
		pc(this.#i), fc(this.#i), ut(this.#i.ctx);
		try {
			return dr.ensure().with_view(e);
		} finally {
			pc(t), fc(n), ut(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		this.is_pending = !1, this.#o && cs(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (to(this.#e, this.#c), null);
	}
	queue_effects(e) {
		for (let t of this.#l) M(t, m), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function q(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[ie] ??= ro(e)) && (e[ie] = n, e.nodeValue = `${n}`);
}
function rf(e, t) {
	return function(e, t) {
		var n = ue;
		de(!1);
		try {
			return af(e, t);
		} finally {
			de(n);
		}
	}(e, t);
}
function af(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = function(e) {
		dr.ensure();
		let t = po(64 | x, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? cs(t, () => {
				os(t), n(void 0);
			}) : (os(t), n(void 0));
		});
	}(() => {
		var o = n ?? eo(t, ia());
		new nf(o, { pending: () => {} }, (t) => {
			dt({});
			var n = lt;
			if (a && (n.c = a), i && (r.$$events = i), k && hd(t, null), l = e(t, r) || pt(), k && (U.nodes.end = A, A === null || ma(A) !== 8 || ro(A) !== "]")) throw ce(), se;
			ft();
		}, s);
		var u = c ? null : function(e) {
			var t = /* @__PURE__ */ new Set(), n = (n) => {
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					if (gs !== null && i === "reset") for (let t of [e, Node.prototype.getRootNode.call(e)]) Node.prototype.addEventListener.call(t, i, gs, !0);
					else if (!t.has(i)) {
						t.add(i);
						var a = sd(i);
						for (let t of [e, document]) {
							var o = ud.get(t);
							o === void 0 && (o = /* @__PURE__ */ new Map(), ud.set(t, o));
							var s = o.get(i);
							s === void 0 ? (Node.prototype.addEventListener.call(t, i, pd, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
						}
					}
				}
			};
			return n(mv(ms)), hs.add(n), () => {
				for (var r of t) for (let t of [e, document]) {
					var i = ud.get(t), a = i.get(r);
					--a == 0 ? (Node.prototype.removeEventListener.call(t, r, pd), i.delete(r), i.size === 0 && ud.delete(t)) : i.set(r, a);
				}
				hs.delete(n);
			};
		}(t);
		return () => {
			if (u?.(), o !== n) {
				var e = _a(o);
				e && function(e, t) {
					return e.removeChild(t);
				}(e, o);
			}
		};
	});
	return of.set(l, u), l;
}
var of = /* @__PURE__ */ new WeakMap();
function sf(e, t) {
	let n = of.get(e);
	return n ? (of.delete(e), n(t)) : Promise.resolve();
}
// node_modules/svelte/src/internal/client/dom/blocks/branches.js
var cf = class {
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
			if (e && t.is_skipped(e)) M(e, m), this.#c(t);
			else {
				var n = this.#e.get(t), r = this.#t.get(n);
				if (r) us(r), this.#r.delete(n);
				else {
					var i = this.#n.get(n);
					i && (this.#t.set(n, i.effect), this.#n.delete(n), no(ga(i.fragment)), to(this.anchor, i.fragment), r = i.effect, r.f &= ~S, us(r));
				}
				this.#c(t);
				for (let [e, t] of this.#t) {
					if (e === n || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var n = ua();
							fs(t, n), t.f |= S, us(t), eo(n, ia()), this.#n.set(e, {
								effect: t,
								fragment: n
							});
						} else os(t);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !r ? (this.#r.add(e), cs(t, i, !1)) : i();
				}
			}
		}
	}
	#c = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (os(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = P, r = ca();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = ua(), a = ia();
				eo(i, a);
				var o = ts(() => t(a));
				o.f |= S, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, ts(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), k && (this.anchor = A), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			this.#o ??= this.#s.bind(this, U), n.oncommit(this.#o), n.ondiscard(this.#c);
		} else if (this.#s(null, n), n !== null && n.has_skipped_branches) {
			var s = this.#t.get(e);
			s !== void 0 && n.unskip_effect(s);
		}
	}
};
// node_modules/svelte/src/internal/client/dom/blocks/if.js
function J(e, t, n = !1) {
	var r;
	k && (r = A, pe());
	var i = new cf(e);
	function a(e, t) {
		if (k) {
			var n = ge(r);
			if (e !== parseInt(n.substring(1))) {
				var a = he();
				fe(a), i.anchor = a, le(!1), i.ensure(e, t), le(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	es(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? b : 0);
}
// node_modules/svelte/src/internal/shared/attributes.js
function lf(e) {
	return typeof e == "object" ? function(e) {
		var t = [], n = /* @__PURE__ */ new Map();
		function r(e) {
			var r = t.length;
			if (t.push(e), !uf.test(e)) {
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
				} else if (oe(e)) for (var s = 0; s < e.length; s++) a(e[s]);
				else if (typeof e == "object") for (var c in e) {
					var l = e[c];
					if (l && c) a(c);
					else if (l === !1) for (var u of c.split(uf)) {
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
var uf = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function df(e, t) {
	for (var n = 0; (n = e.indexOf(t, n)) >= 0;) {
		var r = n + t.length;
		if ((n === 0 || uf.test(e[n - 1])) && (r === e.length || uf.test(e[r]))) {
			if (r === e.length) return e.substring(0, n - 1);
			e = e.substring(0, n) + e.substring(r + 1);
		} else n = r;
	}
	return e;
}
function ff(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function pf(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function mf(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function hf(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? mf(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= S, fs(a, ua()), us(a), a !== e.effect.last && (op(e, a.prev, a.next), op(e, e.effect.last, a), op(e, a, null))) : os(t[i], n);
	}
}
function gf(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var _f = /* @__PURE__ */ new WeakMap(), ep = {};
function tp() {
	var e = _f.get(ht ?? ep);
	if (e) return e;
	var t = ia();
	return _f.set(ht ?? ep, t), t;
}
function np(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = k ? fe(/* @__PURE__ */ aa(c)) : eo(c, ia());
	}
	k && pe();
	var l = null, u = /* @__PURE__ */ en(() => {
		var e = n();
		return oe(e) ? e : e == null ? [] : mv(e);
	}), d = /* @__PURE__ */ new Map(), f = 0;
	function p(e) {
		if (!(g.effect.f & 16384)) {
			if (g.pending.delete(e), f === 1) return;
			var n = W(u);
			g.fallback = l, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = rp(e.effect.first), l, u = null, d, f = [], p = [], m, h, g, _;
				if (a) for (_ = 0; _ < o; _ += 1) m = t[_], h = i(m, _), (g = s.get(h).e).f & 268435456 || (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
				for (_ = 0; _ < o; _ += 1) {
					if (m = t[_], h = i(m, _), g = s.get(h).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(g), t.done.delete(g);
					if (g.f & 8192 && (us(g), a && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), g.f & 268435456) {
						if (g.f ^= S, a && g.nodes?.a?.unfix(), g === c) ap(g, null, n), us(g);
						else {
							var v = u ? u.next : c;
							g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), op(e, u, g), op(e, g, v), ap(g, v, n), us(g), u = g, f = [], p = [], c = rp(u.next);
							continue;
						}
					}
					if (g !== c) {
						if (l !== void 0 && l.has(g)) {
							if (f.length < p.length) {
								var y = p[0], b;
								u = y.prev;
								var x = f[0], C = f[f.length - 1];
								for (b = 0; b < f.length; b += 1) ap(f[b], y, n);
								for (b = 0; b < p.length; b += 1) l.delete(p[b]);
								op(e, x.prev, C.next), op(e, u, x), op(e, C, y), c = y, u = C, --_, f = [], p = [];
							} else l.delete(g), ap(g, c, n), op(e, g.prev, g.next), op(e, g, u === null ? e.effect.first : u.next), op(e, u, g), u = g;
							continue;
						}
						for (f = [], p = []; c !== null && c !== g;) (l ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = rp(c.next);
						if (c === null) continue;
					}
					g.f & 268435456 || f.push(g), u = g, c = rp(g.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (hf(e, mv(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var w = [];
					if (l !== void 0) for (g of l) g.f & 8192 || w.push(g);
					for (; c !== null;) !(c.f & 268443648) && c !== e.fallback && w.push(c), c = rp(c.next);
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
								cs(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											hf(e, mv(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
										}
									} else r.push(n);
								}, !1);
							}
							if (r.length === i) {
								var s = n !== null && e.pending.size === 0;
								if (s) {
									var c = n, l = _a(c);
									(function(e) {
										e.textContent = "";
									})(l), eo(l, c), e.items.clear();
								}
								hf(e, t, !s);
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
				a && at(() => {
					if (d !== void 0) for (g of d) g.nodes?.a?.apply();
				});
			}(g, n, o, t, r), l !== null && (n.length === 0 ? l.f & 268435456 ? (l.f ^= S, ap(l, null, o)) : us(l) : cs(l, () => {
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
				!(e ??= mf(g)).has(t) && !gf(g, t) && os(t);
			}
			t = n;
		}
	}
	var g = {
		effect: es(() => {
			var e = ++f === 1, c = W(u), h = c.length;
			let g = !1;
			k && ge(o) === "[!" != (h === 0) && (o = he(), fe(o), le(!1), g = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = P, y = ca() || !1, b = 0; b < h; b += 1) {
				k && ma(A) === 8 && ro(A) === "]" && (o = A, g = !0, le(!1));
				var x = c[b], C = r(x, b), w = e ? null : s.get(C);
				w ? (w.v && di(w.v, x), w.i && di(w.i, b), y && v.unskip_effect(w.e)) : (w = ip(s, e ? o : tp(), x, C, b, i, t, n), e || (w.e.f |= S), y && v.unskip_new_effect(w.e), s.set(C, w)), _.add(C);
			}
			if (h === 0 && a && !l && (e ? l = ts(() => a(o)) : (l = ts(() => a(tp())), l.f |= S, y && v.unskip_new_effect(l))), y && l !== null && (h === 0 ? v.unskip_effect(l) : v.skip_effect(l)), h > _.size && function(e) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}({
				a: "",
				b: "",
				value: ""
			}), k && h > 0 && fe(he()), !e || y) {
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
			g && le(!0), W(u);
		}),
		flags: t,
		items: s,
		pending: d,
		outrogroups: null,
		fallback: l
	};
	k && (o = A);
}
function rp(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function ip(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? si(n) : /* @__PURE__ */ ci(n, !1, !1) : null, l = o & 2 ? si(i) : null;
	return {
		v: c,
		i: l,
		e: ts(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function ap(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 268435456) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ oa(r);
		if (to(a, r), r === i) return;
		r = o;
	}
}
function op(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/svelte/src/internal/client/dom/css.js
function sp(e, t) {
	go(() => {
		e = U?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = la("style");
			e.id = t.hash, e.textContent = t.code, eo(r, e);
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/class.js
function Y(e, t, n, r, i, a) {
	var o = e[ne];
	if (k || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) for (var i of Object.keys(n)) n[i] ? r = r ? r + " " + i : i : r.length && (r = df(r, i));
			return r === "" ? null : r;
		}(n, r, a);
		k && s === io(e, "class") || (s == null ? ao(e, "class") : t ? e.className = s : fa(e, "class", s)), e[ne] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && lo(e, c, l);
	}
	return a;
}
// node_modules/svelte/src/internal/client/dom/elements/style.js
function cp(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? co(e, i) : so(e, i, a, r));
	}
}
function lp(e, t, n, r) {
	var i = e[re];
	if (k || i !== t) {
		var a = function(e, t) {
			if (t) {
				var n = "", r, i;
				if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
					e = String(e).trim();
					var a = !1, o = 0, s = [];
					r && s.push(...Object.keys(r).map(pf)), i && s.push(...Object.keys(i).map(pf));
					var c = 0, l = "", u = null;
					let t = e.length;
					for (var d = 0; d <= t; d++) {
						var f = e[d];
						if (a) a === f && (a = !1);
						else if (f === "/" && e[d + 1] === "*") {
							var p = e.indexOf("*/", d + 2);
							if (p === -1) break;
							l += e.slice(c, d), d = p + 1, c = d + 1;
						} else f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" ? o-- : o === 0 && (f === ":" && u === null ? u = pf((l + e.slice(c, d)).trim()) : (f === ";" || d === t) && (u !== null && !s.includes(u) && (l += e.slice(c, d), n += " " + l.trim() + ";"), c = d + 1, l = "", u = null));
					}
				}
				return r && (n += ff(r)), i && (n += ff(i, !0)), (n = n.trim()) === "" ? null : n;
			}
			return e == null ? null : String(e);
		}(t, r);
		k && a === io(e, "style") || (a == null ? ao(e, "style") : function(e, t) {
			e.style.cssText = t;
		}(e, a)), e[re] = t;
	} else r && (Array.isArray(r) ? (cp(e, n?.[0], r[0]), cp(e, n?.[1], r[1], "important")) : cp(e, n, r));
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function up(e, t) {
	t ? oo(e, "selected") || fa(e, "selected", "") : ao(e, "selected");
}
function dp(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!oe(t)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var r of e.options) r.selected = ic(t, mp(r));
	} else {
		for (r of e.options) if (_i(mp(r), t)) {
			e.size > 1 && !r.selected ? e.selectedIndex = r.index : r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function fp(e) {
	var t = new MutationObserver((t) => {
		t.every(hp) || ("__defaultValue" in e && function(e, t) {
			var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
			if (!r || oe(i)) {
				e.selectedIndex;
				for (var a of e.options) {
					var o = mp(a);
					up(a, r ? ic(i, o) : _i(o, n));
				}
			}
		}(e, !1), "__value" in e && dp(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), function(e) {
		let t = po(0, null);
		return M(t, 0), t.teardown = e, t;
	}(() => {
		t.disconnect();
	});
}
function pp(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	rc(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), mp);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && mp(o);
		}
		n(a), e.__value = a, P !== null && r.add(P);
	}), go(() => {
		var a = t();
		if (e === document.activeElement && r.has(gn)) {
			if (e.multiple && oe(a)) for (let e = 0; e < a.length; e++) a[e];
		} else {
			if (dp(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = mp(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function mp(e) {
	return "__value" in e ? e.__value : e.value;
}
function hp(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/svelte/src/internal/client/dom/elements/attributes.js
var gp = Symbol("is custom element"), _p = Symbol("is html"), em = e ? "link" : "LINK";
function X(e) {
	if (k) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, oo(e, "value")) {
					var n = e.value, r = /^(email|number|password|search|tel|text|url)$/.test(e.type);
					r && (e.value = n), Q(e, "value", null), r || (e.value = n);
				}
				if (oo(e, "checked")) {
					var i = e.checked;
					Q(e, "checked", null), e.checked = i;
				}
			}
		};
		e[ae] = n, at(n), tc();
	}
}
function Z(e, t, n) {
	var r = nm(e);
	t in r && r[t] === n || (r[t] = n, e[t] = n);
}
function tm(e, t) {
	var n = nm(e);
	n.value === (n.value = t ?? void 0) || ht == null && typeof t == "string" && e.value === t || function(e, t) {
		t == null && typeof e.value == "number" ? e.removeAttribute("value") : e.value = t ?? "";
	}(e, t);
}
function Q(e, t, n, r) {
	var i = nm(e);
	if (!(k && (i[t] = io(e, t), t === "src" || t === "srcset" || t === "href" && ha(e) === em))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? ao(e, t) : typeof n != "string" && function(e) {
			var t = io(e, "is"), n = t || ha(e), r = rm.get(n);
			if (r) return r;
			r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || rm.set(n, r);
			for (var i, a = e, s = Element.prototype; s !== a;) {
				for (var c in i = o(a)) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
				a = l(a);
			}
			return r;
		}(e).has(t) ? e[t] = n : (!k || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && fa(e, t, n));
	}
}
function nm(e) {
	return e[te] ??= {
		[gp]: ha(e).includes("-"),
		[_p]: ht == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var rm = /* @__PURE__ */ new Map();
// node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function $(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	rc(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = am(e) ? om(a) : a, n(a), P !== null && r.add(P), await td(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (k && e.defaultValue !== e.value || ad(t) == null && e.value) && (n(am(e) ? om(e.value) : e.value), P !== null && r.add(P)), _o(() => {
		var n = t();
		e === document.activeElement && r.has(gn) || am(e) && n === om(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function im(e, t, n = t) {
	rc(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (k && e.defaultChecked !== e.checked || ad(t) == null) && n(e.checked), _o(() => {
		e.checked = !!t();
	});
}
function am(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function om(e) {
	return e === "" ? null : +e;
}
// node_modules/svelte/src/internal/disclose-version.js
(function() {
	if (ea === void 0) {
		ea = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		ta = a(t, "firstChild").get, na = a(t, "nextSibling").get, u(e) && (e[ne] = void 0, e[te] = null, e[re] = void 0, e.__e = void 0), u(n) && (n[ie] = void 0);
	}
})(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// src/lib/api.ts
async function sm(e, t, n = {}, r) {
	return await e.network.json(`tools/${t}`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(n),
		signal: r
	});
}
function cm(e) {
	throw Error(`Unhandled JobPhase: ${String(e)}`);
}
function lm(e) {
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
		default: return cm(e);
	}
}
function um(e) {
	return e === "succeeded";
}
function dm(e) {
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
function fm(e) {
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
function pm(e) {
	return e == null || !Number.isFinite(e) || e < 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} GiB` : `${Math.round(e)} MiB`;
}
function mm(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = /* @__PURE__ */ new Date(e * 1e3);
	return Number.isNaN(t.getTime()) ? "—" : t.toISOString().replace("T", " ").slice(0, 16) + "Z";
}
function hm(e, t = "") {
	return Number.isFinite(e) ? `${e > 0 ? "+" : ""}${e.toFixed(1)}${t}` : "—";
}
function gm(e) {
	return e.split(/\r?\n|,/).map((e) => e.trim()).filter((e) => e.length > 0);
}
function _m(e) {
	return e instanceof Error ? e.message : String(e);
}
// src/lib/theme.ts
function eh(e) {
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
var th = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Benchmark tasks JSONL path <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), nh = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), rh = /* @__PURE__ */ n("<div class=\"span-2 svelte-17jdxoj\"><dt class=\"svelte-17jdxoj\">Time range</dt> <dd class=\"svelte-17jdxoj\"> </dd></div>"), ih = /* @__PURE__ */ n("<dl class=\"inspect-grid svelte-17jdxoj\"><div><dt class=\"svelte-17jdxoj\">Lines (valid / total)</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Synthesized / Multi-draft</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Turns with secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-17jdxoj\">File size</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <!></dl>"), ah = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">DPO JSONL path <input class=\"svelte-17jdxoj\"/></label>"), oh = /* @__PURE__ */ n("<div class=\"two-col svelte-17jdxoj\"><section class=\"panel svelte-17jdxoj\" aria-label=\"Inspect and prepare captures\"><h3 class=\"svelte-17jdxoj\">Inspect &amp; Prepare Captures</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Verification mode <select class=\"svelte-17jdxoj\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <!> <div class=\"field-row svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Dataset output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Secret policy <select class=\"svelte-17jdxoj\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn svelte-17jdxoj\">Inspect</button> <button type=\"button\" class=\"btn primary svelte-17jdxoj\">Prepare Dataset</button></div> <!></div></section> <section class=\"panel svelte-17jdxoj\" aria-label=\"Plan new distillation job\"><h3 class=\"svelte-17jdxoj\">Plan New Distillation Job</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Base model <input class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Recipe <select class=\"svelte-17jdxoj\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class=\"svelte-17jdxoj\">SFT JSONL path <input class=\"svelte-17jdxoj\"/></label> <!> <label class=\"svelte-17jdxoj\">Output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Export &amp; quantize GGUF after training</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn primary svelte-17jdxoj\">Plan Job</button></div></div></section></div>"), sh = {
	hash: "svelte-17jdxoj",
	code: ".two-col.svelte-17jdxoj {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-17jdxoj {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-17jdxoj h3:where(.svelte-17jdxoj) {font-size:1rem;margin:0;}.form.svelte-17jdxoj {display:grid;gap:10px;}.field-row.svelte-17jdxoj {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}.form.svelte-17jdxoj label:where(.svelte-17jdxoj) {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.form.svelte-17jdxoj label.chk:where(.svelte-17jdxoj) {align-items:center;display:flex;gap:8px;}input.svelte-17jdxoj,\n  select.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-17jdxoj:focus-visible,\n  select.svelte-17jdxoj:focus-visible,\n  .btn.svelte-17jdxoj:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-17jdxoj {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-17jdxoj {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-17jdxoj:disabled {cursor:not-allowed;opacity:0.5;}.inspect-grid.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(2, minmax(0, 1fr));margin:2px 0 0;padding:10px 12px;}.inspect-grid.svelte-17jdxoj dt:where(.svelte-17jdxoj) {color:var(--md-muted);font-size:0.78rem;}.inspect-grid.svelte-17jdxoj dd:where(.svelte-17jdxoj) {font-size:0.85rem;font-weight:600;margin:2px 0 0;}.span-2.svelte-17jdxoj {grid-column:1 / -1;}.warn-text.svelte-17jdxoj {color:var(--md-warn);}"
};
_s(["click"]);
// src/components/DistillWizardTab.svelte
var ch = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Benchmark tasks JSONL path (optional, defaults to fleet_sql_tasks.jsonl) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), lh = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), uh = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Base evaluation report JSON <input placeholder=\"staging/eval-base.json\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Evaluation tasks JSONL <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-1hxpfyd\"/></label></div>"), dh = /* @__PURE__ */ n("<label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Auto-serve candidate GGUF for Go/No-Go gate &amp; automatic slot promotion</span></label> <!>", 1), fh = /* @__PURE__ */ n("<section class=\"panel svelte-1hxpfyd\" aria-label=\"Distillation preview or launch report\"><div class=\"panel-hdr svelte-1hxpfyd\"><div class=\"title-row svelte-1hxpfyd\"><h3 class=\"svelte-1hxpfyd\">Distill Result</h3> <span> </span></div> <span class=\"muted svelte-1hxpfyd\">Recipe: <code> </code></span></div> <p class=\"muted svelte-1hxpfyd\"> </p> <dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Kept SFT Examples</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Kept DPO Pairs</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Recovered Drafts</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Blocked Eval Leaks</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Redacted / Dropped Secrets</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Capture Lines Read</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div></dl></section>"), ph = /* @__PURE__ */ n("<div class=\"span-2 svelte-1hxpfyd\"><dt class=\"svelte-1hxpfyd\">Timestamp Range</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div>"), mh = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Valid / Total Lines</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Synthesized / Multi-Draft</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Turns With Secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-1hxpfyd\">File Size</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <!></dl>"), hh = /* @__PURE__ */ n("<div class=\"subcard svelte-1hxpfyd\" aria-label=\"Capture prune result\"><div class=\"panel-hdr svelte-1hxpfyd\"><h4 class=\"svelte-1hxpfyd\">Prune Summary</h4> <span> </span></div> <dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Before → Kept</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Removed (Age)</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Removed (Secrets)</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div></dl></div>"), gh = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Kept Train / Val</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Redacted / Dropped</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Skipped Invalid</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div class=\"span-2 svelte-1hxpfyd\"><dt class=\"svelte-1hxpfyd\">train_sft.jsonl SHA-256</dt> <dd class=\"svelte-1hxpfyd\"><code> </code></dd></div></dl>"), _h = /* @__PURE__ */ n("<div class=\"stack svelte-1hxpfyd\"><div class=\"subtabs svelte-1hxpfyd\" role=\"tablist\" aria-label=\"Distillation and data tools\"><button type=\"button\" role=\"tab\">One-Shot Distill</button> <button type=\"button\" role=\"tab\">Capture Hygiene</button> <button type=\"button\" role=\"tab\">Dataset Ingest</button> <button type=\"button\" role=\"tab\">Manual Prepare &amp; Plan</button></div> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"One-shot distillation wizard\"><h3 class=\"svelte-1hxpfyd\">One-Shot Distillation Wizard</h3> <p class=\"muted svelte-1hxpfyd\">Prepare MoA captures, verify the minimum yield gate, and launch an isolated preemptible\n        training job (with optional dry-run preview before touching disk).</p> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Capture JSONL paths (one per line or comma-separated) <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1hxpfyd\"/></label> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Work directory <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Base model <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Recipe <select class=\"svelte-1hxpfyd\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label></div> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Verification mode <select class=\"svelte-1hxpfyd\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <label class=\"svelte-1hxpfyd\">Secret policy <select class=\"svelte-1hxpfyd\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label> <label class=\"svelte-1hxpfyd\">Min verified examples (yield gate) <input type=\"number\" min=\"1\" class=\"svelte-1hxpfyd\"/></label></div> <!> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Export &amp; quantize GGUF after training</span></label> <!> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\">Dry-Run Yield Preview</button> <button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Start Distillation</button></div></div></section> <!></div> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"Capture inspection and retention pruning\"><h3 class=\"svelte-1hxpfyd\">Capture Inspection &amp; Pruning</h3> <p class=\"muted svelte-1hxpfyd\">Inspect MoA capture logs for secret hits and draft density, then atomically prune old or\n        secret-bearing turns (always preview with Dry-Run first).</p> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1hxpfyd\"/></label> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Max age in days (optional) <input type=\"number\" min=\"1\" placeholder=\"30\" class=\"svelte-1hxpfyd\"/></label></div> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Drop turns matching credential/secret patterns</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Also treat email addresses as sensitive</span></label> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\">Inspect File</button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Preview Prune (Dry-Run)</button> <button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Apply Prune</button></div></div> <!> <!></section></div> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"Ingest consented dataset\"><h3 class=\"svelte-1hxpfyd\">Ingest Consented External Dataset</h3> <p class=\"muted svelte-1hxpfyd\">Normalize consented <code>chat</code>, <code>tools</code>, <code>completions</code>, or <code>text</code> JSONL files into secret-scrubbed <code>train_sft.jsonl</code> with split\n        SHA-256 provenance.</p> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Input JSONL paths (one per line or comma-separated) <input placeholder=\"/path/to/consented-chat.jsonl\" class=\"svelte-1hxpfyd\"/></label> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Output directory <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Input format <select class=\"svelte-1hxpfyd\"><option>auto (detect per line)</option><option>chat (messages[])</option><option>tools (messages[] + tools[])</option><option>completions (prompt + completion)</option><option>text (raw document)</option></select></label> <label class=\"svelte-1hxpfyd\">Secret policy <select class=\"svelte-1hxpfyd\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Validation JSONL path (optional) <input placeholder=\"/path/to/val.jsonl\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Test JSONL path (optional, hashed only) <input placeholder=\"/path/to/test.jsonl\" class=\"svelte-1hxpfyd\"/></label></div> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Also scrub or drop email addresses</span></label> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Ingest Dataset</button></div></div> <!></section></div> <div><!></div></div>"), eg = {
	hash: "svelte-1hxpfyd",
	code: ".stack.svelte-1hxpfyd {display:grid;gap:14px;}.subtabs.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.subtab.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.subtab.active.svelte-1hxpfyd {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.panel.svelte-1hxpfyd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}.panel.svelte-1hxpfyd h3:where(.svelte-1hxpfyd),\n  .subcard.svelte-1hxpfyd h4:where(.svelte-1hxpfyd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1hxpfyd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1hxpfyd {display:grid;gap:10px;}.field-row.svelte-1hxpfyd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hxpfyd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}input.svelte-1hxpfyd,\n  select.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hxpfyd:focus-visible,\n  select.svelte-1hxpfyd:focus-visible,\n  .btn.svelte-1hxpfyd:focus-visible,\n  .subtab.svelte-1hxpfyd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hxpfyd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hxpfyd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hxpfyd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hxpfyd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1hxpfyd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.subcard.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.metric-grid.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1hxpfyd dt:where(.svelte-1hxpfyd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1hxpfyd dd:where(.svelte-1hxpfyd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-1hxpfyd {grid-column:1 / -1;}.warn-text.svelte-1hxpfyd {color:var(--md-warn);}"
};
_s(["click"]);
// src/components/EvaluateGateTab.svelte
var tg = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-91ll7b\">Use as Base</button> <button type=\"button\" class=\"btn svelte-91ll7b\">Use as Tuned</button>", 1), ng = /* @__PURE__ */ n("<span class=\"muted svelte-91ll7b\"> </span>"), rg = /* @__PURE__ */ n("<div class=\"seg win svelte-91ll7b\"></div>"), ig = /* @__PURE__ */ n("<div class=\"seg tie svelte-91ll7b\"></div>"), ag = /* @__PURE__ */ n("<div class=\"seg loss svelte-91ll7b\"></div>"), og = /* @__PURE__ */ n("<div class=\"wlt-box svelte-91ll7b\"><div class=\"panel-hdr svelte-91ll7b\"><span class=\"k svelte-91ll7b\">Paired Eval Win / Loss / Tie</span> <span class=\"muted svelte-91ll7b\"> </span></div> <div class=\"wlt-bar svelte-91ll7b\"><!> <!> <!></div></div>"), sg = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><span> </span></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"><!></td></tr>"), cg = /* @__PURE__ */ n("<div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Slice</th><th class=\"svelte-91ll7b\">Status</th><th class=\"svelte-91ll7b\">Count</th><th class=\"svelte-91ll7b\">Strict Pass Δ</th><th class=\"svelte-91ll7b\">Reasoning Δ</th><th class=\"svelte-91ll7b\">Grounding Δ</th><th class=\"svelte-91ll7b\">W / L / T</th></tr></thead><tbody></tbody></table></div>"), lg = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Comparison verdict\"><div class=\"panel-hdr svelte-91ll7b\"><div class=\"title-row svelte-91ll7b\"><h3 class=\"svelte-91ll7b\">Gate Verdict</h3> <span> </span></div> <!></div> <div class=\"gate-pills svelte-91ll7b\" aria-label=\"Individual gate checks\"><span> </span> <span> </span> <span> </span> <span> </span> <span> </span></div> <dl class=\"delta-grid svelte-91ll7b\"><div><dt class=\"svelte-91ll7b\">Eval Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Reasoning Δ (/60)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Style Δ (/40)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Control Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Grounding Violation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Router Escalation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div></dl> <!> <!></section>"), ug = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td></tr>"), dg = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Live grading summary\"><h3 class=\"svelte-91ll7b\">Live Grade Summary</h3> <div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Split</th><th class=\"svelte-91ll7b\">Tasks</th><th class=\"svelte-91ll7b\">Strict Pass</th><th class=\"svelte-91ll7b\">Mean Score</th><th class=\"svelte-91ll7b\">Reasoning /60</th><th class=\"svelte-91ll7b\">Style /40</th><th class=\"svelte-91ll7b\">Grounding</th><th class=\"svelte-91ll7b\">Latency p50 / p95</th></tr></thead><tbody></tbody></table></div></section>"), fg = /* @__PURE__ */ n("<div class=\"stack svelte-91ll7b\"><div class=\"two-col svelte-91ll7b\"><section class=\"panel svelte-91ll7b\" aria-label=\"Go/No-Go report comparison\"><h3 class=\"svelte-91ll7b\">Go/No-Go Gate Comparison</h3> <p class=\"muted svelte-91ll7b\">Compare Base vs. Tuned evaluation JSON reports against pre-registered reasoning, strict\n        pass, control non-regression, grounding, and per-slice gates.</p> <div class=\"form svelte-91ll7b\"><label class=\"svelte-91ll7b\">Base report JSON path <input placeholder=\"staging/eval-base.json\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Tuned report JSON path <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Min slice count (optional, default 6) <input type=\"number\" min=\"1\" placeholder=\"6\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Compare Reports</button></div></div></section> <section class=\"panel svelte-91ll7b\" aria-label=\"Live endpoint grader\"><h3 class=\"svelte-91ll7b\">Live Endpoint Grader</h3> <p class=\"muted svelte-91ll7b\">Grade any local OpenAI-compatible <code>/v1</code> endpoint on benchmark splits and save a\n        reproducible evaluation report.</p> <div class=\"form svelte-91ll7b\"><div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Endpoint base URL <input placeholder=\"http://127.0.0.1:9337/v1\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Model ID <input placeholder=\"Qwen3-4B-Q4_K_M\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Benchmark tasks JSONL path <input class=\"svelte-91ll7b\"/></label> <div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Output report JSON path <input class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Splits <input placeholder=\"eval,control\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Local GGUF path (optional, binds model SHA-256) <input placeholder=\"staging/export/model-Q4_K_M.gguf\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Run Live Grade</button> <!></div></div></section></div> <!> <!></div>"), pg = {
	hash: "svelte-91ll7b",
	code: ".stack.svelte-91ll7b {display:grid;gap:14px;}.two-col.svelte-91ll7b {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-91ll7b {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-91ll7b {align-items:center;display:flex;gap:10px;}.panel.svelte-91ll7b h3:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-91ll7b {color:var(--md-muted);font-size:0.85rem;margin:0;}.k.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.form.svelte-91ll7b {display:grid;gap:10px;}.field-row.svelte-91ll7b {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}label.svelte-91ll7b {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-91ll7b:focus-visible,\n  .btn.svelte-91ll7b:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-91ll7b,\n  .gate-pills.svelte-91ll7b {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-91ll7b:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-91ll7b {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-91ll7b {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-91ll7b {border-color:var(--md-bad);color:var(--md-bad);}.delta-grid.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px 14px;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));margin:0;padding:12px;}.delta-grid.svelte-91ll7b dt:where(.svelte-91ll7b) {color:var(--md-muted);font-size:0.78rem;}.delta-grid.svelte-91ll7b dd:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:2px 0 0;}.wlt-box.svelte-91ll7b {display:grid;gap:6px;}.wlt-bar.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:flex;height:10px;overflow:hidden;}.seg.win.svelte-91ll7b {background:var(--md-good);}.seg.tie.svelte-91ll7b {background:var(--md-border);}.seg.loss.svelte-91ll7b {background:var(--md-bad);}.table-wrap.svelte-91ll7b {overflow-x:auto;}table.svelte-91ll7b {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-91ll7b,\n  td.svelte-91ll7b {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;}th.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}"
};
_s(["click"]);
// src/components/LossSparkline.svelte
var mg = /* @__PURE__ */ n("<div class=\"spark-wrap svelte-1p7ogni\"><div class=\"spark-meta svelte-1p7ogni\"><span class=\"k svelte-1p7ogni\"> </span> <span class=\"nums svelte-1p7ogni\"> <strong class=\"svelte-1p7ogni\"> </strong> </span></div> <svg class=\"spark svelte-1p7ogni\" preserveAspectRatio=\"none\" role=\"img\"><polyline fill=\"none\" stroke=\"var(--md-accent)\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\"></polyline></svg></div>"), hg = {
	hash: "svelte-1p7ogni",
	code: ".spark-wrap.svelte-1p7ogni {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:6px;padding:10px 12px;}.spark-meta.svelte-1p7ogni {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.k.svelte-1p7ogni {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.nums.svelte-1p7ogni {color:var(--md-muted);font-size:0.85rem;}.nums.svelte-1p7ogni strong:where(.svelte-1p7ogni) {color:var(--md-fg);font-weight:600;}.spark.svelte-1p7ogni {display:block;height:56px;width:100%;}"
}, 
// src/components/JobsTab.svelte
gg = (e, t = f, n = f) => {
	var r = r_(), i = sa(r), a = (e) => {
		var r = _g(), i = R(r);
		Q(i, "aria-valuemin", 0), Q(i, "aria-valuemax", 100);
		var a = z(i), o = B(i, 2), s = R(o), c = B(s), l = (e) => {
			var n = _d();
			V(() => q(n, `(${t().progress.completed ?? ""}/${t().progress.total ?? ""})`)), K(e, n);
		};
		J(c, (e) => {
			t().progress?.completed != null && t().progress?.total != null && e(l);
		}), j(o), j(r), V(() => {
			Q(i, "aria-label", `${t().id ?? ""} progress`), Q(i, "aria-valuenow", n()), lp(a, `width: ${n() ?? ""}%`), q(s, `${t().progress?.stage ?? ""} ${n() ?? ""}% `);
		}), K(e, r);
	}, o = (e) => {
		var n = e_(), r = z(n, !0);
		V(() => q(r, t().progress.stage)), K(e, n);
	}, s = (e) => {
		K(e, t_());
	};
	J(i, (e) => {
		n() === null ? t().progress?.stage ? e(o, 1) : e(s, -1) : e(a);
	});
	var c = B(i, 2), l = (e) => {
		var n = n_(), r = R(n), i = (e) => {
			var n = _d();
			V((e) => q(n, `loss ${e ?? ""}`), [() => t().progress.loss.toFixed(4)]), K(e, n);
		};
		J(r, (e) => {
			t().progress?.loss != null && e(i);
		});
		var a = B(r, 2), o = (e) => {
			K(e, _d("·"));
		};
		J(a, (e) => {
			t().progress?.loss != null && t().progress?.message && e(o);
		});
		var s = B(a, 2), c = (e) => {
			var n = _d();
			V(() => q(n, t().progress.message)), K(e, n);
		};
		J(s, (e) => {
			t().progress?.message && e(c);
		}), j(n), K(e, n);
	};
	J(c, (e) => {
		(t().progress?.loss != null || t().progress?.message) && e(l);
	}), K(e, r);
}, _g = /* @__PURE__ */ n("<div class=\"prog svelte-66ywof\"><div class=\"bar svelte-66ywof\" role=\"progressbar\"><div class=\"fill svelte-66ywof\"></div></div> <span> <!></span></div>"), e_ = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\"> </span>"), t_ = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\">—</span>"), n_ = /* @__PURE__ */ n("<div class=\"muted svelte-66ywof\"><!> <!> <!></div>"), r_ = /* @__PURE__ */ n("<!> <!>", 1), i_ = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">Loading distillation jobs…</p>"), a_ = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">No distillation jobs yet. Use <strong>Distill &amp; Data</strong> or run <code>mesh-distill distill</code>.</p>"), o_ = /* @__PURE__ */ n("<div class=\"detail svelte-66ywof\"> </div>"), s_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-66ywof\"> </button>"), c_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\"> </button>"), l_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-66ywof\"> </button> <button type=\"button\" class=\"btn svelte-66ywof\">Keep</button>", 1), u_ = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\">Delete</button>"), d_ = /* @__PURE__ */ n("<tr><td class=\"svelte-66ywof\"><button type=\"button\" class=\"link svelte-66ywof\"> </button> <!> <!></td><td class=\"svelte-66ywof\"><div> </div> <div class=\"muted svelte-66ywof\"> </div></td><td class=\"svelte-66ywof\"><span> </span></td><td class=\"svelte-66ywof\"><!></td><td class=\"row-actions svelte-66ywof\"><!> <!> <!> <button type=\"button\" class=\"btn svelte-66ywof\"> </button> <!></td></tr>"), f_ = /* @__PURE__ */ n("<div class=\"table-wrap svelte-66ywof\"><table class=\"svelte-66ywof\"><thead><tr><th class=\"svelte-66ywof\">Job</th><th class=\"svelte-66ywof\">Model &amp; Recipe</th><th class=\"svelte-66ywof\">Phase</th><th class=\"svelte-66ywof\">Progress</th><th class=\"svelte-66ywof\">Actions</th></tr></thead><tbody></tbody></table></div>"), p_ = /* @__PURE__ */ n("· GGUF: <code> </code>", 1), m_ = /* @__PURE__ */ n("<li> </li>"), h_ = /* @__PURE__ */ n("<li class=\"step current svelte-66ywof\"> </li>"), g_ = /* @__PURE__ */ n("<div class=\"subcard svelte-66ywof\"><h4 class=\"svelte-66ywof\">Promote Job with Go/No-Go Reports</h4> <p class=\"muted svelte-66ywof\">Provide Base and Tuned evaluation report JSON paths to run Go/No-Go verification and\n          atomically promote this job's exported GGUF into the active slot.</p> <div class=\"inline-form svelte-66ywof\"><label class=\"svelte-66ywof\">Base report JSON (optional) <input placeholder=\"staging/eval-base.json\" class=\"svelte-66ywof\"/></label> <label class=\"svelte-66ywof\">Tuned report JSON (optional) <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-66ywof\"/></label> <label class=\"svelte-66ywof\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-66ywof\"/></label></div> <div class=\"row-actions svelte-66ywof\"><button type=\"button\" class=\"btn primary svelte-66ywof\">Verify &amp; Promote Job</button></div></div>"), __ = /* @__PURE__ */ n("· Gate: <strong> </strong>", 1), e1 = /* @__PURE__ */ n("<li class=\"svelte-66ywof\"><span> </span> <strong> </strong> <span class=\"muted svelte-66ywof\"> </span></li>"), t1 = /* @__PURE__ */ n("<p class=\"err-line svelte-66ywof\"> </p>"), n1 = /* @__PURE__ */ n("<div class=\"err-list svelte-66ywof\"></div>"), r1 = /* @__PURE__ */ n("<div class=\"subcard svelte-66ywof\" aria-label=\"Bundle verification result\"><div class=\"panel-hdr svelte-66ywof\"><h4 class=\"svelte-66ywof\">Bundle Integrity</h4> <span> </span></div> <p class=\"muted svelte-66ywof\">Manifest: <code> </code> <!></p> <ul class=\"checks svelte-66ywof\"></ul> <!></div>"), i1 = /* @__PURE__ */ n("<pre class=\"logs svelte-66ywof\"> </pre>"), a1 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\"> </p>"), o1 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">No worker log lines recorded yet.</p>"), s1 = /* @__PURE__ */ n("<h4 class=\"svelte-66ywof\">Eval Server Log</h4> <pre class=\"logs svelte-66ywof\"> </pre>", 1), c1 = /* @__PURE__ */ n("<section class=\"panel svelte-66ywof\"><div class=\"panel-hdr svelte-66ywof\"><div><h3 class=\"svelte-66ywof\"> </h3> <p class=\"muted svelte-66ywof\">Output: <code> </code> <!></p></div> <div class=\"row-actions svelte-66ywof\"><button type=\"button\" class=\"btn svelte-66ywof\">Verify Bundle</button> <!> <button type=\"button\" class=\"btn svelte-66ywof\">Close</button></div></div> <ol class=\"stepper svelte-66ywof\" aria-label=\"Job lifecycle stages\"><!> <!></ol> <!> <!> <!> <div class=\"log-controls svelte-66ywof\"><label class=\"filter-label svelte-66ywof\">Filter logs <input type=\"search\" placeholder=\"Search worker or eval logs…\" class=\"svelte-66ywof\"/></label> <label class=\"tail-label svelte-66ywof\">Tail lines <select class=\"svelte-66ywof\"><option>80 lines</option><option>200 lines</option><option>500 lines</option></select></label></div> <!> <!></section>"), l1 = /* @__PURE__ */ n("<section class=\"panel svelte-66ywof\" aria-label=\"Distillation jobs\"><!></section> <!>", 1), u1 = {
	hash: "svelte-66ywof",
	code: ".panel.svelte-66ywof {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-66ywof {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel-hdr.svelte-66ywof h3:where(.svelte-66ywof),\n  .panel.svelte-66ywof h4:where(.svelte-66ywof) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-66ywof,\n  .detail.svelte-66ywof {color:var(--md-muted);font-size:0.85rem;margin:0;}.detail.svelte-66ywof {font-size:0.78rem;margin-top:2px;}.table-wrap.svelte-66ywof {overflow-x:auto;}table.svelte-66ywof {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-66ywof,\n  td.svelte-66ywof {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;vertical-align:top;}th.svelte-66ywof {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}tr.selected.svelte-66ywof {background:var(--md-panel);}.link.svelte-66ywof {background:none;border:none;border-radius:var(--md-radius);color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.link.svelte-66ywof:focus-visible,\n  .btn.svelte-66ywof:focus-visible,\n  input.svelte-66ywof:focus-visible,\n  select.svelte-66ywof:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-66ywof:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-66ywof {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-66ywof {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.prog.svelte-66ywof {display:grid;font-size:0.78rem;gap:4px;min-width:140px;}.bar.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-66ywof {background:var(--md-accent);height:100%;}.row-actions.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;}.stepper.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;}.step.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.step.done.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.step.current.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.subcard.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.inline-form.svelte-66ywof {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));}.log-controls.svelte-66ywof {display:flex;flex-wrap:wrap;gap:10px;}.filter-label.svelte-66ywof {flex:1;min-width:220px;}.tail-label.svelte-66ywof {min-width:130px;}label.svelte-66ywof {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-66ywof,\n  select.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}.checks.svelte-66ywof {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.checks.svelte-66ywof li:where(.svelte-66ywof) {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:8px;}.err-list.svelte-66ywof {display:grid;gap:4px;}.err-line.svelte-66ywof {color:var(--md-bad);font-size:0.85rem;margin:0;}.logs.svelte-66ywof {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;max-height:280px;overflow:auto;padding:10px 12px;white-space:pre-wrap;}"
};
_s(["click", "change"]);
// src/components/ModelSlotTab.svelte
var d1 = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\"><code> </code></p>"), f1 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hqtlak\">Rollback to Previous</button>"), p1 = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Present</span>"), m1 = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Missing on Disk</span>"), h1 = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Verified</span>"), g1 = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Digest Mismatch</span>"), _1 = /* @__PURE__ */ n("<span class=\"pill svelte-1hqtlak\">Unchecked</span>"), e0 = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">(file not on disk)</span>"), t0 = /* @__PURE__ */ n("<code> </code> <!>", 1), n0 = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">None recorded</span>"), r0 = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Active GGUF</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Size</dt> <dd class=\"svelte-1hqtlak\"> </dd> <dt class=\"svelte-1hqtlak\">SHA-256</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Rollback Target</dt> <dd class=\"svelte-1hqtlak\"><!></dd></dl>"), i0 = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\">No promoted model in <code> </code> yet. Promote a verified\n        job that passes the Go/No-Go gate to activate it here.</p>"), a0 = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Fused SafeTensors</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">BF16 GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">Quantized GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd></dl> <pre class=\"cmd svelte-1hqtlak\"> </pre>", 1), o0 = /* @__PURE__ */ n("<div class=\"stack svelte-1hqtlak\"><section class=\"panel svelte-1hqtlak\" aria-label=\"Promoted model slot\"><div class=\"panel-hdr svelte-1hqtlak\"><div><h3 class=\"svelte-1hqtlak\">Promoted Model Slot</h3> <!></div> <!></div> <!></section> <section class=\"panel svelte-1hqtlak\" aria-label=\"GGUF export plan preview\"><h3 class=\"svelte-1hqtlak\">GGUF Export Plan Preview</h3> <p class=\"muted svelte-1hqtlak\">Inspect the exact SafeTensors → BF16 GGUF → quantized GGUF paths and commands without\n      modifying disk.</p> <div class=\"field-row svelte-1hqtlak\"><label class=\"svelte-1hqtlak\">Base model <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Adapter directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Work directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Quant type <input placeholder=\"Q4_K_M\" class=\"svelte-1hqtlak\"/></label></div> <div class=\"row-actions svelte-1hqtlak\"><button type=\"button\" class=\"btn primary svelte-1hqtlak\">Preview Export Plan</button></div> <!></section></div>"), s0 = {
	hash: "svelte-1hqtlak",
	code: ".stack.svelte-1hqtlak {display:grid;gap:14px;}.panel.svelte-1hqtlak {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hqtlak {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel.svelte-1hqtlak h3:where(.svelte-1hqtlak) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-1hqtlak {color:var(--md-muted);font-size:0.85rem;margin:0;}.kv.svelte-1hqtlak {display:grid;gap:10px 16px;grid-template-columns:minmax(130px, auto) 1fr;margin:0;}.kv.svelte-1hqtlak dt:where(.svelte-1hqtlak) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1hqtlak dd:where(.svelte-1hqtlak) {font-size:0.9rem;margin:0;word-break:break-all;}.inline-meta.svelte-1hqtlak,\n  .row-actions.svelte-1hqtlak {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.field-row.svelte-1hqtlak {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hqtlak {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hqtlak:focus-visible,\n  .btn.svelte-1hqtlak:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hqtlak {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hqtlak:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hqtlak {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hqtlak {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-1hqtlak {border-color:var(--md-bad);color:var(--md-bad);}.cmd.svelte-1hqtlak {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;white-space:pre-wrap;}"
};
_s(["click"]);
// src/components/SetupChecklist.svelte
var c0 = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\">Enable idle-GPU inference observation</strong> <p class=\"svelte-jm17rt\">In <code>~/.mesh-llm/config.toml</code>, add or update <code></code> under your existing <code>[[plugin]]</code> entry for <code> </code> (or add the full stanza below if none exists), then restart:</p> <pre class=\"snippet svelte-jm17rt\"> </pre></div> <div class=\"btn-group svelte-jm17rt\"><button type=\"button\" class=\"btn svelte-jm17rt\">Copy Line</button> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Stanza</button></div></div>"), l0 = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\">Install isolated Python training worker</strong> <p class=\"svelte-jm17rt\">Missing packages: <code> </code>.\n              Bootstrap the managed worker venv with:</p> <pre class=\"snippet svelte-jm17rt\"></pre></div> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Command</button></div>"), u0 = /* @__PURE__ */ n("<section class=\"checklist svelte-jm17rt\" aria-label=\"Setup checklist\"><div class=\"checklist-hdr svelte-jm17rt\"><h3 class=\"svelte-jm17rt\">Setup Checklist</h3> <span class=\"sub svelte-jm17rt\">Complete these items before starting local GPU training.</span></div> <div class=\"items svelte-jm17rt\"><!> <!></div></section>"), d0 = {
	hash: "svelte-jm17rt",
	code: ".checklist.svelte-jm17rt {background:var(--md-panel-strong);border:1px solid var(--md-warn);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.checklist-hdr.svelte-jm17rt {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px 12px;}.checklist-hdr.svelte-jm17rt h3:where(.svelte-jm17rt) {color:var(--md-warn);font-size:1rem;font-weight:600;margin:0;}.sub.svelte-jm17rt {color:var(--md-muted);font-size:0.85rem;}.items.svelte-jm17rt {display:grid;gap:12px;}.item.svelte-jm17rt {align-items:flex-start;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-top:12px;}.item-body.svelte-jm17rt {display:grid;flex:1;gap:6px;min-width:240px;}.item-body.svelte-jm17rt strong:where(.svelte-jm17rt) {font-size:0.9rem;}.item-body.svelte-jm17rt p:where(.svelte-jm17rt) {color:var(--md-muted);font-size:0.85rem;margin:0;}.snippet.svelte-jm17rt {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;}.btn-group.svelte-jm17rt {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-jm17rt {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-jm17rt:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
_s(["click"]);
// src/components/StatusCards.svelte
var f0 = /* @__PURE__ */ n("<span> </span>"), p0 = /* @__PURE__ */ n("· Job: <code class=\"svelte-197eovd\"> </code>", 1), m0 = /* @__PURE__ */ n(" <!>", 1), h0 = /* @__PURE__ */ n(" <!> <!> <!> <!>", 1), g0 = /* @__PURE__ */ n("<!> <!>", 1), _0 = /* @__PURE__ */ n("<section class=\"stats svelte-197eovd\" aria-label=\"System overview\"><div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Supervisor</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Compute &amp; Storage</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Toolchain &amp; Worker</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div></section>"), ev = {
	hash: "svelte-197eovd",
	code: ".stats.svelte-197eovd {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.stat.svelte-197eovd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-197eovd {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.v.svelte-197eovd {font-size:1rem;font-weight:600;}.hint.svelte-197eovd {color:var(--md-muted);font-size:0.85rem;line-height:1.4;}code.svelte-197eovd {color:var(--md-fg);font-size:0.85rem;}.pill.svelte-197eovd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-197eovd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-197eovd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-197eovd {border-color:var(--md-bad);color:var(--md-bad);}"
}, 
// src/DistillPage.svelte
tv = /* @__PURE__ */ n("<span class=\"ver svelte-1qah6rb\"> </span>"), nv = /* @__PURE__ */ n("<span> </span>"), rv = /* @__PURE__ */ n("<div><div class=\"alert-body svelte-1qah6rb\"><strong> </strong> <!></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Dismiss</button></div>"), iv = /* @__PURE__ */ n("<div class=\"shell svelte-1qah6rb\"><header class=\"page-hdr svelte-1qah6rb\"><div><div class=\"title-row svelte-1qah6rb\"><h2 class=\"svelte-1qah6rb\"> </h2> <!></div> <p class=\"sub svelte-1qah6rb\">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Refresh</button></header> <!> <!> <nav class=\"tabs svelte-1qah6rb\" aria-label=\"Distillation views\"><button type=\"button\"> </button> <button type=\"button\">Evaluate &amp; Gate</button> <button type=\"button\">Distill &amp; Data</button> <button type=\"button\">Model Slot</button></nav> <!> <!> <div><!></div> <div><!></div> <div><!></div></div>"), av = {
	hash: "svelte-1qah6rb",
	code: ".shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;width:100%;}.page-hdr.svelte-1qah6rb {align-items:flex-start;border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-bottom:12px;}.title-row.svelte-1qah6rb {align-items:center;display:flex;gap:8px;}.page-hdr.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:600;margin:0;}.ver.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.sub.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;margin:4px 0 0;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;padding-bottom:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.9rem;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.tab.svelte-1qah6rb:focus-visible,\n  .btn.svelte-1qah6rb:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.alert.svelte-1qah6rb {align-items:flex-start;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);display:flex;flex-wrap:wrap;font-size:0.85rem;gap:10px;justify-content:space-between;padding:10px 12px;}.alert-body.svelte-1qah6rb {display:grid;gap:2px;min-width:0;}.alert.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.alert.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.alert.bad.svelte-1qah6rb {border-color:var(--md-bad);color:var(--md-bad);}"
};
function ov(e, t) {
	dt(t, !0), sp(e, av);
	let n = /* @__PURE__ */ I("jobs"), r = /* @__PURE__ */ I(!0), i = /* @__PURE__ */ I(null), a = /* @__PURE__ */ I(null), o = /* @__PURE__ */ I(null), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(null), l = /* @__PURE__ */ I([]), u = /* @__PURE__ */ I(null), d = /* @__PURE__ */ I(null), f = /* @__PURE__ */ I(null), m = /* @__PURE__ */ I(80), h = /* @__PURE__ */ I(null), g = /* @__PURE__ */ I(null), _ = /* @__PURE__ */ I(null), v = /* @__PURE__ */ I(null), y = /* @__PURE__ */ I(null), b = /* @__PURE__ */ I(null), x = /* @__PURE__ */ I(null), S = /* @__PURE__ */ I(null), C = !0, w = null;
	async function T(e = !1, n = !1) {
		if (n && w !== null) return;
		w?.abort();
		let a = new AbortController();
		w = a;
		try {
			let n = [
				sm(t.host, "status", {}, a.signal),
				sm(t.host, "list_jobs", {}, a.signal),
				sm(t.host, "slot_status", {}, a.signal)
			];
			e && n.push(sm(t.host, "check", {}, a.signal));
			let [r, o, p, h] = await Promise.all(n);
			if (!C || a.signal.aborted) return;
			if (L(s, r), L(l, (o.jobs ?? []).slice()), L(u, p), h && L(c, h), W(d)) {
				let e = await sm(t.host, "job_logs", {
					job_id: W(d),
					lines: W(m)
				}, a.signal);
				if (!C || a.signal.aborted) return;
				L(f, e);
			}
			W(i)?.title === "Refresh failed" && L(i, null);
		} catch (e) {
			if (a.signal.aborted || !C) return;
			L(i, {
				tone: "bad",
				title: "Refresh failed",
				detail: _m(e)
			});
		} finally {
			w === a && (w = null), C && !a.signal.aborted && L(r, !1);
		}
	}
	function E(e, n, r) {
		L(i, {
			tone: e,
			title: n,
			detail: r
		}), t.host.notifications.show({
			title: n,
			description: r,
			tone: e === "good" ? "success" : e === "bad" ? "error" : "warning"
		});
	}
	async function D(e, t, n = null) {
		L(a, hi(e)), L(o, hi(n)), L(i, null);
		try {
			return await t(), await T(!1, !1), !0;
		} catch (t) {
			let n = _m(t);
			return E("bad", `${e} failed`, n), !1;
		} finally {
			L(a, null), L(o, null);
		}
	}
	async function ee(e, n) {
		try {
			L(f, await sm(t.host, "job_logs", {
				job_id: e,
				lines: n
			}));
		} catch (e) {
			L(f, null), L(i, {
				tone: "bad",
				title: "Failed loading logs",
				detail: _m(e)
			});
		}
	}
	async function te(e) {
		W(d) === e ? (L(d, null), L(f, null)) : (L(d, hi(e)), await ee(e, W(m)));
	}
	function ne(e) {
		L(m, hi(e)), W(d) && ee(W(d), e);
	}
	function re(e) {
		D("Run job", async () => {
			await sm(t.host, "run_job", { job_id: e }), E("good", "Training started", e);
		}, e);
	}
	function ie(e) {
		D("Cancel job", async () => {
			await sm(t.host, "cancel_job", { job_id: e }), E("warn", "Job cancelled", e);
		}, e);
	}
	function ae(e) {
		D("Promote job", async () => {
			await sm(t.host, "promote_job", e), E("good", "Model promoted", e.job_id);
		}, e.job_id);
	}
	function oe(e) {
		D("Delete job", async () => {
			await sm(t.host, "delete_job", { job_id: e }), W(d) === e && (L(d, null), L(f, null)), E("good", "Job deleted", `${e} removed from job list (artifacts on disk kept)`);
		}, e);
	}
	function se(e) {
		D("Verify bundle", async () => {
			let n = await sm(t.host, "verify_bundle", { path: e });
			L(h, n), t.host.notifications.show({
				title: `Bundle ${n.status}`,
				description: n.manifest_path,
				tone: n.status === "verified" ? "success" : "warning"
			});
		});
	}
	(
	// node_modules/svelte/src/index-client.js
	function(e) {
		lt === null && (
		// node_modules/svelte/src/internal/shared/errors.js
		function(e) {
			throw Error("https://svelte.dev/e/lifecycle_outside_component");
		})({ name: "onMount" }), function(e) {
			{
				let e = "$effect";
				U === null && (H === null && function(e) {
					throw Error("https://svelte.dev/e/effect_orphan");
				}({ rune: e }), function(e) {
					throw Error("https://svelte.dev/e/effect_in_unowned_derived");
				}()), oc && function(e) {
					throw Error("https://svelte.dev/e/effect_in_teardown");
				}({ rune: e });
			}
			var t = U.f;
			if (!H && t & 32 && lt !== null && !lt.i) {
				var n = lt;
				(n.e ??= []).push(e);
			} else return mo(e);
		}(() => {
			let t = ad(e);
			if (typeof t == "function") return t;
		});
	})(() => {
		C = !0, T(!0, !1);
		let e = window.setInterval(() => {
			T(!1, !0);
		}, 3e3);
		return () => {
			C = !1, w?.abort(), w = null, window.clearInterval(e);
		};
	});
	var O = iv(), ce = R(O), k = R(ce), le = R(k), ue = R(le), de = z(ue, !0), A = B(ue, 2), fe = (e) => {
		var t = tv(), n = z(t);
		V(() => q(n, `v${W(s).version ?? ""}`)), K(e, t);
	};
	J(A, (e) => {
		W(s)?.version && e(fe);
	}), j(le), me(2), j(k);
	var pe = B(k, 2);
	j(ce);
	var he = B(ce, 2);
	(function(e, t) {
		dt(t, !0), sp(e, ev);
		let n = /* @__PURE__ */ N(() => t.status ? dm(t.status.supervisor) : null), r = /* @__PURE__ */ N(() => t.preflight?.gpus?.[0] ?? null), i = /* @__PURE__ */ N(() => t.preflight ? t.preflight.skippy_quantize_found ? "skippy-quantize" : t.preflight.llama_quantize_found ? "llama-quantize" : "no quantizer" : null);
		var a = _0(), o = R(a), s = B(R(o), 2), c = R(s), l = (e) => {
			var t = f0(), r = z(t, !0);
			V(() => {
				Y(t, 1, `pill ${W(n).tone ?? ""}`, "svelte-197eovd"), q(r, W(n).pillLabel);
			}), K(e, t);
		}, u = (e) => {
			K(e, _d("—"));
		};
		J(c, (e) => {
			W(n) ? e(l) : e(u, -1);
		}), j(s);
		var d = B(s, 2), f = R(d), p = (e) => {
			var n = m0(), r = sa(n), i = B(r), a = (e) => {
				var n = p0(), r = z(B(sa(n)), !0);
				V(() => q(r, t.status.supervisor.active_job_id)), K(e, n);
			};
			J(i, (e) => {
				t.status.supervisor.active_job_id && e(a);
			}), V(() => q(r, `Preemptions: ${t.status.supervisor.preemptions_total ?? ""}
        · Active inferences: ${t.status.supervisor.active_inference_count ?? ""} `)), K(e, n);
		}, m = (e) => {
			K(e, _d("Waiting for supervisor status…"));
		};
		J(f, (e) => {
			t.status ? e(p) : e(m, -1);
		}), j(d), j(o);
		var h = B(o, 2), g = B(R(h), 2), _ = R(g), v = (e) => {
			var t = _d();
			V(() => q(t, W(r).name)), K(e, t);
		}, y = (e) => {
			var n = _d();
			V(() => q(n, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""}`)), K(e, n);
		}, b = (e) => {
			K(e, _d("—"));
		};
		J(_, (e) => {
			W(r) ? e(v) : t.preflight ? e(y, 1) : e(b, -1);
		}), j(g);
		var x = B(g, 2), S = R(x), C = (e) => {
			var n = h0(), i = sa(n), a = B(i), o = (e) => {
				var n = _d();
				V((e) => q(n, `· Disk: ${e ?? ""} free`), [() => pm(t.preflight.free_disk_mib)]), K(e, n);
			};
			J(a, (e) => {
				t.preflight.free_disk_mib != null && e(o);
			});
			var s = B(a, 2), c = (e) => {
				var t = _d();
				V((e) => q(t, `· VRAM: ${e ?? ""} free`), [() => pm(W(r).vram_free_mib)]), K(e, t);
			};
			J(s, (e) => {
				W(r)?.vram_free_mib != null && e(c);
			});
			var l = B(s, 2), u = (e) => {
				var n = _d();
				V(() => q(n, `· ${t.preflight.max_temp_celsius ?? ""}°C`)), K(e, n);
			};
			J(l, (e) => {
				t.preflight.max_temp_celsius != null && e(u);
			});
			var d = B(l, 2), f = (e) => {
				var n = _d();
				V((e) => q(n, `· ${e ?? ""} W`), [() => (t.preflight.board_power_mw / 1e3).toFixed(1)]), K(e, n);
			};
			J(d, (e) => {
				t.preflight.board_power_mw != null && e(f);
			}), V((e) => q(i, `RAM: ${e ?? ""} free `), [() => pm(t.preflight.mem_available_mib)]), K(e, n);
		}, w = (e) => {
			K(e, _d("Probing host hardware…"));
		};
		J(S, (e) => {
			t.preflight ? e(C) : e(w, -1);
		}), j(x), j(h);
		var T = B(h, 2), E = B(R(T), 2), D = R(E), ee = (e) => {
			var n = f0(), r = z(n, !0);
			V(() => {
				Y(n, 1, `pill ${t.preflight.worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-197eovd"), q(r, t.preflight.worker_deps.ready_to_train ? "Worker Ready" : "Missing Deps");
			}), K(e, n);
		}, te = (e) => {
			K(e, _d("—"));
		};
		J(D, (e) => {
			t.preflight ? e(ee) : e(te, -1);
		}), j(E);
		var ne = B(E, 2), re = R(ne), ie = (e) => {
			var n = g0(), r = sa(n), a = (e) => {
				var n = _d();
				V(() => q(n, `Missing ${t.preflight.worker_deps.missing_deps.length ?? ""} Python packages`)), K(e, n);
			}, o = (e) => {
				var n = _d();
				V(() => q(n, `PyTorch ${t.preflight.worker_deps.torch_version ?? ""}`)), K(e, n);
			}, s = (e) => {
				K(e, _d("MLX backend"));
			}, c = (e) => {
				K(e, _d("Worker configured"));
			};
			J(r, (e) => {
				t.preflight.worker_deps.missing_deps.length > 0 ? e(a) : t.preflight.worker_deps.torch_version ? e(o, 1) : t.preflight.mlx_lm_found ? e(s, 2) : e(c, -1);
			});
			var l = B(r, 2), u = (e) => {
				var t = _d();
				V(() => q(t, `· ${W(i) ?? ""}`)), K(e, t);
			};
			J(l, (e) => {
				W(i) && e(u);
			}), K(e, n);
		}, ae = (e) => {
			K(e, _d("Checking worker environment…"));
		};
		J(re, (e) => {
			t.preflight ? e(ie) : e(ae, -1);
		}), j(ne), j(T), j(a), K(e, a), ft();
	})(he, {
		get status() {
			return W(s);
		},
		get preflight() {
			return W(c);
		}
	});
	var ge = B(he, 2);
	(function(e, t) {
		dt(t, !0), sp(e, d0);
		let n = /* @__PURE__ */ N(() => t.status ? dm(t.status.supervisor).needsGrant : !1), r = /* @__PURE__ */ N(() => t.preflight?.worker_deps.missing_deps ?? []), i = /* @__PURE__ */ N(() => t.preflight !== null && !t.preflight.worker_deps.ready_to_train), a = /* @__PURE__ */ N(() => t.status?.plugin_name ?? "mesh-distill"), o = "allow_inference_observation = true", s = /* @__PURE__ */ N(() => `[[plugin]]
name = "${W(a)}"
${o}`);
		var c = ef(), l = sa(c), u = (e) => {
			var c = u0(), l = B(R(c), 2), u = R(l), d = (e) => {
				var n = c0(), r = R(n), i = B(R(r), 2), c = B(R(i), 3);
				c.textContent = "allow_inference_observation = true";
				var l = z(B(c, 4), !0);
				me(), j(i);
				var u = z(B(i, 2), !0);
				j(r);
				var d = B(r, 2), f = R(d), p = B(f, 2);
				j(d), j(n), V(() => {
					q(l, W(a)), q(u, W(s));
				}), G("click", f, () => t.onCopy("Observation setting", o)), G("click", p, () => t.onCopy("Full TOML stanza", W(s))), K(e, n);
			};
			J(u, (e) => {
				W(n) && e(d);
			});
			var f = B(u, 2), p = (e) => {
				var n = l0(), i = R(n), a = B(R(i), 2), o = z(B(R(a)), !0);
				me(), j(a);
				var s = B(a, 2);
				s.textContent = "mesh-distill setup-worker", j(i);
				var c = B(i, 2);
				j(n), V((e) => q(o, e), [() => W(r).join(", ") || "training dependencies"]), G("click", c, () => t.onCopy("Setup command", "mesh-distill setup-worker")), K(e, n);
			};
			J(f, (e) => {
				W(i) && e(p);
			}), j(l), j(c), K(e, c);
		};
		J(l, (e) => {
			(W(n) || W(i)) && e(u);
		}), K(e, c), ft();
	})(ge, {
		get status() {
			return W(s);
		},
		get preflight() {
			return W(c);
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
		}
	});
	var _e = B(ge, 2), et = R(_e), tt = z(et), nt = B(et, 2), rt = B(nt, 2), it = B(rt, 2);
	j(_e);
	var at = B(_e, 2), ot = (e) => {
		var t = rv(), n = R(t), r = R(n), a = z(r, !0), o = B(r, 2), s = (e) => {
			var t = nv(), n = z(t, !0);
			V(() => q(n, W(i).detail)), K(e, t);
		};
		J(o, (e) => {
			W(i).detail && e(s);
		}), j(n);
		var c = B(n, 2);
		j(t), V(() => {
			Y(t, 1, `alert ${W(i).tone ?? ""}`, "svelte-1qah6rb"), Q(t, "role", W(i).tone === "bad" ? "alert" : "status"), q(a, W(i).title);
		}), G("click", c, () => L(i, null)), K(e, t);
	};
	J(at, (e) => {
		W(i) && e(ot);
	});
	var st = B(at, 2), M = (e) => {
		(function(e, t) {
			dt(t, !0), sp(e, u1);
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
			], r = /* @__PURE__ */ N(() => t.jobs.find((e) => e.id === t.selectedJobId) ?? null), i = /* @__PURE__ */ N(() => W(r) ? function(e) {
				return n.findIndex((t) => t.id === e);
			}(W(r).phase) : -1), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(""), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ N(() => t.jobLogs ? function(e) {
				let t = [], n = /\b['"]?loss['"]?\s*[:=]\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/i;
				for (let r of e) {
					let e = n.exec(r);
					if (!e?.[1]) continue;
					let i = Number(e[1]);
					Number.isFinite(i) && i >= 0 && t.push(i);
				}
				return t;
			}(t.jobLogs.worker_log_tail) : []), f = /* @__PURE__ */ N(() => {
				let e = t.jobLogs?.worker_log_tail ?? [], n = W(a).trim().toLowerCase();
				return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
			}), p = /* @__PURE__ */ N(() => {
				let e = t.jobLogs?.eval_server_log_tail ?? [], n = W(a).trim().toLowerCase();
				return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
			});
			var m = l1(), h = sa(m), g = R(h), _ = (e) => {
				K(e, i_());
			}, v = (e) => {
				K(e, a_());
			}, y = (e) => {
				var n = f_(), r = R(n), i = B(R(r));
				np(i, 21, () => t.jobs, (e) => e.id, (e, n) => {
					var r = d_(), i = R(r), a = R(i), c = z(a, !0), l = B(a, 2), u = (e) => {
						var t = o_(), r = z(t, !0);
						V(() => q(r, W(n).last_detail)), K(e, t);
					};
					J(l, (e) => {
						W(n).last_detail && e(u);
					});
					var d = B(l, 2), f = (e) => {
						var t = o_(), r = z(t);
						V(() => q(r, `Preempted ${W(n).preempt_count ?? ""}×`)), K(e, t);
					};
					J(d, (e) => {
						W(n).preempt_count > 0 && e(f);
					}), j(i);
					var p = B(i), m = R(p), h = z(m, !0), g = z(B(m, 2));
					j(p);
					var _ = B(p), v = R(_), y = z(v, !0);
					j(_);
					var b = B(_), x = R(b);
					{
						let e = /* @__PURE__ */ N(() => function(e) {
							if (!e?.total || e.total <= 0) return null;
							let t = e.completed ?? 0;
							return Math.min(100, Math.max(0, Math.round(t / e.total * 100)));
						}(W(n).progress));
						gg(x, () => W(n), () => W(e));
					}
					j(b);
					var S = B(b), C = R(S), w = (e) => {
						var r = s_(), i = z(r, !0);
						V(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Run job" ? "Starting…" : W(n).phase === "preempted" ? "Resume" : "Run");
						}), G("click", r, () => t.onRunJob(W(n).id)), K(e, r);
					}, T = /* @__PURE__ */ N(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted";
					});
					J(C, (e) => {
						W(T) && e(w);
					});
					var E = B(C, 2), D = (e) => {
						var r = c_(), i = z(r, !0);
						V(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Cancel job" ? "Cancelling…" : "Cancel");
						}), G("click", r, () => t.onCancelJob(W(n).id)), K(e, r);
					}, ee = /* @__PURE__ */ N(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
					});
					J(E, (e) => {
						W(ee) && e(D);
					});
					var te = B(E, 2), ne = (e) => {
						var r = s_(), i = z(r, !0);
						V(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Promote job" ? "Promoting…" : "Promote");
						}), G("click", r, () => function(e) {
							e.spec.post_train?.promote ? t.onPromoteJob({ job_id: e.id }) : (t.selectedJobId !== e.id && t.onSelectJob(e.id), L(o, !0));
						}(W(n))), K(e, r);
					}, re = /* @__PURE__ */ N(() => um(W(n).phase));
					J(te, (e) => {
						W(re) && e(ne);
					});
					var ie = B(te, 2), ae = z(ie, !0), oe = B(ie, 2), se = (e) => {
						var r = ef(), i = sa(r), a = (e) => {
							var r = l_(), i = sa(r), a = z(i, !0), o = B(i, 2);
							V(() => {
								Z(i, "disabled", t.busyOp !== null), q(a, t.busyJobId === W(n).id && t.busyOp === "Delete job" ? "Deleting…" : "Confirm Delete"), Z(o, "disabled", t.busyOp !== null);
							}), G("click", i, () => {
								L(s, null), t.onDeleteJob(W(n).id);
							}), G("click", o, () => L(s, null)), K(e, r);
						}, o = (e) => {
							var r = u_();
							V(() => Z(r, "disabled", t.busyOp !== null)), G("click", r, () => L(s, hi(W(n).id))), K(e, r);
						};
						J(i, (e) => {
							W(s) === W(n).id ? e(a) : e(o, -1);
						}), K(e, r);
					}, O = /* @__PURE__ */ N(() => {
						var e = W(n).phase;
						return e === "planned" || e === "preempted" || e === "succeeded" || e === "cancelled" || e === "rejected_by_gate" || e === "failed";
					});
					J(oe, (e) => {
						W(O) && e(se);
					}), j(S), j(r), V((e, i, o) => {
						Y(r, 1, lf(t.selectedJobId === W(n).id ? "selected" : ""), "svelte-66ywof"), Q(a, "aria-expanded", t.selectedJobId === W(n).id), q(c, W(n).id), q(h, W(n).spec.base_model), q(g, `${e ?? ""} · ${W(n).spec.quant_type ?? ""}`), Y(v, 1, `pill ${i ?? ""}`, "svelte-66ywof"), q(y, o), q(ae, t.selectedJobId === W(n).id ? "Hide Inspector" : "Inspect");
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
								default: return cm(e);
							}
						}(W(n).phase),
						() => lm(W(n).phase)
					]), G("click", a, () => {
						L(o, !1), t.onSelectJob(W(n).id);
					}), G("click", ie, () => {
						L(o, !1), t.onSelectJob(W(n).id);
					}), K(e, r);
				}), j(i), j(r), j(n), K(e, n);
			};
			J(g, (e) => {
				t.loading && t.jobs.length === 0 ? e(_) : t.jobs.length === 0 ? e(v, 1) : e(y, -1);
			}), j(h);
			var b = B(h, 2), x = (e) => {
				var s = c1(), m = R(s), h = R(m), g = R(h), _ = z(g), v = B(g, 2), y = B(R(v)), b = z(y, !0), x = B(y, 2), S = (e) => {
					var t = p_(), n = z(B(sa(t)), !0);
					V(() => q(n, W(r).promoted_gguf_path)), K(e, t);
				};
				J(x, (e) => {
					W(r).promoted_gguf_path && e(S);
				}), j(v), j(h);
				var C = B(h, 2), w = R(C), T = B(w, 2), E = (e) => {
					var t = c_(), n = z(t, !0);
					V(() => q(n, W(o) ? "Hide Promote Options" : "Promote with Reports…")), G("click", t, () => L(o, !W(o))), K(e, t);
				}, D = /* @__PURE__ */ N(() => um(W(r).phase));
				J(T, (e) => {
					W(D) && e(E);
				});
				var ee = B(T, 2);
				j(C), j(m);
				var te = B(m, 2), ne = R(te);
				np(ne, 19, () => n, (e) => e.id, (e, t, n) => {
					var r = m_(), a = z(r, !0);
					V(() => {
						Y(r, 1, `step ${W(i) === W(n) ? "current" : W(i) > W(n) ? "done" : ""}`, "svelte-66ywof"), Q(r, "aria-current", W(i) === W(n) ? "step" : void 0), q(a, W(t).label);
					}), K(e, r);
				});
				var re = B(ne, 2), ie = (e) => {
					var t = h_(), n = z(t, !0);
					V((e) => q(n, e), [() => lm(W(r).phase)]), K(e, t);
				};
				J(re, (e) => {
					W(i) === -1 && e(ie);
				}), j(te);
				var ae = B(te, 2), oe = (e) => {
					var n = g_(), i = B(R(n), 4), a = R(i), o = B(R(a));
					X(o), j(a);
					var s = B(a, 2), d = B(R(s));
					X(d), j(s);
					var f = B(s, 2), p = B(R(f));
					X(p), j(f), j(i);
					var m = z(B(i, 2));
					j(n), V(() => Z(m, "disabled", t.busyOp !== null)), $(o, () => W(c), (e) => L(c, e)), $(d, () => W(l), (e) => L(l, e)), $(p, () => W(u), (e) => L(u, e)), G("click", m, () => function(e) {
						let n = W(c).trim(), r = W(l).trim(), i = W(u).trim();
						t.onPromoteJob({
							job_id: e,
							...n ? { base_report_path: n } : {},
							...r ? { tuned_report_path: r } : {},
							...i ? { slot_dir: i } : {}
						});
					}(W(r).id)), K(e, n);
				}, se = /* @__PURE__ */ N(() => W(o) && um(W(r).phase));
				J(ae, (e) => {
					W(se) && e(oe);
				});
				var O = B(ae, 2), ce = (e) => {
					var n = r1(), r = R(n), i = B(R(r), 2), a = z(i, !0);
					j(r);
					var o = B(r, 2), s = B(R(o)), c = z(s, !0), l = B(s, 2), u = (e) => {
						var n = __(), r = z(B(sa(n)), !0);
						V(() => q(r, t.bundleReport.gate_decision)), K(e, n);
					};
					J(l, (e) => {
						t.bundleReport.gate_decision && e(u);
					}), j(o);
					var d = B(o, 2);
					np(d, 21, () => t.bundleReport.checks, (e) => e.name, (e, t) => {
						var n = e1(), r = R(n), i = z(r, !0), a = B(r, 2), o = z(a, !0), s = z(B(a, 2), !0);
						j(n), V(() => {
							Y(r, 1, `pill ${W(t).passed ? "good" : "bad"}`, "svelte-66ywof"), q(i, W(t).passed ? "PASS" : "FAIL"), q(o, W(t).name), q(s, W(t).detail);
						}), K(e, n);
					}), j(d);
					var f = B(d, 2), p = (e) => {
						var n = n1();
						np(n, 20, () => t.bundleReport.errors, (e) => e, (e, t) => {
							var n = t1(), r = z(n, !0);
							V(() => q(r, t)), K(e, n);
						}), j(n), K(e, n);
					};
					J(f, (e) => {
						t.bundleReport.errors.length > 0 && e(p);
					}), j(n), V((e) => {
						Y(i, 1, `pill ${t.bundleReport.status === "verified" ? "good" : t.bundleReport.status === "incomplete" ? "warn" : "bad"}`, "svelte-66ywof"), q(a, e), q(c, t.bundleReport.manifest_path);
					}, [() => t.bundleReport.status.toUpperCase()]), K(e, n);
				};
				J(O, (e) => {
					t.bundleReport && t.bundleReport.bundle_dir === W(r).spec.output_dir && e(ce);
				});
				var k = B(O, 2), le = (e) => {
					(function(e, t) {
						dt(t, !0), sp(e, hg);
						let n = /* @__PURE__ */ N(() => {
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
						var r = ef(), i = sa(r), a = (e) => {
							var r = mg(), i = R(r), a = R(i), o = z(a), s = B(a, 2), c = R(s), l = B(c), u = z(l, !0), d = B(l);
							j(s), j(i);
							var f = B(i, 2);
							Q(f, "viewBox", "0 0 260 56");
							var p = z(f);
							j(r), V((e, r, i, a, s) => {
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
						return W(d);
					} });
				};
				J(k, (e) => {
					W(d).length >= 2 && e(le);
				});
				var ue = B(k, 2), de = R(ue), A = B(R(de));
				X(A), j(de);
				var fe = B(de, 2), pe = B(R(fe)), me = R(pe);
				me.value = me.__value = 80;
				var he = B(me);
				he.value = he.__value = 200;
				var ge = B(he);
				ge.value = ge.__value = 500, j(pe);
				var _e;
				fp(pe), j(fe), j(ue);
				var et = B(ue, 2), tt = (e) => {
					var t = i1(), n = z(t, !0);
					V((e) => q(n, e), [() => W(f).join("\n")]), K(e, t);
				}, nt = (e) => {
					var t = a1(), n = z(t);
					V(() => q(n, `No worker log lines match "${W(a) ?? ""}".`)), K(e, t);
				}, rt = (e) => {
					K(e, o1());
				};
				J(et, (e) => {
					W(f).length > 0 ? e(tt) : t.jobLogs && t.jobLogs.worker_log_tail.length > 0 ? e(nt, 1) : e(rt, -1);
				});
				var it = B(et, 2), at = (e) => {
					var t = s1(), n = z(B(sa(t), 2), !0);
					V((e) => q(n, e), [() => W(p).join("\n")]), K(e, t);
				};
				J(it, (e) => {
					W(p).length > 0 && e(at);
				}), j(s), V(() => {
					Q(s, "aria-label", `Job inspector for ${W(r).id ?? ""}`), q(_, `Inspector · ${W(r).id ?? ""}`), q(b, W(r).spec.output_dir), Z(w, "disabled", t.busyOp !== null), _e !== (_e = t.logLines) && (pe.value = (pe.__value = _e) ?? "", dp(pe, _e));
				}), G("click", w, () => t.onVerifyBundle(W(r).spec.output_dir)), G("click", ee, () => t.onSelectJob(W(r).id)), $(A, () => W(a), (e) => L(a, e)), G("change", pe, (e) => t.onChangeLogLines(Number(e.currentTarget.value))), K(e, s);
			};
			J(b, (e) => {
				W(r) && e(x);
			}), K(e, m), ft();
		})(e, {
			get jobs() {
				return W(l);
			},
			get loading() {
				return W(r);
			},
			get busyOp() {
				return W(a);
			},
			get busyJobId() {
				return W(o);
			},
			get selectedJobId() {
				return W(d);
			},
			get jobLogs() {
				return W(f);
			},
			get logLines() {
				return W(m);
			},
			get bundleReport() {
				return W(h);
			},
			onSelectJob: te,
			onChangeLogLines: ne,
			onRunJob: re,
			onCancelJob: ie,
			onPromoteJob: ae,
			onDeleteJob: oe,
			onVerifyBundle: se
		});
	};
	J(st, (e) => {
		W(n) === "jobs" && e(M);
	});
	var ct = B(st, 2);
	(function(e, t) {
		dt(t, !0), sp(e, pg);
		let n = /* @__PURE__ */ I(""), r = /* @__PURE__ */ I(""), i = /* @__PURE__ */ I(""), a = /* @__PURE__ */ I("http://127.0.0.1:9337/v1"), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I("benchmarks/gate0/prompts/exec_tasks.jsonl"), c = /* @__PURE__ */ I("staging/eval-report.json"), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I("eval,control"), d = /* @__PURE__ */ I(null), f = /* @__PURE__ */ N(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0), m = /* @__PURE__ */ N(() => t.busyOp === null && W(a).trim().length > 0 && W(o).trim().length > 0 && W(s).trim().length > 0 && W(c).trim().length > 0), h = /* @__PURE__ */ N(() => t.compareResult?.verdict ?? null), g = /* @__PURE__ */ N(() => t.compareResult?.eval_win_loss_tie ?? null), _ = /* @__PURE__ */ N(() => W(g) ? W(g).wins + W(g).losses + W(g).ties : 0), v = /* @__PURE__ */ N(() => W(h)?.slices ? Object.entries(W(h).slices) : []), y = /* @__PURE__ */ N(() => t.gradeResult ? Object.entries(t.gradeResult) : []);
		var b = fg(), x = R(b), S = R(x), C = B(R(S), 4), w = R(C), T = B(R(w));
		X(T), j(w);
		var E = B(w, 2), D = B(R(E));
		X(D), j(E);
		var ee = B(E, 2), te = B(R(ee));
		X(te), j(ee);
		var ne = z(B(ee, 2));
		j(C), j(S);
		var re = B(S, 2), ie = B(R(re), 4), ae = R(ie), oe = R(ae), se = B(R(oe));
		X(se), j(oe);
		var O = B(oe, 2), ce = B(R(O));
		X(ce), j(O), j(ae);
		var k = B(ae, 2), le = B(R(k));
		X(le), j(k);
		var ue = B(k, 2), de = R(ue), A = B(R(de));
		X(A), j(de);
		var fe = B(de, 2), pe = B(R(fe));
		X(pe), j(fe), j(ue);
		var me = B(ue, 2), he = B(R(me));
		X(he), j(me);
		var ge = B(me, 2), _e = R(ge), et = B(_e, 2), tt = (e) => {
			var t = tg(), i = sa(t), a = B(i, 2);
			G("click", i, () => L(n, hi(W(d) ?? ""))), G("click", a, () => L(r, hi(W(d) ?? ""))), K(e, t);
		};
		J(et, (e) => {
			W(d) && e(tt);
		}), j(ge), j(ie), j(re), j(x);
		var nt = B(x, 2), rt = (e) => {
			var t = lg(), n = R(t), r = R(n), i = B(R(r), 2), a = z(i, !0);
			j(r);
			var o = B(r, 2), s = (e) => {
				var t = ng(), n = z(t);
				V(() => q(n, `Slices evaluated: ${W(h).slice_gate.evaluated_slices ?? ""} · skipped:
            ${W(h).slice_gate.skipped_slices ?? ""} (min n=${W(h).slice_gate.min_slice_count ?? ""})`)), K(e, t);
			};
			J(o, (e) => {
				W(h).slice_gate && e(s);
			}), j(n);
			var c = B(n, 2), l = R(c), u = z(l), d = B(l, 2), f = z(d), m = B(d, 2), y = z(m), b = B(m, 2), x = z(b), S = B(b, 2), C = z(S);
			j(c);
			var w = B(c, 2), T = R(w), E = z(B(R(T), 2), !0);
			j(T);
			var D = B(T, 2), ee = z(B(R(D), 2), !0);
			j(D);
			var te = B(D, 2), ne = z(B(R(te), 2), !0);
			j(te);
			var re = B(te, 2), ie = z(B(R(re), 2), !0);
			j(re);
			var ae = B(re, 2), oe = z(B(R(ae), 2), !0);
			j(ae);
			var se = B(ae, 2), O = z(B(R(se), 2), !0);
			j(se), j(w);
			var ce = B(w, 2), k = (e) => {
				var t = og(), n = R(t), r = z(B(R(n), 2));
				j(n);
				var i = B(n, 2), a = R(i), o = (e) => {
					var t = rg();
					V(() => lp(t, `width: ${W(g).wins / W(_) * 100}%`)), K(e, t);
				};
				J(a, (e) => {
					W(g).wins > 0 && e(o);
				});
				var s = B(a, 2), c = (e) => {
					var t = ig();
					V(() => lp(t, `width: ${W(g).ties / W(_) * 100}%`)), K(e, t);
				};
				J(s, (e) => {
					W(g).ties > 0 && e(c);
				});
				var l = B(s, 2), u = (e) => {
					var t = ag();
					V(() => lp(t, `width: ${W(g).losses / W(_) * 100}%`)), K(e, t);
				};
				J(l, (e) => {
					W(g).losses > 0 && e(u);
				}), j(i), j(t), V(() => {
					q(r, `${W(g).wins ?? ""}W · ${W(g).ties ?? ""}T · ${W(g).losses ?? ""}L (${W(_) ?? ""} tasks)`), Q(i, "aria-label", `${W(g).wins ?? ""} wins, ${W(g).ties ?? ""} ties, ${W(g).losses ?? ""} losses`);
				}), K(e, t);
			};
			J(ce, (e) => {
				W(_) > 0 && e(k);
			});
			var le = B(ce, 2), ue = (e) => {
				var t = cg(), n = R(t), r = B(R(n));
				np(r, 21, () => W(v), ([e, t]) => e, (e, t) => {
					let n = /* @__PURE__ */ en(() => p(W(t), 2)), r = () => W(n)[1];
					var i = sg(), a = R(i), o = z(R(a), !0);
					j(a);
					var s = B(a), c = R(s), l = z(c, !0);
					j(s);
					var u = B(s), d = z(u), f = B(u), m = z(f, !0), h = B(f), g = z(h, !0), _ = B(h), v = z(_, !0), y = B(_), b = R(y), x = (e) => {
						var t = _d();
						V(() => q(t, `${r().win_loss_tie.wins ?? ""}/${r().win_loss_tie.losses ?? ""}/${r().win_loss_tie.ties ?? ""}`)), K(e, t);
					}, S = (e) => {
						K(e, _d("—"));
					};
					J(b, (e) => {
						r().win_loss_tie ? e(x) : e(S, -1);
					}), j(y), j(i), V((e, t, i, a) => {
						q(o, W(n)[0]), Y(c, 1, `pill ${e ?? ""}`, "svelte-91ll7b"), q(l, r().status), q(d, `${r().base_count ?? ""}/${r().tuned_count ?? ""}`), q(m, t), q(g, i), q(v, a);
					}, [
						() => {
							var e = r().status;
							return e === "PASS" ? "good" : e === "FAIL" ? "bad" : "neutral";
						},
						() => hm(r().strict_pass_pp_delta, " pp"),
						() => hm(r().reasoning_delta),
						() => hm(r().grounding_violation_pp_delta, " pp")
					]), K(e, i);
				}), j(r), j(n), j(t), K(e, t);
			};
			J(le, (e) => {
				W(v).length > 0 && e(ue);
			}), j(t), V((e, t, n, r, o, s) => {
				Y(i, 1, `pill ${W(h).decision === "GO" ? "good" : "bad"}`, "svelte-91ll7b"), q(a, W(h).decision), Y(l, 1, `pill ${W(h).gates.reasoning_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(u, `Reasoning Gain: ${W(h).gates.reasoning_gain ? "PASS" : "FAIL"}`), Y(d, 1, `pill ${W(h).gates.strict_pass_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(f, `Strict Pass: ${W(h).gates.strict_pass_gain ? "PASS" : "FAIL"}`), Y(m, 1, `pill ${W(h).gates.no_control_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(y, `Control Holdout: ${W(h).gates.no_control_regression ? "PASS" : "FAIL"}`), Y(b, 1, `pill ${W(h).gates.no_grounding_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(x, `Grounding: ${W(h).gates.no_grounding_regression ? "PASS" : "FAIL"}`), Y(S, 1, `pill ${W(h).gates.no_slice_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(C, `Slices: ${W(h).gates.no_slice_regression ? "PASS" : "FAIL"}`), q(E, e), q(ee, t), q(ne, n), q(ie, r), q(oe, o), q(O, s);
			}, [
				() => hm(W(h).eval_strict_pass_pp_delta, " pp"),
				() => hm(W(h).eval_reasoning_delta),
				() => hm(W(h).eval_style_delta),
				() => hm(W(h).control_strict_pass_pp_delta, " pp"),
				() => hm(W(h).eval_grounding_violation_pp_delta, " pp"),
				() => hm(W(h).eval_escalation_pp_delta, " pp")
			]), K(e, t);
		};
		J(nt, (e) => {
			W(h) && W(g) && e(rt);
		});
		var it = B(nt, 2), at = (e) => {
			var t = dg(), n = B(R(t), 2), r = R(n), i = B(R(r));
			np(i, 21, () => W(y), ([e, t]) => e, (e, t) => {
				let n = /* @__PURE__ */ en(() => p(W(t), 2)), r = () => W(n)[1];
				var i = ug(), a = R(i), o = z(R(a), !0);
				j(a);
				var s = B(a), c = z(s, !0), l = B(s), u = z(l), d = B(l), f = z(d, !0), m = B(d), h = z(m, !0), g = B(m), _ = z(g, !0), v = B(g), y = z(v), b = z(B(v));
				j(i), V((e, t, i, a, s, l, d) => {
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
			}), j(i), j(r), j(n), j(t), K(e, t);
		};
		J(it, (e) => {
			W(y).length > 0 && e(at);
		}), j(b), V(() => {
			Z(ne, "disabled", !W(f)), Z(_e, "disabled", !W(m));
		}), $(T, () => W(n), (e) => L(n, e)), $(D, () => W(r), (e) => L(r, e)), $(te, () => W(i), (e) => L(i, e)), G("click", ne, function() {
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
				baseReportPath: W(n),
				tunedReportPath: W(r),
				minSliceCount: W(i)
			});
			t.onCompare(e);
		}), $(se, () => W(a), (e) => L(a, e)), $(ce, () => W(o), (e) => L(o, e)), $(le, () => W(s), (e) => L(s, e)), $(A, () => W(c), (e) => L(c, e)), $(pe, () => W(u), (e) => L(u, e)), $(he, () => W(l), (e) => L(l, e)), G("click", _e, async function() {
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
				baseUrl: W(a),
				model: W(o),
				tasksPath: W(s),
				outPath: W(c),
				modelGguf: W(l),
				splits: W(u),
				maxTokens: 1024,
				timeoutSecs: 180
			});
			await t.onGrade(e) && L(d, hi(e.out_path));
		}), K(e, b), ft();
	})(R(ct), {
		get busyOp() {
			return W(a);
		},
		get compareResult() {
			return W(b);
		},
		get gradeResult() {
			return W(x);
		},
		onCompare: function(e) {
			D("Compare reports", async () => {
				let n = await sm(t.host, "compare", e);
				L(b, n), t.host.notifications.show({
					title: `Go/No-Go: ${n.verdict.decision}`,
					tone: n.verdict.decision === "GO" ? "success" : "warning"
				});
			});
		},
		onGrade: async function(e) {
			return D("Grade endpoint", async () => {
				L(x, await sm(t.host, "grade", e)), t.host.notifications.show({
					title: "Endpoint graded",
					description: e.out_path,
					tone: "success"
				});
			});
		}
	}), j(ct);
	var ut = B(ct, 2);
	(function(e, t) {
		dt(t, !0), sp(e, eg);
		let n = /* @__PURE__ */ I("distill"), r = /* @__PURE__ */ I(""), i = /* @__PURE__ */ I("staging/distill"), a = /* @__PURE__ */ I("open_traffic"), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I(""), c = /* @__PURE__ */ I("Qwen/Qwen3-4B"), l = /* @__PURE__ */ I("sft-dpo-lora"), u = /* @__PURE__ */ I("redact"), d = /* @__PURE__ */ I(!0), f = /* @__PURE__ */ I(10), p = /* @__PURE__ */ I(!0), m = /* @__PURE__ */ I(!1), h = /* @__PURE__ */ I(""), g = /* @__PURE__ */ I(""), _ = /* @__PURE__ */ I(""), v = /* @__PURE__ */ I(""), y = /* @__PURE__ */ I("30"), b = /* @__PURE__ */ I(!0), x = /* @__PURE__ */ I(!1), S = /* @__PURE__ */ I(""), C = /* @__PURE__ */ I("staging/ingested"), w = /* @__PURE__ */ I("auto"), T = /* @__PURE__ */ I(""), E = /* @__PURE__ */ I(""), D = /* @__PURE__ */ I("redact"), ee = /* @__PURE__ */ I(!1), te = /* @__PURE__ */ N(() => t.busyOp === null && gm(W(r)).length > 0 && W(i).trim().length > 0 && W(c).trim().length > 0 && (!W(m) || !W(p) || W(h).trim().length > 0 && W(g).trim().length > 0)), ne = /* @__PURE__ */ N(() => t.busyOp === null && W(v).trim().length > 0 && (W(y).trim().length > 0 || W(b))), re = /* @__PURE__ */ N(() => t.busyOp === null && gm(W(S)).length > 0 && W(C).trim().length > 0);
		async function ie(e) {
			let n = function(e) {
				let t = gm(e.capturePathsRaw), n = e.workDir.trim(), r = e.baseModel.trim();
				if (t.length === 0) throw Error("At least one capture JSONL path is required.");
				if (!n) throw Error("Work directory is required.");
				if (!r) throw Error("Base model is required.");
				if (!Number.isInteger(e.minExamples) || e.minExamples < 1) throw Error("min_examples must be an integer >= 1.");
				let i = {
					capture_paths: t,
					work_dir: n,
					open_traffic: e.mode === "open_traffic",
					base_model: r,
					recipe: e.recipe,
					secret_policy: e.secretPolicy,
					recover_verified_drafts: e.recoverVerifiedDrafts,
					min_examples: e.minExamples,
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
				capturePathsRaw: W(r),
				workDir: W(i),
				mode: W(a),
				tasksPath: W(o),
				holdoutTasksPath: W(s),
				baseModel: W(c),
				recipe: W(l),
				secretPolicy: W(u),
				recoverVerifiedDrafts: W(d),
				minExamples: W(f),
				exportGguf: W(p),
				promoteAutoServe: W(m),
				promoteBaseReportPath: W(h),
				promoteTasksPath: W(g),
				promoteSlotDir: W(_),
				dryRun: e
			});
			await t.onDistill(n);
		}
		async function ae(e) {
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
				path: W(v),
				maxAgeDays: W(y),
				dropSecrets: W(b),
				checkEmails: W(x),
				dryRun: e
			});
			await t.onPruneCapture(n);
		}
		var oe = _h(), se = R(oe), O = R(se), ce = B(O, 2), k = B(ce, 2), le = B(k, 2);
		j(se);
		var ue = B(se, 2), de = R(ue), A = B(R(de), 4), fe = R(A), pe = B(R(fe));
		X(pe), j(fe);
		var he = B(fe, 2), ge = R(he), _e = B(R(ge));
		X(_e), j(ge);
		var et = B(ge, 2), tt = B(R(et));
		X(tt), j(et);
		var nt = B(et, 2), rt = B(R(nt)), it = R(rt);
		it.value = it.__value = "sft-dpo-lora";
		var at = B(it);
		at.value = at.__value = "sft-lora", j(rt), fp(rt), j(nt), j(he);
		var ot = B(he, 2), st = R(ot), M = B(R(st)), ct = R(M);
		ct.value = ct.__value = "open_traffic";
		var lt = B(ct);
		lt.value = lt.__value = "benchmark_tasks", j(M), fp(M), j(st);
		var ut = B(st, 2), pt = B(R(ut)), mt = R(pt);
		mt.value = mt.__value = "redact";
		var ht = B(mt);
		ht.value = ht.__value = "drop";
		var gt = B(ht);
		gt.value = gt.__value = "off", j(pt), fp(pt), j(ut);
		var _t = B(ut, 2), en = B(R(_t));
		X(en), j(_t), j(ot);
		var tn = B(ot, 2), nn = (e) => {
			var t = ch(), n = B(R(t));
			X(n), j(t), $(n, () => W(o), (e) => L(o, e)), K(e, t);
		}, rn = (e) => {
			var t = lh(), n = B(R(t));
			X(n), j(t), $(n, () => W(s), (e) => L(s, e)), K(e, t);
		};
		J(tn, (e) => {
			W(a) === "benchmark_tasks" ? e(nn) : e(rn, -1);
		});
		var an = B(tn, 2), on = R(an);
		X(on), me(2), j(an);
		var sn = B(an, 2), cn = R(sn);
		X(cn), me(2), j(sn);
		var P = B(sn, 2), ln = (e) => {
			var t = dh(), n = sa(t), r = R(n);
			X(r), me(2), j(n);
			var i = B(n, 2), a = (e) => {
				var t = uh(), n = R(t), r = B(R(n));
				X(r), j(n);
				var i = B(n, 2), a = B(R(i));
				X(a), j(i);
				var o = B(i, 2), s = B(R(o));
				X(s), j(o), j(t), $(r, () => W(h), (e) => L(h, e)), $(a, () => W(g), (e) => L(g, e)), $(s, () => W(_), (e) => L(_, e)), K(e, t);
			};
			J(i, (e) => {
				W(m) && e(a);
			}), im(r, () => W(m), (e) => L(m, e)), K(e, t);
		};
		J(P, (e) => {
			W(p) && e(ln);
		});
		var un = B(P, 2), dn = R(un), fn = B(dn, 2);
		j(un), j(A), j(de);
		var pn = B(de, 2), F = (e) => {
			var n = fh(), r = R(n), i = R(r), a = B(R(i), 2), o = z(a, !0);
			j(i);
			var s = B(i, 2), c = z(B(R(s)), !0);
			j(s), j(r);
			var l = B(r, 2), u = z(l, !0), d = B(l, 2), f = R(d), p = z(B(R(f), 2));
			j(f);
			var m = B(f, 2), h = z(B(R(m), 2), !0);
			j(m);
			var g = B(m, 2), _ = z(B(R(g), 2), !0);
			j(g);
			var v = B(g, 2), y = z(B(R(v), 2), !0);
			j(v);
			var b = B(v, 2), x = z(B(R(b), 2));
			j(b);
			var S = B(b, 2), C = z(B(R(S), 2), !0);
			j(S), j(d), j(n), V((e) => {
				Y(a, 1, `pill ${e ?? ""}`, "svelte-1hxpfyd"), q(o, t.distillReport.status), q(c, t.distillReport.recipe), q(u, t.distillReport.detail), q(p, `${t.distillReport.prepare_stats.kept_examples ?? ""} / min ${t.distillReport.min_examples ?? ""}`), q(h, t.distillReport.prepare_stats.kept_dpo_pairs), q(_, t.distillReport.prepare_stats.kept_recovered_drafts), q(y, t.distillReport.prepare_stats.skipped_eval_or_control_leak), q(x, `${t.distillReport.prepare_stats.redacted_turns ?? ""} /
              ${t.distillReport.prepare_stats.skipped_secret_turns ?? ""}`), q(C, t.distillReport.prepare_stats.capture_lines_read);
			}, [() => {
				var e = t.distillReport.status;
				return e === "dry_run_ready" || e === "started" || e === "completed" ? "good" : e === "insufficient_yield" || e === "preempted" ? "warn" : "bad";
			}]), K(e, n);
		};
		J(pn, (e) => {
			t.distillReport && e(F);
		}), j(ue);
		var mn = B(ue, 2), hn = R(mn), gn = B(R(hn), 4), _n = R(gn), er = B(R(_n));
		X(er), j(_n);
		var tr = B(_n, 2), nr = R(tr), rr = B(R(nr));
		X(rr), j(nr), j(tr);
		var ir = B(tr, 2), ar = R(ir);
		X(ar), me(2), j(ir);
		var or = B(ir, 2), sr = R(or);
		X(sr), me(2), j(or);
		var cr = B(or, 2), lr = R(cr), ur = B(lr, 2), dr = B(ur, 2);
		j(cr), j(gn);
		var fr = B(gn, 2), pr = (e) => {
			var n = mh(), r = R(n), i = z(B(R(r), 2));
			j(r);
			var a = B(r, 2), o = z(B(R(a), 2));
			j(a);
			var s = B(a, 2), c = B(R(s), 2), l = z(c, !0);
			j(s);
			var u = B(s, 2), d = z(B(R(u), 2), !0);
			j(u);
			var f = B(u, 2), p = (e) => {
				var n = ph(), r = z(B(R(n), 2));
				j(n), V((e, t) => q(r, `${e ?? ""} →
                ${t ?? ""}`), [() => mm(t.captureSummary.oldest_ts_unix_secs), () => mm(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
			};
			J(f, (e) => {
				(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(p);
			}), j(n), V((e) => {
				q(i, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(o, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(c, 1, lf(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-1hxpfyd"), q(l, t.captureSummary.turns_with_secrets), q(d, e);
			}, [() => fm(t.captureSummary.file_bytes)]), K(e, n);
		};
		J(fr, (e) => {
			t.captureSummary && e(pr);
		});
		var mr = B(fr, 2), hr = (e) => {
			var n = hh(), r = R(n), i = B(R(r), 2), a = z(i, !0);
			j(r);
			var o = B(r, 2), s = R(o), c = z(B(R(s), 2));
			j(s);
			var l = B(s, 2), u = z(B(R(l), 2), !0);
			j(l);
			var d = B(l, 2), f = z(B(R(d), 2), !0);
			j(d), j(o), j(n), V(() => {
				Y(i, 1, `pill ${t.pruneSummary.dry_run ? "warn" : "good"}`, "svelte-1hxpfyd"), q(a, t.pruneSummary.dry_run ? "DRY RUN" : "APPLIED"), q(c, `${t.pruneSummary.lines_before ?? ""} → ${t.pruneSummary.lines_kept ?? ""}`), q(u, t.pruneSummary.lines_removed_age), q(f, t.pruneSummary.lines_removed_secrets);
			}), K(e, n);
		};
		J(mr, (e) => {
			t.pruneSummary && e(hr);
		}), j(hn), j(mn);
		var gr = B(mn, 2), _r = R(gr), ei = B(R(_r), 4), ti = R(ei), ni = B(R(ti));
		X(ni), j(ti);
		var ri = B(ti, 2), ii = R(ri), ai = B(R(ii));
		X(ai), j(ii);
		var oi = B(ii, 2), si = B(R(oi)), ci = R(si);
		ci.value = ci.__value = "auto";
		var li = B(ci);
		li.value = li.__value = "chat";
		var ui = B(li);
		ui.value = ui.__value = "tools";
		var di = B(ui);
		di.value = di.__value = "completions";
		var fi = B(di);
		fi.value = fi.__value = "text", j(si), fp(si), j(oi);
		var pi = B(oi, 2), mi = B(R(pi)), hi = R(mi);
		hi.value = hi.__value = "redact";
		var gi = B(hi);
		gi.value = gi.__value = "drop";
		var _i = B(gi);
		_i.value = _i.__value = "off", j(mi), fp(mi), j(pi), j(ri);
		var ea = B(ri, 2), ta = R(ea), na = B(R(ta));
		X(na), j(ta);
		var ra = B(ta, 2), ia = B(R(ra));
		X(ia), j(ra), j(ea);
		var aa = B(ea, 2), oa = R(aa);
		X(oa), me(2), j(aa);
		var ca = z(B(aa, 2));
		j(ei);
		var la = B(ei, 2), ua = (e) => {
			var n = gh(), r = R(n), i = z(B(R(r), 2));
			j(r);
			var a = B(r, 2), o = z(B(R(a), 2));
			j(a);
			var s = B(a, 2), c = z(B(R(s), 2), !0);
			j(s);
			var l = B(s, 2), u = B(R(l), 2), d = z(R(u), !0);
			j(u), j(l), j(n), V(() => {
				q(i, `${t.ingestManifest.kept_examples ?? ""} / ${t.ingestManifest.kept_val_examples ?? ""}`), q(o, `${t.ingestManifest.redacted_turns ?? ""} / ${t.ingestManifest.skipped_secret_turns ?? ""}`), q(c, t.ingestManifest.skipped_invalid), q(d, t.ingestManifest.train_sft_sha256);
			}), K(e, n);
		};
		J(la, (e) => {
			t.ingestManifest && e(ua);
		}), j(_r), j(gr);
		var da = B(gr, 2);
		(function(e, t) {
			dt(t, !0), sp(e, sh);
			let n = /* @__PURE__ */ I(""), r = /* @__PURE__ */ I("staging/dataset"), i = /* @__PURE__ */ I("open_traffic"), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I("redact"), c = /* @__PURE__ */ I(!0), l = /* @__PURE__ */ I("Qwen/Qwen3-4B"), u = /* @__PURE__ */ I("sft-dpo-lora"), d = /* @__PURE__ */ I("staging/dataset/train_sft.jsonl"), f = /* @__PURE__ */ I("staging/dataset/train_dpo.jsonl"), p = /* @__PURE__ */ I("staging/job-run"), m = /* @__PURE__ */ I(!0), h = /* @__PURE__ */ N(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && (W(i) === "open_traffic" || W(a).trim().length > 0)), g = /* @__PURE__ */ N(() => t.busyOp === null && W(l).trim().length > 0 && W(d).trim().length > 0 && W(p).trim().length > 0 && (W(u) === "sft-lora" || W(f).trim().length > 0));
			var _ = oh(), v = R(_), y = B(R(v), 2), b = R(y), x = B(R(b));
			X(x), j(b);
			var S = B(b, 2), C = B(R(S)), w = R(C);
			w.value = w.__value = "open_traffic";
			var T = B(w);
			T.value = T.__value = "benchmark_tasks", j(C), fp(C), j(S);
			var E = B(S, 2), D = (e) => {
				var t = th(), n = B(R(t));
				X(n), j(t), $(n, () => W(a), (e) => L(a, e)), K(e, t);
			}, ee = (e) => {
				var t = nh(), n = B(R(t));
				X(n), j(t), $(n, () => W(o), (e) => L(o, e)), K(e, t);
			};
			J(E, (e) => {
				W(i) === "benchmark_tasks" ? e(D) : e(ee, -1);
			});
			var te = B(E, 2), ne = R(te), re = B(R(ne));
			X(re), j(ne);
			var ie = B(ne, 2), ae = B(R(ie)), oe = R(ae);
			oe.value = oe.__value = "redact";
			var se = B(oe);
			se.value = se.__value = "drop";
			var O = B(se);
			O.value = O.__value = "off", j(ae), fp(ae), j(ie), j(te);
			var ce = B(te, 2), k = R(ce);
			X(k), me(2), j(ce);
			var le = B(ce, 2), ue = R(le), de = B(ue, 2);
			j(le);
			var A = B(le, 2), fe = (e) => {
				var n = ih(), r = R(n), i = z(B(R(r), 2));
				j(r);
				var a = B(r, 2), o = z(B(R(a), 2));
				j(a);
				var s = B(a, 2), c = B(R(s), 2), l = z(c, !0);
				j(s);
				var u = B(s, 2), d = z(B(R(u), 2), !0);
				j(u);
				var f = B(u, 2), p = (e) => {
					var n = rh(), r = z(B(R(n), 2));
					j(n), V((e, t) => q(r, `${e ?? ""} →
                ${t ?? ""}`), [() => mm(t.captureSummary.oldest_ts_unix_secs), () => mm(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
				};
				J(f, (e) => {
					(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(p);
				}), j(n), V((e) => {
					q(i, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(o, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(c, 1, lf(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-17jdxoj"), q(l, t.captureSummary.turns_with_secrets), q(d, e);
				}, [() => fm(t.captureSummary.file_bytes)]), K(e, n);
			};
			J(A, (e) => {
				t.captureSummary && e(fe);
			}), j(y), j(v);
			var pe = B(v, 2), he = B(R(pe), 2), ge = R(he), _e = B(R(ge));
			X(_e), j(ge);
			var et = B(ge, 2), tt = B(R(et)), nt = R(tt);
			nt.value = nt.__value = "sft-dpo-lora";
			var rt = B(nt);
			rt.value = rt.__value = "sft-lora", j(tt), fp(tt), j(et);
			var it = B(et, 2), at = B(R(it));
			X(at), j(it);
			var ot = B(it, 2), st = (e) => {
				var t = ah(), n = B(R(t));
				X(n), j(t), $(n, () => W(f), (e) => L(f, e)), K(e, t);
			};
			J(ot, (e) => {
				W(u) === "sft-dpo-lora" && e(st);
			});
			var M = B(ot, 2), ct = B(R(M));
			X(ct), j(M);
			var lt = B(M, 2), ut = R(lt);
			X(ut), me(2), j(lt);
			var pt = z(B(lt, 2));
			j(he), j(pe), j(_), V((e) => {
				Z(ue, "disabled", e), Z(de, "disabled", !W(h)), Z(pt, "disabled", !W(g));
			}, [() => !W(n).trim() || t.busyOp !== null]), $(x, () => W(n), (e) => L(n, e)), pp(C, () => W(i), (e) => L(i, C.multiple ? ac(W(i), e) : e)), $(re, () => W(r), (e) => L(r, e)), pp(ae, () => W(s), (e) => L(s, ae.multiple ? ac(W(s), e) : e)), im(k, () => W(c), (e) => L(c, e)), G("click", ue, () => t.onInspectCapture(W(n).trim())), G("click", de, async function() {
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
			}), $(_e, () => W(l), (e) => L(l, e)), pp(tt, () => W(u), (e) => L(u, tt.multiple ? ac(W(u), e) : e)), $(at, () => W(d), (e) => L(d, e)), $(ct, () => W(p), (e) => L(p, e)), im(ut, () => W(m), (e) => L(m, e)), G("click", pt, async function() {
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
			}), K(e, _), ft();
		})(R(da), {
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
		}), j(da), j(oe), V((e) => {
			Y(O, 1, `subtab ${W(n) === "distill" ? "active" : ""}`, "svelte-1hxpfyd"), Q(O, "aria-selected", W(n) === "distill"), Y(ce, 1, `subtab ${W(n) === "hygiene" ? "active" : ""}`, "svelte-1hxpfyd"), Q(ce, "aria-selected", W(n) === "hygiene"), Y(k, 1, `subtab ${W(n) === "ingest" ? "active" : ""}`, "svelte-1hxpfyd"), Q(k, "aria-selected", W(n) === "ingest"), Y(le, 1, `subtab ${W(n) === "manual" ? "active" : ""}`, "svelte-1hxpfyd"), Q(le, "aria-selected", W(n) === "manual"), Q(ue, "hidden", W(n) !== "distill"), Z(dn, "disabled", !W(te)), Z(fn, "disabled", !W(te)), Q(mn, "hidden", W(n) !== "hygiene"), Z(lr, "disabled", e), Z(ur, "disabled", !W(ne)), Z(dr, "disabled", !W(ne)), Q(gr, "hidden", W(n) !== "ingest"), Z(ca, "disabled", !W(re)), Q(da, "hidden", W(n) !== "manual");
		}, [() => !W(v).trim() || t.busyOp !== null]), G("click", O, () => L(n, "distill")), G("click", ce, () => L(n, "hygiene")), G("click", k, () => L(n, "ingest")), G("click", le, () => L(n, "manual")), $(pe, () => W(r), (e) => L(r, e)), $(_e, () => W(i), (e) => L(i, e)), $(tt, () => W(c), (e) => L(c, e)), pp(rt, () => W(l), (e) => L(l, rt.multiple ? ac(W(l), e) : e)), pp(M, () => W(a), (e) => L(a, M.multiple ? ac(W(a), e) : e)), pp(pt, () => W(u), (e) => L(u, pt.multiple ? ac(W(u), e) : e)), $(en, () => W(f), (e) => L(f, e)), im(on, () => W(d), (e) => L(d, e)), im(cn, () => W(p), (e) => L(p, e)), G("click", dn, () => ie(!0)), G("click", fn, () => ie(!1)), $(er, () => W(v), (e) => L(v, e)), $(rr, () => W(y), (e) => L(y, e)), im(ar, () => W(b), (e) => L(b, e)), im(sr, () => W(x), (e) => L(x, e)), G("click", lr, () => t.onInspectCapture(W(v).trim())), G("click", ur, () => ae(!0)), G("click", dr, () => ae(!1)), $(ni, () => W(S), (e) => L(S, e)), $(ai, () => W(C), (e) => L(C, e)), pp(si, () => W(w), (e) => L(w, si.multiple ? ac(W(w), e) : e)), pp(mi, () => W(D), (e) => L(D, mi.multiple ? ac(W(D), e) : e)), $(na, () => W(T), (e) => L(T, e)), $(ia, () => W(E), (e) => L(E, e)), im(oa, () => W(ee), (e) => L(ee, e)), G("click", ca, async function() {
			let e = function(e) {
				let t = gm(e.inputPathsRaw), n = e.outDir.trim();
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
				inputPathsRaw: W(S),
				outDir: W(C),
				format: W(w),
				valPath: W(T),
				testPath: W(E),
				secretPolicy: W(D),
				redactEmails: W(ee)
			});
			await t.onIngestDataset(e);
		}), K(e, oe), ft();
	})(R(ut), {
		get busyOp() {
			return W(a);
		},
		get captureSummary() {
			return W(g);
		},
		get pruneSummary() {
			return W(_);
		},
		get distillReport() {
			return W(v);
		},
		get ingestManifest() {
			return W(y);
		},
		onDistill: async function(e) {
			await D(e.dry_run ? "Dry-run distill" : "Start distillation", async () => {
				let n = await sm(t.host, "distill", e);
				L(v, n), t.host.notifications.show({
					title: e.dry_run ? `Dry-run: ${n.status}` : `Distill: ${n.status}`,
					description: n.detail,
					tone: n.status === "dry_run_ready" || n.status === "started" || n.status === "completed" ? "success" : "warning"
				});
			}) && !e.dry_run && W(v)?.job && L(n, "jobs");
		},
		onInspectCapture: function(e) {
			D("Inspect capture", async () => {
				L(g, await sm(t.host, "capture_inspect", { path: e }));
			});
		},
		onPruneCapture: async function(e) {
			await D(e.dry_run ? "Preview capture prune" : "Prune capture", async () => {
				let n = await sm(t.host, "capture_prune", e);
				L(_, n), t.host.notifications.show({
					title: n.dry_run ? "Prune dry-run complete" : "Capture pruned",
					description: `${n.lines_before} → ${n.lines_kept} lines`,
					tone: n.dry_run ? "info" : "success"
				});
			});
		},
		onIngestDataset: async function(e) {
			await D("Ingest dataset", async () => {
				let n = await sm(t.host, "ingest_dataset", e);
				L(y, n), t.host.notifications.show({
					title: "Dataset ingested",
					description: `${n.kept_examples} training examples written`,
					tone: "success"
				});
			});
		},
		onPrepareDataset: async function(e) {
			return D("Prepare dataset", async () => {
				await sm(t.host, "prepare", e), t.host.notifications.show({
					title: "Dataset prepared",
					description: e.out_dir,
					tone: "success"
				});
			});
		},
		onPlanJob: async function(e) {
			await D("Plan job", async () => {
				let n = await sm(t.host, "plan_job", e);
				t.host.notifications.show({
					title: "Job planned",
					description: n.id,
					tone: "success"
				});
			}) && L(n, "jobs");
		}
	}), j(ut);
	var pt = B(ut, 2);
	(function(e, t) {
		dt(t, !0), sp(e, s0);
		let n = /* @__PURE__ */ I("Qwen/Qwen3-4B"), r = /* @__PURE__ */ I("staging/job-run/adapter"), i = /* @__PURE__ */ I("staging/job-run/export"), a = /* @__PURE__ */ I("Q4_K_M"), o = /* @__PURE__ */ N(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && W(i).trim().length > 0);
		var s = o0(), c = R(s), l = R(c), u = R(l), d = B(R(u), 2), f = (e) => {
			var n = d1(), r = z(R(n), !0);
			j(n), V(() => q(r, t.slot.slot_dir)), K(e, n);
		};
		J(d, (e) => {
			t.slot?.slot_dir && e(f);
		}), j(u);
		var p = B(u, 2), m = (e) => {
			var n = f1();
			V(() => Z(n, "disabled", t.busyOp !== null)), G("click", n, function(...e) {
				t.onRollback?.apply(this, e);
			}), K(e, n);
		};
		J(p, (e) => {
			t.slot?.rollback_available && e(m);
		}), j(l);
		var h = B(l, 2), g = (e) => {
			var n = r0(), r = B(R(n), 2), i = R(r), a = z(i, !0), o = B(i, 2), s = (e) => {
				K(e, p1());
			}, c = (e) => {
				K(e, m1());
			};
			J(o, (e) => {
				t.slot.active_file_exists ? e(s) : e(c, -1);
			}), j(r);
			var l = B(r, 4), u = z(l, !0), d = B(l, 4), f = R(d), p = z(f, !0), m = B(f, 2), h = (e) => {
				K(e, h1());
			}, g = (e) => {
				K(e, g1());
			}, _ = (e) => {
				K(e, _1());
			};
			J(m, (e) => {
				t.slot.active_sha256_verified === !0 ? e(h) : t.slot.active_sha256_verified === !1 ? e(g, 1) : e(_, -1);
			}), j(d);
			var v = B(d, 4), y = R(v), b = (e) => {
				var n = t0(), r = sa(n), i = z(r, !0), a = B(r, 2), o = (e) => {
					K(e, e0());
				};
				J(a, (e) => {
					t.slot.rollback_available || e(o);
				}), V(() => q(i, t.slot.previous_gguf)), K(e, n);
			}, x = (e) => {
				K(e, n0());
			};
			J(y, (e) => {
				t.slot.previous_gguf ? e(b) : e(x, -1);
			}), j(v), j(n), V((e) => {
				q(a, t.slot.active_gguf ?? "—"), q(u, e), q(p, t.slot.active_sha256 ?? "—");
			}, [() => fm(t.slot.active_file_bytes)]), K(e, n);
		}, _ = (e) => {
			var n = i0(), r = z(B(R(n)), !0);
			me(), j(n), V(() => q(r, t.slot?.slot_dir ?? "default slot")), K(e, n);
		};
		J(h, (e) => {
			t.slot?.has_active ? e(g) : e(_, -1);
		}), j(c);
		var v = B(c, 2), y = B(R(v), 4), b = R(y), x = B(R(b));
		X(x), j(b);
		var S = B(b, 2), C = B(R(S));
		X(C), j(S);
		var w = B(S, 2), T = B(R(w));
		X(T), j(w);
		var E = B(w, 2), D = B(R(E));
		X(D), j(E), j(y);
		var ee = B(y, 2), te = z(ee), ne = B(ee, 2), re = (e) => {
			var n = a0(), r = sa(n), i = B(R(r), 2), a = z(R(i), !0);
			j(i);
			var o = B(i, 4), s = z(R(o), !0);
			j(o);
			var c = B(o, 4), l = z(R(c), !0);
			j(c), j(r);
			var u = z(B(r, 2));
			V((e, n, r) => {
				q(a, t.exportPlan.fused_safetensors_dir), q(s, t.exportPlan.bf16_gguf), q(l, t.exportPlan.quant_gguf), q(u, `${e ?? ""}
${n ?? ""}
${r ?? ""}`);
			}, [
				() => t.exportPlan.convert_cmd.join(" "),
				() => t.exportPlan.quantize_cmd.join(" "),
				() => t.exportPlan.serve_verify_cmd.join(" ")
			]), K(e, n);
		};
		J(ne, (e) => {
			t.exportPlan && e(re);
		}), j(v), j(s), V(() => Z(te, "disabled", !W(o))), $(x, () => W(n), (e) => L(n, e)), $(C, () => W(r), (e) => L(r, e)), $(T, () => W(i), (e) => L(i, e)), $(D, () => W(a), (e) => L(a, e)), G("click", te, function() {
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
		}), K(e, s), ft();
	})(R(pt), {
		get slot() {
			return W(u);
		},
		get busyOp() {
			return W(a);
		},
		get exportPlan() {
			return W(S);
		},
		onRollback: function() {
			D("Rollback slot", async () => {
				await sm(t.host, "rollback"), t.host.notifications.show({
					title: "Rolled back active model slot",
					tone: "info"
				});
			});
		},
		onPreviewExportPlan: function(e) {
			D("Export plan", async () => {
				L(S, await sm(t.host, "export_plan", e));
			});
		}
	}), j(pt), j(O), V((e) => {
		lp(O, e), q(de, t.page.label), Z(pe, "disabled", W(a) !== null), Y(et, 1, `tab ${W(n) === "jobs" ? "active" : ""}`, "svelte-1qah6rb"), Q(et, "aria-current", W(n) === "jobs" ? "page" : void 0), q(tt, `Jobs (${W(l).length ?? ""})`), Y(nt, 1, `tab ${W(n) === "evaluate" ? "active" : ""}`, "svelte-1qah6rb"), Q(nt, "aria-current", W(n) === "evaluate" ? "page" : void 0), Y(rt, 1, `tab ${W(n) === "distill" ? "active" : ""}`, "svelte-1qah6rb"), Q(rt, "aria-current", W(n) === "distill" ? "page" : void 0), Y(it, 1, `tab ${W(n) === "slot" ? "active" : ""}`, "svelte-1qah6rb"), Q(it, "aria-current", W(n) === "slot" ? "page" : void 0), Q(ct, "hidden", W(n) !== "evaluate"), Q(ut, "hidden", W(n) !== "distill"), Q(pt, "hidden", W(n) !== "slot");
	}, [() => eh(t.host.appearance)]), G("click", pe, () => T(!0, !1)), G("click", et, () => L(n, "jobs")), G("click", nt, () => L(n, "evaluate")), G("click", rt, () => L(n, "distill")), G("click", it, () => L(n, "slot")), K(e, O), ft();
}
_s(["click"]);
// node_modules/svelte/src/reactivity/set.js
var sv = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], cv = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], lv = !1, uv = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ I(0);
	#n = /* @__PURE__ */ I(0);
	#r = sl || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		lv || this.#a();
	}
	#i(e) {
		return sl === this.#r ? /* @__PURE__ */ I(e) : si(e);
	}
	#a() {
		lv = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of sv) t[e] = function(...t) {
			return W(this.#t), n[e].apply(this, t);
		};
		for (let r of cv) t[r] = function(...t) {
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
		return li(this.#t), super.has(e) || (super.add(e), ui(this.#n, super.size), pi(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		li(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), ui(n, !1)), r && (ui(this.#n, super.size), pi(this.#t)), r;
	}
	clear() {
		if (li(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) ui(t, !1);
			e.clear(), ui(this.#n, 0), pi(this.#t);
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
dv = /* @__PURE__ */ n("<section class=\"guardrails svelte-1d3b9og\"><header class=\"hdr svelte-1d3b9og\"><h3 class=\"svelte-1d3b9og\"> </h3> <p class=\"sub svelte-1d3b9og\">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class=\"grid svelte-1d3b9og\"><label class=\"field toggle svelte-1d3b9og\"><input type=\"checkbox\" class=\"svelte-1d3b9og\"/> <span>Preempt active training immediately when local inference starts</span></label> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-resume\">Auto-resume idle cooldown (s, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-resume\" type=\"number\" min=\"0\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-temp\">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-temp\" type=\"number\" min=\"0\" max=\"110\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-min-disk\">Min free disk headroom (GiB, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-min-disk\" type=\"number\" min=\"0\" max=\"10000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-power\">Max Jetson INA3221 power (mW, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-power\" type=\"number\" min=\"0\" max=\"1000000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-wall\">Max wall time per job (s, 0 or 60–604800)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-wall\" type=\"number\" min=\"0\" max=\"604800\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div></div></section>"), fv = {
	hash: "svelte-1d3b9og",
	code: ".guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:12px;padding:14px 16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.sub.svelte-1d3b9og {color:var(--md-muted);font-size:0.85rem;margin:0;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;font-size:0.85rem;gap:6px;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type=\"number\"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 10px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}input.svelte-1d3b9og:focus-visible,\n  button.svelte-1d3b9og:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}"
};
function pv(e, t) {
	dt(t, !0), sp(e, fv);
	function n(e, t) {
		return t === "preempt_on_inference" ? !!(e.preempt_on_inference ?? !0) : Number(e[t] ?? 0);
	}
	let r = /* @__PURE__ */ I({}), i = /* @__PURE__ */ I({}), a = new uv(), o = /* @__PURE__ */ N(() => {
		let e = t.host.config.visible.settings ?? {};
		return {
			preempt_on_inference: W(r).preempt_on_inference ?? n(e, "preempt_on_inference"),
			auto_resume_idle_secs: W(r).auto_resume_idle_secs ?? n(e, "auto_resume_idle_secs"),
			max_temp_celsius: W(r).max_temp_celsius ?? n(e, "max_temp_celsius"),
			min_free_disk_gib: W(r).min_free_disk_gib ?? n(e, "min_free_disk_gib"),
			max_power_mw: W(r).max_power_mw ?? n(e, "max_power_mw"),
			max_wall_secs: W(r).max_wall_secs ?? n(e, "max_wall_secs")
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
				description: _m(n),
				tone: "error"
			});
		} finally {
			a.delete(e);
		}
	}
	var d = dv(), f = R(d), p = z(R(f), !0);
	me(2), j(f);
	var m = B(f, 2), h = R(m), g = R(h);
	X(g), me(2), j(h);
	var _ = B(h, 2), v = B(R(_), 2), y = R(v);
	X(y);
	var b = B(y, 2);
	j(v), j(_);
	var x = B(_, 2), S = B(R(x), 2), C = R(S);
	X(C);
	var w = B(C, 2);
	j(S), j(x);
	var T = B(x, 2), E = B(R(T), 2), D = R(E);
	X(D);
	var ee = B(D, 2);
	j(E), j(T);
	var te = B(T, 2), ne = B(R(te), 2), re = R(ne);
	X(re);
	var ie = B(re, 2);
	j(ne), j(te);
	var ae = B(te, 2), oe = B(R(ae), 2), se = R(oe);
	X(se);
	var O = B(se, 2);
	j(oe), j(ae), j(m), j(d), V((e, n, r, i, a, o, s, c, l, u, f, m, h) => {
		lp(d, e), q(p, t.section.title), function(e, t) {
			var n = nm(e);
			n.checked !== (n.checked = t ?? void 0) && (e.checked = t);
		}(g, n), Z(g, "disabled", r), tm(y, i), Z(b, "disabled", a), tm(C, o), Z(w, "disabled", s), tm(D, c), Z(ee, "disabled", l), tm(re, u), Z(ie, "disabled", f), tm(se, m), Z(O, "disabled", h);
	}, [
		() => eh(t.host.appearance),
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
		() => a.has("max_wall_secs")
	]), G("change", g, (e) => {
		let t = e.currentTarget.checked;
		c("preempt_on_inference", t), u("preempt_on_inference", t);
	}), G("input", y, (e) => c("auto_resume_idle_secs", Number(e.currentTarget.value))), G("click", b, () => u("auto_resume_idle_secs", s("auto_resume_idle_secs"))), G("input", C, (e) => c("max_temp_celsius", Number(e.currentTarget.value))), G("click", w, () => u("max_temp_celsius", s("max_temp_celsius"))), G("input", D, (e) => c("min_free_disk_gib", Number(e.currentTarget.value))), G("click", ee, () => u("min_free_disk_gib", s("min_free_disk_gib"))), G("input", re, (e) => c("max_power_mw", Number(e.currentTarget.value))), G("click", ie, () => u("max_power_mw", s("max_power_mw"))), G("input", se, (e) => c("max_wall_secs", Number(e.currentTarget.value))), G("click", O, () => u("max_wall_secs", s("max_wall_secs"))), K(e, d), ft();
}
_s([
	"change",
	"input",
	"click"
]);
// src/register-mesh-plugin-ui.ts
async function r(e) {
	return {
		pages: { jobs: ({ element: e, host: t, page: n }) => {
			let r = rf(ov, {
				target: e,
				props: {
					host: t,
					page: n
				}
			});
			return { unmount: () => sf(r) };
		} },
		configSections: { guardrails: ({ element: e, host: t, section: n }) => {
			let r = rf(pv, {
				target: e,
				props: {
					host: t,
					section: n
				}
			});
			return { unmount: () => sf(r) };
		} }
	};
}
export { r as registerMeshPluginUi };
