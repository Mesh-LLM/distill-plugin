// node_modules/svelte/src/internal/shared/utils.js
var M = Array.isArray, ge = Array.prototype.indexOf, sf = Array.prototype.includes, rb = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible, d = Object.prototype.hasOwnProperty, f = () => {};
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
var m = 2048, h = 4096, g = 8192, _ = 16384, v = 32768, y = 1 << 25, b = 65536, x = 1 << 19, S = 1 << 28, C = 1 << 21, w = 1 << 22, T = 1 << 23, E = 1 << 26, D = Symbol("$state"), ee = Symbol("component"), O = Symbol("legacy props"), k = Symbol("attributes"), te = Symbol("class"), ne = Symbol("style"), A = Symbol("text"), j = Symbol("form reset"), e = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), 
// node_modules/svelte/src/constants.js
re = {}, N = Symbol("uninitialized");
function ie(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
// node_modules/svelte/src/internal/client/dom/hydration.js
var P = !1;
function ae(e) {
	P = e;
}
var oe = !1;
function se(e) {
	oe = e;
}
var F;
function ce(e) {
	if (e === null) throw ie(), re;
	return F = e;
}
function le() {
	return ce(/* @__PURE__ */ oa(F));
}
function I(e) {
	if (P) {
		if (/* @__PURE__ */ oa(F) !== null) throw ie(), re;
		F = e;
	}
}
function ue(e = 1) {
	if (P) {
		for (var t = e, n = F; t--;) n = /* @__PURE__ */ oa(n);
		F = n;
	}
}
function de(e = !0) {
	for (var t = 0, n = F;;) {
		if (ha(n) === 8) {
			var r = io(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ oa(n);
		e && ro(n), n = i;
	}
}
function fe(e) {
	if (!e || ha(e) !== 8) throw ie(), re;
	return io(e) ?? "";
}
// node_modules/svelte/src/internal/client/reactivity/equality.js
function pe(e) {
	return e === this.v;
}
function me(e) {
	return !function(e, t) {
		return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
	}(e, this.v);
}
function he(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function t(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
// node_modules/svelte/src/internal/client/dom/task.js
var _e = [];
function et() {
	var e = _e;
	_e = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function tt(e) {
	if (_e.length === 0 && !_n) {
		var t = _e;
		queueMicrotask(() => {
			t === _e && et();
		});
	}
	_e.push(e);
}
function nt() {
	for (; _e.length > 0;) et();
}
// node_modules/svelte/src/internal/client/reactivity/status.js
var rt = ~(m | h);
function it(e, t) {
	e.f = e.f & rt | t;
}
function at(e) {
	e.f & 512 || e.edges === null ? it(e, 0) : it(e, h);
}
// node_modules/svelte/src/internal/client/context.js
var ot = null;
function st(e) {
	ot = e;
}
function ct(e, t = !1, n) {
	ot = {
		p: ot,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: el,
		l: null
	};
}
function lt(e) {
	var t = ot, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) go(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, ot = t.p, ut(e);
}
function ut(e = {}) {
	return i(e, ee, { value: !0 }), e;
}
function dt() {
	return !0;
}
// node_modules/svelte/src/internal/client/custom-renderer/state.js
var ft = null;
function pt(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function mt(e) {
	var t = 2 | m;
	return el !== null && (el.f |= x), {
		ctx: ot,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: pe,
		f: t,
		fn: e,
		reactions: null,
		mv: 0,
		rv: 0,
		v: N,
		wv: 0,
		parent: el,
		ac: null
	};
}
/*#__NO_SIDE_EFFECTS__*/
function L(e) {
	let t = /* @__PURE__ */ mt(e);
	return rl(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function ht(e) {
	let t = /* @__PURE__ */ mt(e);
	return t.equals = me, t;
}
function gt(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) cs(t[n]);
	}
}
function _t(e) {
	var t = el, n = e.parent;
	if (!uc && n !== null && e.v !== N && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), at(e), e.v;
	tl(n);
	try {
		return gt(e), pu(e);
	} finally {
		tl(t);
	}
}
function en(e) {
	if (uu(e)) {
		var t = hn?.records, n = t?.get(e), r = n === void 0 ? null : cu(e);
		if (n !== void 0 && au(n.deps, n.dv, r)) {
			if (lu(r)) return;
			t.delete(e), ed(e, n);
		} else _t(e);
	}
}
function tn(e) {
	return e;
}
function nn(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && od(t);
}
// node_modules/svelte/src/internal/client/reactivity/batch.js
var rn = null, an = null, on = null, sn = null, cn = null;
function ln(e) {
	cn = e;
}
function un(e) {
	var t = cn = {
		reverted_values: new Map(cn?.reverted_values),
		derived_cache: null,
		parent: cn
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function dn(e, t) {
	for (var n = cn; n !== null; n = n.parent) {
		var r = n.reverted_values;
		if (t !== void 0) {
			var i = r.get(e);
			if (i === void 0 || i.v === pn(e)) continue;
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
var fn = null;
function pn(e) {
	return (fn?.get(e) ?? e).v;
}
var mn = null, hn = null, gn = null, _n = !1, er = null, tr = null, nr = 0, rr = 0;
function ir() {
	return ++rr;
}
var ar = 1, or = null, sr = 0, cr = [], lr = [], ur = class e {
	id = ar++;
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
		an === null ? rn = an = this : (an.next = this, this.prev = an), an = this;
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
		if (on = sn = this, this.#n !== null && this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (cn?.derived_cache?.clear(), this.started = !0, or = this.id, this.#a !== null) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = er = [], r = [], i = tr = [];
		for (sr + 1; this.#o.length > 0;) {
			nr++ > 1e3 && (this.#C(), pr());
			var a = ++sr, o = this.#d(a);
			cr.push(o), lr.push(a);
			try {
				for (let e = 0; e < o.length; e++) {
					var s = o[e];
					s.f & 16384 || this.#m(s, n, r, a);
				}
			} catch (e) {
				let t = this.#l();
				if (t) this.#y(r), this.#y(n), this.#y(this.#o), this.#y(i);
				else {
					for (let e of this.#o) it(e, 0);
					for (let e of i) it(e, 0);
				}
				this.#o = [];
				for (let e of o) ai(e, 0);
				throw t || this.discard(), e;
			} finally {
				cr.pop(), lr.pop();
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (on = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 6144 && c.schedule(e, h);
		}
		if (tr = er = null, this.merge_requests !== null && this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, pt).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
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
		var p = mr, m = hr;
		try {
			mr = !0, ti(n, ti(r));
		} finally {
			mr = p, hr = m;
		}
		this.#i?.resolve();
		var g = on;
		if (this.#n?.size || this.#o.length !== 0 && g === null || this.#C(), g !== null && cn !== null) for (let [e, t] of cn.reverted_values) g.previous.get(e)?.wv !== t.wv && cn.reverted_values.delete(e);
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
			r !== 0 && (this.#v(n, n.dv === null ? h : r), it(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === N && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & T) !== 0,
			assigned: (e.f & E) !== 0
		}), a !== void 0 && this.previous.set(e, a)), uc ? dn(e) : a !== void 0 && (cn?.reverted_values.set(e, a), cn?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : ru(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & w) !== 0
		};
		this.current.set(e, s), mr && (hr ??= /* @__PURE__ */ new Set()).add(e), fn?.set(e, s), n && tu(), mn?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			tu(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | T : e.f & ~T, e.f & 2 && (e.f |= E, at(e));
		}(e, s), n || (rr++, this.mark(e, m, i));
	}
	deactivate() {
		on = sn = hn = null;
	}
	flush() {
		var e = un(this.previous);
		try {
			this.#f();
		} finally {
			nr = 0, tr = er = gn = null, cn = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, _r?.size ? _r : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, _r?.size ? _r : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (dd(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = un();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					cn = t.parent;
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
		if (on === null) {
			let t = on = new e();
			sn === null && !_n && tt(() => {
				t.started || t.flush();
			});
		}
		return on;
	}
	activate() {
		on = this, hn = this, or !== this.id && (or = null);
	}
	with_view(e) {
		return hn === this ? e() : function(e) {
			var t = hn;
			hn = null;
			try {
				return e();
			} finally {
				hn = t;
			}
		}(() => (this.activate(), e()));
	}
	get_record(e) {
		return this.records?.get(e);
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) for (var i = dt(), a = r.length, o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== el) {
				var l = (c & m) === 0;
				if (_o && c & 131072) {
					if (!this.is_fork) {
						l && it(s, t);
						var u = s;
						ni.size === 0 && tt(ri), ni.set(u, this);
					}
				} else if (c & 2) {
					l && it(s, t);
					var d = s;
					mn?.delete(d), d.mv !== rr && (d.mv = rr, this.mark(d, h, n));
				} else if (l) {
					var f = s;
					c & 16 && gr !== null && (it(f, t), gr.add(f)), n === null ? this.schedule(f, t) : (it(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		gn = e, sn === this || !this.started && !this.is_fork && e === mc || !this.started && !this.is_fork && this.prev === null && this.next === null && hn === null ? this.#x(e, t) : (e.f & 2097152 || (t = h), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || it(e, t), this.#o.push(e);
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
			e === null ? rn = t : e.next = t, t === null ? an = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function dr(e) {
	return fr(e);
}
function fr(e) {
	var t = _n, n = hn === on ? null : hn;
	_n = !0;
	try {
		var r;
		for (e && (fr(), r = e());;) {
			if (nt(), on === null) return r;
			on.flush();
		}
	} finally {
		_n = t, hn = n;
	}
}
function pr() {
	try {
		he();
	} catch (e) {
		po(e, gn);
	}
}
var mr = !1, hr = null, gr = null, _r = null;
function ei(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function ti(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !on?.is_skipped(i) && !ei(i) && uu(i)) {
			gr = /* @__PURE__ */ new Set();
			var a = sl;
			if (od(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && ls(i), gr?.size > 0) {
				var o = cn;
				t !== null && un(t);
				var s = _r;
				_r = new Map(t);
				try {
					for (let e of gr) {
						if (e.f & 24576 || on?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) gr.has(n) && (gr.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || on?.is_skipped(n) || od(n);
						}
					}
				} finally {
					_r = s, gr?.clear(), cn = o;
				}
			}
			if (sl !== a && on !== null && hr !== null) for (let e of hr) {
				var c = on.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		hr?.clear();
	}
	return gr = null, t;
}
var ni = /* @__PURE__ */ new Map();
function ri() {
	dr(() => {
		let e = ni;
		ni = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = ii.get(t);
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || it(t, h), uu(t) === !1) || di(e);
		}
	});
}
var ii = /* @__PURE__ */ new WeakMap();
function ai(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		it(e, 0);
		for (var n = e.first; n !== null;) ai(n, t), n = n.next;
	}
}
function oi(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: pe,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function R(e, t) {
	let n = oi(e, t);
	return rl(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function si(e, t = !1, n = !0) {
	let r = oi(e);
	return t || (r.equals = me), r;
}
function ci(e) {
	if (mc !== null) {
		var t = mc.f;
		(t & 131072 || !gc && t & 4194322) && dt() && (nl === null || !nl.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function z(e, t) {
	return ci(e), li(e, t);
}
function li(e, t) {
	return ui(e, t, tr);
}
function ui(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = fn?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = ur.ensure();
		(e.f & 67110914) == 2050 && _t(e), a.capture(e, t, r, !1, n), dt() && el !== null && !(el.f & 6240) && function(e) {
			hc !== null && (ol ??= []).push(e);
		}(e);
	} else uc && dn(e);
	return t;
}
function di(e) {
	ci(e), fi(e);
}
function fi(e) {
	li(e, e.v + 1);
}
function pi(e) {
	return ((uc && e.wv <= dc ? cn?.reverted_values.get(e) : void 0) ?? fn?.get(e) ?? e).v;
}
function mi(e) {
	if (typeof e != "object" || !e || D in e || ee in e) return e;
	let t = l(e);
	if (t !== s && t !== c) return e;
	var n = /* @__PURE__ */ new Map(), r = M(e), i = /* @__PURE__ */ R(0), o = null, f = pl, p = (e) => {
		if (pl === f) return e();
		var t = mc, n = pl;
		_c(null), ml(f);
		var r = e();
		return _c(t), ml(n), r;
	};
	r && n.set("length", /* @__PURE__ */ R(e.length, o));
	var m = (e, t) => p(() => {
		var e = t?.writable ? t.value : N, n = /* @__PURE__ */ R(e, o);
		try {
			n.v = mi(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function(e) {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), ci(i);
			var a = n.get(t);
			return a === void 0 ? p(() => {
				var e = /* @__PURE__ */ R(r.value, o);
				return n.set(t, e), e;
			}) : li(a, mi(r.value)), !0;
		},
		deleteProperty(e, t) {
			ci(i);
			var r = n.get(t);
			if (r === void 0) {
				var o = a(e, t);
				if (o === void 0) return !0;
				r = m(t, o), n.set(t, r);
			} else if (pn(r) === N) return uc && dn(r, i), !0;
			return li(r, N), fi(i), !0;
		},
		get(r, i, s) {
			if (i === D) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? a(r, i) : void 0;
				(!l || u?.writable || !u && mc !== null) && (c = p(() => /* @__PURE__ */ R(u ? mi(r[i]) : N, o)), n.set(i, c));
			}
			if (c !== void 0) {
				var d = W(c);
				return d === N ? Reflect.get(t, i, s) : d;
			}
			return Reflect.get(r, i, s);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && mc !== null && (i = m(t, r), n.set(t, i)), i !== void 0) {
				var a = W(i);
				if (a === N) return;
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
			return i !== void 0 || (el !== null || mc !== null) && (!s || a(e, r)?.writable) ? (i === void 0 && (i = p(() => /* @__PURE__ */ R(s ? mi(e[r]) : N, o)), n.set(r, i)), W(i) !== N || r in t) : s;
		},
		set(e, o, c, l) {
			ci(i);
			var d = n.get(o), f = a(e, o), h = d === void 0 ? f !== void 0 : pn(d) !== N;
			if (!h && f === void 0 && o in e && (!(a(t, o) ?? a(s, o))?.writable || !u(e))) return !0;
			if (r && o === "length") for (var g = c; g < pn(d); g += 1) {
				var _ = n.get(g + "");
				_ === void 0 && g in e && (_ = m(g + "", a(e, g)), n.set(g + "", _)), _ !== void 0 && li(_, N);
			}
			if (d === void 0) (!h || f?.writable) && (d = m(o, f), li(d, mi(c)), n.set(o, d));
			else {
				var v = p(() => mi(c));
				li(d, v);
			}
			if (f?.set && f.set.call(l, c), !h) {
				if (r && typeof o == "string" && function(e) {
					var t = e >>> 0;
					return t !== 0xffffffff && String(t) === e;
				}(o)) {
					var y = n.get("length"), b = Number(o);
					b >= pn(y) && li(y, b + 1);
				}
				fi(i);
			}
			return !0;
		},
		ownKeys(e) {
			W(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || pi(t) !== N;
			});
			for (var [r, a] of n) pi(a) !== N && !d.call(e, r) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			(function(e) {
				throw Error("https://svelte.dev/e/state_prototype_fixed");
			})();
		}
	});
}
function hi(e) {
	try {
		if (typeof e == "object" && e && D in e) return e[D];
	} catch {}
	return e;
}
function gi(e, t) {
	return Object.is(hi(e), hi(t));
}
// node_modules/svelte/src/internal/client/dom/operations.js
var _i, ea, ta = t, na = t;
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
function B(e, t) {
	if (!P) return /* @__PURE__ */ aa(e);
	var n = /* @__PURE__ */ aa(F);
	if (n === null) n = to(F, ra());
	else if (t && ha(n) !== 3) {
		var r = ra();
		return no(n, r), ce(r), r;
	}
	return t && ma(n), ce(n), n;
}
function sa(e, t = !1) {
	if (!P) {
		var n = /* @__PURE__ */ aa(e);
		return n instanceof Comment && io(n) === "" ? /* @__PURE__ */ oa(n) : n;
	}
	if (t) {
		if (ha(F) !== 3) {
			var r = ra();
			return F && no(F, r), ce(r), r;
		}
		ma(F);
	}
	return F;
}
function V(e, t = !1) {
	if (!P) return /* @__PURE__ */ aa(e);
	var n = B(e, t);
	return I(e), n;
}
function H(e, t = 1, n = !1) {
	let r = P ? F : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ oa(r);
	if (!P) return r;
	if (n) {
		if (ha(r) !== 3) {
			var a = ra();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : no(r, a), ce(a), a;
		}
		ma(r);
	}
	return ce(r), r;
}
function ca(e) {
	e.textContent = "";
}
function la() {
	return _r !== null && (el.f & v) !== 0;
}
function ua(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function da() {
	return document.createDocumentFragment();
}
function fa(e = "") {
	return document.createComment(e);
}
function pa(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function ma(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && ha(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function ha(e) {
	if (e != null) return e.nodeType;
}
function ga(e) {
	return e.nodeName;
}
function _a(e) {
	return e.lastChild;
}
function eo(e) {
	return e.parentNode;
}
function to(e, t) {
	return e.appendChild(t);
}
function no(e, t) {
	e.before(t);
}
function ro(e) {
	e.remove();
}
function io(e) {
	return e.nodeValue;
}
function ao(e, t) {
	return e.getAttribute(t);
}
function oo(e, t) {
	e.removeAttribute(t);
}
function so(e, t) {
	return e.hasAttribute(t);
}
function co(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function lo(e, t) {
	e.style.removeProperty(t);
}
function uo(e, t, n) {
	e.classList.toggle(t, n);
}
// node_modules/svelte/src/internal/client/error-handling.js
function fo(e) {
	var t = el;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	po(e, t);
}
function po(e, t) {
	if (e === re) throw e;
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
function mo(e, t) {
	var n = el;
	n !== null && n.f & 8192 && (e |= g);
	var r = {
		ctx: ot,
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
		r: ft
	}, i = r;
	if (e & 4) er === null ? ur.ensure().schedule(r, m) : er.push(r);
	else if (t !== null) {
		try {
			od(r);
		} catch (e) {
			throw cs(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= b));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), mc !== null && mc.f & 2 && !(e & 64))) {
		var a = mc;
		(a.effects ??= []).push(i);
	}
	return r;
}
function ho(e) {
	let t = mo(0, null);
	return it(t, 0), t.teardown = e, t;
}
function go(e) {
	return mo(4, e);
}
var _o = !1;
function es(e) {
	return mo(4, e);
}
function ts(e, t = 0) {
	return mo(t, e);
}
function U(e, t = [], n = [], r = []) {
	(
	// node_modules/svelte/src/internal/client/reactivity/async.js
	function(e, t, n, r) {
		r(t.map(dt() ? mt : ht));
	})(r, t, n, (t) => {
		mo(0, () => {
			e(...t.map(W));
		});
	});
}
function ns(e, t = 0) {
	return mo(16 | t, e);
}
function rs(e) {
	return mo(32 | x, e);
}
function is(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = uc, r = dc, i = cn, a = mc;
		fc(!0), _c(null);
		try {
			t.call(null);
		} catch (t) {
			po(t, e.parent);
		} finally {
			fc(n, r), ln(i), _c(a);
		}
	}
}
function as(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && ls(r), ss(r)) : cs(r, t), r = i;
	}
}
function os(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (ls(t), ss(t)) : t.f & 32 || cs(t), t = n;
	}
}
function ss(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = lr.length - 1; t >= 0; t--) e.wv >= lr[t] && cr[t].push(e);
	}(e);
}
function cs(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (function(e, t) {
		for (; e !== null;) {
			var n = e === t ? null : /* @__PURE__ */ oa(e);
			ro(e), e = n;
		}
	}(e.nodes.start, e.nodes.end), n = !0), e.f |= y, as(e, t && !n), ad(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	is(e), e.f ^= y, e.f |= _;
	var i = e.parent;
	i !== null && i.first !== null && ls(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ls(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)), e.prev = e.next = null;
}
function us(e, t, n = !0) {
	var r = [];
	e.f |= 256, ds(e, r, !0);
	var i = () => {
		n && cs(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = cn, s = () => {
			if (!--a) {
				var e = cn;
				try {
					o && (o.derived_cache?.clear(), ln(o)), i();
				} finally {
					o && ln(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function ds(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= g;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 268435520)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				ds(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function fs(e) {
	if (e.f & 8448) {
		var t = (e.f & S) === 0;
		t && (e.f &= -257), ps(e, !0, t);
	}
}
function ps(e, t, n) {
	e.f &= ~g, e.f & 6144 && ur.ensure().schedule(e, h);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 268435776 || ps(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function ms(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ oa(n);
		to(t, n), n = i;
	}
}
// node_modules/svelte/src/internal/client/legacy.js
var hs = null, 
// node_modules/svelte/src/internal/client/dom/elements/event-roots.js
gs = /* @__PURE__ */ new Set(), _s = /* @__PURE__ */ new Set(), ec = null;
function tc(e) {
	for (var t = 0; t < e.length; t++) gs.add(e[t]);
	for (var n of _s) n(e);
}
// node_modules/svelte/src/internal/client/dom/elements/misc.js
function nc(e) {
	P && /* @__PURE__ */ aa(e) !== null && ca(e);
}
var rc = /* @__PURE__ */ new WeakSet();
function ic() {
	{
		let e = ac;
		ec === null && (ec = e, Node.prototype.addEventListener.call(document, "reset", e, !0), tc(["reset"]));
	}
}
function ac(e) {
	if (!(e.target instanceof HTMLFormElement) || rc.has(e)) return;
	let t = e.target;
	rc.add(e), Promise.resolve().then(function n() {
		if (e.eventPhase !== Event.NONE) setTimeout(n);
		else if (rc.delete(e), !e.defaultPrevented) {
			var r = Reflect.get(HTMLFormElement.prototype, "elements", t);
			for (let e of r) e[j]?.();
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function oc(e) {
	var t = mc, n = el;
	_c(null), tl(null);
	try {
		return e();
	} finally {
		_c(t), tl(n);
	}
}
function sc(e, t, n, r = n) {
	e.addEventListener(t, () => {
		(function(e) {
			var t = Node.prototype.getRootNode.call(e);
			t !== document && Node.prototype.addEventListener.call(t, "reset", ac, !0);
		})(e), oc(n);
	});
	let i = e[j];
	e[j] = i ? () => {
		i(), r(!0);
	} : () => r(!0), ic();
}
function cc(e, t) {
	return typeof t == "object" && t ? e.some((e) => e === t || hi(e) === t) : e.includes(t);
}
function lc(e, t) {
	if (M(e) && t.some((e) => typeof e == "object" && !!e)) {
		var n = /* @__PURE__ */ new Map();
		for (var r of e) {
			var i = hi(r);
			i !== r && n.set(i, r);
		}
		for (var a = 0; a < t.length; a++) t[a] = n.get(t[a]) ?? t[a];
	}
	return mi(t);
}
// node_modules/svelte/src/internal/client/runtime.js
var uc = !1, dc = 0;
function fc(e, t = sl) {
	uc = e, dc = t;
}
var pc = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, mc = null, hc = null, gc = !1;
function _c(e) {
	mc = e;
}
var el = null;
function tl(e) {
	el = e;
}
var nl = null;
function rl(e) {
	mc !== null && (mc.f & 2097152 || mc.f & 2) && (nl ??= /* @__PURE__ */ new Set()).add(e);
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
	(hl !== 0 || fn !== null) && (gl?.clear(), eu++, _l = ir());
}
function nu() {
	hl = 0, gl = null;
}
function ru(e = !1) {
	return e || tu(), ++sl;
}
function iu(e) {
	return fn === null ? (e.f & 2 && en(e), e.wv) : e.f & 2 ? tn(e).wv : (fn.get(e) ?? e).wv;
}
function au(e, t, n = null) {
	if (e !== null) {
		hl !== 0 && fn !== null && (hl += t.length) > 1e5 && (gl ??= /* @__PURE__ */ new Map());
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
			if (fn === null ? en(a) : o = tn(a), lu(n)) return !1;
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
	return !!(e.f & 4194320) && hn?.get_record(e) || e;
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
		if (hl !== 0 && (t & 514) == 2 && fn === null) {
			var o = e, s = _l;
			if (o.mv === s) return !1;
			if (!au(i, a, n)) return !0;
			s === _l && !lu(n) && (o.mv = s);
		} else if (!au(i, a, n)) return !0;
	}
	return lu(n) || t & 512 && it(e, 0), !1;
}
function du(e, t, n, r = m) {
	var i = e.reactions;
	if (i !== null && !(nl !== null && nl.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, du(s, t, n, h);
		} else t === o && ur.ensure().schedule(t, r);
	}
}
var fu = null;
function pu(e) {
	var t = il, n = ll, r = al, i = ol, a = mc, o = hc, s = nl, c = ot, l = gc, u = pl, d = e.f, f = e.deps;
	ll = ul, ol = al = il = null, mc = d & 96 ? null : e, nl = null, hc = e, st(e.ctx), gc = !1, pl = ++fl;
	var p = fu;
	fu = null;
	try {
		e.f |= C;
		var m = (0, e.fn)();
		if (e.f |= v, hu(e, d, m, !1), ol !== null && dt() && !gc && ul > ll && !(e.f & 6146)) for (var h = ir(), g = 0; g < ol.length; g++) du(ol[g], e, h);
		return ol !== null && a !== null && a === o && a !== e && (i === null ? i = ol : i.push(...ol)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = fo(t);
		} finally {
			hu(e, d, _, _ === t);
		}
		return _;
	} finally {
		fu?.signal, il !== null && mu(il, il.length), f !== null && mu(f, dl()), e.f ^= C, ul = ll, ll = n, il = t, al = r, ol = i, mc = a, hc = o, nl = s, st(c), gc = l, pl = u, fu = p;
	}
}
function mu(e, t) {
	if (ll === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = cl.pop();
}
function hu(e, t, n, r) {
	var i = e.deps, a = ul - ll, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && uc) (function(e, t, n, r, i) {
			for (var a = 0, o = dl(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : il[s - o];
				a = Math.max(a, ud(c));
			}
			pc = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & E) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && fn === null && rn !== null && rn.next !== null && _u(e, t), il === null && fn === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && gu(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : hn !== null && hn === on, o = e.deps, s = o, c = dl();
			(il !== null || c !== o?.length) && (s = c === 0 ? il : o.slice(0, c).concat(il ?? []));
			var l = (!a && fn === null ? e.dv : al) ?? [];
			if (fn === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (fn.get(d) ?? d).wv;
			}
			if (fn !== null && t & 2) {
				var f = e, p = fn.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || _u(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || td(e), h = mc !== null && !gc && !!(e.f & 512), g = e.edges;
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
				if (m) for (var v = rn; v !== null; v = v.next) for (d of v.records?.get(e)?.deps ?? []) _.add(d);
				var y = m ? Array.from(_) : s;
				for (d of g ?? []) _.delete(d) || id(e, d);
				if (h) for (d of _) (d.reactions ??= []).push(e);
				e.edges = y;
			}
			if (a) {
				var b = hn;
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
			} else e.deps = s, e.dv = l, t & 2 && (gu(e, r, i), hn?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function gu(e, t, n) {
	var r = e.f & ~E;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = ru(!0), r = n ? r | T : r & ~T), e.f = r, at(e);
}
function _u(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = rn; i !== null; i = i.next) i !== hn && !i.records?.has(e) && (r ??= {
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
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | T : n.f & ~T) & ~E, at(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function td(e) {
	for (var t = rn; t !== null; t = t.next) if (t.records?.has(e)) return !0;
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
		var r = ge.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (il === null || !sf.call(il, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, mn?.delete(a)), a.v !== N && at(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = f), ad(t), as(t));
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
		it(e, 0);
		var n = el;
		el = e;
		try {
			if (t & 16777232 ? os(e) : as(e), is(e), e.f & 16384) return;
			var r = pu(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = sl);
		} finally {
			el = n;
		}
	}
}
async function sd() {
	await Promise.resolve(), dr();
}
function W(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	hs?.add(e);
	var i = null, a = !1;
	if (mc !== null && !gc && !(el !== null && el.f & 16384) && (nl === null || !nl.has(e))) {
		r = n && !(e.f & 512) && !!(mc.f & 512);
		var o = mc.deps;
		if (mc.f & 2097152) e.rv < ll && (ll !== 1 && cl.push(e.rv), e.rv = ul++, il === null ? (o === null || o[e.rv - ll] !== e) && (il = [e]) : il.push(e)), a = !0;
		else {
			i = mc;
			var s = mc.edges;
			s !== null && sf.call(s, e) || (mc.edges = s === null ? [e] : [...s, e]), rd(e, mc);
		}
	}
	if (uc) {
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
			f && (hl = 1, _l = ir());
			try {
				fn === null ? en(u) : l = tn(u);
			} finally {
				f && nu(), r && (nn(u), cd(u));
			}
		} else fn === null ? en(u) : l = tn(u);
		if (l !== void 0 && a) {
			var p = e.rv - ll, m = al ??= Array(p + 1), h = m[p];
			h === void 0 ? m[p] = l.wv : h !== l.wv && (m[p] = -1);
		}
	} else fn !== null && (l = fn.get(e));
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
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) rd(t, e), t.f & 2 && !(t.f & 512) && (nn(t), cd(t));
}
function ld(e) {
	var t = e.wv > dc ? void 0 : cn?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (cn ?? un()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? fn?.get(e), a = i === void 0 ? (e.f & E) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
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
	return c ? r = i : (_t(e), r = pc, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function ud(e) {
	return (ld(e) ?? fn?.get(e) ?? e).wv;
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
	var i = ft != null;
	function a(...e) {
		if (i) return oc(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || rf.call(t, a), r.capture || a[hd] !== t) return oc(() => n?.call(this, a));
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
	ft == null && (t === document.body || t === window || t === document || typeof HTMLMediaElement < "u" && t instanceof HTMLMediaElement) && ho(() => {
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
			var f = mc, p = el;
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
		if (P) return of(F, null), F;
		r === void 0 && (r = function(e) {
			var t, n = ua("template");
			return n.innerHTML = (t = e.replaceAll("<!>", "<!---->"), af?.createHTML(t) ?? t), n.content;
		}(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ aa(r)));
		var t = function(e, t) {
			return document.importNode(e, t);
		}(r, !0);
		return n ? of(/* @__PURE__ */ aa(t), _a(t)) : of(t, t), t;
	};
}
function cf(e = "") {
	if (!P) {
		var t = function(e) {
			return document.createTextNode(e);
		}(e + "");
		return of(t, t), t;
	}
	var n = F;
	return ha(n) === 3 ? ma(n) : (no(n, n = ra()), ce(n)), of(n, n), n;
}
function lf() {
	if (P) return of(F, null), F;
	var e = da(), t = fa(""), n = ia();
	return to(e, t), to(e, n), of(t, n), e;
}
function K(e, t) {
	if (P) {
		var n = el;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = F), le();
	} else e !== null && no(e, t);
}
// node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var uf = b | x, df = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = P ? F : null;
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
		}, this.parent = el.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = ns(() => {
			if (P) {
				let e = fe(this.#t);
				if (le(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, uf), P && (this.#e = F);
	}
	#u() {
		var e = P;
		try {
			this.#a = rs(() => this.#r(this.#e));
		} catch (t) {
			e && ae(!0), this.error(t);
		}
	}
	#d(e) {
		let t = dd(() => this.#n.failed), { reset: n, invoke_onerror: r } = this.#f(e);
		tt(r), t && (this.#s = rs(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0, n && function(e) {
				throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
			}(), this.#s !== null && us(this.#s, () => {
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
					po(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (_ | y)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = rs(() => {
				this.#r(this.#e);
			}), ur.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = el, n = mc, r = ot;
		tl(this.#i), _c(this.#i), st(this.#i.ctx);
		try {
			return ur.ensure().with_view(e);
		} finally {
			tl(t), _c(n), st(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		this.is_pending = !1, this.#o && us(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (no(this.#e, this.#c), null);
	}
	queue_effects(e) {
		for (let t of this.#l) it(t, m), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function q(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[A] ??= io(e)) && (e[A] = n, e.nodeValue = `${n}`);
}
function ff(e, t) {
	return function(e, t) {
		var n = oe;
		se(!1);
		try {
			return pf(e, t);
		} finally {
			se(n);
		}
	}(e, t);
}
function pf(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = function(e) {
		ur.ensure();
		let t = mo(64 | x, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? us(t, () => {
				cs(t), n(void 0);
			}) : (cs(t), n(void 0));
		});
	}(() => {
		var o = n ?? to(t, ia());
		new df(o, { pending: () => {} }, (t) => {
			ct({});
			var n = ot;
			if (a && (n.c = a), i && (r.$$events = i), P && of(t, null), l = e(t, r) || ut(), P && (el.nodes.end = F, F === null || ha(F) !== 8 || io(F) !== "]")) throw ie(), re;
			lt();
		}, s);
		var u = c ? null : function(e) {
			var t = /* @__PURE__ */ new Set(), n = (n) => {
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					if (ec !== null && i === "reset") for (let t of [e, Node.prototype.getRootNode.call(e)]) Node.prototype.addEventListener.call(t, i, ec, !0);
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
			return n(rb(gs)), _s.add(n), () => {
				for (var r of t) for (let t of [e, document]) {
					var i = ef.get(t), a = i.get(r);
					--a == 0 ? (Node.prototype.removeEventListener.call(t, r, rf), i.delete(r), i.size === 0 && ef.delete(t)) : i.set(r, a);
				}
				_s.delete(n);
			};
		}(t);
		return () => {
			if (u?.(), o !== n) {
				var e = eo(o);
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
		this.anchor = e, this.#i = t, this.#a = ft;
	}
	#s(e, t) {
		if (this.#e.has(t)) {
			if (e && t.is_skipped(e)) it(e, m), this.#c(t);
			else {
				var n = this.#e.get(t), r = this.#t.get(n);
				if (r) fs(r), this.#r.delete(n);
				else {
					var i = this.#n.get(n);
					i && (this.#t.set(n, i.effect), this.#n.delete(n), ro(_a(i.fragment)), no(this.anchor, i.fragment), r = i.effect, r.f &= ~S, fs(r));
				}
				this.#c(t);
				for (let [e, t] of this.#t) {
					if (e === n || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var n = da();
							ms(t, n), t.f |= S, fs(t), to(n, ia()), this.#n.set(e, {
								effect: t,
								fragment: n
							});
						} else cs(t);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !r ? (this.#r.add(e), us(t, i, !1)) : i();
				}
			}
		}
	}
	#c = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (cs(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = on, r = la();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = da(), a = ia();
				to(i, a);
				var o = rs(() => t(a));
				o.f |= S, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, rs(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), P && (this.anchor = F), r) {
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
	P && (r = F, le());
	var i = new gf(e);
	function a(e, t) {
		if (P) {
			var n = fe(r);
			if (e !== parseInt(n.substring(1))) {
				var a = de();
				ce(a), i.anchor = a, ae(!1), i.ensure(e, t), ae(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	ns(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? b : 0);
}
// node_modules/svelte/src/internal/client/dom/blocks/key.js
var _f = Symbol("NaN");
// node_modules/svelte/src/internal/shared/attributes.js
function ep(e) {
	return typeof e == "object" ? function(e) {
		var t = [], n = /* @__PURE__ */ new Map();
		function r(e) {
			var r = t.length;
			if (t.push(e), !tp.test(e)) {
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
				} else if (M(e)) for (var s = 0; s < e.length; s++) a(e[s]);
				else if (typeof e == "object") for (var c in e) {
					var l = e[c];
					if (l && c) a(c);
					else if (l === !1) for (var u of c.split(tp)) {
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
var tp = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function np(e, t) {
	for (var n = 0; (n = e.indexOf(t, n)) >= 0;) {
		var r = n + t.length;
		if ((n === 0 || tp.test(e[n - 1])) && (r === e.length || tp.test(e[r]))) {
			if (r === e.length) return e.substring(0, n - 1);
			e = e.substring(0, n) + e.substring(r + 1);
		} else n = r;
	}
	return e;
}
function rp(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function ip(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function ap(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function op(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? ap(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= S, ms(a, da()), fs(a), a !== e.effect.last && (hp(e, a.prev, a.next), hp(e, e.effect.last, a), hp(e, a, null))) : cs(t[i], n);
	}
}
function sp(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var cp = /* @__PURE__ */ new WeakMap(), lp = {};
function up() {
	var e = cp.get(ft ?? lp);
	if (e) return e;
	var t = ia();
	return cp.set(ft ?? lp, t), t;
}
function dp(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = P ? ce(/* @__PURE__ */ aa(c)) : to(c, ia());
	}
	P && le();
	var l = null, u = /* @__PURE__ */ ht(() => {
		var e = n();
		return M(e) ? e : e == null ? [] : rb(e);
	}), d = /* @__PURE__ */ new Map(), f = 0;
	function p(e) {
		if (!(g.effect.f & 16384)) {
			if (g.pending.delete(e), f === 1) return;
			var n = W(u);
			g.fallback = l, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = fp(e.effect.first), l, u = null, d, f = [], p = [], m, h, g, _;
				if (a) for (_ = 0; _ < o; _ += 1) m = t[_], h = i(m, _), (g = s.get(h).e).f & 268435456 || (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
				for (_ = 0; _ < o; _ += 1) {
					if (m = t[_], h = i(m, _), g = s.get(h).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(g), t.done.delete(g);
					if (g.f & 8192 && (fs(g), a && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), g.f & 268435456) {
						if (g.f ^= S, a && g.nodes?.a?.unfix(), g === c) mp(g, null, n), fs(g);
						else {
							var v = u ? u.next : c;
							g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), hp(e, u, g), hp(e, g, v), mp(g, v, n), fs(g), u = g, f = [], p = [], c = fp(u.next);
							continue;
						}
					}
					if (g !== c) {
						if (l !== void 0 && l.has(g)) {
							if (f.length < p.length) {
								var y = p[0], b;
								u = y.prev;
								var x = f[0], C = f[f.length - 1];
								for (b = 0; b < f.length; b += 1) mp(f[b], y, n);
								for (b = 0; b < p.length; b += 1) l.delete(p[b]);
								hp(e, x.prev, C.next), hp(e, u, x), hp(e, C, y), c = y, u = C, --_, f = [], p = [];
							} else l.delete(g), mp(g, c, n), hp(e, g.prev, g.next), hp(e, g, u === null ? e.effect.first : u.next), hp(e, u, g), u = g;
							continue;
						}
						for (f = [], p = []; c !== null && c !== g;) (l ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = fp(c.next);
						if (c === null) continue;
					}
					g.f & 268435456 || f.push(g), u = g, c = fp(g.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (op(e, rb(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var w = [];
					if (l !== void 0) for (g of l) g.f & 8192 || w.push(g);
					for (; c !== null;) !(c.f & 268443648) && c !== e.fallback && w.push(c), c = fp(c.next);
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
								us(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											op(e, rb(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
										}
									} else r.push(n);
								}, !1);
							}
							if (r.length === i) {
								var s = n !== null && e.pending.size === 0;
								if (s) {
									var c = n, l = eo(c);
									ca(l), to(l, c), e.items.clear();
								}
								op(e, t, !s);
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
				a && tt(() => {
					if (d !== void 0) for (g of d) g.nodes?.a?.apply();
				});
			}(g, n, o, t, r), l !== null && (n.length === 0 ? l.f & 268435456 ? (l.f ^= S, mp(l, null, o)) : fs(l) : us(l, () => {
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
				!(e ??= ap(g)).has(t) && !sp(g, t) && cs(t);
			}
			t = n;
		}
	}
	var g = {
		effect: ns(() => {
			var e = ++f === 1, c = W(u), h = c.length;
			let g = !1;
			P && fe(o) === "[!" != (h === 0) && (o = de(), ce(o), ae(!1), g = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = on, y = la() || !1, b = 0; b < h; b += 1) {
				P && ha(F) === 8 && io(F) === "]" && (o = F, g = !0, ae(!1));
				var x = c[b], C = r(x, b), w = e ? null : s.get(C);
				w ? (w.v && ui(w.v, x), w.i && ui(w.i, b), y && v.unskip_effect(w.e)) : (w = pp(s, e ? o : up(), x, C, b, i, t, n), e || (w.e.f |= S), y && v.unskip_new_effect(w.e), s.set(C, w)), _.add(C);
			}
			if (h === 0 && a && !l && (e ? l = rs(() => a(o)) : (l = rs(() => a(up())), l.f |= S, y && v.unskip_new_effect(l))), y && l !== null && (h === 0 ? v.unskip_effect(l) : v.skip_effect(l)), h > _.size && function(e) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}({
				a: "",
				b: "",
				value: ""
			}), P && h > 0 && ce(de()), !e || y) {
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
			g && ae(!0), W(u);
		}),
		flags: t,
		items: s,
		pending: d,
		outrogroups: null,
		fallback: l
	};
	P && (o = F);
}
function fp(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function pp(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? oi(n) : /* @__PURE__ */ si(n, !1, !1) : null, l = o & 2 ? oi(i) : null;
	return {
		v: c,
		i: l,
		e: rs(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function mp(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 268435456) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ oa(r);
		if (no(a, r), r === i) return;
		r = o;
	}
}
function hp(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// node_modules/svelte/src/internal/client/dom/css.js
function gp(e, t) {
	es(() => {
		e = el?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = ua("style");
			e.id = t.hash, e.textContent = t.code, to(r, e);
		}
	});
}
// node_modules/svelte/src/internal/client/dom/elements/class.js
function Y(e, t, n, r, i, a) {
	var o = e[te];
	if (P || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) for (var i of Object.keys(n)) n[i] ? r = r ? r + " " + i : i : r.length && (r = np(r, i));
			return r === "" ? null : r;
		}(n, r, a);
		P && s === ao(e, "class") || (s == null ? oo(e, "class") : t ? e.className = s : pa(e, "class", s)), e[te] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && uo(e, c, l);
	}
	return a;
}
// node_modules/svelte/src/internal/client/dom/elements/style.js
function _p(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? lo(e, i) : co(e, i, a, r));
	}
}
function em(e, t, n, r) {
	var i = e[ne];
	if (P || i !== t) {
		var a = function(e, t) {
			if (t) {
				var n = "", r, i;
				if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
					e = String(e).trim();
					var a = !1, o = 0, s = [];
					r && s.push(...Object.keys(r).map(ip)), i && s.push(...Object.keys(i).map(ip));
					var c = 0, l = "", u = null;
					let t = e.length;
					for (var d = 0; d <= t; d++) {
						var f = e[d];
						if (a) a === f && (a = !1);
						else if (f === "/" && e[d + 1] === "*") {
							var p = e.indexOf("*/", d + 2);
							if (p === -1) break;
							l += e.slice(c, d), d = p + 1, c = d + 1;
						} else f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" ? o-- : o === 0 && (f === ":" && u === null ? u = ip((l + e.slice(c, d)).trim()) : (f === ";" || d === t) && (u !== null && !s.includes(u) && (l += e.slice(c, d), n += " " + l.trim() + ";"), c = d + 1, l = "", u = null));
					}
				}
				return r && (n += rp(r)), i && (n += rp(i, !0)), (n = n.trim()) === "" ? null : n;
			}
			return e == null ? null : String(e);
		}(t, r);
		P && a === ao(e, "style") || (a == null ? oo(e, "style") : function(e, t) {
			e.style.cssText = t;
		}(e, a)), e[ne] = t;
	} else r && (Array.isArray(r) ? (_p(e, n?.[0], r[0]), _p(e, n?.[1], r[1], "important")) : _p(e, n, r));
	return r;
}
// node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function tm(e, t) {
	t ? so(e, "selected") || pa(e, "selected", "") : oo(e, "selected");
}
function nm(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!M(t)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var r of e.options) r.selected = cc(t, am(r));
	} else {
		for (r of e.options) if (gi(am(r), t)) {
			e.size > 1 && !r.selected ? e.selectedIndex = r.index : r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function rm(e) {
	var t = new MutationObserver((t) => {
		t.every(om) || ("__defaultValue" in e && function(e, t) {
			var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
			if (!r || M(i)) {
				e.selectedIndex;
				for (var a of e.options) {
					var o = am(a);
					tm(a, r ? cc(i, o) : gi(o, n));
				}
			}
		}(e, !1), "__value" in e && nm(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), ho(() => {
		t.disconnect();
	});
}
function im(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	sc(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), am);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && am(o);
		}
		n(a), e.__value = a, on !== null && r.add(on);
	}), es(() => {
		var a = t();
		if (e === document.activeElement && r.has(hn)) {
			if (e.multiple && M(a)) for (let e = 0; e < a.length; e++) a[e];
		} else {
			if (nm(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = am(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function am(e) {
	return "__value" in e ? e.__value : e.value;
}
function om(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// node_modules/svelte/src/internal/client/dom/elements/attributes.js
var sm = Symbol("is custom element"), cm = Symbol("is html"), lm = e ? "link" : "LINK";
function X(e) {
	if (P) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, so(e, "value")) {
					var n = e.value, r = /^(email|number|password|search|tel|text|url)$/.test(e.type);
					r && (e.value = n), Q(e, "value", null), r || (e.value = n);
				}
				if (so(e, "checked")) {
					var i = e.checked;
					Q(e, "checked", null), e.checked = i;
				}
			}
		};
		e[j] = n, tt(n), ic();
	}
}
function Z(e, t, n) {
	var r = fm(e);
	t in r && r[t] === n || (r[t] = n, e[t] = n);
}
function um(e, t) {
	var n = fm(e);
	n.value === (n.value = t ?? void 0) || ft == null && typeof t == "string" && e.value === t || function(e, t) {
		t == null && typeof e.value == "number" ? e.removeAttribute("value") : e.value = t ?? "";
	}(e, t);
}
function dm(e, t) {
	var n = fm(e);
	n.checked !== (n.checked = t ?? void 0) && (e.checked = t);
}
function Q(e, t, n, r) {
	var i = fm(e);
	if (!(P && (i[t] = ao(e, t), t === "src" || t === "srcset" || t === "href" && ga(e) === lm))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? oo(e, t) : typeof n != "string" && function(e) {
			var t = ao(e, "is"), n = t || ga(e), r = pm.get(n);
			if (r) return r;
			r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || pm.set(n, r);
			for (var i, a = e, s = Element.prototype; s !== a;) {
				for (var c in i = o(a)) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
				a = l(a);
			}
			return r;
		}(e).has(t) ? e[t] = n : (!P || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && pa(e, t, n));
	}
}
function fm(e) {
	return e[k] ??= {
		[sm]: ga(e).includes("-"),
		[cm]: ft == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var pm = /* @__PURE__ */ new Map();
// node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function $(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	sc(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = hm(e) ? gm(a) : a, n(a), on !== null && r.add(on), await sd(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (P && e.defaultValue !== e.value || dd(t) == null && e.value) && (n(hm(e) ? gm(e.value) : e.value), on !== null && r.add(on)), ts(() => {
		var n = t();
		e === document.activeElement && r.has(hn) || hm(e) && n === gm(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function mm(e, t, n = t) {
	sc(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (P && e.defaultChecked !== e.checked || dd(t) == null) && n(e.checked), ts(() => {
		e.checked = !!t();
	});
}
function hm(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function gm(e) {
	return e === "" ? null : +e;
}
// node_modules/svelte/src/internal/client/reactivity/store.js
var _m = !1;
// node_modules/svelte/src/internal/client/reactivity/props.js
function eh(e, t, n, r) {
	var i = !!(n & 8), o = !!(n & 16), s = r, c = !0, l = void 0, u = () => o ? (l ??= /* @__PURE__ */ mt(r), W(l)) : (c && (c = !1, s = o ? dd(r) : r), s);
	let d;
	if (i) {
		var f = D in e || O in e;
		d = a(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = function(e) {
		var t = _m;
		try {
			return _m = !1, [e(), _m];
		} finally {
			_m = t;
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
	var _ = (n & 1 ? mt : ht)(h);
	i && W(_);
	var v = el;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? W(_) : i ? mi(e) : e;
			return z(_, n), s !== void 0 && (s = n), e;
		}
		return v.f & 16384 ? _.v : W(_);
	});
}
// node_modules/svelte/src/index-client.js
function th(e) {
	ot === null && (
	// node_modules/svelte/src/internal/shared/errors.js
	function(e) {
		throw Error("https://svelte.dev/e/lifecycle_outside_component");
	})({ name: "onMount" }), function(e) {
		{
			let e = "$effect";
			el === null && (mc === null && function(e) {
				throw Error("https://svelte.dev/e/effect_orphan");
			}({ rune: e }), function(e) {
				throw Error("https://svelte.dev/e/effect_in_unowned_derived");
			}()), uc && function(e) {
				throw Error("https://svelte.dev/e/effect_in_teardown");
			}({ rune: e });
		}
		var t = el.f;
		if (!mc && t & 32 && ot !== null && !ot.i) {
			var n = ot;
			(n.e ??= []).push(e);
		} else return go(e);
	}(() => {
		let t = dd(e);
		if (typeof t == "function") return t;
	});
}
// node_modules/svelte/src/internal/disclose-version.js
(function() {
	if (_i === void 0) {
		_i = window, ea = document;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		ta = a(t, "firstChild").get, na = a(t, "nextSibling").get, u(e) && (e[te] = void 0, e[k] = null, e[ne] = void 0, e.__e = void 0), u(n) && (n[A] = void 0);
	}
})(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// src/lib/api.ts
async function nh(e, t, n = {}, r) {
	return await e.network.json(`tools/${t}`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(n),
		signal: r
	});
}
function rh(e) {
	throw Error(`Unhandled JobPhase: ${String(e)}`);
}
function ih(e) {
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
		default: return rh(e);
	}
}
function ah(e) {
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
		default: return rh(e);
	}
}
function oh(e) {
	return e === "planned" || e === "preempted";
}
function sh(e) {
	return e === "planned" || e === "preempted" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
}
function ch(e) {
	return e === "succeeded";
}
function lh(e) {
	return e === "planned" || e === "preempted" || e === "succeeded" || e === "cancelled" || e === "rejected_by_gate" || e === "failed";
}
function uh(e) {
	return e.recipe ? e.recipe : e.train_dpo_path ? "sft-dpo-lora" : "sft-lora";
}
function dh(e) {
	if (!e?.total || e.total <= 0) return null;
	let t = e.completed ?? 0;
	return Math.min(100, Math.max(0, Math.round(t / e.total * 100)));
}
function fh(e) {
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
function ph(e) {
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
function mh(e) {
	return e == null || !Number.isFinite(e) || e < 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} GiB` : `${Math.round(e)} MiB`;
}
function hh(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = /* @__PURE__ */ new Date(e * 1e3);
	return Number.isNaN(t.getTime()) ? "—" : t.toISOString().replace("T", " ").slice(0, 16) + "Z";
}
function gh(e, t = "") {
	return Number.isFinite(e) ? `${e > 0 ? "+" : ""}${e.toFixed(1)}${t}` : "—";
}
function _h(e) {
	return e.split(/\r?\n|,/).map((e) => e.trim()).filter((e) => e.length > 0);
}
function eg(e) {
	return e instanceof Error ? e.message : String(e);
}
// src/lib/profiles.ts
var tg = [
	"Qwen/Qwen3-4B",
	"Qwen/Qwen3-1.7B",
	"Qwen/Qwen3-8B",
	"Qwen/Qwen2.5-3B-Instruct",
	"meta-llama/Llama-3.2-3B-Instruct"
], ng = [
	"Q4_K_M",
	"Q5_K_M",
	"Q6_K",
	"Q8_0",
	"BF16"
], rg = [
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
function ig(e, t) {
	return e.find((e) => e.id === t) ?? rg.find((e) => e.id === t) ?? e[0] ?? rg[0];
}
function ag(e) {
	if (!e.builtin) return !1;
	let t = rg.find((t) => t.id === e.id);
	return t ? e.label !== t.label || e.hardware_hint !== t.hardware_hint || e.base_model !== t.base_model || e.recipe !== t.recipe || e.secret_policy !== t.secret_policy || e.recover_verified_drafts !== t.recover_verified_drafts || e.min_examples !== t.min_examples || e.max_seq_len !== t.max_seq_len || e.lora_r !== t.lora_r || e.lora_alpha !== t.lora_alpha || e.checkpoint_interval_steps !== t.checkpoint_interval_steps || e.max_wall_secs !== t.max_wall_secs || e.export_gguf !== t.export_gguf || e.quant_type !== t.quant_type : !1;
}
function og(e) {
	if (e == null || !Number.isFinite(e) || e <= 0) return "—";
	let t = Math.round(e / 60), n = Math.floor(t / 60), r = t % 60;
	return n === 0 ? `${t}m` : r === 0 ? `${n}h` : `${n}h ${r}m`;
}
function sg(e) {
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
var cg = "mesh-distill.ui-mode";
function lg(e) {
	if (!e) return "—";
	let t = e.split(/[\\/]/).filter(Boolean);
	return t[t.length - 1] ?? e;
}
// src/lib/theme.ts
function ug(e) {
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
var dg = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Benchmark tasks JSONL path <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), fg = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-17jdxoj\"/></label>"), pg = /* @__PURE__ */ n("<div class=\"span-2 svelte-17jdxoj\"><dt class=\"svelte-17jdxoj\">Time range</dt> <dd class=\"svelte-17jdxoj\"> </dd></div>"), mg = /* @__PURE__ */ n("<dl class=\"inspect-grid svelte-17jdxoj\"><div><dt class=\"svelte-17jdxoj\">Lines (valid / total)</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Synthesized / Multi-draft</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <div><dt class=\"svelte-17jdxoj\">Turns with secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-17jdxoj\">File size</dt> <dd class=\"svelte-17jdxoj\"> </dd></div> <!></dl>"), hg = /* @__PURE__ */ n("<option></option>"), gg = /* @__PURE__ */ n("<label class=\"svelte-17jdxoj\">DPO JSONL path <input class=\"svelte-17jdxoj\"/></label>"), _g = /* @__PURE__ */ n("<div class=\"two-col svelte-17jdxoj\"><section class=\"panel svelte-17jdxoj\" aria-label=\"Inspect and prepare captures\"><h3 class=\"svelte-17jdxoj\">Inspect &amp; Prepare Captures</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Verification mode <select class=\"svelte-17jdxoj\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <!> <div class=\"field-row svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Dataset output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"svelte-17jdxoj\">Secret policy <select class=\"svelte-17jdxoj\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn svelte-17jdxoj\">Inspect</button> <button type=\"button\" class=\"btn primary svelte-17jdxoj\">Prepare Dataset</button></div> <!></div></section> <section class=\"panel svelte-17jdxoj\" aria-label=\"Plan new distillation job\"><h3 class=\"svelte-17jdxoj\">Plan New Distillation Job</h3> <div class=\"form svelte-17jdxoj\"><label class=\"svelte-17jdxoj\">Base model <input list=\"md-plan-models\" class=\"svelte-17jdxoj\"/></label> <datalist id=\"md-plan-models\"></datalist> <label class=\"svelte-17jdxoj\">Recipe <select class=\"svelte-17jdxoj\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label> <label class=\"svelte-17jdxoj\">SFT JSONL path <input class=\"svelte-17jdxoj\"/></label> <!> <label class=\"svelte-17jdxoj\">Output directory <input class=\"svelte-17jdxoj\"/></label> <label class=\"chk svelte-17jdxoj\"><input type=\"checkbox\" class=\"svelte-17jdxoj\"/> <span>Export &amp; quantize GGUF after training</span></label> <div class=\"row-actions svelte-17jdxoj\"><button type=\"button\" class=\"btn primary svelte-17jdxoj\">Plan Job</button></div></div></section></div>"), e_ = {
	hash: "svelte-17jdxoj",
	code: ".two-col.svelte-17jdxoj {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-17jdxoj {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-17jdxoj h3:where(.svelte-17jdxoj) {font-size:1rem;margin:0;}.form.svelte-17jdxoj {display:grid;gap:10px;}.field-row.svelte-17jdxoj {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}.form.svelte-17jdxoj label:where(.svelte-17jdxoj) {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}.form.svelte-17jdxoj label.chk:where(.svelte-17jdxoj) {align-items:center;display:flex;gap:8px;}input.svelte-17jdxoj,\n  select.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-17jdxoj:focus-visible,\n  select.svelte-17jdxoj:focus-visible,\n  .btn.svelte-17jdxoj:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-17jdxoj {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-17jdxoj {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-17jdxoj:disabled {cursor:not-allowed;opacity:0.5;}.inspect-grid.svelte-17jdxoj {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(2, minmax(0, 1fr));margin:2px 0 0;padding:10px 12px;}.inspect-grid.svelte-17jdxoj dt:where(.svelte-17jdxoj) {color:var(--md-muted);font-size:0.78rem;}.inspect-grid.svelte-17jdxoj dd:where(.svelte-17jdxoj) {font-size:0.85rem;font-weight:600;margin:2px 0 0;}.span-2.svelte-17jdxoj {grid-column:1 / -1;}.warn-text.svelte-17jdxoj {color:var(--md-warn);}"
};
tc(["click"]);
// src/components/CaptureHygienePanel.svelte
var t_ = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-5504rd\"> </button>"), n_ = /* @__PURE__ */ n("<div class=\"chip-bar svelte-5504rd\" aria-label=\"Detected capture files for hygiene\"><span class=\"chip-label svelte-5504rd\">Detected:</span> <!></div>"), r_ = /* @__PURE__ */ n("<div class=\"span-2 svelte-5504rd\"><dt class=\"svelte-5504rd\">Timestamp Range</dt> <dd class=\"svelte-5504rd\"> </dd></div>"), i_ = /* @__PURE__ */ n("<span class=\"pill good svelte-5504rd\">Synthesized</span>"), a_ = /* @__PURE__ */ n("<span class=\"pill svelte-5504rd\"> </span>"), o_ = /* @__PURE__ */ n("<span class=\"pill warn svelte-5504rd\">Secret redacted</span>"), s_ = /* @__PURE__ */ n("<p class=\"sample-line svelte-5504rd\"><strong class=\"svelte-5504rd\">Prompt:</strong> </p>"), c_ = /* @__PURE__ */ n("<p class=\"sample-line svelte-5504rd\"><strong class=\"svelte-5504rd\">Response:</strong> </p>"), l_ = /* @__PURE__ */ n("<article class=\"sample-item svelte-5504rd\"><div class=\"sample-meta svelte-5504rd\"><code> </code> <!> <!> <!></div> <!> <!></article>"), u_ = /* @__PURE__ */ n("<div class=\"subcard svelte-5504rd\" aria-label=\"Sample captured turns\"><div class=\"panel-hdr svelte-5504rd\"><h4 class=\"svelte-5504rd\">Sample Captured Turns (Redacted)</h4> <span class=\"muted svelte-5504rd\"> </span></div> <div class=\"sample-list svelte-5504rd\"></div></div>"), d_ = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-5504rd\"><div><dt class=\"svelte-5504rd\">Valid / Total Lines</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Synthesized / Multi-Draft</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Turns With Secrets</dt> <dd> </dd></div> <div><dt class=\"svelte-5504rd\">File Size</dt> <dd class=\"svelte-5504rd\"> </dd></div> <!></dl> <!>", 1), f_ = /* @__PURE__ */ n("<div class=\"subcard svelte-5504rd\" aria-label=\"Capture prune result\"><div class=\"panel-hdr svelte-5504rd\"><h4 class=\"svelte-5504rd\">Prune Summary</h4> <span> </span></div> <dl class=\"metric-grid svelte-5504rd\"><div><dt class=\"svelte-5504rd\">Before → Kept</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Removed (Age)</dt> <dd class=\"svelte-5504rd\"> </dd></div> <div><dt class=\"svelte-5504rd\">Removed (Secrets)</dt> <dd class=\"svelte-5504rd\"> </dd></div></dl></div>"), p_ = /* @__PURE__ */ n("<section class=\"panel svelte-5504rd\" aria-label=\"Capture inspection and retention pruning\"><h3 class=\"svelte-5504rd\">Capture Inspection &amp; Pruning</h3> <p class=\"muted svelte-5504rd\">Inspect MoA capture logs for secret hits and draft density, then atomically prune old or\n    secret-bearing turns (always preview with Dry-Run first).</p> <div class=\"form svelte-5504rd\"><label class=\"svelte-5504rd\">Capture JSONL path <input placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-5504rd\"/></label> <!> <div class=\"field-row svelte-5504rd\"><label class=\"svelte-5504rd\">Max age in days (optional) <input type=\"number\" min=\"1\" placeholder=\"30\" class=\"svelte-5504rd\"/></label></div> <label class=\"chk svelte-5504rd\"><input type=\"checkbox\" class=\"svelte-5504rd\"/> <span>Drop turns matching credential/secret patterns</span></label> <label class=\"chk svelte-5504rd\"><input type=\"checkbox\" class=\"svelte-5504rd\"/> <span>Also treat email addresses as sensitive</span></label> <div class=\"row-actions svelte-5504rd\"><button type=\"button\" class=\"btn svelte-5504rd\">Inspect File</button> <button type=\"button\" class=\"btn svelte-5504rd\">Preview Prune (Dry-Run)</button> <button type=\"button\" class=\"btn primary svelte-5504rd\">Apply Prune</button></div></div> <!> <!></section>"), m_ = {
	hash: "svelte-5504rd",
	code: ".panel.svelte-5504rd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-5504rd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.panel.svelte-5504rd h3:where(.svelte-5504rd),\n  .subcard.svelte-5504rd h4:where(.svelte-5504rd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-5504rd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-5504rd {display:grid;gap:10px;}.field-row.svelte-5504rd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-5504rd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-5504rd {align-items:center;display:flex;gap:8px;}input.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-5504rd:focus-visible,\n  .btn.svelte-5504rd:focus-visible,\n  .chip.svelte-5504rd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-5504rd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-5504rd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-5504rd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-5504rd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-5504rd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-5504rd {border-color:var(--md-warn);color:var(--md-warn);}.subcard.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.metric-grid.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-5504rd dt:where(.svelte-5504rd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-5504rd dd:where(.svelte-5504rd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-5504rd {grid-column:1 / -1;}.warn-text.svelte-5504rd {color:var(--md-warn);}.chip-bar.svelte-5504rd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-5504rd {color:var(--md-muted);font-size:0.78rem;}.chip.svelte-5504rd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}.sample-list.svelte-5504rd {display:grid;gap:8px;}.sample-item.svelte-5504rd {background:var(--md-panel-strong);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:4px;padding:8px 10px;}.sample-meta.svelte-5504rd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;font-size:0.78rem;}.sample-line.svelte-5504rd {color:var(--md-muted);font-size:0.85rem;margin:0;word-break:break-word;}.sample-line.svelte-5504rd strong:where(.svelte-5504rd) {color:var(--md-fg);font-weight:600;}"
};
tc(["click"]);
// src/components/DatasetIngestPanel.svelte
var h_ = /* @__PURE__ */ n("<dl class=\"metric-grid svelte-1awknn6\"><div><dt class=\"svelte-1awknn6\">Kept Train / Val</dt> <dd class=\"svelte-1awknn6\"> </dd></div> <div><dt class=\"svelte-1awknn6\">Redacted / Dropped</dt> <dd class=\"svelte-1awknn6\"> </dd></div> <div><dt class=\"svelte-1awknn6\">Skipped Invalid</dt> <dd class=\"svelte-1awknn6\"> </dd></div> <div class=\"span-2 svelte-1awknn6\"><dt class=\"svelte-1awknn6\">train_sft.jsonl SHA-256</dt> <dd class=\"svelte-1awknn6\"><code> </code></dd></div></dl>"), g_ = /* @__PURE__ */ n("<section class=\"panel svelte-1awknn6\" aria-label=\"Ingest consented dataset\"><h3 class=\"svelte-1awknn6\">Ingest Consented External Dataset</h3> <p class=\"muted svelte-1awknn6\">Normalize consented <code>chat</code>, <code>tools</code>, <code>completions</code>, or <code>text</code> JSONL files into secret-scrubbed <code>train_sft.jsonl</code> with split\n    SHA-256 provenance.</p> <div class=\"form svelte-1awknn6\"><label class=\"svelte-1awknn6\">Input JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/consented-chat.jsonl\" class=\"svelte-1awknn6\"></textarea></label> <div class=\"field-row svelte-1awknn6\"><label class=\"svelte-1awknn6\">Output directory <input class=\"svelte-1awknn6\"/></label> <label class=\"svelte-1awknn6\">Input format <select class=\"svelte-1awknn6\"><option>auto (detect per line)</option><option>chat (messages[])</option><option>tools (messages[] + tools[])</option><option>completions (prompt + completion)</option><option>text (raw document)</option></select></label> <label class=\"svelte-1awknn6\">Secret policy <select class=\"svelte-1awknn6\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label></div> <div class=\"field-row svelte-1awknn6\"><label class=\"svelte-1awknn6\">Validation JSONL path (optional) <input placeholder=\"/path/to/val.jsonl\" class=\"svelte-1awknn6\"/></label> <label class=\"svelte-1awknn6\">Test JSONL path (optional, hashed only) <input placeholder=\"/path/to/test.jsonl\" class=\"svelte-1awknn6\"/></label></div> <label class=\"chk svelte-1awknn6\"><input type=\"checkbox\" class=\"svelte-1awknn6\"/> <span>Also scrub or drop email addresses</span></label> <div class=\"row-actions svelte-1awknn6\"><button type=\"button\" class=\"btn primary svelte-1awknn6\">Ingest Dataset</button></div></div> <!></section>"), __ = {
	hash: "svelte-1awknn6",
	code: ".panel.svelte-1awknn6 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel.svelte-1awknn6 h3:where(.svelte-1awknn6) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1awknn6 {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1awknn6 {display:grid;gap:10px;}.field-row.svelte-1awknn6 {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1awknn6 {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1awknn6 {align-items:center;display:flex;gap:8px;}input.svelte-1awknn6,\n  select.svelte-1awknn6,\n  textarea.svelte-1awknn6 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}textarea.svelte-1awknn6 {resize:vertical;}input.svelte-1awknn6:focus-visible,\n  select.svelte-1awknn6:focus-visible,\n  textarea.svelte-1awknn6:focus-visible,\n  .btn.svelte-1awknn6:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1awknn6 {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1awknn6 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1awknn6 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1awknn6:disabled {cursor:not-allowed;opacity:0.5;}.metric-grid.svelte-1awknn6 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1awknn6 dt:where(.svelte-1awknn6) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1awknn6 dd:where(.svelte-1awknn6) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.span-2.svelte-1awknn6 {grid-column:1 / -1;}"
};
tc(["click"]);
// src/components/ProfileEditorCard.svelte
var e1 = /* @__PURE__ */ n("<option></option>"), t1 = /* @__PURE__ */ n("<p class=\"val-err svelte-160n7ou\" role=\"alert\"> </p>"), n1 = /* @__PURE__ */ n("<div class=\"subcard svelte-160n7ou\" aria-label=\"Save hardware profile\"><div class=\"panel-hdr svelte-160n7ou\"><h4 class=\"svelte-160n7ou\">Save Hardware Profile</h4> <button type=\"button\" class=\"btn svelte-160n7ou\">Cancel</button></div> <p class=\"muted svelte-160n7ou\">Saves all profile parameters to <code>profiles.json</code> (shared by CLI <code>--profile</code> and Web UI).</p> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\">Profile ID (lowercase, digits, - or _) <input placeholder=\"rtx4090-8b\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Display name <input placeholder=\"RTX 4090 8B Nightly\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Hardware note (optional) <input placeholder=\"24 GiB CUDA workstation\" class=\"svelte-160n7ou\"/></label></div> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\">Base model <input list=\"md-profile-models\" placeholder=\"Qwen/Qwen3-4B\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Recipe <select class=\"svelte-160n7ou\"><option>sft-dpo-lora (SFT + Draft DPO)</option><option>sft-lora (SFT only)</option></select></label> <label class=\"svelte-160n7ou\">Secret policy <select class=\"svelte-160n7ou\"><option>redact</option><option>drop</option><option>off</option></select></label></div> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\"> <input type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Min verified examples <input type=\"number\" min=\"1\" max=\"100000\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">Checkpoint interval (steps) <input type=\"number\" min=\"1\" max=\"10000\" class=\"svelte-160n7ou\"/></label></div> <div class=\"field-row svelte-160n7ou\"><label class=\"svelte-160n7ou\">Max sequence length <input type=\"number\" min=\"128\" max=\"65536\" step=\"128\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">LoRA rank (r) <input type=\"number\" min=\"4\" max=\"256\" step=\"4\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">LoRA alpha <input type=\"number\" min=\"4\" max=\"512\" step=\"4\" class=\"svelte-160n7ou\"/></label> <label class=\"svelte-160n7ou\">GGUF quant type <input list=\"md-profile-quants\" placeholder=\"Q4_K_M\" class=\"svelte-160n7ou\"/></label></div> <div class=\"checks-row svelte-160n7ou\"><label class=\"chk svelte-160n7ou\"><input type=\"checkbox\" class=\"svelte-160n7ou\"/> <span>Export &amp; quantize GGUF</span></label> <label class=\"chk svelte-160n7ou\"><input type=\"checkbox\" class=\"svelte-160n7ou\"/> <span>Recover verified worker drafts</span></label></div> <datalist id=\"md-profile-models\"></datalist> <datalist id=\"md-profile-quants\"></datalist> <!> <div class=\"row-actions svelte-160n7ou\"><button type=\"button\" class=\"btn primary svelte-160n7ou\">Save Profile</button></div></div>"), r1 = {
	hash: "svelte-160n7ou",
	code: ".subcard.svelte-160n7ou {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.panel-hdr.svelte-160n7ou {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.subcard.svelte-160n7ou h4:where(.svelte-160n7ou) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-160n7ou {color:var(--md-muted);font-size:0.85rem;margin:0;}.val-err.svelte-160n7ou {color:var(--md-bad);font-size:0.85rem;margin:0;}.field-row.svelte-160n7ou {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(170px, 1fr));}.checks-row.svelte-160n7ou,\n  .row-actions.svelte-160n7ou {display:flex;flex-wrap:wrap;gap:12px;}label.svelte-160n7ou {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-160n7ou {align-items:center;display:flex;gap:8px;}input.svelte-160n7ou,\n  select.svelte-160n7ou {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-160n7ou:focus-visible,\n  select.svelte-160n7ou:focus-visible,\n  .btn.svelte-160n7ou:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-160n7ou {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-160n7ou {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-160n7ou:disabled {cursor:not-allowed;opacity:0.5;}"
};
tc(["click"]);
// src/components/ProfilePicker.svelte
var i1 = /* @__PURE__ */ n("<span class=\"pill good svelte-wuhoor\">Recommended</span>"), a1 = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Custom</span>"), o1 = /* @__PURE__ */ n("<span class=\"pill svelte-wuhoor\">Edited</span>"), s1 = /* @__PURE__ */ n("<span class=\"pill warn svelte-wuhoor\">Unsaved</span>"), c1 = /* @__PURE__ */ n("<span class=\"card-hw svelte-wuhoor\"> </span>"), l1 = /* @__PURE__ */ n("<button type=\"button\" role=\"radio\"><div class=\"card-top svelte-wuhoor\"><span class=\"card-label svelte-wuhoor\"> </span> <div class=\"badges svelte-wuhoor\"><!> <!> <!></div></div> <!> <span class=\"card-summary svelte-wuhoor\"> </span></button>"), u1 = /* @__PURE__ */ n("<div class=\"picker svelte-wuhoor\"><div class=\"picker-hdr svelte-wuhoor\"><span class=\"picker-title svelte-wuhoor\">Hardware Profile</span> <span class=\"picker-hint svelte-wuhoor\"> </span></div> <div class=\"grid svelte-wuhoor\" role=\"radiogroup\" aria-label=\"Hardware training profile\" tabindex=\"-1\"></div></div>"), d1 = {
	hash: "svelte-wuhoor",
	code: ".picker.svelte-wuhoor {display:grid;gap:8px;}.picker-hdr.svelte-wuhoor {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.picker-title.svelte-wuhoor {color:var(--md-fg);font-size:0.85rem;font-weight:600;}.picker-hint.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.grid.svelte-wuhoor {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));}.card.svelte-wuhoor {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);cursor:pointer;display:grid;font:inherit;gap:4px;padding:10px 12px;text-align:left;}.card.selected.svelte-wuhoor {background:var(--md-panel-strong);border-color:var(--md-accent);}.card.svelte-wuhoor:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.card-top.svelte-wuhoor {align-items:center;display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;}.card-label.svelte-wuhoor {font-size:0.9rem;font-weight:600;}.badges.svelte-wuhoor {display:flex;flex-wrap:wrap;gap:4px;}.card-hw.svelte-wuhoor {color:var(--md-muted);font-size:0.78rem;}.card-summary.svelte-wuhoor {color:var(--md-fg);font-size:0.78rem;margin-top:2px;}.pill.svelte-wuhoor {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:1px 8px;}.pill.good.svelte-wuhoor {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-wuhoor {border-color:var(--md-warn);color:var(--md-warn);}"
};
tc(["keydown", "click"]);
// src/components/DistillWizardTab.svelte
var f1 = /* @__PURE__ */ n("<div class=\"subtabs svelte-1hxpfyd\" role=\"tablist\" aria-label=\"Distillation and data tools\"><button type=\"button\" role=\"tab\">One-Shot Distill</button> <button type=\"button\" role=\"tab\">Capture Hygiene</button> <button type=\"button\" role=\"tab\">Dataset Ingest</button> <button type=\"button\" role=\"tab\">Manual Prepare &amp; Plan</button></div>"), p1 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Save as New Profile…</button>", 1), m1 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-1hxpfyd\"> </button> <button type=\"button\" class=\"btn svelte-1hxpfyd\">Keep</button>", 1), h1 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button>"), g1 = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><!> <!></div>"), _1 = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-1hxpfyd\"> </button>"), e0 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected capture files\"><span class=\"chip-label svelte-1hxpfyd\">Detected:</span> <!></div>"), t0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hxpfyd\">Reset to profile defaults</button>"), n0 = /* @__PURE__ */ n("<div class=\"customize-row svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\"> </button> <!></div>"), r0 = /* @__PURE__ */ n("<option></option>"), i0 = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Benchmark tasks JSONL path (optional, defaults to fleet_sql_tasks.jsonl) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), a0 = /* @__PURE__ */ n("<label class=\"svelte-1hxpfyd\">Holdout tasks JSONL path (optional, blocks eval leakage) <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label>"), o0 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-1hxpfyd\" aria-label=\"Detected task suites\"><span class=\"chip-label svelte-1hxpfyd\">Detected suites:</span> <!></div>"), s0 = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Base evaluation report JSON <input placeholder=\"staging/eval-base.json\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Evaluation tasks JSONL <input placeholder=\"benchmarks/gate0/prompts/exec_tasks.jsonl\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-1hxpfyd\"/></label></div>"), c0 = /* @__PURE__ */ n("<label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Auto-serve candidate GGUF for Go/No-Go gate &amp; automatic slot promotion</span></label> <!>", 1), l0 = /* @__PURE__ */ n("<div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Work directory <input class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Base model <input list=\"md-distill-models\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\">Recipe <select class=\"svelte-1hxpfyd\"><option>sft-dpo-lora (QLoRA SFT + Draft DPO)</option><option>sft-lora (QLoRA SFT only)</option></select></label></div> <datalist id=\"md-distill-models\"></datalist> <div class=\"field-row svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Verification mode <select class=\"svelte-1hxpfyd\"><option>Open-traffic (infer schema + optional holdout)</option><option>Benchmark suite (grade against tasks.jsonl)</option></select></label> <label class=\"svelte-1hxpfyd\">Secret policy <select class=\"svelte-1hxpfyd\"><option>redact (scrub credentials)</option><option>drop (discard secret turns)</option><option>off (no scrubbing)</option></select></label> <label class=\"svelte-1hxpfyd\">Min verified examples (yield gate) <input type=\"number\" min=\"1\" class=\"svelte-1hxpfyd\"/></label> <label class=\"svelte-1hxpfyd\"> <input type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-1hxpfyd\"/></label></div> <!> <!> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Recover verified worker drafts and strip markdown fences</span></label> <label class=\"chk svelte-1hxpfyd\"><input type=\"checkbox\" class=\"svelte-1hxpfyd\"/> <span>Export &amp; quantize GGUF after training</span></label> <!>", 1), u0 = /* @__PURE__ */ n("<section class=\"panel svelte-1hxpfyd\" aria-label=\"Distillation preview or launch report\"><div class=\"panel-hdr svelte-1hxpfyd\"><div class=\"title-row svelte-1hxpfyd\"><h3 class=\"svelte-1hxpfyd\">Distill Result</h3> <span> </span></div> <span class=\"muted svelte-1hxpfyd\">Recipe: <code> </code></span></div> <p class=\"muted svelte-1hxpfyd\"> </p> <dl class=\"metric-grid svelte-1hxpfyd\"><div><dt class=\"svelte-1hxpfyd\">Kept SFT Examples</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Kept DPO Pairs</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Recovered Drafts</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Blocked Eval Leaks</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Redacted / Dropped Secrets</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div> <div><dt class=\"svelte-1hxpfyd\">Capture Lines Read</dt> <dd class=\"svelte-1hxpfyd\"> </dd></div></dl></section>"), d0 = /* @__PURE__ */ n("<div class=\"stack svelte-1hxpfyd\"><!> <div class=\"stack svelte-1hxpfyd\"><section class=\"panel svelte-1hxpfyd\" aria-label=\"One-shot distillation wizard\"><h3 class=\"svelte-1hxpfyd\"> </h3> <p class=\"muted svelte-1hxpfyd\"><!></p> <!> <!> <!> <div class=\"form svelte-1hxpfyd\"><label class=\"svelte-1hxpfyd\">Capture JSONL paths (one per line or comma-separated) <textarea rows=\"2\" placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1hxpfyd\"></textarea></label> <!> <!> <!> <div class=\"row-actions svelte-1hxpfyd\"><button type=\"button\" class=\"btn svelte-1hxpfyd\">Dry-Run Yield Preview</button> <button type=\"button\" class=\"btn primary svelte-1hxpfyd\">Start Distillation</button></div></div></section> <!></div> <div class=\"stack svelte-1hxpfyd\"><!></div> <div class=\"stack svelte-1hxpfyd\"><!></div> <div><!></div></div>"), f0 = {
	hash: "svelte-1hxpfyd",
	code: ".stack.svelte-1hxpfyd {display:grid;gap:14px;}.stack[hidden].svelte-1hxpfyd {display:none;}.subtabs.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.subtab.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.subtab.active.svelte-1hxpfyd {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.panel.svelte-1hxpfyd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}.panel.svelte-1hxpfyd h3:where(.svelte-1hxpfyd) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-1hxpfyd {color:var(--md-muted);font-size:0.85rem;margin:0;}.form.svelte-1hxpfyd {display:grid;gap:10px;}.field-row.svelte-1hxpfyd {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hxpfyd {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}label.chk.svelte-1hxpfyd {align-items:center;display:flex;gap:8px;}input.svelte-1hxpfyd,\n  select.svelte-1hxpfyd,\n  textarea.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}textarea.svelte-1hxpfyd {resize:vertical;}input.svelte-1hxpfyd:focus-visible,\n  select.svelte-1hxpfyd:focus-visible,\n  textarea.svelte-1hxpfyd:focus-visible,\n  .btn.svelte-1hxpfyd:focus-visible,\n  .subtab.svelte-1hxpfyd:focus-visible,\n  .chip.svelte-1hxpfyd:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.row-actions.svelte-1hxpfyd,\n  .customize-row.svelte-1hxpfyd {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hxpfyd {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-1hxpfyd:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hxpfyd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hxpfyd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1hxpfyd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-1hxpfyd {border-color:var(--md-bad);color:var(--md-bad);}.metric-grid.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:8px 12px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));margin:0;padding:10px 12px;}.metric-grid.svelte-1hxpfyd dt:where(.svelte-1hxpfyd) {color:var(--md-muted);font-size:0.78rem;}.metric-grid.svelte-1hxpfyd dd:where(.svelte-1hxpfyd) {font-size:0.85rem;font-weight:600;margin:2px 0 0;word-break:break-all;}.chip-bar.svelte-1hxpfyd {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-1hxpfyd {color:var(--md-muted);font-size:0.78rem;}.chip.svelte-1hxpfyd {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}"
};
tc(["click"]);
// src/components/EvaluateGateTab.svelte
var p0 = /* @__PURE__ */ n("<span class=\"chip-pair svelte-91ll7b\"><code> </code> <button type=\"button\" class=\"chip svelte-91ll7b\">Base</button> <button type=\"button\" class=\"chip svelte-91ll7b\">Tuned</button></span>"), m0 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-91ll7b\" aria-label=\"Detected evaluation reports\"><span class=\"chip-label svelte-91ll7b\">Detected reports:</span> <!></div>"), h0 = /* @__PURE__ */ n("<button type=\"button\" class=\"chip svelte-91ll7b\"> </button>"), g0 = /* @__PURE__ */ n("<div class=\"chip-bar svelte-91ll7b\" aria-label=\"Detected benchmark task suites\"><span class=\"chip-label svelte-91ll7b\">Detected suites:</span> <!></div>"), _0 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-91ll7b\">Use as Base</button> <button type=\"button\" class=\"btn svelte-91ll7b\">Use as Tuned</button>", 1), ev = /* @__PURE__ */ n("<span class=\"muted svelte-91ll7b\"> </span>"), tv = /* @__PURE__ */ n("<div class=\"seg win svelte-91ll7b\"></div>"), nv = /* @__PURE__ */ n("<div class=\"seg tie svelte-91ll7b\"></div>"), rv = /* @__PURE__ */ n("<div class=\"seg loss svelte-91ll7b\"></div>"), iv = /* @__PURE__ */ n("<div class=\"wlt-box svelte-91ll7b\"><div class=\"panel-hdr svelte-91ll7b\"><span class=\"k svelte-91ll7b\">Paired Eval Win / Loss / Tie</span> <span class=\"muted svelte-91ll7b\"> </span></div> <div class=\"wlt-bar svelte-91ll7b\"><!> <!> <!></div></div>"), av = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><span> </span></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"><!></td></tr>"), ov = /* @__PURE__ */ n("<div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Slice</th><th class=\"svelte-91ll7b\">Status</th><th class=\"svelte-91ll7b\">Count</th><th class=\"svelte-91ll7b\">Strict Pass Δ</th><th class=\"svelte-91ll7b\">Reasoning Δ</th><th class=\"svelte-91ll7b\">Grounding Δ</th><th class=\"svelte-91ll7b\">W / L / T</th></tr></thead><tbody></tbody></table></div>"), sv = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"><span> </span></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"muted svelte-91ll7b\"><!></td></tr>"), cv = /* @__PURE__ */ n("<div class=\"diff-section svelte-91ll7b\" aria-label=\"Task-by-task Base vs Tuned diff\"><div class=\"panel-hdr svelte-91ll7b\"><span class=\"k svelte-91ll7b\">Task-by-Task Base vs. Tuned Diff</span> <div class=\"chip-bar svelte-91ll7b\" role=\"group\" aria-label=\"Filter task diffs\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div></div> <div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Task</th><th class=\"svelte-91ll7b\">Slice</th><th class=\"svelte-91ll7b\">Outcome</th><th class=\"svelte-91ll7b\">Score (Base → Tuned)</th><th class=\"svelte-91ll7b\">Reasoning (/60)</th><th class=\"svelte-91ll7b\">Notes</th></tr></thead><tbody></tbody></table></div></div>"), lv = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Comparison verdict\"><div class=\"panel-hdr svelte-91ll7b\"><div class=\"title-row svelte-91ll7b\"><h3 class=\"svelte-91ll7b\">Gate Verdict</h3> <span> </span></div> <!></div> <div class=\"gate-pills svelte-91ll7b\" aria-label=\"Individual gate checks\"><span> </span> <span> </span> <span> </span> <span> </span> <span> </span></div> <dl class=\"delta-grid svelte-91ll7b\"><div><dt class=\"svelte-91ll7b\">Eval Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Reasoning Δ (/60)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Eval Style Δ (/40)</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Control Strict Pass Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Grounding Violation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div> <div><dt class=\"svelte-91ll7b\">Router Escalation Δ</dt> <dd class=\"svelte-91ll7b\"> </dd></div></dl> <!> <!> <!></section>"), uv = /* @__PURE__ */ n("<tr><td class=\"svelte-91ll7b\"><code> </code></td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td><td class=\"svelte-91ll7b\"> </td></tr>"), dv = /* @__PURE__ */ n("<section class=\"panel svelte-91ll7b\" aria-label=\"Live grading summary\"><h3 class=\"svelte-91ll7b\">Live Grade Summary</h3> <div class=\"table-wrap svelte-91ll7b\"><table class=\"svelte-91ll7b\"><thead><tr><th class=\"svelte-91ll7b\">Split</th><th class=\"svelte-91ll7b\">Tasks</th><th class=\"svelte-91ll7b\">Strict Pass</th><th class=\"svelte-91ll7b\">Mean Score</th><th class=\"svelte-91ll7b\">Reasoning /60</th><th class=\"svelte-91ll7b\">Style /40</th><th class=\"svelte-91ll7b\">Grounding</th><th class=\"svelte-91ll7b\">Latency p50 / p95</th></tr></thead><tbody></tbody></table></div></section>"), fv = /* @__PURE__ */ n("<div class=\"stack svelte-91ll7b\"><div class=\"two-col svelte-91ll7b\"><section class=\"panel svelte-91ll7b\" aria-label=\"Go/No-Go report comparison\"><h3 class=\"svelte-91ll7b\">Go/No-Go Gate Comparison</h3> <p class=\"muted svelte-91ll7b\">Compare Base vs. Tuned evaluation JSON reports against pre-registered reasoning, strict\n        pass, control non-regression, grounding, and per-slice gates.</p> <div class=\"form svelte-91ll7b\"><label class=\"svelte-91ll7b\">Base report JSON path <input placeholder=\"staging/eval-base.json\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Tuned report JSON path <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-91ll7b\"/></label> <!> <label class=\"svelte-91ll7b\">Min slice count (optional, default 6) <input type=\"number\" min=\"1\" placeholder=\"6\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Compare Reports</button></div></div></section> <section class=\"panel svelte-91ll7b\" aria-label=\"Live endpoint grader\"><h3 class=\"svelte-91ll7b\">Live Endpoint Grader</h3> <p class=\"muted svelte-91ll7b\">Grade any local OpenAI-compatible <code>/v1</code> endpoint on benchmark splits and save a\n        reproducible evaluation report.</p> <div class=\"form svelte-91ll7b\"><div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Endpoint base URL <input type=\"url\" placeholder=\"http://127.0.0.1:9337/v1\" class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Model ID <input placeholder=\"Qwen3-4B-Q4_K_M\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Benchmark tasks JSONL path <input class=\"svelte-91ll7b\"/></label> <!> <div class=\"field-row svelte-91ll7b\"><label class=\"svelte-91ll7b\">Output report JSON path <input class=\"svelte-91ll7b\"/></label> <label class=\"svelte-91ll7b\">Splits <input placeholder=\"eval,control\" class=\"svelte-91ll7b\"/></label></div> <label class=\"svelte-91ll7b\">Local GGUF path (optional, binds model SHA-256) <input placeholder=\"staging/export/model-Q4_K_M.gguf\" class=\"svelte-91ll7b\"/></label> <div class=\"row-actions svelte-91ll7b\"><button type=\"button\" class=\"btn primary svelte-91ll7b\">Run Live Grade</button> <!></div></div></section></div> <!> <!></div>"), pv = {
	hash: "svelte-91ll7b",
	code: ".stack.svelte-91ll7b {display:grid;gap:14px;}.two-col.svelte-91ll7b {display:grid;gap:14px;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));}.panel.svelte-91ll7b {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.title-row.svelte-91ll7b {align-items:center;display:flex;gap:10px;}.panel.svelte-91ll7b h3:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-91ll7b {color:var(--md-muted);font-size:0.85rem;margin:0;}.k.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.form.svelte-91ll7b {display:grid;gap:10px;}.field-row.svelte-91ll7b {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));}label.svelte-91ll7b {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-91ll7b:focus-visible,\n  .btn.svelte-91ll7b:focus-visible,\n  .chip.svelte-91ll7b:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.chip-bar.svelte-91ll7b {align-items:center;display:flex;flex-wrap:wrap;gap:6px;}.chip-label.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;}.chip-pair.svelte-91ll7b {align-items:center;background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:inline-flex;font-size:0.78rem;gap:6px;padding:2px 6px 2px 10px;}.chip.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:2px 9px;}.chip.active.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.diff-section.svelte-91ll7b {display:grid;gap:8px;}.row-actions.svelte-91ll7b,\n  .gate-pills.svelte-91ll7b {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-91ll7b {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-91ll7b:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-91ll7b {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-91ll7b {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-91ll7b {border-color:var(--md-bad);color:var(--md-bad);}.delta-grid.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px 14px;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));margin:0;padding:12px;}.delta-grid.svelte-91ll7b dt:where(.svelte-91ll7b) {color:var(--md-muted);font-size:0.78rem;}.delta-grid.svelte-91ll7b dd:where(.svelte-91ll7b) {font-size:1rem;font-weight:600;margin:2px 0 0;}.wlt-box.svelte-91ll7b {display:grid;gap:6px;}.wlt-bar.svelte-91ll7b {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;display:flex;height:10px;overflow:hidden;}.seg.win.svelte-91ll7b {background:var(--md-good);}.seg.tie.svelte-91ll7b {background:var(--md-border);}.seg.loss.svelte-91ll7b {background:var(--md-bad);}.table-wrap.svelte-91ll7b {overflow-x:auto;}table.svelte-91ll7b {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-91ll7b,\n  td.svelte-91ll7b {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;}th.svelte-91ll7b {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}"
};
tc(["click"]);
// src/components/LossSparkline.svelte
var mv = /* @__PURE__ */ n("<div class=\"spark-wrap svelte-1p7ogni\"><div class=\"spark-meta svelte-1p7ogni\"><span class=\"k svelte-1p7ogni\"> </span> <span class=\"nums svelte-1p7ogni\"> <strong class=\"svelte-1p7ogni\"> </strong> </span></div> <svg class=\"spark svelte-1p7ogni\" preserveAspectRatio=\"none\" role=\"img\"><polyline fill=\"none\" stroke=\"var(--md-accent)\" stroke-width=\"2\" vector-effect=\"non-scaling-stroke\"></polyline></svg></div>"), hv = {
	hash: "svelte-1p7ogni",
	code: ".spark-wrap.svelte-1p7ogni {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:6px;padding:10px 12px;}.spark-meta.svelte-1p7ogni {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;}.k.svelte-1p7ogni {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.nums.svelte-1p7ogni {color:var(--md-muted);font-size:0.85rem;}.nums.svelte-1p7ogni strong:where(.svelte-1p7ogni) {color:var(--md-fg);font-weight:600;}.spark.svelte-1p7ogni {display:block;height:56px;width:100%;}"
}, 
// src/components/JobInspector.svelte
gv = /* @__PURE__ */ n("· GGUF: <code> </code>", 1), _v = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-7itlk8\">Evaluate in Gate</button>"), ey = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-7itlk8\"> </button>"), ty = /* @__PURE__ */ n("<li> </li>"), ny = /* @__PURE__ */ n("<li class=\"step current svelte-7itlk8\"> </li>"), ry = /* @__PURE__ */ n("<div class=\"subcard svelte-7itlk8\"><h4 class=\"svelte-7itlk8\">Promote Job with Go/No-Go Reports</h4> <p class=\"muted svelte-7itlk8\">Provide Base and Tuned evaluation report JSON paths to run Go/No-Go verification and\n        atomically promote this job's exported GGUF into the active slot.</p> <div class=\"inline-form svelte-7itlk8\"><label class=\"svelte-7itlk8\">Base report JSON (optional) <input placeholder=\"staging/eval-base.json\" class=\"svelte-7itlk8\"/></label> <label class=\"svelte-7itlk8\">Tuned report JSON (optional) <input placeholder=\"staging/eval-tuned.json\" class=\"svelte-7itlk8\"/></label> <label class=\"svelte-7itlk8\">Target slot dir (optional) <input placeholder=\"/var/lib/mesh-distill/slot\" class=\"svelte-7itlk8\"/></label></div> <div class=\"row-actions svelte-7itlk8\"><button type=\"button\" class=\"btn primary svelte-7itlk8\">Verify &amp; Promote Job</button></div></div>"), iy = /* @__PURE__ */ n("· Gate: <strong> </strong>", 1), ay = /* @__PURE__ */ n("<li class=\"svelte-7itlk8\"><span> </span> <strong> </strong> <span class=\"muted svelte-7itlk8\"> </span></li>"), oy = /* @__PURE__ */ n("<p class=\"err-line svelte-7itlk8\"> </p>"), sy = /* @__PURE__ */ n("<div class=\"err-list svelte-7itlk8\"></div>"), cy = /* @__PURE__ */ n("<div class=\"subcard svelte-7itlk8\" aria-label=\"Bundle verification result\"><div class=\"panel-hdr svelte-7itlk8\"><h4 class=\"svelte-7itlk8\">Bundle Integrity</h4> <span> </span></div> <p class=\"muted svelte-7itlk8\">Manifest: <code> </code> <!></p> <ul class=\"checks svelte-7itlk8\"></ul> <!></div>"), ly = /* @__PURE__ */ n("<pre class=\"logs svelte-7itlk8\"> </pre>"), uy = /* @__PURE__ */ n("<p class=\"muted svelte-7itlk8\"> </p>"), dy = /* @__PURE__ */ n("<p class=\"muted svelte-7itlk8\">No worker log lines recorded yet.</p>"), fy = /* @__PURE__ */ n("<h4 class=\"svelte-7itlk8\">Eval Server Log</h4> <pre class=\"logs svelte-7itlk8\"> </pre>", 1), py = /* @__PURE__ */ n("<section class=\"panel svelte-7itlk8\"><div class=\"panel-hdr svelte-7itlk8\"><div><h3 class=\"svelte-7itlk8\"> </h3> <p class=\"muted svelte-7itlk8\">Output: <code> </code> <!></p></div> <div class=\"row-actions svelte-7itlk8\"><button type=\"button\" class=\"btn svelte-7itlk8\">Verify Bundle</button> <!> <!> <button type=\"button\" class=\"btn svelte-7itlk8\">Close</button></div></div> <ol class=\"stepper svelte-7itlk8\" aria-label=\"Job lifecycle stages\"><!> <!></ol> <!> <!> <!> <div class=\"log-controls svelte-7itlk8\"><label class=\"filter-label svelte-7itlk8\">Filter logs <input type=\"search\" placeholder=\"Search worker or eval logs…\" class=\"svelte-7itlk8\"/></label> <label class=\"tail-label svelte-7itlk8\">Tail lines <select class=\"svelte-7itlk8\"><option>80 lines</option><option>200 lines</option><option>500 lines</option></select></label></div> <!> <!></section>"), my = {
	hash: "svelte-7itlk8",
	code: ".panel.svelte-7itlk8 {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-7itlk8 {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel-hdr.svelte-7itlk8 h3:where(.svelte-7itlk8),\n  .panel.svelte-7itlk8 h4:where(.svelte-7itlk8) {font-size:1rem;font-weight:600;margin:0;}.muted.svelte-7itlk8 {color:var(--md-muted);font-size:0.85rem;margin:0;}.row-actions.svelte-7itlk8 {display:flex;flex-wrap:wrap;gap:6px;}.btn.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-7itlk8 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-7itlk8:disabled {cursor:not-allowed;opacity:0.5;}.btn.svelte-7itlk8:focus-visible,\n  input.svelte-7itlk8:focus-visible,\n  select.svelte-7itlk8:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.pill.svelte-7itlk8 {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-7itlk8 {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-7itlk8 {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-7itlk8 {border-color:var(--md-bad);color:var(--md-bad);}.stepper.svelte-7itlk8 {display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;}.step.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.step.done.svelte-7itlk8 {border-color:var(--md-good);color:var(--md-good);}.step.current.svelte-7itlk8 {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.subcard.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);display:grid;gap:10px;padding:12px;}.inline-form.svelte-7itlk8 {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));}.log-controls.svelte-7itlk8 {display:flex;flex-wrap:wrap;gap:10px;}.filter-label.svelte-7itlk8 {flex:1;min-width:220px;}.tail-label.svelte-7itlk8 {min-width:130px;}label.svelte-7itlk8 {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-7itlk8,\n  select.svelte-7itlk8 {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}.checks.svelte-7itlk8 {display:grid;gap:6px;list-style:none;margin:0;padding:0;}.checks.svelte-7itlk8 li:where(.svelte-7itlk8) {align-items:center;display:flex;flex-wrap:wrap;font-size:0.85rem;gap:8px;}.err-list.svelte-7itlk8 {display:grid;gap:4px;}.err-line.svelte-7itlk8 {color:var(--md-bad);font-size:0.85rem;margin:0;}.logs.svelte-7itlk8 {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;max-height:280px;overflow:auto;padding:10px 12px;white-space:pre-wrap;}"
};
tc(["click", "change"]);
// src/components/JobsTab.svelte
var hy = (e, t = f, n = f) => {
	var r = n2(), i = sa(r), a = (e) => {
		var r = gy(), i = B(r);
		Q(i, "aria-valuemin", 0), Q(i, "aria-valuemax", 100);
		var a = V(i), o = H(i, 2), s = B(o), c = H(s), l = (e) => {
			var n = cf();
			U(() => q(n, `(${t().progress.completed ?? ""}/${t().progress.total ?? ""})`)), K(e, n);
		};
		J(c, (e) => {
			t().progress?.completed != null && t().progress?.total != null && e(l);
		}), I(o), I(r), U(() => {
			Q(i, "aria-label", `${t().id ?? ""} progress`), Q(i, "aria-valuenow", n()), em(a, `width: ${n() ?? ""}%`), q(s, `${t().progress?.stage ?? ""} ${n() ?? ""}% `);
		}), K(e, r);
	}, o = (e) => {
		var n = _y(), r = V(n, !0);
		U(() => q(r, t().progress.stage)), K(e, n);
	}, s = (e) => {
		K(e, e2());
	};
	J(i, (e) => {
		n() === null ? t().progress?.stage ? e(o, 1) : e(s, -1) : e(a);
	});
	var c = H(i, 2), l = (e) => {
		var n = t2(), r = B(n), i = (e) => {
			var n = cf();
			U((e) => q(n, `loss ${e ?? ""}`), [() => t().progress.loss.toFixed(4)]), K(e, n);
		};
		J(r, (e) => {
			t().progress?.loss != null && e(i);
		});
		var a = H(r, 2), o = (e) => {
			K(e, cf("·"));
		};
		J(a, (e) => {
			t().progress?.loss != null && t().progress?.message && e(o);
		});
		var s = H(a, 2), c = (e) => {
			var n = cf();
			U(() => q(n, t().progress.message)), K(e, n);
		};
		J(s, (e) => {
			t().progress?.message && e(c);
		}), I(n), K(e, n);
	};
	J(c, (e) => {
		(t().progress?.loss != null || t().progress?.message) && e(l);
	}), K(e, r);
}, gy = /* @__PURE__ */ n("<div class=\"prog svelte-66ywof\"><div class=\"bar svelte-66ywof\" role=\"progressbar\"><div class=\"fill svelte-66ywof\"></div></div> <span> <!></span></div>"), _y = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\"> </span>"), e2 = /* @__PURE__ */ n("<span class=\"muted svelte-66ywof\">—</span>"), t2 = /* @__PURE__ */ n("<div class=\"muted svelte-66ywof\"><!> <!> <!></div>"), n2 = /* @__PURE__ */ n("<!> <!>", 1), r2 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">Loading distillation jobs…</p>"), i2 = /* @__PURE__ */ n("<p class=\"muted svelte-66ywof\">No distillation jobs yet. Use <strong>Distill &amp; Data</strong> or run <code>mesh-distill distill</code>.</p>"), a2 = /* @__PURE__ */ n("<div class=\"toolbar svelte-66ywof\"><div class=\"chip-bar svelte-66ywof\" role=\"group\" aria-label=\"Filter jobs by status\"><button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button> <button type=\"button\"> </button></div> <input type=\"search\" class=\"job-search svelte-66ywof\" aria-label=\"Search jobs\" placeholder=\"Filter by ID, model, or detail…\"/></div>"), o2 = /* @__PURE__ */ n("<div class=\"empty-filter svelte-66ywof\"><p class=\"muted svelte-66ywof\">No jobs match the current filter.</p> <button type=\"button\" class=\"btn svelte-66ywof\">Reset filters</button></div>"), s2 = /* @__PURE__ */ n("<div class=\"detail svelte-66ywof\"> </div>"), c2 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-66ywof\"> </button>"), l2 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\"> </button>"), u2 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn danger svelte-66ywof\"> </button> <button type=\"button\" class=\"btn svelte-66ywof\">Keep</button>", 1), d2 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-66ywof\">Delete</button>"), f2 = /* @__PURE__ */ n("<tr><td class=\"svelte-66ywof\"><button type=\"button\" class=\"link svelte-66ywof\"> </button> <!> <!></td><td class=\"svelte-66ywof\"><div> </div> <div class=\"muted svelte-66ywof\"> </div></td><td class=\"svelte-66ywof\"><span> </span></td><td class=\"svelte-66ywof\"><!></td><td class=\"row-actions svelte-66ywof\"><!> <!> <!> <button type=\"button\" class=\"btn svelte-66ywof\"> </button> <!></td></tr>"), p2 = /* @__PURE__ */ n("<div class=\"table-wrap svelte-66ywof\"><table class=\"svelte-66ywof\"><thead><tr><th class=\"svelte-66ywof\">Job</th><th class=\"svelte-66ywof\">Model &amp; Recipe</th><th class=\"svelte-66ywof\">Phase</th><th class=\"svelte-66ywof\">Progress</th><th class=\"svelte-66ywof\">Actions</th></tr></thead><tbody></tbody></table></div>"), m2 = /* @__PURE__ */ n("<section class=\"panel svelte-66ywof\" aria-label=\"Distillation jobs\"><!></section> <!>", 1), h2 = {
	hash: "svelte-66ywof",
	code: ".panel.svelte-66ywof {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.toolbar.svelte-66ywof {align-items:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;}.chip-bar.svelte-66ywof {display:flex;flex-wrap:wrap;gap:6px;}.chip.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;padding:3px 10px;}.chip.active.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);font-weight:600;}.job-search.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;font-size:0.85rem;min-width:210px;padding:5px 10px;}.muted.svelte-66ywof,\n  .detail.svelte-66ywof {color:var(--md-muted);font-size:0.85rem;margin:0;}.detail.svelte-66ywof {font-size:0.78rem;margin-top:2px;}.table-wrap.svelte-66ywof {overflow-x:auto;}table.svelte-66ywof {border-collapse:collapse;font-size:0.9rem;width:100%;}th.svelte-66ywof,\n  td.svelte-66ywof {border-bottom:1px solid var(--md-border-soft);padding:10px;text-align:left;vertical-align:top;}th.svelte-66ywof {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.03em;text-transform:uppercase;}tr.selected.svelte-66ywof {background:var(--md-panel);}.link.svelte-66ywof {background:none;border:none;border-radius:var(--md-radius);color:var(--md-accent);cursor:pointer;font:inherit;font-weight:600;padding:0;}.link.svelte-66ywof:focus-visible,\n  .btn.svelte-66ywof:focus-visible,\n  .chip.svelte-66ywof:focus-visible,\n  .job-search.svelte-66ywof:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-66ywof {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.danger.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.btn.svelte-66ywof:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-66ywof {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;white-space:nowrap;}.pill.good.svelte-66ywof {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-66ywof {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-66ywof {border-color:var(--md-bad);color:var(--md-bad);}.prog.svelte-66ywof {display:grid;font-size:0.78rem;gap:4px;min-width:140px;}.bar.svelte-66ywof {background:var(--md-panel);border:1px solid var(--md-border-soft);border-radius:999px;height:6px;overflow:hidden;}.fill.svelte-66ywof {background:var(--md-accent);height:100%;}.row-actions.svelte-66ywof,\n  .empty-filter.svelte-66ywof {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}"
};
tc(["click"]);
// src/components/ModelSlotTab.svelte
var g2 = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\"><code> </code></p>"), _2 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1hqtlak\">Rollback to Previous</button>"), e4 = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Present</span>"), t4 = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Missing on Disk</span>"), n4 = /* @__PURE__ */ n("<span class=\"pill good svelte-1hqtlak\">Verified</span>"), r4 = /* @__PURE__ */ n("<span class=\"pill bad svelte-1hqtlak\">Digest Mismatch</span>"), i4 = /* @__PURE__ */ n("<span class=\"pill svelte-1hqtlak\">Unchecked</span>"), a4 = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">(file not on disk)</span>"), o4 = /* @__PURE__ */ n("<code> </code> <!>", 1), s4 = /* @__PURE__ */ n("<span class=\"muted svelte-1hqtlak\">None recorded</span>"), c4 = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Active GGUF</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Size</dt> <dd class=\"svelte-1hqtlak\"> </dd> <dt class=\"svelte-1hqtlak\">SHA-256</dt> <dd class=\"inline-meta svelte-1hqtlak\"><code> </code> <!></dd> <dt class=\"svelte-1hqtlak\">Rollback Target</dt> <dd class=\"svelte-1hqtlak\"><!></dd></dl>"), l4 = /* @__PURE__ */ n("<p class=\"muted svelte-1hqtlak\">No promoted model in <code> </code> yet. Promote a verified\n        job that passes the Go/No-Go gate to activate it here.</p>"), u4 = /* @__PURE__ */ n("<option></option>"), d4 = /* @__PURE__ */ n("<dl class=\"kv svelte-1hqtlak\"><dt class=\"svelte-1hqtlak\">Fused SafeTensors</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">BF16 GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd> <dt class=\"svelte-1hqtlak\">Quantized GGUF</dt> <dd class=\"svelte-1hqtlak\"><code> </code></dd></dl> <pre class=\"cmd svelte-1hqtlak\"> </pre>", 1), f4 = /* @__PURE__ */ n("<div class=\"stack svelte-1hqtlak\"><section class=\"panel svelte-1hqtlak\" aria-label=\"Promoted model slot\"><div class=\"panel-hdr svelte-1hqtlak\"><div><h3 class=\"svelte-1hqtlak\">Promoted Model Slot</h3> <!></div> <!></div> <!></section> <section class=\"panel svelte-1hqtlak\" aria-label=\"GGUF export plan preview\"><h3 class=\"svelte-1hqtlak\">GGUF Export Plan Preview</h3> <p class=\"muted svelte-1hqtlak\">Inspect the exact SafeTensors → BF16 GGUF → quantized GGUF paths and commands without\n      modifying disk.</p> <div class=\"field-row svelte-1hqtlak\"><label class=\"svelte-1hqtlak\">Base model <input list=\"md-slot-models\" class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Adapter directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Work directory <input class=\"svelte-1hqtlak\"/></label> <label class=\"svelte-1hqtlak\">Quant type <input list=\"md-quant-types\" placeholder=\"Q4_K_M\" class=\"svelte-1hqtlak\"/></label></div> <datalist id=\"md-slot-models\"></datalist> <datalist id=\"md-quant-types\"></datalist> <div class=\"row-actions svelte-1hqtlak\"><button type=\"button\" class=\"btn primary svelte-1hqtlak\">Preview Export Plan</button></div> <!></section></div>"), p4 = {
	hash: "svelte-1hqtlak",
	code: ".stack.svelte-1hqtlak {display:grid;gap:14px;}.panel.svelte-1hqtlak {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.panel-hdr.svelte-1hqtlak {align-items:flex-start;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;}.panel.svelte-1hqtlak h3:where(.svelte-1hqtlak) {font-size:1rem;font-weight:600;margin:0 0 2px;}.muted.svelte-1hqtlak {color:var(--md-muted);font-size:0.85rem;margin:0;}.kv.svelte-1hqtlak {display:grid;gap:10px 16px;grid-template-columns:minmax(130px, auto) 1fr;margin:0;}.kv.svelte-1hqtlak dt:where(.svelte-1hqtlak) {color:var(--md-muted);font-size:0.85rem;font-weight:600;}.kv.svelte-1hqtlak dd:where(.svelte-1hqtlak) {font-size:0.9rem;margin:0;word-break:break-all;}.inline-meta.svelte-1hqtlak,\n  .row-actions.svelte-1hqtlak {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.field-row.svelte-1hqtlak {display:grid;gap:10px;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));}label.svelte-1hqtlak {color:var(--md-fg);display:grid;font-size:0.85rem;gap:4px;}input.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);font:inherit;min-width:0;padding:6px 10px;}input.svelte-1hqtlak:focus-visible,\n  .btn.svelte-1hqtlak:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.btn.svelte-1hqtlak {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-1hqtlak {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-1hqtlak:disabled {cursor:not-allowed;opacity:0.5;}.pill.svelte-1hqtlak {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1hqtlak {border-color:var(--md-good);color:var(--md-good);}.pill.bad.svelte-1hqtlak {border-color:var(--md-bad);color:var(--md-bad);}.cmd.svelte-1hqtlak {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;white-space:pre-wrap;}"
};
tc(["click"]);
// src/components/SetupChecklist.svelte
var m4 = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\">Enable idle-GPU inference observation</strong> <p class=\"svelte-jm17rt\">In <code>~/.mesh-llm/config.toml</code>, add or update <code></code> under your existing <code>[[plugin]]</code> entry for <code> </code> (or add the full stanza below if none exists), then restart:</p> <pre class=\"snippet svelte-jm17rt\"> </pre></div> <div class=\"btn-group svelte-jm17rt\"><button type=\"button\" class=\"btn svelte-jm17rt\">Copy Line</button> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Stanza</button></div></div>"), h4 = /* @__PURE__ */ n(" <code> </code>)", 1), g4 = /* @__PURE__ */ n("Capture inspection/pruning, dataset verification, live endpoint grading, Go/No-Go\n                comparison, and slot promotion all work on CPU. Local LoRA/DPO training requires an\n                NVIDIA CUDA or Apple Silicon GPU<!>.", 1), _4 = /* @__PURE__ */ n("Missing packages: <code> </code>.\n                Bootstrap the managed worker venv with:", 1), e3 = /* @__PURE__ */ n("<pre class=\"snippet svelte-jm17rt\"></pre>"), t3 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn primary svelte-jm17rt\"> </button>"), n3 = /* @__PURE__ */ n("<div class=\"btn-group svelte-jm17rt\"><!> <button type=\"button\" class=\"btn svelte-jm17rt\">Copy Command</button></div>"), r3 = /* @__PURE__ */ n("<div class=\"item svelte-jm17rt\"><div class=\"item-body svelte-jm17rt\"><strong class=\"svelte-jm17rt\"> </strong> <p class=\"svelte-jm17rt\"><!></p> <!></div> <!></div>"), i3 = /* @__PURE__ */ n("<section class=\"checklist svelte-jm17rt\" aria-label=\"Setup checklist\"><div class=\"checklist-hdr svelte-jm17rt\"><h3 class=\"svelte-jm17rt\">Setup Checklist</h3> <span class=\"sub svelte-jm17rt\">Complete these items before starting local GPU training.</span></div> <div class=\"items svelte-jm17rt\"><!> <!></div></section>"), a3 = {
	hash: "svelte-jm17rt",
	code: ".checklist.svelte-jm17rt {background:var(--md-panel-strong);border:1px solid var(--md-warn);border-radius:var(--md-radius-lg);display:grid;gap:12px;padding:14px 16px;}.checklist-hdr.svelte-jm17rt {align-items:baseline;display:flex;flex-wrap:wrap;gap:8px 12px;}.checklist-hdr.svelte-jm17rt h3:where(.svelte-jm17rt) {color:var(--md-warn);font-size:1rem;font-weight:600;margin:0;}.sub.svelte-jm17rt {color:var(--md-muted);font-size:0.85rem;}.items.svelte-jm17rt {display:grid;gap:12px;}.item.svelte-jm17rt {align-items:flex-start;border-top:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-top:12px;}.item-body.svelte-jm17rt {display:grid;flex:1;gap:6px;min-width:240px;}.item-body.svelte-jm17rt strong:where(.svelte-jm17rt) {font-size:0.9rem;}.item-body.svelte-jm17rt p:where(.svelte-jm17rt) {color:var(--md-muted);font-size:0.85rem;margin:0;}.snippet.svelte-jm17rt {background:var(--md-bg);border:1px solid var(--md-border-soft);border-radius:var(--md-radius);font-size:0.85rem;margin:0;overflow-x:auto;padding:10px 12px;}.btn-group.svelte-jm17rt {display:flex;flex-wrap:wrap;gap:8px;}.btn.svelte-jm17rt {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.primary.svelte-jm17rt {background:var(--md-accent);border-color:var(--md-accent);color:var(--md-accent-ink);}.btn.svelte-jm17rt:disabled {cursor:not-allowed;opacity:0.5;}.btn.svelte-jm17rt:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
tc(["click"]);
// src/components/StatusCards.svelte
var o3 = /* @__PURE__ */ n("<span> </span>"), s3 = /* @__PURE__ */ n("· Job: <code class=\"svelte-197eovd\"> </code>", 1), c3 = /* @__PURE__ */ n("· Auto-Distill on <!>", 1), l3 = /* @__PURE__ */ n(" <!> <!>", 1), u3 = /* @__PURE__ */ n("<span class=\"pill svelte-197eovd\">Unified</span>"), d3 = /* @__PURE__ */ n(" <!>", 1), f3 = /* @__PURE__ */ n("<!> <!> <!> <!>", 1), p3 = /* @__PURE__ */ n("<!> <!>", 1), m3 = /* @__PURE__ */ n("<section class=\"stats svelte-197eovd\" aria-label=\"System overview\"><div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Supervisor</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Compute &amp; Storage</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div> <div class=\"stat svelte-197eovd\"><span class=\"k svelte-197eovd\">Toolchain &amp; Worker</span> <span class=\"v svelte-197eovd\"><!></span> <span class=\"hint svelte-197eovd\"><!></span></div></section>"), h3 = {
	hash: "svelte-197eovd",
	code: ".stats.svelte-197eovd {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.stat.svelte-197eovd {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:grid;gap:8px;padding:14px 16px;}.k.svelte-197eovd {color:var(--md-muted);font-size:0.78rem;letter-spacing:0.03em;text-transform:uppercase;}.v.svelte-197eovd {font-size:1rem;font-weight:600;}.hint.svelte-197eovd {color:var(--md-muted);font-size:0.85rem;line-height:1.4;}code.svelte-197eovd {color:var(--md-fg);font-size:0.85rem;}.pill.svelte-197eovd {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-197eovd {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-197eovd {border-color:var(--md-warn);color:var(--md-warn);}.pill.bad.svelte-197eovd {border-color:var(--md-bad);color:var(--md-bad);}"
}, 
// src/DistillPage.svelte
g3 = /* @__PURE__ */ n("<span class=\"ver svelte-1qah6rb\"> </span>"), _3 = /* @__PURE__ */ n("<button type=\"button\">Evaluate &amp; Gate</button>"), e6 = /* @__PURE__ */ n("<button type=\"button\">Model Slot</button>"), t6 = /* @__PURE__ */ n("<span> </span>"), n6 = /* @__PURE__ */ n("<div><div class=\"alert-body svelte-1qah6rb\"><strong> </strong> <!></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Dismiss</button></div>"), r6 = /* @__PURE__ */ n("<code class=\"slot-strip-name svelte-1qah6rb\"> </code> <span> </span>", 1), i6 = /* @__PURE__ */ n("<span class=\"slot-strip-empty svelte-1qah6rb\">No promoted model yet</span>"), a6 = /* @__PURE__ */ n("<button type=\"button\" class=\"btn svelte-1qah6rb\">Rollback</button>"), o6 = /* @__PURE__ */ n("<section class=\"slot-strip svelte-1qah6rb\" aria-label=\"Promoted model slot summary\"><div class=\"slot-strip-info svelte-1qah6rb\"><span class=\"slot-strip-label svelte-1qah6rb\">Promoted Slot</span> <!></div> <div class=\"slot-strip-actions svelte-1qah6rb\"><!> <button type=\"button\" class=\"btn svelte-1qah6rb\">Slot Details</button></div></section>"), s6 = /* @__PURE__ */ n("<!> <!>", 1), c6 = /* @__PURE__ */ n("<div class=\"shell svelte-1qah6rb\"><header class=\"page-hdr svelte-1qah6rb\"><div><div class=\"title-row svelte-1qah6rb\"><h2 class=\"svelte-1qah6rb\"> </h2> <!></div> <p class=\"sub svelte-1qah6rb\">Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.</p></div> <div class=\"hdr-actions svelte-1qah6rb\"><div class=\"mode-switch svelte-1qah6rb\" role=\"group\" aria-label=\"View mode\"><button type=\"button\">Simple</button> <button type=\"button\">Advanced</button></div> <button type=\"button\" class=\"btn svelte-1qah6rb\">Refresh</button></div></header> <!> <!> <nav class=\"tabs svelte-1qah6rb\" aria-label=\"Distillation views\"><button type=\"button\"> </button> <!> <button type=\"button\"> </button> <!></nav> <!> <!> <div><!></div> <div><!></div> <div><!></div></div>"), l6 = {
	hash: "svelte-1qah6rb",
	code: ".shell.svelte-1qah6rb {color:var(--md-fg);display:grid;gap:16px;width:100%;}.page-hdr.svelte-1qah6rb {align-items:flex-start;border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding-bottom:12px;}.title-row.svelte-1qah6rb {align-items:center;display:flex;gap:8px;}.page-hdr.svelte-1qah6rb h2:where(.svelte-1qah6rb) {font-size:1.25rem;font-weight:600;margin:0;}.ver.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;color:var(--md-muted);font-size:0.78rem;padding:2px 9px;}.sub.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;margin:4px 0 0;}.tabs.svelte-1qah6rb {border-bottom:1px solid var(--md-border-soft);display:flex;flex-wrap:wrap;gap:8px;padding-bottom:8px;}.tab.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.9rem;padding:6px 12px;}.tab.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.hdr-actions.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;}.mode-switch.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);display:inline-flex;padding:2px;}.mode-btn.svelte-1qah6rb {background:transparent;border:1px solid transparent;border-radius:var(--md-radius);color:var(--md-muted);cursor:pointer;font:inherit;font-size:0.85rem;padding:4px 10px;}.mode-btn.active.svelte-1qah6rb {background:var(--md-panel-strong);border-color:var(--md-border);color:var(--md-fg);font-weight:600;}.mode-btn.svelte-1qah6rb:focus-visible,\n  .tab.svelte-1qah6rb:focus-visible,\n  .btn.svelte-1qah6rb:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}.slot-strip.svelte-1qah6rb {align-items:center;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;padding:10px 14px;}.slot-strip-info.svelte-1qah6rb {align-items:center;display:flex;flex-wrap:wrap;gap:8px;min-width:0;}.slot-strip-label.svelte-1qah6rb {color:var(--md-muted);font-size:0.78rem;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;}.slot-strip-name.svelte-1qah6rb {font-size:0.85rem;font-weight:600;}.slot-strip-empty.svelte-1qah6rb {color:var(--md-muted);font-size:0.85rem;}.slot-strip-actions.svelte-1qah6rb {display:flex;flex-wrap:wrap;gap:8px;}.pill.svelte-1qah6rb {border:1px solid var(--md-border);border-radius:999px;display:inline-block;font-size:0.78rem;font-weight:600;padding:2px 9px;}.pill.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.pill.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.btn.svelte-1qah6rb {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.85rem;padding:6px 12px;}.btn.svelte-1qah6rb:disabled {cursor:not-allowed;opacity:0.5;}.alert.svelte-1qah6rb {align-items:flex-start;background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius);display:flex;flex-wrap:wrap;font-size:0.85rem;gap:10px;justify-content:space-between;padding:10px 12px;}.alert-body.svelte-1qah6rb {display:grid;gap:2px;min-width:0;}.alert.good.svelte-1qah6rb {border-color:var(--md-good);color:var(--md-good);}.alert.warn.svelte-1qah6rb {border-color:var(--md-warn);color:var(--md-warn);}.alert.bad.svelte-1qah6rb {border-color:var(--md-bad);color:var(--md-bad);}"
};
function u6(e, t) {
	ct(t, !0), gp(e, l6);
	let n = /* @__PURE__ */ R(mi(function() {
		try {
			return window.localStorage.getItem("mesh-distill.ui-mode") === "advanced" ? "advanced" : "simple";
		} catch {
			return "simple";
		}
	}())), r = /* @__PURE__ */ R("jobs"), i = /* @__PURE__ */ R(!0);
	function a(e) {
		z(n, mi(e)), function(e) {
			try {
				window.localStorage.setItem(cg, e);
			} catch {}
		}(e), e === "simple" && (W(r) === "evaluate" || W(r) === "slot") && z(r, "jobs");
	}
	let o = /* @__PURE__ */ R(null), s = /* @__PURE__ */ R(null), c = /* @__PURE__ */ R(null), l = /* @__PURE__ */ R(null), u = /* @__PURE__ */ R(null), d = /* @__PURE__ */ R(rg), f = /* @__PURE__ */ R(null), m = /* @__PURE__ */ R([]), h = /* @__PURE__ */ R(null), g = /* @__PURE__ */ R(null), _ = /* @__PURE__ */ R(null), v = /* @__PURE__ */ R(80), y = /* @__PURE__ */ R(null), b = /* @__PURE__ */ R(null), x = /* @__PURE__ */ R(null), S = /* @__PURE__ */ R(null), C = /* @__PURE__ */ R(null), w = /* @__PURE__ */ R(null), T = /* @__PURE__ */ R(null), E = /* @__PURE__ */ R(null), D = /* @__PURE__ */ R(null), ee = 0, O = !0, k = null, te = 0, ne = 0;
	async function A(e = !1, n = !1) {
		if (n && (k !== null || document.hidden)) return;
		k?.abort();
		let r = new AbortController();
		k = r;
		try {
			let n = [
				nh(t.host, "status", {}, r.signal),
				nh(t.host, "list_jobs", {}, r.signal),
				nh(t.host, "slot_status", {}, r.signal)
			];
			e && (n.push(nh(t.host, "check", {}, r.signal)), n.push(nh(t.host, "list_profiles", {}, r.signal).catch(() => null)), n.push(nh(t.host, "discover_paths", {}, r.signal).catch(() => null)));
			let [i, a, s, c, p, y] = await Promise.all(n);
			if (!O || r.signal.aborted) return;
			z(l, i), z(m, (a.jobs ?? []).slice()), z(h, s), c && z(u, c);
			let b = p?.profiles;
			b && b.length > 0 && z(d, b.slice()), y && z(f, y);
			let x = W(g);
			if (x) {
				let e = ++ne, n = await nh(t.host, "job_logs", {
					job_id: x,
					lines: W(v)
				}, r.signal);
				if (!O || r.signal.aborted) return;
				W(g) === x && e === ne && z(_, n);
			}
			te = 0, (W(o)?.title === "Refresh failed" || W(o)?.title === "Connection interrupted") && z(o, null);
		} catch (e) {
			if (r.signal.aborted || !O) return;
			n ? (te += 1) >= 2 && z(o, {
				tone: "warn",
				title: "Connection interrupted",
				detail: `Retrying automatically… (${eg(e)})`
			}) : (te = 0, z(o, {
				tone: "bad",
				title: "Refresh failed",
				detail: eg(e)
			}));
		} finally {
			k === r && (k = null), O && !r.signal.aborted && z(i, !1);
		}
	}
	function j(e, n, r) {
		z(o, {
			tone: e,
			title: n,
			detail: r
		}), t.host.notifications.show({
			title: n,
			description: r,
			tone: e === "good" ? "success" : e === "bad" ? "error" : "warning"
		});
	}
	async function M(e, t, n = null, r = !1) {
		z(s, mi(e)), z(c, mi(n)), z(o, null);
		try {
			return await t(), await A(r, !1), !0;
		} catch (t) {
			let n = eg(t);
			return j("bad", `${e} failed`, n), !1;
		} finally {
			z(s, null), z(c, null);
		}
	}
	async function re(e, n) {
		let r = ++ne;
		try {
			let i = await nh(t.host, "job_logs", {
				job_id: e,
				lines: n
			});
			if (!O || W(g) !== e || r !== ne) return;
			z(_, i);
		} catch (t) {
			if (!O || W(g) !== e || r !== ne) return;
			z(_, null), z(o, {
				tone: "bad",
				title: "Failed loading logs",
				detail: eg(t)
			});
		}
	}
	async function N(e) {
		W(g) === e ? (ne += 1, z(g, null), z(_, null)) : (z(g, mi(e)), z(_, null), await re(e, W(v)));
	}
	function ie(e) {
		z(v, mi(e)), W(g) && re(W(g), e);
	}
	function ae(e) {
		M("Run job", async () => {
			await nh(t.host, "run_job", { job_id: e }), j("good", "Training started", e);
		}, e);
	}
	function oe(e) {
		M("Cancel job", async () => {
			await nh(t.host, "cancel_job", { job_id: e }), j("warn", "Job cancelled", e);
		}, e);
	}
	function se(e) {
		M("Promote job", async () => {
			await nh(t.host, "promote_job", e), j("good", "Model promoted", e.job_id);
		}, e.job_id);
	}
	function F(e) {
		M("Delete job", async () => {
			await nh(t.host, "delete_job", { job_id: e }), W(g) === e && (z(g, null), z(_, null)), j("good", "Job deleted", `${e} removed from job list (artifacts on disk kept)`);
		}, e);
	}
	function ce(e) {
		M("Verify bundle", async () => {
			let n = await nh(t.host, "verify_bundle", { path: e });
			z(y, n), t.host.notifications.show({
				title: `Bundle ${n.status}`,
				description: n.manifest_path,
				tone: n.status === "verified" ? "success" : "warning"
			});
		});
	}
	function de(e) {
		let t = e.spec.post_train?.promote, n = W(f)?.eval_report_paths ?? [], i = t?.base_report_path ?? n.find((e) => e.toLowerCase().includes("base")) ?? n[0], o = t?.tuned_report_path ?? n.find((t) => t.toLowerCase().includes("tuned") || t.startsWith(e.spec.output_dir)) ?? n.find((e) => e !== i);
		ee += 1, z(D, {
			id: ee,
			basePath: i,
			tunedPath: o
		}), a("advanced"), z(r, "evaluate");
	}
	function fe() {
		M("Rollback slot", async () => {
			await nh(t.host, "rollback"), t.host.notifications.show({
				title: "Rolled back active model slot",
				tone: "info"
			});
		});
	}
	th(() => {
		O = !0, A(!0, !1);
		let e = window.setInterval(() => {
			A(!1, !0);
		}, 3e3);
		return () => {
			O = !1, k?.abort(), k = null, window.clearInterval(e);
		};
	});
	var pe = c6();
	_d("storage", _i, function(e) {
		if (e.key !== "mesh-distill.ui-mode") return;
		let t = e.newValue === "advanced" ? "advanced" : "simple";
		z(n, mi(t)), t === "simple" && (W(r) === "evaluate" || W(r) === "slot") && z(r, "jobs");
	}), _d("visibilitychange", ea, function() {
		!document.hidden && O && A(!1, !0);
	});
	var me = B(pe), he = B(me), ge = B(he), _e = B(ge), et = V(_e, !0), tt = H(_e, 2), nt = (e) => {
		var t = g3(), n = V(t);
		U(() => q(n, `v${W(l).version ?? ""}`)), K(e, t);
	};
	J(tt, (e) => {
		W(l)?.version && e(nt);
	}), I(ge), ue(2), I(he);
	var rt = H(he, 2), it = B(rt), at = B(it), ot = H(at, 2);
	I(it);
	var st = H(it, 2);
	I(rt), I(me);
	var ut = H(me, 2);
	(function(e, t) {
		ct(t, !0), gp(e, h3);
		let n = /* @__PURE__ */ L(() => t.status ? fh(t.status.supervisor) : null), r = /* @__PURE__ */ L(() => t.preflight?.gpus?.[0] ?? null), i = /* @__PURE__ */ L(() => t.preflight ? t.preflight.skippy_quantize_found ? "skippy-quantize" : t.preflight.llama_quantize_found ? "llama-quantize" : "no quantizer" : null);
		var a = m3(), o = B(a), s = H(B(o), 2), c = B(s), l = (e) => {
			var t = o3(), r = V(t, !0);
			U(() => {
				Y(t, 1, `pill ${W(n).tone ?? ""}`, "svelte-197eovd"), q(r, W(n).pillLabel);
			}), K(e, t);
		}, u = (e) => {
			K(e, cf("—"));
		};
		J(c, (e) => {
			W(n) ? e(l) : e(u, -1);
		}), I(s);
		var d = H(s, 2), f = B(d), p = (e) => {
			var n = l3(), r = sa(n), i = H(r), a = (e) => {
				var n = s3(), r = V(H(sa(n)), !0);
				U(() => q(r, t.status.supervisor.active_job_id)), K(e, n);
			};
			J(i, (e) => {
				t.status.supervisor.active_job_id && e(a);
			});
			var o = H(i, 2), s = (e) => {
				var n = c3(), r = H(sa(n)), i = (e) => {
					var n = cf();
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
			K(e, cf("Waiting for supervisor status…"));
		};
		J(f, (e) => {
			t.status ? e(p) : e(m, -1);
		}), I(d), I(o);
		var h = H(o, 2), g = H(B(h), 2), _ = B(g), v = (e) => {
			var t = d3(), n = sa(t), i = H(n), a = (e) => {
				K(e, u3());
			};
			J(i, (e) => {
				W(r).unified_memory && e(a);
			}), U(() => q(n, `${W(r).name ?? ""} `)), K(e, t);
		}, y = (e) => {
			var n = cf();
			U(() => q(n, `${t.preflight.os ?? ""}/${t.preflight.arch ?? ""}`)), K(e, n);
		}, b = (e) => {
			K(e, cf("—"));
		};
		J(_, (e) => {
			W(r) ? e(v) : t.preflight ? e(y, 1) : e(b, -1);
		}), I(g);
		var x = H(g, 2), S = B(x), C = (e) => {
			var n = f3(), i = sa(n), a = (e) => {
				var n = cf();
				U((e) => q(n, `Unified Mem: ${e ?? ""} free`), [() => mh(t.preflight.mem_available_mib)]), K(e, n);
			}, o = (e) => {
				var n = d3(), i = sa(n), a = H(i), o = (e) => {
					var t = cf();
					U((e) => q(t, `· VRAM: ${e ?? ""} free`), [() => mh(W(r).vram_free_mib)]), K(e, t);
				};
				J(a, (e) => {
					W(r)?.vram_free_mib != null && e(o);
				}), U((e) => q(i, `RAM: ${e ?? ""} free `), [() => mh(t.preflight.mem_available_mib)]), K(e, n);
			};
			J(i, (e) => {
				W(r)?.unified_memory ? e(a) : e(o, -1);
			});
			var s = H(i, 2), c = (e) => {
				var n = cf();
				U((e) => q(n, `· Disk: ${e ?? ""} free`), [() => mh(t.preflight.free_disk_mib)]), K(e, n);
			};
			J(s, (e) => {
				t.preflight.free_disk_mib != null && e(c);
			});
			var l = H(s, 2), u = (e) => {
				var n = cf();
				U(() => q(n, `· ${t.preflight.max_temp_celsius ?? ""}°C`)), K(e, n);
			};
			J(l, (e) => {
				t.preflight.max_temp_celsius != null && e(u);
			});
			var d = H(l, 2), f = (e) => {
				var n = cf();
				U((e) => q(n, `· ${e ?? ""} W`), [() => (t.preflight.board_power_mw / 1e3).toFixed(1)]), K(e, n);
			};
			J(d, (e) => {
				t.preflight.board_power_mw != null && e(f);
			}), K(e, n);
		}, w = (e) => {
			K(e, cf("Probing host hardware…"));
		};
		J(S, (e) => {
			t.preflight ? e(C) : e(w, -1);
		}), I(x), I(h);
		var T = H(h, 2), E = H(B(T), 2), D = B(E), ee = (e) => {
			var n = o3(), r = V(n, !0);
			U(() => {
				Y(n, 1, `pill ${t.preflight.worker_deps.ready_to_train ? "good" : "warn"}`, "svelte-197eovd"), q(r, t.preflight.worker_deps.ready_to_train ? "Worker Ready" : "Missing Deps");
			}), K(e, n);
		}, O = (e) => {
			K(e, cf("—"));
		};
		J(D, (e) => {
			t.preflight ? e(ee) : e(O, -1);
		}), I(E);
		var k = H(E, 2), te = B(k), ne = (e) => {
			var n = p3(), r = sa(n), a = (e) => {
				var n = cf();
				U(() => q(n, `Missing ${t.preflight.worker_deps.missing_deps.length ?? ""} Python packages`)), K(e, n);
			}, o = (e) => {
				var n = cf();
				U(() => q(n, `PyTorch ${t.preflight.worker_deps.torch_version ?? ""}`)), K(e, n);
			}, s = (e) => {
				K(e, cf("MLX backend"));
			}, c = (e) => {
				K(e, cf("Worker configured"));
			};
			J(r, (e) => {
				t.preflight.worker_deps.missing_deps.length > 0 ? e(a) : t.preflight.worker_deps.torch_version ? e(o, 1) : t.preflight.mlx_lm_found ? e(s, 2) : e(c, -1);
			});
			var l = H(r, 2), u = (e) => {
				var t = cf();
				U(() => q(t, `· ${W(i) ?? ""}`)), K(e, t);
			};
			J(l, (e) => {
				W(i) && e(u);
			}), K(e, n);
		}, A = (e) => {
			K(e, cf("Checking worker environment…"));
		};
		J(te, (e) => {
			t.preflight ? e(ne) : e(A, -1);
		}), I(k), I(T), I(a), K(e, a), lt();
	})(ut, {
		get status() {
			return W(l);
		},
		get preflight() {
			return W(u);
		}
	});
	var ft = H(ut, 2);
	(function(e, t) {
		ct(t, !0), gp(e, a3);
		let n = eh(t, "busyOp", 3, null), r = /* @__PURE__ */ L(() => t.status ? fh(t.status.supervisor).needsGrant : !1), i = /* @__PURE__ */ L(() => t.preflight?.worker_deps.missing_deps ?? []), a = /* @__PURE__ */ L(() => t.preflight !== null && !t.preflight.worker_deps.ready_to_train), o = /* @__PURE__ */ L(() => t.preflight !== null && t.preflight.gpus.length === 0), s = /* @__PURE__ */ L(() => t.status?.plugin_name ?? "mesh-distill"), c = "allow_inference_observation = true", l = /* @__PURE__ */ L(() => `[[plugin]]
name = "${W(s)}"
${c}`);
		var u = lf(), d = sa(u), f = (e) => {
			var u = i3(), d = H(B(u), 2), f = B(d), p = (e) => {
				var n = m4(), r = B(n), i = H(B(r), 2), a = H(B(i), 3);
				a.textContent = "allow_inference_observation = true";
				var o = V(H(a, 4), !0);
				ue(), I(i);
				var u = V(H(i, 2), !0);
				I(r);
				var d = H(r, 2), f = B(d), p = H(f, 2);
				I(d), I(n), U(() => {
					q(o, W(s)), q(u, W(l));
				}), G("click", f, () => t.onCopy("Observation setting", c)), G("click", p, () => t.onCopy("Full TOML stanza", W(l))), K(e, n);
			};
			J(f, (e) => {
				W(r) && e(p);
			});
			var m = H(f, 2), h = (e) => {
				var r = r3(), s = B(r), c = B(s), l = V(c, !0), u = H(c, 2), d = B(u), f = (e) => {
					var t = g4(), n = H(sa(t)), r = (e) => {
						var t = h4(), n = sa(t);
						n.nodeValue = " (missing packages: ";
						var r = V(H(n), !0);
						ue(), U((e) => q(r, e), [() => W(i).join(", ") || "training dependencies"]), K(e, t);
					};
					J(n, (e) => {
						W(a) && e(r);
					}), ue(), K(e, t);
				}, p = (e) => {
					var t = _4(), n = V(H(sa(t)), !0);
					ue(), U((e) => q(n, e), [() => W(i).join(", ") || "training dependencies"]), K(e, t);
				};
				J(d, (e) => {
					W(o) ? e(f) : e(p, -1);
				}), I(u);
				var m = H(u, 2), h = (e) => {
					var t = e3();
					t.textContent = "mesh-distill setup-worker", K(e, t);
				};
				J(m, (e) => {
					W(a) && e(h);
				}), I(s);
				var g = H(s, 2), _ = (e) => {
					var r = n3(), i = B(r), a = (e) => {
						var r = t3(), i = V(r, !0);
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
					I(r), G("click", o, () => t.onCopy("Setup command", "mesh-distill setup-worker")), K(e, r);
				};
				J(g, (e) => {
					W(a) && e(_);
				}), I(r), U(() => q(l, W(o) ? "No local CUDA or Apple Silicon GPU detected (CPU-only workstation)" : "Install isolated Python training worker")), K(e, r);
			};
			J(m, (e) => {
				(W(a) || W(o)) && e(h);
			}), I(d), I(u), K(e, u);
		};
		J(d, (e) => {
			(W(r) || W(a) || W(o)) && e(f);
		}), K(e, u), lt();
	})(ft, {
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
			M("Setup worker", async () => {
				let e = await nh(t.host, "setup_worker", {
					backend: "auto",
					dry_run: !1
				});
				j("good", "Worker environment ready", `${e.backend} venv at ${e.venv_dir}`);
			}, null, !0);
		}
	});
	var pt = H(ft, 2), mt = B(pt), gt = V(mt), _t = H(mt, 2), en = (e) => {
		var t = _3();
		U(() => {
			Y(t, 1, ep(["tab", W(r) === "evaluate" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "evaluate" ? "page" : void 0);
		}), G("click", t, () => z(r, "evaluate")), K(e, t);
	};
	J(_t, (e) => {
		W(n) === "advanced" && e(en);
	});
	var tn = H(_t, 2), nn = V(tn, !0), rn = H(tn, 2), an = (e) => {
		var t = e6();
		U(() => {
			Y(t, 1, ep(["tab", W(r) === "slot" && "active"]), "svelte-1qah6rb"), Q(t, "aria-current", W(r) === "slot" ? "page" : void 0);
		}), G("click", t, () => z(r, "slot")), K(e, t);
	};
	J(rn, (e) => {
		W(n) === "advanced" && e(an);
	}), I(pt);
	var on = H(pt, 2), sn = (e) => {
		var t = n6(), n = B(t), r = B(n), i = V(r, !0), a = H(r, 2), s = (e) => {
			var t = t6(), n = V(t, !0);
			U(() => q(n, W(o).detail)), K(e, t);
		};
		J(a, (e) => {
			W(o).detail && e(s);
		}), I(n);
		var c = H(n, 2);
		I(t), U(() => {
			Y(t, 1, `alert ${W(o).tone ?? ""}`, "svelte-1qah6rb"), Q(t, "role", W(o).tone === "bad" ? "alert" : "status"), q(i, W(o).title);
		}), G("click", c, () => z(o, null)), K(e, t);
	};
	J(on, (e) => {
		W(o) && e(sn);
	});
	var cn = H(on, 2), ln = (e) => {
		var t = s6(), o = sa(t), l = (e) => {
			var t = o6(), n = B(t), i = H(B(n), 2), o = (e) => {
				var t = r6(), n = sa(t), r = V(n, !0), i = H(n, 2), a = V(i, !0);
				U((e) => {
					q(r, e), Y(i, 1, ep(["pill", W(h).active_sha256_verified ? "good" : "warn"]), "svelte-1qah6rb"), q(a, W(h).active_sha256_verified ? "Verified" : "Unverified");
				}, [() => lg(W(h).active_gguf)]), K(e, t);
			}, c = (e) => {
				K(e, i6());
			};
			J(i, (e) => {
				W(h).has_active ? e(o) : e(c, -1);
			}), I(n);
			var l = H(n, 2), u = B(l), d = (e) => {
				var t = a6();
				U(() => Z(t, "disabled", W(s) !== null)), G("click", t, fe), K(e, t);
			};
			J(u, (e) => {
				W(h).rollback_available && e(d);
			});
			var f = H(u, 2);
			I(l), I(t), G("click", f, () => {
				a("advanced"), z(r, "slot");
			}), K(e, t);
		};
		J(o, (e) => {
			W(n) === "simple" && W(h) && e(l);
		}), function(e, t) {
			ct(t, !0), gp(e, h2);
			let n = /* @__PURE__ */ L(() => t.jobs.find((e) => e.id === t.selectedJobId) ?? null), r = /* @__PURE__ */ R(!1), i = /* @__PURE__ */ R(null), a = /* @__PURE__ */ R("all"), o = /* @__PURE__ */ R("");
			function s(e) {
				return e === "planned" || e === "running_sft" || e === "running_dpo" || e === "exporting_gguf" || e === "evaluating_gate";
			}
			function c(e) {
				return e === "preempted" || e === "failed" || e === "rejected_by_gate" || e === "cancelled";
			}
			let l = /* @__PURE__ */ L(() => ({
				all: t.jobs.length,
				active: t.jobs.filter((e) => s(e.phase)).length,
				succeeded: t.jobs.filter((e) => e.phase === "succeeded").length,
				attention: t.jobs.filter((e) => c(e.phase)).length
			})), u = /* @__PURE__ */ L(() => {
				let e = W(o).trim().toLowerCase();
				return t.jobs.filter((t) => W(a) === "active" && !s(t.phase) || W(a) === "succeeded" && t.phase !== "succeeded" || W(a) === "attention" && !c(t.phase) ? !1 : !e || t.id.toLowerCase().includes(e) || t.spec.base_model.toLowerCase().includes(e) || uh(t.spec).toLowerCase().includes(e) || (t.last_detail ?? "").toLowerCase().includes(e));
			});
			function d(e) {
				e.spec.post_train?.promote ? t.onPromoteJob({ job_id: e.id }) : (t.selectedJobId !== e.id && t.onSelectJob(e.id), z(r, !0));
			}
			var f = m2(), p = sa(f), m = B(p), h = (e) => {
				K(e, r2());
			}, g = (e) => {
				K(e, i2());
			}, _ = (e) => {
				var n = n2(), s = sa(n), c = (e) => {
					var t = a2(), n = B(t), r = B(n), i = V(r), s = H(r, 2), c = V(s), u = H(s, 2), d = V(u), f = H(u, 2), p = V(f);
					I(n);
					var m = H(n, 2);
					X(m), I(t), U(() => {
						Y(r, 1, ep(["chip", W(a) === "all" && "active"]), "svelte-66ywof"), Q(r, "aria-pressed", W(a) === "all"), q(i, `All (${W(l).all ?? ""})`), Y(s, 1, ep(["chip", W(a) === "active" && "active"]), "svelte-66ywof"), Q(s, "aria-pressed", W(a) === "active"), q(c, `Active (${W(l).active ?? ""})`), Y(u, 1, ep(["chip", W(a) === "succeeded" && "active"]), "svelte-66ywof"), Q(u, "aria-pressed", W(a) === "succeeded"), q(d, `Succeeded (${W(l).succeeded ?? ""})`), Y(f, 1, ep(["chip", W(a) === "attention" && "active"]), "svelte-66ywof"), Q(f, "aria-pressed", W(a) === "attention"), q(p, `Needs Attention (${W(l).attention ?? ""})`);
					}), G("click", r, () => z(a, "all")), G("click", s, () => z(a, "active")), G("click", u, () => z(a, "succeeded")), G("click", f, () => z(a, "attention")), $(m, () => W(o), (e) => z(o, e)), K(e, t);
				}, f = /* @__PURE__ */ L(() => t.jobs.length > 1 || W(a) !== "all" || W(o).trim().length > 0);
				J(s, (e) => {
					W(f) && e(c);
				});
				var p = H(s, 2), m = (e) => {
					var t = o2(), n = H(B(t), 2);
					I(t), G("click", n, () => {
						z(a, "all"), z(o, "");
					}), K(e, t);
				}, h = (e) => {
					var n = p2(), a = B(n), o = H(B(a));
					dp(o, 21, () => W(u), (e) => e.id, (e, n) => {
						var a = f2(), o = B(a), s = B(o), c = V(s, !0), l = H(s, 2), u = (e) => {
							var t = s2(), r = V(t, !0);
							U(() => q(r, W(n).last_detail)), K(e, t);
						};
						J(l, (e) => {
							W(n).last_detail && e(u);
						});
						var f = H(l, 2), p = (e) => {
							var t = s2(), r = V(t);
							U(() => q(r, `Preempted ${W(n).preempt_count ?? ""}×`)), K(e, t);
						};
						J(f, (e) => {
							W(n).preempt_count > 0 && e(p);
						}), I(o);
						var m = H(o), h = B(m), g = V(h, !0), _ = V(H(h, 2));
						I(m);
						var v = H(m), y = B(v), b = V(y, !0);
						I(v);
						var x = H(v), S = B(x);
						{
							let e = /* @__PURE__ */ L(() => dh(W(n).progress));
							hy(S, () => W(n), () => W(e));
						}
						I(x);
						var C = H(x), w = B(C), T = (e) => {
							var r = c2(), i = V(r, !0);
							U(() => {
								Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Run job" ? "Starting…" : W(n).phase === "preempted" ? "Resume" : "Run");
							}), G("click", r, () => t.onRunJob(W(n).id)), K(e, r);
						}, E = /* @__PURE__ */ L(() => oh(W(n).phase));
						J(w, (e) => {
							W(E) && e(T);
						});
						var D = H(w, 2), ee = (e) => {
							var r = l2(), i = V(r, !0);
							U(() => {
								Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Cancel job" ? "Cancelling…" : "Cancel");
							}), G("click", r, () => t.onCancelJob(W(n).id)), K(e, r);
						}, O = /* @__PURE__ */ L(() => sh(W(n).phase));
						J(D, (e) => {
							W(O) && e(ee);
						});
						var k = H(D, 2), te = (e) => {
							var r = c2(), i = V(r, !0);
							U(() => {
								Z(r, "disabled", t.busyOp !== null), q(i, t.busyJobId === W(n).id && t.busyOp === "Promote job" ? "Promoting…" : "Promote");
							}), G("click", r, () => d(W(n))), K(e, r);
						}, ne = /* @__PURE__ */ L(() => ch(W(n).phase));
						J(k, (e) => {
							W(ne) && e(te);
						});
						var A = H(k, 2), j = V(A, !0), M = H(A, 2), re = (e) => {
							var r = lf(), a = sa(r), o = (e) => {
								var r = u2(), a = sa(r), o = V(a, !0), s = H(a, 2);
								U(() => {
									Z(a, "disabled", t.busyOp !== null), q(o, t.busyJobId === W(n).id && t.busyOp === "Delete job" ? "Deleting…" : "Confirm Delete"), Z(s, "disabled", t.busyOp !== null);
								}), G("click", a, () => {
									z(i, null), t.onDeleteJob(W(n).id);
								}), G("click", s, () => z(i, null)), K(e, r);
							}, s = (e) => {
								var r = d2();
								U(() => Z(r, "disabled", t.busyOp !== null)), G("click", r, () => z(i, mi(W(n).id))), K(e, r);
							};
							J(a, (e) => {
								W(i) === W(n).id ? e(o) : e(s, -1);
							}), K(e, r);
						}, N = /* @__PURE__ */ L(() => lh(W(n).phase));
						J(M, (e) => {
							W(N) && e(re);
						}), I(C), I(a), U((e, r, i) => {
							Y(a, 1, ep(t.selectedJobId === W(n).id ? "selected" : ""), "svelte-66ywof"), Q(s, "aria-expanded", t.selectedJobId === W(n).id), q(c, W(n).id), q(g, W(n).spec.base_model), q(_, `${e ?? ""} · ${W(n).spec.quant_type ?? ""}`), Y(y, 1, `pill ${r ?? ""}`, "svelte-66ywof"), q(b, i), q(j, t.selectedJobId === W(n).id ? "Hide Inspector" : "Inspect");
						}, [
							() => uh(W(n).spec),
							() => ah(W(n).phase),
							() => ih(W(n).phase)
						]), G("click", s, () => {
							z(r, !1), t.onSelectJob(W(n).id);
						}), G("click", A, () => {
							z(r, !1), t.onSelectJob(W(n).id);
						}), K(e, a);
					}), I(o), I(a), I(n), K(e, n);
				};
				J(p, (e) => {
					W(u).length === 0 ? e(m) : e(h, -1);
				}), K(e, n);
			};
			J(m, (e) => {
				t.loading && t.jobs.length === 0 ? e(h) : t.jobs.length === 0 ? e(g, 1) : e(_, -1);
			}), I(p);
			var v = H(p, 2), y = (e) => {
				var i = lf();
				(function(e, t, n) {
					P && le();
					var r = new gf(e), i = !dt();
					ns(() => {
						var e = t();
						e !== e && (e = _f), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
					});
				})(sa(i), () => W(n).id, (e) => {
					(function(e, t) {
						ct(t, !0), gp(e, my);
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
						], r = eh(t, "showPromoteForm", 15, !1), i = /* @__PURE__ */ R(""), a = /* @__PURE__ */ R(""), o = /* @__PURE__ */ R(""), s = /* @__PURE__ */ R(""), c = /* @__PURE__ */ L(() => n.findIndex((e) => e.id === t.job.phase)), l = /* @__PURE__ */ L(() => t.jobLogs ? function(e) {
							let t = [], n = /\b['"]?loss['"]?\s*[:=]\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/i;
							for (let r of e) {
								let e = n.exec(r);
								if (!e?.[1]) continue;
								let i = Number(e[1]);
								Number.isFinite(i) && i >= 0 && t.push(i);
							}
							return t;
						}(t.jobLogs.worker_log_tail) : []), u = /* @__PURE__ */ L(() => {
							let e = t.jobLogs?.worker_log_tail ?? [], n = W(i).trim().toLowerCase();
							return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
						}), d = /* @__PURE__ */ L(() => {
							let e = t.jobLogs?.eval_server_log_tail ?? [], n = W(i).trim().toLowerCase();
							return n ? e.filter((e) => e.toLowerCase().includes(n)) : e;
						});
						function f() {
							let e = W(a).trim(), n = W(o).trim(), r = W(s).trim();
							t.onPromoteJob({
								job_id: t.job.id,
								...e ? { base_report_path: e } : {},
								...n ? { tuned_report_path: n } : {},
								...r ? { slot_dir: r } : {}
							});
						}
						var p = py(), m = B(p), h = B(m), g = B(h), _ = V(g), v = H(g, 2), y = H(B(v)), b = V(y, !0), x = H(y, 2), S = (e) => {
							var n = gv(), r = V(H(sa(n)), !0);
							U(() => q(r, t.job.promoted_gguf_path)), K(e, n);
						};
						J(x, (e) => {
							t.job.promoted_gguf_path && e(S);
						}), I(v), I(h);
						var C = H(h, 2), w = B(C), T = H(w, 2), E = (e) => {
							var n = _v();
							G("click", n, () => t.onOpenInGate(t.job)), K(e, n);
						}, D = /* @__PURE__ */ L(() => t.onOpenInGate && ch(t.job.phase));
						J(T, (e) => {
							W(D) && e(E);
						});
						var ee = H(T, 2), O = (e) => {
							var t = ey(), n = V(t, !0);
							U(() => q(n, r() ? "Hide Promote Options" : "Promote with Reports…")), G("click", t, () => r(!r())), K(e, t);
						}, k = /* @__PURE__ */ L(() => ch(t.job.phase));
						J(ee, (e) => {
							W(k) && e(O);
						});
						var te = H(ee, 2);
						I(C), I(m);
						var ne = H(m, 2), A = B(ne);
						dp(A, 19, () => n, (e) => e.id, (e, t, n) => {
							var r = ty(), i = V(r, !0);
							U(() => {
								Y(r, 1, ep([
									"step",
									W(c) === W(n) && "current",
									W(c) > W(n) && "done"
								]), "svelte-7itlk8"), Q(r, "aria-current", W(c) === W(n) ? "step" : void 0), q(i, W(t).label);
							}), K(e, r);
						});
						var j = H(A, 2), M = (e) => {
							var n = ny(), r = V(n, !0);
							U((e) => q(r, e), [() => ih(t.job.phase)]), K(e, n);
						};
						J(j, (e) => {
							W(c) === -1 && e(M);
						}), I(ne);
						var re = H(ne, 2), N = (e) => {
							var n = ry(), r = H(B(n), 4), i = B(r), c = H(B(i));
							X(c), I(i);
							var l = H(i, 2), u = H(B(l));
							X(u), I(l);
							var d = H(l, 2), p = H(B(d));
							X(p), I(d), I(r);
							var m = V(H(r, 2));
							I(n), U(() => Z(m, "disabled", t.busyOp !== null)), $(c, () => W(a), (e) => z(a, e)), $(u, () => W(o), (e) => z(o, e)), $(p, () => W(s), (e) => z(s, e)), G("click", m, f), K(e, n);
						}, ie = /* @__PURE__ */ L(() => r() && ch(t.job.phase));
						J(re, (e) => {
							W(ie) && e(N);
						});
						var P = H(re, 2), ae = (e) => {
							var n = cy(), r = B(n), i = H(B(r), 2), a = V(i, !0);
							I(r);
							var o = H(r, 2), s = H(B(o)), c = V(s, !0), l = H(s, 2), u = (e) => {
								var n = iy(), r = V(H(sa(n)), !0);
								U(() => q(r, t.bundleReport.gate_decision)), K(e, n);
							};
							J(l, (e) => {
								t.bundleReport.gate_decision && e(u);
							}), I(o);
							var d = H(o, 2);
							dp(d, 21, () => t.bundleReport.checks, (e) => e.name, (e, t) => {
								var n = ay(), r = B(n), i = V(r, !0), a = H(r, 2), o = V(a, !0), s = V(H(a, 2), !0);
								I(n), U(() => {
									Y(r, 1, ep(["pill", W(t).passed ? "good" : "bad"]), "svelte-7itlk8"), q(i, W(t).passed ? "PASS" : "FAIL"), q(o, W(t).name), q(s, W(t).detail);
								}), K(e, n);
							}), I(d);
							var f = H(d, 2), p = (e) => {
								var n = sy();
								dp(n, 20, () => t.bundleReport.errors, (e) => e, (e, t) => {
									var n = oy(), r = V(n, !0);
									U(() => q(r, t)), K(e, n);
								}), I(n), K(e, n);
							};
							J(f, (e) => {
								t.bundleReport.errors.length > 0 && e(p);
							}), I(n), U((e) => {
								Y(i, 1, ep(["pill", t.bundleReport.status === "verified" ? "good" : t.bundleReport.status === "incomplete" ? "warn" : "bad"]), "svelte-7itlk8"), q(a, e), q(c, t.bundleReport.manifest_path);
							}, [() => t.bundleReport.status.toUpperCase()]), K(e, n);
						};
						J(P, (e) => {
							t.bundleReport && t.bundleReport.bundle_dir === t.job.spec.output_dir && e(ae);
						});
						var oe = H(P, 2), se = (e) => {
							(function(e, t) {
								ct(t, !0), gp(e, hv);
								let n = /* @__PURE__ */ L(() => {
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
								var r = lf(), i = sa(r), a = (e) => {
									var r = mv(), i = B(r), a = B(i), o = V(a), s = H(a, 2), c = B(s), l = H(c), u = V(l, !0), d = H(l);
									I(s), I(i);
									var f = H(i, 2);
									Q(f, "viewBox", "0 0 260 56");
									var p = V(f);
									I(r), U((e, r, i, a, s) => {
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
								}), K(e, r), lt();
							})(e, { get points() {
								return W(l);
							} });
						};
						J(oe, (e) => {
							W(l).length >= 2 && e(se);
						});
						var F = H(oe, 2), ce = B(F), le = H(B(ce));
						X(le), I(ce);
						var ue = H(ce, 2), de = H(B(ue)), fe = B(de);
						fe.value = fe.__value = 80;
						var pe = H(fe);
						pe.value = pe.__value = 200;
						var me = H(pe);
						me.value = me.__value = 500, I(de);
						var he;
						rm(de), I(ue), I(F);
						var ge = H(F, 2), _e = (e) => {
							var t = ly(), n = V(t, !0);
							U((e) => q(n, e), [() => W(u).join("\n")]), K(e, t);
						}, et = (e) => {
							var t = uy(), n = V(t);
							U(() => q(n, `No worker log lines match "${W(i) ?? ""}".`)), K(e, t);
						}, tt = (e) => {
							K(e, dy());
						};
						J(ge, (e) => {
							W(u).length > 0 ? e(_e) : t.jobLogs && t.jobLogs.worker_log_tail.length > 0 ? e(et, 1) : e(tt, -1);
						});
						var nt = H(ge, 2), rt = (e) => {
							var t = fy(), n = V(H(sa(t), 2), !0);
							U((e) => q(n, e), [() => W(d).join("\n")]), K(e, t);
						};
						J(nt, (e) => {
							W(d).length > 0 && e(rt);
						}), I(p), U(() => {
							Q(p, "aria-label", `Job inspector for ${t.job.id ?? ""}`), q(_, `Inspector · ${t.job.id ?? ""}`), q(b, t.job.spec.output_dir), Z(w, "disabled", t.busyOp !== null), he !== (he = t.logLines) && (de.value = (de.__value = he) ?? "", nm(de, he));
						}), G("click", w, () => t.onVerifyBundle(t.job.spec.output_dir)), G("click", te, function(...e) {
							t.onClose?.apply(this, e);
						}), $(le, () => W(i), (e) => z(i, e)), G("change", de, (e) => t.onChangeLogLines(Number(e.currentTarget.value))), K(e, p), lt();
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
						onClose: () => t.onSelectJob(W(n).id),
						get showPromoteForm() {
							return W(r);
						},
						set showPromoteForm(e) {
							z(r, mi(e));
						}
					});
				}), K(e, i);
			};
			J(v, (e) => {
				W(n) && e(y);
			}), K(e, f), lt();
		}(H(o, 2), {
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
			onSelectJob: N,
			onChangeLogLines: ie,
			onRunJob: ae,
			onCancelJob: oe,
			onPromoteJob: se,
			onDeleteJob: F,
			onVerifyBundle: ce,
			onOpenInGate: de
		}), K(e, t);
	};
	J(cn, (e) => {
		W(r) === "jobs" && e(ln);
	});
	var un = H(cn, 2);
	(function(e, t) {
		ct(t, !0), gp(e, pv);
		let n = eh(t, "discovered", 3, null), r = eh(t, "prefillRequest", 3, null), i = /* @__PURE__ */ R("all"), a = /* @__PURE__ */ L(() => r()?.basePath ?? ""), o = /* @__PURE__ */ L(() => r()?.tunedPath ?? ""), s = /* @__PURE__ */ R(""), c = /* @__PURE__ */ R("http://127.0.0.1:9337/v1"), l = /* @__PURE__ */ R(""), u = /* @__PURE__ */ R("benchmarks/gate0/prompts/exec_tasks.jsonl"), d = /* @__PURE__ */ R("staging/eval-report.json"), f = /* @__PURE__ */ R(""), m = /* @__PURE__ */ R("eval,control"), h = /* @__PURE__ */ R(null), g = /* @__PURE__ */ L(() => String(W(s) ?? "").trim()), _ = /* @__PURE__ */ L(() => {
			if (W(g).length === 0) return !0;
			let e = Number(W(g));
			return Number.isInteger(e) && e >= 1;
		}), v = /* @__PURE__ */ L(() => t.busyOp === null && W(a).trim().length > 0 && W(o).trim().length > 0 && W(_)), y = /* @__PURE__ */ L(() => t.busyOp === null && W(c).trim().length > 0 && W(l).trim().length > 0 && W(u).trim().length > 0 && W(d).trim().length > 0), b = /* @__PURE__ */ L(() => t.compareResult?.verdict ?? null), x = /* @__PURE__ */ L(() => t.compareResult?.eval_win_loss_tie ?? null), S = /* @__PURE__ */ L(() => W(x) ? W(x).wins + W(x).losses + W(x).ties : 0), C = /* @__PURE__ */ L(() => W(b)?.slices ? Object.entries(W(b).slices) : []), w = /* @__PURE__ */ L(() => t.compareResult?.task_diffs ?? []), T = /* @__PURE__ */ L(() => W(i) === "all" ? W(w) : W(w).filter((e) => e.outcome === W(i))), E = /* @__PURE__ */ L(() => ({
			all: W(w).length,
			win: W(w).filter((e) => e.outcome === "win").length,
			loss: W(w).filter((e) => e.outcome === "loss").length,
			tie: W(w).filter((e) => e.outcome === "tie").length
		})), D = /* @__PURE__ */ L(() => t.gradeResult ? Object.entries(t.gradeResult) : []);
		var ee = fv(), O = B(ee), k = B(O), te = H(B(k), 4), ne = B(te), A = H(B(ne));
		X(A), I(ne);
		var j = H(ne, 2), M = H(B(j));
		X(M), I(j);
		var re = H(j, 2), N = (e) => {
			var t = m0();
			dp(H(B(t), 2), 16, () => n().eval_report_paths.slice(0, 6), (e) => e, (e, t) => {
				var n = p0(), r = B(n), i = V(r, !0), s = H(r, 2), c = H(s, 2);
				I(n), U((e, r, a) => {
					Q(n, "title", t), q(i, e), Q(s, "aria-label", r), Q(c, "aria-label", a);
				}, [
					() => lg(t),
					() => `Use ${lg(t)} as base report`,
					() => `Use ${lg(t)} as tuned report`
				]), G("click", s, () => z(a, t)), G("click", c, () => z(o, t)), K(e, n);
			}), I(t), K(e, t);
		};
		J(re, (e) => {
			n() && n().eval_report_paths.length > 0 && e(N);
		});
		var ie = H(re, 2), P = H(B(ie));
		X(P), I(ie);
		var ae = V(H(ie, 2));
		I(te), I(k);
		var oe = H(k, 2), se = H(B(oe), 4), F = B(se), ce = B(F), le = H(B(ce));
		X(le), I(ce);
		var ue = H(ce, 2), de = H(B(ue));
		X(de), I(ue), I(F);
		var fe = H(F, 2), pe = H(B(fe));
		X(pe), I(fe);
		var me = H(fe, 2), he = (e) => {
			var t = g0();
			dp(H(B(t), 2), 16, () => n().task_suite_paths.slice(0, 6), (e) => e, (e, t) => {
				var n = h0(), r = V(n, !0);
				U((e) => {
					Q(n, "title", t), q(r, e);
				}, [() => lg(t)]), G("click", n, () => z(u, mi(t))), K(e, n);
			}), I(t), K(e, t);
		};
		J(me, (e) => {
			n() && n().task_suite_paths.length > 0 && e(he);
		});
		var ge = H(me, 2), _e = B(ge), et = H(B(_e));
		X(et), I(_e);
		var tt = H(_e, 2), nt = H(B(tt));
		X(nt), I(tt), I(ge);
		var rt = H(ge, 2), it = H(B(rt));
		X(it), I(rt);
		var at = H(rt, 2), ot = B(at), st = H(ot, 2), ut = (e) => {
			var t = _0(), n = sa(t), r = H(n, 2);
			G("click", n, () => z(a, W(h) ?? "")), G("click", r, () => z(o, W(h) ?? "")), K(e, t);
		};
		J(st, (e) => {
			W(h) && e(ut);
		}), I(at), I(se), I(oe), I(O);
		var dt = H(O, 2), ft = (e) => {
			var t = lv(), n = B(t), r = B(n), a = H(B(r), 2), o = V(a, !0);
			I(r);
			var s = H(r, 2), c = (e) => {
				var t = ev(), n = V(t);
				U(() => q(n, `Slices evaluated: ${W(b).slice_gate.evaluated_slices ?? ""} · skipped:
            ${W(b).slice_gate.skipped_slices ?? ""} (min n=${W(b).slice_gate.min_slice_count ?? ""})`)), K(e, t);
			};
			J(s, (e) => {
				W(b).slice_gate && e(c);
			}), I(n);
			var l = H(n, 2), u = B(l), d = V(u), f = H(u, 2), m = V(f), h = H(f, 2), g = V(h), _ = H(h, 2), v = V(_), y = H(_, 2), D = V(y);
			I(l);
			var ee = H(l, 2), O = B(ee), k = V(H(B(O), 2), !0);
			I(O);
			var te = H(O, 2), ne = V(H(B(te), 2), !0);
			I(te);
			var A = H(te, 2), j = V(H(B(A), 2), !0);
			I(A);
			var M = H(A, 2), re = V(H(B(M), 2), !0);
			I(M);
			var N = H(M, 2), ie = V(H(B(N), 2), !0);
			I(N);
			var P = H(N, 2), ae = V(H(B(P), 2), !0);
			I(P), I(ee);
			var oe = H(ee, 2), se = (e) => {
				var t = iv(), n = B(t), r = V(H(B(n), 2));
				I(n);
				var i = H(n, 2), a = B(i), o = (e) => {
					var t = tv();
					U(() => em(t, `width: ${W(x).wins / W(S) * 100}%`)), K(e, t);
				};
				J(a, (e) => {
					W(x).wins > 0 && e(o);
				});
				var s = H(a, 2), c = (e) => {
					var t = nv();
					U(() => em(t, `width: ${W(x).ties / W(S) * 100}%`)), K(e, t);
				};
				J(s, (e) => {
					W(x).ties > 0 && e(c);
				});
				var l = H(s, 2), u = (e) => {
					var t = rv();
					U(() => em(t, `width: ${W(x).losses / W(S) * 100}%`)), K(e, t);
				};
				J(l, (e) => {
					W(x).losses > 0 && e(u);
				}), I(i), I(t), U(() => {
					q(r, `${W(x).wins ?? ""}W · ${W(x).ties ?? ""}T · ${W(x).losses ?? ""}L (${W(S) ?? ""} tasks)`), Q(i, "aria-label", `${W(x).wins ?? ""} wins, ${W(x).ties ?? ""} ties, ${W(x).losses ?? ""} losses`);
				}), K(e, t);
			};
			J(oe, (e) => {
				W(S) > 0 && e(se);
			});
			var F = H(oe, 2), ce = (e) => {
				var t = ov(), n = B(t), r = H(B(n));
				dp(r, 21, () => W(C), ([e, t]) => e, (e, t) => {
					let n = /* @__PURE__ */ ht(() => p(W(t), 2)), r = () => W(n)[1];
					var i = av(), a = B(i), o = V(B(a), !0);
					I(a);
					var s = H(a), c = B(s), l = V(c, !0);
					I(s);
					var u = H(s), d = V(u), f = H(u), m = V(f, !0), h = H(f), g = V(h, !0), _ = H(h), v = V(_, !0), y = H(_), b = B(y), x = (e) => {
						var t = cf();
						U(() => q(t, `${r().win_loss_tie.wins ?? ""}/${r().win_loss_tie.losses ?? ""}/${r().win_loss_tie.ties ?? ""}`)), K(e, t);
					}, S = (e) => {
						K(e, cf("—"));
					};
					J(b, (e) => {
						r().win_loss_tie ? e(x) : e(S, -1);
					}), I(y), I(i), U((e, t, i, a) => {
						q(o, W(n)[0]), Y(c, 1, `pill ${e ?? ""}`, "svelte-91ll7b"), q(l, r().status), q(d, `${r().base_count ?? ""}/${r().tuned_count ?? ""}`), q(m, t), q(g, i), q(v, a);
					}, [
						() => {
							var e = r().status;
							return e === "PASS" ? "good" : e === "FAIL" ? "bad" : "neutral";
						},
						() => gh(r().strict_pass_pp_delta, " pp"),
						() => gh(r().reasoning_delta),
						() => gh(r().grounding_violation_pp_delta, " pp")
					]), K(e, i);
				}), I(r), I(n), I(t), K(e, t);
			};
			J(F, (e) => {
				W(C).length > 0 && e(ce);
			});
			var le = H(F, 2), ue = (e) => {
				var t = cv(), n = B(t), r = H(B(n), 2), a = B(r), o = V(a), s = H(a, 2), c = V(s), l = H(s, 2), u = V(l), d = H(l, 2), f = V(d);
				I(r), I(n);
				var p = H(n, 2), m = B(p), h = H(B(m));
				dp(h, 21, () => W(T), (e) => e.task_id, (e, t) => {
					var n = sv(), r = B(n), i = V(B(r), !0);
					I(r);
					var a = H(r), o = V(B(a), !0);
					I(a);
					var s = H(a), c = B(s), l = V(c, !0);
					I(s);
					var u = H(s), d = V(u), f = H(u), p = V(f), m = H(f), h = B(m), g = (e) => {
						var n = cf();
						U((e) => q(n, e), [() => W(t).tuned_reasons.join("; ")]), K(e, n);
					}, _ = (e) => {
						var n = cf();
						U((e) => q(n, `Fixed: ${e ?? ""}`), [() => W(t).base_reasons.join("; ")]), K(e, n);
					}, v = (e) => {
						K(e, cf("—"));
					};
					J(h, (e) => {
						W(t).tuned_reasons && W(t).tuned_reasons.length > 0 ? e(g) : W(t).base_reasons && W(t).base_reasons.length > 0 ? e(_, 1) : e(v, -1);
					}), I(m), I(n), U((e) => {
						q(i, W(t).task_id), q(o, W(t).slice ?? "—"), Y(c, 1, ep([
							"pill",
							W(t).outcome === "win" && "good",
							W(t).outcome === "loss" && "bad"
						]), "svelte-91ll7b"), q(l, e), q(d, `${W(t).base_score ?? ""} → ${W(t).tuned_score ?? ""}
                      (${(W(t).score_delta >= 0 ? `+${W(t).score_delta}` : W(t).score_delta) ?? ""})`), q(p, `${W(t).base_reasoning ?? ""} → ${W(t).tuned_reasoning ?? ""}`);
					}, [() => W(t).outcome.toUpperCase()]), K(e, n);
				}), I(h), I(m), I(p), I(t), U(() => {
					Y(a, 1, ep(["chip", W(i) === "all" && "active"]), "svelte-91ll7b"), Q(a, "aria-pressed", W(i) === "all"), q(o, `All (${W(E).all ?? ""})`), Y(s, 1, ep(["chip", W(i) === "win" && "active"]), "svelte-91ll7b"), Q(s, "aria-pressed", W(i) === "win"), q(c, `Improved (${W(E).win ?? ""})`), Y(l, 1, ep(["chip", W(i) === "loss" && "active"]), "svelte-91ll7b"), Q(l, "aria-pressed", W(i) === "loss"), q(u, `Regressed (${W(E).loss ?? ""})`), Y(d, 1, ep(["chip", W(i) === "tie" && "active"]), "svelte-91ll7b"), Q(d, "aria-pressed", W(i) === "tie"), q(f, `Tied (${W(E).tie ?? ""})`);
				}), G("click", a, () => z(i, "all")), G("click", s, () => z(i, "win")), G("click", l, () => z(i, "loss")), G("click", d, () => z(i, "tie")), K(e, t);
			};
			J(le, (e) => {
				W(w).length > 0 && e(ue);
			}), I(t), U((e, t, n, r, i, s) => {
				Y(a, 1, `pill ${W(b).decision === "GO" ? "good" : "bad"}`, "svelte-91ll7b"), q(o, W(b).decision), Y(u, 1, `pill ${W(b).gates.reasoning_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(d, `Reasoning Gain: ${W(b).gates.reasoning_gain ? "PASS" : "FAIL"}`), Y(f, 1, `pill ${W(b).gates.strict_pass_gain ? "good" : "bad"}`, "svelte-91ll7b"), q(m, `Strict Pass: ${W(b).gates.strict_pass_gain ? "PASS" : "FAIL"}`), Y(h, 1, `pill ${W(b).gates.no_control_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(g, `Control Holdout: ${W(b).gates.no_control_regression ? "PASS" : "FAIL"}`), Y(_, 1, `pill ${W(b).gates.no_grounding_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(v, `Grounding: ${W(b).gates.no_grounding_regression ? "PASS" : "FAIL"}`), Y(y, 1, `pill ${W(b).gates.no_slice_regression ? "good" : "bad"}`, "svelte-91ll7b"), q(D, `Slices: ${W(b).gates.no_slice_regression ? "PASS" : "FAIL"}`), q(k, e), q(ne, t), q(j, n), q(re, r), q(ie, i), q(ae, s);
			}, [
				() => gh(W(b).eval_strict_pass_pp_delta, " pp"),
				() => gh(W(b).eval_reasoning_delta),
				() => gh(W(b).eval_style_delta),
				() => gh(W(b).control_strict_pass_pp_delta, " pp"),
				() => gh(W(b).eval_grounding_violation_pp_delta, " pp"),
				() => gh(W(b).eval_escalation_pp_delta, " pp")
			]), K(e, t);
		};
		J(dt, (e) => {
			W(b) && W(x) && e(ft);
		});
		var pt = H(dt, 2), mt = (e) => {
			var t = dv(), n = H(B(t), 2), r = B(n), i = H(B(r));
			dp(i, 21, () => W(D), ([e, t]) => e, (e, t) => {
				let n = /* @__PURE__ */ ht(() => p(W(t), 2)), r = () => W(n)[1];
				var i = uv(), a = B(i), o = V(B(a), !0);
				I(a);
				var s = H(a), c = V(s, !0), l = H(s), u = V(l), d = H(l), f = V(d, !0), m = H(d), h = V(m, !0), g = H(m), _ = V(g, !0), v = H(g), y = V(v), b = V(H(v));
				I(i), U((e, t, i, a, s, l, d) => {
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
			}), I(i), I(r), I(n), I(t), K(e, t);
		};
		J(pt, (e) => {
			W(D).length > 0 && e(mt);
		}), I(ee), U(() => {
			Z(ae, "disabled", !W(v)), Z(ot, "disabled", !W(y));
		}), $(A, () => W(a), (e) => z(a, e)), $(M, () => W(o), (e) => z(o, e)), $(P, () => W(s), (e) => z(s, e)), G("click", ae, function() {
			let e = function(e) {
				let t = e.baseReportPath.trim(), n = e.tunedReportPath.trim();
				if (!t || !n) throw Error("Both base and tuned evaluation report paths are required.");
				let r = String(e.minSliceCount ?? "").trim(), i;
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
				baseReportPath: W(a),
				tunedReportPath: W(o),
				minSliceCount: W(g)
			});
			t.onCompare(e);
		}), $(le, () => W(c), (e) => z(c, e)), $(de, () => W(l), (e) => z(l, e)), $(pe, () => W(u), (e) => z(u, e)), $(et, () => W(d), (e) => z(d, e)), $(nt, () => W(m), (e) => z(m, e)), $(it, () => W(f), (e) => z(f, e)), G("click", ot, async function() {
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
				baseUrl: W(c),
				model: W(l),
				tasksPath: W(u),
				outPath: W(d),
				modelGguf: W(f),
				splits: W(m),
				maxTokens: 1024,
				timeoutSecs: 180
			});
			await t.onGrade(e) && z(h, mi(e.out_path));
		}), K(e, ee), lt();
	})(B(un), {
		get busyOp() {
			return W(s);
		},
		get discovered() {
			return W(f);
		},
		get prefillRequest() {
			return W(D);
		},
		get compareResult() {
			return W(w);
		},
		get gradeResult() {
			return W(T);
		},
		onCompare: function(e) {
			M("Compare reports", async () => {
				let n = await nh(t.host, "compare", e);
				z(w, n), t.host.notifications.show({
					title: `Go/No-Go: ${n.verdict.decision}`,
					tone: n.verdict.decision === "GO" ? "success" : "warning"
				});
			});
		},
		onGrade: async function(e) {
			return M("Grade endpoint", async () => {
				z(T, await nh(t.host, "grade", e)), t.host.notifications.show({
					title: "Endpoint graded",
					description: e.out_path,
					tone: "success"
				});
			});
		}
	}), I(un);
	var dn = H(un, 2), fn = B(dn);
	{
		let e = /* @__PURE__ */ L(() => W(n) === "simple");
		(function(e, t) {
			ct(t, !0), gp(e, f0);
			let n = eh(t, "simpleMode", 3, !1), r = eh(t, "preflight", 3, null), i = eh(t, "profiles", 3, rg), a = eh(t, "discovered", 3, null), o = /* @__PURE__ */ R("distill"), s = /* @__PURE__ */ R(!1), c = /* @__PURE__ */ R(!1), l = /* @__PURE__ */ R(!1), u = /* @__PURE__ */ R(null), d = /* @__PURE__ */ L(() => sg(r()).profile), f = /* @__PURE__ */ L(() => sg(r()).reason), p = /* @__PURE__ */ L(() => W(d)), m = /* @__PURE__ */ L(() => ig(i(), W(p))), h = /* @__PURE__ */ R(""), g = /* @__PURE__ */ R("staging/distill"), _ = /* @__PURE__ */ R("open_traffic"), v = /* @__PURE__ */ R(""), y = /* @__PURE__ */ R(""), b = /* @__PURE__ */ L(() => W(m).base_model), x = /* @__PURE__ */ L(() => W(m).recipe), S = /* @__PURE__ */ L(() => W(m).secret_policy), C = /* @__PURE__ */ L(() => W(m).recover_verified_drafts), w = /* @__PURE__ */ L(() => W(m).min_examples), T = /* @__PURE__ */ L(() => W(m).export_gguf), E = /* @__PURE__ */ L(() => W(m).max_wall_secs), D = /* @__PURE__ */ L(() => W(m).checkpoint_interval_steps), ee = /* @__PURE__ */ R(!1), O = /* @__PURE__ */ R(""), k = /* @__PURE__ */ R(""), te = /* @__PURE__ */ R(""), ne = /* @__PURE__ */ L(() => function(e, t) {
				return t.baseModel.trim() !== e.base_model || t.recipe !== e.recipe || t.secretPolicy !== e.secret_policy || t.recoverVerifiedDrafts !== e.recover_verified_drafts || t.minExamples !== e.min_examples || t.exportGguf !== e.export_gguf || t.maxWallSecs !== e.max_wall_secs;
			}(W(m), {
				baseModel: W(b),
				recipe: W(x),
				secretPolicy: W(S),
				recoverVerifiedDrafts: W(C),
				minExamples: W(w),
				exportGguf: W(T),
				maxWallSecs: W(E)
			})), A = /* @__PURE__ */ L(() => !W(m).builtin || ag(W(m))), j = /* @__PURE__ */ L(() => ({
				id: W(l) ? `${W(m).id}-custom` : W(m).id,
				label: W(l) ? `${W(m).label} (Custom)` : W(m).label,
				hardware_hint: W(m).hardware_hint,
				base_model: W(b),
				recipe: W(x),
				secret_policy: W(S),
				recover_verified_drafts: W(C),
				min_examples: W(w),
				max_seq_len: W(m).max_seq_len,
				lora_r: W(m).lora_r,
				lora_alpha: W(m).lora_alpha,
				checkpoint_interval_steps: W(D),
				max_wall_secs: W(E),
				quant_type: W(m).quant_type,
				export_gguf: W(T)
			}));
			function M(e) {
				let t = ig(i(), e);
				z(p, t.id), z(u, null), z(b, t.base_model), z(x, t.recipe), z(S, t.secret_policy), z(C, t.recover_verified_drafts), z(w, t.min_examples), z(T, t.export_gguf), z(E, t.max_wall_secs), z(D, t.checkpoint_interval_steps);
			}
			function re(e) {
				z(u, null), z(l, mi(e)), z(c, !0);
			}
			async function N(e) {
				t.onSaveProfile && await t.onSaveProfile(e) && (z(p, e.id), z(c, !1));
			}
			async function ie() {
				if (!t.onDeleteProfile) return;
				let e = W(m).id, n = W(m).builtin;
				await t.onDeleteProfile(e) && (z(u, null), n || M(W(d)));
			}
			let P = /* @__PURE__ */ L(() => t.busyOp === null && _h(W(h)).length > 0 && W(g).trim().length > 0 && W(b).trim().length > 0 && Number.isInteger(W(w)) && W(w) >= 1 && Number.isInteger(W(E)) && W(E) >= 60 && W(E) <= 604800 && (!W(ee) || !W(T) || W(O).trim().length > 0 && W(k).trim().length > 0));
			async function ae(e) {
				let n = function(e) {
					let t = _h(e.capturePathsRaw), n = e.workDir.trim(), r = e.baseModel.trim();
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
					capturePathsRaw: W(h),
					workDir: W(g),
					profile: W(p),
					mode: W(_),
					tasksPath: W(v),
					holdoutTasksPath: W(y),
					baseModel: W(b),
					recipe: W(x),
					secretPolicy: W(S),
					recoverVerifiedDrafts: W(C),
					minExamples: W(w),
					maxWallSecs: W(E),
					checkpointIntervalSteps: W(D),
					exportGguf: W(T),
					promoteAutoServe: W(ee),
					promoteBaseReportPath: W(O),
					promoteTasksPath: W(k),
					promoteSlotDir: W(te),
					dryRun: e
				});
				await t.onDistill(n);
			}
			var oe = d0(), se = B(oe), F = (e) => {
				var t = f1(), n = B(t), r = H(n, 2), i = H(r, 2), a = H(i, 2);
				I(t), U(() => {
					Y(n, 1, ep(["subtab", W(o) === "distill" && "active"]), "svelte-1hxpfyd"), Q(n, "aria-selected", W(o) === "distill"), Y(r, 1, ep(["subtab", W(o) === "hygiene" && "active"]), "svelte-1hxpfyd"), Q(r, "aria-selected", W(o) === "hygiene"), Y(i, 1, ep(["subtab", W(o) === "ingest" && "active"]), "svelte-1hxpfyd"), Q(i, "aria-selected", W(o) === "ingest"), Y(a, 1, ep(["subtab", W(o) === "manual" && "active"]), "svelte-1hxpfyd"), Q(a, "aria-selected", W(o) === "manual");
				}), G("click", n, () => z(o, "distill")), G("click", r, () => z(o, "hygiene")), G("click", i, () => z(o, "ingest")), G("click", a, () => z(o, "manual")), K(e, t);
			};
			J(se, (e) => {
				n() || e(F);
			});
			var ce = H(se, 2), le = B(ce), de = B(le), fe = V(de, !0), pe = H(de, 2), me = B(pe), he = (e) => {
				K(e, cf("Pick a hardware profile, point at your MoA capture file, and preview or start bounded\n          idle-GPU training."));
			}, ge = (e) => {
				K(e, cf("Prepare MoA captures, verify the minimum yield gate, and launch an isolated preemptible\n          training job (with optional dry-run preview before touching disk)."));
			};
			J(me, (e) => {
				n() ? e(he) : e(ge, -1);
			}), I(pe);
			var _e = H(pe, 2);
			(function(e, t) {
				ct(t, !0), gp(e, d1);
				var n = u1(), r = B(n), i = V(H(B(r), 2), !0);
				I(r);
				var a = H(r, 2);
				dp(a, 21, () => t.profiles, (e) => e.id, (e, n) => {
					var r = l1(), i = B(r), a = B(i), o = V(a, !0), s = H(a, 2), c = B(s), l = (e) => {
						K(e, i1());
					};
					J(c, (e) => {
						t.recommended === W(n).id && e(l);
					});
					var u = H(c, 2), d = (e) => {
						K(e, a1());
					}, f = (e) => {
						K(e, o1());
					}, p = /* @__PURE__ */ L(() => ag(W(n)));
					J(u, (e) => {
						W(n).builtin ? W(p) && e(f, 1) : e(d);
					});
					var m = H(u, 2), h = (e) => {
						K(e, s1());
					};
					J(m, (e) => {
						t.selected === W(n).id && t.customized && e(h);
					}), I(s), I(i);
					var g = H(i, 2), _ = (e) => {
						var t = c1(), r = V(t, !0);
						U(() => q(r, W(n).hardware_hint)), K(e, t);
					};
					J(g, (e) => {
						W(n).hardware_hint && e(_);
					});
					var v = V(H(g, 2), !0);
					I(r), U((e) => {
						Q(r, "tabindex", t.selected === W(n).id ? 0 : -1), Y(r, 1, ep(["card", t.selected === W(n).id && "selected"]), "svelte-wuhoor"), Q(r, "aria-checked", t.selected === W(n).id), q(o, W(n).label), q(v, e);
					}, [() => {
						var e = W(n);
						return `${e.base_model.split("/").pop() ?? e.base_model} · ${e.recipe === "sft-dpo-lora" ? "SFT+DPO" : "SFT only"} · ${og(e.max_wall_secs)} cap · ${e.quant_type}`;
					}]), G("click", r, () => t.onSelect(W(n).id)), K(e, r);
				}), I(a), I(n), U(() => q(i, t.recommendationReason)), G("keydown", a, function(e) {
					let n = t.profiles.findIndex((e) => e.id === t.selected), r = t.profiles.length;
					if (r === 0) return;
					let i = -1;
					if (e.key === "ArrowRight" || e.key === "ArrowDown" ? i = (n + 1) % r : e.key === "ArrowLeft" || e.key === "ArrowUp" ? i = (n - 1 + r) % r : e.key === "Home" ? i = 0 : e.key === "End" && (i = r - 1), i < 0) return;
					e.preventDefault();
					let a = t.profiles[i];
					a && (t.onSelect(a.id), e.currentTarget.querySelectorAll("[role=\"radio\"]")[i]?.focus());
				}), K(e, n), lt();
			})(_e, {
				get profiles() {
					return i();
				},
				get selected() {
					return W(m).id;
				},
				get recommended() {
					return W(d);
				},
				get customized() {
					return W(ne);
				},
				get recommendationReason() {
					return W(f);
				},
				onSelect: M
			});
			var et = H(_e, 2), tt = (e) => {
				var n = g1(), r = B(n), i = (e) => {
					var n = p1(), r = sa(n), i = V(r), a = H(r, 2);
					U(() => {
						Z(r, "disabled", t.busyOp !== null), q(i, `Edit "${W(m).label ?? ""}"`), Z(a, "disabled", t.busyOp !== null);
					}), G("click", r, () => re(!1)), G("click", a, () => re(!0)), K(e, n);
				};
				J(r, (e) => {
					t.onSaveProfile && e(i);
				});
				var a = H(r, 2), o = (e) => {
					var n = lf(), r = sa(n), i = (e) => {
						var n = m1(), r = sa(n), i = V(r, !0), a = H(r, 2);
						U(() => {
							Z(r, "disabled", t.busyOp !== null), q(i, W(m).builtin ? "Confirm Reset" : "Confirm Delete"), Z(a, "disabled", t.busyOp !== null);
						}), G("click", r, ie), G("click", a, () => z(u, null)), K(e, n);
					}, a = (e) => {
						var n = h1(), r = V(n, !0);
						U(() => {
							Z(n, "disabled", t.busyOp !== null), q(r, W(m).builtin ? "Reset Built-in" : "Delete Profile");
						}), G("click", n, () => z(u, mi(W(m).id))), K(e, n);
					};
					J(r, (e) => {
						W(u) === W(m).id ? e(i) : e(a, -1);
					}), K(e, n);
				};
				J(a, (e) => {
					t.onDeleteProfile && W(A) && e(o);
				}), I(n), K(e, n);
			};
			J(et, (e) => {
				(t.onSaveProfile || t.onDeleteProfile) && e(tt);
			});
			var nt = H(et, 2), rt = (e) => {
				(function(e, t) {
					ct(t, !0), gp(e, r1);
					let n = /* @__PURE__ */ L(() => t.initialDraft.id), r = /* @__PURE__ */ L(() => t.initialDraft.label), i = /* @__PURE__ */ L(() => t.initialDraft.hardware_hint), a = /* @__PURE__ */ L(() => t.initialDraft.base_model), o = /* @__PURE__ */ L(() => t.initialDraft.recipe), s = /* @__PURE__ */ L(() => t.initialDraft.secret_policy), c = /* @__PURE__ */ L(() => t.initialDraft.recover_verified_drafts), l = /* @__PURE__ */ L(() => t.initialDraft.min_examples), u = /* @__PURE__ */ L(() => t.initialDraft.max_seq_len), d = /* @__PURE__ */ L(() => t.initialDraft.lora_r), f = /* @__PURE__ */ L(() => t.initialDraft.lora_alpha), p = /* @__PURE__ */ L(() => t.initialDraft.checkpoint_interval_steps), m = /* @__PURE__ */ L(() => t.initialDraft.max_wall_secs), h = /* @__PURE__ */ L(() => t.initialDraft.quant_type), g = /* @__PURE__ */ L(() => t.initialDraft.export_gguf), _ = /* @__PURE__ */ L(() => W(n).trim().length === 0 ? "Profile ID is required." : W(a).trim().length === 0 ? "Base model is required." : !Number.isInteger(W(l)) || W(l) < 1 || W(l) > 1e5 ? "Min verified examples must be an integer between 1 and 100,000." : !Number.isInteger(W(m)) || W(m) < 60 || W(m) > 604800 ? "Max wall time must be an integer between 60 and 604,800 seconds." : !Number.isInteger(W(p)) || W(p) < 1 || W(p) > 1e4 ? "Checkpoint interval must be an integer between 1 and 10,000 steps." : !Number.isInteger(W(u)) || W(u) < 128 || W(u) > 65536 ? "Max sequence length must be an integer between 128 and 65,536." : !Number.isInteger(W(d)) || W(d) < 4 || W(d) > 256 ? "LoRA rank (r) must be an integer between 4 and 256." : !Number.isInteger(W(f)) || W(f) < 4 || W(f) > 512 ? "LoRA alpha must be an integer between 4 and 512." : null), v = /* @__PURE__ */ L(() => t.busyOp === null && W(_) === null);
					var y = n1(), b = B(y), x = H(B(b), 2);
					I(b);
					var S = H(b, 4), C = B(S), w = H(B(C));
					X(w), I(C);
					var T = H(C, 2), E = H(B(T));
					X(E), I(T);
					var D = H(T, 2), ee = H(B(D));
					X(ee), I(D), I(S);
					var O = H(S, 2), k = B(O), te = H(B(k));
					X(te), I(k);
					var ne = H(k, 2), A = H(B(ne)), j = B(A);
					j.value = j.__value = "sft-dpo-lora";
					var M = H(j);
					M.value = M.__value = "sft-lora", I(A), rm(A), I(ne);
					var re = H(ne, 2), N = H(B(re)), ie = B(N);
					ie.value = ie.__value = "redact";
					var P = H(ie);
					P.value = P.__value = "drop";
					var ae = H(P);
					ae.value = ae.__value = "off", I(N), rm(N), I(re), I(O);
					var oe = H(O, 2), se = B(oe), F = B(se), ce = H(F);
					X(ce), I(se);
					var le = H(se, 2), de = H(B(le));
					X(de), I(le);
					var fe = H(le, 2), pe = H(B(fe));
					X(pe), I(fe), I(oe);
					var me = H(oe, 2), he = B(me), ge = H(B(he));
					X(ge), I(he);
					var _e = H(he, 2), et = H(B(_e));
					X(et), I(_e);
					var tt = H(_e, 2), nt = H(B(tt));
					X(nt), I(tt);
					var rt = H(tt, 2), it = H(B(rt));
					X(it), I(rt), I(me);
					var at = H(me, 2), ot = B(at), st = B(ot);
					X(st), ue(2), I(ot);
					var ut = H(ot, 2), dt = B(ut);
					X(dt), ue(2), I(ut), I(at);
					var ft = H(at, 2);
					dp(ft, 20, () => tg, (e) => e, (e, t) => {
						var n = e1(), r = {};
						U(() => {
							r !== (r = t) && (n.value = (n.__value = r) ?? "");
						}), K(e, n);
					}), I(ft);
					var pt = H(ft, 2);
					dp(pt, 20, () => ng, (e) => e, (e, t) => {
						var n = e1(), r = {};
						U(() => {
							r !== (r = t) && (n.value = (n.__value = r) ?? "");
						}), K(e, n);
					}), I(pt);
					var mt = H(pt, 2), ht = (e) => {
						var t = t1(), n = V(t, !0);
						U(() => q(n, W(_))), K(e, t);
					};
					J(mt, (e) => {
						W(_) && e(ht);
					});
					var gt = V(H(mt, 2));
					I(y), U((e) => {
						q(F, `Max wall time (secs · ${e ?? ""}) `), Z(gt, "disabled", !W(v));
					}, [() => og(W(m))]), G("click", x, function(...e) {
						t.onCancel?.apply(this, e);
					}), $(w, () => W(n), (e) => z(n, e)), $(E, () => W(r), (e) => z(r, e)), $(ee, () => W(i), (e) => z(i, e)), $(te, () => W(a), (e) => z(a, e)), im(A, () => W(o), (e) => z(o, e)), im(N, () => W(s), (e) => z(s, e)), $(ce, () => W(m), (e) => z(m, e)), $(de, () => W(l), (e) => z(l, e)), $(pe, () => W(p), (e) => z(p, e)), $(ge, () => W(u), (e) => z(u, e)), $(et, () => W(d), (e) => z(d, e)), $(nt, () => W(f), (e) => z(f, e)), $(it, () => W(h), (e) => z(h, e)), mm(st, () => W(g), (e) => z(g, e)), mm(dt, () => W(c), (e) => z(c, e)), G("click", gt, async function() {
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
							export_gguf: W(g)
						});
					}), K(e, y), lt();
				})(e, {
					get busyOp() {
						return t.busyOp;
					},
					get initialDraft() {
						return W(j);
					},
					onSave: N,
					onCancel: () => z(c, !1)
				});
			};
			J(nt, (e) => {
				W(c) && t.onSaveProfile && e(rt);
			});
			var it = H(nt, 2), at = B(it), ot = H(B(at));
			nc(ot), I(at);
			var st = H(at, 2), ut = (e) => {
				var t = e0();
				dp(H(B(t), 2), 16, () => a().capture_paths.slice(0, 6), (e) => e, (e, t) => {
					var n = _1(), r = V(n, !0);
					U((e) => {
						Q(n, "title", t), q(r, e);
					}, [() => lg(t)]), G("click", n, () => z(h, mi(function(e, t) {
						let n = _h(e);
						return n.includes(t) ? e : n.length === 0 ? t : `${n.join("\n")}
${t}`;
					}(W(h), t)))), K(e, n);
				}), I(t), K(e, t);
			};
			J(st, (e) => {
				a() && a().capture_paths.length > 0 && e(ut);
			});
			var dt = H(st, 2), ft = (e) => {
				var t = n0(), n = B(t), r = V(n, !0), i = H(n, 2), a = (e) => {
					var t = t0();
					G("click", t, () => M(W(m).id)), K(e, t);
				};
				J(i, (e) => {
					W(ne) && e(a);
				}), I(t), U(() => {
					Q(n, "aria-expanded", W(s)), q(r, W(s) ? "Hide parameters" : "Customize parameters");
				}), G("click", n, () => z(s, !W(s))), K(e, t);
			};
			J(dt, (e) => {
				n() && e(ft);
			});
			var pt = H(dt, 2), mt = (e) => {
				var t = l0(), n = sa(t), r = B(n), i = H(B(r));
				X(i), I(r);
				var o = H(r, 2), s = H(B(o));
				X(s), I(o);
				var c = H(o, 2), l = H(B(c)), u = B(l);
				u.value = u.__value = "sft-dpo-lora";
				var d = H(u);
				d.value = d.__value = "sft-lora", I(l), rm(l), I(c), I(n);
				var f = H(n, 2);
				dp(f, 20, () => tg, (e) => e, (e, t) => {
					var n = r0(), r = {};
					U(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), I(f);
				var p = H(f, 2), m = B(p), h = H(B(m)), D = B(h);
				D.value = D.__value = "open_traffic";
				var ne = H(D);
				ne.value = ne.__value = "benchmark_tasks", I(h), rm(h), I(m);
				var A = H(m, 2), j = H(B(A)), M = B(j);
				M.value = M.__value = "redact";
				var re = H(M);
				re.value = re.__value = "drop";
				var N = H(re);
				N.value = N.__value = "off", I(j), rm(j), I(A);
				var ie = H(A, 2), P = H(B(ie));
				X(P), I(ie);
				var ae = H(ie, 2), oe = B(ae), se = H(oe);
				X(se), I(ae), I(p);
				var F = H(p, 2), ce = (e) => {
					var t = i0(), n = H(B(t));
					X(n), I(t), $(n, () => W(v), (e) => z(v, e)), K(e, t);
				}, le = (e) => {
					var t = a0(), n = H(B(t));
					X(n), I(t), $(n, () => W(y), (e) => z(y, e)), K(e, t);
				};
				J(F, (e) => {
					W(_) === "benchmark_tasks" ? e(ce) : e(le, -1);
				});
				var de = H(F, 2), fe = (e) => {
					var t = o0();
					dp(H(B(t), 2), 16, () => a().task_suite_paths.slice(0, 6), (e) => e, (e, t) => {
						var n = _1(), r = V(n, !0);
						U((e) => {
							Q(n, "title", t), q(r, e);
						}, [() => lg(t)]), G("click", n, () => {
							W(_) === "benchmark_tasks" ? z(v, mi(t)) : z(y, mi(t));
						}), K(e, n);
					}), I(t), K(e, t);
				};
				J(de, (e) => {
					a() && a().task_suite_paths.length > 0 && e(fe);
				});
				var pe = H(de, 2), me = B(pe);
				X(me), ue(2), I(pe);
				var he = H(pe, 2), ge = B(he);
				X(ge), ue(2), I(he);
				var _e = H(he, 2), et = (e) => {
					var t = c0(), n = sa(t), r = B(n);
					X(r), ue(2), I(n);
					var i = H(n, 2), a = (e) => {
						var t = s0(), n = B(t), r = H(B(n));
						X(r), I(n);
						var i = H(n, 2), a = H(B(i));
						X(a), I(i);
						var o = H(i, 2), s = H(B(o));
						X(s), I(o), I(t), $(r, () => W(O), (e) => z(O, e)), $(a, () => W(k), (e) => z(k, e)), $(s, () => W(te), (e) => z(te, e)), K(e, t);
					};
					J(i, (e) => {
						W(ee) && e(a);
					}), mm(r, () => W(ee), (e) => z(ee, e)), K(e, t);
				};
				J(_e, (e) => {
					W(T) && e(et);
				}), U((e) => q(oe, `Max wall time (secs · ${e ?? ""}) `), [() => og(W(E))]), $(i, () => W(g), (e) => z(g, e)), $(s, () => W(b), (e) => z(b, e)), im(l, () => W(x), (e) => z(x, e)), im(h, () => W(_), (e) => z(_, h.multiple ? lc(W(_), e) : e)), im(j, () => W(S), (e) => z(S, e)), $(P, () => W(w), (e) => z(w, e)), $(se, () => W(E), (e) => z(E, e)), mm(me, () => W(C), (e) => z(C, e)), mm(ge, () => W(T), (e) => z(T, e)), K(e, t);
			};
			J(pt, (e) => {
				(!n() || W(s)) && e(mt);
			});
			var ht = H(pt, 2), gt = B(ht), _t = H(gt, 2);
			I(ht), I(it), I(le);
			var en = H(le, 2), tn = (e) => {
				var n = u0(), r = B(n), i = B(r), a = H(B(i), 2), o = V(a, !0);
				I(i);
				var s = H(i, 2), c = V(H(B(s)), !0);
				I(s), I(r);
				var l = H(r, 2), u = V(l, !0), d = H(l, 2), f = B(d), p = V(H(B(f), 2));
				I(f);
				var m = H(f, 2), h = V(H(B(m), 2), !0);
				I(m);
				var g = H(m, 2), _ = V(H(B(g), 2), !0);
				I(g);
				var v = H(g, 2), y = V(H(B(v), 2), !0);
				I(v);
				var b = H(v, 2), x = V(H(B(b), 2));
				I(b);
				var S = H(b, 2), C = V(H(B(S), 2), !0);
				I(S), I(d), I(n), U((e) => {
					Y(a, 1, `pill ${e ?? ""}`, "svelte-1hxpfyd"), q(o, t.distillReport.status), q(c, t.distillReport.recipe), q(u, t.distillReport.detail), q(p, `${t.distillReport.prepare_stats.kept_examples ?? ""} / min ${t.distillReport.min_examples ?? ""}`), q(h, t.distillReport.prepare_stats.kept_dpo_pairs), q(_, t.distillReport.prepare_stats.kept_recovered_drafts), q(y, t.distillReport.prepare_stats.skipped_eval_or_control_leak), q(x, `${t.distillReport.prepare_stats.redacted_turns ?? ""} /
              ${t.distillReport.prepare_stats.skipped_secret_turns ?? ""}`), q(C, t.distillReport.prepare_stats.capture_lines_read);
				}, [() => {
					var e = t.distillReport.status;
					return e === "dry_run_ready" || e === "started" || e === "completed" ? "good" : e === "insufficient_yield" || e === "preempted" ? "warn" : "bad";
				}]), K(e, n);
			};
			J(en, (e) => {
				t.distillReport && e(tn);
			}), I(ce);
			var nn = H(ce, 2);
			(function(e, t) {
				ct(t, !0), gp(e, m_);
				let n = eh(t, "discovered", 3, null), r = /* @__PURE__ */ R(""), i = /* @__PURE__ */ R("30"), a = /* @__PURE__ */ R(!0), o = /* @__PURE__ */ R(!1), s = /* @__PURE__ */ L(() => String(W(i) ?? "").trim()), c = /* @__PURE__ */ L(() => {
					if (W(s).length === 0) return !0;
					let e = Number(W(s));
					return Number.isInteger(e) && e >= 1;
				}), l = /* @__PURE__ */ L(() => t.busyOp === null && W(r).trim().length > 0 && W(c) && (W(s).length > 0 || W(a)));
				async function u(e) {
					let n = function(e) {
						let t = e.path.trim();
						if (!t) throw Error("Capture JSONL path is required.");
						let n = String(e.maxAgeDays ?? "").trim(), r;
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
						path: W(r),
						maxAgeDays: W(s),
						dropSecrets: W(a),
						checkEmails: W(o),
						dryRun: e
					});
					await t.onPruneCapture(n);
				}
				var d = p_(), f = H(B(d), 4), p = B(f), m = H(B(p));
				X(m), I(p);
				var h = H(p, 2), g = (e) => {
					var t = n_();
					dp(H(B(t), 2), 16, () => n().capture_paths.slice(0, 6), (e) => e, (e, t) => {
						var n = t_(), i = V(n, !0);
						U((e) => {
							Q(n, "title", t), q(i, e);
						}, [() => lg(t)]), G("click", n, () => z(r, mi(t))), K(e, n);
					}), I(t), K(e, t);
				};
				J(h, (e) => {
					n() && n().capture_paths.length > 0 && e(g);
				});
				var _ = H(h, 2), v = B(_), y = H(B(v));
				X(y), I(v), I(_);
				var b = H(_, 2), x = B(b);
				X(x), ue(2), I(b);
				var S = H(b, 2), C = B(S);
				X(C), ue(2), I(S);
				var w = H(S, 2), T = B(w), E = H(T, 2), D = H(E, 2);
				I(w), I(f);
				var ee = H(f, 2), O = (e) => {
					var n = d_(), r = sa(n), i = B(r), a = V(H(B(i), 2));
					I(i);
					var o = H(i, 2), s = V(H(B(o), 2));
					I(o);
					var c = H(o, 2), l = H(B(c), 2), u = V(l, !0);
					I(c);
					var d = H(c, 2), f = V(H(B(d), 2), !0);
					I(d);
					var p = H(d, 2), m = (e) => {
						var n = r_(), r = V(H(B(n), 2));
						I(n), U((e, t) => q(r, `${e ?? ""} →
            ${t ?? ""}`), [() => hh(t.captureSummary.oldest_ts_unix_secs), () => hh(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
					};
					J(p, (e) => {
						(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(m);
					}), I(r);
					var h = H(r, 2), g = (e) => {
						var n = u_(), r = B(n), i = V(H(B(r), 2));
						I(r);
						var a = H(r, 2);
						dp(a, 21, () => t.captureSummary.sample_preview, (e) => e.line_number, (e, t) => {
							var n = l_(), r = B(n), i = B(r), a = V(i), o = H(i, 2), s = (e) => {
								K(e, i_());
							};
							J(o, (e) => {
								W(t).synthesized && e(s);
							});
							var c = H(o, 2), l = (e) => {
								var n = a_(), r = V(n);
								U(() => q(r, `${W(t).draft_count ?? ""} drafts`)), K(e, n);
							};
							J(c, (e) => {
								W(t).draft_count > 0 && e(l);
							});
							var u = H(c, 2), d = (e) => {
								K(e, o_());
							};
							J(u, (e) => {
								W(t).has_secret && e(d);
							}), I(r);
							var f = H(r, 2), p = (e) => {
								var n = s_(), r = H(B(n));
								I(n), U(() => q(r, ` ${W(t).prompt_preview ?? ""}`)), K(e, n);
							};
							J(f, (e) => {
								W(t).prompt_preview && e(p);
							});
							var m = H(f, 2), h = (e) => {
								var n = c_(), r = H(B(n));
								I(n), U(() => q(r, ` ${W(t).response_preview ?? ""}`)), K(e, n);
							};
							J(m, (e) => {
								W(t).response_preview && e(h);
							}), I(n), U(() => q(a, `Line #${W(t).line_number ?? ""}`)), K(e, n);
						}), I(a), I(n), U(() => q(i, `Showing first ${t.captureSummary.sample_preview.length ?? ""} of
            ${t.captureSummary.valid_json_lines ?? ""} valid turns`)), K(e, n);
					};
					J(h, (e) => {
						t.captureSummary.sample_preview && t.captureSummary.sample_preview.length > 0 && e(g);
					}), U((e) => {
						q(a, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(s, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(l, 1, ep(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-5504rd"), q(u, t.captureSummary.turns_with_secrets), q(f, e);
					}, [() => ph(t.captureSummary.file_bytes)]), K(e, n);
				};
				J(ee, (e) => {
					t.captureSummary && e(O);
				});
				var k = H(ee, 2), te = (e) => {
					var n = f_(), r = B(n), i = H(B(r), 2), a = V(i, !0);
					I(r);
					var o = H(r, 2), s = B(o), c = V(H(B(s), 2));
					I(s);
					var l = H(s, 2), u = V(H(B(l), 2), !0);
					I(l);
					var d = H(l, 2), f = V(H(B(d), 2), !0);
					I(d), I(o), I(n), U(() => {
						Y(i, 1, ep(["pill", t.pruneSummary.dry_run ? "warn" : "good"]), "svelte-5504rd"), q(a, t.pruneSummary.dry_run ? "DRY RUN" : "APPLIED"), q(c, `${t.pruneSummary.lines_before ?? ""} → ${t.pruneSummary.lines_kept ?? ""}`), q(u, t.pruneSummary.lines_removed_age), q(f, t.pruneSummary.lines_removed_secrets);
					}), K(e, n);
				};
				J(k, (e) => {
					t.pruneSummary && e(te);
				}), I(d), U((e) => {
					Z(T, "disabled", e), Z(E, "disabled", !W(l)), Z(D, "disabled", !W(l));
				}, [() => !W(r).trim() || t.busyOp !== null]), $(m, () => W(r), (e) => z(r, e)), $(y, () => W(i), (e) => z(i, e)), mm(x, () => W(a), (e) => z(a, e)), mm(C, () => W(o), (e) => z(o, e)), G("click", T, () => t.onInspectCapture(W(r).trim())), G("click", E, () => u(!0)), G("click", D, () => u(!1)), K(e, d), lt();
			})(B(nn), {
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
			}), I(nn);
			var rn = H(nn, 2);
			(function(e, t) {
				ct(t, !0), gp(e, __);
				let n = /* @__PURE__ */ R(""), r = /* @__PURE__ */ R("staging/ingested"), i = /* @__PURE__ */ R("auto"), a = /* @__PURE__ */ R(""), o = /* @__PURE__ */ R(""), s = /* @__PURE__ */ R("redact"), c = /* @__PURE__ */ R(!1), l = /* @__PURE__ */ L(() => t.busyOp === null && _h(W(n)).length > 0 && W(r).trim().length > 0);
				var u = g_(), d = H(B(u), 4), f = B(d), p = H(B(f));
				nc(p), I(f);
				var m = H(f, 2), h = B(m), g = H(B(h));
				X(g), I(h);
				var _ = H(h, 2), v = H(B(_)), y = B(v);
				y.value = y.__value = "auto";
				var b = H(y);
				b.value = b.__value = "chat";
				var x = H(b);
				x.value = x.__value = "tools";
				var S = H(x);
				S.value = S.__value = "completions";
				var C = H(S);
				C.value = C.__value = "text", I(v), rm(v), I(_);
				var w = H(_, 2), T = H(B(w)), E = B(T);
				E.value = E.__value = "redact";
				var D = H(E);
				D.value = D.__value = "drop";
				var ee = H(D);
				ee.value = ee.__value = "off", I(T), rm(T), I(w), I(m);
				var O = H(m, 2), k = B(O), te = H(B(k));
				X(te), I(k);
				var ne = H(k, 2), A = H(B(ne));
				X(A), I(ne), I(O);
				var j = H(O, 2), M = B(j);
				X(M), ue(2), I(j);
				var re = V(H(j, 2));
				I(d);
				var N = H(d, 2), ie = (e) => {
					var n = h_(), r = B(n), i = V(H(B(r), 2));
					I(r);
					var a = H(r, 2), o = V(H(B(a), 2));
					I(a);
					var s = H(a, 2), c = V(H(B(s), 2), !0);
					I(s);
					var l = H(s, 2), u = H(B(l), 2), d = V(B(u), !0);
					I(u), I(l), I(n), U(() => {
						q(i, `${t.ingestManifest.kept_examples ?? ""} / ${t.ingestManifest.kept_val_examples ?? ""}`), q(o, `${t.ingestManifest.redacted_turns ?? ""} / ${t.ingestManifest.skipped_secret_turns ?? ""}`), q(c, t.ingestManifest.skipped_invalid), q(d, t.ingestManifest.train_sft_sha256);
					}), K(e, n);
				};
				J(N, (e) => {
					t.ingestManifest && e(ie);
				}), I(u), U(() => Z(re, "disabled", !W(l))), $(p, () => W(n), (e) => z(n, e)), $(g, () => W(r), (e) => z(r, e)), im(v, () => W(i), (e) => z(i, v.multiple ? lc(W(i), e) : e)), im(T, () => W(s), (e) => z(s, T.multiple ? lc(W(s), e) : e)), $(te, () => W(a), (e) => z(a, e)), $(A, () => W(o), (e) => z(o, e)), mm(M, () => W(c), (e) => z(c, e)), G("click", re, async function() {
					let e = function(e) {
						let t = _h(e.inputPathsRaw), n = e.outDir.trim();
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
				}), K(e, u), lt();
			})(B(rn), {
				get busyOp() {
					return t.busyOp;
				},
				get ingestManifest() {
					return t.ingestManifest;
				},
				get onIngestDataset() {
					return t.onIngestDataset;
				}
			}), I(rn);
			var an = H(rn, 2);
			(function(e, t) {
				ct(t, !0), gp(e, e_);
				let n = /* @__PURE__ */ R(""), r = /* @__PURE__ */ R("staging/dataset"), i = /* @__PURE__ */ R("open_traffic"), a = /* @__PURE__ */ R(""), o = /* @__PURE__ */ R(""), s = /* @__PURE__ */ R("redact"), c = /* @__PURE__ */ R(!0), l = /* @__PURE__ */ R("Qwen/Qwen3-4B"), u = /* @__PURE__ */ R("sft-dpo-lora"), d = /* @__PURE__ */ R("staging/dataset/train_sft.jsonl"), f = /* @__PURE__ */ R("staging/dataset/train_dpo.jsonl"), p = /* @__PURE__ */ R("staging/job-run"), m = /* @__PURE__ */ R(!0), h = /* @__PURE__ */ L(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && (W(i) === "open_traffic" || W(a).trim().length > 0)), g = /* @__PURE__ */ L(() => t.busyOp === null && W(l).trim().length > 0 && W(d).trim().length > 0 && W(p).trim().length > 0 && (W(u) === "sft-lora" || W(f).trim().length > 0));
				var _ = _g(), v = B(_), y = H(B(v), 2), b = B(y), x = H(B(b));
				X(x), I(b);
				var S = H(b, 2), C = H(B(S)), w = B(C);
				w.value = w.__value = "open_traffic";
				var T = H(w);
				T.value = T.__value = "benchmark_tasks", I(C), rm(C), I(S);
				var E = H(S, 2), D = (e) => {
					var t = dg(), n = H(B(t));
					X(n), I(t), $(n, () => W(a), (e) => z(a, e)), K(e, t);
				}, ee = (e) => {
					var t = fg(), n = H(B(t));
					X(n), I(t), $(n, () => W(o), (e) => z(o, e)), K(e, t);
				};
				J(E, (e) => {
					W(i) === "benchmark_tasks" ? e(D) : e(ee, -1);
				});
				var O = H(E, 2), k = B(O), te = H(B(k));
				X(te), I(k);
				var ne = H(k, 2), A = H(B(ne)), j = B(A);
				j.value = j.__value = "redact";
				var M = H(j);
				M.value = M.__value = "drop";
				var re = H(M);
				re.value = re.__value = "off", I(A), rm(A), I(ne), I(O);
				var N = H(O, 2), ie = B(N);
				X(ie), ue(2), I(N);
				var P = H(N, 2), ae = B(P), oe = H(ae, 2);
				I(P);
				var se = H(P, 2), F = (e) => {
					var n = mg(), r = B(n), i = V(H(B(r), 2));
					I(r);
					var a = H(r, 2), o = V(H(B(a), 2));
					I(a);
					var s = H(a, 2), c = H(B(s), 2), l = V(c, !0);
					I(s);
					var u = H(s, 2), d = V(H(B(u), 2), !0);
					I(u);
					var f = H(u, 2), p = (e) => {
						var n = pg(), r = V(H(B(n), 2));
						I(n), U((e, t) => q(r, `${e ?? ""} →
                ${t ?? ""}`), [() => hh(t.captureSummary.oldest_ts_unix_secs), () => hh(t.captureSummary.newest_ts_unix_secs)]), K(e, n);
					};
					J(f, (e) => {
						(t.captureSummary.oldest_ts_unix_secs || t.captureSummary.newest_ts_unix_secs) && e(p);
					}), I(n), U((e) => {
						q(i, `${t.captureSummary.valid_json_lines ?? ""} / ${t.captureSummary.total_lines ?? ""}`), q(o, `${t.captureSummary.synthesized_turns ?? ""} / ${t.captureSummary.multi_draft_turns ?? ""}`), Y(c, 1, ep(t.captureSummary.turns_with_secrets > 0 ? "warn-text" : ""), "svelte-17jdxoj"), q(l, t.captureSummary.turns_with_secrets), q(d, e);
					}, [() => ph(t.captureSummary.file_bytes)]), K(e, n);
				};
				J(se, (e) => {
					t.captureSummary && e(F);
				}), I(y), I(v);
				var ce = H(v, 2), le = H(B(ce), 2), de = B(le), fe = H(B(de));
				X(fe), I(de);
				var pe = H(de, 2);
				dp(pe, 20, () => tg, (e) => e, (e, t) => {
					var n = hg(), r = {};
					U(() => {
						r !== (r = t) && (n.value = (n.__value = r) ?? "");
					}), K(e, n);
				}), I(pe);
				var me = H(pe, 2), he = H(B(me)), ge = B(he);
				ge.value = ge.__value = "sft-dpo-lora";
				var _e = H(ge);
				_e.value = _e.__value = "sft-lora", I(he), rm(he), I(me);
				var et = H(me, 2), tt = H(B(et));
				X(tt), I(et);
				var nt = H(et, 2), rt = (e) => {
					var t = gg(), n = H(B(t));
					X(n), I(t), $(n, () => W(f), (e) => z(f, e)), K(e, t);
				};
				J(nt, (e) => {
					W(u) === "sft-dpo-lora" && e(rt);
				});
				var it = H(nt, 2), at = H(B(it));
				X(at), I(it);
				var ot = H(it, 2), st = B(ot);
				X(st), ue(2), I(ot);
				var ut = V(H(ot, 2));
				I(le), I(ce), I(_), U((e) => {
					Z(ae, "disabled", e), Z(oe, "disabled", !W(h)), Z(ut, "disabled", !W(g));
				}, [() => !W(n).trim() || t.busyOp !== null]), $(x, () => W(n), (e) => z(n, e)), im(C, () => W(i), (e) => z(i, C.multiple ? lc(W(i), e) : e)), $(te, () => W(r), (e) => z(r, e)), im(A, () => W(s), (e) => z(s, A.multiple ? lc(W(s), e) : e)), mm(ie, () => W(c), (e) => z(c, e)), G("click", ae, () => t.onInspectCapture(W(n).trim())), G("click", oe, async function() {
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
					await t.onPrepareDataset(e) && (z(d, `${e.out_dir}/train_sft.jsonl`), z(f, `${e.out_dir}/train_dpo.jsonl`));
				}), $(fe, () => W(l), (e) => z(l, e)), im(he, () => W(u), (e) => z(u, he.multiple ? lc(W(u), e) : e)), $(tt, () => W(d), (e) => z(d, e)), $(at, () => W(p), (e) => z(p, e)), mm(st, () => W(m), (e) => z(m, e)), G("click", ut, async function() {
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
				}), K(e, _), lt();
			})(B(an), {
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
			}), I(an), I(oe), U(() => {
				Q(ce, "hidden", !n() && W(o) !== "distill"), q(fe, n() ? "Quick Distill" : "One-Shot Distillation Wizard"), Z(gt, "disabled", !W(P)), Z(_t, "disabled", !W(P)), Q(nn, "hidden", n() || W(o) !== "hygiene"), Q(rn, "hidden", n() || W(o) !== "ingest"), Q(an, "hidden", n() || W(o) !== "manual");
			}), $(ot, () => W(h), (e) => z(h, e)), G("click", gt, () => ae(!0)), G("click", _t, () => ae(!1)), K(e, oe), lt();
		})(fn, {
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
				await M(e.dry_run ? "Dry-run distill" : "Start distillation", async () => {
					let n = await nh(t.host, "distill", e);
					z(S, n), t.host.notifications.show({
						title: e.dry_run ? `Dry-run: ${n.status}` : `Distill: ${n.status}`,
						description: n.detail,
						tone: n.status === "dry_run_ready" || n.status === "started" || n.status === "completed" ? "success" : "warning"
					});
				}) && !e.dry_run && W(S)?.job && z(r, "jobs");
			},
			onSaveProfile: async function(e) {
				return M("Save profile", async () => {
					let n = await nh(t.host, "save_profile", e);
					n.profiles.length > 0 && z(d, n.profiles.slice()), j("good", "Profile saved", `${n.profile.label} (${n.profile.id})`);
				});
			},
			onDeleteProfile: async function(e) {
				return M("Delete profile", async () => {
					let n = await nh(t.host, "delete_profile", { id: e });
					n.profiles.length > 0 && z(d, n.profiles.slice()), j("good", n.reset_to_builtin ? "Built-in profile reset" : "Profile deleted", n.deleted_id);
				});
			},
			onInspectCapture: function(e) {
				M("Inspect capture", async () => {
					z(b, await nh(t.host, "capture_inspect", { path: e }));
				});
			},
			onPruneCapture: async function(e) {
				await M(e.dry_run ? "Preview capture prune" : "Prune capture", async () => {
					let n = await nh(t.host, "capture_prune", e);
					z(x, n), t.host.notifications.show({
						title: n.dry_run ? "Prune dry-run complete" : "Capture pruned",
						description: `${n.lines_before} → ${n.lines_kept} lines`,
						tone: n.dry_run ? "info" : "success"
					});
				});
			},
			onIngestDataset: async function(e) {
				await M("Ingest dataset", async () => {
					let n = await nh(t.host, "ingest_dataset", e);
					z(C, n), t.host.notifications.show({
						title: "Dataset ingested",
						description: `${n.kept_examples} training examples written`,
						tone: "success"
					});
				});
			},
			onPrepareDataset: async function(e) {
				return M("Prepare dataset", async () => {
					await nh(t.host, "prepare", e), t.host.notifications.show({
						title: "Dataset prepared",
						description: e.out_dir,
						tone: "success"
					});
				});
			},
			onPlanJob: async function(e) {
				await M("Plan job", async () => {
					let n = await nh(t.host, "plan_job", e);
					t.host.notifications.show({
						title: "Job planned",
						description: n.id,
						tone: "success"
					});
				}) && z(r, "jobs");
			}
		});
	}
	I(dn);
	var pn = H(dn, 2);
	(function(e, t) {
		ct(t, !0), gp(e, p4);
		let n = /* @__PURE__ */ R("Qwen/Qwen3-4B"), r = /* @__PURE__ */ R("staging/job-run/adapter"), i = /* @__PURE__ */ R("staging/job-run/export"), a = /* @__PURE__ */ R("Q4_K_M"), o = /* @__PURE__ */ L(() => t.busyOp === null && W(n).trim().length > 0 && W(r).trim().length > 0 && W(i).trim().length > 0);
		var s = f4(), c = B(s), l = B(c), u = B(l), d = H(B(u), 2), f = (e) => {
			var n = g2(), r = V(B(n), !0);
			I(n), U(() => q(r, t.slot.slot_dir)), K(e, n);
		};
		J(d, (e) => {
			t.slot?.slot_dir && e(f);
		}), I(u);
		var p = H(u, 2), m = (e) => {
			var n = _2();
			U(() => Z(n, "disabled", t.busyOp !== null)), G("click", n, function(...e) {
				t.onRollback?.apply(this, e);
			}), K(e, n);
		};
		J(p, (e) => {
			t.slot?.rollback_available && e(m);
		}), I(l);
		var h = H(l, 2), g = (e) => {
			var n = c4(), r = H(B(n), 2), i = B(r), a = V(i, !0), o = H(i, 2), s = (e) => {
				K(e, e4());
			}, c = (e) => {
				K(e, t4());
			};
			J(o, (e) => {
				t.slot.active_file_exists ? e(s) : e(c, -1);
			}), I(r);
			var l = H(r, 4), u = V(l, !0), d = H(l, 4), f = B(d), p = V(f, !0), m = H(f, 2), h = (e) => {
				K(e, n4());
			}, g = (e) => {
				K(e, r4());
			}, _ = (e) => {
				K(e, i4());
			};
			J(m, (e) => {
				t.slot.active_sha256_verified === !0 ? e(h) : t.slot.active_sha256_verified === !1 ? e(g, 1) : e(_, -1);
			}), I(d);
			var v = H(d, 4), y = B(v), b = (e) => {
				var n = o4(), r = sa(n), i = V(r, !0), a = H(r, 2), o = (e) => {
					K(e, a4());
				};
				J(a, (e) => {
					t.slot.rollback_available || e(o);
				}), U(() => q(i, t.slot.previous_gguf)), K(e, n);
			}, x = (e) => {
				K(e, s4());
			};
			J(y, (e) => {
				t.slot.previous_gguf ? e(b) : e(x, -1);
			}), I(v), I(n), U((e) => {
				q(a, t.slot.active_gguf ?? "—"), q(u, e), q(p, t.slot.active_sha256 ?? "—");
			}, [() => ph(t.slot.active_file_bytes)]), K(e, n);
		}, _ = (e) => {
			var n = l4(), r = V(H(B(n)), !0);
			ue(), I(n), U(() => q(r, t.slot?.slot_dir ?? "default slot")), K(e, n);
		};
		J(h, (e) => {
			t.slot?.has_active ? e(g) : e(_, -1);
		}), I(c);
		var v = H(c, 2), y = H(B(v), 4), b = B(y), x = H(B(b));
		X(x), I(b);
		var S = H(b, 2), C = H(B(S));
		X(C), I(S);
		var w = H(S, 2), T = H(B(w));
		X(T), I(w);
		var E = H(w, 2), D = H(B(E));
		X(D), I(E), I(y);
		var ee = H(y, 2);
		dp(ee, 20, () => tg, (e) => e, (e, t) => {
			var n = u4(), r = {};
			U(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), I(ee);
		var O = H(ee, 2);
		dp(O, 20, () => ng, (e) => e, (e, t) => {
			var n = u4(), r = {};
			U(() => {
				r !== (r = t) && (n.value = (n.__value = r) ?? "");
			}), K(e, n);
		}), I(O);
		var k = H(O, 2), te = V(k), ne = H(k, 2), A = (e) => {
			var n = d4(), r = sa(n), i = H(B(r), 2), a = V(B(i), !0);
			I(i);
			var o = H(i, 4), s = V(B(o), !0);
			I(o);
			var c = H(o, 4), l = V(B(c), !0);
			I(c), I(r);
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
		J(ne, (e) => {
			t.exportPlan && e(A);
		}), I(v), I(s), U(() => Z(te, "disabled", !W(o))), $(x, () => W(n), (e) => z(n, e)), $(C, () => W(r), (e) => z(r, e)), $(T, () => W(i), (e) => z(i, e)), $(D, () => W(a), (e) => z(a, e)), G("click", te, function() {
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
		}), K(e, s), lt();
	})(B(pn), {
		get slot() {
			return W(h);
		},
		get busyOp() {
			return W(s);
		},
		get exportPlan() {
			return W(E);
		},
		onRollback: fe,
		onPreviewExportPlan: function(e) {
			M("Export plan", async () => {
				z(E, await nh(t.host, "export_plan", e));
			});
		}
	}), I(pn), I(pe), U((e) => {
		em(pe, e), q(et, t.page.label), Y(at, 1, ep(["mode-btn", W(n) === "simple" && "active"]), "svelte-1qah6rb"), Q(at, "aria-pressed", W(n) === "simple"), Y(ot, 1, ep(["mode-btn", W(n) === "advanced" && "active"]), "svelte-1qah6rb"), Q(ot, "aria-pressed", W(n) === "advanced"), Z(st, "disabled", W(s) !== null), Y(mt, 1, ep(["tab", W(r) === "jobs" && "active"]), "svelte-1qah6rb"), Q(mt, "aria-current", W(r) === "jobs" ? "page" : void 0), q(gt, `Jobs (${W(m).length ?? ""})`), Y(tn, 1, ep(["tab", W(r) === "distill" && "active"]), "svelte-1qah6rb"), Q(tn, "aria-current", W(r) === "distill" ? "page" : void 0), q(nn, W(n) === "simple" ? "Quick Distill" : "Distill & Data"), Q(un, "hidden", W(n) !== "advanced" || W(r) !== "evaluate"), Q(dn, "hidden", W(r) !== "distill"), Q(pn, "hidden", W(n) !== "advanced" || W(r) !== "slot");
	}, [() => ug(t.host.appearance)]), G("click", at, () => a("simple")), G("click", ot, () => a("advanced")), G("click", st, () => A(!0, !1)), G("click", mt, () => z(r, "jobs")), G("click", tn, () => z(r, "distill")), K(e, pe), lt();
}
tc(["click"]);
// node_modules/svelte/src/reactivity/set.js
var d6 = [
	"forEach",
	"isDisjointFrom",
	"isSubsetOf",
	"isSupersetOf"
], f6 = [
	"difference",
	"intersection",
	"symmetricDifference",
	"union"
], p6 = !1, m6 = class e extends Set {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ R(0);
	#n = /* @__PURE__ */ R(0);
	#r = pl || -1;
	constructor(e) {
		if (super(), e) {
			for (var t of e) super.add(t);
			this.#n.v = super.size;
		}
		p6 || this.#a();
	}
	#i(e) {
		return pl === this.#r ? /* @__PURE__ */ R(e) : oi(e);
	}
	#a() {
		p6 = !0;
		var t = e.prototype, n = Set.prototype;
		for (let e of d6) t[e] = function(...t) {
			return W(this.#t), n[e].apply(this, t);
		};
		for (let r of f6) t[r] = function(...t) {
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
		return ci(this.#t), super.has(e) || (super.add(e), li(this.#n, super.size), fi(this.#t)), this;
	}
	delete(e) {
		var t = this.#e, n = t.get(e);
		ci(this.#t);
		var r = super.delete(e);
		return n !== void 0 && (t.delete(e), li(n, !1)), r && (li(this.#n, super.size), fi(this.#t)), r;
	}
	clear() {
		if (ci(this.#t), super.size !== 0) {
			super.clear();
			var e = this.#e;
			for (var t of e.values()) li(t, !1);
			e.clear(), li(this.#n, 0), fi(this.#t);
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
h6 = /* @__PURE__ */ n("<section class=\"guardrails svelte-1d3b9og\"><header class=\"hdr svelte-1d3b9og\"><h3 class=\"svelte-1d3b9og\"> </h3> <p class=\"sub svelte-1d3b9og\">Admission and preemption bounds enforced before any isolated training worker starts.</p></header> <div class=\"grid svelte-1d3b9og\"><label class=\"field toggle svelte-1d3b9og\"><input type=\"checkbox\" class=\"svelte-1d3b9og\"/> <span>Preempt active training immediately when local inference starts</span></label> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-resume\">Auto-resume idle cooldown (s, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-resume\" type=\"number\" min=\"0\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-temp\">Max GPU/SoC temp (°C, 0 or 40–110)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-temp\" type=\"number\" min=\"0\" max=\"110\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-min-disk\">Min free disk headroom (GiB, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-min-disk\" type=\"number\" min=\"0\" max=\"10000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-power\">Max Jetson / desktop NVIDIA GPU power (mW, 0 disables)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-power\" type=\"number\" min=\"0\" max=\"1000000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-max-wall\">Max wall time per job (s, 0 or 60–604800)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-max-wall\" type=\"number\" min=\"0\" max=\"604800\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div></div> <div class=\"divider svelte-1d3b9og\"></div> <header class=\"hdr svelte-1d3b9og\"><h4 class=\"svelte-1d3b9og\">Autonomous Idle-GPU Auto-Distill (Opt-In)</h4> <p class=\"sub svelte-1d3b9og\">When enabled, idle GPUs periodically check for new MoA captures and launch bounded training\n      automatically using your chosen hardware profile.</p></header> <div class=\"grid svelte-1d3b9og\"><label class=\"field toggle svelte-1d3b9og\"><input type=\"checkbox\" class=\"svelte-1d3b9og\"/> <span>Enable autonomous idle-GPU distillation when new captures accumulate</span></label> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-cap\">Watched capture JSONL path (optional, defaults to env)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-cap\" type=\"text\" placeholder=\"/path/to/moa-captures.jsonl\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-min\">Auto-distill min verified examples (1–100000)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-min\" type=\"number\" min=\"1\" max=\"100000\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-profile\">Auto-distill hardware profile ID</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-profile\" type=\"text\" placeholder=\"edge\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div> <div class=\"field svelte-1d3b9og\"><label for=\"md-auto-distill-cooldown\">Auto-distill cooldown (s, 60–604800)</label> <div class=\"row svelte-1d3b9og\"><input id=\"md-auto-distill-cooldown\" type=\"number\" min=\"60\" max=\"604800\" step=\"60\" class=\"svelte-1d3b9og\"/> <button type=\"button\" class=\"svelte-1d3b9og\">Save</button></div></div></div></section>"), g6 = {
	hash: "svelte-1d3b9og",
	code: ".guardrails.svelte-1d3b9og {background:var(--md-panel-strong);border:1px solid var(--md-border);border-radius:var(--md-radius-lg);color:var(--md-fg);display:grid;gap:12px;padding:14px 16px;}.hdr.svelte-1d3b9og h3:where(.svelte-1d3b9og),\n  .hdr.svelte-1d3b9og h4:where(.svelte-1d3b9og) {font-size:1rem;font-weight:600;margin:0 0 4px;}.divider.svelte-1d3b9og {border-top:1px solid var(--md-border-soft);}.sub.svelte-1d3b9og {color:var(--md-muted);font-size:0.85rem;margin:0;}.grid.svelte-1d3b9og {display:grid;gap:12px;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));}.field.svelte-1d3b9og {display:grid;font-size:0.85rem;gap:6px;}.toggle.svelte-1d3b9og {align-items:center;display:flex;gap:8px;grid-column:1 / -1;}.row.svelte-1d3b9og {display:flex;gap:8px;}input[type=\"number\"].svelte-1d3b9og,\n  input[type=\"text\"].svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);flex:1;font:inherit;min-width:0;padding:6px 10px;}button.svelte-1d3b9og {background:var(--md-panel);border:1px solid var(--md-border);border-radius:var(--md-radius);color:var(--md-fg);cursor:pointer;font:inherit;padding:6px 12px;}input.svelte-1d3b9og:focus-visible,\n  button.svelte-1d3b9og:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}button.svelte-1d3b9og:disabled {cursor:not-allowed;opacity:0.5;}"
};
function _6(e, t) {
	ct(t, !0), gp(e, g6);
	function n(e, t) {
		return t === "preempt_on_inference" ? !!(e.preempt_on_inference ?? !0) : t === "auto_distill_enabled" ? !!(e.auto_distill_enabled ?? !1) : t === "auto_distill_capture_path" ? String(e.auto_distill_capture_path ?? "") : t === "auto_distill_profile" ? String(e.auto_distill_profile ?? "edge") : Number(t === "auto_distill_min_examples" ? e.auto_distill_min_examples ?? 25 : t === "auto_distill_cooldown_secs" ? e.auto_distill_cooldown_secs ?? 3600 : e[t] ?? 0);
	}
	let r = /* @__PURE__ */ R({}), i = /* @__PURE__ */ R({}), a = new m6(), o = /* @__PURE__ */ L(() => {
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
		z(i, {
			...W(i),
			[e]: t
		});
	}
	function l(e) {
		if (!(e in W(i))) return;
		let t = { ...W(i) };
		delete t[e], z(i, t);
	}
	async function u(e, o) {
		a.add(e);
		try {
			let a = await t.host.config.requestMutation({
				plugin: t.host.plugin.name,
				settings: { [e]: o }
			}), s = a?.settings && Object.hasOwn(a.settings, e) ? n(a.settings, e) : o;
			z(r, {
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
				description: eg(n),
				tone: "error"
			});
		} finally {
			a.delete(e);
		}
	}
	var d = h6(), f = B(d), p = V(B(f), !0);
	ue(2), I(f);
	var m = H(f, 2), h = B(m), g = B(h);
	X(g), ue(2), I(h);
	var _ = H(h, 2), v = H(B(_), 2), y = B(v);
	X(y);
	var b = H(y, 2);
	I(v), I(_);
	var x = H(_, 2), S = H(B(x), 2), C = B(S);
	X(C);
	var w = H(C, 2);
	I(S), I(x);
	var T = H(x, 2), E = H(B(T), 2), D = B(E);
	X(D);
	var ee = H(D, 2);
	I(E), I(T);
	var O = H(T, 2), k = H(B(O), 2), te = B(k);
	X(te);
	var ne = H(te, 2);
	I(k), I(O);
	var A = H(O, 2), j = H(B(A), 2), M = B(j);
	X(M);
	var re = H(M, 2);
	I(j), I(A), I(m);
	var N = H(m, 6), ie = B(N), P = B(ie);
	X(P), ue(2), I(ie);
	var ae = H(ie, 2), oe = H(B(ae), 2), se = B(oe);
	X(se);
	var F = H(se, 2);
	I(oe), I(ae);
	var ce = H(ae, 2), le = H(B(ce), 2), de = B(le);
	X(de);
	var fe = H(de, 2);
	I(le), I(ce);
	var pe = H(ce, 2), me = H(B(pe), 2), he = B(me);
	X(he);
	var ge = H(he, 2);
	I(me), I(pe);
	var _e = H(pe, 2), et = H(B(_e), 2), tt = B(et);
	X(tt);
	var nt = H(tt, 2);
	I(et), I(_e), I(N), I(d), U((e, n, r, i, a, o, s, c, l, u, f, m, h, _, v, x, S, T, E, O, k, A, j) => {
		em(d, e), q(p, t.section.title), dm(g, n), Z(g, "disabled", r), um(y, i), Z(b, "disabled", a), um(C, o), Z(w, "disabled", s), um(D, c), Z(ee, "disabled", l), um(te, u), Z(ne, "disabled", f), um(M, m), Z(re, "disabled", h), dm(P, _), Z(P, "disabled", v), um(se, x), Z(F, "disabled", S), um(de, T), Z(fe, "disabled", E), um(he, O), Z(ge, "disabled", k), um(tt, A), Z(nt, "disabled", j);
	}, [
		() => ug(t.host.appearance),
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
	}), G("input", y, (e) => c("auto_resume_idle_secs", Number(e.currentTarget.value))), G("click", b, () => u("auto_resume_idle_secs", s("auto_resume_idle_secs"))), G("input", C, (e) => c("max_temp_celsius", Number(e.currentTarget.value))), G("click", w, () => u("max_temp_celsius", s("max_temp_celsius"))), G("input", D, (e) => c("min_free_disk_gib", Number(e.currentTarget.value))), G("click", ee, () => u("min_free_disk_gib", s("min_free_disk_gib"))), G("input", te, (e) => c("max_power_mw", Number(e.currentTarget.value))), G("click", ne, () => u("max_power_mw", s("max_power_mw"))), G("input", M, (e) => c("max_wall_secs", Number(e.currentTarget.value))), G("click", re, () => u("max_wall_secs", s("max_wall_secs"))), G("change", P, (e) => {
		let t = e.currentTarget.checked;
		c("auto_distill_enabled", t), u("auto_distill_enabled", t);
	}), G("input", se, (e) => c("auto_distill_capture_path", e.currentTarget.value)), G("click", F, () => u("auto_distill_capture_path", s("auto_distill_capture_path"))), G("input", de, (e) => c("auto_distill_min_examples", Number(e.currentTarget.value))), G("click", fe, () => u("auto_distill_min_examples", s("auto_distill_min_examples"))), G("input", he, (e) => c("auto_distill_profile", e.currentTarget.value)), G("click", ge, () => u("auto_distill_profile", s("auto_distill_profile"))), G("input", tt, (e) => c("auto_distill_cooldown_secs", Number(e.currentTarget.value))), G("click", nt, () => u("auto_distill_cooldown_secs", s("auto_distill_cooldown_secs"))), K(e, d), lt();
}
tc([
	"change",
	"input",
	"click"
]);
// src/components/LogsDistillContribution.svelte
var eb = /* @__PURE__ */ n("<span class=\"contrib svelte-6nevnw\"><button type=\"button\"> </button></span>"), tb = {
	hash: "svelte-6nevnw",
	code: ".contrib.svelte-6nevnw {display:inline-flex;align-items:center;}.pill-btn.svelte-6nevnw {background:var(--md-panel);border:1px solid var(--md-border);border-radius:999px;color:var(--md-fg);cursor:pointer;font:inherit;font-size:0.78rem;font-weight:600;padding:2px 10px;white-space:nowrap;}.pill-btn.good.svelte-6nevnw {border-color:var(--md-good);color:var(--md-good);}.pill-btn.warn.svelte-6nevnw {border-color:var(--md-warn);color:var(--md-warn);}.pill-btn.svelte-6nevnw:focus-visible {outline:2px solid var(--md-accent);outline-offset:2px;}"
};
function nb(e, t) {
	ct(t, !0), gp(e, tb);
	let n = /* @__PURE__ */ R(null), r = /* @__PURE__ */ L(() => {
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
	}), i = /* @__PURE__ */ L(() => t.subject.slot === "logs_request" ? `Open Distillation console (request ${t.subject.requestId})` : "Open Distillation console");
	th(() => {
		let e = new AbortController();
		return nh(t.host, "status", {}, e.signal).then((t) => {
			e.signal.aborted || z(n, t);
		}).catch(() => {}), () => e.abort();
	});
	var a = eb(), o = B(a), s = V(o, !0);
	I(a), U((e) => {
		em(a, e), Y(o, 1, ep(["pill-btn", W(r).tone]), "svelte-6nevnw"), Q(o, "title", W(i)), q(s, W(r).label);
	}, [() => ug(t.host.appearance)]), G("click", o, () => t.host.navigation.openPluginPage("jobs")), K(e, a), lt();
}
tc(["click"]);
// src/register-mesh-plugin-ui.ts
async function r(e) {
	return {
		pages: { jobs: ({ element: e, host: t, page: n }) => {
			let r = ff(u6, {
				target: e,
				props: {
					host: t,
					page: n
				}
			});
			return { unmount: () => hf(r) };
		} },
		configSections: { guardrails: ({ element: e, host: t, section: n }) => {
			let r = ff(_6, {
				target: e,
				props: {
					host: t,
					section: n
				}
			});
			return { unmount: () => hf(r) };
		} },
		contributions: { "logs-distill": ({ element: e, host: t, subject: n }) => {
			let r = ff(nb, {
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
