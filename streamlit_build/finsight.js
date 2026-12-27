function X8(F) {
  return F && F.__esModule && Object.prototype.hasOwnProperty.call(F, "default") ? F.default : F;
}
var zs = { exports: {} }, fl = {};
var pu;
function z8() {
  if (pu) return fl;
  pu = 1;
  var F = /* @__PURE__ */ Symbol.for("react.transitional.element"), _ = /* @__PURE__ */ Symbol.for("react.fragment");
  function D(o, j, q) {
    var G = null;
    if (q !== void 0 && (G = "" + q), j.key !== void 0 && (G = "" + j.key), "key" in j) {
      q = {};
      for (var z in j)
        z !== "key" && (q[z] = j[z]);
    } else q = j;
    return j = q.ref, {
      $$typeof: F,
      type: o,
      key: G,
      ref: j !== void 0 ? j : null,
      props: q
    };
  }
  return fl.Fragment = _, fl.jsx = D, fl.jsxs = D, fl;
}
var cu;
function D8() {
  return cu || (cu = 1, zs.exports = z8()), zs.exports;
}
var r = D8(), Ds = { exports: {} }, ta = {};
var fu;
function j8() {
  if (fu) return ta;
  fu = 1;
  var F = /* @__PURE__ */ Symbol.for("react.transitional.element"), _ = /* @__PURE__ */ Symbol.for("react.portal"), D = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), j = /* @__PURE__ */ Symbol.for("react.profiler"), q = /* @__PURE__ */ Symbol.for("react.consumer"), G = /* @__PURE__ */ Symbol.for("react.context"), z = /* @__PURE__ */ Symbol.for("react.forward_ref"), Z = /* @__PURE__ */ Symbol.for("react.suspense"), M = /* @__PURE__ */ Symbol.for("react.memo"), T = /* @__PURE__ */ Symbol.for("react.lazy"), h = /* @__PURE__ */ Symbol.for("react.activity"), R = /* @__PURE__ */ Symbol.for("react.view_transition"), ra = Symbol.iterator;
  function ua(c) {
    return c === null || typeof c != "object" ? null : (c = ra && c[ra] || c["@@iterator"], typeof c == "function" ? c : null);
  }
  var w = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, x = Object.assign, W = {};
  function la(c, N, I) {
    this.props = c, this.context = N, this.refs = W, this.updater = I || w;
  }
  la.prototype.isReactComponent = {}, la.prototype.setState = function(c, N) {
    if (typeof c != "object" && typeof c != "function" && c != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, c, N, "setState");
  }, la.prototype.forceUpdate = function(c) {
    this.updater.enqueueForceUpdate(this, c, "forceUpdate");
  };
  function E() {
  }
  E.prototype = la.prototype;
  function X(c, N, I) {
    this.props = c, this.context = N, this.refs = W, this.updater = I || w;
  }
  var H = X.prototype = new E();
  H.constructor = X, x(H, la.prototype), H.isPureReactComponent = !0;
  var ga = Array.isArray;
  function B() {
  }
  var $ = { H: null, A: null, T: null, S: null }, $a = Object.prototype.hasOwnProperty;
  function Da(c, N, I) {
    var Y = I.ref;
    return {
      $$typeof: F,
      type: c,
      key: N,
      ref: Y !== void 0 ? Y : null,
      props: I
    };
  }
  function xa(c, N) {
    return Da(c.type, N, c.props);
  }
  function Ea(c) {
    return typeof c == "object" && c !== null && c.$$typeof === F;
  }
  function fA(c) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + c.replace(/[=:]/g, function(I) {
      return N[I];
    });
  }
  var J = /\/+/g;
  function ba(c, N) {
    return typeof c == "object" && c !== null && c.key != null ? fA("" + c.key) : N.toString(36);
  }
  function p(c) {
    switch (c.status) {
      case "fulfilled":
        return c.value;
      case "rejected":
        throw c.reason;
      default:
        switch (typeof c.status == "string" ? c.then(B, B) : (c.status = "pending", c.then(
          function(N) {
            c.status === "pending" && (c.status = "fulfilled", c.value = N);
          },
          function(N) {
            c.status === "pending" && (c.status = "rejected", c.reason = N);
          }
        )), c.status) {
          case "fulfilled":
            return c.value;
          case "rejected":
            throw c.reason;
        }
    }
    throw c;
  }
  function C(c, N, I, Y, Fa) {
    var ha = typeof c;
    (ha === "undefined" || ha === "boolean") && (c = null);
    var _a = !1;
    if (c === null) _a = !0;
    else
      switch (ha) {
        case "bigint":
        case "string":
        case "number":
          _a = !0;
          break;
        case "object":
          switch (c.$$typeof) {
            case F:
            case _:
              _a = !0;
              break;
            case T:
              return _a = c._init, C(
                _a(c._payload),
                N,
                I,
                Y,
                Fa
              );
          }
      }
    if (_a)
      return Fa = Fa(c), _a = Y === "" ? "." + ba(c, 0) : Y, ga(Fa) ? (I = "", _a != null && (I = _a.replace(J, "$&/") + "/"), C(Fa, N, I, "", function(re) {
        return re;
      })) : Fa != null && (Ea(Fa) && (Fa = xa(
        Fa,
        I + (Fa.key == null || c && c.key === Fa.key ? "" : ("" + Fa.key).replace(
          J,
          "$&/"
        ) + "/") + _a
      )), N.push(Fa)), 1;
    _a = 0;
    var Q = Y === "" ? "." : Y + ":";
    if (ga(c))
      for (var ea = 0; ea < c.length; ea++)
        Y = c[ea], ha = Q + ba(Y, ea), _a += C(
          Y,
          N,
          I,
          ha,
          Fa
        );
    else if (ea = ua(c), typeof ea == "function")
      for (c = ea.call(c), ea = 0; !(Y = c.next()).done; )
        Y = Y.value, ha = Q + ba(Y, ea++), _a += C(
          Y,
          N,
          I,
          ha,
          Fa
        );
    else if (ha === "object") {
      if (typeof c.then == "function")
        return C(
          p(c),
          N,
          I,
          Y,
          Fa
        );
      throw N = String(c), Error(
        "Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(c).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return _a;
  }
  function Aa(c, N, I) {
    if (c == null) return c;
    var Y = [], Fa = 0;
    return C(c, Y, "", "", function(ha) {
      return N.call(I, ha, Fa++);
    }), Y;
  }
  function Ta(c) {
    if (c._status === -1) {
      var N = c._result, I = N();
      I.then(
        function(Y) {
          (c._status === 0 || c._status === -1) && (c._status = 1, c._result = Y, I.status === void 0 && (I.status = "fulfilled", I.value = Y));
        },
        function(Y) {
          (c._status === 0 || c._status === -1) && (c._status = 2, c._result = Y, I.status === void 0 && (I.status = "rejected", I.reason = Y));
        }
      ), c._status === -1 && (c._status = 0, c._result = I);
    }
    if (c._status === 1) return c._result.default;
    throw c._result;
  }
  var V = typeof reportError == "function" ? reportError : function(c) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var N = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof c == "object" && c !== null && typeof c.message == "string" ? String(c.message) : String(c),
        error: c
      });
      if (!window.dispatchEvent(N)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", c);
      return;
    }
    console.error(c);
  };
  function na(c) {
    var N = $.T, I = {};
    I.types = N !== null ? N.types : null, $.T = I;
    try {
      var Y = c(), Fa = $.S;
      Fa !== null && Fa(I, Y), typeof Y == "object" && Y !== null && typeof Y.then == "function" && Y.then(B, V);
    } catch (ha) {
      V(ha);
    } finally {
      N !== null && I.types !== null && (N.types = I.types), $.T = N;
    }
  }
  function va(c) {
    var N = $.T;
    if (N !== null) {
      var I = N.types;
      I === null ? N.types = [c] : I.indexOf(c) === -1 && I.push(c);
    } else na(va.bind(null, c));
  }
  var Sa = {
    map: Aa,
    forEach: function(c, N, I) {
      Aa(
        c,
        function() {
          N.apply(this, arguments);
        },
        I
      );
    },
    count: function(c) {
      var N = 0;
      return Aa(c, function() {
        N++;
      }), N;
    },
    toArray: function(c) {
      return Aa(c, function(N) {
        return N;
      }) || [];
    },
    only: function(c) {
      if (!Ea(c))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return c;
    }
  };
  return ta.Activity = h, ta.Children = Sa, ta.Component = la, ta.Fragment = D, ta.Profiler = j, ta.PureComponent = X, ta.StrictMode = o, ta.Suspense = Z, ta.ViewTransition = R, ta.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $, ta.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(c) {
      return $.H.useMemoCache(c);
    }
  }, ta.addTransitionType = va, ta.cache = function(c) {
    return function() {
      return c.apply(null, arguments);
    };
  }, ta.cacheSignal = function() {
    return null;
  }, ta.cloneElement = function(c, N, I) {
    if (c == null)
      throw Error(
        "The argument must be a React element, but you passed " + c + "."
      );
    var Y = x({}, c.props), Fa = c.key;
    if (N != null)
      for (ha in N.key !== void 0 && (Fa = "" + N.key), N)
        !$a.call(N, ha) || ha === "key" || ha === "__self" || ha === "__source" || ha === "ref" && N.ref === void 0 || (Y[ha] = N[ha]);
    var ha = arguments.length - 2;
    if (ha === 1) Y.children = I;
    else if (1 < ha) {
      for (var _a = Array(ha), Q = 0; Q < ha; Q++)
        _a[Q] = arguments[Q + 2];
      Y.children = _a;
    }
    return Da(c.type, Fa, Y);
  }, ta.createContext = function(c) {
    return c = {
      $$typeof: G,
      _currentValue: c,
      _currentValue2: c,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, c.Provider = c, c.Consumer = {
      $$typeof: q,
      _context: c
    }, c;
  }, ta.createElement = function(c, N, I) {
    var Y, Fa = {}, ha = null;
    if (N != null)
      for (Y in N.key !== void 0 && (ha = "" + N.key), N)
        $a.call(N, Y) && Y !== "key" && Y !== "__self" && Y !== "__source" && (Fa[Y] = N[Y]);
    var _a = arguments.length - 2;
    if (_a === 1) Fa.children = I;
    else if (1 < _a) {
      for (var Q = Array(_a), ea = 0; ea < _a; ea++)
        Q[ea] = arguments[ea + 2];
      Fa.children = Q;
    }
    if (c && c.defaultProps)
      for (Y in _a = c.defaultProps, _a)
        Fa[Y] === void 0 && (Fa[Y] = _a[Y]);
    return Da(c, ha, Fa);
  }, ta.createRef = function() {
    return { current: null };
  }, ta.forwardRef = function(c) {
    return { $$typeof: z, render: c };
  }, ta.isValidElement = Ea, ta.lazy = function(c) {
    return {
      $$typeof: T,
      _payload: { _status: -1, _result: c },
      _init: Ta
    };
  }, ta.memo = function(c, N) {
    return {
      $$typeof: M,
      type: c,
      compare: N === void 0 ? null : N
    };
  }, ta.startTransition = na, ta.unstable_useCacheRefresh = function() {
    return $.H.useCacheRefresh();
  }, ta.use = function(c) {
    return $.H.use(c);
  }, ta.useActionState = function(c, N, I) {
    return $.H.useActionState(c, N, I);
  }, ta.useCallback = function(c, N) {
    return $.H.useCallback(c, N);
  }, ta.useContext = function(c) {
    return $.H.useContext(c);
  }, ta.useDebugValue = function() {
  }, ta.useDeferredValue = function(c, N) {
    return $.H.useDeferredValue(c, N);
  }, ta.useEffect = function(c, N) {
    return $.H.useEffect(c, N);
  }, ta.useEffectEvent = function(c) {
    return $.H.useEffectEvent(c);
  }, ta.useId = function() {
    return $.H.useId();
  }, ta.useImperativeHandle = function(c, N, I) {
    return $.H.useImperativeHandle(c, N, I);
  }, ta.useInsertionEffect = function(c, N) {
    return $.H.useInsertionEffect(c, N);
  }, ta.useLayoutEffect = function(c, N) {
    return $.H.useLayoutEffect(c, N);
  }, ta.useMemo = function(c, N) {
    return $.H.useMemo(c, N);
  }, ta.useOptimistic = function(c, N) {
    return $.H.useOptimistic(c, N);
  }, ta.useReducer = function(c, N, I) {
    return $.H.useReducer(c, N, I);
  }, ta.useRef = function(c) {
    return $.H.useRef(c);
  }, ta.useState = function(c) {
    return $.H.useState(c);
  }, ta.useSyncExternalStore = function(c, N, I) {
    return $.H.useSyncExternalStore(
      c,
      N,
      I
    );
  }, ta.useTransition = function() {
    return $.H.useTransition();
  }, ta.version = "19.3.1", ta;
}
var gu;
function xs() {
  return gu || (gu = 1, Ds.exports = j8()), Ds.exports;
}
var K = xs();
const Cs = /* @__PURE__ */ X8(K);
var js = { exports: {} }, gl = {}, Es = { exports: {} }, Ls = {};
var mu;
function E8() {
  return mu || (mu = 1, (function(F) {
    function _(p, C) {
      var Aa = p.length;
      p.push(C);
      a: for (; 0 < Aa; ) {
        var Ta = Aa - 1 >>> 1, V = p[Ta];
        if (0 < j(V, C))
          p[Ta] = C, p[Aa] = V, Aa = Ta;
        else break a;
      }
    }
    function D(p) {
      return p.length === 0 ? null : p[0];
    }
    function o(p) {
      if (p.length === 0) return null;
      var C = p[0], Aa = p.pop();
      if (Aa !== C) {
        p[0] = Aa;
        a: for (var Ta = 0, V = p.length, na = V >>> 1; Ta < na; ) {
          var va = 2 * (Ta + 1) - 1, Sa = p[va], c = va + 1, N = p[c];
          if (0 > j(Sa, Aa))
            c < V && 0 > j(N, Sa) ? (p[Ta] = N, p[c] = Aa, Ta = c) : (p[Ta] = Sa, p[va] = Aa, Ta = va);
          else if (c < V && 0 > j(N, Aa))
            p[Ta] = N, p[c] = Aa, Ta = c;
          else break a;
        }
      }
      return C;
    }
    function j(p, C) {
      var Aa = p.sortIndex - C.sortIndex;
      return Aa !== 0 ? Aa : p.id - C.id;
    }
    if (F.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var q = performance;
      F.unstable_now = function() {
        return q.now();
      };
    } else {
      var G = Date, z = G.now();
      F.unstable_now = function() {
        return G.now() - z;
      };
    }
    var Z = [], M = [], T = 1, h = null, R = 3, ra = !1, ua = !1, w = !1, x = !1, W = typeof setTimeout == "function" ? setTimeout : null, la = typeof clearTimeout == "function" ? clearTimeout : null, E = typeof setImmediate < "u" ? setImmediate : null;
    function X(p) {
      for (var C = D(M); C !== null; ) {
        if (C.callback === null) o(M);
        else if (C.startTime <= p)
          o(M), C.sortIndex = C.expirationTime, _(Z, C);
        else break;
        C = D(M);
      }
    }
    function H(p) {
      if (w = !1, X(p), !ua)
        if (D(Z) !== null)
          ua = !0, ga || (ga = !0, Ea());
        else {
          var C = D(M);
          C !== null && ba(H, C.startTime - p);
        }
    }
    var ga = !1, B = -1, $ = 5, $a = -1;
    function Da() {
      return x ? !0 : !(F.unstable_now() - $a < $);
    }
    function xa() {
      if (x = !1, ga) {
        var p = F.unstable_now();
        $a = p;
        var C = !0;
        try {
          a: {
            ua = !1, w && (w = !1, la(B), B = -1), ra = !0;
            var Aa = R;
            try {
              A: {
                for (X(p), h = D(Z); h !== null && !(h.expirationTime > p && Da()); ) {
                  var Ta = h.callback;
                  if (typeof Ta == "function") {
                    h.callback = null, R = h.priorityLevel;
                    var V = Ta(
                      h.expirationTime <= p
                    );
                    if (p = F.unstable_now(), typeof V == "function") {
                      h.callback = V, X(p), C = !0;
                      break A;
                    }
                    h === D(Z) && o(Z), X(p);
                  } else o(Z);
                  h = D(Z);
                }
                if (h !== null) C = !0;
                else {
                  var na = D(M);
                  na !== null && ba(
                    H,
                    na.startTime - p
                  ), C = !1;
                }
              }
              break a;
            } finally {
              h = null, R = Aa, ra = !1;
            }
            C = void 0;
          }
        } finally {
          C ? Ea() : ga = !1;
        }
      }
    }
    var Ea;
    if (typeof E == "function")
      Ea = function() {
        E(xa);
      };
    else if (typeof MessageChannel < "u") {
      var fA = new MessageChannel(), J = fA.port2;
      fA.port1.onmessage = xa, Ea = function() {
        J.postMessage(null);
      };
    } else
      Ea = function() {
        W(xa, 0);
      };
    function ba(p, C) {
      B = W(function() {
        p(F.unstable_now());
      }, C);
    }
    F.unstable_IdlePriority = 5, F.unstable_ImmediatePriority = 1, F.unstable_LowPriority = 4, F.unstable_NormalPriority = 3, F.unstable_Profiling = null, F.unstable_UserBlockingPriority = 2, F.unstable_cancelCallback = function(p) {
      p.callback = null;
    }, F.unstable_forceFrameRate = function(p) {
      0 > p || 125 < p ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : $ = 0 < p ? Math.floor(1e3 / p) : 5;
    }, F.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, F.unstable_next = function(p) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var C = 3;
          break;
        default:
          C = R;
      }
      var Aa = R;
      R = C;
      try {
        return p();
      } finally {
        R = Aa;
      }
    }, F.unstable_requestPaint = function() {
      x = !0;
    }, F.unstable_runWithPriority = function(p, C) {
      switch (p) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          p = 3;
      }
      var Aa = R;
      R = p;
      try {
        return C();
      } finally {
        R = Aa;
      }
    }, F.unstable_scheduleCallback = function(p, C, Aa) {
      var Ta = F.unstable_now();
      switch (typeof Aa == "object" && Aa !== null ? (Aa = Aa.delay, Aa = typeof Aa == "number" && 0 < Aa ? Ta + Aa : Ta) : Aa = Ta, p) {
        case 1:
          var V = -1;
          break;
        case 2:
          V = 250;
          break;
        case 5:
          V = 1073741823;
          break;
        case 4:
          V = 1e4;
          break;
        default:
          V = 5e3;
      }
      return V = Aa + V, p = {
        id: T++,
        callback: C,
        priorityLevel: p,
        startTime: Aa,
        expirationTime: V,
        sortIndex: -1
      }, Aa > Ta ? (p.sortIndex = Aa, _(M, p), D(Z) === null && p === D(M) && (w ? (la(B), B = -1) : w = !0, ba(H, Aa - Ta))) : (p.sortIndex = V, _(Z, p), ua || ra || (ua = !0, ga || (ga = !0, Ea()))), p;
    }, F.unstable_shouldYield = Da, F.unstable_wrapCallback = function(p) {
      var C = R;
      return function() {
        var Aa = R;
        R = C;
        try {
          return p.apply(this, arguments);
        } finally {
          R = Aa;
        }
      };
    };
  })(Ls)), Ls;
}
var Fu;
function L8() {
  return Fu || (Fu = 1, Es.exports = E8()), Es.exports;
}
var Rs = { exports: {} }, sA = {};
var bu;
function R8() {
  if (bu) return sA;
  bu = 1;
  var F = xs();
  function _(T) {
    var h = "https://react.dev/errors/" + T;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        h += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + T + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function D() {
  }
  var o = {
    d: {
      f: D,
      r: function() {
        throw Error(_(522));
      },
      D,
      C: D,
      L: D,
      m: D,
      X: D,
      S: D,
      M: D
    },
    p: 0,
    findDOMNode: null
  }, j = /* @__PURE__ */ Symbol.for("react.portal"), q = /* @__PURE__ */ Symbol.for("react.recoverable"), G = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function z(T, h, R) {
    var ra = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: j,
      key: ra == null ? null : ra === G ? G : "" + ra,
      children: T,
      containerInfo: h,
      implementation: R
    };
  }
  var Z = F.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function M(T, h) {
    if (T === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return sA.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, sA.browser = function(T) {
    return { $$typeof: q, _reason: T };
  }, sA.createPortal = function(T, h) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(_(299));
    return z(T, h, null, R);
  }, sA.flushSync = function(T) {
    var h = Z.T, R = o.p;
    try {
      if (Z.T = null, o.p = 2, T) return T();
    } finally {
      Z.T = h, o.p = R, o.d.f();
    }
  }, sA.preconnect = function(T, h) {
    typeof T == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, o.d.C(T, h));
  }, sA.prefetchDNS = function(T) {
    typeof T == "string" && o.d.D(T);
  }, sA.preinit = function(T, h) {
    if (typeof T == "string" && h && typeof h.as == "string") {
      var R = h.as, ra = M(R, h.crossOrigin), ua = typeof h.integrity == "string" ? h.integrity : void 0, w = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      R === "style" ? o.d.S(
        T,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: ra,
          integrity: ua,
          fetchPriority: w
        }
      ) : R === "script" && o.d.X(T, {
        crossOrigin: ra,
        integrity: ua,
        fetchPriority: w,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, sA.preinitModule = function(T, h) {
    if (typeof T == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var R = M(
            h.as,
            h.crossOrigin
          );
          o.d.M(T, {
            crossOrigin: R,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && o.d.M(T);
  }, sA.preload = function(T, h) {
    if (typeof T == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var R = h.as, ra = M(R, h.crossOrigin);
      o.d.L(T, R, {
        crossOrigin: ra,
        integrity: typeof h.integrity == "string" ? h.integrity : void 0,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0,
        type: typeof h.type == "string" ? h.type : void 0,
        fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0,
        referrerPolicy: typeof h.referrerPolicy == "string" ? h.referrerPolicy : void 0,
        imageSrcSet: typeof h.imageSrcSet == "string" ? h.imageSrcSet : void 0,
        imageSizes: typeof h.imageSizes == "string" ? h.imageSizes : void 0,
        media: typeof h.media == "string" ? h.media : void 0
      });
    }
  }, sA.preloadModule = function(T, h) {
    if (typeof T == "string")
      if (h) {
        var R = M(h.as, h.crossOrigin);
        o.d.m(T, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: R,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else o.d.m(T);
  }, sA.requestFormReset = function(T) {
    o.d.r(T);
  }, sA.unstable_batchedUpdates = function(T, h) {
    return T(h);
  }, sA.useFormState = function(T, h, R) {
    return Z.H.useFormState(T, h, R);
  }, sA.useFormStatus = function() {
    return Z.H.useHostTransitionStatus();
  }, sA.version = "19.3.1", sA;
}
var vu;
function Z8() {
  if (vu) return Rs.exports;
  vu = 1;
  function F() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(F);
      } catch (_) {
        console.error(_);
      }
  }
  return F(), Rs.exports = R8(), Rs.exports;
}
var hu;
function C8() {
  if (hu) return gl;
  hu = 1;
  var F = L8(), _ = xs(), D = Z8();
  function o(a) {
    var A = "https://react.dev/errors/" + a;
    if (1 < arguments.length) {
      A += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        A += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + a + "; visit " + A + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function j(a) {
    return !(!a || a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11);
  }
  function q(a) {
    for (var A = a, e = A; e && !e.alternate; )
      A = e, (A.flags & 4098) !== 0 && (a = A.return), e = A.return;
    for (; A.return; ) A = A.return;
    return A.tag === 3 ? a : null;
  }
  function G(a) {
    if (a.tag === 13) {
      var A = a.memoizedState;
      if (A === null && (a = a.alternate, a !== null && (A = a.memoizedState)), A !== null) return A.dehydrated;
    }
    return null;
  }
  function z(a) {
    if (a.tag === 31) {
      var A = a.memoizedState;
      if (A === null && (a = a.alternate, a !== null && (A = a.memoizedState)), A !== null) return A.dehydrated;
    }
    return null;
  }
  function Z(a) {
    if (q(a) !== a)
      throw Error(o(188));
  }
  function M(a) {
    var A = a.alternate;
    if (!A) {
      if (A = q(a), A === null) throw Error(o(188));
      return A !== a ? null : a;
    }
    for (var e = a, t = A; ; ) {
      var l = e.return;
      if (l === null) break;
      var n = l.alternate;
      if (n === null) {
        if (t = l.return, t !== null) {
          e = t;
          continue;
        }
        break;
      }
      if (l.child === n.child) {
        for (n = l.child; n; ) {
          if (n === e) return Z(l), a;
          if (n === t) return Z(l), A;
          n = n.sibling;
        }
        throw Error(o(188));
      }
      if (e.return !== t.return) e = l, t = n;
      else {
        for (var i = !1, s = l.child; s; ) {
          if (s === e) {
            i = !0, e = l, t = n;
            break;
          }
          if (s === t) {
            i = !0, t = l, e = n;
            break;
          }
          s = s.sibling;
        }
        if (!i) {
          for (s = n.child; s; ) {
            if (s === e) {
              i = !0, e = n, t = l;
              break;
            }
            if (s === t) {
              i = !0, t = n, e = l;
              break;
            }
            s = s.sibling;
          }
          if (!i) throw Error(o(189));
        }
      }
      if (e.alternate !== t) throw Error(o(190));
    }
    if (e.tag !== 3) throw Error(o(188));
    return e.stateNode.current === e ? a : A;
  }
  function T(a) {
    var A = a.tag;
    if (A === 5 || A === 26 || A === 27 || A === 6) return a;
    for (a = a.child; a !== null; ) {
      if (A = T(a), A !== null) return A;
      a = a.sibling;
    }
    return null;
  }
  function h(a, A, e, t, l, n) {
    for (; a !== null; ) {
      if ((a.tag === 5 || a.tag === 27 || a.tag === 6) && e(a, t, l, n) || (a.tag !== 22 || a.memoizedState === null) && (A || a.tag !== 5 && a.tag !== 27) && h(
        a.child,
        A,
        e,
        t,
        l,
        n
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function R(a) {
    for (a = a.return; a !== null; ) {
      if (a.tag === 3 || a.tag === 5 || a.tag === 27) return a;
      a = a.return;
    }
    return null;
  }
  function ra(a) {
    var A = !1;
    for (a = a.return; a !== null && (a.tag === 4 && (A = !0), !(a.tag === 3 || a.tag === 5 || a.tag === 27)); )
      a = a.return;
    return A;
  }
  function ua(a) {
    var A = [null, null], e = R(a);
    return e === null || w(
      A,
      a,
      e.child,
      { foundSelf: !1 }
    ), A;
  }
  function w(a, A, e, t) {
    for (; e !== null; ) {
      if (e === A) t.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (t.foundSelf) return a[1] = e, !0;
        a[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && w(
        a,
        A,
        e.child,
        t
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function x(a) {
    switch (a.tag) {
      case 5:
      case 27:
      case 6:
        return a.stateNode;
      case 3:
        return a.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var W = null, la = null;
  function E(a, A, e) {
    return a === e ? !0 : a === A ? (W = a, !0) : !1;
  }
  function X(a, A, e) {
    return a === e ? (la = a, !1) : a === A ? (la !== null && (W = a), !0) : !1;
  }
  function H(a) {
    if (a === null) return null;
    do
      a = a === null ? null : a.return;
    while (a && a.tag !== 5 && a.tag !== 27 && a.tag !== 3);
    return a || null;
  }
  function ga(a, A, e) {
    for (var t = 0, l = a; l; l = e(l)) t++;
    l = 0;
    for (var n = A; n; n = e(n)) l++;
    for (; 0 < t - l; ) a = e(a), t--;
    for (; 0 < l - t; ) A = e(A), l--;
    for (; t--; ) {
      if (a === A || A !== null && a === A.alternate)
        return a;
      a = e(a), A = e(A);
    }
    return null;
  }
  var B = Object.assign, $ = /* @__PURE__ */ Symbol.for("react.element"), $a = /* @__PURE__ */ Symbol.for("react.transitional.element"), Da = /* @__PURE__ */ Symbol.for("react.portal"), xa = /* @__PURE__ */ Symbol.for("react.fragment"), Ea = /* @__PURE__ */ Symbol.for("react.strict_mode"), fA = /* @__PURE__ */ Symbol.for("react.profiler"), J = /* @__PURE__ */ Symbol.for("react.consumer"), ba = /* @__PURE__ */ Symbol.for("react.context"), p = /* @__PURE__ */ Symbol.for("react.forward_ref"), C = /* @__PURE__ */ Symbol.for("react.suspense"), Aa = /* @__PURE__ */ Symbol.for("react.suspense_list"), Ta = /* @__PURE__ */ Symbol.for("react.memo"), V = /* @__PURE__ */ Symbol.for("react.lazy"), na = /* @__PURE__ */ Symbol.for("react.activity"), va = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Sa = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), c = /* @__PURE__ */ Symbol.for("react.view_transition"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), I = Symbol.iterator;
  function Y(a) {
    return a === null || typeof a != "object" ? null : (a = I && a[I] || a["@@iterator"], typeof a == "function" ? a : null);
  }
  var Fa = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ha(a) {
    if (a == null) return null;
    if (typeof a == "function")
      return a.$$typeof === Fa ? null : a.displayName || a.name || null;
    if (typeof a == "string") return a;
    switch (a) {
      case xa:
        return "Fragment";
      case fA:
        return "Profiler";
      case Ea:
        return "StrictMode";
      case C:
        return "Suspense";
      case Aa:
        return "SuspenseList";
      case na:
        return "Activity";
      case c:
        return "ViewTransition";
    }
    if (typeof a == "object")
      switch (a.$$typeof) {
        case Da:
          return "Portal";
        case ba:
          return a.displayName || "Context";
        case J:
          return (a._context.displayName || "Context") + ".Consumer";
        case p:
          var A = a.render;
          return a = a.displayName, a || (a = A.displayName || A.name || "", a = a !== "" ? "ForwardRef(" + a + ")" : "ForwardRef"), a;
        case Ta:
          return A = a.displayName || null, A !== null ? A : ha(a.type) || "Memo";
        case V:
          A = a._payload, a = a._init;
          try {
            return ha(a(A));
          } catch {
          }
      }
    return null;
  }
  var _a = Array.isArray, Q = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ea = D.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, re = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Jn = [], Tt = -1;
  function JA(a) {
    return { current: a };
  }
  function aA(a) {
    0 > Tt || (a.current = Jn[Tt], Jn[Tt] = null, Tt--);
  }
  function La(a, A) {
    Tt++, Jn[Tt] = a.current, a.current = A;
  }
  var GA = JA(null), h0 = JA(null), Ne = JA(null), Fl = JA(null);
  function bl(a, A) {
    switch (La(Ne, A), La(h0, a), La(GA, null), A.nodeType) {
      case 9:
      case 11:
        a = (a = A.documentElement) && (a = a.namespaceURI) ? k5(a) : 0;
        break;
      default:
        if (a = A.tagName, A = A.namespaceURI)
          A = k5(A), a = _5(A, a);
        else
          switch (a) {
            case "svg":
              a = 1;
              break;
            case "math":
              a = 2;
              break;
            default:
              a = 0;
          }
    }
    aA(GA), La(GA, a);
  }
  function Vt() {
    aA(GA), aA(h0), aA(Ne);
  }
  function Gn(a) {
    var A = a.memoizedState;
    A !== null && (f0._currentValue = A.memoizedState, La(Fl, a)), A = GA.current;
    var e = _5(A, a.type);
    A !== e && (La(h0, a), La(GA, e));
  }
  function vl(a) {
    h0.current === a && (aA(GA), aA(h0)), Fl.current === a && (aA(Fl), f0._currentValue = re);
  }
  var Yn, Ms;
  function Te(a) {
    if (Yn === void 0)
      try {
        throw Error();
      } catch (e) {
        var A = e.stack.trim().match(/\n( *(at )?)/);
        Yn = A && A[1] || "", Ms = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Yn + a + Ms;
  }
  var wn = !1;
  function $n(a, A) {
    if (!a || wn) return "";
    wn = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var t = {
        DetermineComponentFrameRoot: function() {
          try {
            if (A) {
              var S = function() {
                throw Error();
              };
              if (Object.defineProperty(S.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(S, []);
                } catch (L) {
                  var f = L;
                }
                Reflect.construct(a, [], S);
              } else {
                try {
                  S.call();
                } catch (L) {
                  f = L;
                }
                S = !1;
                try {
                  var v = Object.getOwnPropertyDescriptor(
                    a.prototype,
                    "props"
                  );
                  Object.defineProperty(a.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), S = !0, new a();
                } finally {
                  S && (v !== void 0 ? Object.defineProperty(a.prototype, "props", v) : delete a.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (L) {
                f = L;
              }
              (S = a()) && typeof S.catch == "function" && S.catch(function() {
              });
            }
          } catch (L) {
            if (L && f && typeof L.stack == "string")
              return [L.stack, f.stack];
          }
          return [null, null];
        }
      };
      t.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l = Object.getOwnPropertyDescriptor(
        t.DetermineComponentFrameRoot,
        "name"
      );
      l && l.configurable && Object.defineProperty(
        t.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = t.DetermineComponentFrameRoot(), i = n[0], s = n[1];
      if (i && s) {
        var u = i.split(`
`), m = s.split(`
`);
        for (l = t = 0; t < u.length && !u[t].includes("DetermineComponentFrameRoot"); )
          t++;
        for (; l < m.length && !m[l].includes(
          "DetermineComponentFrameRoot"
        ); )
          l++;
        if (t === u.length || l === m.length)
          for (t = u.length - 1, l = m.length - 1; 1 <= t && 0 <= l && u[t] !== m[l]; )
            l--;
        for (; 1 <= t && 0 <= l; t--, l--)
          if (u[t] !== m[l]) {
            if (t !== 1 || l !== 1)
              do
                if (t--, l--, 0 > l || u[t] !== m[l]) {
                  var k = `
` + u[t].replace(" at new ", " at ");
                  return a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName)), k;
                }
              while (1 <= t && 0 <= l);
            break;
          }
      }
    } finally {
      wn = !1, Error.prepareStackTrace = e;
    }
    return (e = a ? a.displayName || a.name : "") ? Te(e) : "";
  }
  function Eu(a, A) {
    switch (a.tag) {
      case 26:
      case 27:
      case 5:
        return Te(a.type);
      case 16:
        return Te("Lazy");
      case 13:
        return a.child !== A && A !== null ? Te("Suspense Fallback") : Te("Suspense");
      case 19:
        return Te("SuspenseList");
      case 0:
      case 15:
        return $n(a.type, !1);
      case 11:
        return $n(a.type.render, !1);
      case 1:
        return $n(a.type, !0);
      case 31:
        return Te("Activity");
      case 30:
        return Te("ViewTransition");
      default:
        return "";
    }
  }
  function Ws(a) {
    try {
      var A = "", e = null;
      do
        A += Eu(a, e), e = a, a = a.return;
      while (a);
      return A;
    } catch (t) {
      return `
Error generating stack: ` + t.message + `
` + t.stack;
    }
  }
  var a1 = Object.prototype.hasOwnProperty, A1 = F.unstable_scheduleCallback, e1 = F.unstable_cancelCallback, Lu = F.unstable_shouldYield, Ru = F.unstable_requestPaint, _A = F.unstable_now, Zu = F.unstable_getCurrentPriorityLevel, Qs = F.unstable_ImmediatePriority, Ks = F.unstable_UserBlockingPriority, hl = F.unstable_NormalPriority, Cu = F.unstable_LowPriority, Hs = F.unstable_IdlePriority, Uu = F.log, xu = F.unstable_setDisableYieldValue, k0 = null, yA = null;
  function Ve(a) {
    if (typeof Uu == "function" && xu(a), yA && typeof yA.setStrictMode == "function")
      try {
        yA.setStrictMode(k0, a);
      } catch {
      }
  }
  var SA = Math.clz32 ? Math.clz32 : Mu, Bu = Math.log, Ou = Math.LN2;
  function Mu(a) {
    return a >>>= 0, a === 0 ? 32 : 31 - (Bu(a) / Ou | 0) | 0;
  }
  var kl = 256, _l = 262144, yl = 4194304;
  function At(a) {
    var A = a & 42;
    if (A !== 0) return A;
    switch (a & -a) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return a & -a;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return a & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return a & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return a;
    }
  }
  function Sl(a, A, e) {
    var t = a.pendingLanes;
    if (t === 0) return 0;
    var l = 0, n = a.suspendedLanes, i = a.pingedLanes;
    a = a.warmLanes;
    var s = t & 134217727;
    return s !== 0 ? (t = s & ~n, t !== 0 ? l = At(t) : (i &= s, i !== 0 ? l = At(i) : e || (e = s & ~a, e !== 0 && (l = At(e))))) : (s = t & ~n, s !== 0 ? l = At(s) : i !== 0 ? l = At(i) : e || (e = t & ~a, e !== 0 && (l = At(e)))), l === 0 ? 0 : A !== 0 && A !== l && (A & n) === 0 && (n = l & -l, e = A & -A, n >= e || n === 32 && (e & 4194048) !== 0) ? A : l;
  }
  function _0(a, A) {
    return (a.pendingLanes & ~(a.suspendedLanes & ~a.pingedLanes) & A) === 0;
  }
  function Is(a, A) {
    (A & 8) !== 0 && (A |= A & 32);
    var e = a.entangledLanes;
    if (e !== 0)
      for (a = a.entanglements, e &= A; 0 < e; ) {
        var t = 31 - SA(e), l = 1 << t;
        A |= a[t], e &= ~l;
      }
    return A;
  }
  function Wu(a, A) {
    switch (a) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return A + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return A + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ps() {
    var a = yl;
    return yl <<= 1, (yl & 62914560) === 0 && (yl = 4194304), a;
  }
  function t1(a) {
    for (var A = [], e = 0; 31 > e; e++) A.push(a);
    return A;
  }
  function y0(a, A) {
    a.pendingLanes |= A, A !== 268435456 && (a.suspendedLanes = 0, a.pingedLanes = 0, a.warmLanes = 0);
  }
  function Qu(a, A, e, t, l, n) {
    var i = a.pendingLanes;
    a.pendingLanes = e, a.suspendedLanes = 0, a.pingedLanes = 0, a.warmLanes = 0, a.expiredLanes &= e, a.entangledLanes &= e, a.errorRecoveryDisabledLanes &= e, a.shellSuspendCounter = 0;
    var s = a.entanglements, u = a.expirationTimes, m = a.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var k = 31 - SA(e), S = 1 << k;
      s[k] = 0, u[k] = -1;
      var f = m[k];
      if (f !== null)
        for (m[k] = null, k = 0; k < f.length; k++) {
          var v = f[k];
          v !== null && (v.lane &= -536870913);
        }
      e &= ~S;
    }
    t !== 0 && Js(a, t, 0), n !== 0 && l === 0 && a.tag !== 0 && (a.suspendedLanes |= n & ~(i & ~A));
  }
  function Js(a, A, e) {
    a.pendingLanes |= A, a.suspendedLanes &= ~A;
    var t = 31 - SA(A);
    a.entangledLanes |= A, a.entanglements[t] = a.entanglements[t] | 1073741824 | e & 261930;
  }
  function Gs(a, A) {
    var e = a.entangledLanes |= A;
    for (a = a.entanglements; e; ) {
      var t = 31 - SA(e), l = 1 << t;
      l & A | a[t] & A && (a[t] |= A), e &= ~l;
    }
  }
  function Ys(a, A) {
    var e = A & -A;
    return e = (e & 42) !== 0 ? 1 : l1(e), (e & (a.suspendedLanes | A)) !== 0 ? 0 : e;
  }
  function l1(a) {
    switch (a) {
      case 2:
        a = 1;
        break;
      case 8:
        a = 4;
        break;
      case 32:
        a = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        a = 128;
        break;
      case 268435456:
        a = 134217728;
        break;
      default:
        a = 0;
    }
    return a;
  }
  function n1(a) {
    return a &= -a, 2 < a ? 8 < a ? (a & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ws() {
    var a = ea.p;
    return a !== 0 ? a : (a = window.event, a === void 0 ? 32 : nu(a.type));
  }
  function $s(a, A) {
    var e = ea.p;
    try {
      return ea.p = a, A();
    } finally {
      ea.p = e;
    }
  }
  var ue = Math.random().toString(36).slice(2), AA = "__reactFiber$" + ue, gA = "__reactProps$" + ue, qt = "__reactContainer$" + ue, a6 = "__reactEvents$" + ue, Ku = "__reactListeners$" + ue, Hu = "__reactHandles$" + ue, A6 = "__reactResources$" + ue, S0 = "__reactMarker$" + ue, Nl = "__reactLoad$" + ue;
  function Tl(a) {
    delete a[AA], delete a[gA], delete a[Ku], delete a[Hu];
  }
  function et(a) {
    var A;
    if (A = a[AA]) return A;
    for (var e = a.parentNode; e; ) {
      if (A = e[qt] || e[AA]) {
        if (e = A.alternate, A.child !== null || e !== null && e.child !== null)
          for (a = x5(a); a !== null; ) {
            if (e = a[AA]) return e;
            a = x5(a);
          }
        return A;
      }
      a = e, e = a.parentNode;
    }
    return null;
  }
  function Xt(a) {
    if (a = a[AA] || a[qt]) {
      var A = a.tag;
      if (A === 5 || A === 6 || A === 13 || A === 31 || A === 26 || A === 27 || A === 3)
        return a;
    }
    return null;
  }
  function N0(a) {
    var A = a.tag;
    if (A === 5 || A === 26 || A === 27 || A === 6) return a.stateNode;
    throw Error(o(33));
  }
  function zt(a) {
    var A = a[A6];
    return A || (A = a[A6] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), A;
  }
  function Ja(a) {
    a[S0] = !0;
  }
  function e6(a) {
    a[Nl] = void 0;
  }
  var t6 = /* @__PURE__ */ new Set(), l6 = {};
  function tt(a, A) {
    Dt(a, A), Dt(a + "Capture", A);
  }
  function Dt(a, A) {
    for (l6[a] = A, a = 0; a < A.length; a++)
      t6.add(A[a]);
  }
  var Iu = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), n6 = {}, i6 = {};
  function Pu(a) {
    return a1.call(i6, a) ? !0 : a1.call(n6, a) ? !1 : Iu.test(a) ? i6[a] = !0 : (n6[a] = !0, !1);
  }
  var ka = !1;
  function s6() {
    var a = ka;
    return ka = !1, a;
  }
  function Vl(a, A, e) {
    if (Pu(A))
      if (e === null) a.removeAttribute(A);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            a.removeAttribute(A);
            return;
          case "boolean":
            var t = A.toLowerCase().slice(0, 5);
            if (t !== "data-" && t !== "aria-") {
              a.removeAttribute(A);
              return;
            }
        }
        a.setAttribute(A, e);
      }
  }
  function ql(a, A, e) {
    if (e === null) a.removeAttribute(A);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          a.removeAttribute(A);
          return;
      }
      a.setAttribute(A, e);
    }
  }
  function oe(a, A, e, t) {
    if (t === null) a.removeAttribute(e);
    else {
      switch (typeof t) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          a.removeAttribute(e);
          return;
      }
      a.setAttributeNS(A, e, t);
    }
  }
  function NA(a) {
    switch (typeof a) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return a;
      case "object":
        return a;
      default:
        return "";
    }
  }
  function r6(a) {
    var A = a.type;
    return (a = a.nodeName) && a.toLowerCase() === "input" && (A === "checkbox" || A === "radio");
  }
  function Ju(a, A, e) {
    var t = Object.getOwnPropertyDescriptor(
      a.constructor.prototype,
      A
    );
    if (!a.hasOwnProperty(A) && typeof t < "u" && typeof t.get == "function" && typeof t.set == "function") {
      var l = t.get, n = t.set;
      return Object.defineProperty(a, A, {
        configurable: !0,
        get: function() {
          return l.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(a, A, {
        enumerable: t.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          a._valueTracker = null, delete a[A];
        }
      };
    }
  }
  function i1(a) {
    if (!a._valueTracker) {
      var A = r6(a) ? "checked" : "value";
      a._valueTracker = Ju(
        a,
        A,
        "" + a[A]
      );
    }
  }
  function u6(a) {
    if (!a) return !1;
    var A = a._valueTracker;
    if (!A) return !0;
    var e = A.getValue(), t = "";
    return a && (t = r6(a) ? a.checked ? "true" : "false" : a.value), a = t, a !== e ? (A.setValue(a), !0) : !1;
  }
  var Gu = /[\n"\\]/g;
  function EA(a) {
    return a.replace(
      Gu,
      function(A) {
        return "\\" + A.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function s1(a, A, e, t, l, n, i, s) {
    a.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? a.type = i : a.removeAttribute("type"), A != null ? i === "number" ? (A === 0 && a.value === "" || a.value != A) && (a.value = "" + NA(A)) : a.value !== "" + NA(A) && (a.value = "" + NA(A)) : i !== "submit" && i !== "reset" || a.removeAttribute("value"), A != null ? i === "number" && a.value == A ? r1(a, NA(a.value)) : r1(a, NA(A)) : e != null ? r1(a, NA(e)) : t != null && a.removeAttribute("value"), l == null && n != null && (a.defaultChecked = !!n), l != null && (a.checked = l && typeof l != "function" && typeof l != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? a.name = "" + NA(s) : a.removeAttribute("name");
  }
  function o6(a, A, e, t, l, n, i, s) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (a.type = n), A != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || A != null)) {
        i1(a);
        return;
      }
      e = e != null ? "" + NA(e) : "", A = A != null ? "" + NA(A) : e, s || A === a.value || (a.value = A), a.defaultValue = A;
    }
    t = t ?? l, t = typeof t != "function" && typeof t != "symbol" && !!t, a.checked = s ? a.checked : !!t, a.defaultChecked = !!t, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (a.name = i), i1(a);
  }
  function r1(a, A) {
    a.defaultValue !== "" + A && (a.defaultValue = "" + A);
  }
  function jt(a, A, e, t) {
    if (a = a.options, A) {
      A = {};
      for (var l = 0; l < e.length; l++)
        A["$" + e[l]] = !0;
      for (e = 0; e < a.length; e++)
        l = A.hasOwnProperty("$" + a[e].value), a[e].selected !== l && (a[e].selected = l), l && t && (a[e].defaultSelected = !0);
    } else {
      for (e = "" + NA(e), A = null, l = 0; l < a.length; l++) {
        if (a[l].value === e) {
          a[l].selected = !0, t && (a[l].defaultSelected = !0);
          return;
        }
        A !== null || a[l].disabled || (A = a[l]);
      }
      A !== null && (A.selected = !0);
    }
  }
  function d6(a, A, e) {
    if (A != null && (A = "" + NA(A), A !== a.value && (a.value = A), e == null)) {
      a.defaultValue !== A && (a.defaultValue = A);
      return;
    }
    a.defaultValue = e != null ? "" + NA(e) : "";
  }
  function p6(a, A, e, t) {
    if (A == null) {
      if (t != null) {
        if (e != null) throw Error(o(92));
        if (_a(t)) {
          if (1 < t.length) throw Error(o(93));
          t = t[0];
        }
        e = t;
      }
      e == null && (e = ""), A = e;
    }
    e = NA(A), a.defaultValue = e, t = a.textContent, t === e && t !== "" && t !== null && (a.value = t), i1(a);
  }
  function Et(a, A) {
    if (A) {
      var e = a.firstChild;
      if (e && e === a.lastChild && e.nodeType === 3) {
        e.nodeValue = A;
        return;
      }
    }
    a.textContent = A;
  }
  var Yu = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function c6(a, A, e) {
    var t = A.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? t ? a.setProperty(A, "") : A === "float" ? a.cssFloat = "" : a[A] = "" : t ? a.setProperty(A, e) : typeof e != "number" || e === 0 || Yu.has(A) ? A === "float" ? a.cssFloat = e : a[A] = ("" + e).trim() : a[A] = e + "px";
  }
  function f6(a, A, e) {
    if (A != null && typeof A != "object")
      throw Error(o(62));
    if (a = a.style, e != null) {
      for (var t in e)
        !e.hasOwnProperty(t) || A != null && A.hasOwnProperty(t) || (t.indexOf("--") === 0 ? a.setProperty(t, "") : t === "float" ? a.cssFloat = "" : a[t] = "", ka = !0);
      for (var l in A)
        t = A[l], A.hasOwnProperty(l) && e[l] !== t && (c6(a, l, t), ka = !0);
    } else
      for (var n in A)
        A.hasOwnProperty(n) && c6(a, n, A[n]);
  }
  function u1(a) {
    if (a.indexOf("-") === -1) return !1;
    switch (a) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var wu = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), $u = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Xl(a) {
    return $u.test("" + a) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : a;
  }
  function YA() {
  }
  var o1 = null;
  function d1(a) {
    return a = a.target || a.srcElement || window, a.correspondingUseElement && (a = a.correspondingUseElement), a.nodeType === 3 ? a.parentNode : a;
  }
  var Lt = null, Rt = null;
  function g6(a) {
    var A = Xt(a);
    if (A && (a = A.stateNode)) {
      var e = a[gA] || null;
      a: switch (a = A.stateNode, A.type) {
        case "input":
          if (s1(
            a,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), A = e.name, e.type === "radio" && A != null) {
            for (e = a; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + EA(
                "" + A
              ) + '"][type="radio"]'
            ), A = 0; A < e.length; A++) {
              var t = e[A];
              if (t !== a && t.form === a.form) {
                var l = t[gA] || null;
                if (!l) throw Error(o(90));
                s1(
                  t,
                  l.value,
                  l.defaultValue,
                  l.defaultValue,
                  l.checked,
                  l.defaultChecked,
                  l.type,
                  l.name
                );
              }
            }
            for (A = 0; A < e.length; A++)
              t = e[A], t.form === a.form && u6(t);
          }
          break a;
        case "textarea":
          d6(a, e.value, e.defaultValue);
          break a;
        case "select":
          A = e.value, A != null && jt(a, !!e.multiple, A, !1);
      }
    }
  }
  var p1 = !1;
  function m6(a, A, e) {
    if (p1) return a(A, e);
    p1 = !0;
    try {
      var t = a(A);
      return t;
    } finally {
      if (p1 = !1, (Lt !== null || Rt !== null) && (zn(), Lt && (A = Lt, a = Rt, Rt = Lt = null, g6(A), a)))
        for (A = 0; A < a.length; A++) g6(a[A]);
    }
  }
  function T0(a, A) {
    var e = a.stateNode;
    if (e === null) return null;
    var t = e[gA] || null;
    if (t === null) return null;
    e = t[A];
    a: switch (A) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (t = !t.disabled) || (a = a.type, t = !(a === "button" || a === "input" || a === "select" || a === "textarea")), a = !t;
        break a;
      default:
        a = !1;
    }
    if (a) return null;
    if (e && typeof e != "function")
      throw Error(
        o(231, A, typeof e)
      );
    return e;
  }
  var de = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), c1 = !1;
  if (de)
    try {
      var V0 = {};
      Object.defineProperty(V0, "passive", {
        get: function() {
          c1 = !0;
        }
      }), window.addEventListener("test", V0, V0), window.removeEventListener("test", V0, V0);
    } catch {
      c1 = !1;
    }
  var qe = null, f1 = null, zl = null;
  function F6() {
    if (zl) return zl;
    var a, A = f1, e = A.length, t, l = "value" in qe ? qe.value : qe.textContent, n = l.length;
    for (a = 0; a < e && A[a] === l[a]; a++) ;
    var i = e - a;
    for (t = 1; t <= i && A[e - t] === l[n - t]; t++) ;
    return zl = l.slice(a, 1 < t ? 1 - t : void 0);
  }
  function Dl(a) {
    var A = a.keyCode;
    return "charCode" in a ? (a = a.charCode, a === 0 && A === 13 && (a = 13)) : a = A, a === 10 && (a = 13), 32 <= a || a === 13 ? a : 0;
  }
  function jl() {
    return !0;
  }
  function b6() {
    return !1;
  }
  function oA(a) {
    function A(e, t, l, n, i) {
      this._reactName = e, this._targetInst = l, this.type = t, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var s in a)
        a.hasOwnProperty(s) && (e = a[s], this[s] = e ? e(n) : n[s]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? jl : b6, this.isPropagationStopped = b6, this;
    }
    return B(A.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = jl);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = jl);
      },
      persist: function() {
      },
      isPersistent: jl
    }), A;
  }
  var Xe = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(a) {
      return a.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, El = oA(Xe), q0 = B({}, Xe, { view: 0, detail: 0 }), a2 = oA(q0), g1, m1, X0, Ll = B({}, q0, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: b1,
    button: 0,
    buttons: 0,
    relatedTarget: function(a) {
      return a.relatedTarget === void 0 ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
    },
    movementX: function(a) {
      return "movementX" in a ? a.movementX : (a !== X0 && (X0 && a.type === "mousemove" ? (g1 = a.screenX - X0.screenX, m1 = a.screenY - X0.screenY) : m1 = g1 = 0, X0 = a), g1);
    },
    movementY: function(a) {
      return "movementY" in a ? a.movementY : m1;
    }
  }), v6 = oA(Ll), A2 = B({}, Ll, { dataTransfer: 0 }), e2 = oA(A2), t2 = B({}, q0, { relatedTarget: 0 }), F1 = oA(t2), l2 = B({}, Xe, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), n2 = oA(l2), i2 = B({}, Xe, {
    clipboardData: function(a) {
      return "clipboardData" in a ? a.clipboardData : window.clipboardData;
    }
  }), s2 = oA(i2), r2 = B({}, Xe, { data: 0 }), h6 = oA(r2), u2 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, o2 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, d2 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function p2(a) {
    var A = this.nativeEvent;
    return A.getModifierState ? A.getModifierState(a) : (a = d2[a]) ? !!A[a] : !1;
  }
  function b1() {
    return p2;
  }
  var c2 = B({}, q0, {
    key: function(a) {
      if (a.key) {
        var A = u2[a.key] || a.key;
        if (A !== "Unidentified") return A;
      }
      return a.type === "keypress" ? (a = Dl(a), a === 13 ? "Enter" : String.fromCharCode(a)) : a.type === "keydown" || a.type === "keyup" ? o2[a.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: b1,
    charCode: function(a) {
      return a.type === "keypress" ? Dl(a) : 0;
    },
    keyCode: function(a) {
      return a.type === "keydown" || a.type === "keyup" ? a.keyCode : 0;
    },
    which: function(a) {
      return a.type === "keypress" ? Dl(a) : a.type === "keydown" || a.type === "keyup" ? a.keyCode : 0;
    }
  }), f2 = oA(c2), g2 = B({}, Ll, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), k6 = oA(g2), m2 = B({}, Xe, { submitter: 0 }), F2 = oA(m2), b2 = B({}, q0, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: b1
  }), v2 = oA(b2), h2 = B({}, Xe, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), k2 = oA(h2), _2 = B({}, Ll, {
    deltaX: function(a) {
      return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
    },
    deltaY: function(a) {
      return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), y2 = oA(_2), S2 = B({}, Xe, {
    newState: 0,
    oldState: 0,
    source: 0
  }), N2 = oA(S2), T2 = [9, 13, 27, 32], v1 = de && "CompositionEvent" in window, z0 = null;
  de && "documentMode" in document && (z0 = document.documentMode);
  var V2 = de && "TextEvent" in window && !z0, _6 = de && (!v1 || z0 && 8 < z0 && 11 >= z0), y6 = " ", S6 = !1;
  function N6(a, A) {
    switch (a) {
      case "keyup":
        return T2.indexOf(A.keyCode) !== -1;
      case "keydown":
        return A.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function T6(a) {
    return a = a.detail, typeof a == "object" && "data" in a ? a.data : null;
  }
  var Zt = !1;
  function q2(a, A) {
    switch (a) {
      case "compositionend":
        return T6(A);
      case "keypress":
        return A.which !== 32 ? null : (S6 = !0, y6);
      case "textInput":
        return a = A.data, a === y6 && S6 ? null : a;
      default:
        return null;
    }
  }
  function X2(a, A) {
    if (Zt)
      return a === "compositionend" || !v1 && N6(a, A) ? (a = F6(), zl = f1 = qe = null, Zt = !1, a) : null;
    switch (a) {
      case "paste":
        return null;
      case "keypress":
        if (!(A.ctrlKey || A.altKey || A.metaKey) || A.ctrlKey && A.altKey) {
          if (A.char && 1 < A.char.length)
            return A.char;
          if (A.which) return String.fromCharCode(A.which);
        }
        return null;
      case "compositionend":
        return _6 && A.locale !== "ko" ? null : A.data;
      default:
        return null;
    }
  }
  var z2 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function V6(a) {
    var A = a && a.nodeName && a.nodeName.toLowerCase();
    return A === "input" ? !!z2[a.type] : A === "textarea";
  }
  function q6(a, A, e, t) {
    Lt ? Rt ? Rt.push(t) : Rt = [t] : Lt = t, A = Zn(A, "onChange"), 0 < A.length && (e = new El(
      "onChange",
      "change",
      null,
      e,
      t
    ), a.push({ event: e, listeners: A }));
  }
  var D0 = null, j0 = null;
  function D2(a) {
    g5(a, 0);
  }
  function Rl(a) {
    var A = N0(a);
    if (u6(A)) return a;
  }
  function X6(a, A) {
    if (a === "change") return A;
  }
  var z6 = !1;
  if (de) {
    var h1;
    if (de) {
      var k1 = "oninput" in document;
      if (!k1) {
        var D6 = document.createElement("div");
        D6.setAttribute("oninput", "return;"), k1 = typeof D6.oninput == "function";
      }
      h1 = k1;
    } else h1 = !1;
    z6 = h1 && (!document.documentMode || 9 < document.documentMode);
  }
  function j6() {
    D0 && (D0.detachEvent("onpropertychange", E6), j0 = D0 = null);
  }
  function E6(a) {
    if (a.propertyName === "value" && Rl(j0)) {
      var A = [];
      q6(
        A,
        j0,
        a,
        d1(a)
      ), m6(D2, A);
    }
  }
  function j2(a, A, e) {
    a === "focusin" ? (j6(), D0 = A, j0 = e, D0.attachEvent("onpropertychange", E6)) : a === "focusout" && j6();
  }
  function E2(a) {
    if (a === "selectionchange" || a === "keyup" || a === "keydown")
      return Rl(j0);
  }
  function L2(a, A) {
    if (a === "click") return Rl(A);
  }
  function R2(a, A) {
    if (a === "input" || a === "change")
      return Rl(A);
  }
  function Z2(a, A) {
    return a === A && (a !== 0 || 1 / a === 1 / A) || a !== a && A !== A;
  }
  var TA = typeof Object.is == "function" ? Object.is : Z2;
  function E0(a, A) {
    if (TA(a, A)) return !0;
    if (typeof a != "object" || a === null || typeof A != "object" || A === null)
      return !1;
    var e = Object.keys(a), t = Object.keys(A);
    if (e.length !== t.length) return !1;
    for (t = 0; t < e.length; t++) {
      var l = e[t];
      if (!a1.call(A, l) || !TA(a[l], A[l]))
        return !1;
    }
    return !0;
  }
  function _1(a) {
    if (a = a || (typeof document < "u" ? document : void 0), typeof a > "u") return null;
    try {
      return a.activeElement || a.body;
    } catch {
      return a.body;
    }
  }
  function L6(a) {
    for (; a && a.firstChild; ) a = a.firstChild;
    return a;
  }
  function R6(a, A) {
    var e = L6(a);
    a = 0;
    for (var t; e; ) {
      if (e.nodeType === 3) {
        if (t = a + e.textContent.length, a <= A && t >= A)
          return { node: e, offset: A - a };
        a = t;
      }
      a: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break a;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = L6(e);
    }
  }
  function Z6(a, A) {
    return a && A ? a === A ? !0 : a && a.nodeType === 3 ? !1 : A && A.nodeType === 3 ? Z6(a, A.parentNode) : "contains" in a ? a.contains(A) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(A) & 16) : !1 : !1;
  }
  function C6(a) {
    a = a != null && a.ownerDocument != null && a.ownerDocument.defaultView != null ? a.ownerDocument.defaultView : window;
    for (var A = _1(a.document); A instanceof a.HTMLIFrameElement; ) {
      try {
        var e = typeof A.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) a = A.contentWindow;
      else break;
      A = _1(a.document);
    }
    return A;
  }
  function y1(a) {
    var A = a && a.nodeName && a.nodeName.toLowerCase();
    return A && (A === "input" && (a.type === "text" || a.type === "search" || a.type === "tel" || a.type === "url" || a.type === "password") || A === "textarea" || a.contentEditable === "true");
  }
  var C2 = de && "documentMode" in document && 11 >= document.documentMode, Ct = null, S1 = null, L0 = null, N1 = !1;
  function U6(a, A, e) {
    var t = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    N1 || Ct == null || Ct !== _1(t) || (t = Ct, "selectionStart" in t && y1(t) ? t = { start: t.selectionStart, end: t.selectionEnd } : (t = (t.ownerDocument && t.ownerDocument.defaultView || window).getSelection(), t = {
      anchorNode: t.anchorNode,
      anchorOffset: t.anchorOffset,
      focusNode: t.focusNode,
      focusOffset: t.focusOffset
    }), L0 && E0(L0, t) || (L0 = t, t = Zn(S1, "onSelect"), 0 < t.length && (A = new El(
      "onSelect",
      "select",
      null,
      A,
      e
    ), a.push({ event: A, listeners: t }), A.target = Ct)));
  }
  function lt(a, A) {
    var e = {};
    return e[a.toLowerCase()] = A.toLowerCase(), e["Webkit" + a] = "webkit" + A, e["Moz" + a] = "moz" + A, e;
  }
  var Ut = {
    animationend: lt("Animation", "AnimationEnd"),
    animationiteration: lt("Animation", "AnimationIteration"),
    animationstart: lt("Animation", "AnimationStart"),
    transitionrun: lt("Transition", "TransitionRun"),
    transitionstart: lt("Transition", "TransitionStart"),
    transitioncancel: lt("Transition", "TransitionCancel"),
    transitionend: lt("Transition", "TransitionEnd")
  }, T1 = {}, x6 = {};
  de && (x6 = document.createElement("div").style, "AnimationEvent" in window || (delete Ut.animationend.animation, delete Ut.animationiteration.animation, delete Ut.animationstart.animation), "TransitionEvent" in window || delete Ut.transitionend.transition);
  function nt(a) {
    if (T1[a]) return T1[a];
    if (!Ut[a]) return a;
    var A = Ut[a], e;
    for (e in A)
      if (A.hasOwnProperty(e) && e in x6)
        return T1[a] = A[e];
    return a;
  }
  var B6 = nt("animationend"), O6 = nt("animationiteration"), M6 = nt("animationstart"), U2 = nt("transitionrun"), x2 = nt("transitionstart"), B2 = nt("transitioncancel"), W6 = nt("transitionend"), Q6 = /* @__PURE__ */ new Map(), V1 = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  V1.push("scrollEnd");
  function WA(a, A) {
    Q6.set(a, A), tt(A, [a]);
  }
  var O2 = 0;
  function pe(a, A) {
    if (a.name != null && a.name !== "auto") return a.name;
    if (A.autoName !== null) return A.autoName;
    a = IA.identifierPrefix;
    var e = O2++;
    return a = "_" + a + "t_" + e.toString(32) + "_", A.autoName = a;
  }
  function K6(a) {
    if (a == null || typeof a == "string")
      return a;
    var A = null, e = l0;
    if (e !== null)
      for (var t = 0; t < e.length; t++) {
        var l = a[e[t]];
        if (l != null) {
          if (l === "none") return "none";
          A = A == null ? l : A + (" " + l);
        }
      }
    return A ?? a.default;
  }
  function ce(a, A) {
    return a = K6(a), A = K6(A), A == null ? a === "auto" ? null : a : A === "auto" ? null : A;
  }
  var Zl = typeof reportError == "function" ? reportError : function(a) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var A = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof a == "object" && a !== null && typeof a.message == "string" ? String(a.message) : String(a),
        error: a
      });
      if (!window.dispatchEvent(A)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", a);
      return;
    }
    console.error(a);
  }, LA = [], xt = 0, q1 = 0;
  function Cl() {
    for (var a = xt, A = q1 = xt = 0; A < a; ) {
      var e = LA[A];
      LA[A++] = null;
      var t = LA[A];
      LA[A++] = null;
      var l = LA[A];
      LA[A++] = null;
      var n = LA[A];
      if (LA[A++] = null, t !== null && l !== null) {
        var i = t.pending;
        i === null ? l.next = l : (l.next = i.next, i.next = l), t.pending = l;
      }
      n !== 0 && H6(e, l, n);
    }
  }
  function Ul(a, A, e, t) {
    LA[xt++] = a, LA[xt++] = A, LA[xt++] = e, LA[xt++] = t, q1 |= t, a.lanes |= t, a = a.alternate, a !== null && (a.lanes |= t);
  }
  function X1(a, A, e, t) {
    return Ul(a, A, e, t), xl(a);
  }
  function it(a, A) {
    return Ul(a, null, null, A), xl(a);
  }
  function H6(a, A, e) {
    a.lanes |= e;
    var t = a.alternate;
    t !== null && (t.lanes |= e);
    for (var l = !1, n = a.return; n !== null; )
      n.childLanes |= e, t = n.alternate, t !== null && (t.childLanes |= e), n.tag === 22 && (a = n.stateNode, a === null || a._visibility & 1 || (l = !0)), a = n, n = n.return;
    return a.tag === 3 ? (n = a.stateNode, l && A !== null && (l = 31 - SA(e), a = n.hiddenUpdates, t = a[l], t === null ? a[l] = [A] : t.push(A), A.lane = e | 536870912), n) : null;
  }
  function xl(a) {
    if (50 < el)
      throw el = 0, Xn = null, Error(o(185));
    for (var A = a.return; A !== null; )
      a = A, A = a.return;
    return a.tag === 3 ? a.stateNode : null;
  }
  var Bt = {};
  function M2(a, A, e, t) {
    this.tag = a, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = A, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = t, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function mA(a, A, e, t) {
    return new M2(a, A, e, t);
  }
  function z1(a) {
    return a = a.prototype, !(!a || !a.isReactComponent);
  }
  function fe(a, A) {
    var e = a.alternate;
    return e === null ? (e = mA(
      a.tag,
      A,
      a.key,
      a.mode
    ), e.elementType = a.elementType, e.type = a.type, e.stateNode = a.stateNode, e.alternate = a, a.alternate = e) : (e.pendingProps = A, e.type = a.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = a.flags & 1206910976, e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, A = a.dependencies, e.dependencies = A === null ? null : { lanes: A.lanes, firstContext: A.firstContext }, e.sibling = a.sibling, e.index = a.index, e.ref = a.ref, e.refCleanup = a.refCleanup, e;
  }
  function I6(a, A) {
    a.flags &= 1206910978;
    var e = a.alternate;
    return e === null ? (a.childLanes = 0, a.lanes = A, a.child = null, a.subtreeFlags = 0, a.memoizedProps = null, a.memoizedState = null, a.updateQueue = null, a.dependencies = null, a.stateNode = null) : (a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.subtreeFlags = 0, a.deletions = null, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, a.type = e.type, A = e.dependencies, a.dependencies = A === null ? null : {
      lanes: A.lanes,
      firstContext: A.firstContext
    }), a;
  }
  function Bl(a, A, e, t, l, n) {
    var i = 0;
    if (t = a, typeof t == "function") z1(t) && (i = 1);
    else if (typeof t == "string")
      i = m8(
        a,
        e,
        GA.current
      ) ? 26 : a === "html" || a === "head" || a === "body" ? 27 : 5;
    else
      a: switch (t) {
        case na:
          return a = mA(31, e, A, l), a.elementType = na, a.lanes = n, a;
        case xa:
          return st(e.children, l, n, A);
        case Ea:
          i = 8, l |= 24;
          break;
        case fA:
          return a = mA(12, e, A, l | 2), a.elementType = fA, a.lanes = n, a;
        case C:
          return a = mA(13, e, A, l), a.elementType = C, a.lanes = n, a;
        case Aa:
          return a = mA(19, e, A, l), a.elementType = Aa, a.lanes = n, a;
        case va:
        case c:
          return a = l | 32, a = mA(30, e, A, a), a.elementType = c, a.lanes = n, a.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, a;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case ba:
                i = 10;
                break a;
              case J:
                i = 9;
                break a;
              case p:
                i = 11;
                break a;
              case Ta:
                i = 14;
                break a;
              case V:
                i = 16, t = null;
                break a;
            }
          i = 29, e = Error(
            o(130, a === null ? "null" : typeof a, "")
          ), t = null;
      }
    return A = mA(i, e, A, l), A.elementType = a, A.type = t, A.lanes = n, A;
  }
  function st(a, A, e, t) {
    return a = mA(7, a, t, A), a.lanes = e, a;
  }
  function D1(a, A, e) {
    return a = mA(6, a, null, A), a.lanes = e, a;
  }
  function P6(a) {
    var A = mA(18, null, null, 0);
    return A.stateNode = a, A;
  }
  function j1(a, A, e) {
    return A = mA(
      4,
      a.children !== null ? a.children : [],
      a.key,
      A
    ), A.lanes = e, A.stateNode = {
      containerInfo: a.containerInfo,
      pendingChildren: null,
      implementation: a.implementation
    }, A;
  }
  var J6 = /* @__PURE__ */ new WeakMap();
  function RA(a, A) {
    if (typeof a == "object" && a !== null) {
      var e = J6.get(a);
      return e !== void 0 ? e : (A = {
        value: a,
        source: A,
        stack: Ws(A)
      }, J6.set(a, A), A);
    }
    return {
      value: a,
      source: A,
      stack: Ws(A)
    };
  }
  var Ot = [], Mt = 0, Ol = null, R0 = 0, ZA = [], CA = 0, ze = null, wA = 1, $A = "";
  function ge(a, A) {
    Ot[Mt++] = R0, Ot[Mt++] = Ol, Ol = a, R0 = A;
  }
  function G6(a, A, e) {
    ZA[CA++] = wA, ZA[CA++] = $A, ZA[CA++] = ze, ze = a;
    var t = wA;
    a = $A;
    var l = 32 - SA(t) - 1;
    t &= ~(1 << l), e += 1;
    var n = 32 - SA(A) + l;
    if (30 < n) {
      var i = l - l % 5;
      n = (t & (1 << i) - 1).toString(32), t >>= i, l -= i, wA = 1 << 32 - SA(A) + l | e << l | t, $A = n + a;
    } else
      wA = 1 << n | e << l | t, $A = a;
  }
  function Ml(a) {
    a.return !== null && (ge(a, 1), G6(a, 1, 0));
  }
  function E1(a) {
    for (; a === Ol; )
      Ol = Ot[--Mt], Ot[Mt] = null, R0 = Ot[--Mt], Ot[Mt] = null;
    for (; a === ze; )
      ze = ZA[--CA], ZA[CA] = null, $A = ZA[--CA], ZA[CA] = null, wA = ZA[--CA], ZA[CA] = null;
  }
  function Y6(a, A) {
    ZA[CA++] = wA, ZA[CA++] = $A, ZA[CA++] = ze, wA = A.id, $A = A.overflow, ze = a;
  }
  var Ga = null, Ra = null, oa = !1, De = null, UA = !1, L1 = Error(o(519));
  function je(a) {
    var A = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Z0(RA(A, a)), L1;
  }
  function w6(a) {
    var A = a.stateNode, e = a.type, t = a.memoizedProps;
    switch (A[AA] = a, A[gA] = t, e) {
      case "dialog":
        pa("cancel", A), pa("close", A);
        break;
      case "iframe":
      case "object":
      case "embed":
        pa("load", A);
        break;
      case "video":
      case "audio":
        for (e = 0; e < ll.length; e++)
          pa(ll[e], A);
        break;
      case "source":
        pa("error", A);
        break;
      case "img":
      case "image":
      case "link":
        pa("error", A), pa("load", A);
        break;
      case "details":
        pa("toggle", A);
        break;
      case "input":
        pa("invalid", A), o6(
          A,
          t.value,
          t.defaultValue,
          t.checked,
          t.defaultChecked,
          t.type,
          t.name,
          !0
        );
        break;
      case "select":
        pa("invalid", A);
        break;
      case "textarea":
        pa("invalid", A), p6(A, t.value, t.defaultValue, t.children);
    }
    e = t.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || A.textContent === "" + e || t.suppressHydrationWarning === !0 || v5(A.textContent, e) ? (t.popover != null && (pa("beforetoggle", A), pa("toggle", A)), t.onScroll != null && pa("scroll", A), t.onScrollEnd != null && pa("scrollend", A), t.onClick != null && (A.onclick = YA), A = !0) : A = !1, A || je(a, !0);
  }
  function Wl(a) {
    for (Ga = a.return; Ga; )
      switch (Ga.tag) {
        case 5:
        case 31:
        case 13:
          UA = !1;
          return;
        case 27:
        case 3:
          UA = !0;
          return;
        default:
          Ga = Ga.return;
      }
  }
  function Wt(a) {
    if (a !== Ga) return !1;
    if (!oa) return Wl(a), oa = !0, !1;
    var A = a.tag, e;
    if ((e = A !== 3 && A !== 27) && ((e = A === 5) && (e = a.type, e = !(e !== "form" && e !== "button") || os(a.type, a.memoizedProps)), e = !e), e && Ra && je(a), Wl(a), A === 13) {
      if (a = a.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(o(317));
      Ra = U5(a);
    } else if (A === 31) {
      if (a = a.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(o(317));
      Ra = U5(a);
    } else
      A === 27 ? (A = Ra, Pe(a.type) ? (a = vs, vs = null, Ra = a) : Ra = A) : Ra = Ga ? BA(a.stateNode.nextSibling) : null;
    return !0;
  }
  function rt() {
    Ra = Ga = null, oa = !1;
  }
  function R1() {
    var a = De;
    return a !== null && (vA === null ? vA = a : vA.push.apply(
      vA,
      a
    ), De = null), a;
  }
  function Z0(a) {
    De === null ? De = [a] : De.push(a);
  }
  var Z1 = JA(null), ut = null, me = null;
  function Ee(a, A, e) {
    La(Z1, A._currentValue), A._currentValue = e;
  }
  function Fe(a) {
    a._currentValue = Z1.current, aA(Z1);
  }
  function Ql(a, A, e) {
    for (; a !== null; ) {
      var t = a.alternate;
      if ((a.childLanes & A) !== A ? (a.childLanes |= A, t !== null && (t.childLanes |= A)) : t !== null && (t.childLanes & A) !== A && (t.childLanes |= A), a === e) break;
      a = a.return;
    }
  }
  function C1(a, A, e, t) {
    var l = a.child;
    for (l !== null && (l.return = a); l !== null; ) {
      var n = l.dependencies;
      if (n !== null) {
        var i = l.child;
        n = n.firstContext;
        a: for (; n !== null; ) {
          var s = n;
          n = l;
          for (var u = 0; u < A.length; u++)
            if (s.context === A[u]) {
              n.lanes |= e, s = n.alternate, s !== null && (s.lanes |= e), Ql(
                n.return,
                e,
                a
              ), t || (i = null);
              break a;
            }
          n = s.next;
        }
      } else if (l.tag === 18) {
        if (i = l.return, i === null) throw Error(o(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Ql(i, e, a), i = null;
      } else
        l.tag === 13 && l.memoizedState !== null && l.memoizedState.dehydrated === null ? (l.lanes |= e, i = l.alternate, i !== null && (i.lanes |= e), Ql(
          l.return,
          e,
          a
        ), i = l.child, i = i !== null ? i.sibling : null) : i = l.child;
      if (i !== null) i.return = l;
      else
        for (i = l; i !== null; ) {
          if (i === a) {
            i = null;
            break;
          }
          if (l = i.sibling, l !== null) {
            l.return = i.return, i = l;
            break;
          }
          i = i.return;
        }
      l = i;
    }
  }
  function ot(a, A, e, t) {
    a = null;
    for (var l = A, n = !1; l !== null; ) {
      if (!n) {
        if ((l.flags & 524288) !== 0) n = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var i = l.alternate;
        if (i === null) throw Error(o(387));
        if (i = i.memoizedProps, i !== null) {
          var s = l.type;
          TA(l.pendingProps.value, i.value) || (a !== null ? a.push(s) : a = [s]);
        }
      } else if (l === Fl.current) {
        if (i = l.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== l.memoizedState.memoizedState && (a !== null ? a.push(f0) : a = [f0]);
      }
      l = l.return;
    }
    return a !== null && C1(
      A,
      a,
      e,
      t
    ), A.flags |= 262144, a !== null;
  }
  function Kl(a) {
    for (a = a.firstContext; a !== null; ) {
      if (!TA(
        a.context._currentValue,
        a.memoizedValue
      ))
        return !0;
      a = a.next;
    }
    return !1;
  }
  function dt(a) {
    ut = a, me = null, a = a.dependencies, a !== null && (a.firstContext = null);
  }
  function eA(a) {
    return $6(ut, a);
  }
  function Hl(a, A) {
    return ut === null && dt(a), $6(a, A);
  }
  function $6(a, A) {
    var e = A._currentValue;
    if (A = { context: A, memoizedValue: e, next: null }, me === null) {
      if (a === null) throw Error(o(308));
      me = A, a.dependencies = { lanes: 0, firstContext: A }, a.flags |= 524288;
    } else me = me.next = A;
    return e;
  }
  var W2 = typeof AbortController < "u" ? AbortController : function() {
    var a = [], A = this.signal = {
      aborted: !1,
      addEventListener: function(e, t) {
        a.push(t);
      }
    };
    this.abort = function() {
      A.aborted = !0, a.forEach(function(e) {
        return e();
      });
    };
  }, Q2 = F.unstable_scheduleCallback, K2 = F.unstable_NormalPriority, Qa = {
    $$typeof: ba,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function U1() {
    return {
      controller: new W2(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function C0(a) {
    a.refCount--, a.refCount === 0 && Q2(K2, function() {
      a.controller.abort();
    });
  }
  function a3(a, A) {
    if ((a.pendingLanes & 4194048) !== 0) {
      var e = a.transitionTypes;
      for (e === null && (e = a.transitionTypes = []), a = 0; a < A.length; a++) {
        var t = A[a];
        e.indexOf(t) === -1 && e.push(t);
      }
    }
  }
  var U0 = null;
  function H2(a) {
    var A = a.transitionTypes;
    return a.transitionTypes = null, A;
  }
  var x0 = null, x1 = 0, pt = 0, Qt = null;
  function I2(a, A) {
    if (x0 === null) {
      var e = x0 = [];
      x1 = 0, pt = As(), Qt = {
        status: "pending",
        value: void 0,
        then: function(t) {
          e.push(t);
        }
      };
    }
    return x1++, A.then(A3, A3), A;
  }
  function A3() {
    if (--x1 === 0 && (U0 = null, x0 !== null)) {
      Qt !== null && (Qt.status = "fulfilled");
      var a = x0;
      x0 = null, pt = 0, Qt = null;
      for (var A = 0; A < a.length; A++) (0, a[A])();
    }
  }
  function P2(a, A) {
    var e = [], t = {
      status: "pending",
      value: null,
      reason: null,
      then: function(l) {
        e.push(l);
      }
    };
    return a.then(
      function() {
        t.status = "fulfilled", t.value = A;
        for (var l = 0; l < e.length; l++) (0, e[l])(A);
      },
      function(l) {
        for (t.status = "rejected", t.reason = l, l = 0; l < e.length; l++)
          (0, e[l])(void 0);
      }
    ), t;
  }
  var e3 = Q.S;
  Q.S = function(a, A) {
    if (Pr = _A(), typeof A == "object" && A !== null && typeof A.then == "function" && I2(a, A), U0 !== null)
      for (var e = r0; e !== null; )
        a3(e, U0), e = e.next;
    if (e = a.types, e !== null) {
      for (var t = r0; t !== null; )
        a3(t, e), t = t.next;
      if (pt !== 0) {
        t = U0, t === null && (t = U0 = []);
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          t.indexOf(n) === -1 && t.push(n);
        }
      }
    }
    e3 !== null && e3(a, A);
  };
  var ct = JA(null);
  function B1() {
    var a = ct.current;
    return a !== null ? a : ja.pooledCache;
  }
  function Il(a, A) {
    A === null ? La(ct, ct.current) : La(ct, A.pool);
  }
  function t3() {
    var a = B1();
    return a === null ? null : { parent: Qa._currentValue, pool: a };
  }
  var Kt = Error(o(460)), O1 = Error(o(474)), Pl = Error(o(542)), Jl = { then: function() {
  } };
  function l3(a) {
    return a = a.status, a === "fulfilled" || a === "rejected";
  }
  function n3(a, A, e) {
    switch (e = a[e], e === void 0 ? a.push(A) : e !== A && (A.then(YA, YA), A = e), A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw a = A.reason, s3(a), a === void 0 && !("reason" in A) ? Error(o(600)) : a;
      default:
        if (typeof A.status == "string") A.then(YA, YA);
        else {
          if (a = ja, a !== null && 100 < a.shellSuspendCounter)
            throw Error(o(482));
          a = A, a.status = "pending", a.then(
            function(t) {
              if (A.status === "pending") {
                var l = A;
                l.status = "fulfilled", l.value = t;
              }
            },
            function(t) {
              if (A.status === "pending") {
                var l = A;
                l.status = "rejected", l.reason = t;
              }
            }
          );
        }
        switch (A.status) {
          case "fulfilled":
            return A.value;
          case "rejected":
            throw a = A.reason, s3(a), a;
        }
        throw gt = A, Kt;
    }
  }
  function ft(a) {
    try {
      var A = a._init;
      return A(a._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (gt = e, Kt) : e;
    }
  }
  var gt = null;
  function i3() {
    if (gt === null) throw Error(o(459));
    var a = gt;
    return gt = null, a;
  }
  function s3(a) {
    if (a === Kt || a === Pl)
      throw Error(o(483));
  }
  var Ht = null, B0 = 0;
  function Gl(a) {
    var A = B0;
    return B0 += 1, Ht === null && (Ht = []), n3(Ht, a, A);
  }
  function Le(a, A) {
    A = A.props.ref, a.ref = A !== void 0 ? A : null;
  }
  function Yl(a, A) {
    throw A.$$typeof === $ ? Error(o(525)) : (a = Object.prototype.toString.call(A), Error(
      o(
        31,
        a === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : a
      )
    ));
  }
  function r3(a) {
    function A(g, d) {
      if (a) {
        var b = g.deletions;
        b === null ? (g.deletions = [d], g.flags |= 16) : b.push(d);
      }
    }
    function e(g, d) {
      if (!a) return null;
      for (; d !== null; )
        A(g, d), d = d.sibling;
      return null;
    }
    function t(g) {
      for (var d = /* @__PURE__ */ new Map(); g !== null; )
        g.key === null ? d.set(g.index, g) : d.set(g.key, g), g = g.sibling;
      return d;
    }
    function l(g, d) {
      return g = fe(g, d), g.index = 0, g.sibling = null, g;
    }
    function n(g, d, b) {
      return g.index = b, a ? (b = g.alternate, b !== null ? (b = b.index, b < d ? (g.flags |= 2, d) : b) : (g.flags |= 134217730, d)) : (g.flags |= 1048576, d);
    }
    function i(g) {
      return a && g.alternate === null && (g.flags |= 134217730), g;
    }
    function s(g, d, b, y) {
      return d === null || d.tag !== 6 ? (d = D1(b, g.mode, y), d.return = g, d) : (d = l(d, b), d.return = g, d);
    }
    function u(g, d, b, y) {
      var U = b.type;
      return U === xa ? (g = k(
        g,
        d,
        b.props.children,
        y,
        b.key
      ), Le(g, b), g) : d !== null && (d.elementType === U || typeof U == "object" && U !== null && U.$$typeof === V && ft(U) === d.type) ? (d = l(d, b.props), Le(d, b), d.return = g, d) : (d = Bl(
        b.type,
        b.key,
        b.props,
        null,
        g.mode,
        y
      ), Le(d, b), d.return = g, d);
    }
    function m(g, d, b, y) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== b.containerInfo || d.stateNode.implementation !== b.implementation ? (d = j1(b, g.mode, y), d.return = g, d) : (d = l(d, b.children || []), d.return = g, d);
    }
    function k(g, d, b, y, U) {
      return d === null || d.tag !== 7 ? (d = st(
        b,
        g.mode,
        y,
        U
      ), d.return = g, d) : (d = l(d, b), d.return = g, d);
    }
    function S(g, d, b) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = D1(
          "" + d,
          g.mode,
          b
        ), d.return = g, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case $a:
            return b = Bl(
              d.type,
              d.key,
              d.props,
              null,
              g.mode,
              b
            ), Le(b, d), b.return = g, b;
          case Da:
            return d = j1(
              d,
              g.mode,
              b
            ), d.return = g, d;
          case V:
            return d = ft(d), S(g, d, b);
        }
        if (_a(d) || Y(d))
          return d = st(
            d,
            g.mode,
            b,
            null
          ), d.return = g, d;
        if (typeof d.then == "function")
          return S(g, Gl(d), b);
        if (d.$$typeof === ba)
          return S(
            g,
            Hl(g, d),
            b
          );
        Yl(g, d);
      }
      return null;
    }
    function f(g, d, b, y) {
      var U = d !== null ? d.key : null;
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return U !== null ? null : s(g, d, "" + b, y);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case $a:
            return b.key === U ? u(g, d, b, y) : null;
          case Da:
            return b.key === U ? m(g, d, b, y) : null;
          case V:
            return b = ft(b), f(g, d, b, y);
        }
        if (_a(b) || Y(b))
          return U !== null ? null : k(g, d, b, y, null);
        if (typeof b.then == "function")
          return f(
            g,
            d,
            Gl(b),
            y
          );
        if (b.$$typeof === ba)
          return f(
            g,
            d,
            Hl(g, b),
            y
          );
        Yl(g, b);
      }
      return null;
    }
    function v(g, d, b, y, U) {
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return g = g.get(b) || null, s(d, g, "" + y, U);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case $a:
            return g = g.get(
              y.key === null ? b : y.key
            ) || null, u(d, g, y, U);
          case Da:
            return g = g.get(
              y.key === null ? b : y.key
            ) || null, m(d, g, y, U);
          case V:
            return y = ft(y), v(
              g,
              d,
              b,
              y,
              U
            );
        }
        if (_a(y) || Y(y))
          return g = g.get(b) || null, k(d, g, y, U, null);
        if (typeof y.then == "function")
          return v(
            g,
            d,
            b,
            Gl(y),
            U
          );
        if (y.$$typeof === ba)
          return v(
            g,
            d,
            b,
            Hl(d, y),
            U
          );
        Yl(d, y);
      }
      return null;
    }
    function L(g, d, b, y) {
      for (var U = null, fa = null, P = d, aa = d = 0, Ia = null; P !== null && aa < b.length; aa++) {
        P.index > aa ? (Ia = P, P = null) : Ia = P.sibling;
        var ma = f(
          g,
          P,
          b[aa],
          y
        );
        if (ma === null) {
          P === null && (P = Ia);
          break;
        }
        a && P && ma.alternate === null && A(g, P), d = n(ma, d, aa), fa === null ? U = ma : fa.sibling = ma, fa = ma, P = Ia;
      }
      if (aa === b.length)
        return e(g, P), oa && ge(g, aa), U;
      if (P === null) {
        for (; aa < b.length; aa++)
          P = S(g, b[aa], y), P !== null && (d = n(
            P,
            d,
            aa
          ), fa === null ? U = P : fa.sibling = P, fa = P);
        return oa && ge(g, aa), U;
      }
      for (P = t(P); aa < b.length; aa++)
        Ia = v(
          P,
          g,
          aa,
          b[aa],
          y
        ), Ia !== null && (a && (ma = Ia.alternate, ma !== null && P.delete(ma.key === null ? aa : ma.key)), d = n(
          Ia,
          d,
          aa
        ), fa === null ? U = Ia : fa.sibling = Ia, fa = Ia);
      return a && P.forEach(function($e) {
        return A(g, $e);
      }), oa && ge(g, aa), U;
    }
    function O(g, d, b, y) {
      if (b == null) throw Error(o(151));
      for (var U = null, fa = null, P = d, aa = d = 0, Ia = null, ma = b.next(); P !== null && !ma.done; aa++, ma = b.next()) {
        P.index > aa ? (Ia = P, P = null) : Ia = P.sibling;
        var $e = f(g, P, ma.value, y);
        if ($e === null) {
          P === null && (P = Ia);
          break;
        }
        a && P && $e.alternate === null && A(g, P), d = n($e, d, aa), fa === null ? U = $e : fa.sibling = $e, fa = $e, P = Ia;
      }
      if (ma.done)
        return e(g, P), oa && ge(g, aa), U;
      if (P === null) {
        for (; !ma.done; aa++, ma = b.next())
          ma = S(g, ma.value, y), ma !== null && (d = n(ma, d, aa), fa === null ? U = ma : fa.sibling = ma, fa = ma);
        return oa && ge(g, aa), U;
      }
      for (P = t(P); !ma.done; aa++, ma = b.next())
        ma = v(P, g, aa, ma.value, y), ma !== null && (a && (Ia = ma.alternate, Ia !== null && P.delete(
          Ia.key === null ? aa : Ia.key
        )), d = n(ma, d, aa), fa === null ? U = ma : fa.sibling = ma, fa = ma);
      return a && P.forEach(function(q8) {
        return A(g, q8);
      }), oa && ge(g, aa), U;
    }
    function sa(g, d, b, y) {
      if (typeof b == "object" && b !== null && b.type === xa && b.key === null && b.props.ref === void 0 && (b = b.props.children), typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case $a:
            a: {
              for (var U = b.key; d !== null; ) {
                if (d.key === U) {
                  if (U = b.type, U === xa) {
                    if (d.tag === 7) {
                      e(
                        g,
                        d.sibling
                      ), y = l(
                        d,
                        b.props.children
                      ), Le(y, b), y.return = g, g = y;
                      break a;
                    }
                  } else if (d.elementType === U || typeof U == "object" && U !== null && U.$$typeof === V && ft(U) === d.type) {
                    e(
                      g,
                      d.sibling
                    ), y = l(d, b.props), Le(y, b), y.return = g, g = y;
                    break a;
                  }
                  e(g, d);
                  break;
                } else A(g, d);
                d = d.sibling;
              }
              b.type === xa ? (y = st(
                b.props.children,
                g.mode,
                y,
                b.key
              ), Le(y, b), y.return = g, g = y) : (y = Bl(
                b.type,
                b.key,
                b.props,
                null,
                g.mode,
                y
              ), Le(y, b), y.return = g, g = y);
            }
            return i(g);
          case Da:
            a: {
              for (U = b.key; d !== null; ) {
                if (d.key === U)
                  if (d.tag === 4 && d.stateNode.containerInfo === b.containerInfo && d.stateNode.implementation === b.implementation) {
                    e(
                      g,
                      d.sibling
                    ), y = l(d, b.children || []), y.return = g, g = y;
                    break a;
                  } else {
                    e(g, d);
                    break;
                  }
                else A(g, d);
                d = d.sibling;
              }
              y = j1(b, g.mode, y), y.return = g, g = y;
            }
            return i(g);
          case V:
            return b = ft(b), sa(
              g,
              d,
              b,
              y
            );
        }
        if (_a(b))
          return L(
            g,
            d,
            b,
            y
          );
        if (Y(b)) {
          if (U = Y(b), typeof U != "function") throw Error(o(150));
          return b = U.call(b), O(
            g,
            d,
            b,
            y
          );
        }
        if (typeof b.then == "function")
          return sa(
            g,
            d,
            Gl(b),
            y
          );
        if (b.$$typeof === ba)
          return sa(
            g,
            d,
            Hl(g, b),
            y
          );
        Yl(g, b);
      }
      return typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint" ? (b = "" + b, d !== null && d.tag === 6 ? (e(g, d.sibling), y = l(d, b), y.return = g, g = y) : (e(g, d), y = D1(b, g.mode, y), y.return = g, g = y), i(g)) : e(g, d);
    }
    return function(g, d, b, y) {
      try {
        B0 = 0;
        var U = sa(
          g,
          d,
          b,
          y
        );
        return Ht = null, U;
      } catch (P) {
        if (P === Kt || P === Pl) throw P;
        var fa = mA(29, P, null, g.mode);
        return fa.lanes = y, fa.return = g, fa;
      }
    };
  }
  var mt = r3(!0), u3 = r3(!1), Re = !1;
  function M1(a) {
    a.updateQueue = {
      baseState: a.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function W1(a, A) {
    a = a.updateQueue, A.updateQueue === a && (A.updateQueue = {
      baseState: a.baseState,
      firstBaseUpdate: a.firstBaseUpdate,
      lastBaseUpdate: a.lastBaseUpdate,
      shared: a.shared,
      callbacks: null
    });
  }
  function Ze(a) {
    return { lane: a, tag: 0, payload: null, callback: null, next: null };
  }
  function Ce(a, A, e) {
    var t = a.updateQueue;
    if (t === null) return null;
    if (t = t.shared, (ya & 2) !== 0) {
      var l = t.pending;
      return l === null ? A.next = A : (A.next = l.next, l.next = A), t.pending = A, A = xl(a), H6(a, null, e), A;
    }
    return Ul(a, t, A, e), xl(a);
  }
  function O0(a, A, e) {
    if (A = A.updateQueue, A !== null && (A = A.shared, (e & 4194048) !== 0)) {
      var t = A.lanes;
      t &= a.pendingLanes, e |= t, A.lanes = e, Gs(a, e);
    }
  }
  function Q1(a, A) {
    var e = a.updateQueue, t = a.alternate;
    if (t !== null && (t = t.updateQueue, e === t)) {
      var l = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? l = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? l = n = A : n = n.next = A;
      } else l = n = A;
      e = {
        baseState: t.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: n,
        shared: t.shared,
        callbacks: t.callbacks
      }, a.updateQueue = e;
      return;
    }
    a = e.lastBaseUpdate, a === null ? e.firstBaseUpdate = A : a.next = A, e.lastBaseUpdate = A;
  }
  var K1 = !1;
  function M0() {
    if (K1) {
      var a = Qt;
      if (a !== null) throw a;
    }
  }
  function W0(a, A, e, t) {
    K1 = !1;
    var l = a.updateQueue;
    Re = !1;
    var n = l.firstBaseUpdate, i = l.lastBaseUpdate, s = l.shared.pending;
    if (s !== null) {
      l.shared.pending = null;
      var u = s, m = u.next;
      u.next = null, i === null ? n = m : i.next = m, i = u;
      var k = a.alternate;
      k !== null && (k = k.updateQueue, s = k.lastBaseUpdate, s !== i && (s === null ? k.firstBaseUpdate = m : s.next = m, k.lastBaseUpdate = u));
    }
    if (n !== null) {
      var S = l.baseState;
      i = 0, k = m = u = null, s = n;
      do {
        var f = s.lane & -536870913, v = f !== s.lane;
        if (v ? (ca & f) === f : (t & f) === f) {
          f !== 0 && f === pt && (K1 = !0), k !== null && (k = k.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          a: {
            var L = a, O = s;
            f = A;
            var sa = e;
            switch (O.tag) {
              case 1:
                if (L = O.payload, typeof L == "function") {
                  S = L.call(sa, S, f);
                  break a;
                }
                S = L;
                break a;
              case 3:
                L.flags = L.flags & -65537 | 128;
              case 0:
                if (L = O.payload, f = typeof L == "function" ? L.call(sa, S, f) : L, f == null) break a;
                S = B({}, S, f);
                break a;
              case 2:
                Re = !0;
            }
          }
          f = s.callback, f !== null && (a.flags |= 64, v && (a.flags |= 8192), v = l.callbacks, v === null ? l.callbacks = [f] : v.push(f));
        } else
          v = {
            lane: f,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, k === null ? (m = k = v, u = S) : k = k.next = v, i |= f;
        if (s = s.next, s === null) {
          if (s = l.shared.pending, s === null)
            break;
          v = s, s = v.next, v.next = null, l.lastBaseUpdate = v, l.shared.pending = null;
        }
      } while (!0);
      k === null && (u = S), l.baseState = u, l.firstBaseUpdate = m, l.lastBaseUpdate = k, n === null && (l.shared.lanes = 0), Qe |= i, a.lanes = i, a.memoizedState = S;
    }
  }
  function o3(a, A) {
    if (typeof a != "function")
      throw Error(o(191, a));
    a.call(A);
  }
  function d3(a, A) {
    var e = a.callbacks;
    if (e !== null)
      for (a.callbacks = null, a = 0; a < e.length; a++)
        o3(e[a], A);
  }
  var Ue = JA(null), wl = JA(0);
  function p3(a, A) {
    a = _e, La(wl, a), La(Ue, A), _e = a | A.baseLanes;
  }
  function H1() {
    La(wl, _e), La(Ue, Ue.current);
  }
  function I1() {
    _e = wl.current, aA(Ue), aA(wl);
  }
  var tA = JA(null), rA = null;
  function xe(a) {
    var A = a.alternate;
    La(lA, lA.current & 1), La(tA, a), rA === null && (A === null || Ue.current !== null || A.memoizedState !== null) && (rA = a);
  }
  function P1(a) {
    La(lA, lA.current), La(tA, a), rA === null && (rA = a);
  }
  function c3(a) {
    a.tag === 22 ? (La(lA, lA.current), La(tA, a), rA === null && (rA = a)) : Be();
  }
  function Be() {
    La(lA, lA.current), La(tA, tA.current);
  }
  function VA(a) {
    aA(tA), rA === a && (rA = null), aA(lA);
  }
  var lA = JA(0);
  function Q0(a, A) {
    La(tA, tA.current), La(lA, A);
  }
  function J1(a) {
    aA(lA), aA(tA), rA === a && (rA = null);
  }
  function $l(a) {
    for (var A = a; A !== null; ) {
      if (A.tag === 13) {
        var e = A.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || Fs(e) || bs(e)))
          return A;
      } else if (A.tag === 19 && A.memoizedProps.revealOrder !== "independent") {
        if ((A.flags & 128) !== 0) return A;
      } else if (A.child !== null) {
        A.child.return = A, A = A.child;
        continue;
      }
      if (A === a) break;
      for (; A.sibling === null; ) {
        if (A.return === null || A.return === a) return null;
        A = A.return;
      }
      A.sibling.return = A.return, A = A.sibling;
    }
    return null;
  }
  var be = 0, ia = null, za = null, Ka = null, an = !1, It = !1, Ft = !1, An = 0, K0 = 0, Pt = null, J2 = 0;
  function Ba() {
    throw Error(o(321));
  }
  function G1(a, A) {
    if (A === null) return !1;
    for (var e = 0; e < A.length && e < a.length; e++)
      if (!TA(a[e], A[e])) return !1;
    return !0;
  }
  function Y1(a, A, e, t, l, n) {
    return be = n, ia = A, A.memoizedState = null, A.updateQueue = null, A.lanes = 0, Q.H = a === null || a.memoizedState === null ? G3 : Y3, Ft = !1, n = e(t, l), Ft = !1, It && (n = g3(
      A,
      e,
      t,
      l
    )), f3(a), n;
  }
  function f3(a) {
    Q.H = un;
    var A = za !== null && za.next !== null;
    if (be = 0, Ka = za = ia = null, an = !1, K0 = 0, Pt = null, A) throw Error(o(300));
    a === null || Ha || (a = a.dependencies, a !== null && Kl(a) && (Ha = !0));
  }
  function g3(a, A, e, t) {
    ia = a;
    var l = 0;
    do {
      if (It && (Pt = null), K0 = 0, It = !1, 25 <= l) throw Error(o(301));
      if (l += 1, Ka = za = null, a.updateQueue != null) {
        var n = a.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      Q.H = t7, n = A(e, t);
    } while (It);
    return n;
  }
  function G2() {
    var a = Q.H, A = a.useState()[0];
    return A = typeof A.then == "function" ? H0(A) : A, a = a.useState()[0], (za !== null ? za.memoizedState : null) !== a && (ia.flags |= 1024), A;
  }
  function w1() {
    var a = An !== 0;
    return An = 0, a;
  }
  function $1(a, A, e) {
    A.updateQueue = a.updateQueue, A.flags &= -2053, a.lanes &= ~e;
  }
  function ai(a) {
    if (an) {
      for (a = a.memoizedState; a !== null; ) {
        var A = a.queue;
        A !== null && (A.pending = null), a = a.next;
      }
      an = !1;
    }
    be = 0, Ka = za = ia = null, It = !1, K0 = An = 0, Pt = null;
  }
  function dA() {
    var a = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ka === null ? ia.memoizedState = Ka = a : Ka = Ka.next = a, Ka;
  }
  function Ma() {
    if (za === null) {
      var a = ia.alternate;
      a = a !== null ? a.memoizedState : null;
    } else a = za.next;
    var A = Ka === null ? ia.memoizedState : Ka.next;
    if (A !== null)
      Ka = A, za = a;
    else {
      if (a === null)
        throw ia.alternate === null ? Error(o(467)) : Error(o(310));
      za = a, a = {
        memoizedState: za.memoizedState,
        baseState: za.baseState,
        baseQueue: za.baseQueue,
        queue: za.queue,
        next: null
      }, Ka === null ? ia.memoizedState = Ka = a : Ka = Ka.next = a;
    }
    return Ka;
  }
  function en() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function H0(a) {
    var A = K0;
    return K0 += 1, Pt === null && (Pt = []), a = n3(Pt, a, A), A = ia, (Ka === null ? A.memoizedState : Ka.next) === null && (A = A.alternate, Q.H = A === null || A.memoizedState === null ? G3 : Y3), a;
  }
  function tn(a) {
    if (a !== null && typeof a == "object") {
      if (typeof a.then == "function") return H0(a);
      if (a.$$typeof === N) return;
      if (a.$$typeof === ba) return eA(a);
    }
    throw Error(o(438, String(a)));
  }
  function Ai(a) {
    var A = null, e = ia.updateQueue;
    if (e !== null && (A = e.memoCache), A == null) {
      var t = ia.alternate;
      t !== null && (t = t.updateQueue, t !== null && (t = t.memoCache, t != null && (A = {
        data: t.data.map(function(l) {
          return l.slice();
        }),
        index: 0
      })));
    }
    if (A == null && (A = { data: [], index: 0 }), e === null && (e = en(), ia.updateQueue = e), e.memoCache = A, e = A.data[A.index], e === void 0)
      for (e = A.data[A.index] = Array(a), t = 0; t < a; t++)
        e[t] = Sa;
    return A.index++, e;
  }
  function ve(a, A) {
    return typeof A == "function" ? A(a) : A;
  }
  function ln(a) {
    var A = Ma();
    return ei(A, za, a);
  }
  function ei(a, A, e) {
    var t = a.queue;
    if (t === null) throw Error(o(311));
    t.lastRenderedReducer = e;
    var l = a.baseQueue, n = t.pending;
    if (n !== null) {
      if (l !== null) {
        var i = l.next;
        l.next = n.next, n.next = i;
      }
      A.baseQueue = l = n, t.pending = null;
    }
    if (n = a.baseState, l === null) a.memoizedState = n;
    else {
      A = l.next;
      var s = i = null, u = null, m = A, k = !1;
      do {
        var S = m.lane & -536870913;
        if (S !== m.lane ? (ca & S) === S : (be & S) === S) {
          var f = m.revertLane;
          if (f === 0)
            u !== null && (u = u.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }), S === pt && (k = !0);
          else if ((be & f) === f) {
            m = m.next, f === pt && (k = !0);
            continue;
          } else
            S = {
              lane: 0,
              revertLane: m.revertLane,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }, u === null ? (s = u = S, i = n) : u = u.next = S, ia.lanes |= f, Qe |= f;
          S = m.action, Ft && e(n, S), n = m.hasEagerState ? m.eagerState : e(n, S);
        } else
          f = {
            lane: S,
            revertLane: m.revertLane,
            gesture: m.gesture,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null
          }, u === null ? (s = u = f, i = n) : u = u.next = f, ia.lanes |= S, Qe |= S;
        m = m.next;
      } while (m !== null && m !== A);
      if (u === null ? i = n : u.next = s, !TA(n, a.memoizedState) && (Ha = !0, k && (e = Qt, e !== null)))
        throw e;
      a.memoizedState = n, a.baseState = i, a.baseQueue = u, t.lastRenderedState = n;
    }
    return l === null && (t.lanes = 0), [a.memoizedState, t.dispatch];
  }
  function ti(a) {
    var A = Ma(), e = A.queue;
    if (e === null) throw Error(o(311));
    e.lastRenderedReducer = a;
    var t = e.dispatch, l = e.pending, n = A.memoizedState;
    if (l !== null) {
      e.pending = null;
      var i = l = l.next;
      do
        n = a(n, i.action), i = i.next;
      while (i !== l);
      TA(n, A.memoizedState) || (Ha = !0), A.memoizedState = n, A.baseQueue === null && (A.baseState = n), e.lastRenderedState = n;
    }
    return [n, t];
  }
  function m3(a, A, e) {
    var t = ia, l = Ma(), n = oa;
    if (n) {
      if (e === void 0) throw Error(o(407));
      e = e();
    } else e = A();
    var i = !TA(
      (za || l).memoizedState,
      e
    );
    if (i && (l.memoizedState = e, Ha = !0), l = l.queue, ii(v3.bind(null, t, l, a), [
      a
    ]), a = l.getSnapshot !== A || i || Ka !== null && (Ka.memoizedState.tag & 1) !== 0, Jt(
      a ? 9 : 8,
      { destroy: void 0 },
      b3.bind(null, t, l, e, A),
      null
    ), a) {
      if (t.flags |= 2048, ja === null) throw Error(o(349));
      n || (be & 127) !== 0 || F3(t, A, e);
    }
    return e;
  }
  function F3(a, A, e) {
    a.flags |= 16384, a = { getSnapshot: A, value: e }, A = ia.updateQueue, A === null ? (A = en(), ia.updateQueue = A, A.stores = [a]) : (e = A.stores, e === null ? A.stores = [a] : e.push(a));
  }
  function b3(a, A, e, t) {
    A.value = e, A.getSnapshot = t, h3(A) && k3(a);
  }
  function v3(a, A, e) {
    return e(function() {
      h3(A) && k3(a);
    });
  }
  function h3(a) {
    var A = a.getSnapshot;
    a = a.value;
    try {
      var e = A();
      return !TA(a, e);
    } catch {
      return !0;
    }
  }
  function k3(a) {
    var A = it(a, 2);
    A !== null && hA(A, a, 2);
  }
  function li(a) {
    var A = dA();
    if (typeof a == "function") {
      var e = a;
      if (a = e(), Ft) {
        Ve(!0);
        try {
          e();
        } finally {
          Ve(!1);
        }
      }
    }
    return A.memoizedState = A.baseState = a, A.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ve,
      lastRenderedState: a
    }, A;
  }
  function _3(a, A, e, t) {
    return a.baseState = e, ei(
      a,
      za,
      typeof t == "function" ? t : ve
    );
  }
  function Y2(a, A, e, t, l) {
    if (rn(a)) throw Error(o(485));
    if (a = A.action, a !== null) {
      var n = {
        payload: l,
        action: a,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      Q.T !== null ? e(!0) : n.isTransition = !1, t(n), e = A.pending, e === null ? (n.next = A.pending = n, y3(A, n)) : (n.next = e.next, A.pending = e.next = n);
    }
  }
  function y3(a, A) {
    var e = A.action, t = A.payload, l = a.state;
    if (A.isTransition) {
      var n = Q.T, i = {};
      i.types = n !== null ? n.types : null, Q.T = i;
      try {
        var s = e(l, t), u = Q.S;
        u !== null && u(i, s), S3(a, A, s);
      } catch (m) {
        ni(a, A, m);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), Q.T = n;
      }
    } else
      try {
        n = e(l, t), S3(a, A, n);
      } catch (m) {
        ni(a, A, m);
      }
  }
  function S3(a, A, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(t) {
        N3(a, A, t);
      },
      function(t) {
        return ni(a, A, t);
      }
    ) : N3(a, A, e);
  }
  function N3(a, A, e) {
    A.status = "fulfilled", A.value = e, T3(A), a.state = e, A = a.pending, A !== null && (e = A.next, e === A ? a.pending = null : (e = e.next, A.next = e, y3(a, e)));
  }
  function ni(a, A, e) {
    var t = a.pending;
    if (a.pending = null, t !== null) {
      t = t.next;
      do
        A.status = "rejected", A.reason = e, T3(A), A = A.next;
      while (A !== t);
    }
    a.action = null;
  }
  function T3(a) {
    a = a.listeners;
    for (var A = 0; A < a.length; A++) (0, a[A])();
  }
  function V3(a, A) {
    return A;
  }
  function q3(a, A) {
    if (oa) {
      var e = ja.formState;
      if (e !== null) {
        a: {
          var t = ia;
          if (oa) {
            if (Ra) {
              A: {
                for (var l = Ra, n = UA; l.nodeType !== 8; ) {
                  if (!n) {
                    l = null;
                    break A;
                  }
                  if (l = BA(
                    l.nextSibling
                  ), l === null) {
                    l = null;
                    break A;
                  }
                }
                n = l.data, l = n === "F!" || n === "F" ? l : null;
              }
              if (l) {
                Ra = BA(
                  l.nextSibling
                ), t = l.data === "F!";
                break a;
              }
            }
            je(t);
          }
          t = !1;
        }
        t && (A = e[0]);
      }
    }
    return e = dA(), e.memoizedState = e.baseState = A, t = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: V3,
      lastRenderedState: A
    }, e.queue = t, e = I3.bind(
      null,
      ia,
      t
    ), t.dispatch = e, t = li(!1), n = di.bind(
      null,
      ia,
      !1,
      t.queue
    ), t = dA(), l = {
      state: A,
      dispatch: null,
      action: a,
      pending: null
    }, t.queue = l, e = Y2.bind(
      null,
      ia,
      l,
      n,
      e
    ), l.dispatch = e, t.memoizedState = a, [A, e, !1];
  }
  function X3(a) {
    var A = Ma();
    return z3(A, za, a);
  }
  function z3(a, A, e) {
    if (A = ei(
      a,
      A,
      V3
    )[0], a = ln(ve)[0], typeof A == "object" && A !== null && typeof A.then == "function")
      try {
        var t = H0(A);
      } catch (i) {
        throw i === Kt ? Pl : i;
      }
    else t = A;
    A = Ma();
    var l = A.queue, n = l.dispatch;
    return e !== A.memoizedState && (ia.flags |= 2048, Jt(
      9,
      { destroy: void 0 },
      w2.bind(null, l, e),
      null
    )), [t, n, a];
  }
  function w2(a, A) {
    a.action = A;
  }
  function D3(a) {
    var A = Ma(), e = za;
    if (e !== null)
      return z3(A, e, a);
    Ma(), A = A.memoizedState, e = Ma();
    var t = e.queue.dispatch;
    return e.memoizedState = a, [A, t, !1];
  }
  function Jt(a, A, e, t) {
    return a = { tag: a, create: e, deps: t, inst: A, next: null }, A = ia.updateQueue, A === null && (A = en(), ia.updateQueue = A), e = A.lastEffect, e === null ? A.lastEffect = a.next = a : (t = e.next, e.next = a, a.next = t, A.lastEffect = a), a;
  }
  function j3() {
    return Ma().memoizedState;
  }
  function nn(a, A, e, t) {
    var l = dA();
    ia.flags |= a, l.memoizedState = Jt(
      1 | A,
      { destroy: void 0 },
      e,
      t === void 0 ? null : t
    );
  }
  function sn(a, A, e, t) {
    var l = Ma();
    t = t === void 0 ? null : t;
    var n = l.memoizedState.inst;
    za !== null && t !== null && G1(t, za.memoizedState.deps) ? l.memoizedState = Jt(A, n, e, t) : (ia.flags |= a, l.memoizedState = Jt(
      1 | A,
      n,
      e,
      t
    ));
  }
  function E3(a, A) {
    nn(8390656, 8, a, A);
  }
  function ii(a, A) {
    sn(2048, 8, a, A);
  }
  function $2(a) {
    ia.flags |= 4;
    var A = ia.updateQueue;
    if (A === null)
      A = en(), ia.updateQueue = A, A.events = [a];
    else {
      var e = A.events;
      e === null ? A.events = [a] : e.push(a);
    }
  }
  function L3(a) {
    var A = Ma().memoizedState;
    return $2({ ref: A, nextImpl: a }), function() {
      if ((ya & 2) !== 0) throw Error(o(440));
      return A.impl.apply(void 0, arguments);
    };
  }
  function R3(a, A) {
    return sn(4, 2, a, A);
  }
  function Z3(a, A) {
    return sn(4, 4, a, A);
  }
  function C3(a, A) {
    if (typeof A == "function") {
      a = a();
      var e = A(a);
      return function() {
        typeof e == "function" ? e() : A(null);
      };
    }
    if (A != null)
      return a = a(), A.current = a, function() {
        A.current = null;
      };
  }
  function U3(a, A, e) {
    e = e != null ? e.concat([a]) : null, sn(4, 4, C3.bind(null, A, a), e);
  }
  function si() {
  }
  function x3(a, A) {
    var e = Ma();
    A = A === void 0 ? null : A;
    var t = e.memoizedState;
    return A !== null && G1(A, t[1]) ? t[0] : (e.memoizedState = [a, A], a);
  }
  function B3(a, A) {
    var e = Ma();
    A = A === void 0 ? null : A;
    var t = e.memoizedState;
    if (A !== null && G1(A, t[1]))
      return t[0];
    if (t = a(), Ft) {
      Ve(!0);
      try {
        a();
      } finally {
        Ve(!1);
      }
    }
    return e.memoizedState = [t, A], t;
  }
  function ri(a, A, e) {
    return e === void 0 || (be & 1073741824) !== 0 && (ca & 261930) === 0 ? a.memoizedState = A : (a.memoizedState = e, a = Gr(), ia.lanes |= a, Qe |= a, e);
  }
  function O3(a, A, e, t) {
    return TA(e, A) ? e : Ue.current !== null ? (a = ri(a, e, t), TA(a, A) || (Ha = !0), a) : (be & 106) === 0 || (be & 1073741824) !== 0 && (ca & 261930) === 0 ? (Ha = !0, a.memoizedState = e) : (a = Gr(), ia.lanes |= a, Qe |= a, A);
  }
  function M3(a, A, e, t, l) {
    var n = ea.p;
    ea.p = n !== 0 && 8 > n ? n : 8;
    var i = Q.T, s = {};
    s.types = i !== null ? i.types : null, Q.T = s, di(a, !1, A, e);
    try {
      var u = l(), m = Q.S;
      if (m !== null && m(s, u), u !== null && typeof u == "object" && typeof u.then == "function") {
        var k = P2(
          u,
          t
        );
        I0(
          a,
          A,
          k,
          DA(a)
        );
      } else
        I0(
          a,
          A,
          t,
          DA(a)
        );
    } catch (S) {
      I0(
        a,
        A,
        { then: function() {
        }, status: "rejected", reason: S },
        DA()
      );
    } finally {
      ea.p = n, i !== null && s.types !== null && (i.types = s.types), Q.T = i;
    }
  }
  function a7() {
  }
  function ui(a, A, e, t) {
    if (a.tag !== 5) throw Error(o(476));
    var l = W3(a).queue;
    M3(
      a,
      l,
      A,
      re,
      e === null ? a7 : function() {
        return Q3(a), e(t);
      }
    );
  }
  function W3(a) {
    var A = a.memoizedState;
    if (A !== null) return A;
    A = {
      memoizedState: re,
      baseState: re,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ve,
        lastRenderedState: re
      },
      next: null
    };
    var e = {};
    return A.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ve,
        lastRenderedState: e
      },
      next: null
    }, a.memoizedState = A, a = a.alternate, a !== null && (a.memoizedState = A), A;
  }
  function Q3(a) {
    var A = W3(a);
    A.next === null && (A = a.alternate.memoizedState), I0(
      a,
      A.next.queue,
      {},
      DA()
    );
  }
  function oi() {
    return eA(f0);
  }
  function K3() {
    return Ma().memoizedState;
  }
  function H3() {
    return Ma().memoizedState;
  }
  function A7(a) {
    for (var A = a.return; A !== null; ) {
      switch (A.tag) {
        case 24:
        case 3:
          var e = DA();
          a = Ze(e);
          var t = Ce(A, a, e);
          t !== null && (hA(t, A, e), O0(t, A, e)), A = { cache: U1() }, a.payload = A;
          return;
      }
      A = A.return;
    }
  }
  function e7(a, A, e) {
    var t = DA();
    e = {
      lane: t,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, rn(a) ? P3(A, e) : (e = X1(a, A, e, t), e !== null && (hA(e, a, t), J3(e, A, t)));
  }
  function I3(a, A, e) {
    var t = DA();
    I0(a, A, e, t);
  }
  function I0(a, A, e, t) {
    var l = {
      lane: t,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (rn(a)) P3(A, l);
    else {
      var n = a.alternate;
      if (a.lanes === 0 && (n === null || n.lanes === 0) && (n = A.lastRenderedReducer, n !== null))
        try {
          var i = A.lastRenderedState, s = n(i, e);
          if (l.hasEagerState = !0, l.eagerState = s, TA(s, i))
            return Ul(a, A, l, 0), ja === null && Cl(), !1;
        } catch {
        }
      if (e = X1(a, A, l, t), e !== null)
        return hA(e, a, t), J3(e, A, t), !0;
    }
    return !1;
  }
  function di(a, A, e, t) {
    if (t = {
      lane: 2,
      revertLane: As(),
      gesture: null,
      action: t,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, rn(a)) {
      if (A) throw Error(o(479));
    } else
      A = X1(
        a,
        e,
        t,
        2
      ), A !== null && hA(A, a, 2);
  }
  function rn(a) {
    var A = a.alternate;
    return a === ia || A !== null && A === ia;
  }
  function P3(a, A) {
    It = an = !0;
    var e = a.pending;
    e === null ? A.next = A : (A.next = e.next, e.next = A), a.pending = A;
  }
  function J3(a, A, e) {
    if ((e & 4194048) !== 0) {
      var t = A.lanes;
      t &= a.pendingLanes, e |= t, A.lanes = e, Gs(a, e);
    }
  }
  var un = {
    readContext: eA,
    use: tn,
    useCallback: Ba,
    useContext: Ba,
    useEffect: Ba,
    useImperativeHandle: Ba,
    useLayoutEffect: Ba,
    useInsertionEffect: Ba,
    useMemo: Ba,
    useReducer: Ba,
    useRef: Ba,
    useState: Ba,
    useDebugValue: Ba,
    useDeferredValue: Ba,
    useTransition: Ba,
    useSyncExternalStore: Ba,
    useId: Ba,
    useHostTransitionStatus: Ba,
    useFormState: Ba,
    useActionState: Ba,
    useOptimistic: Ba,
    useMemoCache: Ba,
    useCacheRefresh: Ba,
    useEffectEvent: Ba
  }, G3 = {
    readContext: eA,
    use: tn,
    useCallback: function(a, A) {
      return dA().memoizedState = [
        a,
        A === void 0 ? null : A
      ], a;
    },
    useContext: eA,
    useEffect: E3,
    useImperativeHandle: function(a, A, e) {
      e = e != null ? e.concat([a]) : null, nn(
        4194308,
        4,
        C3.bind(null, A, a),
        e
      );
    },
    useLayoutEffect: function(a, A) {
      return nn(4194308, 4, a, A);
    },
    useInsertionEffect: function(a, A) {
      nn(4, 2, a, A);
    },
    useMemo: function(a, A) {
      var e = dA();
      A = A === void 0 ? null : A;
      var t = a();
      if (Ft) {
        Ve(!0);
        try {
          a();
        } finally {
          Ve(!1);
        }
      }
      return e.memoizedState = [t, A], t;
    },
    useReducer: function(a, A, e) {
      var t = dA();
      if (e !== void 0) {
        var l = e(A);
        if (Ft) {
          Ve(!0);
          try {
            e(A);
          } finally {
            Ve(!1);
          }
        }
      } else l = A;
      return t.memoizedState = t.baseState = l, a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: a,
        lastRenderedState: l
      }, t.queue = a, a = a.dispatch = e7.bind(
        null,
        ia,
        a
      ), [t.memoizedState, a];
    },
    useRef: function(a) {
      var A = dA();
      return a = { current: a }, A.memoizedState = a;
    },
    useState: function(a) {
      a = li(a);
      var A = a.queue, e = I3.bind(null, ia, A);
      return A.dispatch = e, [a.memoizedState, e];
    },
    useDebugValue: si,
    useDeferredValue: function(a, A) {
      var e = dA();
      return ri(e, a, A);
    },
    useTransition: function() {
      var a = li(!1);
      return a = M3.bind(
        null,
        ia,
        a.queue,
        !0,
        !1
      ), dA().memoizedState = a, [!1, a];
    },
    useSyncExternalStore: function(a, A, e) {
      var t = ia, l = dA();
      if (oa) {
        if (e === void 0)
          throw Error(o(407));
        e = e();
      } else {
        if (e = A(), ja === null)
          throw Error(o(349));
        (ca & 127) !== 0 || F3(t, A, e);
      }
      l.memoizedState = e;
      var n = { value: e, getSnapshot: A };
      return l.queue = n, E3(v3.bind(null, t, n, a), [
        a
      ]), t.flags |= 2048, Jt(
        9,
        { destroy: void 0 },
        b3.bind(
          null,
          t,
          n,
          e,
          A
        ),
        null
      ), e;
    },
    useId: function() {
      var a = dA(), A = ja.identifierPrefix;
      if (oa) {
        var e = $A, t = wA;
        e = (t & ~(1 << 32 - SA(t) - 1)).toString(32) + e, A = "_" + A + "R_" + e, e = An++, 0 < e && (A += "H" + e.toString(32)), A += "_";
      } else
        e = J2++, A = "_" + A + "r_" + e.toString(32) + "_";
      return a.memoizedState = A;
    },
    useHostTransitionStatus: oi,
    useFormState: q3,
    useActionState: q3,
    useOptimistic: function(a) {
      var A = dA();
      A.memoizedState = A.baseState = a;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return A.queue = e, A = di.bind(
        null,
        ia,
        !0,
        e
      ), e.dispatch = A, [a, A];
    },
    useMemoCache: Ai,
    useCacheRefresh: function() {
      return dA().memoizedState = A7.bind(
        null,
        ia
      );
    },
    useEffectEvent: function(a) {
      var A = dA(), e = { impl: a };
      return A.memoizedState = e, function() {
        if ((ya & 2) !== 0)
          throw Error(o(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Y3 = {
    readContext: eA,
    use: tn,
    useCallback: x3,
    useContext: eA,
    useEffect: ii,
    useImperativeHandle: U3,
    useInsertionEffect: R3,
    useLayoutEffect: Z3,
    useMemo: B3,
    useReducer: ln,
    useRef: j3,
    useState: function() {
      return ln(ve);
    },
    useDebugValue: si,
    useDeferredValue: function(a, A) {
      var e = Ma();
      return O3(
        e,
        za.memoizedState,
        a,
        A
      );
    },
    useTransition: function() {
      var a = ln(ve)[0], A = Ma().memoizedState;
      return [
        typeof a == "boolean" ? a : H0(a),
        A
      ];
    },
    useSyncExternalStore: m3,
    useId: K3,
    useHostTransitionStatus: oi,
    useFormState: X3,
    useActionState: X3,
    useOptimistic: function(a, A) {
      var e = Ma();
      return _3(e, za, a, A);
    },
    useMemoCache: Ai,
    useCacheRefresh: H3,
    useEffectEvent: L3
  }, t7 = {
    readContext: eA,
    use: tn,
    useCallback: x3,
    useContext: eA,
    useEffect: ii,
    useImperativeHandle: U3,
    useInsertionEffect: R3,
    useLayoutEffect: Z3,
    useMemo: B3,
    useReducer: ti,
    useRef: j3,
    useState: function() {
      return ti(ve);
    },
    useDebugValue: si,
    useDeferredValue: function(a, A) {
      var e = Ma();
      return za === null ? ri(e, a, A) : O3(
        e,
        za.memoizedState,
        a,
        A
      );
    },
    useTransition: function() {
      var a = ti(ve)[0], A = Ma().memoizedState;
      return [
        typeof a == "boolean" ? a : H0(a),
        A
      ];
    },
    useSyncExternalStore: m3,
    useId: K3,
    useHostTransitionStatus: oi,
    useFormState: D3,
    useActionState: D3,
    useOptimistic: function(a, A) {
      var e = Ma();
      return za !== null ? _3(e, za, a, A) : (e.baseState = a, [a, e.queue.dispatch]);
    },
    useMemoCache: Ai,
    useCacheRefresh: H3,
    useEffectEvent: L3
  };
  function pi(a, A, e, t) {
    A = a.memoizedState, e = e(t, A), e = e == null ? A : B({}, A, e), a.memoizedState = e, a.lanes === 0 && (a.updateQueue.baseState = e);
  }
  var ci = {
    enqueueSetState: function(a, A, e) {
      a = a._reactInternals;
      var t = DA(), l = Ze(t);
      l.payload = A, e != null && (l.callback = e), A = Ce(a, l, t), A !== null && (hA(A, a, t), O0(A, a, t));
    },
    enqueueReplaceState: function(a, A, e) {
      a = a._reactInternals;
      var t = DA(), l = Ze(t);
      l.tag = 1, l.payload = A, e != null && (l.callback = e), A = Ce(a, l, t), A !== null && (hA(A, a, t), O0(A, a, t));
    },
    enqueueForceUpdate: function(a, A) {
      a = a._reactInternals;
      var e = DA(), t = Ze(e);
      t.tag = 2, A != null && (t.callback = A), A = Ce(a, t, e), A !== null && (hA(A, a, e), O0(A, a, e));
    }
  };
  function w3(a, A, e, t, l, n, i) {
    return a = a.stateNode, typeof a.shouldComponentUpdate == "function" ? a.shouldComponentUpdate(t, n, i) : A.prototype && A.prototype.isPureReactComponent ? !E0(e, t) || !E0(l, n) : !0;
  }
  function $3(a, A, e, t) {
    a = A.state, typeof A.componentWillReceiveProps == "function" && A.componentWillReceiveProps(e, t), typeof A.UNSAFE_componentWillReceiveProps == "function" && A.UNSAFE_componentWillReceiveProps(e, t), A.state !== a && ci.enqueueReplaceState(A, A.state, null);
  }
  function bt(a, A) {
    var e = A;
    if ("ref" in A) {
      e = {};
      for (var t in A)
        t !== "ref" && (e[t] = A[t]);
    }
    if (a = a.defaultProps) {
      e === A && (e = B({}, e));
      for (var l in a)
        e[l] === void 0 && (e[l] = a[l]);
    }
    return e;
  }
  function ar(a) {
    Zl(a);
  }
  function Ar(a) {
    console.error(a);
  }
  function er(a) {
    Zl(a);
  }
  function on(a, A) {
    try {
      var e = a.onUncaughtError;
      e(A.value, { componentStack: A.stack });
    } catch (t) {
      setTimeout(function() {
        throw t;
      });
    }
  }
  function tr(a, A, e) {
    try {
      var t = a.onCaughtError;
      t(e.value, {
        componentStack: e.stack,
        errorBoundary: A.tag === 1 ? A.stateNode : null
      });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function fi(a, A, e) {
    return e = Ze(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      on(a, A);
    }, e;
  }
  function lr(a) {
    return a = Ze(a), a.tag = 3, a;
  }
  function nr(a, A, e, t) {
    var l = e.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var n = t.value;
      a.payload = function() {
        return l(n);
      }, a.callback = function() {
        tr(A, e, t);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (a.callback = function() {
      tr(A, e, t), typeof l != "function" && (Ke === null ? Ke = /* @__PURE__ */ new Set([this]) : Ke.add(this));
      var s = t.stack;
      this.componentDidCatch(t.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function l7(a, A, e, t, l) {
    if (e.flags |= 32768, t !== null && typeof t == "object" && typeof t.then == "function") {
      if (A = e.alternate, A !== null && ot(
        A,
        e,
        l,
        !0
      ), e = tA.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return rA === null ? Dn() : e.alternate === null && Oa === 0 && (Oa = 3), e.flags &= -257, e.flags |= 65536, e.lanes = l, t === Jl ? e.flags |= 16384 : (A = e.updateQueue, A === null ? e.updateQueue = /* @__PURE__ */ new Set([t]) : A.add(t), wi(a, t, l)), !1;
          case 22:
            return e.flags |= 65536, t === Jl ? e.flags |= 16384 : (A = e.updateQueue, A === null ? (A = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([t])
            }, e.updateQueue = A) : (e = A.retryQueue, e === null ? A.retryQueue = /* @__PURE__ */ new Set([t]) : e.add(t)), wi(a, t, l)), !1;
        }
        throw Error(o(435, e.tag));
      }
      return wi(a, t, l), Dn(), !1;
    }
    if (oa)
      return A = tA.current, A !== null ? ((A.flags & 65536) === 0 && (A.flags |= 256), A.flags |= 65536, A.lanes = l, t !== L1 && (a = Error(o(422), { cause: t }), Z0(RA(a, e)))) : (t !== L1 && (A = Error(o(423), {
        cause: t
      }), Z0(
        RA(A, e)
      )), a = a.current.alternate, a.flags |= 65536, l &= -l, a.lanes |= l, t = RA(t, e), l = fi(
        a.stateNode,
        t,
        l
      ), Q1(a, l), Oa !== 4 && (Oa = 2)), !1;
    var n = Error(o(520), { cause: t });
    if (n = RA(n, e), Al === null ? Al = [n] : Al.push(n), Oa !== 4 && (Oa = 2), A === null) return !0;
    t = RA(t, e), e = A;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, a = l & -l, e.lanes |= a, a = fi(e.stateNode, t, a), Q1(e, a), !1;
        case 1:
          if (A = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof A.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ke === null || !Ke.has(n))))
            return e.flags |= 65536, l &= -l, e.lanes |= l, l = lr(l), nr(
              l,
              a,
              e,
              t
            ), Q1(e, l), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var gi = Error(o(461)), Ha = !1;
  function Pa(a, A, e, t) {
    A.child = a === null ? u3(A, null, e, t) : mt(
      A,
      a.child,
      e,
      t
    );
  }
  function ir(a, A, e, t, l) {
    e = e.render;
    var n = A.ref;
    if ("ref" in t) {
      var i = {};
      for (var s in t)
        s !== "ref" && (i[s] = t[s]);
    } else i = t;
    return dt(A), t = Y1(
      a,
      A,
      e,
      i,
      n,
      l
    ), s = w1(), a !== null && !Ha ? ($1(a, A, l), he(a, A, l)) : (oa && s && Ml(A), A.flags |= 1, Pa(a, A, t, l), A.child);
  }
  function sr(a, A, e, t, l) {
    if (a === null) {
      var n = e.type;
      return typeof n == "function" && !z1(n) && n.defaultProps === void 0 && e.compare === null ? (A.tag = 15, A.type = n, rr(
        a,
        A,
        n,
        t,
        l
      )) : (a = Bl(
        e.type,
        null,
        t,
        A,
        A.mode,
        l
      ), a.ref = A.ref, a.return = A, A.child = a);
    }
    if (n = a.child, !yi(a, l)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : E0, e(i, t) && a.ref === A.ref)
        return he(a, A, l);
    }
    return A.flags |= 1, a = fe(n, t), a.ref = A.ref, a.return = A, A.child = a;
  }
  function rr(a, A, e, t, l) {
    if (a !== null) {
      var n = a.memoizedProps;
      if (E0(n, t) && a.ref === A.ref)
        if (Ha = !1, A.pendingProps = t = n, yi(a, l))
          (a.flags & 131072) !== 0 && (Ha = !0);
        else
          return A.lanes = a.lanes, he(a, A, l);
    }
    return mi(
      a,
      A,
      e,
      t,
      l
    );
  }
  function ur(a, A, e, t) {
    var l = t.children, n = a !== null ? a.memoizedState : null;
    if (a === null && A.stateNode === null && (A.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.mode === "hidden") {
      if ((A.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, a !== null) {
          for (t = A.child = a.child, l = 0; t !== null; )
            l = l | t.lanes | t.childLanes, t = t.sibling;
          t = l & ~n;
        } else t = 0, A.child = null;
        return or(
          a,
          A,
          n,
          e,
          t
        );
      }
      if ((e & 536870912) !== 0)
        A.memoizedState = { baseLanes: 0, cachePool: null }, a !== null && Il(
          A,
          n !== null ? n.cachePool : null
        ), n !== null ? p3(A, n) : H1(), c3(A);
      else
        return t = A.lanes = 536870912, or(
          a,
          A,
          n !== null ? n.baseLanes | e : e,
          e,
          t
        );
    } else
      n !== null ? (Il(A, n.cachePool), p3(A, n), Be(), A.memoizedState = null) : (a !== null && Il(A, null), H1(), Be());
    return Pa(a, A, l, e), A.child;
  }
  function P0(a, A) {
    return a !== null && a.tag === 22 || A.stateNode !== null || (A.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), A.sibling;
  }
  function or(a, A, e, t, l) {
    var n = B1();
    return n = n === null ? null : { parent: Qa._currentValue, pool: n }, A.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, a !== null && Il(A, null), H1(), c3(A), a !== null && ot(a, A, t, !0), A.childLanes = l, null;
  }
  function dn(a, A) {
    return A = pn(
      { mode: A.mode, children: A.children },
      a.mode
    ), A.ref = a.ref, a.child = A, A.return = a, A;
  }
  function dr(a, A, e) {
    return mt(A, a.child, null, e), a = dn(A, A.pendingProps), a.flags |= 2, VA(A), A.memoizedState = null, a;
  }
  function n7(a, A, e) {
    var t = A.pendingProps, l = (A.flags & 128) !== 0;
    if (A.flags &= -129, a === null) {
      if (oa) {
        if (t.mode === "hidden")
          return a = dn(A, t), A.lanes = 536870912, a.memoizedState = { baseLanes: 0, cachePool: null }, P0(null, a);
        if (P1(A), (a = Ra) ? (a = C5(
          a,
          UA
        ), a = a !== null && a.data === "&" ? a : null, a !== null && (A.memoizedState = {
          dehydrated: a,
          treeContext: ze !== null ? { id: wA, overflow: $A } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = P6(a), e.return = A, A.child = e, Ga = A, Ra = null)) : a = null, a === null) throw je(A);
        return A.lanes = 536870912, null;
      }
      return dn(A, t);
    }
    var n = a.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (P1(A), l)
        if (A.flags & 256)
          A.flags &= -257, A = dr(
            a,
            A,
            e
          );
        else if (A.memoizedState !== null)
          A.child = a.child, A.flags |= 128, A = null;
        else throw Error(o(558));
      else if (Ha || ot(a, A, e, !1), l = (e & a.childLanes) !== 0, Ha || l) {
        if (Ue.current === null) {
          if (t = ja, t !== null && (i = Ys(t, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, it(a, i), hA(t, a, i), gi;
          Dn();
        }
        A = dr(
          a,
          A,
          e
        );
      } else
        a = n.treeContext, Ra = BA(i.nextSibling), Ga = A, oa = !0, De = null, UA = !1, a !== null && Y6(A, a), A = dn(A, t), A.flags |= 134221824;
      return A;
    }
    return a = fe(a.child, {
      mode: t.mode,
      children: t.children
    }), a.ref = A.ref, A.child = a, a.return = A, a;
  }
  function Gt(a, A) {
    var e = A.ref;
    if (e === null)
      a !== null && a.ref !== null && (A.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(o(284));
      (a === null || a.ref !== e) && (A.flags |= 4194816);
    }
  }
  function mi(a, A, e, t, l) {
    return dt(A), e = Y1(
      a,
      A,
      e,
      t,
      void 0,
      l
    ), t = w1(), a !== null && !Ha ? ($1(a, A, l), he(a, A, l)) : (oa && t && Ml(A), A.flags |= 1, Pa(a, A, e, l), A.child);
  }
  function pr(a, A, e, t, l, n) {
    return dt(A), A.updateQueue = null, e = g3(
      A,
      t,
      e,
      l
    ), f3(a), t = w1(), a !== null && !Ha ? ($1(a, A, n), he(a, A, n)) : (oa && t && Ml(A), A.flags |= 1, Pa(a, A, e, n), A.child);
  }
  function cr(a, A, e, t, l) {
    if (dt(A), A.stateNode === null) {
      var n = Bt, i = e.contextType;
      typeof i == "object" && i !== null && (n = eA(i)), n = new e(t, n), A.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ci, A.stateNode = n, n._reactInternals = A, n = A.stateNode, n.props = t, n.state = A.memoizedState, n.refs = {}, M1(A), i = e.contextType, n.context = typeof i == "object" && i !== null ? eA(i) : Bt, n.state = A.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (pi(
        A,
        e,
        i,
        t
      ), n.state = A.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && ci.enqueueReplaceState(n, n.state, null), W0(A, t, n, l), M0(), n.state = A.memoizedState), typeof n.componentDidMount == "function" && (A.flags |= 4194308), t = !0;
    } else if (a === null) {
      n = A.stateNode;
      var s = A.memoizedProps, u = bt(e, s);
      n.props = u;
      var m = n.context, k = e.contextType;
      i = Bt, typeof k == "object" && k !== null && (i = eA(k));
      var S = e.getDerivedStateFromProps;
      k = typeof S == "function" || typeof n.getSnapshotBeforeUpdate == "function", s = A.pendingProps !== s, k || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (s || m !== i) && $3(
        A,
        n,
        t,
        i
      ), Re = !1;
      var f = A.memoizedState;
      n.state = f, W0(A, t, n, l), M0(), m = A.memoizedState, s || f !== m || Re ? (typeof S == "function" && (pi(
        A,
        e,
        S,
        t
      ), m = A.memoizedState), (u = Re || w3(
        A,
        e,
        u,
        t,
        f,
        m,
        i
      )) ? (k || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (A.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (A.flags |= 4194308), A.memoizedProps = t, A.memoizedState = m), n.props = t, n.state = m, n.context = i, t = u) : (typeof n.componentDidMount == "function" && (A.flags |= 4194308), t = !1);
    } else {
      n = A.stateNode, W1(a, A), i = A.memoizedProps, k = bt(e, i), n.props = k, S = A.pendingProps, f = n.context, m = e.contextType, u = Bt, typeof m == "object" && m !== null && (u = eA(m)), s = e.getDerivedStateFromProps, (m = typeof s == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== S || f !== u) && $3(
        A,
        n,
        t,
        u
      ), Re = !1, f = A.memoizedState, n.state = f, W0(A, t, n, l), M0();
      var v = A.memoizedState;
      i !== S || f !== v || Re || a !== null && a.dependencies !== null && Kl(a.dependencies) ? (typeof s == "function" && (pi(
        A,
        e,
        s,
        t
      ), v = A.memoizedState), (k = Re || w3(
        A,
        e,
        k,
        t,
        f,
        v,
        u
      ) || a !== null && a.dependencies !== null && Kl(a.dependencies)) ? (m || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(t, v, u), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        t,
        v,
        u
      )), typeof n.componentDidUpdate == "function" && (A.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (A.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === a.memoizedProps && f === a.memoizedState || (A.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === a.memoizedProps && f === a.memoizedState || (A.flags |= 1024), A.memoizedProps = t, A.memoizedState = v), n.props = t, n.state = v, n.context = u, t = k) : (typeof n.componentDidUpdate != "function" || i === a.memoizedProps && f === a.memoizedState || (A.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === a.memoizedProps && f === a.memoizedState || (A.flags |= 1024), t = !1);
    }
    return n = t, Gt(a, A), t = (A.flags & 128) !== 0, n || t ? (n = A.stateNode, e = t && typeof e.getDerivedStateFromError != "function" ? null : n.render(), A.flags |= 1, a !== null && t ? (A.child = mt(
      A,
      a.child,
      null,
      l
    ), A.child = mt(
      A,
      null,
      e,
      l
    )) : Pa(a, A, e, l), A.memoizedState = n.state, a = A.child) : a = he(
      a,
      A,
      l
    ), a;
  }
  function fr(a, A, e, t) {
    return rt(), A.flags |= 256, Pa(a, A, e, t), A.child;
  }
  var Fi = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function bi(a) {
    return { baseLanes: a, cachePool: t3() };
  }
  function vi(a, A, e) {
    return a = a !== null ? a.childLanes & ~e : 0, A && (a |= zA), a;
  }
  function gr(a, A, e) {
    var t = A.pendingProps, l = !1, n = (A.flags & 128) !== 0, i;
    if ((i = n) || (i = a !== null && a.memoizedState === null ? !1 : (lA.current & 2) !== 0), i && (l = !0, A.flags &= -129), i = (A.flags & 32) !== 0, A.flags &= -33, a === null) {
      if (oa) {
        if (l ? xe(A) : Be(), (a = Ra) ? (a = C5(
          a,
          UA
        ), a = a !== null && a.data !== "&" ? a : null, a !== null && (A.memoizedState = {
          dehydrated: a,
          treeContext: ze !== null ? { id: wA, overflow: $A } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = P6(a), e.return = A, A.child = e, Ga = A, Ra = null)) : a = null, a === null) throw je(A);
        return bs(a) ? A.lanes = 32 : A.lanes = 536870912, null;
      }
      return n = t.children, t = t.fallback, l ? (Be(), l = A.mode, n = pn(
        { mode: "hidden", children: n },
        l
      ), t = st(
        t,
        l,
        e,
        null
      ), n.return = A, t.return = A, n.sibling = t, A.child = n, t = A.child, t.memoizedState = bi(e), t.childLanes = vi(
        a,
        i,
        e
      ), A.memoizedState = Fi, P0(null, t)) : (xe(A), hi(A, n));
    }
    var s = a.memoizedState;
    if (s !== null) {
      var u = s.dehydrated;
      if (u !== null)
        return i7(
          a,
          A,
          n,
          i,
          t,
          u,
          s,
          e
        );
    }
    return l ? (Be(), l = t.fallback, n = A.mode, s = a.child, u = s.sibling, t = fe(s, {
      mode: "hidden",
      children: t.children
    }), t.subtreeFlags = s.subtreeFlags & 1206910976, u !== null ? l = fe(u, l) : (l = st(
      l,
      n,
      e,
      null
    ), l.flags |= 2), l.return = A, t.return = A, t.sibling = l, A.child = t, P0(null, t), t = A.child, l = a.child.memoizedState, l === null ? l = bi(e) : (n = l.cachePool, n !== null ? (s = Qa._currentValue, n = n.parent !== s ? { parent: s, pool: s } : n) : n = t3(), l = {
      baseLanes: l.baseLanes | e,
      cachePool: n
    }), t.memoizedState = l, t.childLanes = vi(
      a,
      i,
      e
    ), A.memoizedState = Fi, P0(a.child, t)) : (xe(A), e = a.child, a = e.sibling, e = fe(e, {
      mode: "visible",
      children: t.children
    }), e.return = A, e.sibling = null, a !== null && (i = A.deletions, i === null ? (A.deletions = [a], A.flags |= 16) : i.push(a)), A.child = e, A.memoizedState = null, e);
  }
  function hi(a, A) {
    return A = pn(
      { mode: "visible", children: A },
      a.mode
    ), A.return = a, a.child = A;
  }
  function pn(a, A) {
    return a = mA(22, a, null, A), a.lanes = 0, a;
  }
  function cn(a, A, e) {
    return mt(A, a.child, null, e), a = hi(
      A,
      A.pendingProps.children
    ), a.flags |= 2, A.memoizedState = null, a;
  }
  function i7(a, A, e, t, l, n, i, s) {
    if (e)
      return A.flags & 256 ? (xe(A), A.flags &= -257, cn(
        a,
        A,
        s
      )) : A.memoizedState !== null ? (Be(), A.child = a.child, A.flags |= 128, null) : (Be(), n = l.fallback, i = A.mode, l = pn(
        { mode: "visible", children: l.children },
        i
      ), n = st(
        n,
        i,
        s,
        null
      ), n.flags |= 2, l.return = A, n.return = A, l.sibling = n, A.child = l, mt(A, a.child, null, s), l = A.child, l.memoizedState = bi(s), l.childLanes = vi(
        a,
        t,
        s
      ), A.memoizedState = Fi, P0(null, l));
    if (xe(A), bs(n)) {
      if (t = n.nextSibling && n.nextSibling.dataset, t) var u = t.dgst;
      return t = u, t !== "" && (l = Error(o(419)), l.stack = "", l.digest = t, Z0({ value: l, source: null, stack: null })), cn(
        a,
        A,
        s
      );
    }
    if (Ha || ot(a, A, s, !1), t = (s & a.childLanes) !== 0, Ha || t) {
      if (Ue.current !== null)
        return cn(
          a,
          A,
          s
        );
      if (t = ja, t !== null && (l = Ys(
        t,
        s
      ), l !== 0 && l !== i.retryLane))
        throw i.retryLane = l, it(a, l), hA(t, a, l), gi;
      return Fs(n) || Dn(), cn(
        a,
        A,
        s
      );
    }
    return Fs(n) ? (A.flags |= 192, A.child = a.child, null) : (a = i.treeContext, Ra = BA(n.nextSibling), Ga = A, oa = !0, De = null, UA = !1, a !== null && Y6(A, a), A = hi(
      A,
      l.children
    ), A.flags |= 134221824, A);
  }
  function mr(a, A, e) {
    a.lanes |= A;
    var t = a.alternate;
    t !== null && (t.lanes |= A), Ql(a.return, A, e);
  }
  function Fr(a) {
    for (var A = null; a !== null; ) {
      var e = a.alternate;
      e !== null && $l(e) === null && (A = a), a = a.sibling;
    }
    return A;
  }
  function fn(a, A, e, t, l, n) {
    var i = a.memoizedState;
    i === null ? a.memoizedState = {
      isBackwards: A,
      rendering: null,
      renderingStartTime: 0,
      last: t,
      tail: e,
      tailMode: l,
      treeForkCount: n
    } : (i.isBackwards = A, i.rendering = null, i.renderingStartTime = 0, i.last = t, i.tail = e, i.tailMode = l, i.treeForkCount = n);
  }
  function ki(a) {
    var A = a.child;
    for (a.child = null; A !== null; ) {
      var e = A.sibling;
      A.sibling = a.child, a.child = A, A = e;
    }
  }
  function _i(a, A, e) {
    var t = A.pendingProps, l = t.revealOrder, n = t.tail;
    t = t.children;
    var i = lA.current;
    if (A.flags & 128)
      return Q0(A, i), null;
    var s = (i & 2) !== 0;
    if (s ? (i = i & 1 | 2, A.flags |= 128) : i &= 1, Q0(A, i), l === "backwards" && a !== null ? (ki(a), Pa(a, A, t, e), ki(a)) : Pa(a, A, t, e), t = oa ? R0 : 0, !s && a !== null && (a.flags & 128) !== 0)
      a: for (a = A.child; a !== null; ) {
        if (a.tag === 13)
          a.memoizedState !== null && mr(a, e, A);
        else if (a.tag === 19)
          mr(a, e, A);
        else if (a.child !== null) {
          a.child.return = a, a = a.child;
          continue;
        }
        if (a === A) break a;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === A)
            break a;
          a = a.return;
        }
        a.sibling.return = a.return, a = a.sibling;
      }
    switch (l) {
      case "backwards":
        e = Fr(A.child), e === null ? (l = A.child, A.child = null) : (l = e.sibling, e.sibling = null, ki(A)), fn(
          A,
          !0,
          l,
          null,
          n,
          t
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, l = A.child, A.child = null; l !== null; ) {
          if (a = l.alternate, a !== null && $l(a) === null) {
            A.child = l;
            break;
          }
          a = l.sibling, l.sibling = e, e = l, l = a;
        }
        fn(
          A,
          !0,
          e,
          null,
          n,
          t
        );
        break;
      case "together":
        fn(
          A,
          !1,
          null,
          null,
          void 0,
          t
        );
        break;
      case "independent":
        A.memoizedState = null;
        break;
      default:
        e = Fr(A.child), e === null ? (l = A.child, A.child = null) : (l = e.sibling, e.sibling = null), fn(
          A,
          !1,
          l,
          e,
          n,
          t
        );
    }
    return A.child;
  }
  function br(a, A, e) {
    var t = A.pendingProps;
    return Ee(A, A.type, t.value), Pa(a, A, t.children, e), A.child;
  }
  function he(a, A, e) {
    if (a !== null && (A.dependencies = a.dependencies), Qe |= A.lanes, (e & A.childLanes) === 0)
      if (a !== null) {
        if (ot(
          a,
          A,
          e,
          !1
        ), (e & A.childLanes) === 0)
          return null;
      } else return null;
    if (a !== null && A.child !== a.child)
      throw Error(o(153));
    if (A.child !== null) {
      for (a = A.child, e = fe(a, a.pendingProps), A.child = e, e.return = A; a.sibling !== null; )
        a = a.sibling, e = e.sibling = fe(a, a.pendingProps), e.return = A;
      e.sibling = null;
    }
    return A.child;
  }
  function yi(a, A) {
    return (a.lanes & A) !== 0 ? !0 : (a = a.dependencies, !!(a !== null && Kl(a)));
  }
  function s7(a, A, e) {
    switch (A.tag) {
      case 3:
        bl(A, A.stateNode.containerInfo), Ee(A, Qa, a.memoizedState.cache), rt();
        break;
      case 27:
      case 5:
        Gn(A);
        break;
      case 4:
        bl(A, A.stateNode.containerInfo);
        break;
      case 10:
        Ee(
          A,
          A.type,
          A.memoizedProps.value
        );
        break;
      case 31:
        if (A.memoizedState !== null)
          return A.flags |= 128, P1(A), null;
        break;
      case 13:
        var t = A.memoizedState;
        if (t !== null) {
          if (t.dehydrated !== null)
            return xe(A), A.flags |= 128, null;
          t = ot(
            a,
            A,
            e,
            !1
          );
          var l = A.child.childLanes;
          return t || (e & l) !== 0 ? gr(a, A, e) : (xe(A), a = he(
            a,
            A,
            e
          ), a !== null ? a.sibling : null);
        }
        xe(A);
        break;
      case 19:
        if (A.flags & 128)
          return _i(
            a,
            A,
            e
          );
        if (l = (a.flags & 128) !== 0, t = (e & A.childLanes) !== 0, t || (ot(
          a,
          A,
          e,
          !1
        ), t = (e & A.childLanes) !== 0), l) {
          if (t)
            return _i(
              a,
              A,
              e
            );
          A.flags |= 128;
        }
        if (l = A.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Q0(A, lA.current), t) break;
        return null;
      case 22:
        return A.lanes = 0, ur(
          a,
          A,
          e,
          A.pendingProps
        );
      case 24:
        Ee(A, Qa, a.memoizedState.cache);
    }
    return he(a, A, e);
  }
  function vr(a, A, e) {
    if (a !== null)
      if (a.memoizedProps !== A.pendingProps)
        Ha = !0;
      else {
        if (!yi(a, e) && (A.flags & 128) === 0)
          return Ha = !1, s7(
            a,
            A,
            e
          );
        Ha = (a.flags & 131072) !== 0;
      }
    else
      Ha = !1, oa && (A.flags & 1048576) !== 0 && G6(A, R0, A.index);
    switch (A.lanes = 0, A.tag) {
      case 16:
        a: {
          var t = A.pendingProps;
          if (a = ft(A.elementType), A.type = a, typeof a == "function")
            z1(a) ? (t = bt(a, t), A.tag = 1, A = cr(
              null,
              A,
              a,
              t,
              e
            )) : (A.tag = 0, A = mi(
              null,
              A,
              a,
              t,
              e
            ));
          else {
            if (a != null) {
              var l = a.$$typeof;
              if (l === p) {
                A.tag = 11, A = ir(
                  null,
                  A,
                  a,
                  t,
                  e
                );
                break a;
              } else if (l === Ta) {
                A.tag = 14, A = sr(
                  null,
                  A,
                  a,
                  t,
                  e
                );
                break a;
              } else if (l === ba) {
                A.tag = 10, A.type = a, A = br(
                  null,
                  A,
                  e
                );
                break a;
              }
            }
            throw A = ha(a) || a, Error(o(306, A, ""));
          }
        }
        return A;
      case 0:
        return mi(
          a,
          A,
          A.type,
          A.pendingProps,
          e
        );
      case 1:
        return t = A.type, l = bt(
          t,
          A.pendingProps
        ), cr(
          a,
          A,
          t,
          l,
          e
        );
      case 3:
        a: {
          if (bl(
            A,
            A.stateNode.containerInfo
          ), a === null) throw Error(o(387));
          t = A.pendingProps;
          var n = A.memoizedState;
          l = n.element, W1(a, A), W0(A, t, null, e);
          var i = A.memoizedState;
          if (t = i.cache, Ee(A, Qa, t), t !== n.cache && C1(
            A,
            [Qa],
            e,
            !0
          ), M0(), t = i.element, n.isDehydrated)
            if (n = {
              element: t,
              isDehydrated: !1,
              cache: i.cache
            }, A.updateQueue.baseState = n, A.memoizedState = n, A.flags & 256) {
              A = fr(
                a,
                A,
                t,
                e
              );
              break a;
            } else if (t !== l) {
              l = RA(
                Error(o(424)),
                A
              ), Z0(l), A = fr(
                a,
                A,
                t,
                e
              );
              break a;
            } else
              for (a = A.stateNode.containerInfo, a.nodeType === 9 ? a = a.body : a = a.nodeName === "HTML" ? a.ownerDocument.body : a, Ra = BA(a.firstChild), Ga = A, oa = !0, De = null, UA = !0, e = u3(
                A,
                null,
                t,
                e
              ), A.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (rt(), t === l) {
              A = he(
                a,
                A,
                e
              );
              break a;
            }
            Pa(a, A, t, e);
          }
          A = A.child;
        }
        return A;
      case 26:
        return Gt(a, A), a === null ? (e = Q5(
          A.type,
          null,
          A.pendingProps,
          null
        )) ? A.memoizedState = e : oa || (A.stateNode = y5(
          A.type,
          A.pendingProps,
          Ne.current,
          A
        )) : A.memoizedState = Q5(
          A.type,
          a.memoizedProps,
          A.pendingProps,
          a.memoizedState
        ), null;
      case 27:
        return Gn(A), a === null && oa && (t = A.stateNode = B5(
          A.type,
          A.pendingProps,
          Ne.current
        ), Ga = A, UA = !0, l = Ra, Pe(A.type) ? (vs = l, Ra = BA(t.firstChild)) : Ra = l), Pa(
          a,
          A,
          A.pendingProps.children,
          e
        ), Gt(a, A), a === null && (A.flags |= 4194304), A.child;
      case 5:
        return a === null && oa && ((l = t = Ra) && (t = A8(
          t,
          A.type,
          A.pendingProps,
          UA
        ), t !== null ? (A.stateNode = t, Ga = A, Ra = BA(t.firstChild), UA = !1, l = !0) : l = !1), l || je(A)), Gn(A), l = A.type, n = A.pendingProps, i = a !== null ? a.memoizedProps : null, t = n.children, os(l, n) ? t = null : i !== null && os(l, i) && (A.flags |= 32), A.memoizedState !== null && (l = Y1(
          a,
          A,
          G2,
          null,
          null,
          e
        ), f0._currentValue = l), Gt(a, A), Pa(a, A, t, e), A.child;
      case 6:
        return a === null && oa && ((a = e = Ra) && (e = e8(
          e,
          A.pendingProps,
          UA
        ), e !== null ? (A.stateNode = e, Ga = A, Ra = null, a = !0) : a = !1), a || je(A)), null;
      case 13:
        return gr(a, A, e);
      case 4:
        return bl(
          A,
          A.stateNode.containerInfo
        ), t = A.pendingProps, a === null ? A.child = mt(
          A,
          null,
          t,
          e
        ) : Pa(a, A, t, e), A.child;
      case 11:
        return ir(
          a,
          A,
          A.type,
          A.pendingProps,
          e
        );
      case 7:
        return t = A.pendingProps, Gt(a, A), Pa(a, A, t, e), A.child;
      case 8:
        return Pa(
          a,
          A,
          A.pendingProps.children,
          e
        ), A.child;
      case 12:
        return Pa(
          a,
          A,
          A.pendingProps.children,
          e
        ), A.child;
      case 10:
        return br(a, A, e);
      case 9:
        return l = A.type._context, t = A.pendingProps.children, dt(A), l = eA(l), t = t(l), A.flags |= 1, Pa(a, A, t, e), A.child;
      case 14:
        return sr(
          a,
          A,
          A.type,
          A.pendingProps,
          e
        );
      case 15:
        return rr(
          a,
          A,
          A.type,
          A.pendingProps,
          e
        );
      case 19:
        return _i(a, A, e);
      case 31:
        return n7(a, A, e);
      case 22:
        return ur(
          a,
          A,
          e,
          A.pendingProps
        );
      case 24:
        return dt(A), t = eA(Qa), a === null ? (l = B1(), l === null && (l = ja, n = U1(), l.pooledCache = n, n.refCount++, n !== null && (l.pooledCacheLanes |= e), l = n), A.memoizedState = { parent: t, cache: l }, M1(A), Ee(A, Qa, l)) : ((a.lanes & e) !== 0 && (W1(a, A), W0(A, null, null, e), M0()), l = a.memoizedState, n = A.memoizedState, l.parent !== t ? (l = { parent: t, cache: t }, A.memoizedState = l, A.lanes === 0 && (A.memoizedState = A.updateQueue.baseState = l), Ee(A, Qa, t)) : (t = n.cache, Ee(A, Qa, t), t !== l.cache && C1(
          A,
          [Qa],
          e,
          !0
        ))), Pa(
          a,
          A,
          A.pendingProps.children,
          e
        ), A.child;
      case 30:
        return A.stateNode === null && (A.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), t = A.pendingProps, t.name != null && t.name !== "auto" ? A.flags |= a === null ? 18882560 : 18874368 : oa && Ml(A), a !== null && a.memoizedProps.name !== t.name ? A.flags |= 4194816 : Gt(a, A), Pa(a, A, t.children, e), A.child;
      case 29:
        throw A.pendingProps;
    }
    throw Error(o(156, A.tag));
  }
  function ke(a) {
    a.flags |= 4;
  }
  function Si(a, A, e, t, l) {
    var n;
    if ((n = (a.mode & 32) !== 0) && (n = e === null ? P5(A, t) : P5(A, t) && (t.src !== e.src || t.srcSet !== e.srcSet)), n) {
      if (a.flags |= 16777216, (l & 335544128) === l)
        if (a.stateNode.complete) a.flags |= 8192;
        else if (a5()) a.flags |= 8192;
        else
          throw gt = Jl, O1;
    } else a.flags &= -16777217;
  }
  function hr(a, A) {
    if (A.type !== "stylesheet" || (A.state.loading & 4) !== 0)
      a.flags &= -16777217;
    else if (a.flags |= 16777216, !J5(A))
      if (a5()) a.flags |= 8192;
      else
        throw gt = Jl, O1;
  }
  function gn(a, A) {
    A !== null && (a.flags |= 4), a.flags & 16384 && (A = a.tag !== 22 ? Ps() : 536870912, a.lanes |= A, A0 |= A);
  }
  function J0(a, A) {
    if (!oa)
      switch (a.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = a.tail, t = null; e !== null; )
            e.alternate !== null && (t = e), e = e.sibling;
          t === null ? A || a.tail === null ? a.tail = null : a.tail.sibling = null : t.sibling = null;
          break;
        default:
          for (A = a.tail, e = null; A !== null; )
            A.alternate !== null && (e = A), A = A.sibling;
          e === null ? a.tail = null : e.sibling = null;
      }
  }
  function Za(a) {
    var A = a.alternate !== null && a.alternate.child === a.child, e = 0, t = 0;
    if (A)
      for (var l = a.child; l !== null; )
        e |= l.lanes | l.childLanes, t |= l.subtreeFlags & 1206910976, t |= l.flags & 1206910976, l.return = a, l = l.sibling;
    else
      for (l = a.child; l !== null; )
        e |= l.lanes | l.childLanes, t |= l.subtreeFlags, t |= l.flags, l.return = a, l = l.sibling;
    return a.subtreeFlags |= t, a.childLanes = e, A;
  }
  function r7(a, A, e) {
    var t = A.pendingProps;
    switch (E1(A), A.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Za(A), null;
      case 1:
        return Za(A), null;
      case 3:
        return e = A.stateNode, t = null, a !== null && (t = a.memoizedState.cache), A.memoizedState.cache !== t && (A.flags |= 2048), Fe(Qa), Vt(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (a === null || a.child === null) && (Wt(A) ? ke(A) : a === null || a.memoizedState.isDehydrated && (A.flags & 256) === 0 || (A.flags |= 1024, R1())), Za(A), null;
      case 26:
        var l = A.type, n = A.memoizedState;
        return a === null ? (ke(A), n !== null ? (Za(A), hr(A, n)) : (Za(A), Si(
          A,
          l,
          null,
          t,
          e
        ))) : n ? n !== a.memoizedState ? (ke(A), Za(A), hr(A, n)) : (Za(A), A.flags &= -16777217) : (a = a.memoizedProps, a !== t && ke(A), Za(A), Si(
          A,
          l,
          a,
          t,
          e
        )), null;
      case 27:
        if (vl(A), e = Ne.current, l = A.type, a !== null && A.stateNode != null)
          a.memoizedProps !== t && ke(A);
        else {
          if (!t) {
            if (A.stateNode === null)
              throw Error(o(166));
            return Za(A), A.subtreeFlags &= -33554433, null;
          }
          a = GA.current, Wt(A) ? w6(A) : (a = B5(l, t, e), A.stateNode = a, ke(A));
        }
        return Za(A), A.subtreeFlags &= -33554433, null;
      case 5:
        if (vl(A), l = A.type, a !== null && A.stateNode != null)
          a.memoizedProps !== t && ke(A);
        else {
          if (!t) {
            if (A.stateNode === null)
              throw Error(o(166));
            return Za(A), A.subtreeFlags &= -33554433, null;
          }
          if (n = GA.current, Wt(A))
            w6(A);
          else {
            var i = il(
              Ne.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  l
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  l
                );
                break;
              default:
                switch (l) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      l
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof t.is == "string" ? i.createElement("select", {
                      is: t.is
                    }) : i.createElement("select"), t.multiple ? n.multiple = !0 : t.size && (n.size = t.size);
                    break;
                  default:
                    n = typeof t.is == "string" ? i.createElement(l, { is: t.is }) : i.createElement(l);
                }
            }
            n[AA] = A, n[gA] = t;
            a: for (i = A.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === A) break a;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === A)
                  break a;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            A.stateNode = n;
            a: switch (iA(n, l, t), l) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                t = !!t.autoFocus;
                break a;
              case "img":
                t = !0;
                break a;
              default:
                t = !1;
            }
            t && ke(A);
          }
        }
        return Za(A), A.subtreeFlags &= -33554433, Si(
          A,
          A.type,
          a === null ? null : a.memoizedProps,
          A.pendingProps,
          e
        ), null;
      case 6:
        if (a && A.stateNode != null)
          a.memoizedProps !== t && ke(A);
        else {
          if (typeof t != "string" && A.stateNode === null)
            throw Error(o(166));
          if (a = Ne.current, Wt(A)) {
            if (a = A.stateNode, e = A.memoizedProps, t = null, l = Ga, l !== null)
              switch (l.tag) {
                case 27:
                case 5:
                  t = l.memoizedProps;
              }
            a[AA] = A, a = !!(a.nodeValue === e || t !== null && t.suppressHydrationWarning === !0 || v5(a.nodeValue, e)), a || je(A, !0);
          } else
            a = il(a).createTextNode(
              t
            ), a[AA] = A, A.stateNode = a;
        }
        return Za(A), null;
      case 31:
        if (e = A.memoizedState, a === null || a.memoizedState !== null) {
          if (t = Wt(A), e !== null) {
            if (a === null) {
              if (!t) throw Error(o(318));
              if (a = A.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(o(557));
              a[AA] = A;
            } else
              rt(), (A.flags & 128) === 0 && (A.memoizedState = null), A.flags |= 4;
            Za(A), a = !1;
          } else
            e = R1(), a !== null && a.memoizedState !== null && (a.memoizedState.hydrationErrors = e), a = !0;
          if (!a)
            return A.flags & 256 ? (VA(A), A) : (VA(A), null);
          if ((A.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Za(A), null;
      case 13:
        if (t = A.memoizedState, a === null || a.memoizedState !== null && a.memoizedState.dehydrated !== null) {
          if (l = Wt(A), t !== null && t.dehydrated !== null) {
            if (a === null) {
              if (!l) throw Error(o(318));
              if (l = A.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
              l[AA] = A;
            } else
              rt(), (A.flags & 128) === 0 && (A.memoizedState = null), A.flags |= 4;
            Za(A), l = !1;
          } else
            l = R1(), a !== null && a.memoizedState !== null && (a.memoizedState.hydrationErrors = l), l = !0;
          if (!l)
            return A.flags & 256 ? (VA(A), A) : (VA(A), null);
        }
        return VA(A), (A.flags & 128) !== 0 ? (A.lanes = e, A) : (e = t !== null, a = a !== null && a.memoizedState !== null, e && (t = A.child, l = null, t.alternate !== null && t.alternate.memoizedState !== null && t.alternate.memoizedState.cachePool !== null && (l = t.alternate.memoizedState.cachePool.pool), n = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), n !== l && (t.flags |= 2048)), e !== a && e && (A.child.flags |= 8192), gn(A, A.updateQueue), Za(A), null);
      case 4:
        return Vt(), a === null && ns(A.stateNode.containerInfo), A.flags |= 67108864, Za(A), null;
      case 10:
        return Fe(A.type), Za(A), null;
      case 19:
        if (J1(A), t = A.memoizedState, t === null) return Za(A), null;
        if (l = (A.flags & 128) !== 0, n = t.rendering, n === null)
          if (l) J0(t, !1);
          else {
            if (Oa !== 0 || a !== null && (a.flags & 128) !== 0)
              for (a = A.child; a !== null; ) {
                if (n = $l(a), n !== null) {
                  for (A.flags |= 128, J0(t, !1), a = n.updateQueue, A.updateQueue = a, gn(A, a), A.subtreeFlags = 0, a = e, e = A.child; e !== null; )
                    I6(e, a), e = e.sibling;
                  return Q0(
                    A,
                    lA.current & 1 | 2
                  ), oa && ge(A, t.treeForkCount), A.child;
                }
                a = a.sibling;
              }
            t.tail !== null && _A() > Vn && (A.flags |= 128, l = !0, J0(t, !1), A.lanes = 4194304);
          }
        else {
          if (!l)
            if (a = $l(n), a !== null) {
              if (A.flags |= 128, l = !0, a = a.updateQueue, A.updateQueue = a, gn(A, a), J0(t, !0), t.tail === null && t.tailMode !== "collapsed" && t.tailMode !== "visible" && !n.alternate && !oa)
                return Za(A), null;
            } else
              2 * _A() - t.renderingStartTime > Vn && e !== 536870912 && (A.flags |= 128, l = !0, J0(t, !1), A.lanes = 4194304);
          t.isBackwards ? (n.sibling = A.child, A.child = n) : (a = t.last, a !== null ? a.sibling = n : A.child = n, t.last = n);
        }
        if (t.tail !== null) {
          a = t.tail;
          a: {
            for (e = a; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break a;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return t.rendering = a, t.tail = a.sibling, t.renderingStartTime = _A(), a.sibling = null, n = lA.current, n = l ? n & 1 | 2 : n & 1, t.tailMode === "visible" || t.tailMode === "collapsed" || !e || oa ? Q0(A, n) : (e = n, La(tA, A), La(lA, e), rA === null && (rA = A)), oa && ge(A, t.treeForkCount), a;
        }
        return Za(A), null;
      case 22:
      case 23:
        return VA(A), I1(), t = A.memoizedState !== null, a !== null ? a.memoizedState !== null !== t && (A.flags |= 8192) : t && (A.flags |= 8192), t ? (e & 536870912) !== 0 && (A.flags & 128) === 0 && (Za(A), A.subtreeFlags & 6 && (A.flags |= 8192)) : Za(A), e = A.updateQueue, e !== null && gn(A, e.retryQueue), e = null, a !== null && a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), t = null, A.memoizedState !== null && A.memoizedState.cachePool !== null && (t = A.memoizedState.cachePool.pool), t !== e && (A.flags |= 2048), a !== null && aA(ct), null;
      case 24:
        return e = null, a !== null && (e = a.memoizedState.cache), A.memoizedState.cache !== e && (A.flags |= 2048), Fe(Qa), Za(A), null;
      case 25:
        return null;
      case 30:
        return A.flags |= 33554432, Za(A), null;
    }
    throw Error(o(156, A.tag));
  }
  function u7(a, A) {
    switch (E1(A), A.tag) {
      case 1:
        return a = A.flags, a & 65536 ? (A.flags = a & -65537 | 128, A) : null;
      case 3:
        return Fe(Qa), Vt(), a = A.flags, (a & 65536) !== 0 && (a & 128) === 0 ? (A.flags = a & -65537 | 128, A) : null;
      case 26:
      case 27:
      case 5:
        return vl(A), null;
      case 31:
        if (A.memoizedState !== null) {
          if (VA(A), A.alternate === null)
            throw Error(o(340));
          rt();
        }
        return a = A.flags, a & 65536 ? (A.flags = a & -65537 | 128, A) : null;
      case 13:
        if (VA(A), a = A.memoizedState, a !== null && a.dehydrated !== null) {
          if (A.alternate === null)
            throw Error(o(340));
          rt();
        }
        return a = A.flags, a & 65536 ? (A.flags = a & -65537 | 128, A) : null;
      case 19:
        return J1(A), a = A.flags, a & 65536 ? (A.flags = a & -65537 | 128, a = A.memoizedState, a !== null && (a.rendering = null, a.tail = null), A.flags |= 4, A) : null;
      case 4:
        return Vt(), null;
      case 10:
        return Fe(A.type), null;
      case 22:
      case 23:
        return VA(A), I1(), a !== null && aA(ct), a = A.flags, a & 65536 ? (A.flags = a & -65537 | 128, A) : null;
      case 24:
        return Fe(Qa), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function kr(a, A) {
    switch (E1(A), A.tag) {
      case 3:
        Fe(Qa), Vt();
        break;
      case 26:
      case 27:
      case 5:
        vl(A);
        break;
      case 4:
        Vt();
        break;
      case 31:
        A.memoizedState !== null && VA(A);
        break;
      case 13:
        VA(A);
        break;
      case 19:
        J1(A);
        break;
      case 10:
        Fe(A.type);
        break;
      case 22:
      case 23:
        VA(A), I1(), a !== null && aA(ct);
        break;
      case 24:
        Fe(Qa);
    }
  }
  function G0(a, A) {
    try {
      var e = A.updateQueue, t = e !== null ? e.lastEffect : null;
      if (t !== null) {
        var l = t.next;
        e = l;
        do {
          if ((e.tag & a) === a) {
            t = void 0;
            var n = e.create, i = e.inst;
            t = n(), i.destroy = t;
          }
          e = e.next;
        } while (e !== l);
      }
    } catch (s) {
      qa(A, A.return, s);
    }
  }
  function Oe(a, A, e) {
    try {
      var t = A.updateQueue, l = t !== null ? t.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        t = n;
        do {
          if ((t.tag & a) === a) {
            var i = t.inst, s = i.destroy;
            if (s !== void 0) {
              i.destroy = void 0, l = A;
              var u = e, m = s;
              try {
                m();
              } catch (k) {
                qa(
                  l,
                  u,
                  k
                );
              }
            }
          }
          t = t.next;
        } while (t !== n);
      }
    } catch (k) {
      qa(A, A.return, k);
    }
  }
  function _r(a) {
    var A = a.updateQueue;
    if (A !== null) {
      var e = a.stateNode;
      try {
        d3(A, e);
      } catch (t) {
        qa(a, a.return, t);
      }
    }
  }
  function yr(a, A, e) {
    e.props = bt(
      a.type,
      a.memoizedProps
    ), e.state = a.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (t) {
      qa(a, A, t);
    }
  }
  function ae(a, A) {
    try {
      var e = a.ref;
      if (e !== null) {
        switch (a.tag) {
          case 26:
          case 27:
          case 5:
            var t = a.stateNode;
            break;
          case 30:
            var l = a.stateNode, n = pe(a.memoizedProps, l);
            (l.ref === null || l.ref.name !== n) && (l.ref = z5(n)), t = l.ref;
            break;
          case 7:
            if (a.stateNode === null) {
              var i = new jA(a);
              h(
                a.child,
                !1,
                $7,
                i,
                void 0,
                void 0
              ), a.stateNode = i;
            }
            t = a.stateNode;
            break;
          default:
            t = a.stateNode;
        }
        typeof e == "function" ? a.refCleanup = e(t) : e.current = t;
      }
    } catch (s) {
      qa(a, A, s);
    }
  }
  function nA(a, A) {
    var e = a.ref, t = a.refCleanup;
    if (e !== null)
      if (typeof t == "function")
        try {
          t();
        } catch (l) {
          qa(a, A, l);
        } finally {
          a.refCleanup = null, a = a.alternate, a != null && (a.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (l) {
          qa(a, A, l);
        }
      else e.current = null;
  }
  function mn(a, A) {
    if ((a.tag === 5 || a.tag === 27 || a.tag === 6) && a.alternate === null && A !== null)
      for (var e = 0; e < A.length; e++)
        Z5(
          a.stateNode,
          A[e]
        );
  }
  function Sr(a) {
    for (var A = a.return; A !== null && (Ti(A) && Z5(a.stateNode, A.stateNode), !Ni(A)); )
      A = A.return;
  }
  function Y0(a) {
    for (var A = a.return; A !== null && (Ti(A) && a8(a.stateNode, A.stateNode), !Ni(A)); )
      A = A.return;
  }
  function Ni(a) {
    return a.tag === 5 || a.tag === 3 || a.tag === 27;
  }
  function Ti(a) {
    return a && a.tag === 7 && a.stateNode !== null;
  }
  function Vi(a) {
    var A = a.type, e = a.memoizedProps, t = a.stateNode;
    try {
      a: switch (A) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && t.focus();
          break a;
        case "img":
          e.src ? t.src = e.src : e.srcSet && (t.srcset = e.srcSet);
      }
    } catch (l) {
      qa(a, a.return, l);
    }
  }
  function qi(a, A, e) {
    try {
      var t = a.stateNode;
      R7(t, a.type, e, A), t[gA] = A;
    } catch (l) {
      qa(a, a.return, l);
    }
  }
  function Nr(a) {
    return a.tag === 5 || a.tag === 3 || a.tag === 26 || a.tag === 27 && Pe(a.type) || a.tag === 4;
  }
  function Xi(a) {
    a: for (; ; ) {
      for (; a.sibling === null; ) {
        if (a.return === null || Nr(a.return)) return null;
        a = a.return;
      }
      for (a.sibling.return = a.return, a = a.sibling; a.tag !== 5 && a.tag !== 6 && a.tag !== 18; ) {
        if (a.tag === 27 && Pe(a.type) || a.flags & 2 || a.child === null || a.tag === 4) continue a;
        a.child.return = a, a = a.child;
      }
      if (!(a.flags & 2)) return a.stateNode;
    }
  }
  function zi(a, A, e, t) {
    var l = a.tag;
    if (l === 5 || l === 6)
      l = a.stateNode, A ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(l, A) : (A = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, A.appendChild(l), e = e._reactRootContainer, e != null || A.onclick !== null || (A.onclick = YA)), mn(a, t), ka = !0;
    else if (l !== 4 && (l === 27 && (mn(a, t), t = null, Pe(a.type) && (e = a.stateNode, A = null)), a = a.child, a !== null))
      for (zi(
        a,
        A,
        e,
        t
      ), a = a.sibling; a !== null; )
        zi(
          a,
          A,
          e,
          t
        ), a = a.sibling;
  }
  function Fn(a, A, e, t) {
    var l = a.tag;
    if (l === 5 || l === 6)
      l = a.stateNode, A ? e.insertBefore(l, A) : e.appendChild(l), mn(a, t), ka = !0;
    else if (l !== 4 && (l === 27 && (mn(a, t), t = null, Pe(a.type) && (e = a.stateNode)), a = a.child, a !== null))
      for (Fn(
        a,
        A,
        e,
        t
      ), a = a.sibling; a !== null; )
        Fn(
          a,
          A,
          e,
          t
        ), a = a.sibling;
  }
  function Tr(a) {
    var A = a.stateNode, e = a.memoizedProps;
    try {
      for (var t = a.type, l = A.attributes; l.length; )
        A.removeAttributeNode(l[0]);
      iA(A, t, e), A[AA] = a, A[gA] = e;
    } catch (n) {
      qa(a, a.return, n);
    }
  }
  var bn = !1, qA = null;
  function Vr(a) {
    (a.tag === 30 || (a.subtreeFlags & 33554432) !== 0) && (bn = !0);
  }
  var Ae = null;
  function qr() {
    var a = Ae;
    return Ae = null, a;
  }
  var FA = 0;
  function Yt(a, A, e, t, l) {
    return FA = 0, Xr(
      a.child,
      A,
      e,
      t,
      l
    );
  }
  function Xr(a, A, e, t, l) {
    for (var n = !1; a !== null; ) {
      if (a.tag === 5) {
        var i = a.stateNode;
        if (t !== null) {
          var s = cs(i);
          t.push(s), s.view && (n = !0);
        } else
          n || cs(i).view && (n = !0);
        bn = !0, q5(
          i,
          FA === 0 ? A : A + "_" + FA,
          e
        ), FA++;
      } else (a.tag !== 22 || a.memoizedState === null) && (a.tag === 30 && l || Xr(
        a.child,
        A,
        e,
        t,
        l
      ) && (n = !0));
      a = a.sibling;
    }
    return n;
  }
  function ee(a, A) {
    for (; a !== null; )
      a.tag === 5 ? X5(a.stateNode, a.memoizedProps) : (a.tag !== 22 || a.memoizedState === null) && (a.tag === 30 && A || ee(
        a.child,
        A
      )), a = a.sibling;
  }
  function vn(a) {
    if ((a.subtreeFlags & 18874368) !== 0)
      for (a = a.child; a !== null; ) {
        if ((a.tag !== 22 || a.memoizedState === null) && (vn(a), a.tag === 30 && (a.flags & 18874368) !== 0 && a.stateNode.paired)) {
          var A = a.memoizedProps;
          if (A.name == null || A.name === "auto")
            throw Error(o(544));
          var e = A.name;
          A = ce(A.default, A.share), A !== "none" && (Yt(
            a,
            e,
            A,
            null,
            !1
          ) || ee(a.child, !1));
        }
        a = a.sibling;
      }
  }
  function Di(a, A) {
    if (a.tag === 30) {
      var e = a.stateNode, t = a.memoizedProps, l = pe(t, e), n = ce(
        t.default,
        e.paired ? t.share : t.enter
      );
      n !== "none" ? Yt(a, l, n, null, !1) ? (vn(a), e.paired || A || n0(a, t.onEnter)) : ee(a.child, !1) : vn(a);
    } else if ((a.subtreeFlags & 33554432) !== 0)
      for (a = a.child; a !== null; )
        Di(a, A), a = a.sibling;
    else vn(a);
  }
  function ji(a) {
    if (qA !== null && qA.size !== 0) {
      var A = qA;
      if ((a.subtreeFlags & 18874368) !== 0)
        for (a = a.child; a !== null; ) {
          if (a.tag !== 22 || a.memoizedState === null) {
            if (a.tag === 30 && (a.flags & 18874368) !== 0) {
              var e = a.memoizedProps, t = e.name;
              if (t != null && t !== "auto") {
                var l = A.get(t);
                if (l !== void 0) {
                  var n = ce(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Yt(
                    a,
                    t,
                    n,
                    null,
                    !1
                  ) ? (n = a.stateNode, l.paired = n, n.paired = l, n0(a, e.onShare)) : ee(a.child, !1)), A.delete(t), A.size === 0) break;
                }
              }
            }
            ji(a);
          }
          a = a.sibling;
        }
    }
  }
  function Ei(a) {
    if (a.tag === 30) {
      var A = a.memoizedProps, e = pe(A, a.stateNode), t = qA !== null ? qA.get(e) : void 0, l = ce(
        A.default,
        t !== void 0 ? A.share : A.exit
      );
      l !== "none" && (Yt(a, e, l, null, !1) ? t !== void 0 ? (l = a.stateNode, t.paired = l, l.paired = t, qA.delete(e), n0(a, A.onShare)) : n0(a, A.onExit) : ee(a.child, !1)), qA !== null && ji(a);
    } else if ((a.subtreeFlags & 33554432) !== 0)
      for (a = a.child; a !== null; )
        Ei(a), a = a.sibling;
    else
      qA !== null && ji(a);
  }
  function zr(a) {
    for (a = a.child; a !== null; ) {
      if (a.tag === 30) {
        var A = a.memoizedProps, e = pe(A, a.stateNode);
        A = ce(A.default, A.update), a.flags &= -5, A !== "none" && Yt(
          a,
          e,
          A,
          a.memoizedState = [],
          !1
        );
      } else
        (a.subtreeFlags & 33554432) !== 0 && zr(a);
      a = a.sibling;
    }
  }
  function Li(a) {
    if ((a.subtreeFlags & 18874368) !== 0)
      for (a = a.child; a !== null; ) {
        if (a.tag !== 22 || a.memoizedState === null) {
          if (a.tag === 30 && (a.flags & 18874368) !== 0) {
            var A = a.stateNode;
            A.paired !== null && (A.paired = null, ee(a.child, !1));
          }
          Li(a);
        }
        a = a.sibling;
      }
  }
  function hn(a) {
    if (a.tag === 30)
      a.stateNode.paired = null, ee(a.child, !1), Li(a);
    else if ((a.subtreeFlags & 33554432) !== 0)
      for (a = a.child; a !== null; )
        hn(a), a = a.sibling;
    else Li(a);
  }
  function Dr(a) {
    for (a = a.child; a !== null; )
      a.tag === 30 ? ee(a.child, !1) : (a.subtreeFlags & 33554432) !== 0 && Dr(a), a = a.sibling;
  }
  function Ri(a, A, e, t, l, n, i) {
    for (var s = !1; A !== null; ) {
      if (A.tag === 5) {
        var u = A.stateNode;
        if (n !== null && FA < n.length) {
          var m = n[FA], k = cs(u);
          (m.view || k.view) && (s = !0);
          var S;
          if (S = (a.flags & 4) === 0)
            if (k.clip) S = !0;
            else {
              S = m.rect;
              var f = k.rect;
              S = S.y !== f.y || S.x !== f.x || S.height !== f.height || S.width !== f.width;
            }
          S && (a.flags |= 4), k.abs ? k = !m.abs : (m = m.rect, k = k.rect, k = m.height !== k.height || m.width !== k.width), k && (a.flags |= 32);
        } else a.flags |= 32;
        (a.flags & 4) !== 0 && q5(
          u,
          FA === 0 ? e : e + "_" + FA,
          l
        ), s && (a.flags & 4) !== 0 || (Ae === null && (Ae = []), Ae.push(
          u,
          FA === 0 ? t : t + "_" + FA,
          A.memoizedProps
        )), FA++;
      } else (A.tag !== 22 || A.memoizedState === null) && (A.tag === 30 && i ? a.flags |= A.flags & 32 : Ri(
        a,
        A.child,
        e,
        t,
        l,
        n,
        i
      ) && (s = !0));
      A = A.sibling;
    }
    return s;
  }
  function jr(a, A) {
    for (a = a.child; a !== null; ) {
      if (a.tag === 30) {
        var e = a.memoizedProps, t = a.stateNode, l = pe(e, t), n = ce(e.default, e.update), i;
        i = a.memoizedState, a.memoizedState = null, t = a;
        var s = a.child;
        FA = 0, l = Ri(
          t,
          s,
          l,
          l,
          n,
          i,
          !1
        ), (a.flags & 4) !== 0 && l && n0(a, e.onUpdate);
      } else
        (a.subtreeFlags & 33554432) !== 0 && jr(a);
      a = a.sibling;
    }
  }
  var Ya = !1, Na = !1, te = !1, Zi = !1, Er = typeof WeakSet == "function" ? WeakSet : Set, wa = null, le = !1, w0 = !1, kn = !1, Ci = !1;
  function o7(a, A, e) {
    if (a = a.containerInfo, rs = g0, a = C6(a), y1(a)) {
      if ("selectionStart" in a)
        var t = {
          start: a.selectionStart,
          end: a.selectionEnd
        };
      else
        a: {
          t = (t = a.ownerDocument) && t.defaultView || window;
          var l = t.getSelection && t.getSelection();
          if (l && l.rangeCount !== 0) {
            t = l.anchorNode;
            var n = l.anchorOffset, i = l.focusNode;
            l = l.focusOffset;
            try {
              t.nodeType, i.nodeType;
            } catch {
              t = null;
              break a;
            }
            var s = 0, u = -1, m = -1, k = 0, S = 0, f = a, v = null;
            A: for (; ; ) {
              for (var L; f !== t || n !== 0 && f.nodeType !== 3 || (u = s + n), f !== i || l !== 0 && f.nodeType !== 3 || (m = s + l), f.nodeType === 3 && (s += f.nodeValue.length), (L = f.firstChild) !== null; )
                v = f, f = L;
              for (; ; ) {
                if (f === a) break A;
                if (v === t && ++k === n && (u = s), v === i && ++S === l && (m = s), (L = f.nextSibling) !== null) break;
                f = v, v = f.parentNode;
              }
              f = L;
            }
            t = u === -1 || m === -1 ? null : { start: u, end: m };
          } else t = null;
        }
      t = t || { start: 0, end: 0 };
    } else t = null;
    for (us = { focusedElem: a, selectionRange: t }, g0 = !1, e = (e & 335544064) === e, wa = A, A = e ? 9270 : 1024; wa !== null; ) {
      if (a = wa, e && (t = a.deletions, t !== null))
        for (n = 0; n < t.length; n++)
          e && Ei(t[n]);
      if (a.alternate === null && (a.flags & 2) !== 0)
        e && Vr(a), _n(e);
      else {
        if (a.tag === 22) {
          if (t = a.alternate, a.memoizedState !== null) {
            t !== null && t.memoizedState === null && e && Ei(t), _n(e);
            continue;
          } else if (t !== null && t.memoizedState !== null) {
            e && Vr(a), _n(e);
            continue;
          }
        }
        t = a.child, (a.subtreeFlags & A) !== 0 && t !== null ? (t.return = a, wa = t) : (e && zr(a), _n(e));
      }
    }
    qA = null;
  }
  function _n(a) {
    for (; wa !== null; ) {
      var A = wa, e = a, t = A.alternate, l = A.flags;
      switch (A.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((l & 1024) !== 0 && t !== null) {
            e = void 0, l = t.memoizedProps, t = t.memoizedState;
            var n = A.stateNode;
            try {
              var i = bt(
                A.type,
                l
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                t
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (s) {
              qa(A, A.return, s);
            }
          }
          break;
        case 3:
          if ((l & 1024) !== 0) {
            if (t = A.stateNode.containerInfo, e = t.nodeType, e === 9)
              ms(t);
            else if (e === 1)
              switch (t.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ms(t);
                  break;
                default:
                  t.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          e && t !== null && (e = pe(
            t.memoizedProps,
            t.stateNode
          ), l = A.memoizedProps, l = ce(l.default, l.update), l !== "none" && Yt(
            t,
            e,
            l,
            t.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((l & 1024) !== 0) throw Error(o(163));
      }
      if (t = A.sibling, t !== null) {
        t.return = A.return, wa = t;
        break;
      }
      wa = A.return;
    }
  }
  function Lr(a, A, e) {
    var t = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ne(a, e), t & 4 && G0(5, e);
        break;
      case 1:
        if (ne(a, e), t & 4)
          if (a = e.stateNode, A === null)
            try {
              a.componentDidMount();
            } catch (i) {
              qa(e, e.return, i);
            }
          else {
            var l = bt(
              e.type,
              A.memoizedProps
            );
            A = A.memoizedState;
            try {
              a.componentDidUpdate(
                l,
                A,
                a.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              qa(
                e,
                e.return,
                i
              );
            }
          }
        t & 64 && _r(e), t & 512 && ae(e, e.return);
        break;
      case 3:
        if (ne(a, e), t & 64 && (a = e.updateQueue, a !== null)) {
          if (A = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                A = e.child.stateNode;
                break;
              case 1:
                A = e.child.stateNode;
            }
          try {
            d3(a, A);
          } catch (i) {
            qa(e, e.return, i);
          }
        }
        break;
      case 27:
        A === null && t & 4 && Tr(e);
      case 26:
      case 5:
        ne(a, e), A === null && t & 4 && Vi(e), t & 512 && ae(e, e.return);
        break;
      case 12:
        ne(a, e);
        break;
      case 31:
        ne(a, e), t & 4 && Ur(a, e);
        break;
      case 13:
        ne(a, e), t & 4 && xr(a, e), t & 64 && (a = e.memoizedState, a !== null && (a = a.dehydrated, a !== null && (e = _7.bind(
          null,
          e
        ), t8(a, e))));
        break;
      case 22:
        if (t = e.memoizedState !== null || Ya, !t) {
          var n = A !== null && A.memoizedState !== null || Na;
          A = Ya, l = Na, Ya = t, (Na = n) && !l ? (t = 2, (e.subtreeFlags & 8772) !== 0 && (t |= 1), HA(
            a,
            e,
            t
          )) : ne(a, e), Ya = A, Na = l;
        }
        break;
      case 30:
        ne(a, e), t & 512 && ae(e, e.return);
        break;
      case 7:
        t & 512 && ae(e, e.return);
      default:
        ne(a, e);
    }
  }
  function Ui(a, A) {
    for (a = a.child; a !== null; )
      Rr(a, A), a = a.sibling;
  }
  function Rr(a, A) {
    switch (a.tag) {
      case 5:
      case 26:
        try {
          var e = a.stateNode;
          if (A) {
            var t = e.style;
            typeof t.setProperty == "function" ? t.setProperty("display", "none", "important") : t.display = "none";
          } else {
            var l = a.stateNode, n = a.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            l.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (u) {
          qa(a, a.return, u);
        }
        xi(a, A);
        break;
      case 6:
        try {
          a.stateNode.nodeValue = A ? "" : a.memoizedProps, ka = !0;
        } catch (u) {
          qa(a, a.return, u);
        }
        break;
      case 18:
        try {
          var s = a.stateNode;
          A ? V5(s, !0) : V5(a.stateNode, !1);
        } catch (u) {
          qa(a, a.return, u);
        }
        break;
      case 22:
      case 23:
        a.memoizedState === null && Ui(a, A);
        break;
      default:
        Ui(a, A);
    }
  }
  function xi(a, A) {
    if (a.subtreeFlags & 67108864)
      for (a = a.child; a !== null; ) {
        a: {
          var e = a, t = A;
          switch (e.tag) {
            case 4:
              Rr(e, t);
              break a;
            case 22:
              e.memoizedState === null && xi(e, t);
              break a;
            default:
              xi(e, t);
          }
        }
        a = a.sibling;
      }
  }
  function Zr(a) {
    var A = a.alternate;
    A !== null && (a.alternate = null, Zr(A)), a.child = null, a.deletions = null, a.sibling = null, a.tag === 5 && (A = a.stateNode, A !== null && Tl(A)), a.stateNode = null, a.return = null, a.dependencies = null, a.memoizedProps = null, a.memoizedState = null, a.pendingProps = null, a.stateNode = null, a.updateQueue = null;
  }
  var Ca = null, bA = !1;
  function QA(a, A, e) {
    for (e = e.child; e !== null; )
      Cr(a, A, e), e = e.sibling;
  }
  function Cr(a, A, e) {
    if (yA && typeof yA.onCommitFiberUnmount == "function")
      try {
        yA.onCommitFiberUnmount(k0, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        Na || nA(e, A), QA(
          a,
          A,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !Na && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        Na || nA(e, A), Y0(e);
        var t = Ca, l = bA;
        Pe(e.type) && (Ca = e.stateNode, bA = !1), QA(
          a,
          A,
          e
        ), O5(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Ca = t, bA = l;
        break;
      case 5:
        Na || nA(e, A), Y0(e);
      case 6:
        if (e.tag === 6 && Y0(e), t = Ca, l = bA, Ca = null, QA(
          a,
          A,
          e
        ), Ca = t, bA = l, Ca !== null)
          if (bA)
            try {
              (Ca.nodeType === 9 ? Ca.body : Ca.nodeName === "HTML" ? Ca.ownerDocument.body : Ca).removeChild(e.stateNode), ka = !0;
            } catch (n) {
              qa(
                e,
                A,
                n
              );
            }
          else
            try {
              Ca.removeChild(e.stateNode), ka = !0;
            } catch (n) {
              qa(
                e,
                A,
                n
              );
            }
        break;
      case 18:
        Ca !== null && (bA ? (a = Ca, T5(
          a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a,
          e.stateNode
        ), m0(a)) : T5(Ca, e.stateNode));
        break;
      case 4:
        t = Ca, l = bA, Ca = e.stateNode.containerInfo, bA = !0, QA(
          a,
          A,
          e
        ), Ca = t, bA = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Oe(2, e, A), Na || Oe(4, e, A), QA(
          a,
          A,
          e
        );
        break;
      case 1:
        Na || (nA(e, A), t = e.stateNode, typeof t.componentWillUnmount == "function" && yr(
          e,
          A,
          t
        )), QA(
          a,
          A,
          e
        );
        break;
      case 21:
        QA(
          a,
          A,
          e
        );
        break;
      case 22:
        Na = (t = Na) || e.memoizedState !== null, QA(
          a,
          A,
          e
        ), Na = t;
        break;
      case 30:
        nA(e, A), QA(
          a,
          A,
          e
        );
        break;
      case 7:
        Na || nA(e, A), QA(
          a,
          A,
          e
        );
        break;
      default:
        QA(
          a,
          A,
          e
        );
    }
  }
  function Ur(a, A) {
    if (A.memoizedState === null && (a = A.alternate, a !== null && (a = a.memoizedState, a !== null))) {
      a = a.dehydrated;
      try {
        m0(a);
      } catch (e) {
        qa(A, A.return, e);
      }
    }
  }
  function xr(a, A) {
    if (A.memoizedState === null && (a = A.alternate, a !== null && (a = a.memoizedState, a !== null && (a = a.dehydrated, a !== null))))
      try {
        m0(a);
      } catch (e) {
        qa(A, A.return, e);
      }
  }
  function d7(a) {
    switch (a.tag) {
      case 31:
      case 13:
      case 19:
        var A = a.stateNode;
        return A === null && (A = a.stateNode = new Er()), A;
      case 22:
        return a = a.stateNode, A = a._retryCache, A === null && (A = a._retryCache = new Er()), A;
      default:
        throw Error(o(435, a.tag));
    }
  }
  function yn(a, A) {
    var e = d7(a);
    A.forEach(function(t) {
      if (!e.has(t)) {
        e.add(t);
        var l = y7.bind(null, a, t);
        t.then(l, l);
      }
    });
  }
  function pA(a, A, e) {
    var t = A.deletions;
    if (t !== null)
      for (var l = 0; l < t.length; l++) {
        var n = t[l], i = a, s = A, u = s;
        a: for (; u !== null; ) {
          switch (u.tag) {
            case 27:
              if (Pe(u.type)) {
                Ca = u.stateNode, bA = !1;
                break a;
              }
              break;
            case 5:
              Ca = u.stateNode, bA = !1;
              break a;
            case 3:
            case 4:
              Ca = u.stateNode.containerInfo, bA = !0;
              break a;
          }
          u = u.return;
        }
        if (Ca === null) throw Error(o(160));
        Cr(i, s, n), Ca = null, bA = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (A.subtreeFlags & 13886)
      for (A = A.child; A !== null; )
        Br(A, a, e), A = A.sibling;
  }
  var KA = null;
  function Br(a, A, e) {
    var t = a.alternate, l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (l & 4 && (t = a.updateQueue, t = t !== null ? t.events : null, t !== null))
          for (var n = 0; n < t.length; n++) {
            var i = t[n];
            i.ref.impl = i.nextImpl;
          }
        pA(A, a, e), cA(a), l & 4 && (Oe(3, a, a.return), G0(3, a), Oe(5, a, a.return));
        break;
      case 1:
        pA(A, a, e), cA(a), l & 512 && (Na || t === null || nA(t, t.return)), l & 64 && Ya && (a = a.updateQueue, a !== null && (A = a.callbacks, A !== null && (e = a.shared.hiddenCallbacks, a.shared.hiddenCallbacks = e === null ? A : e.concat(A))));
        break;
      case 26:
        if (n = KA, pA(A, a, e), cA(a), l & 512 && (Na || t === null || nA(t, t.return)), l & 4)
          if (l = t !== null ? t.memoizedState : null, e = a.memoizedState, t === null)
            if (e === null)
              if (a.stateNode === null)
                if (Ya)
                  a.stateNode = y5(
                    a.type,
                    a.memoizedProps,
                    A.containerInfo,
                    a
                  );
                else {
                  a: {
                    A = a.type, e = a.memoizedProps, l = n.ownerDocument || n;
                    A: switch (A) {
                      case "title":
                        t = l.getElementsByTagName("title")[0], (!t || t[S0] || t[AA] || t.namespaceURI === "http://www.w3.org/2000/svg" || t.hasAttribute("itemprop")) && (t = l.createElement(A), l.head.insertBefore(
                          t,
                          l.querySelector("head > title")
                        )), iA(t, A, e), t[AA] = a, Ja(t), A = t;
                        break a;
                      case "link":
                        if (n = I5(
                          "link",
                          "href",
                          l
                        ).get(A + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (t = n[i], t.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && t.getAttribute("rel") === (e.rel == null ? null : e.rel) && t.getAttribute("title") === (e.title == null ? null : e.title) && t.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break A;
                            }
                        }
                        t = l.createElement(A), iA(t, A, e), l.head.appendChild(t);
                        break;
                      case "meta":
                        if (n = I5(
                          "meta",
                          "content",
                          l
                        ).get(A + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (t = n[i], t.getAttribute("content") === (e.content == null ? null : "" + e.content) && t.getAttribute("name") === (e.name == null ? null : e.name) && t.getAttribute("property") === (e.property == null ? null : e.property) && t.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && t.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break A;
                            }
                        }
                        t = l.createElement(A), iA(t, A, e), l.head.appendChild(t);
                        break;
                      default:
                        throw Error(o(468, A));
                    }
                    t[AA] = a, Ja(t), A = t;
                  }
                  a.stateNode = A;
                }
              else
                Ya || ys(n, a.type, a.stateNode);
            else
              a.stateNode = H5(
                n,
                e,
                a.memoizedProps
              );
          else
            l !== e ? (l === null ? (A = t.stateNode, A === null || Na || A.parentNode.removeChild(A)) : l.count--, e === null ? Ya || ys(n, a.type, a.stateNode) : H5(n, e, a.memoizedProps)) : e === null && a.stateNode !== null && qi(
              a,
              a.memoizedProps,
              t.memoizedProps
            );
        break;
      case 27:
        pA(A, a, e), cA(a), l & 512 && (Na || t === null || nA(t, t.return)), t !== null && l & 4 && qi(
          a,
          a.memoizedProps,
          t.memoizedProps
        );
        break;
      case 5:
        if (n = te, te = !1, pA(A, a, e), te = n, cA(a), l & 512 && (Na || t === null || nA(t, t.return)), a.flags & 32) {
          A = a.stateNode;
          try {
            Et(A, ""), ka = !0;
          } catch (k) {
            qa(a, a.return, k);
          }
        }
        l & 4 && a.stateNode != null && (A = a.memoizedProps, qi(
          a,
          A,
          t !== null ? t.memoizedProps : A
        )), l & 1024 && (Zi = !0);
        break;
      case 6:
        if (pA(A, a, e), cA(a), l & 4) {
          if (a.stateNode === null)
            throw Error(o(162));
          A = a.memoizedProps, e = a.stateNode;
          try {
            e.nodeValue = A, ka = !0;
          } catch (k) {
            qa(a, a.return, k);
          }
        }
        break;
      case 3:
        if (ka = !1, Un = null, n = KA, KA = sl(A.containerInfo), pA(A, a, e), KA = n, cA(a), l & 4 && t !== null && t.memoizedState.isDehydrated)
          try {
            m0(A.containerInfo);
          } catch (k) {
            qa(a, a.return, k);
          }
        Zi && (Zi = !1, Or(a)), ka = !1;
        break;
      case 4:
        l = te, te = Ya, t = s6(), n = KA, KA = sl(
          a.stateNode.containerInfo
        ), pA(A, a, e), cA(a), KA = n, ka && w0 && (kn = !0), ka = t, te = l;
        break;
      case 12:
        pA(A, a, e), cA(a);
        break;
      case 31:
        pA(A, a, e), cA(a), l & 4 && (A = a.updateQueue, A !== null && (a.updateQueue = null, yn(a, A)));
        break;
      case 13:
        pA(A, a, e), cA(a), a.child.flags & 8192 && a.memoizedState !== null != (t !== null && t.memoizedState !== null) && (Tn = _A()), l & 4 && (A = a.updateQueue, A !== null && (a.updateQueue = null, yn(a, A)));
        break;
      case 22:
        n = a.memoizedState !== null, i = t !== null && t.memoizedState !== null;
        var s = Ya, u = Na, m = te;
        Ya = s || n, te = m || n, Na = u || i, pA(A, a, e), Na = u, te = m, Ya = s, cA(a), l & 8192 && (A = a.stateNode, A._visibility = n ? A._visibility & -2 : A._visibility | 1, !n || t === null || i || Ya || Na || (A = i || Na, e = Ya, t = Na, Ya = n || Ya, Na = A, Me(a, 2), Ya = e, Na = t), !n && te || Ui(a, n)), l & 4 && (A = a.updateQueue, A !== null && (e = A.retryQueue, e !== null && (A.retryQueue = null, yn(a, e))));
        break;
      case 19:
        pA(A, a, e), cA(a), l & 4 && (A = a.updateQueue, A !== null && (a.updateQueue = null, yn(a, A)));
        break;
      case 30:
        l & 512 && (Na || t === null || nA(t, t.return)), l = s6(), n = w0, i = (e & 335544064) === e, s = a.memoizedProps, w0 = i && ce(
          s.default,
          s.update
        ) !== "none", pA(A, a, e), cA(a), i && t !== null && ka && (a.flags |= 4), w0 = n, ka = l;
        break;
      case 21:
        break;
      case 7:
        l & 512 && (Na || t === null || nA(t, t.return)), t && t.stateNode !== null && (t.stateNode._fragmentFiber = a);
      default:
        pA(A, a, e), cA(a);
    }
  }
  function cA(a) {
    var A = a.flags;
    if (A & 2) {
      try {
        for (var e, t = a.return; t !== null; ) {
          if (Nr(t)) {
            e = t;
            break;
          }
          t = t.return;
        }
        t = null;
        for (var l = a.return; l !== null; ) {
          if (Ti(l)) {
            var n = l.stateNode;
            t === null ? t = [n] : t.push(n);
          }
          if (Ni(l)) break;
          l = l.return;
        }
        var i = t;
        if (e == null) throw Error(o(160));
        switch (e.tag) {
          case 27:
            var s = e.stateNode, u = Xi(a);
            Fn(
              a,
              u,
              s,
              i
            );
            break;
          case 5:
            var m = e.stateNode;
            e.flags & 32 && (Et(m, ""), e.flags &= -33);
            var k = Xi(a);
            Fn(
              a,
              k,
              m,
              i
            );
            break;
          case 3:
          case 4:
            var S = e.stateNode.containerInfo, f = Xi(a);
            zi(
              a,
              f,
              S,
              i
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (v) {
        qa(a, a.return, v);
      }
      a.flags &= -3;
    }
    A & 4096 && (a.flags &= -4097);
  }
  function Or(a) {
    if (a.subtreeFlags & 1024)
      for (a = a.child; a !== null; ) {
        var A = a;
        Or(A), A.tag === 5 && A.flags & 1024 && (A = A.stateNode, g0 = !0, A.reset(), g0 = !1), a = a.sibling;
      }
  }
  function wt(a, A) {
    if (A.subtreeFlags & 9270)
      for (A = A.child; A !== null; )
        Mr(A, a), A = A.sibling;
    else jr(A);
  }
  function Mr(a, A) {
    var e = a.alternate;
    if (e === null) Di(a, !1);
    else
      switch (a.tag) {
        case 3:
          if (Ci = le = !1, qr(), wt(A, a), !le && !kn) {
            if (a = Ae, a !== null)
              for (var t = 0; t < a.length; t += 3) {
                e = a[t];
                var l = a[t + 1];
                X5(e, a[t + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + l + ")"
                  }
                );
              }
            a = A.containerInfo, a = a.nodeType === 9 ? a.documentElement : a.ownerDocument.documentElement, a !== null && a.style.viewTransitionName === "" && (a.style.viewTransitionName = "none", a.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), a.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Ci = !0;
          }
          Ae = null;
          break;
        case 5:
          wt(A, a);
          break;
        case 4:
          t = le, le = !1, wt(A, a), le && (kn = !0), le = t;
          break;
        case 22:
          a.memoizedState === null && (e.memoizedState !== null ? Di(a, !1) : wt(A, a));
          break;
        case 30:
          t = le, l = qr(), le = !1, wt(A, a), le && (a.flags |= 4);
          var n = a.memoizedProps, i = a.stateNode;
          A = pe(n, i), i = pe(e.memoizedProps, i);
          var s = ce(n.default, n.update);
          s === "none" ? A = !1 : (n = e.memoizedState, e.memoizedState = null, e = a.child, FA = 0, A = Ri(
            a,
            e,
            A,
            i,
            s,
            n,
            !0
          ), FA !== (n === null ? 0 : n.length) && (a.flags |= 32)), (a.flags & 4) !== 0 && A ? (n0(
            a,
            a.memoizedProps.onUpdate
          ), Ae = l) : l !== null && (l.push.apply(l, Ae), Ae = l), le = (a.flags & 32) !== 0 ? !0 : t;
          break;
        default:
          wt(A, a);
      }
  }
  function ne(a, A) {
    if (A.subtreeFlags & 8772)
      for (A = A.child; A !== null; )
        Lr(a, A.alternate, A), A = A.sibling;
  }
  function Me(a, A) {
    for (a = a.child; a !== null; ) {
      var e = a, t = A;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Oe(4, e, e.return), Me(
            e,
            t
          );
          break;
        case 1:
          nA(e, e.return);
          var l = e.stateNode;
          typeof l.componentWillUnmount == "function" && yr(
            e,
            e.return,
            l
          ), Me(
            e,
            t
          );
          break;
        case 27:
          (t & 2) !== 0 && O5(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          nA(e, e.return), e.tag !== 5 && e.tag !== 27 || Y0(e), Me(
            e,
            t
          );
          break;
        case 6:
          Y0(e);
          break;
        case 26:
          nA(e, e.return), l = e.stateNode, e.memoizedState !== null || l === null || Na || l.parentNode.removeChild(l), Me(
            e,
            t
          );
          break;
        case 22:
          e.memoizedState === null && Me(
            e,
            t
          );
          break;
        case 30:
          nA(e, e.return), Me(
            e,
            t
          );
          break;
        case 7:
          nA(e, e.return);
        default:
          Me(
            e,
            t
          );
      }
      a = a.sibling;
    }
  }
  function HA(a, A, e) {
    for (e = (A.subtreeFlags & 8772) !== 0 ? e : e & -2, A = A.child; A !== null; ) {
      var t = A.alternate, l = a, n = A, i = n.flags, s = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          HA(
            l,
            n,
            e
          ), G0(4, n);
          break;
        case 1:
          if (HA(
            l,
            n,
            e
          ), t = n, l = t.stateNode, typeof l.componentDidMount == "function")
            try {
              l.componentDidMount();
            } catch (k) {
              qa(t, t.return, k);
            }
          if (t = n, l = t.updateQueue, l !== null) {
            var u = t.stateNode;
            try {
              var m = l.shared.hiddenCallbacks;
              if (m !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < m.length; l++)
                  o3(m[l], u);
            } catch (k) {
              qa(t, t.return, k);
            }
          }
          s && i & 64 && _r(n), ae(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && Tr(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || Sr(n), HA(
            l,
            n,
            e
          ), s && t === null && i & 4 && Vi(n), ae(n, n.return);
          break;
        case 6:
          Sr(n);
          break;
        case 26:
          u = n.stateNode, n.memoizedState !== null || u === null || Ya || ys(
            sl(u.ownerDocument),
            n.type,
            u
          ), HA(
            l,
            n,
            e
          ), s && t === null && i & 4 && Vi(n), ae(n, n.return);
          break;
        case 12:
          HA(
            l,
            n,
            e
          );
          break;
        case 31:
          HA(
            l,
            n,
            e
          ), s && i & 4 && Ur(l, n);
          break;
        case 13:
          HA(
            l,
            n,
            e
          ), s && i & 4 && xr(l, n);
          break;
        case 22:
          n.memoizedState === null && HA(
            l,
            n,
            e
          ), ae(n, n.return);
          break;
        case 30:
          HA(
            l,
            n,
            e
          ), ae(n, n.return);
          break;
        case 7:
          ae(n, n.return);
        default:
          HA(
            l,
            n,
            e
          );
      }
      A = A.sibling;
    }
  }
  function Bi(a, A) {
    var e = null;
    a !== null && a.memoizedState !== null && a.memoizedState.cachePool !== null && (e = a.memoizedState.cachePool.pool), a = null, A.memoizedState !== null && A.memoizedState.cachePool !== null && (a = A.memoizedState.cachePool.pool), a !== e && (a != null && a.refCount++, e != null && C0(e));
  }
  function Oi(a, A) {
    a = null, A.alternate !== null && (a = A.alternate.memoizedState.cache), A = A.memoizedState.cache, A !== a && (A.refCount++, a != null && C0(a));
  }
  function xA(a, A, e, t) {
    var l = (e & 335544064) === e;
    if (A.subtreeFlags & (l ? 10262 : 10256))
      for (A = A.child; A !== null; )
        Wr(
          a,
          A,
          e,
          t
        ), A = A.sibling;
    else l && Dr(A);
  }
  function Wr(a, A, e, t) {
    var l = (e & 335544064) === e;
    l && A.alternate === null && A.return !== null && A.return.alternate !== null && hn(A);
    var n = A.flags;
    switch (A.tag) {
      case 0:
      case 11:
      case 15:
        xA(
          a,
          A,
          e,
          t
        ), n & 2048 && G0(9, A);
        break;
      case 1:
        xA(
          a,
          A,
          e,
          t
        );
        break;
      case 3:
        xA(
          a,
          A,
          e,
          t
        ), l && Ci && (a = a.containerInfo, a = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, a.style.viewTransitionName === "root" && (a.style.viewTransitionName = ""), a = a.ownerDocument.documentElement, a !== null && a.style.viewTransitionName === "none" && (a.style.viewTransitionName = "")), n & 2048 && (n = null, A.alternate !== null && (n = A.alternate.memoizedState.cache), A = A.memoizedState.cache, A !== n && (A.refCount++, n != null && C0(n)));
        break;
      case 12:
        if (n & 2048) {
          xA(
            a,
            A,
            e,
            t
          ), n = A.stateNode;
          try {
            var i = A.memoizedProps, s = i.id, u = i.onPostCommit;
            typeof u == "function" && u(
              s,
              A.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (m) {
            qa(A, A.return, m);
          }
        } else
          xA(
            a,
            A,
            e,
            t
          );
        break;
      case 31:
        xA(
          a,
          A,
          e,
          t
        );
        break;
      case 13:
        xA(
          a,
          A,
          e,
          t
        );
        break;
      case 23:
        break;
      case 22:
        i = A.stateNode, s = A.alternate, A.memoizedState !== null ? (l && s !== null && s.memoizedState === null && hn(s), i._visibility & 2 ? xA(
          a,
          A,
          e,
          t
        ) : $0(
          a,
          A
        )) : (l && s !== null && s.memoizedState !== null && hn(A), i._visibility & 2 ? xA(
          a,
          A,
          e,
          t
        ) : (i._visibility |= 2, $t(
          a,
          A,
          e,
          t,
          (A.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Bi(s, A);
        break;
      case 24:
        xA(
          a,
          A,
          e,
          t
        ), n & 2048 && Oi(A.alternate, A);
        break;
      case 30:
        l && (n = A.alternate, n !== null && (ee(n.child, !0), ee(A.child, !0))), xA(
          a,
          A,
          e,
          t
        );
        break;
      default:
        xA(
          a,
          A,
          e,
          t
        );
    }
  }
  function $t(a, A, e, t, l) {
    for (l = l && ((A.subtreeFlags & 10256) !== 0 || !1), A = A.child; A !== null; ) {
      var n = a, i = A, s = e, u = t, m = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          $t(
            n,
            i,
            s,
            u,
            l
          ), G0(8, i);
          break;
        case 23:
          break;
        case 22:
          var k = i.stateNode;
          i.memoizedState !== null ? k._visibility & 2 ? $t(
            n,
            i,
            s,
            u,
            l
          ) : $0(
            n,
            i
          ) : (k._visibility |= 2, $t(
            n,
            i,
            s,
            u,
            l
          )), l && m & 2048 && Bi(
            i.alternate,
            i
          );
          break;
        case 24:
          $t(
            n,
            i,
            s,
            u,
            l
          ), l && m & 2048 && Oi(i.alternate, i);
          break;
        default:
          $t(
            n,
            i,
            s,
            u,
            l
          );
      }
      A = A.sibling;
    }
  }
  function $0(a, A) {
    if (A.subtreeFlags & 10256)
      for (A = A.child; A !== null; ) {
        var e = a, t = A, l = t.flags;
        switch (t.tag) {
          case 22:
            $0(e, t), l & 2048 && Bi(
              t.alternate,
              t
            );
            break;
          case 24:
            $0(e, t), l & 2048 && Oi(t.alternate, t);
            break;
          default:
            $0(e, t);
        }
        A = A.sibling;
      }
  }
  var vt = 8192;
  function ht(a, A, e) {
    if (a.subtreeFlags & vt)
      for (a = a.child; a !== null; )
        Qr(
          a,
          A,
          e
        ), a = a.sibling;
  }
  function Qr(a, A, e) {
    switch (a.tag) {
      case 26:
        ht(
          a,
          A,
          e
        ), a.flags & vt && (a.memoizedState !== null ? F8(
          e,
          KA,
          a.memoizedState,
          a.memoizedProps
        ) : (a = a.stateNode, (A & 335544128) === A && Y5(e, a)));
        break;
      case 5:
        ht(
          a,
          A,
          e
        ), a.flags & vt && (a = a.stateNode, (A & 335544128) === A && Y5(e, a));
        break;
      case 3:
      case 4:
        var t = KA;
        KA = sl(a.stateNode.containerInfo), ht(
          a,
          A,
          e
        ), KA = t;
        break;
      case 22:
        a.memoizedState === null && (t = a.alternate, t !== null && t.memoizedState !== null ? (t = vt, vt = 16777216, ht(
          a,
          A,
          e
        ), vt = t) : ht(
          a,
          A,
          e
        ));
        break;
      case 30:
        if ((a.flags & vt) !== 0 && (t = a.memoizedProps.name, t != null && t !== "auto")) {
          var l = a.stateNode;
          l.paired = null, qA === null && (qA = /* @__PURE__ */ new Map()), qA.set(t, l);
        }
        ht(
          a,
          A,
          e
        );
        break;
      default:
        ht(
          a,
          A,
          e
        );
    }
  }
  function Kr(a) {
    var A = a.alternate;
    if (A !== null && (a = A.child, a !== null)) {
      A.child = null;
      do
        A = a.sibling, a.sibling = null, a = A;
      while (a !== null);
    }
  }
  function al(a) {
    var A = a.deletions;
    if ((a.flags & 16) !== 0) {
      if (A !== null)
        for (var e = 0; e < A.length; e++) {
          var t = A[e];
          wa = t, Ir(
            t,
            a
          );
        }
      Kr(a);
    }
    if (a.subtreeFlags & 10256)
      for (a = a.child; a !== null; )
        Hr(a), a = a.sibling;
  }
  function Hr(a) {
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        al(a), a.flags & 2048 && Oe(9, a, a.return);
        break;
      case 3:
        al(a);
        break;
      case 12:
        al(a);
        break;
      case 22:
        var A = a.stateNode;
        a.memoizedState !== null && A._visibility & 2 && (a.return === null || a.return.tag !== 13) ? (A._visibility &= -3, Sn(a)) : al(a);
        break;
      default:
        al(a);
    }
  }
  function Sn(a) {
    var A = a.deletions;
    if ((a.flags & 16) !== 0) {
      if (A !== null)
        for (var e = 0; e < A.length; e++) {
          var t = A[e];
          wa = t, Ir(
            t,
            a
          );
        }
      Kr(a);
    }
    for (a = a.child; a !== null; ) {
      switch (A = a, A.tag) {
        case 0:
        case 11:
        case 15:
          Oe(8, A, A.return), Sn(A);
          break;
        case 22:
          e = A.stateNode, e._visibility & 2 && (e._visibility &= -3, Sn(A));
          break;
        default:
          Sn(A);
      }
      a = a.sibling;
    }
  }
  function Ir(a, A) {
    for (; wa !== null; ) {
      var e = wa;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Oe(8, e, A);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var t = e.memoizedState.cachePool.pool;
            t != null && t.refCount++;
          }
          break;
        case 24:
          C0(e.memoizedState.cache);
      }
      if (t = e.child, t !== null) t.return = e, wa = t;
      else
        a: for (e = a; wa !== null; ) {
          t = wa;
          var l = t.sibling, n = t.return;
          if (Zr(t), t === e) {
            wa = null;
            break a;
          }
          if (l !== null) {
            l.return = n, wa = l;
            break a;
          }
          wa = n;
        }
    }
  }
  var p7 = {
    getCacheForType: function(a) {
      var A = eA(Qa), e = A.data.get(a);
      return e === void 0 && (e = a(), A.data.set(a, e)), e;
    },
    cacheSignal: function() {
      return eA(Qa).controller.signal;
    }
  }, c7 = typeof WeakMap == "function" ? WeakMap : Map, ya = 0, ja = null, da = null, ca = 0, Va = 0, XA = null, We = !1, a0 = !1, Mi = !1, _e = 0, Oa = 0, Qe = 0, kt = 0, Nn = 0, zA = 0, A0 = 0, Al = null, vA = null, Wi = !1, Tn = 0, Pr = 0, Vn = 1 / 0, qn = null, Ke = null, Ua = 0, IA = null, _t = null, ie = 0, Qi = 0, Ki = null, Jr = null, e0 = null, t0 = null, l0 = null, el = 0, Xn = null;
  function DA() {
    return (ya & 2) !== 0 && ca !== 0 ? ca & -ca : Q.T !== null ? As() : ws();
  }
  function Gr() {
    if (zA === 0)
      if ((ca & 536870912) === 0 || oa) {
        var a = _l;
        _l <<= 1, (_l & 3932160) === 0 && (_l = 262144), zA = a;
      } else zA = 536870912;
    return a = tA.current, a !== null && (a.flags |= 32), zA;
  }
  function n0(a, A) {
    if (A != null) {
      var e = a.stateNode, t = e.ref;
      t === null && (t = e.ref = z5(
        pe(a.memoizedProps, e)
      )), t0 === null && (t0 = []), t0.push(A.bind(null, t));
    }
  }
  function hA(a, A, e) {
    (a === ja && (Va === 2 || Va === 9) || a.cancelPendingCommit !== null) && (i0(a, 0), He(
      a,
      ca,
      zA,
      !1
    )), y0(a, e), ((ya & 2) === 0 || a !== ja) && (a === ja && ((ya & 2) === 0 && (kt |= e), Oa === 4 && He(
      a,
      ca,
      zA,
      !1
    )), se(a));
  }
  function Yr(a, A, e) {
    if ((ya & 6) !== 0) throw Error(o(327));
    var t = !e && (A & 127) === 0 && (A & a.expiredLanes) === 0 || _0(a, A), l = t ? m7(a, A) : Ii(a, A, !0), n = t;
    do {
      if (l === 0) {
        a0 && !t && He(a, A, 0, !1);
        break;
      } else {
        if (e = a.current.alternate, n && !f7(e)) {
          l = Ii(a, A, !1), n = !1;
          continue;
        }
        if (l === 2) {
          if (n = A, a.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = a.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            A = i;
            a: {
              var s = a;
              l = Al;
              var u = s.current.memoizedState.isDehydrated;
              if (u && (i0(s, i).flags |= 256), i = Ii(
                s,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Mi && !u) {
                  s.errorRecoveryDisabledLanes |= n, kt |= n, l = 4;
                  break a;
                }
                n = vA, vA = l, n !== null && (vA === null ? vA = n : vA.push.apply(
                  vA,
                  n
                ));
              }
              l = i;
            }
            if (n = !1, l !== 2) continue;
          }
        }
        if (l === 1) {
          i0(a, 0), He(a, A, 0, !0);
          break;
        }
        a: {
          switch (t = a, n = l, n) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((A & 4194048) !== A && (A & 62914560) !== A)
                break;
            case 6:
              He(
                t,
                A,
                zA,
                !We
              );
              break a;
            case 2:
              vA = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((A & 62914560) === A && (l = Tn + 300 - _A(), 10 < l)) {
            if (He(
              t,
              A,
              zA,
              !We
            ), Sl(t, 0, !0) !== 0) break a;
            ie = A, t.timeoutHandle = ps(
              wr.bind(
                null,
                t,
                e,
                vA,
                qn,
                Wi,
                A,
                zA,
                kt,
                A0,
                We,
                n,
                "Throttled",
                -0,
                0
              ),
              l
            );
            break a;
          }
          wr(
            t,
            e,
            vA,
            qn,
            Wi,
            A,
            zA,
            kt,
            A0,
            We,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    se(a);
  }
  function wr(a, A, e, t, l, n, i, s, u, m, k, S, f, v) {
    a.timeoutHandle = -1;
    var L = A.subtreeFlags, O = (n & 335544064) === n;
    if (S = null, (O || L & 8192 || (L & 16785408) === 16785408) && (S = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: YA
    }, qA = null, Qr(
      A,
      n,
      S
    ), O && (L = S, O = a.containerInfo, O = (O.nodeType === 9 ? O : O.ownerDocument).__reactViewTransition, O != null && (L.count++, L.waitingForViewTransition = !0, L = ol.bind(L), O.finished.then(L, L))), L = (n & 62914560) === n ? Tn - _A() : (n & 4194048) === n ? Pr - _A() : 0, L = b8(
      S,
      L
    ), L !== null)) {
      ie = n, a.cancelPendingCommit = L(
        i5.bind(
          null,
          a,
          A,
          n,
          e,
          t,
          l,
          i,
          s,
          u,
          m,
          k,
          S,
          null,
          f,
          v
        )
      ), He(a, n, i, !m);
      return;
    }
    i5(
      a,
      A,
      n,
      e,
      t,
      l,
      i,
      s,
      u,
      m,
      k,
      S
    );
  }
  function f7(a) {
    for (var A = a; ; ) {
      var e = A.tag;
      if ((e === 0 || e === 11 || e === 15) && A.flags & 16384 && (e = A.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var t = 0; t < e.length; t++) {
          var l = e[t], n = l.getSnapshot;
          l = l.value;
          try {
            if (!TA(n(), l)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = A.child, A.subtreeFlags & 16384 && e !== null)
        e.return = A, A = e;
      else {
        if (A === a) break;
        for (; A.sibling === null; ) {
          if (A.return === null || A.return === a) return !0;
          A = A.return;
        }
        A.sibling.return = A.return, A = A.sibling;
      }
    }
    return !0;
  }
  function He(a, A, e, t) {
    A = Is(a, A), A &= ~Nn, A &= ~kt, a.suspendedLanes |= A, a.pingedLanes &= ~A, t && (a.warmLanes |= A), t = a.expirationTimes;
    for (var l = A; 0 < l; ) {
      var n = 31 - SA(l), i = 1 << n;
      t[n] = -1, l &= ~i;
    }
    e !== 0 && Js(a, e, A);
  }
  function zn() {
    return (ya & 6) === 0 ? (tl(0), !1) : !0;
  }
  function Hi() {
    if (da !== null) {
      if (Va === 0)
        var a = da.return;
      else
        a = da, me = ut = null, ai(a), Ht = null, B0 = 0, a = da;
      for (; a !== null; )
        kr(a.alternate, a), a = a.return;
      da = null;
    }
  }
  function i0(a, A) {
    var e = a.timeoutHandle;
    return e !== -1 && (a.timeoutHandle = -1, U7(e)), e = a.cancelPendingCommit, e !== null && (a.cancelPendingCommit = null, e()), ie = 0, Hi(), ja = a, da = e = fe(a.current, null), ca = A, Va = 0, XA = null, We = !1, a0 = _0(a, A), Mi = !1, A0 = zA = Nn = kt = Qe = Oa = 0, vA = Al = null, Wi = !1, _e = Is(a, A), Cl(), e;
  }
  function $r(a, A) {
    ia = null, Q.H = un, A === Kt || A === Pl ? (A = i3(), Va = 3) : A === O1 ? (A = i3(), Va = 4) : Va = A === gi ? 8 : A !== null && typeof A == "object" && typeof A.then == "function" ? 6 : 1, XA = A, da === null && (Oa = 1, on(
      a,
      RA(A, a.current)
    ));
  }
  function a5() {
    var a = tA.current;
    return a === null ? !0 : (ca & 4194048) === ca ? rA === null : (ca & 62914560) === ca || (ca & 536870912) !== 0 ? a === rA : !1;
  }
  function A5() {
    var a = Q.H;
    return Q.H = un, a === null ? un : a;
  }
  function e5() {
    var a = Q.A;
    return Q.A = p7, a;
  }
  function Dn() {
    Oa = 4, We || (ca & 4194048) !== ca && tA.current !== null || (a0 = !0), (Qe & 134217727) === 0 && (kt & 134217727) === 0 || ja === null || He(
      ja,
      ca,
      zA,
      !1
    );
  }
  function Ii(a, A, e) {
    var t = ya;
    ya |= 2;
    var l = A5(), n = e5();
    (ja !== a || ca !== A) && (qn = null, i0(a, A)), A = !1;
    var i = Oa;
    a: do
      try {
        if (Va !== 0 && da !== null) {
          var s = da, u = XA;
          switch (Va) {
            case 8:
              Hi(), i = 6;
              break a;
            case 3:
            case 2:
            case 9:
            case 6:
              tA.current === null && (A = !0);
              var m = Va;
              if (Va = 0, XA = null, s0(a, s, u, m), e && a0) {
                i = 0;
                break a;
              }
              break;
            default:
              m = Va, Va = 0, XA = null, s0(a, s, u, m);
          }
        }
        g7(), i = Oa;
        break;
      } catch (k) {
        $r(a, k);
      }
    while (!0);
    return A && a.shellSuspendCounter++, me = ut = null, ya = t, Q.H = l, Q.A = n, da === null && (ja = null, ca = 0, Cl()), i;
  }
  function g7() {
    for (; da !== null; ) t5(da);
  }
  function m7(a, A) {
    var e = ya;
    ya |= 2;
    var t = A5(), l = e5();
    ja !== a || ca !== A ? (qn = null, Vn = _A() + 500, i0(a, A)) : a0 = _0(
      a,
      A
    );
    a: do
      try {
        if (Va !== 0 && da !== null) {
          A = da;
          var n = XA;
          A: switch (Va) {
            case 1:
              Va = 0, XA = null, s0(a, A, n, 1);
              break;
            case 2:
            case 9:
              if (l3(n)) {
                Va = 0, XA = null, l5(A);
                break;
              }
              A = function() {
                Va !== 2 && Va !== 9 || ja !== a || (Va = 7), se(a);
              }, n.then(A, A);
              break a;
            case 3:
              Va = 7;
              break a;
            case 4:
              Va = 5;
              break a;
            case 7:
              l3(n) ? (Va = 0, XA = null, l5(A)) : (Va = 0, XA = null, s0(a, A, n, 7));
              break;
            case 5:
              var i = null;
              switch (da.tag) {
                case 26:
                  i = da.memoizedState;
                case 5:
                case 27:
                  var s = da;
                  if (i ? J5(i) : s.stateNode.complete) {
                    Va = 0, XA = null;
                    var u = s.sibling;
                    if (u !== null) da = u;
                    else {
                      var m = s.return;
                      m !== null ? (da = m, jn(m)) : da = null;
                    }
                    break A;
                  }
              }
              Va = 0, XA = null, s0(a, A, n, 5);
              break;
            case 6:
              Va = 0, XA = null, s0(a, A, n, 6);
              break;
            case 8:
              Hi(), Oa = 6;
              break a;
            default:
              throw Error(o(462));
          }
        }
        F7();
        break;
      } catch (k) {
        $r(a, k);
      }
    while (!0);
    return me = ut = null, Q.H = t, Q.A = l, ya = e, da !== null ? 0 : (ja = null, ca = 0, Cl(), Oa);
  }
  function F7() {
    for (; da !== null && !Lu(); )
      t5(da);
  }
  function t5(a) {
    var A = vr(a.alternate, a, _e);
    a.memoizedProps = a.pendingProps, A === null ? jn(a) : da = A;
  }
  function l5(a) {
    var A = a, e = A.alternate;
    switch (A.tag) {
      case 15:
      case 0:
        A = pr(
          e,
          A,
          A.pendingProps,
          A.type,
          void 0,
          ca
        );
        break;
      case 11:
        A = pr(
          e,
          A,
          A.pendingProps,
          A.type.render,
          A.ref,
          ca
        );
        break;
      case 5:
        ai(A);
        var t = A;
        t === Ga && (oa ? (Wl(t), t.tag === 5 && t.stateNode != null && (Ra = t.stateNode)) : (Wl(t), oa = !0));
      default:
        kr(e, A), A = da = I6(A, _e), A = vr(e, A, _e);
    }
    a.memoizedProps = a.pendingProps, A === null ? jn(a) : da = A;
  }
  function s0(a, A, e, t) {
    me = ut = null, ai(A), Ht = null, B0 = 0;
    var l = A.return;
    try {
      if (l7(
        a,
        l,
        A,
        e,
        ca
      )) {
        Oa = 1, on(
          a,
          RA(e, a.current)
        ), da = null;
        return;
      }
    } catch (n) {
      if (l !== null) throw da = l, n;
      Oa = 1, on(
        a,
        RA(e, a.current)
      ), da = null;
      return;
    }
    A.flags & 32768 ? (oa || t === 1 ? a = !0 : a0 || (ca & 536870912) !== 0 ? a = !1 : (We = a = !0, (t === 2 || t === 9 || t === 3 || t === 6) && (t = tA.current, t !== null && t.tag === 13 && (t.flags |= 16384))), n5(A, a)) : jn(A);
  }
  function jn(a) {
    var A = a;
    do {
      if ((A.flags & 32768) !== 0) {
        n5(
          A,
          We
        );
        return;
      }
      a = A.return;
      var e = r7(
        A.alternate,
        A,
        _e
      );
      if (e !== null) {
        da = e;
        return;
      }
      if (A = A.sibling, A !== null) {
        da = A;
        return;
      }
      da = A = a;
    } while (A !== null);
    Oa === 0 && (Oa = 5);
  }
  function n5(a, A) {
    do {
      var e = u7(a.alternate, a);
      if (e !== null) {
        e.flags &= 32767, da = e;
        return;
      }
      if (e = a.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !A && (a = a.sibling, a !== null)) {
        da = a;
        return;
      }
      da = a = e;
    } while (a !== null);
    Oa = 6, da = null;
  }
  function i5(a, A, e, t, l, n, i, s, u, m, k, S) {
    a.cancelPendingCommit = null;
    do
      En();
    while (Ua !== 0);
    if ((ya & 6) !== 0) throw Error(o(327));
    if (A !== null) {
      if (A === a.current) throw Error(o(177));
      a === ja && (da = ja = null, ca = 0), _t = A, IA = a, ie = e, Ki = l, Jr = t, b7(
        a,
        A,
        e,
        i,
        s,
        u,
        S
      );
    }
  }
  function b7(a, A, e, t, l, n, i) {
    var s = A.lanes | A.childLanes;
    if (Qi = s, s |= q1, Qu(
      a,
      e,
      s,
      t,
      l,
      n
    ), t0 = null, (e & 335544064) === e ? (l0 = H2(a), t = 10262) : (l0 = null, t = 10256), (A.subtreeFlags & t) !== 0 || (A.flags & t) !== 0 ? (a.callbackNode = null, a.callbackPriority = 0, S7(hl, function() {
      return Yi(), null;
    })) : (a.callbackNode = null, a.callbackPriority = 0), bn = !1, t = (A.flags & 13878) !== 0, (A.subtreeFlags & 13878) !== 0 || t) {
      t = Q.T, Q.T = null, l = ea.p, ea.p = 2, n = ya, ya |= 4;
      try {
        o7(a, A, e);
      } finally {
        ya = n, ea.p = l, Q.T = t;
      }
    }
    Ua = 1, bn ? e0 = Q7(
      i,
      a.containerInfo,
      l0,
      Pi,
      Ji,
      h7,
      Gi,
      Yi,
      v7
    ) : (Pi(), Ji(), Gi());
  }
  function v7(a) {
    if (Ua !== 0) {
      var A = IA.onRecoverableError;
      A(a, { componentStack: null });
    }
  }
  function h7() {
    Ua === 3 && (Ua = 0, Mr(_t, IA), Ua = 4);
  }
  function Pi() {
    if (Ua === 1) {
      Ua = 0;
      var a = IA, A = _t, e = ie, t = (A.flags & 13878) !== 0;
      if ((A.subtreeFlags & 13878) !== 0 || t) {
        t = Q.T, Q.T = null;
        var l = ea.p;
        ea.p = 2;
        var n = ya;
        ya |= 4;
        try {
          w0 = kn = !1, Br(A, a, e), e = us;
          var i = C6(a.containerInfo), s = e.focusedElem, u = e.selectionRange;
          if (i !== s && s && s.ownerDocument && Z6(
            s.ownerDocument.documentElement,
            s
          )) {
            if (u !== null && y1(s)) {
              var m = u.start, k = u.end;
              if (k === void 0 && (k = m), "selectionStart" in s)
                s.selectionStart = m, s.selectionEnd = Math.min(
                  k,
                  s.value.length
                );
              else {
                var S = s.ownerDocument || document, f = S && S.defaultView || window;
                if (f.getSelection) {
                  var v = f.getSelection(), L = s.textContent.length, O = Math.min(u.start, L), sa = u.end === void 0 ? O : Math.min(u.end, L);
                  !v.extend && O > sa && (i = sa, sa = O, O = i);
                  var g = R6(
                    s,
                    O
                  ), d = R6(
                    s,
                    sa
                  );
                  if (g && d && (v.rangeCount !== 1 || v.anchorNode !== g.node || v.anchorOffset !== g.offset || v.focusNode !== d.node || v.focusOffset !== d.offset)) {
                    var b = S.createRange();
                    b.setStart(g.node, g.offset), v.removeAllRanges(), O > sa ? (v.addRange(b), v.extend(d.node, d.offset)) : (b.setEnd(d.node, d.offset), v.addRange(b));
                  }
                }
              }
            }
            for (S = [], v = s; v = v.parentNode; )
              v.nodeType === 1 && S.push({
                element: v,
                left: v.scrollLeft,
                top: v.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < S.length; s++) {
              var y = S[s];
              y.element.scrollLeft = y.left, y.element.scrollTop = y.top;
            }
          }
          g0 = !!rs, us = rs = null;
        } finally {
          ya = n, ea.p = l, Q.T = t;
        }
      }
      a.current = A, Ua = 2;
    }
  }
  function Ji() {
    if (Ua === 2) {
      Ua = 0;
      var a = IA, A = _t, e = (A.flags & 8772) !== 0;
      if ((A.subtreeFlags & 8772) !== 0 || e) {
        e = Q.T, Q.T = null;
        var t = ea.p;
        ea.p = 2;
        var l = ya;
        ya |= 4;
        try {
          Lr(a, A.alternate, A);
        } finally {
          ya = l, ea.p = t, Q.T = e;
        }
      }
      Ua = 3;
    }
  }
  function Gi() {
    if (Ua === 4 || Ua === 3) {
      Ua = 0;
      var a = e0;
      e0 = null, Ru();
      var A = IA, e = _t, t = ie, l = Jr, n = (t & 335544064) === t ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Ua = 5 : (Ua = 0, _t = IA = null, s5(A, A.pendingLanes)), n = A.pendingLanes, n === 0 && (Ke = null), n1(t), e = e.stateNode, yA && typeof yA.onCommitFiberRoot == "function")
        try {
          yA.onCommitFiberRoot(
            k0,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        e = Q.T, n = ea.p, ea.p = 2, Q.T = null;
        try {
          for (var i = A.onRecoverableError, s = 0; s < l.length; s++) {
            var u = l[s];
            i(u.value, {
              componentStack: u.stack
            });
          }
        } finally {
          Q.T = e, ea.p = n;
        }
      }
      if (l = t0, i = l0, l0 = null, l !== null && (t0 = null, i === null && (i = []), a !== null))
        for (u = 0; u < l.length; u++)
          e = (0, l[u])(
            i
          ), e !== void 0 && a.finished.finally(e);
      (ie & 3) !== 0 && En(), se(A), n = A.pendingLanes, (t & 261930) !== 0 && (n & 42) !== 0 ? A === Xn ? el++ : (el = 0, Xn = A) : (el = 0, Xn = null), tl(0);
    }
  }
  function s5(a, A) {
    (a.pooledCacheLanes &= A) === 0 && (A = a.pooledCache, A != null && (a.pooledCache = null, C0(A)));
  }
  function En() {
    return e0 !== null && (e0.skipTransition(), e0 = null), Pi(), Ji(), Gi(), Yi();
  }
  function Yi() {
    if (Ua !== 5) return !1;
    var a = IA, A = Qi;
    Qi = 0;
    var e = n1(ie), t = Q.T, l = ea.p;
    try {
      ea.p = 32 > e ? 32 : e, Q.T = null, e = Ki, Ki = null;
      var n = IA, i = ie;
      if (Ua = 0, _t = IA = null, ie = 0, (ya & 6) !== 0) throw Error(o(331));
      var s = ya;
      if (ya |= 4, Hr(n.current), Wr(
        n,
        n.current,
        i,
        e
      ), ya = s, tl(0, !1), yA && typeof yA.onPostCommitFiberRoot == "function")
        try {
          yA.onPostCommitFiberRoot(k0, n);
        } catch {
        }
      return !0;
    } finally {
      ea.p = l, Q.T = t, s5(a, A);
    }
  }
  function r5(a, A, e) {
    A = RA(e, A), A = fi(a.stateNode, A, 2), a = Ce(a, A, 2), a !== null && (y0(a, 2), se(a));
  }
  function qa(a, A, e) {
    if (a.tag === 3)
      r5(a, a, e);
    else
      for (; A !== null; ) {
        if (A.tag === 3) {
          r5(
            A,
            a,
            e
          );
          break;
        } else if (A.tag === 1) {
          var t = A.stateNode;
          if (typeof A.type.getDerivedStateFromError == "function" || typeof t.componentDidCatch == "function" && (Ke === null || !Ke.has(t))) {
            a = RA(e, a), e = lr(2), t = Ce(A, e, 2), t !== null && (nr(
              e,
              t,
              A,
              a
            ), y0(t, 2), se(t));
            break;
          }
        }
        A = A.return;
      }
  }
  function wi(a, A, e) {
    var t = a.pingCache;
    if (t === null) {
      t = a.pingCache = new c7();
      var l = /* @__PURE__ */ new Set();
      t.set(A, l);
    } else
      l = t.get(A), l === void 0 && (l = /* @__PURE__ */ new Set(), t.set(A, l));
    l.has(e) || (Mi = !0, l.add(e), a = k7.bind(null, a, A, e), A.then(a, a));
  }
  function k7(a, A, e) {
    var t = a.pingCache;
    t !== null && t.delete(A), a.pingedLanes |= a.suspendedLanes & e, a.warmLanes &= ~e, ja === a && (ca & e) === e && ((Oa === 4 || Oa === 3 && (ca & 62914560) === ca && 300 > _A() - Tn) && (ya & 2) === 0 ? i0(a, 0) : Nn |= e, A0 === ca && (A0 = 0)), se(a);
  }
  function u5(a, A) {
    A === 0 && (A = Ps()), a = it(a, A), a !== null && (y0(a, A), se(a));
  }
  function _7(a) {
    var A = a.memoizedState, e = 0;
    A !== null && (e = A.retryLane), u5(a, e);
  }
  function y7(a, A) {
    var e = 0;
    switch (a.tag) {
      case 31:
      case 13:
        var t = a.stateNode, l = a.memoizedState;
        l !== null && (e = l.retryLane);
        break;
      case 19:
        t = a.stateNode;
        break;
      case 22:
        t = a.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    t !== null && t.delete(A), u5(a, e);
  }
  function S7(a, A) {
    return A1(a, A);
  }
  var r0 = null, u0 = null, $i = !1, Ln = !1, as = !1, Ie = 0;
  function se(a) {
    a !== u0 && a.next === null && (u0 === null ? r0 = u0 = a : u0 = u0.next = a), Ln = !0, $i || ($i = !0, T7());
  }
  function tl(a, A) {
    if (!as && Ln) {
      as = !0;
      do
        for (var e = !1, t = r0; t !== null; ) {
          if (a !== 0) {
            var l = t.pendingLanes;
            if (l === 0) var n = 0;
            else {
              var i = t.suspendedLanes, s = t.pingedLanes;
              n = (1 << 31 - SA(42 | a) + 1) - 1, n &= l & ~(i & ~s), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, c5(t, n));
          } else
            n = ca, n = Sl(
              t,
              t === ja ? n : 0,
              t.cancelPendingCommit !== null || t.timeoutHandle !== -1
            ), (n & 3) === 0 || _0(t, n) || (e = !0, c5(t, n));
          t = t.next;
        }
      while (e);
      as = !1;
    }
  }
  function N7() {
    o5();
  }
  function o5() {
    Ln = $i = !1;
    var a = 0;
    Ie !== 0 && C7() && (a = Ie);
    for (var A = _A(), e = null, t = r0; t !== null; ) {
      var l = t.next, n = d5(t, A);
      n === 0 ? (t.next = null, e === null ? r0 = l : e.next = l, l === null && (u0 = e)) : (e = t, (a !== 0 || (n & 3) !== 0) && (Ln = !0)), t = l;
    }
    Ua !== 0 && Ua !== 5 || tl(a), Ie !== 0 && (Ie = 0);
  }
  function d5(a, A) {
    for (var e = a.suspendedLanes, t = a.pingedLanes, l = a.expirationTimes, n = a.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - SA(n), s = 1 << i, u = l[i];
      u === -1 ? ((s & e) === 0 || (s & t) !== 0) && (l[i] = Wu(s, A)) : u <= A && (a.expiredLanes |= s), n &= ~s;
    }
    if (A = ja, e = ca, e = Sl(
      a,
      a === A ? e : 0,
      a.cancelPendingCommit !== null || a.timeoutHandle !== -1
    ), t = a.callbackNode, e === 0 || a === A && (Va === 2 || Va === 9) || a.cancelPendingCommit !== null)
      return t !== null && t !== null && e1(t), a.callbackNode = null, a.callbackPriority = 0;
    if ((e & 3) === 0 || _0(a, e)) {
      if (A = e & -e, A === a.callbackPriority) return A;
      switch (t !== null && e1(t), n1(e)) {
        case 2:
        case 8:
          e = Ks;
          break;
        case 32:
          e = hl;
          break;
        case 268435456:
          e = Hs;
          break;
        default:
          e = hl;
      }
      return t = p5.bind(null, a), e = A1(e, t), a.callbackPriority = A, a.callbackNode = e, A;
    }
    return t !== null && t !== null && e1(t), a.callbackPriority = 2, a.callbackNode = null, 2;
  }
  function p5(a, A) {
    if (Ua !== 0 && Ua !== 5)
      return a.callbackNode = null, a.callbackPriority = 0, null;
    var e = a.callbackNode;
    if (En() && a.callbackNode !== e)
      return null;
    var t = ca;
    return t = Sl(
      a,
      a === ja ? t : 0,
      a.cancelPendingCommit !== null || a.timeoutHandle !== -1
    ), t === 0 ? null : (Yr(a, t, A), d5(a, _A()), a.callbackNode != null && a.callbackNode === e ? p5.bind(null, a) : null);
  }
  function c5(a, A) {
    if (En()) return null;
    Yr(a, A, !0);
  }
  function T7() {
    x7(function() {
      (ya & 6) !== 0 ? A1(
        Qs,
        N7
      ) : o5();
    });
  }
  function As() {
    if (Ie === 0) {
      var a = pt;
      a === 0 && (a = kl, kl <<= 1, (kl & 261888) === 0 && (kl = 256)), Ie = a;
    }
    return Ie;
  }
  function f5(a) {
    return a == null || typeof a == "symbol" || typeof a == "boolean" ? null : typeof a == "function" ? a : Xl(a);
  }
  function V7(a, A, e, t, l) {
    if (A === "submit" && e && e.stateNode === l) {
      var n = f5(
        (l[gA] || null).action
      ), i = t.submitter;
      i && (A = (A = i[gA] || null) ? f5(A.formAction) : i.getAttribute("formAction"), A !== null && (n = A, i = null));
      var s = new El(
        "action",
        "action",
        null,
        t,
        l
      );
      a.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (t.defaultPrevented) {
                if (Ie !== 0) {
                  var u = new FormData(l, i);
                  ui(
                    e,
                    {
                      pending: !0,
                      data: u,
                      method: l.method,
                      action: n
                    },
                    null,
                    u
                  );
                }
              } else
                typeof n == "function" && (s.preventDefault(), u = new FormData(l, i), ui(
                  e,
                  {
                    pending: !0,
                    data: u,
                    method: l.method,
                    action: n
                  },
                  n,
                  u
                ));
            },
            currentTarget: l
          }
        ]
      });
    }
  }
  for (var es = 0; es < V1.length; es++) {
    var ts = V1[es], q7 = ts.toLowerCase(), X7 = ts[0].toUpperCase() + ts.slice(1);
    WA(
      q7,
      "on" + X7
    );
  }
  WA(B6, "onAnimationEnd"), WA(O6, "onAnimationIteration"), WA(M6, "onAnimationStart"), WA("dblclick", "onDoubleClick"), WA("focusin", "onFocus"), WA("focusout", "onBlur"), WA(U2, "onTransitionRun"), WA(x2, "onTransitionStart"), WA(B2, "onTransitionCancel"), WA(W6, "onTransitionEnd"), Dt("onMouseEnter", ["mouseout", "mouseover"]), Dt("onMouseLeave", ["mouseout", "mouseover"]), Dt("onPointerEnter", ["pointerout", "pointerover"]), Dt("onPointerLeave", ["pointerout", "pointerover"]), tt(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), tt(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), tt("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), tt(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), tt(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), tt(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ll = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), z7 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ll)
  );
  function g5(a, A) {
    A = (A & 4) !== 0;
    for (var e = 0; e < a.length; e++) {
      var t = a[e], l = t.event;
      t = t.listeners;
      a: {
        var n = void 0;
        if (A)
          for (var i = t.length - 1; 0 <= i; i--) {
            var s = t[i], u = s.instance, m = s.currentTarget;
            if (s = s.listener, u !== n && l.isPropagationStopped())
              break a;
            n = s, l.currentTarget = m;
            try {
              n(l);
            } catch (k) {
              Zl(k);
            }
            l.currentTarget = null, n = u;
          }
        else
          for (i = 0; i < t.length; i++) {
            if (s = t[i], u = s.instance, m = s.currentTarget, s = s.listener, u !== n && l.isPropagationStopped())
              break a;
            n = s, l.currentTarget = m;
            try {
              n(l);
            } catch (k) {
              Zl(k);
            }
            l.currentTarget = null, n = u;
          }
      }
    }
  }
  function pa(a, A) {
    var e = A[a6];
    e === void 0 && (e = A[a6] = /* @__PURE__ */ new Set());
    var t = a + "__bubble";
    e.has(t) || (m5(A, a, 2, !1), e.add(t));
  }
  function ls(a, A, e) {
    var t = 0;
    A && (t |= 4), m5(
      e,
      a,
      t,
      A
    );
  }
  var Rn = "_reactListening" + Math.random().toString(36).slice(2);
  function ns(a) {
    if (!a[Rn]) {
      a[Rn] = !0, t6.forEach(function(e) {
        e !== "selectionchange" && (z7.has(e) || ls(e, !1, a), ls(e, !0, a));
      });
      var A = a.nodeType === 9 ? a : a.ownerDocument;
      A === null || A[Rn] || (A[Rn] = !0, ls("selectionchange", !1, A));
    }
  }
  function m5(a, A, e, t) {
    switch (nu(A)) {
      case 2:
        var l = _8;
        break;
      case 8:
        l = y8;
        break;
      default:
        l = Ns;
    }
    e = l.bind(
      null,
      A,
      e,
      a
    ), l = void 0, !c1 || A !== "touchstart" && A !== "touchmove" && A !== "wheel" || (l = !0), t ? l !== void 0 ? a.addEventListener(A, e, {
      capture: !0,
      passive: l
    }) : a.addEventListener(A, e, !0) : l !== void 0 ? a.addEventListener(A, e, {
      passive: l
    }) : a.addEventListener(A, e, !1);
  }
  function is(a, A, e, t, l) {
    var n = t;
    if ((A & 1) === 0 && (A & 2) === 0 && t !== null)
      a: for (; ; ) {
        if (t === null) return;
        var i = t.tag;
        if (i === 3 || i === 4) {
          var s = t.stateNode.containerInfo;
          if (s === l) break;
          if (i === 4)
            for (i = t.return; i !== null; ) {
              var u = i.tag;
              if ((u === 3 || u === 4) && i.stateNode.containerInfo === l)
                return;
              i = i.return;
            }
          for (; s !== null; ) {
            if (i = et(s), i === null) return;
            if (u = i.tag, u === 5 || u === 6 || u === 26 || u === 27) {
              t = n = i;
              continue a;
            }
            s = s.parentNode;
          }
        }
        t = t.return;
      }
    m6(function() {
      var m = n, k = d1(e), S = [];
      a: {
        var f = Q6.get(a);
        if (f !== void 0) {
          var v = El, L = a;
          switch (a) {
            case "keypress":
              if (Dl(e) === 0) break a;
            case "keydown":
            case "keyup":
              v = f2;
              break;
            case "focusin":
              L = "focus", v = F1;
              break;
            case "focusout":
              L = "blur", v = F1;
              break;
            case "beforeblur":
            case "afterblur":
              v = F1;
              break;
            case "click":
              if (e.button === 2) break a;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              v = v6;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              v = e2;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              v = v2;
              break;
            case B6:
            case O6:
            case M6:
              v = n2;
              break;
            case W6:
              v = k2;
              break;
            case "scroll":
            case "scrollend":
              v = a2;
              break;
            case "wheel":
              v = y2;
              break;
            case "copy":
            case "cut":
            case "paste":
              v = s2;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              v = k6;
              break;
            case "submit":
              v = F2;
              break;
            case "toggle":
            case "beforetoggle":
              v = N2;
          }
          var O = (A & 4) !== 0, sa = !O && (a === "scroll" || a === "scrollend"), g = O ? f !== null ? f + "Capture" : null : f;
          O = [];
          for (var d = m, b; d !== null; ) {
            var y = d;
            if (b = y.stateNode, y = y.tag, y !== 5 && y !== 26 && y !== 27 || b === null || g === null || (y = T0(d, g), y != null && O.push(
              nl(d, y, b)
            )), sa) break;
            d = d.return;
          }
          0 < O.length && (f = new v(
            f,
            L,
            null,
            e,
            k
          ), S.push({ event: f, listeners: O }));
        }
      }
      if ((A & 7) === 0) {
        a: {
          if (v = a === "mouseover" || a === "pointerover", f = a === "mouseout" || a === "pointerout", v && e !== o1 && (L = e.relatedTarget || e.fromElement) && (et(L) || L[qt]))
            break a;
          (f || v) && (L = k.window === k ? k : (v = k.ownerDocument) ? v.defaultView || v.parentWindow : window, f ? (v = e.relatedTarget || e.toElement, f = m, v = v ? et(v) : null, v !== null && (sa = q(v), O = v.tag, v !== sa || O !== 5 && O !== 27 && O !== 6) && (v = null)) : (f = null, v = m), f !== v && (O = v6, y = "onMouseLeave", g = "onMouseEnter", d = "mouse", (a === "pointerout" || a === "pointerover") && (O = k6, y = "onPointerLeave", g = "onPointerEnter", d = "pointer"), sa = f == null ? L : N0(f), b = v == null ? L : N0(v), L = new O(
            y,
            d + "leave",
            f,
            e,
            k
          ), L.target = sa, L.relatedTarget = b, y = null, et(k) === m && (O = new O(
            g,
            d + "enter",
            v,
            e,
            k
          ), O.target = b, O.relatedTarget = sa, y = O), sa = y, O = f && v ? ga(
            f,
            v,
            D7
          ) : null, f !== null && F5(
            S,
            L,
            f,
            O,
            !1
          ), v !== null && sa !== null && F5(
            S,
            sa,
            v,
            O,
            !0
          )));
        }
        a: {
          if (f = m ? N0(m) : window, v = f.nodeName && f.nodeName.toLowerCase(), v === "select" || v === "input" && f.type === "file")
            var U = X6;
          else if (V6(f))
            if (z6)
              U = R2;
            else {
              U = E2;
              var fa = j2;
            }
          else
            v = f.nodeName, !v || v.toLowerCase() !== "input" || f.type !== "checkbox" && f.type !== "radio" ? m && u1(m.elementType) && (U = X6) : U = L2;
          if (U && (U = U(a, m))) {
            q6(
              S,
              U,
              e,
              k
            );
            break a;
          }
          fa && fa(a, f, m);
        }
        switch (fa = m ? N0(m) : window, a) {
          case "focusin":
            (V6(fa) || fa.contentEditable === "true") && (Ct = fa, S1 = m, L0 = null);
            break;
          case "focusout":
            L0 = S1 = Ct = null;
            break;
          case "mousedown":
            N1 = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            N1 = !1, U6(S, e, k);
            break;
          case "selectionchange":
            if (C2) break;
          case "keydown":
          case "keyup":
            U6(S, e, k);
        }
        var P;
        if (v1)
          a: {
            switch (a) {
              case "compositionstart":
                var aa = "onCompositionStart";
                break a;
              case "compositionend":
                aa = "onCompositionEnd";
                break a;
              case "compositionupdate":
                aa = "onCompositionUpdate";
                break a;
            }
            aa = void 0;
          }
        else
          Zt ? N6(a, e) && (aa = "onCompositionEnd") : a === "keydown" && e.keyCode === 229 && (aa = "onCompositionStart");
        aa && (_6 && e.locale !== "ko" && (Zt || aa !== "onCompositionStart" ? aa === "onCompositionEnd" && Zt && (P = F6()) : (qe = k, f1 = "value" in qe ? qe.value : qe.textContent, Zt = !0)), fa = Zn(m, aa), 0 < fa.length && (aa = new h6(
          aa,
          a,
          null,
          e,
          k
        ), S.push({ event: aa, listeners: fa }), P ? aa.data = P : (P = T6(e), P !== null && (aa.data = P)))), (P = V2 ? q2(a, e) : X2(a, e)) && (aa = Zn(m, "onBeforeInput"), 0 < aa.length && (fa = new h6(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          k
        ), S.push({
          event: fa,
          listeners: aa
        }), fa.data = P)), V7(
          S,
          a,
          m,
          e,
          k
        );
      }
      g5(S, A);
    });
  }
  function nl(a, A, e) {
    return {
      instance: a,
      listener: A,
      currentTarget: e
    };
  }
  function Zn(a, A) {
    for (var e = A + "Capture", t = []; a !== null; ) {
      var l = a, n = l.stateNode;
      if (l = l.tag, l !== 5 && l !== 26 && l !== 27 || n === null || (l = T0(a, e), l != null && t.unshift(
        nl(a, l, n)
      ), l = T0(a, A), l != null && t.push(
        nl(a, l, n)
      )), a.tag === 3) return t;
      a = a.return;
    }
    return [];
  }
  function D7(a) {
    if (a === null) return null;
    do
      a = a.return;
    while (a && a.tag !== 5 && a.tag !== 27);
    return a || null;
  }
  function F5(a, A, e, t, l) {
    for (var n = A._reactName, i = []; e !== null && e !== t; ) {
      var s = e, u = s.alternate, m = s.stateNode;
      if (s = s.tag, u !== null && u === t) break;
      s !== 5 && s !== 26 && s !== 27 || m === null || (u = m, l ? (m = T0(e, n), m != null && i.unshift(
        nl(e, m, u)
      )) : l || (m = T0(e, n), m != null && i.push(
        nl(e, m, u)
      ))), e = e.return;
    }
    i.length !== 0 && a.push({ event: A, listeners: i });
  }
  var j7 = /\r\n?/g, E7 = /\u0000|\uFFFD/g;
  function b5(a) {
    return (typeof a == "string" ? a : "" + a).replace(j7, `
`).replace(E7, "");
  }
  function v5(a, A) {
    return A = b5(A), b5(a) === A;
  }
  function Xa(a, A, e, t, l, n) {
    switch (e) {
      case "children":
        if (typeof t == "string")
          A === "body" || A === "textarea" && t === "" || Et(a, t);
        else if (typeof t == "number" || typeof t == "bigint")
          A !== "body" && Et(a, "" + t);
        else return;
        break;
      case "className":
        ql(a, "class", t);
        break;
      case "tabIndex":
        ql(a, "tabindex", t);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ql(a, e, t);
        break;
      case "style":
        f6(a, t, n);
        return;
      case "data":
        if (A !== "object") {
          ql(a, "data", t);
          break;
        }
      case "src":
      case "href":
        if (t === "" && (A !== "a" || e !== "href")) {
          a.removeAttribute(e);
          break;
        }
        if (t == null || typeof t == "function" || typeof t == "symbol" || typeof t == "boolean") {
          a.removeAttribute(e);
          break;
        }
        t = Xl(t), a.setAttribute(e, t);
        break;
      case "action":
      case "formAction":
        if (typeof t == "function") {
          a.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (A !== "input" && Xa(a, A, "name", l.name, l, null), Xa(
            a,
            A,
            "formEncType",
            l.formEncType,
            l,
            null
          ), Xa(
            a,
            A,
            "formMethod",
            l.formMethod,
            l,
            null
          ), Xa(
            a,
            A,
            "formTarget",
            l.formTarget,
            l,
            null
          )) : (Xa(a, A, "encType", l.encType, l, null), Xa(a, A, "method", l.method, l, null), Xa(a, A, "target", l.target, l, null)));
        if (t == null || typeof t == "symbol" || typeof t == "boolean") {
          a.removeAttribute(e);
          break;
        }
        t = Xl(t), a.setAttribute(e, t);
        break;
      case "onClick":
        t != null && (a.onclick = YA);
        return;
      case "onScroll":
        t != null && pa("scroll", a);
        return;
      case "onScrollEnd":
        t != null && pa("scrollend", a);
        return;
      case "dangerouslySetInnerHTML":
        if (t != null) {
          if (typeof t != "object" || !("__html" in t))
            throw Error(o(61));
          if (e = t.__html, e != null) {
            if (l.children != null) throw Error(o(60));
            n?.__html !== e && (a.innerHTML = e);
          }
        }
        break;
      case "multiple":
        a.multiple = t && typeof t != "function" && typeof t != "symbol";
        break;
      case "muted":
        a.muted = t && typeof t != "function" && typeof t != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (t == null || typeof t == "function" || typeof t == "boolean" || typeof t == "symbol") {
          a.removeAttribute("xlink:href");
          break;
        }
        e = Xl(t), a.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        t != null && typeof t != "function" && typeof t != "symbol" ? a.setAttribute(e, t) : a.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        t && typeof t != "function" && typeof t != "symbol" ? a.setAttribute(e, "") : a.removeAttribute(e);
        break;
      case "capture":
      case "download":
        t === !0 ? a.setAttribute(e, "") : t !== !1 && t != null && typeof t != "function" && typeof t != "symbol" ? a.setAttribute(e, t) : a.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        t != null && typeof t != "function" && typeof t != "symbol" && !isNaN(t) && 1 <= t ? a.setAttribute(e, t) : a.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        t == null || typeof t == "function" || typeof t == "symbol" || isNaN(t) ? a.removeAttribute(e) : a.setAttribute(e, t);
        break;
      case "popover":
        pa("beforetoggle", a), pa("toggle", a), Vl(a, "popover", t);
        break;
      case "xlinkActuate":
        oe(
          a,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          t
        );
        break;
      case "xlinkArcrole":
        oe(
          a,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          t
        );
        break;
      case "xlinkRole":
        oe(
          a,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          t
        );
        break;
      case "xlinkShow":
        oe(
          a,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          t
        );
        break;
      case "xlinkTitle":
        oe(
          a,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          t
        );
        break;
      case "xlinkType":
        oe(
          a,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          t
        );
        break;
      case "xmlBase":
        oe(
          a,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          t
        );
        break;
      case "xmlLang":
        oe(
          a,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          t
        );
        break;
      case "xmlSpace":
        oe(
          a,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          t
        );
        break;
      case "is":
        Vl(a, "is", t);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = wu.get(e) || e, Vl(a, e, t);
        else return;
    }
    ka = !0;
  }
  function ss(a, A, e, t, l, n) {
    switch (e) {
      case "style":
        f6(a, t, n);
        return;
      case "dangerouslySetInnerHTML":
        if (t != null) {
          if (typeof t != "object" || !("__html" in t))
            throw Error(o(61));
          if (e = t.__html, e != null) {
            if (l.children != null) throw Error(o(60));
            n?.__html !== e && (a.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof t == "string") Et(a, t);
        else if (typeof t == "number" || typeof t == "bigint")
          Et(a, "" + t);
        else return;
        break;
      case "onScroll":
        t != null && pa("scroll", a);
        return;
      case "onScrollEnd":
        t != null && pa("scrollend", a);
        return;
      case "onClick":
        t != null && (a.onclick = YA);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!l6.hasOwnProperty(e))
          a: {
            if (e[0] === "o" && e[1] === "n" && (l = e.endsWith("Capture"), n = e.slice(2, l ? e.length - 7 : void 0), A = a[gA] || null, A = A != null ? A[e] : null, typeof A == "function" && a.removeEventListener(n, A, l), typeof t == "function")) {
              typeof A != "function" && A !== null && (e in a ? a[e] = null : a.hasAttribute(e) && a.removeAttribute(e)), a.addEventListener(n, t, l);
              break a;
            }
            ka = !0, e in a ? a[e] = t : t === !0 ? a.setAttribute(e, "") : Vl(a, e, t);
          }
        return;
    }
    ka = !0;
  }
  function iA(a, A, e) {
    switch (A) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        pa("error", a), pa("load", a);
        var t = !1, l = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  t = !0;
                  break;
                case "srcSet":
                  l = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, A));
                default:
                  Xa(a, A, n, i, e, null);
              }
          }
        l && Xa(a, A, "srcSet", e.srcSet, e, null), t && Xa(a, A, "src", e.src, e, null);
        return;
      case "input":
        pa("invalid", a);
        var s = n = i = l = null, u = null, m = null;
        for (t in e)
          if (e.hasOwnProperty(t)) {
            var k = e[t];
            if (k != null)
              switch (t) {
                case "name":
                  l = k;
                  break;
                case "type":
                  i = k;
                  break;
                case "checked":
                  u = k;
                  break;
                case "defaultChecked":
                  m = k;
                  break;
                case "value":
                  n = k;
                  break;
                case "defaultValue":
                  s = k;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (k != null)
                    throw Error(o(137, A));
                  break;
                default:
                  Xa(a, A, t, k, e, null);
              }
          }
        o6(
          a,
          n,
          s,
          u,
          m,
          i,
          l,
          !1
        );
        return;
      case "select":
        pa("invalid", a), t = i = n = null;
        for (l in e)
          if (e.hasOwnProperty(l) && (s = e[l], s != null))
            switch (l) {
              case "value":
                n = s;
                break;
              case "defaultValue":
                i = s;
                break;
              case "multiple":
                t = s;
              default:
                Xa(a, A, l, s, e, null);
            }
        A = n, e = i, a.multiple = !!t, A != null ? jt(a, !!t, A, !1) : e != null && jt(a, !!t, e, !0);
        return;
      case "textarea":
        pa("invalid", a), n = l = t = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (s = e[i], s != null))
            switch (i) {
              case "value":
                t = s;
                break;
              case "defaultValue":
                l = s;
                break;
              case "children":
                n = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(o(91));
                break;
              default:
                Xa(a, A, i, s, e, null);
            }
        p6(a, t, l, n);
        return;
      case "option":
        for (u in e)
          e.hasOwnProperty(u) && (t = e[u], t != null) && (u === "selected" ? a.selected = t && typeof t != "function" && typeof t != "symbol" : Xa(a, A, u, t, e, null));
        return;
      case "dialog":
        pa("beforetoggle", a), pa("toggle", a), pa("cancel", a), pa("close", a);
        break;
      case "iframe":
      case "object":
        pa("load", a);
        break;
      case "video":
      case "audio":
        for (t = 0; t < ll.length; t++)
          pa(ll[t], a);
        break;
      case "image":
        pa("error", a), pa("load", a);
        break;
      case "details":
        pa("toggle", a);
        break;
      case "embed":
      case "source":
      case "link":
        pa("error", a), pa("load", a);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (m in e)
          if (e.hasOwnProperty(m) && (t = e[m], t != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, A));
              default:
                Xa(a, A, m, t, e, null);
            }
        return;
      default:
        if (u1(A)) {
          for (k in e)
            e.hasOwnProperty(k) && (t = e[k], t !== void 0 && ss(
              a,
              A,
              k,
              t,
              e,
              void 0
            ));
          return;
        }
    }
    for (s in e)
      e.hasOwnProperty(s) && (t = e[s], t != null && Xa(a, A, s, t, e, null));
  }
  var L7 = {};
  function R7(a, A, e, t) {
    switch (A) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var l = null, n = null, i = null, s = null, u = null, m = null, k = null;
        for (v in e) {
          var S = e[v];
          if (e.hasOwnProperty(v) && S != null)
            switch (v) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                u = S;
              default:
                t.hasOwnProperty(v) || Xa(a, A, v, null, t, S);
            }
        }
        for (var f in t) {
          var v = t[f];
          if (S = e[f], t.hasOwnProperty(f) && (v != null || S != null))
            switch (f) {
              case "type":
                v !== S && (ka = !0), n = v;
                break;
              case "name":
                v !== S && (ka = !0), l = v;
                break;
              case "checked":
                v !== S && (ka = !0), m = v;
                break;
              case "defaultChecked":
                v !== S && (ka = !0), k = v;
                break;
              case "value":
                v !== S && (ka = !0), i = v;
                break;
              case "defaultValue":
                v !== S && (ka = !0), s = v;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(o(137, A));
                break;
              default:
                v !== S && Xa(
                  a,
                  A,
                  f,
                  v,
                  t,
                  S
                );
            }
        }
        s1(
          a,
          i,
          s,
          u,
          m,
          k,
          n,
          l
        );
        return;
      case "select":
        v = i = s = f = null;
        for (n in e)
          if (u = e[n], e.hasOwnProperty(n) && u != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                v = u;
              default:
                t.hasOwnProperty(n) || Xa(
                  a,
                  A,
                  n,
                  null,
                  t,
                  u
                );
            }
        for (l in t)
          if (n = t[l], u = e[l], t.hasOwnProperty(l) && (n != null || u != null))
            switch (l) {
              case "value":
                n !== u && (ka = !0), f = n;
                break;
              case "defaultValue":
                n !== u && (ka = !0), s = n;
                break;
              case "multiple":
                n !== u && (ka = !0), i = n;
              default:
                n !== u && Xa(
                  a,
                  A,
                  l,
                  n,
                  t,
                  u
                );
            }
        A = s, e = i, t = v, f != null ? jt(a, !!e, f, !1) : !!t != !!e && (A != null ? jt(a, !!e, A, !0) : jt(a, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        v = f = null;
        for (s in e)
          if (l = e[s], e.hasOwnProperty(s) && l != null && !t.hasOwnProperty(s))
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                Xa(a, A, s, null, t, l);
            }
        for (i in t)
          if (l = t[i], n = e[i], t.hasOwnProperty(i) && (l != null || n != null))
            switch (i) {
              case "value":
                l !== n && (ka = !0), f = l;
                break;
              case "defaultValue":
                l !== n && (ka = !0), v = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(o(91));
                break;
              default:
                l !== n && Xa(a, A, i, l, t, n);
            }
        d6(a, f, v);
        return;
      case "option":
        for (var L in e)
          f = e[L], e.hasOwnProperty(L) && f != null && !t.hasOwnProperty(L) && (L === "selected" ? a.selected = !1 : Xa(
            a,
            A,
            L,
            null,
            t,
            f
          ));
        for (u in t)
          f = t[u], v = e[u], t.hasOwnProperty(u) && f !== v && (f != null || v != null) && (u === "selected" ? (f !== v && (ka = !0), a.selected = f && typeof f != "function" && typeof f != "symbol") : Xa(
            a,
            A,
            u,
            f,
            t,
            v
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var O in e)
          f = e[O], e.hasOwnProperty(O) && f != null && !t.hasOwnProperty(O) && Xa(a, A, O, null, t, f);
        for (m in t)
          if (f = t[m], v = e[m], t.hasOwnProperty(m) && f !== v && (f != null || v != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (f != null)
                  throw Error(o(137, A));
                break;
              default:
                Xa(
                  a,
                  A,
                  m,
                  f,
                  t,
                  v
                );
            }
        return;
      default:
        if (u1(A)) {
          for (var sa in e)
            f = e[sa], e.hasOwnProperty(sa) && f !== void 0 && !t.hasOwnProperty(sa) && ss(
              a,
              A,
              sa,
              void 0,
              t,
              f
            );
          for (k in t)
            f = t[k], v = e[k], !t.hasOwnProperty(k) || f === v || f === void 0 && v === void 0 || ss(
              a,
              A,
              k,
              f,
              t,
              v
            );
          return;
        }
    }
    for (var g in e)
      f = e[g], e.hasOwnProperty(g) && f != null && !t.hasOwnProperty(g) && Xa(a, A, g, null, t, f);
    for (S in t)
      f = t[S], v = e[S], !t.hasOwnProperty(S) || f === v || f == null && v == null || Xa(a, A, S, f, t, v);
  }
  function h5(a) {
    switch (a) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Z7() {
    if (typeof performance.getEntriesByType == "function") {
      for (var a = 0, A = 0, e = performance.getEntriesByType("resource"), t = 0; t < e.length; t++) {
        var l = e[t], n = l.transferSize, i = l.initiatorType, s = l.duration;
        if (n && s && h5(i)) {
          for (i = 0, s = l.responseEnd, t += 1; t < e.length; t++) {
            var u = e[t], m = u.startTime;
            if (m > s) break;
            var k = u.transferSize, S = u.initiatorType;
            k && h5(S) && (u = u.responseEnd, i += k * (u < s ? 1 : (s - m) / (u - m)));
          }
          if (--t, A += 8 * (n + i) / (l.duration / 1e3), a++, 10 < a) break;
        }
      }
      if (0 < a) return A / a / 1e6;
    }
    return navigator.connection && (a = navigator.connection.downlink, typeof a == "number") ? a : 5;
  }
  var rs = null, us = null;
  function il(a) {
    return a.nodeType === 9 ? a : a.ownerDocument;
  }
  function k5(a) {
    switch (a) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function _5(a, A) {
    if (a === 0)
      switch (A) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return a === 1 && A === "foreignObject" ? 0 : a;
  }
  function y5(a, A, e, t) {
    return e = il(
      e
    ).createElement(a), e[AA] = t, e[gA] = A, iA(e, a, A), Ja(e), e;
  }
  function os(a, A) {
    return a === "textarea" || a === "noscript" || typeof A.children == "string" || typeof A.children == "number" || typeof A.children == "bigint" || typeof A.dangerouslySetInnerHTML == "object" && A.dangerouslySetInnerHTML !== null && A.dangerouslySetInnerHTML.__html != null;
  }
  var ds = null;
  function C7() {
    var a = window.event;
    return a && a.type === "popstate" ? a === ds ? !1 : (ds = a, !0) : (ds = null, !1);
  }
  var ps = typeof setTimeout == "function" ? setTimeout : void 0, U7 = typeof clearTimeout == "function" ? clearTimeout : void 0, S5 = typeof Promise == "function" ? Promise : void 0, N5 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ps, x7 = typeof queueMicrotask == "function" ? queueMicrotask : typeof S5 < "u" ? function(a) {
    return S5.resolve(null).then(a).catch(B7);
  } : ps;
  function B7(a) {
    setTimeout(function() {
      throw a;
    });
  }
  function Pe(a) {
    return a === "head";
  }
  function T5(a, A) {
    var e = A, t = 0;
    do {
      var l = e.nextSibling;
      if (a.removeChild(e), l && l.nodeType === 8)
        if (e = l.data, e === "/$" || e === "/&") {
          if (t === 0) {
            a.removeChild(l), m0(A);
            return;
          }
          t--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          t++;
        else if (e === "html")
          hs(
            a.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = a.ownerDocument.head, hs(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, s = n.nodeName;
            n[S0] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && hs(a.ownerDocument.body);
      e = l;
    } while (e);
    m0(A);
  }
  function V5(a, A) {
    var e = a;
    a = 0;
    do {
      var t = e.nextSibling;
      if (e.nodeType === 1 ? A ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (A ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), t && t.nodeType === 8)
        if (e = t.data, e === "/$") {
          if (a === 0) break;
          a--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || a++;
      e = t;
    } while (e);
  }
  function q5(a, A, e) {
    if (A = CSS.escape(A) !== A ? "r-" + btoa(A).replace(/=/g, "") : A, a.style.viewTransitionName = A, e != null && (a.style.viewTransitionClass = e), e = getComputedStyle(a), e.display === "inline") {
      if (A = a.getClientRects(), A.length === 1) var t = 1;
      else
        for (var l = t = 0; l < A.length; l++) {
          var n = A[l];
          0 < n.width && 0 < n.height && t++;
        }
      t === 1 && (a = a.style, a.display = A.length === 1 ? "inline-block" : "block", a.marginTop = "-" + e.paddingTop, a.marginBottom = "-" + e.paddingBottom);
    }
  }
  function X5(a, A) {
    a = a.style, A = A.style;
    var e = A != null ? A.hasOwnProperty("viewTransitionName") ? A.viewTransitionName : A.hasOwnProperty("view-transition-name") ? A["view-transition-name"] : null : null;
    a.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = A != null ? A.hasOwnProperty("viewTransitionClass") ? A.viewTransitionClass : A.hasOwnProperty("view-transition-class") ? A["view-transition-class"] : null : null, a.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), a.display === "inline-block" && (A == null ? a.display = a.margin = "" : (e = A.display, a.display = e == null || typeof e == "boolean" ? "" : e, e = A.margin, e != null ? a.margin = e : (e = A.hasOwnProperty("marginTop") ? A.marginTop : A["margin-top"], a.marginTop = e == null || typeof e == "boolean" ? "" : e, A = A.hasOwnProperty("marginBottom") ? A.marginBottom : A["margin-bottom"], a.marginBottom = A == null || typeof A == "boolean" ? "" : A)));
  }
  function O7(a, A, e) {
    return e = e.ownerDocument.defaultView, {
      rect: a,
      abs: A.position === "absolute" || A.position === "fixed",
      clip: A.clipPath !== "none" || A.overflow !== "visible" || A.filter !== "none" || A.mask !== "none" || A.mask !== "none" || A.borderRadius !== "0px",
      view: 0 <= a.bottom && 0 <= a.right && a.top <= e.innerHeight && a.left <= e.innerWidth
    };
  }
  function cs(a) {
    var A = a.getBoundingClientRect(), e = getComputedStyle(a);
    return O7(A, e, a);
  }
  function M7(a) {
    return a.documentElement.clientHeight;
  }
  function W7(a) {
    this.addEventListener("load", a), this.addEventListener("error", a);
  }
  function Q7(a, A, e, t, l, n, i, s, u) {
    var m = A.nodeType === 9 ? A : A.ownerDocument;
    try {
      var k = m.startViewTransition({
        update: function() {
          var f = m.defaultView, v = f.navigation && f.navigation.transition, L = m.fonts.status;
          t();
          var O = [];
          if (L === "loaded" && (M7(m), m.fonts.status === "loading" && O.push(m.fonts.ready)), L = O.length, a !== null)
            for (var sa = a.suspenseyImages, g = 0, d = 0; d < sa.length; d++) {
              var b = sa[d];
              if (!b.complete) {
                var y = b.getBoundingClientRect();
                if (0 < y.bottom && 0 < y.right && y.top < f.innerHeight && y.left < f.innerWidth) {
                  if (g += G5(b), g > xn) {
                    O.length = L;
                    break;
                  }
                  b = new Promise(
                    W7.bind(b)
                  ), O.push(b);
                }
              }
            }
          if (0 < O.length)
            return f = Promise.race([
              Promise.all(O),
              new Promise(function(U) {
                return setTimeout(U, 500);
              })
            ]).then(l, l), (v ? Promise.allSettled([v.finished, f]) : f).then(n, n);
          if (l(), v)
            return v.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      m.__reactViewTransition = k;
      var S = [];
      return k.ready.then(
        function() {
          for (var f = m.documentElement.getAnimations({
            subtree: !0
          }), v = 0; v < f.length; v++) {
            var L = f[v], O = L.effect, sa = O.pseudoElement;
            if (sa != null && sa.startsWith("::view-transition")) {
              S.push(L), L = O.getKeyframes();
              for (var g = sa = void 0, d = !0, b = 0; b < L.length; b++) {
                var y = L[b], U = y.width;
                if (sa === void 0) sa = U;
                else if (sa !== U) {
                  d = !1;
                  break;
                }
                if (U = y.height, g === void 0) g = U;
                else if (g !== U) {
                  d = !1;
                  break;
                }
                delete y.width, delete y.height, y.transform === "none" && delete y.transform;
              }
              d && sa !== void 0 && g !== void 0 && (O.setKeyframes(L), d = getComputedStyle(
                O.target,
                O.pseudoElement
              ), d.width !== sa || d.height !== g) && (d = L[0], d.width = sa, d.height = g, d = L[L.length - 1], d.width = sa, d.height = g, O.setKeyframes(L));
            }
          }
          i();
        },
        function(f) {
          m.__reactViewTransition === k && (m.__reactViewTransition = null);
          try {
            typeof f == "object" && f !== null && f.name === "InvalidStateError" && (f.message === "View transition was skipped because document visibility state is hidden." || f.message === "Skipping view transition because document visibility state has become hidden." || f.message === "Skipping view transition because viewport size changed." || f.message === "Transition was aborted because of invalid state") && (f = null), f !== null && u(f);
          } finally {
            t(), l(), i();
          }
        }
      ), k.finished.finally(function() {
        for (var f = 0; f < S.length; f++)
          S[f].cancel();
        m.__reactViewTransition === k && (m.__reactViewTransition = null), s();
      }), k;
    } catch {
      return t(), l(), i(), null;
    }
  }
  function yt(a, A) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + a + "(" + A + ")";
  }
  yt.prototype.animate = function(a, A) {
    return A = typeof A == "number" ? { duration: A } : B({}, A), A.pseudoElement = this._selector, this._scope.animate(a, A);
  }, yt.prototype.getAnimations = function() {
    for (var a = this._scope, A = this._selector, e = a.getAnimations({ subtree: !0 }), t = [], l = 0; l < e.length; l++) {
      var n = e[l].effect;
      n !== null && n.target === a && n.pseudoElement === A && t.push(e[l]);
    }
    return t;
  }, yt.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function z5(a) {
    return {
      name: a,
      group: new yt("group", a),
      imagePair: new yt("image-pair", a),
      old: new yt("old", a),
      new: new yt("new", a)
    };
  }
  function jA(a) {
    this._fragmentFiber = a, this._observers = this._eventListeners = null;
  }
  jA.prototype.addEventListener = function(a, A, e) {
    var t = null, l = null;
    if (!(e != null && typeof e != "boolean" && (t = e.signal || null, t !== null && t.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (j5(n, a, A, e) === -1) {
        var i = this, s = A;
        e != null && typeof e != "boolean" && e.once === !0 && (s = function(u) {
          i.removeEventListener(
            a,
            A,
            e
          ), typeof A == "function" ? A.call(this, u) : A.handleEvent(u);
        }), t !== null && (l = i.removeEventListener.bind(
          i,
          a,
          A,
          e
        ), t.addEventListener("abort", l, { once: !0 }), l = t.removeEventListener.bind(t, "abort", l)), t = o0(e), n.push({
          type: a,
          listener: A,
          optionsOrUseCapture: e,
          attachedListener: s,
          cleanup: l
        }), h(
          this._fragmentFiber.child,
          !1,
          K7,
          a,
          s,
          t
        );
      }
      this._eventListeners = n;
    }
  };
  function K7(a, A, e, t) {
    return x(a).addEventListener(
      A,
      e,
      t
    ), !1;
  }
  jA.prototype.removeEventListener = function(a, A, e) {
    var t = this._eventListeners;
    if (t !== null && (A = j5(
      t,
      a,
      A,
      e
    ), A !== -1)) {
      var l = t[A];
      e = l.attachedListener;
      var n = l.cleanup;
      l = o0(l.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        H7,
        a,
        e,
        l
      ), t.splice(A, 1), n !== null && n();
    }
  };
  function H7(a, A, e, t) {
    return x(a).removeEventListener(
      A,
      e,
      t
    ), !1;
  }
  function o0(a) {
    return a != null && typeof a != "boolean" && (a.once === !0 || a.signal instanceof AbortSignal) ? { capture: a.capture, passive: a.passive } : a;
  }
  function D5(a) {
    return a == null ? "c=0" : typeof a == "boolean" ? "c=" + (a ? "1" : "0") : "c=" + (a.capture ? "1" : "0");
  }
  function j5(a, A, e, t) {
    if (a.length === 0) return -1;
    t = D5(t);
    for (var l = 0; l < a.length; l++) {
      var n = a[l];
      if (n.type === A && n.listener === e && D5(n.optionsOrUseCapture) === t)
        return l;
    }
    return -1;
  }
  jA.prototype.dispatchEvent = function(a) {
    var A = R(
      this._fragmentFiber
    );
    if (A === null) return !0;
    A = x(A);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !a.bubbles) {
      var t = A.nodeType === 9 ? A.createComment("") : document.createTextNode("");
      if (e)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          t.addEventListener(
            n.type,
            n.attachedListener,
            o0(n.optionsOrUseCapture)
          );
        }
      if (A.appendChild(t), a = t.dispatchEvent(a), e)
        for (l = 0; l < e.length; l++)
          n = e[l], t.removeEventListener(
            n.type,
            n.attachedListener,
            o0(n.optionsOrUseCapture)
          );
      return A.removeChild(t), a;
    }
    return A.dispatchEvent(a);
  }, jA.prototype.focus = function(a) {
    h(
      this._fragmentFiber.child,
      !0,
      E5,
      a,
      void 0,
      void 0
    );
  };
  function E5(a, A) {
    return a.tag === 6 ? !1 : (a = x(a), l8(a, A));
  }
  jA.prototype.focusLast = function(a) {
    var A = [];
    h(
      this._fragmentFiber.child,
      !0,
      fs,
      A,
      void 0,
      void 0
    );
    for (var e = A.length - 1; 0 <= e && !E5(A[e], a); e--) ;
  };
  function fs(a, A) {
    return A.push(a), !1;
  }
  jA.prototype.blur = function() {
    var a = R(
      this._fragmentFiber
    );
    a !== null && (a = x(a), a = il(a).activeElement, a !== null && h(
      this._fragmentFiber.child,
      !1,
      I7,
      a,
      void 0,
      void 0
    ));
  };
  function I7(a, A) {
    return a.tag === 6 ? !1 : (a = x(a), a === A || a.contains(A) ? (A.blur(), !0) : !1);
  }
  jA.prototype.observeUsing = function(a) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(a), h(
      this._fragmentFiber.child,
      !1,
      P7,
      a,
      void 0,
      void 0
    );
  };
  function P7(a, A) {
    return a.tag === 6 || (a = x(a), A.observe(a)), !1;
  }
  jA.prototype.unobserveUsing = function(a) {
    var A = this._observers;
    if (A !== null && A.has(a)) {
      A.delete(a), h(
        this._fragmentFiber.child,
        !1,
        J7,
        a,
        void 0,
        void 0
      );
      for (var e = A = 0; e < PA.length; e++) {
        var t = PA[e];
        t.fragmentInstance === this && t.observer === a ? a.unobserve(t.instance) : PA[A++] = t;
      }
      PA.length = A;
    }
  };
  function J7(a, A) {
    return a.tag === 6 || (a = x(a), A.unobserve(a)), !1;
  }
  var PA = [], gs = !1;
  function G7(a, A, e) {
    PA.push({
      fragmentInstance: a,
      observer: A,
      instance: e
    }), gs || (gs = !0, n8(function() {
      gs = !1;
      var t = PA;
      PA = [];
      for (var l = 0; l < t.length; l++) {
        var n = t[l];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  jA.prototype.getClientRects = function() {
    var a = [];
    return h(
      this._fragmentFiber.child,
      !1,
      Y7,
      a,
      void 0,
      void 0
    ), a;
  };
  function Y7(a, A) {
    if (a.tag === 6) {
      a = a.stateNode;
      var e = a.ownerDocument.createRange();
      e.selectNodeContents(a), A.push.apply(A, e.getClientRects());
    } else
      a = x(a), A.push.apply(A, a.getClientRects());
    return !1;
  }
  jA.prototype.getRootNode = function(a) {
    var A = R(
      this._fragmentFiber
    );
    return A === null ? this : x(A).getRootNode(a);
  }, jA.prototype.compareDocumentPosition = function(a) {
    var A = R(
      this._fragmentFiber
    );
    if (A === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    h(
      this._fragmentFiber.child,
      !1,
      fs,
      e,
      void 0,
      void 0
    );
    var t = x(A);
    if (e.length === 0) {
      if (e = t, ra(this._fragmentFiber)) {
        a: {
          for (A = this._fragmentFiber.return; A !== null; ) {
            if (A.tag === 4) {
              A = A.stateNode.containerInfo;
              break a;
            }
            if (A.tag === 3 || A.tag === 5 || A.tag === 27)
              break;
            A = A.return;
          }
          A = null;
        }
        A != null && (e = A);
      }
      A = this._fragmentFiber;
      var l = t = e.compareDocumentPosition(a);
      return e === a ? l = Node.DOCUMENT_POSITION_CONTAINS : t & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = ua(A)[1], e === null ? l = Node.DOCUMENT_POSITION_PRECEDING : (a = x(e).compareDocumentPosition(
        a
      ), l = a === 0 || a & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    A = x(e[0]), l = x(e[e.length - 1]);
    var n = ra(this._fragmentFiber) ? A.parentElement : t;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    t = n.compareDocumentPosition(A) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = A.compareDocumentPosition(a), s = l.compareDocumentPosition(a), u = i & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = t && n && i & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, A = t && A === a || n && l === a || u || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !t && A === a || !n && l === a ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, A & Node.DOCUMENT_POSITION_DISCONNECTED || A & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || w7(
      A,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      a
    ) ? A : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function w7(a, A, e, t, l) {
    var n = et(l);
    if (a & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        a: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === A || n.alternate === A)) {
              e = !0;
              break a;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (a & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = l.ownerDocument, l === n || l === n.documentElement || l === n.body;
      a: {
        for (n = A, A = R(A); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== A && n.alternate !== A)) {
            n = !0;
            break a;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return a & Node.DOCUMENT_POSITION_PRECEDING ? ((A = !!n) && !(A = n === e) && (A = ga(
      e,
      n,
      H
    ), A === null ? A = !1 : (h(
      A,
      !0,
      E,
      n,
      e
    ), n = W, W = null, A = n !== null)), A) : a & Node.DOCUMENT_POSITION_FOLLOWING ? ((A = !!n) && !(A = n === t) && (A = ga(
      t,
      n,
      H
    ), A === null ? A = !1 : (h(
      A,
      !0,
      X,
      n,
      t
    ), n = W, la = W = null, A = n !== null)), A) : !1;
  }
  function L5(a, A) {
    var e = a.ownerDocument.createRange();
    e.selectNodeContents(a), a = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + a.left,
      A ? window.scrollY + a.top : window.scrollY + a.bottom - window.innerHeight
    );
  }
  jA.prototype.scrollIntoView = function(a) {
    if (typeof a == "object") throw Error(o(566));
    var A = [];
    h(
      this._fragmentFiber.child,
      !1,
      fs,
      A,
      void 0,
      void 0
    );
    var e = a !== !1;
    if (A.length === 0) {
      var t = ua(
        this._fragmentFiber
      );
      if (t = e ? t[1] || t[0] || R(this._fragmentFiber) : t[0] || t[1], t === null) return;
      if (t.tag === 6) {
        a = x(t), L5(a, e);
        return;
      }
      if (t = x(t), t.nodeType !== 9) {
        if (t.nodeType === 11) {
          e = "host" in t ? t.host : null, e !== null && e.scrollIntoView(a);
          return;
        }
        t.scrollIntoView(a);
      }
    }
    for (t = e ? A.length - 1 : 0; t !== (e ? -1 : A.length); ) {
      var l = A[t];
      l.tag === 6 ? (l = x(l), L5(l, e)) : x(l).scrollIntoView(a), t += e ? -1 : 1;
    }
  };
  function $7(a, A) {
    return a = x(a), R5(a, A), !1;
  }
  function R5(a, A) {
    a.reactFragments == null && (a.reactFragments = /* @__PURE__ */ new Set()), a.reactFragments.add(A);
  }
  function Z5(a, A) {
    var e = A._eventListeners;
    if (e !== null)
      for (var t = 0; t < e.length; t++) {
        var l = e[t];
        a.addEventListener(
          l.type,
          l.attachedListener,
          o0(l.optionsOrUseCapture)
        );
      }
    a.nodeType !== 3 && (e = A._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, s = 0; s < PA.length; s++) {
        var u = PA[s];
        (u.fragmentInstance !== A || u.observer !== n || u.instance !== a) && (PA[i++] = u);
      }
      PA.length = i, n.observe(a);
    }), R5(a, A));
  }
  function a8(a, A) {
    var e = A._eventListeners;
    if (e !== null)
      for (var t = 0; t < e.length; t++) {
        var l = e[t];
        a.removeEventListener(
          l.type,
          l.attachedListener,
          o0(l.optionsOrUseCapture)
        );
      }
    a.nodeType !== 3 && (e = A._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? G7(
        A,
        n,
        a
      ) : n.unobserve(a);
    }), a.reactFragments != null && a.reactFragments.delete(A));
  }
  function ms(a) {
    var A = a.firstChild;
    for (A && A.nodeType === 10 && (A = A.nextSibling); A; ) {
      var e = A;
      switch (A = A.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ms(e), Tl(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      a.removeChild(e);
    }
  }
  function A8(a, A, e, t) {
    for (; a.nodeType === 1; ) {
      var l = e;
      if (a.nodeName.toLowerCase() !== A.toLowerCase()) {
        if (!t && (a.nodeName !== "INPUT" || a.type !== "hidden"))
          break;
      } else if (t) {
        if (!a[S0])
          switch (A) {
            case "meta":
              if (!a.hasAttribute("itemprop")) break;
              return a;
            case "link":
              if (n = a.getAttribute("rel"), n === "stylesheet" && a.hasAttribute("data-precedence"))
                break;
              if (n !== l.rel || a.getAttribute("href") !== (l.href == null || l.href === "" ? null : l.href) || a.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin) || a.getAttribute("title") !== (l.title == null ? null : l.title))
                break;
              return a;
            case "style":
              if (a.hasAttribute("data-precedence")) break;
              return a;
            case "script":
              if (n = a.getAttribute("src"), (n !== (l.src == null ? null : l.src) || a.getAttribute("type") !== (l.type == null ? null : l.type) || a.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin)) && n && a.hasAttribute("async") && !a.hasAttribute("itemprop"))
                break;
              return a;
            default:
              return a;
          }
      } else if (A === "input" && a.type === "hidden") {
        var n = l.name == null ? null : "" + l.name;
        if (l.type === "hidden" && a.getAttribute("name") === n)
          return a;
      } else return a;
      if (a = BA(a.nextSibling), a === null) break;
    }
    return null;
  }
  function e8(a, A, e) {
    if (A === "") return null;
    for (; a.nodeType !== 3; )
      if ((a.nodeType !== 1 || a.nodeName !== "INPUT" || a.type !== "hidden") && !e || (a = BA(a.nextSibling), a === null)) return null;
    return a;
  }
  function C5(a, A) {
    for (; a.nodeType !== 8; )
      if ((a.nodeType !== 1 || a.nodeName !== "INPUT" || a.type !== "hidden") && !A || (a = BA(a.nextSibling), a === null)) return null;
    return a;
  }
  function Fs(a) {
    return a.data === "$?" || a.data === "$~";
  }
  function bs(a) {
    return a.data === "$!" || a.data === "$?" && a.ownerDocument.readyState !== "loading";
  }
  function t8(a, A) {
    var e = a.ownerDocument;
    if (a.data === "$~") a._reactRetry = A;
    else if (a.data !== "$?" || e.readyState !== "loading")
      A();
    else {
      var t = function() {
        A(), e.removeEventListener("DOMContentLoaded", t);
      };
      e.addEventListener("DOMContentLoaded", t), a._reactRetry = t;
    }
  }
  function BA(a) {
    for (; a != null; a = a.nextSibling) {
      var A = a.nodeType;
      if (A === 1 || A === 3) break;
      if (A === 8) {
        if (A = a.data, A === "$" || A === "$!" || A === "$?" || A === "$~" || A === "&" || A === "F!" || A === "F")
          break;
        if (A === "/$" || A === "/&") return null;
      }
    }
    return a;
  }
  var vs = null;
  function U5(a) {
    a = a.nextSibling;
    for (var A = 0; a; ) {
      if (a.nodeType === 8) {
        var e = a.data;
        if (e === "/$" || e === "/&") {
          if (A === 0)
            return BA(a.nextSibling);
          A--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || A++;
      }
      a = a.nextSibling;
    }
    return null;
  }
  function x5(a) {
    a = a.previousSibling;
    for (var A = 0; a; ) {
      if (a.nodeType === 8) {
        var e = a.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (A === 0) return a;
          A--;
        } else e !== "/$" && e !== "/&" || A++;
      }
      a = a.previousSibling;
    }
    return null;
  }
  function l8(a, A) {
    function e() {
      t = !0;
    }
    if (a.ownerDocument.activeElement === a) return !0;
    var t = !1;
    try {
      a.ownerDocument.addEventListener("focus", e, !0), (a.focus || HTMLElement.prototype.focus).call(a, A);
    } finally {
      a.ownerDocument.removeEventListener("focus", e, !0);
    }
    return t;
  }
  function n8(a) {
    N5(function() {
      N5(function(A) {
        return a(A);
      });
    });
  }
  function B5(a, A, e) {
    switch (A = il(e), a) {
      case "html":
        if (a = A.documentElement, !a) throw Error(o(452));
        return a;
      case "head":
        if (a = A.head, !a) throw Error(o(453));
        return a;
      case "body":
        if (a = A.body, !a) throw Error(o(454));
        return a;
      default:
        throw Error(o(451));
    }
  }
  function O5(a, A, e) {
    for (var t in e) {
      var l = e[t];
      e.hasOwnProperty(t) && l != null && Xa(a, A, t, null, L7, l);
    }
    e.dangerouslySetInnerHTML != null && (a.textContent = ""), a.onclick === YA && (a.onclick = null), Tl(a);
  }
  function hs(a) {
    for (var A = a.attributes; A.length; )
      a.removeAttributeNode(A[0]);
    Tl(a);
  }
  var OA = /* @__PURE__ */ new Map(), M5 = /* @__PURE__ */ new Set();
  function sl(a) {
    if (typeof a.getRootNode == "function") {
      var A = a.getRootNode();
      if (A.nodeType === 9 || A.nodeType === 11) return A;
    }
    return a.nodeType === 9 ? a : a.ownerDocument;
  }
  var ye = ea.d;
  ea.d = {
    f: i8,
    r: s8,
    D: r8,
    C: u8,
    L: o8,
    m: d8,
    X: c8,
    S: p8,
    M: f8
  };
  function i8() {
    var a = ye.f(), A = zn();
    return a || A;
  }
  function s8(a) {
    var A = Xt(a);
    A !== null && A.tag === 5 && A.type === "form" ? Q3(A) : ye.r(a);
  }
  var d0 = typeof document > "u" ? null : document;
  function W5(a, A, e) {
    var t = d0;
    if (t && typeof A == "string" && A) {
      var l = EA(A);
      l = 'link[rel="' + a + '"][href="' + l + '"]', typeof e == "string" && (l += '[crossorigin="' + e + '"]'), M5.has(l) || (M5.add(l), a = { rel: a, crossOrigin: e, href: A }, t.querySelector(l) === null && (A = t.createElement("link"), iA(A, "link", a), Ja(A), t.head.appendChild(A)));
    }
  }
  function r8(a) {
    ye.D(a), W5("dns-prefetch", a, null);
  }
  function u8(a, A) {
    ye.C(a, A), W5("preconnect", a, A);
  }
  function o8(a, A, e) {
    ye.L(a, A, e);
    var t = d0;
    if (t && a && A) {
      var l = 'link[rel="preload"][as="' + EA(A) + '"]';
      A === "image" && e && e.imageSrcSet ? (l += '[imagesrcset="' + EA(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (l += '[imagesizes="' + EA(
        e.imageSizes
      ) + '"]')) : l += '[href="' + EA(a) + '"]';
      var n = l;
      switch (A) {
        case "style":
          n = p0(a);
          break;
        case "script":
          n = c0(a);
      }
      if (!(OA.has(n) || (a = B(
        {
          rel: "preload",
          href: A === "image" && e && e.imageSrcSet ? void 0 : a,
          as: A
        },
        e
      ), OA.set(n, a), t.querySelector(l) !== null || A === "style" && t.querySelector(rl(n)) || A === "script" && t.querySelector(ul(n))))) {
        var i = t.createElement("link");
        iA(i, "link", a), A === "style" && (i[Nl] = !0, i.onload = i.onerror = function() {
          e6(i);
        }), Ja(i), t.head.appendChild(i);
      }
    }
  }
  function d8(a, A) {
    ye.m(a, A);
    var e = d0;
    if (e && a) {
      var t = A && typeof A.as == "string" ? A.as : "script", l = 'link[rel="modulepreload"][as="' + EA(t) + '"][href="' + EA(a) + '"]', n = l;
      switch (t) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = c0(a);
      }
      if (!OA.has(n) && (a = B({ rel: "modulepreload", href: a }, A), OA.set(n, a), e.querySelector(l) === null)) {
        switch (t) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(ul(n)))
              return;
        }
        t = e.createElement("link"), iA(t, "link", a), Ja(t), e.head.appendChild(t);
      }
    }
  }
  function p8(a, A, e) {
    ye.S(a, A, e);
    var t = d0;
    if (t && a) {
      var l = zt(t).hoistableStyles, n = p0(a);
      A = A || "default";
      var i = l.get(n);
      if (!i) {
        var s = { loading: 0, preload: null };
        if (i = t.querySelector(
          rl(n)
        ))
          s.loading = 5;
        else {
          a = B(
            { rel: "stylesheet", href: a, "data-precedence": A },
            e
          ), (e = OA.get(n)) && ks(a, e);
          var u = i = t.createElement("link");
          Ja(u), iA(u, "link", a), u._p = new Promise(function(m, k) {
            u.onload = m, u.onerror = k;
          }), u.addEventListener("load", function() {
            s.loading |= 1;
          }), u.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, Cn(i, A, t);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: s
        }, l.set(n, i);
      }
    }
  }
  function c8(a, A) {
    ye.X(a, A);
    var e = d0;
    if (e && a) {
      var t = zt(e).hoistableScripts, l = c0(a), n = t.get(l);
      n || (n = e.querySelector(ul(l)), n || (a = B({ src: a, async: !0 }, A), (A = OA.get(l)) && _s(a, A), n = e.createElement("script"), Ja(n), iA(n, "link", a), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, t.set(l, n));
    }
  }
  function f8(a, A) {
    ye.M(a, A);
    var e = d0;
    if (e && a) {
      var t = zt(e).hoistableScripts, l = c0(a), n = t.get(l);
      n || (n = e.querySelector(ul(l)), n || (a = B({ src: a, async: !0, type: "module" }, A), (A = OA.get(l)) && _s(a, A), n = e.createElement("script"), Ja(n), iA(n, "link", a), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, t.set(l, n));
    }
  }
  function Q5(a, A, e, t) {
    var l = (l = Ne.current) ? sl(l) : null;
    if (!l) throw Error(o(446));
    switch (a) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = p0(e.href), A = zt(
          l
        ).hoistableStyles, t = A.get(e), t || (t = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, A.set(e, t)), t) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          a = p0(e.href);
          var n = zt(
            l
          ).hoistableStyles, i = n.get(a);
          if (i || (l = l.ownerDocument || l, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(a, i), (n = l.querySelector(
            rl(a)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = OA.get(a), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, OA.set(a, n)), g8(
            l,
            a,
            n,
            i.state
          ))), A && t === null)
            throw Error(o(528, ""));
          return i;
        }
        if (A && t !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return A = e.async, e = e.src, typeof e == "string" && A && typeof A != "function" && typeof A != "symbol" ? (e = c0(e), A = zt(
          l
        ).hoistableScripts, t = A.get(e), t || (t = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, A.set(e, t)), t) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, a));
    }
  }
  function p0(a) {
    return 'href="' + EA(a) + '"';
  }
  function rl(a) {
    return 'link[rel="stylesheet"][' + a + "]";
  }
  function K5(a) {
    return B({}, a, {
      "data-precedence": a.precedence,
      precedence: null
    });
  }
  function g8(a, A, e, t) {
    if (A = a.querySelector(
      'link[rel="preload"][as="style"][' + A + "]"
    )) {
      if (A[Nl] !== !0) {
        t.loading = 1;
        return;
      }
    } else
      A = a.createElement("link"), A[Nl] = !0, A.onload = A.onerror = e6.bind(null, A), iA(A, "link", e), Ja(A), a.head.appendChild(A);
    t.preload = A, A.addEventListener("load", function() {
      return t.loading |= 1;
    }), A.addEventListener("error", function() {
      return t.loading |= 2;
    });
  }
  function c0(a) {
    return '[src="' + EA(a) + '"]';
  }
  function ul(a) {
    return "script[async]" + a;
  }
  function H5(a, A, e) {
    if (A.count++, A.instance === null)
      switch (A.type) {
        case "style":
          var t = a.querySelector(
            'style[data-href~="' + EA(e.href) + '"]'
          );
          if (t)
            return A.instance = t, Ja(t), t;
          var l = B({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return t = (a.ownerDocument || a).createElement(
            "style"
          ), Ja(t), iA(t, "style", l), Cn(t, e.precedence, a), A.instance = t;
        case "stylesheet":
          l = p0(e.href);
          var n = a.querySelector(
            rl(l)
          );
          if (n)
            return A.state.loading |= 4, A.instance = n, Ja(n), n;
          t = K5(e), (l = OA.get(l)) && ks(t, l), n = (a.ownerDocument || a).createElement("link"), Ja(n);
          var i = n;
          return i._p = new Promise(function(s, u) {
            i.onload = s, i.onerror = u;
          }), iA(n, "link", t), A.state.loading |= 4, Cn(n, e.precedence, a), A.instance = n;
        case "script":
          return n = c0(e.src), (l = a.querySelector(
            ul(n)
          )) ? (A.instance = l, Ja(l), l) : (t = e, (l = OA.get(n)) && (t = B({}, e), _s(t, l)), a = a.ownerDocument || a, l = a.createElement("script"), Ja(l), iA(l, "link", t), a.head.appendChild(l), A.instance = l);
        case "void":
          return null;
        default:
          throw Error(o(443, A.type));
      }
    else
      A.type === "stylesheet" && (A.state.loading & 4) === 0 && (t = A.instance, A.state.loading |= 4, Cn(t, e.precedence, a));
    return A.instance;
  }
  function Cn(a, A, e) {
    for (var t = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), l = t.length ? t[t.length - 1] : null, n = l, i = 0; i < t.length; i++) {
      var s = t[i];
      if (s.dataset.precedence === A) n = s;
      else if (n !== l) break;
    }
    n ? n.parentNode.insertBefore(a, n.nextSibling) : (A = e.nodeType === 9 ? e.head : e, A.insertBefore(a, A.firstChild));
  }
  function ks(a, A) {
    a.crossOrigin == null && (a.crossOrigin = A.crossOrigin), a.referrerPolicy == null && (a.referrerPolicy = A.referrerPolicy), a.title == null && (a.title = A.title);
  }
  function _s(a, A) {
    a.crossOrigin == null && (a.crossOrigin = A.crossOrigin), a.referrerPolicy == null && (a.referrerPolicy = A.referrerPolicy), a.integrity == null && (a.integrity = A.integrity);
  }
  var Un = null;
  function I5(a, A, e) {
    if (Un === null) {
      var t = /* @__PURE__ */ new Map(), l = Un = /* @__PURE__ */ new Map();
      l.set(e, t);
    } else
      l = Un, t = l.get(e), t || (t = /* @__PURE__ */ new Map(), l.set(e, t));
    if (t.has(a)) return t;
    for (t.set(a, null), e = e.getElementsByTagName(a), l = 0; l < e.length; l++) {
      var n = e[l];
      if (!(n[S0] || n[AA] || a === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(A) || "";
        i = a + i;
        var s = t.get(i);
        s ? s.push(n) : t.set(i, [n]);
      }
    }
    return t;
  }
  function ys(a, A, e) {
    a = a.ownerDocument || a, a.head.insertBefore(
      e,
      A === "title" ? a.querySelector("head > title") : null
    );
  }
  function m8(a, A, e) {
    if (e === 1 || A.itemProp != null) return !1;
    switch (a) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof A.precedence != "string" || typeof A.href != "string" || A.href === "")
          break;
        return !0;
      case "link":
        if (typeof A.rel != "string" || typeof A.href != "string" || A.href === "" || A.onLoad || A.onError)
          break;
        return A.rel === "stylesheet" ? (a = A.disabled, typeof A.precedence == "string" && a == null) : !0;
      case "script":
        if (A.async && typeof A.async != "function" && typeof A.async != "symbol" && !A.onLoad && !A.onError && A.src && typeof A.src == "string")
          return !0;
    }
    return !1;
  }
  function P5(a, A) {
    return a === "img" && A.src != null && A.src !== "" && A.onLoad == null && A.loading !== "lazy";
  }
  function J5(a) {
    return !(a.type === "stylesheet" && (a.state.loading & 3) === 0);
  }
  function G5(a) {
    return (a.width || 100) * (a.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Y5(a, A) {
    typeof A.decode == "function" && (a.imgCount++, A.complete || (a.imgBytes += G5(A), a.suspenseyImages.push(A)), a = v8.bind(a), A.decode().then(a, a));
  }
  function F8(a, A, e, t) {
    if (e.type === "stylesheet" && (typeof t.media != "string" || matchMedia(t.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var l = p0(t.href), n = A.querySelector(
          rl(l)
        );
        if (n) {
          A = n._p, A !== null && typeof A == "object" && typeof A.then == "function" && (a.count++, a = ol.bind(a), A.then(a, a)), e.state.loading |= 4, e.instance = n, Ja(n);
          return;
        }
        n = A.ownerDocument || A, t = K5(t), (l = OA.get(l)) && ks(t, l), n = n.createElement("link"), Ja(n);
        var i = n;
        i._p = new Promise(function(s, u) {
          i.onload = s, i.onerror = u;
        }), iA(n, "link", t), e.instance = n;
      }
      a.stylesheets === null && (a.stylesheets = /* @__PURE__ */ new Map()), a.stylesheets.set(e, A), (A = e.state.preload) && (e.state.loading & 3) === 0 && (a.count++, e = ol.bind(a), A.addEventListener("load", e), A.addEventListener("error", e));
    }
  }
  var xn = 0;
  function b8(a, A) {
    return a.stylesheets && a.count === 0 && On(a, a.stylesheets), 0 < a.count || 0 < a.imgCount ? function(e) {
      var t = setTimeout(function() {
        if (a.stylesheets && On(a, a.stylesheets), a.unsuspend) {
          var n = a.unsuspend;
          a.unsuspend = null, n();
        }
      }, 6e4 + A);
      0 < a.imgBytes && xn === 0 && (xn = 62500 * Z7());
      var l = setTimeout(
        function() {
          if (a.waitingForImages = !1, a.count === 0 && (a.stylesheets && On(a, a.stylesheets), a.unsuspend)) {
            var n = a.unsuspend;
            a.unsuspend = null, n();
          }
        },
        (a.imgBytes > xn ? 50 : 800) + A
      );
      return a.unsuspend = e, function() {
        a.unsuspend = null, clearTimeout(t), clearTimeout(l);
      };
    } : null;
  }
  function w5(a) {
    if (a.count === 0 && (a.imgCount === 0 || !a.waitingForImages)) {
      if (a.stylesheets) On(a, a.stylesheets);
      else if (a.unsuspend) {
        var A = a.unsuspend;
        a.unsuspend = null, A();
      }
    }
  }
  function ol() {
    this.count--, w5(this);
  }
  function v8() {
    this.imgCount--, w5(this);
  }
  var Bn = null;
  function On(a, A) {
    a.stylesheets = null, a.unsuspend !== null && (a.count++, Bn = /* @__PURE__ */ new Map(), A.forEach(h8, a), Bn = null, ol.call(a));
  }
  function h8(a, A) {
    if (!(A.state.loading & 4)) {
      var e = Bn.get(a);
      if (e) var t = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Bn.set(a, e);
        for (var l = a.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < l.length; n++) {
          var i = l[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), t = i);
        }
        t && e.set(null, t);
      }
      l = A.instance, i = l.getAttribute("data-precedence"), n = e.get(i) || t, n === t && e.set(null, l), e.set(i, l), this.count++, t = ol.bind(this), l.addEventListener("load", t), l.addEventListener("error", t), n ? n.parentNode.insertBefore(l, n.nextSibling) : (a = a.nodeType === 9 ? a.head : a, a.insertBefore(l, a.firstChild)), A.state.loading |= 4;
    }
  }
  var f0 = {
    $$typeof: ba,
    Provider: null,
    Consumer: null,
    _currentValue: re,
    _currentValue2: re,
    _threadCount: 0
  };
  function k8(a, A, e, t, l, n, i, s, u) {
    this.tag = 1, this.containerInfo = a, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = t1(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = t1(0), this.hiddenUpdates = t1(null), this.identifierPrefix = t, this.onUncaughtError = l, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = u, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function $5(a, A, e, t, l, n, i, s, u, m, k, S) {
    return a = new k8(
      a,
      A,
      e,
      i,
      u,
      m,
      k,
      S,
      s
    ), A = 1, n === !0 && (A |= 24), n = mA(3, null, null, A), a.current = n, n.stateNode = a, A = U1(), A.refCount++, a.pooledCache = A, A.refCount++, n.memoizedState = {
      element: t,
      isDehydrated: e,
      cache: A
    }, M1(n), a;
  }
  function au(a) {
    return a ? (a = Bt, a) : Bt;
  }
  function Au(a, A, e, t, l, n) {
    l = au(l), t.context === null ? t.context = l : t.pendingContext = l, t = Ze(A), t.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (t.callback = n), e = Ce(a, t, A), e !== null && (hA(e, a, A), O0(e, a, A));
  }
  function eu(a, A) {
    if (a = a.memoizedState, a !== null && a.dehydrated !== null) {
      var e = a.retryLane;
      a.retryLane = e !== 0 && e < A ? e : A;
    }
  }
  function Ss(a, A) {
    eu(a, A), (a = a.alternate) && eu(a, A);
  }
  function tu(a) {
    if (a.tag === 13 || a.tag === 31) {
      var A = it(a, 67108864);
      A !== null && hA(A, a, 67108864), Ss(a, 67108864);
    }
  }
  function lu(a) {
    if (a.tag === 13 || a.tag === 31) {
      var A = DA();
      A = l1(A);
      var e = it(a, A);
      e !== null && hA(e, a, A), Ss(a, A);
    }
  }
  var g0 = !0;
  function _8(a, A, e, t) {
    var l = Q.T;
    Q.T = null;
    var n = ea.p;
    try {
      ea.p = 2, Ns(a, A, e, t);
    } finally {
      ea.p = n, Q.T = l;
    }
  }
  function y8(a, A, e, t) {
    var l = Q.T;
    Q.T = null;
    var n = ea.p;
    try {
      ea.p = 8, Ns(a, A, e, t);
    } finally {
      ea.p = n, Q.T = l;
    }
  }
  function Ns(a, A, e, t) {
    if (g0) {
      var l = Ts(t);
      if (l === null)
        is(
          a,
          A,
          t,
          Mn,
          e
        ), iu(a, t);
      else if (N8(
        l,
        a,
        A,
        e,
        t
      ))
        t.stopPropagation();
      else if (iu(a, t), A & 4 && -1 < S8.indexOf(a)) {
        for (; l !== null; ) {
          var n = Xt(l);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = At(n.pendingLanes);
                  if (i !== 0) {
                    var s = n;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; i; ) {
                      var u = 1 << 31 - SA(i);
                      s.entanglements[1] |= u, i &= ~u;
                    }
                    se(n), (ya & 6) === 0 && (Vn = _A() + 500, tl(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = it(n, 2), s !== null && hA(s, n, 2), zn(), Ss(n, 2);
            }
          if (n = Ts(t), n === null && is(
            a,
            A,
            t,
            Mn,
            e
          ), n === l) break;
          l = n;
        }
        l !== null && t.stopPropagation();
      } else
        is(
          a,
          A,
          t,
          null,
          e
        );
    }
  }
  function Ts(a) {
    return a = d1(a), Vs(a);
  }
  var Mn = null;
  function Vs(a) {
    if (Mn = null, a = et(a), a !== null) {
      var A = q(a);
      if (A === null) a = null;
      else {
        var e = A.tag;
        if (e === 13) {
          if (a = G(A), a !== null) return a;
          a = null;
        } else if (e === 31) {
          if (a = z(A), a !== null) return a;
          a = null;
        } else if (e === 3) {
          if (A.stateNode.current.memoizedState.isDehydrated)
            return A.tag === 3 ? A.stateNode.containerInfo : null;
          a = null;
        } else A !== a && (a = null);
      }
    }
    return Mn = a, null;
  }
  function nu(a) {
    switch (a) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Zu()) {
          case Qs:
            return 2;
          case Ks:
            return 8;
          case hl:
          case Cu:
            return 32;
          case Hs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var qs = !1, Je = null, Ge = null, Ye = null, dl = /* @__PURE__ */ new Map(), pl = /* @__PURE__ */ new Map(), we = [], S8 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function iu(a, A) {
    switch (a) {
      case "focusin":
      case "focusout":
        Je = null;
        break;
      case "dragenter":
      case "dragleave":
        Ge = null;
        break;
      case "mouseover":
      case "mouseout":
        Ye = null;
        break;
      case "pointerover":
      case "pointerout":
        dl.delete(A.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        pl.delete(A.pointerId);
    }
  }
  function cl(a, A, e, t, l, n) {
    return a === null || a.nativeEvent !== n ? (a = {
      blockedOn: A,
      domEventName: e,
      eventSystemFlags: t,
      nativeEvent: n,
      targetContainers: [l]
    }, A !== null && (A = Xt(A), A !== null && tu(A)), a) : (a.eventSystemFlags |= t, A = a.targetContainers, l !== null && A.indexOf(l) === -1 && A.push(l), a);
  }
  function N8(a, A, e, t, l) {
    switch (A) {
      case "focusin":
        return Je = cl(
          Je,
          a,
          A,
          e,
          t,
          l
        ), !0;
      case "dragenter":
        return Ge = cl(
          Ge,
          a,
          A,
          e,
          t,
          l
        ), !0;
      case "mouseover":
        return Ye = cl(
          Ye,
          a,
          A,
          e,
          t,
          l
        ), !0;
      case "pointerover":
        var n = l.pointerId;
        return dl.set(
          n,
          cl(
            dl.get(n) || null,
            a,
            A,
            e,
            t,
            l
          )
        ), !0;
      case "gotpointercapture":
        return n = l.pointerId, pl.set(
          n,
          cl(
            pl.get(n) || null,
            a,
            A,
            e,
            t,
            l
          )
        ), !0;
    }
    return !1;
  }
  function su(a) {
    var A = et(a.target);
    if (A !== null) {
      var e = q(A);
      if (e !== null) {
        if (A = e.tag, A === 13) {
          if (A = G(e), A !== null) {
            a.blockedOn = A, $s(a.priority, function() {
              lu(e);
            });
            return;
          }
        } else if (A === 31) {
          if (A = z(e), A !== null) {
            a.blockedOn = A, $s(a.priority, function() {
              lu(e);
            });
            return;
          }
        } else if (A === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          a.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    a.blockedOn = null;
  }
  function Wn(a) {
    if (a.blockedOn !== null) return !1;
    for (var A = a.targetContainers; 0 < A.length; ) {
      var e = Ts(a.nativeEvent);
      if (e === null) {
        e = a.nativeEvent;
        var t = new e.constructor(
          e.type,
          e
        );
        o1 = t, e.target.dispatchEvent(t), o1 = null;
      } else
        return A = Xt(e), A !== null && tu(A), a.blockedOn = e, !1;
      A.shift();
    }
    return !0;
  }
  function ru(a, A, e) {
    Wn(a) && e.delete(A);
  }
  function T8() {
    qs = !1, Je !== null && Wn(Je) && (Je = null), Ge !== null && Wn(Ge) && (Ge = null), Ye !== null && Wn(Ye) && (Ye = null), dl.forEach(ru), pl.forEach(ru);
  }
  function Qn(a, A) {
    a.blockedOn === A && (a.blockedOn = null, qs || (qs = !0, F.unstable_scheduleCallback(
      F.unstable_NormalPriority,
      T8
    )));
  }
  var Kn = null;
  function uu(a) {
    Kn !== a && (Kn = a, F.unstable_scheduleCallback(
      F.unstable_NormalPriority,
      function() {
        Kn === a && (Kn = null);
        for (var A = 0; A < a.length; A += 3) {
          var e = a[A], t = a[A + 1], l = a[A + 2];
          if (typeof t != "function") {
            if (Vs(t || e) === null)
              continue;
            break;
          }
          var n = Xt(e);
          n !== null && (a.splice(A, 3), A -= 3, ui(
            n,
            {
              pending: !0,
              data: l,
              method: e.method,
              action: t
            },
            t,
            l
          ));
        }
      }
    ));
  }
  function m0(a) {
    function A(u) {
      return Qn(u, a);
    }
    Je !== null && Qn(Je, a), Ge !== null && Qn(Ge, a), Ye !== null && Qn(Ye, a), dl.forEach(A), pl.forEach(A);
    for (var e = 0; e < we.length; e++) {
      var t = we[e];
      t.blockedOn === a && (t.blockedOn = null);
    }
    for (; 0 < we.length && (e = we[0], e.blockedOn === null); )
      su(e), e.blockedOn === null && we.shift();
    if (e = (a.ownerDocument || a).$$reactFormReplay, e != null)
      for (t = 0; t < e.length; t += 3) {
        var l = e[t], n = e[t + 1], i = l[gA] || null;
        if (typeof n == "function")
          i || uu(e);
        else if (i) {
          var s = null;
          if (n && n.hasAttribute("formAction")) {
            if (l = n, i = n[gA] || null)
              s = i.formAction;
            else if (Vs(l) !== null) continue;
          } else s = i.action;
          typeof s == "function" ? e[t + 1] = s : (e.splice(t, 3), t -= 3), uu(e);
        }
      }
  }
  function ou() {
    function a(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return l = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function A() {
      l !== null && (l(), l = null), t || setTimeout(e, 20);
    }
    function e() {
      if (!t && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var t = !1, l = null;
      return navigation.addEventListener("navigate", a), navigation.addEventListener("navigatesuccess", A), navigation.addEventListener("navigateerror", A), setTimeout(e, 100), function() {
        t = !0, navigation.removeEventListener("navigate", a), navigation.removeEventListener("navigatesuccess", A), navigation.removeEventListener("navigateerror", A), l !== null && (l(), l = null);
      };
    }
  }
  function Xs(a) {
    this._internalRoot = a;
  }
  Hn.prototype.render = Xs.prototype.render = function(a) {
    var A = this._internalRoot;
    if (A === null) throw Error(o(409));
    var e = A.current, t = DA();
    Au(e, t, a, A, null, null);
  }, Hn.prototype.unmount = Xs.prototype.unmount = function() {
    var a = this._internalRoot;
    if (a !== null) {
      this._internalRoot = null;
      var A = a.containerInfo;
      Au(a.current, 2, null, a, null, null), zn(), A[qt] = null;
    }
  };
  function Hn(a) {
    this._internalRoot = a;
  }
  Hn.prototype.unstable_scheduleHydration = function(a) {
    if (a) {
      var A = ws();
      a = { blockedOn: null, target: a, priority: A };
      for (var e = 0; e < we.length && A !== 0 && A < we[e].priority; e++) ;
      we.splice(e, 0, a), e === 0 && su(a);
    }
  };
  var du = _.version;
  if (du !== "19.3.1")
    throw Error(
      o(
        527,
        du,
        "19.3.1"
      )
    );
  ea.findDOMNode = function(a) {
    var A = a._reactInternals;
    if (A === void 0)
      throw typeof a.render == "function" ? Error(o(188)) : (a = Object.keys(a).join(","), Error(o(268, a)));
    return a = M(A), a = a !== null ? T(a) : null, a = a === null ? null : a.stateNode, a;
  };
  var V8 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Q,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var In = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!In.isDisabled && In.supportsFiber)
      try {
        k0 = In.inject(
          V8
        ), yA = In;
      } catch {
      }
  }
  return gl.createRoot = function(a, A) {
    if (!j(a)) throw Error(o(299));
    var e = !1, t = "", l = ar, n = Ar, i = er;
    return A != null && (A.unstable_strictMode === !0 && (e = !0), A.identifierPrefix !== void 0 && (t = A.identifierPrefix), A.onUncaughtError !== void 0 && (l = A.onUncaughtError), A.onCaughtError !== void 0 && (n = A.onCaughtError), A.onRecoverableError !== void 0 && (i = A.onRecoverableError)), A = $5(
      a,
      1,
      !1,
      null,
      null,
      e,
      t,
      null,
      l,
      n,
      i,
      ou
    ), a[qt] = A.current, ns(a), new Xs(A);
  }, gl.hydrateRoot = function(a, A, e) {
    if (!j(a)) throw Error(o(299));
    var t = !1, l = "", n = ar, i = Ar, s = er, u = null;
    return e != null && (e.unstable_strictMode === !0 && (t = !0), e.identifierPrefix !== void 0 && (l = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (s = e.onRecoverableError), e.formState !== void 0 && (u = e.formState)), A = $5(
      a,
      1,
      !0,
      A,
      e ?? null,
      t,
      l,
      u,
      n,
      i,
      s,
      ou
    ), A.context = au(null), e = A.current, t = DA(), t = l1(t), l = Ze(t), l.callback = null, Ce(e, l, t), e = t, A.current.lanes = e, y0(A, e), se(A), a[qt] = A.current, ns(a), new Hn(A);
  }, gl.version = "19.3.1", gl;
}
var ku;
function U8() {
  if (ku) return js.exports;
  ku = 1;
  function F() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(F);
      } catch (_) {
        console.error(_);
      }
  }
  return F(), js.exports = C8(), js.exports;
}
var x8 = U8();
const B8 = { tag: "svg", props: { xmlns: "http://www.w3.org/2000/svg", width: "0", height: "0", style: { position: "absolute", overflow: "hidden" }, "aria-hidden": "true" }, children: [{ tag: "symbol", props: { id: "ic-search", viewBox: "0 0 24 24" }, children: [{ tag: "circle", props: { cx: "10.8", cy: "10.8", r: "6.8" }, children: [] }, { tag: "path", props: { d: "m16 16 5 5" }, children: [] }] }, { tag: "symbol", props: { id: "ic-sun", viewBox: "0 0 24 24" }, children: [{ tag: "circle", props: { cx: "12", cy: "12", r: "4" }, children: [] }, { tag: "path", props: { d: "M12 2v2m0 16v2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M2 12h2m16 0h2M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5" }, children: [] }] }, { tag: "symbol", props: { id: "ic-moon", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "M20.5 15.8A8.7 8.7 0 0 1 8.2 3.5 8.8 8.8 0 1 0 20.5 15.8Z" }, children: [] }] }, { tag: "symbol", props: { id: "ic-layout", viewBox: "0 0 24 24" }, children: [{ tag: "rect", props: { x: "3", y: "3", width: "8", height: "8", rx: "2" }, children: [] }, { tag: "rect", props: { x: "13", y: "3", width: "8", height: "8", rx: "2" }, children: [] }, { tag: "rect", props: { x: "3", y: "13", width: "8", height: "8", rx: "2" }, children: [] }, { tag: "rect", props: { x: "13", y: "13", width: "8", height: "8", rx: "2" }, children: [] }] }, { tag: "symbol", props: { id: "ic-chart", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "M4 20V10m5 10V4m5 16v-7m5 7V7M2 20h20" }, children: [] }] }, { tag: "symbol", props: { id: "ic-data", viewBox: "0 0 24 24" }, children: [{ tag: "ellipse", props: { cx: "12", cy: "5", rx: "8", ry: "3" }, children: [] }, { tag: "path", props: { d: "M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" }, children: [] }] }, { tag: "symbol", props: { id: "ic-file", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7" }, children: [] }] }, { tag: "symbol", props: { id: "ic-info", viewBox: "0 0 24 24" }, children: [{ tag: "circle", props: { cx: "12", cy: "12", r: "9" }, children: [] }, { tag: "path", props: { d: "M12 11v6M12 7.5h.01" }, children: [] }] }, { tag: "symbol", props: { id: "ic-settings", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "M9.3 3h5.4l.7 2.1 1.8 1 2.2-.4 2.6 4.6-1.5 1.7v2l1.5 1.7-2.6 4.6-2.2-.4-1.8 1-.7 2.1H9.3l-.7-2.1-1.8-1-2.2.4L2 15.7 3.5 14v-2L2 10.3l2.6-4.6 2.2.4 1.8-1L9.3 3Z" }, children: [] }, { tag: "circle", props: { cx: "12", cy: "13", r: "3" }, children: [] }] }, { tag: "symbol", props: { id: "ic-arrow", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "m5 12 14 0m-6-6 6 6-6 6" }, children: [] }] }, { tag: "symbol", props: { id: "ic-up", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "m7 15 5-5 5 5M12 10v11M5 4h14" }, children: [] }] }, { tag: "symbol", props: { id: "ic-download", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "M12 3v13m-4-4 4 4 4-4M4 18v3h16v-3" }, children: [] }] }, { tag: "symbol", props: { id: "ic-calendar", viewBox: "0 0 24 24" }, children: [{ tag: "rect", props: { x: "3", y: "5", width: "18", height: "16", rx: "2" }, children: [] }, { tag: "path", props: { d: "M7 3v4m10-4v4M3 10h18" }, children: [] }] }, { tag: "symbol", props: { id: "ic-spark", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2Z" }, children: [] }] }, { tag: "symbol", props: { id: "ic-arrowup", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "M6 18 18 6M7 6h11v11" }, children: [] }] }, { tag: "symbol", props: { id: "ic-check", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "m5 12 4 4L19 6" }, children: [] }] }, { tag: "symbol", props: { id: "ic-menu", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "M4 6h16M4 12h16M4 18h16" }, children: [] }] }, { tag: "symbol", props: { id: "ic-close", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "M5 5l14 14M19 5 5 19" }, children: [] }] }, { tag: "symbol", props: { id: "ic-filter", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "M3 6h18M6 12h12M10 18h4" }, children: [] }] }] }, O8 = { tag: "header", props: { className: "topbar" }, children: [{ tag: "a", props: { className: "brand", href: "#overview", "aria-label": "FinSight halaman utama" }, children: [{ tag: "span", props: { className: "brand-mark" }, children: [{ tag: "svg", props: { fill: "none", "aria-hidden": "true", viewBox: "0 0 24 24" }, children: [{ tag: "path", props: { d: "M5 18V6h11M5 12h10M12 17l3-3 3 2 3-5", stroke: "white", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-linejoin": "round" }, children: [] }] }] }, { tag: "span", props: {}, children: ["FinSight"] }] }, { tag: "nav", props: { className: "topnav", "aria-label": "Navigasi utama" }, children: [{ tag: "button", props: { className: "active", "data-view": "overview", "aria-current": "page" }, children: ["Overview"] }, { tag: "button", props: { "data-view": "prediction" }, children: ["Prediction"] }, { tag: "button", props: { "data-view": "batch" }, children: ["Batch"] }, { tag: "button", props: { "data-view": "evaluation" }, children: ["Evaluation"] }, { tag: "button", props: { "data-view": "dataset" }, children: ["Dataset"] }, { tag: "button", props: { "data-view": "methodology" }, children: ["Methodology"] }] }, { tag: "div", props: { className: "header-right" }, children: [{ tag: "button", props: { className: "top-icon mobile-top-theme", id: "mobileTopTheme", style: { display: "none" }, title: "Ganti tema", "aria-label": "Ganti tema" }, children: [{ tag: "svg", props: { className: "icon small", id: "mobileTopThemeIcon" }, children: [{ tag: "use", props: { href: "#ic-sun" }, children: [] }] }] }, { tag: "button", props: { className: "top-icon", id: "openSearch", title: "Cari aplikasi atau model", "aria-label": "Cari aplikasi atau model" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-search" }, children: [] }] }] }, { tag: "button", props: { className: "top-icon", id: "openHelp", title: "Tentang preview", "aria-label": "Tentang preview" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-info" }, children: [] }] }] }, { tag: "div", props: { className: "account", "aria-label": "FinSight Research Workspace" }, children: [{ tag: "div", props: { className: "avatar" }, children: ["FS"] }, { tag: "div", props: { className: "account-text" }, children: [{ tag: "strong", props: {}, children: ["FinSight Research"] }, { tag: "span", props: {}, children: ["ABSA Workspace"] }] }, { tag: "svg", props: { className: "icon tiny", style: { color: "#93938e" } }, children: [{ tag: "use", props: { href: "#ic-arrow" }, children: [] }] }] }] }] }, M8 = { tag: "aside", props: { className: "rail", "aria-label": "Akses cepat" }, children: [{ tag: "div", props: { className: "rail-top" }, children: [{ tag: "button", props: { className: "rail-btn", id: "themeButton", title: "Ganti tema terang/gelap", "aria-label": "Ganti tema" }, children: [{ tag: "svg", props: { className: "icon", id: "themeIcon" }, children: [{ tag: "use", props: { href: "#ic-sun" }, children: [] }] }] }, { tag: "button", props: { className: "rail-btn", "data-upcoming": "Notifikasi", title: "Notifikasi", "aria-label": "Notifikasi" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-calendar" }, children: [] }] }] }] }, { tag: "div", props: { className: "rail-divider" }, children: [] }, { tag: "button", props: { className: "rail-btn active", "data-view": "overview", title: "Overview", "aria-label": "Overview", "aria-current": "page" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-layout" }, children: [] }] }] }, { tag: "button", props: { className: "rail-btn", "data-view": "evaluation", title: "Performa Model", "aria-label": "Performa Model" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-chart" }, children: [] }] }] }, { tag: "button", props: { className: "rail-btn", "data-view": "dataset", title: "Eksplorasi Dataset", "aria-label": "Eksplorasi Dataset" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-data" }, children: [] }] }] }, { tag: "button", props: { className: "rail-btn", "data-view": "methodology", title: "Metodologi", "aria-label": "Metodologi" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-file" }, children: [] }] }] }, { tag: "div", props: { className: "rail-end" }, children: [{ tag: "button", props: { className: "rail-btn", id: "sidebarHelp", title: "Keterangan data", "aria-label": "Keterangan data" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-info" }, children: [] }] }] }, { tag: "button", props: { className: "rail-btn", "data-upcoming": "Pengaturan", title: "Pengaturan", "aria-label": "Pengaturan" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-settings" }, children: [] }] }] }] }] }, W8 = { tag: "nav", props: { className: "mobile-actions", "aria-label": "Navigasi mobile" }, children: [{ tag: "button", props: { className: "active", "data-view": "overview", "aria-label": "Overview" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-layout" }, children: [] }] }] }, { tag: "button", props: { "data-view": "prediction", "aria-label": "Prediksi" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-spark" }, children: [] }] }] }, { tag: "button", props: { "data-view": "evaluation", "aria-label": "Evaluasi" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-chart" }, children: [] }] }] }, { tag: "button", props: { "data-view": "dataset", "aria-label": "Dataset" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-data" }, children: [] }] }] }, { tag: "button", props: { "data-view": "batch", "aria-label": "Prediksi Batch" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-file" }, children: [] }] }] }, { tag: "button", props: { "data-view": "methodology", "aria-label": "Metodologi" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-info" }, children: [] }] }] }, { tag: "button", props: { id: "mobileTheme", "aria-label": "Ganti tema", style: { display: "none" } }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-sun" }, children: [] }] }] }] }, Q8 = { tag: "div", props: { className: "toast", role: "status", id: "toast" }, children: [] }, K8 = { tag: "div", props: { className: "search-overlay", id: "searchOverlay", role: "dialog", "aria-modal": "true", "aria-label": "Cari aplikasi atau model" }, children: [{ tag: "div", props: { className: "search-modal" }, children: [{ tag: "div", props: { className: "search-bar" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-search" }, children: [] }] }, { tag: "input", props: { id: "searchInput", type: "search", autocomplete: "off", placeholder: "Cari aplikasi atau konfigurasi model…", "aria-label": "Kata kunci pencarian" }, children: [] }, { tag: "button", props: { className: "top-icon", id: "closeSearch", "aria-label": "Tutup pencarian", style: { width: "25px", height: "25px" } }, children: [{ tag: "svg", props: { className: "icon small" }, children: [{ tag: "use", props: { href: "#ic-close" }, children: [] }] }] }] }, { tag: "div", props: { className: "search-results", id: "searchResults" }, children: [{ tag: "div", props: { className: "search-hint" }, children: ["Ketik nama aplikasi atau model untuk mencari pada data penelitian."] }] }] }] }, F0 = {
  sprite: B8,
  header: O8,
  rail: M8,
  mobileActions: W8,
  toast: Q8,
  searchOverlay: K8
};
function MA({ tree: F, slots: _ = {}, attributes: D = {}, decorate: o }) {
  const j = (q, G = void 0) => {
    if (q == null || typeof q == "boolean") return null;
    if (typeof q == "string" || typeof q == "number") return q;
    if (Array.isArray(q)) return q.map((ua, w) => j(ua, w));
    const z = q.props || {}, Z = z.id, M = Z && D[Z] || {};
    let T = { ...z, ...M, key: G };
    o && (T = o(q, T) || T), T.autoComplete === void 0 && T.autocomplete !== void 0 && (T.autoComplete = T.autocomplete, delete T.autocomplete);
    const h = Z && Object.hasOwn(_, Z) ? _[Z] : void 0, R = h !== void 0 ? h : (q.children || []).map((ua, w) => j(ua, w));
    if (q.tag === "textarea")
      return T.value === void 0 && T.defaultValue === void 0 && (T.defaultValue = ""), Cs.createElement(q.tag, T);
    const ra = Array.isArray(R) ? R : [R];
    return Cs.createElement(q.tag, T, ...ra);
  };
  return j(F);
}
const H8 = "main", I8 = { className: "main-content view-page", id: "overview" }, P8 = /* @__PURE__ */ JSON.parse('[{"tag":"section","props":{"className":"hero"},"children":[{"tag":"div","props":{},"children":[{"tag":"div","props":{"className":"eyebrow"},"children":["Financial sentiment intelligence / research dashboard"]},{"tag":"h1","props":{},"children":["Overview Penelitian"]},{"tag":"p","props":{},"children":["Analisis sentimen berbasis aspek pada ulasan aplikasi keuangan digital Indonesia."]}]},{"tag":"div","props":{"className":"snapshot"},"children":[{"tag":"span","props":{"className":"live"},"children":[]},{"tag":"span","props":{},"children":[{"tag":"b","props":{},"children":["Dataset penelitian"]}," · Multi-seed"]},{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-calendar"},"children":[]}]}]}]},{"tag":"section","props":{"className":"top-grid","aria-label":"Ringkasan utama"},"children":[{"tag":"article","props":{"className":"panel dataset-panel"},"children":[{"tag":"div","props":{"className":"panel-head"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Ringkasan Dataset"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["Total ulasan yang dikumpulkan"]}]},{"tag":"span","props":{"className":"subtle-icon"},"children":[{"tag":"svg","props":{"className":"icon"},"children":[{"tag":"use","props":{"href":"#ic-data"},"children":[]}]}]}]},{"tag":"div","props":{"className":"primary-number"},"children":["100.000"]},{"tag":"div","props":{"className":"caption"},"children":["Ulasan mentah dari 10 aplikasi keuangan digital."]},{"tag":"div","props":{"className":"dataset-progress-label"},"children":[{"tag":"span","props":{},"children":["Data setelah cleaning"]},{"tag":"strong","props":{},"children":["68.549 / 100.000"]}]},{"tag":"div","props":{"className":"track","aria-label":"68,55 persen ulasan dipertahankan"},"children":[{"tag":"div","props":{"className":"track-fill","style":{"width":"68.549%"}},"children":[]}]},{"tag":"div","props":{"className":"dataset-bottom"},"children":[{"tag":"span","props":{"className":"mini-stat"},"children":[{"tag":"strong","props":{},"children":["31.451"]},{"tag":"small","props":{},"children":["Ulasan dibuang"]}]},{"tag":"span","props":{"className":"delta"},"children":[{"tag":"svg","props":{"className":"icon tiny"},"children":[{"tag":"use","props":{"href":"#ic-check"},"children":[]}]},"68,55% dipertahankan"]}]}]},{"tag":"div","props":{"className":"metric-grid","aria-label":"Statistik penelitian"},"children":[{"tag":"article","props":{"className":"metric accent"},"children":[{"tag":"div","props":{"style":{"display":"flex","justifyContent":"space-between","gap":"5px","alignItems":"start"}},"children":[{"tag":"span","props":{"className":"metric-label"},"children":["Gold Label"]},{"tag":"span","props":{"className":"metric-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-spark"},"children":[]}]}]}]},{"tag":"div","props":{},"children":[{"tag":"div","props":{"className":"metric-value"},"children":["1.098"]},{"tag":"div","props":{"className":"metric-note"},"children":["Anotasi manual"]}]}]},{"tag":"article","props":{"className":"metric"},"children":[{"tag":"div","props":{"style":{"display":"flex","justifyContent":"space-between","gap":"5px","alignItems":"start"}},"children":[{"tag":"span","props":{"className":"metric-label"},"children":["Konfigurasi Model"]},{"tag":"span","props":{"className":"metric-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-chart"},"children":[]}]}]}]},{"tag":"div","props":{},"children":[{"tag":"div","props":{"className":"metric-value"},"children":["36"]},{"tag":"div","props":{"className":"metric-note"},"children":["Fase A dan B"]}]}]},{"tag":"article","props":{"className":"metric"},"children":[{"tag":"div","props":{"style":{"display":"flex","justifyContent":"space-between","gap":"5px","alignItems":"start"}},"children":[{"tag":"span","props":{"className":"metric-label"},"children":["Aspek Analisis"]},{"tag":"span","props":{"className":"metric-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-layout"},"children":[]}]}]}]},{"tag":"div","props":{},"children":[{"tag":"div","props":{"className":"metric-value"},"children":["06"]},{"tag":"div","props":{"className":"metric-note"},"children":["4 kelas tiap aspek"]}]}]},{"tag":"article","props":{"className":"metric"},"children":[{"tag":"div","props":{"style":{"display":"flex","justifyContent":"space-between","gap":"5px","alignItems":"start"}},"children":[{"tag":"span","props":{"className":"metric-label"},"children":["Aplikasi"]},{"tag":"span","props":{"className":"metric-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-data"},"children":[]}]}]}]},{"tag":"div","props":{},"children":[{"tag":"div","props":{"className":"metric-value"},"children":["10"]},{"tag":"div","props":{"className":"metric-note"},"children":["8 ID · 2 OOD"]}]}]}]},{"tag":"article","props":{"className":"panel sentiment-panel"},"children":[{"tag":"div","props":{"className":"panel-head"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Distribusi Sentimen"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["Hanya aspek yang dibahas"]}]}]},{"tag":"div","props":{"style":{"marginTop":"13px","alignSelf":"flex-start"},"className":"segmented","aria-label":"Sumber label sentimen"},"children":[{"tag":"button","props":{"className":"active","id":"sourceModel","aria-pressed":"true"},"children":["Model"]},{"tag":"button","props":{"id":"sourceManual","aria-pressed":"false"},"children":["Manual"]}]},{"tag":"div","props":{"className":"donut-area"},"children":[{"tag":"div","props":{"className":"donut","id":"sentimentDonut","role":"img","aria-label":"Distribusi kelas sentimen"},"children":[{"tag":"div","props":{"className":"donut-core"},"children":[{"tag":"strong","props":{"id":"dominantPct"},"children":["88,1%"]},{"tag":"span","props":{},"children":["Negatif"]}]}]},{"tag":"div","props":{"className":"legend","id":"sentimentLegend"},"children":[]}]},{"tag":"div","props":{"className":"sentiment-foot","id":"sentimentFoot"},"children":["Prediksi model; kelas “tidak dibahas” tidak termasuk grafik."]}]}]},{"tag":"section","props":{"className":"middle-grid","aria-label":"Statistik per aspek dan per aplikasi"},"children":[{"tag":"article","props":{"className":"panel aspects-panel"},"children":[{"tag":"div","props":{"className":"panel-head"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Topik yang Dibahas"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["Porsi ulasan yang membahas tiap aspek"]}]},{"tag":"span","props":{"className":"subtle-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-chart"},"children":[]}]}]}]},{"tag":"div","props":{"className":"aspect-list","id":"aspectList"},"children":[]},{"tag":"div","props":{"className":"aspect-foot","id":"aspectFoot"},"children":["Pilih salah satu aspek untuk melihat jumlah ulasannya."]}]},{"tag":"article","props":{"className":"panel apps-panel"},"children":[{"tag":"div","props":{"className":"apps-top"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Ulasan per Aplikasi"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["Jumlah ulasan bersih pada setiap aplikasi"]}]},{"tag":"div","props":{"className":"filter-pills","aria-label":"Filter kelompok aplikasi"},"children":[{"tag":"button","props":{"className":"filter-pill active","data-app-filter":"all","aria-pressed":"true"},"children":["Semua"]},{"tag":"button","props":{"className":"filter-pill","data-app-filter":"id","aria-pressed":"false"},"children":["ID"]},{"tag":"button","props":{"className":"filter-pill","data-app-filter":"ood","aria-pressed":"false"},"children":["OOD"]}]}]},{"tag":"div","props":{"className":"apps-list","id":"appList"},"children":[]},{"tag":"div","props":{"className":"apps-note"},"children":[{"tag":"span","props":{"className":"mini-key gray"},"children":[]}," Aplikasi latih & uji ",{"tag":"span","props":{"className":"mini-key","style":{"marginLeft":"8px"}},"children":[]}," Aplikasi baru (OOD)"]}]}]},{"tag":"section","props":{"className":"bottom-grid","aria-label":"Ringkasan metode dan performa"},"children":[{"tag":"article","props":{"className":"panel pipeline-panel"},"children":[{"tag":"div","props":{"className":"panel-head"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Alur Pengolahan Data"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["Dari pengumpulan hingga anotasi"]}]}]},{"tag":"div","props":{"className":"pipeline"},"children":[{"tag":"div","props":{"className":"pipe-row"},"children":[{"tag":"div","props":{"className":"pipe-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-data"},"children":[]}]}]},{"tag":"div","props":{},"children":[{"tag":"div","props":{"className":"pipe-name"},"children":["Pengumpulan"]},{"tag":"div","props":{"className":"pipe-desc"},"children":["Data ulasan mentah"]}]},{"tag":"strong","props":{"className":"pipe-number"},"children":["100.000"]}]},{"tag":"div","props":{"className":"pipe-line"},"children":[]},{"tag":"div","props":{"className":"pipe-row"},"children":[{"tag":"div","props":{"className":"pipe-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-filter"},"children":[]}]}]},{"tag":"div","props":{},"children":[{"tag":"div","props":{"className":"pipe-name"},"children":["Pembersihan"]},{"tag":"div","props":{"className":"pipe-desc"},"children":["Data siap analisis"]}]},{"tag":"strong","props":{"className":"pipe-number"},"children":["68.549"]}]},{"tag":"div","props":{"className":"pipe-line"},"children":[]},{"tag":"div","props":{"className":"pipe-row"},"children":[{"tag":"div","props":{"className":"pipe-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-check"},"children":[]}]}]},{"tag":"div","props":{},"children":[{"tag":"div","props":{"className":"pipe-name"},"children":["Gold Label"]},{"tag":"div","props":{"className":"pipe-desc"},"children":["Anotasi manusia"]}]},{"tag":"strong","props":{"className":"pipe-number"},"children":["1.098"]}]}]},{"tag":"div","props":{"className":"method-note"},"children":[{"tag":"strong","props":{},"children":["Catatan penelitian."]}," Dataset memuat label manual dan hasil prediksi model. Angka distribusi tidak seluruhnya berasal dari anotasi manusia."]}]},{"tag":"article","props":{"className":"panel ranking-panel"},"children":[{"tag":"div","props":{"className":"panel-head"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Model dengan Performa Terbaik"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["Peringkat berdasarkan F1 pasangan pada data pengujian"]}]},{"tag":"div","props":{"className":"ranking-actions"},"children":[{"tag":"div","props":{"className":"segmented"},"children":[{"tag":"button","props":{"className":"active","data-model-split":"ood","aria-pressed":"true"},"children":["OOD"]},{"tag":"button","props":{"data-model-split":"id","aria-pressed":"false"},"children":["ID"]}]},{"tag":"button","props":{"className":"outline-button","id":"downloadReport","title":"Unduh CSV model teratas"},"children":[{"tag":"svg","props":{"className":"icon tiny"},"children":[{"tag":"use","props":{"href":"#ic-download"},"children":[]}]},{"tag":"span","props":{},"children":["CSV"]}]}]}]},{"tag":"div","props":{"className":"ranking-header"},"children":[{"tag":"span","props":{},"children":["#"]},{"tag":"span","props":{},"children":["Konfigurasi"]},{"tag":"span","props":{},"children":["Fase"]},{"tag":"span","props":{"className":"f1bar-head"},"children":["F1 pasangan"]},{"tag":"span","props":{"style":{"textAlign":"right"}},"children":["Skor"]}]},{"tag":"div","props":{"id":"rankingRows"},"children":[]},{"tag":"div","props":{"className":"ranking-foot"},"children":[{"tag":"span","props":{},"children":["Rerata hasil eksperimen pada gold test set."]},{"tag":"strong","props":{"id":"rankFirst"},"children":["F1 terbaik: 0,722"]}]}]}]},{"tag":"footer","props":{"className":"footer"},"children":[{"tag":"span","props":{},"children":["FinSight ABSA · Research analytics & inference"]},{"tag":"span","props":{},"children":["Data: ",{"tag":"a","props":{"href":"https://github.com/Snatrboy/Finsight-2.0","target":"_blank","rel":"noopener noreferrer"},"children":["Repository penelitian"]}," · 6 halaman · Prediksi diproses oleh Streamlit saat model tersedia"]}]}]'), J8 = {
  tag: H8,
  props: I8,
  children: P8
}, v0 = /* @__PURE__ */ JSON.parse('[{"id":"acf4ad4a1eb184e2","name":"Kelas terbanyak","mode":"tanpa","phase":"A","family":"majority","seedCount":1,"idMetrics":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0.797101449275},"oodMetrics":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0.8},"idStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0},"oodStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0}},{"id":"aebdefc3ccbd8fa7","name":"LogReg TF-IDF (pembanding)","mode":"tanpa","phase":"A","family":"lr","seedCount":1,"idMetrics":{"F1_pasangan":0.654205607477,"presisi":0.686274509804,"recall":0.625,"F1_pasangan_berbobot":0.657461071513,"F1_deteksi":0.728971962617,"F1_sentimen":0.379384505837,"F1_negatif":0.722044728435,"F1_netral":0.162162162162,"F1_positif":0.615384615385,"akurasi":0.880434782609},"oodMetrics":{"F1_pasangan":0.561797752809,"presisi":0.641025641026,"recall":0.5,"F1_pasangan_berbobot":0.48230089939,"F1_deteksi":0.629213483146,"F1_sentimen":0.411902960852,"F1_negatif":0.613496932515,"F1_netral":0,"F1_positif":0.617283950617,"akurasi":0.856},"idStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0},"oodStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0}},{"id":"b5249ab0e12575d3","name":"DT | BoW (kata tunggal)","mode":"tanpa","phase":"A","family":"dt","seedCount":1,"idMetrics":{"F1_pasangan":0.488986784141,"presisi":0.482608695652,"recall":0.495535714286,"F1_pasangan_berbobot":0.482182880464,"F1_deteksi":0.696035242291,"F1_sentimen":0.336954860151,"F1_negatif":0.563291139241,"F1_netral":0.115384615385,"F1_positif":0.441860465116,"akurasi":0.832427536232},"oodMetrics":{"F1_pasangan":0.478405315615,"presisi":0.476821192053,"recall":0.48,"F1_pasangan_berbobot":0.451952609412,"F1_deteksi":0.671096345515,"F1_sentimen":0.415505545131,"F1_negatif":0.521276595745,"F1_netral":0.176470588235,"F1_positif":0.506329113924,"akurasi":0.829333333333},"idStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0},"oodStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0}},{"id":"7a42c19941e0dc70","name":"DT | N-gram (1-3 kata)","mode":"tanpa","phase":"A","family":"dt","seedCount":1,"idMetrics":{"F1_pasangan":0.542600896861,"presisi":0.545045045045,"recall":0.540178571429,"F1_pasangan_berbobot":0.548523023363,"F1_deteksi":0.744394618834,"F1_sentimen":0.386604186445,"F1_negatif":0.610062893082,"F1_netral":0.212765957447,"F1_positif":0.469135802469,"akurasi":0.85597826087},"oodMetrics":{"F1_pasangan":0.455516014235,"presisi":0.488549618321,"recall":0.426666666667,"F1_pasangan_berbobot":0.35212852464,"F1_deteksi":0.690391459075,"F1_sentimen":0.338878194622,"F1_negatif":0.491228070175,"F1_netral":0.064516129032,"F1_positif":0.53164556962,"akurasi":0.84},"idStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0},"oodStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0}},{"id":"b85c386c67631d95","name":"DT | TF-IDF (1-2 kata)","mode":"tanpa","phase":"A","family":"dt","seedCount":1,"idMetrics":{"F1_pasangan":0.5,"presisi":0.514150943396,"recall":0.486607142857,"F1_pasangan_berbobot":0.525657143883,"F1_deteksi":0.697247706422,"F1_sentimen":0.380434684155,"F1_negatif":0.567741935484,"F1_netral":0.285714285714,"F1_positif":0.363636363636,"akurasi":0.841485507246},"oodMetrics":{"F1_pasangan":0.476534296029,"presisi":0.51968503937,"recall":0.44,"F1_pasangan_berbobot":0.382849293892,"F1_deteksi":0.685920577617,"F1_sentimen":0.336199034021,"F1_negatif":0.494382022472,"F1_netral":0,"F1_positif":0.611111111111,"akurasi":0.845333333333},"idStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0},"oodStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0}},{"id":"b111d81897447660","name":"DT | BoW (kata tunggal)","mode":"duplikasi","phase":"A","family":"dt","seedCount":1,"idMetrics":{"F1_pasangan":0.463636363636,"presisi":0.472222222222,"recall":0.455357142857,"F1_pasangan_berbobot":0.429889605886,"F1_deteksi":0.65,"F1_sentimen":0.34794432272,"F1_negatif":0.508474576271,"F1_netral":0.178571428571,"F1_positif":0.494382022472,"akurasi":0.823369565217},"oodMetrics":{"F1_pasangan":0.494915254237,"presisi":0.503448275862,"recall":0.486666666667,"F1_pasangan_berbobot":0.474094920905,"F1_deteksi":0.691525423729,"F1_sentimen":0.401851602464,"F1_negatif":0.523255813953,"F1_netral":0.114285714286,"F1_positif":0.590909090909,"akurasi":0.84},"idStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0},"oodStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0}},{"id":"974c118ee8dbf3d2","name":"DT | BoW (kata tunggal)","mode":"random (RI+RD)","phase":"A","family":"dt","seedCount":5,"idMetrics":{"F1_pasangan":0.484813182397,"presisi":0.502161704589,"recall":0.46875,"F1_pasangan_berbobot":0.479009057908,"F1_deteksi":0.688127402226,"F1_sentimen":0.366053810008,"F1_negatif":0.54226911643,"F1_netral":0.188916911868,"F1_positif":0.48988853211,"akurasi":0.837862318841},"oodMetrics":{"F1_pasangan":0.488752480272,"presisi":0.495183547922,"recall":0.482666666667,"F1_pasangan_berbobot":0.461017194676,"F1_deteksi":0.68450110103,"F1_sentimen":0.392440713222,"F1_negatif":0.506508561259,"F1_netral":0.101712891087,"F1_positif":0.580307426443,"akurasi":0.8368},"idStd":{"F1_pasangan":0.030665504405,"presisi":0.028468508982,"recall":0.033407655239,"F1_pasangan_berbobot":0.054264468946,"F1_deteksi":0.016256175883,"F1_sentimen":0.020489512415,"F1_negatif":0.036890463185,"F1_netral":0.026728578443,"F1_positif":0.036227858479,"akurasi":0.007999783393},"oodStd":{"F1_pasangan":0.01937716124,"presisi":0.017547823317,"recall":0.023380903889,"F1_pasangan_berbobot":0.028599117303,"F1_deteksi":0.028690176899,"F1_sentimen":0.025422068915,"F1_negatif":0.01620315938,"F1_netral":0.074908482698,"F1_positif":0.04172526623,"akurasi":0.008411632158}},{"id":"f6ea530aba517d80","name":"DT | BoW (kata tunggal)","mode":"semantik (SI+SD)","phase":"A","family":"dt","seedCount":5,"idMetrics":{"F1_pasangan":0.485559729328,"presisi":0.47954176509,"recall":0.491964285714,"F1_pasangan_berbobot":0.47096288539,"F1_deteksi":0.690120106625,"F1_sentimen":0.392818784043,"F1_negatif":0.540117292117,"F1_netral":0.199464823675,"F1_positif":0.481918811971,"akurasi":0.830615942029},"oodMetrics":{"F1_pasangan":0.495074528449,"presisi":0.505342119269,"recall":0.485333333333,"F1_pasangan_berbobot":0.451609856871,"F1_deteksi":0.678520172838,"F1_sentimen":0.398326671202,"F1_negatif":0.513379234625,"F1_netral":0.1095,"F1_positif":0.57022988054,"akurasi":0.837866666667},"idStd":{"F1_pasangan":0.013221618124,"presisi":0.01019200411,"recall":0.019814590197,"F1_pasangan_berbobot":0.054858007918,"F1_deteksi":0.013320725629,"F1_sentimen":0.022513657496,"F1_negatif":0.016560957726,"F1_netral":0.024912233809,"F1_positif":0.017701999848,"akurasi":0.004437481418},"oodStd":{"F1_pasangan":0.027240647637,"presisi":0.032371812013,"recall":0.023285665595,"F1_pasangan_berbobot":0.03449966683,"F1_deteksi":0.013268492931,"F1_sentimen":0.037675733269,"F1_negatif":0.03860660468,"F1_netral":0.083673472499,"F1_positif":0.050435892324,"akurasi":0.008974036624}},{"id":"a3c2eeb6f9729516","name":"DT | BoW (kata tunggal)","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"dt","seedCount":5,"idMetrics":{"F1_pasangan":0.485434278027,"presisi":0.498703768176,"recall":0.473214285714,"F1_pasangan_berbobot":0.478737722522,"F1_deteksi":0.691281061362,"F1_sentimen":0.377718238528,"F1_negatif":0.53970291515,"F1_netral":0.176835522342,"F1_positif":0.495968151517,"akurasi":0.837137681159},"oodMetrics":{"F1_pasangan":0.49820375891,"presisi":0.504920023161,"recall":0.492,"F1_pasangan_berbobot":0.469797049545,"F1_deteksi":0.703018070859,"F1_sentimen":0.40389538727,"F1_negatif":0.516036725847,"F1_netral":0.084538104644,"F1_positif":0.607136997784,"akurasi":0.842133333333},"idStd":{"F1_pasangan":0.027223038153,"presisi":0.032596665726,"recall":0.026221741349,"F1_pasangan_berbobot":0.043006363004,"F1_deteksi":0.01538199965,"F1_sentimen":0.021955918329,"F1_negatif":0.035259424575,"F1_netral":0.021576870115,"F1_positif":0.018350598261,"akurasi":0.007932838422},"oodStd":{"F1_pasangan":0.019662244534,"presisi":0.027965057894,"recall":0.014452988926,"F1_pasangan_berbobot":0.032544570679,"F1_deteksi":0.013976326672,"F1_sentimen":0.006752535367,"F1_negatif":0.033216230723,"F1_netral":0.031167872523,"F1_positif":0.023375087273,"akurasi":0.006706547381}},{"id":"fbbd469b2d4e7800","name":"DT | N-gram (1-3 kata)","mode":"duplikasi","phase":"A","family":"dt","seedCount":1,"idMetrics":{"F1_pasangan":0.518518518519,"presisi":0.538461538462,"recall":0.5,"F1_pasangan_berbobot":0.505021795983,"F1_deteksi":0.722222222222,"F1_sentimen":0.364842987796,"F1_negatif":0.583629893238,"F1_netral":0.22641509434,"F1_positif":0.489795918367,"akurasi":0.851449275362},"oodMetrics":{"F1_pasangan":0.477941176471,"presisi":0.532786885246,"recall":0.433333333333,"F1_pasangan_berbobot":0.443296979578,"F1_deteksi":0.691176470588,"F1_sentimen":0.345771159497,"F1_negatif":0.483660130719,"F1_netral":0.071428571429,"F1_positif":0.593406593407,"akurasi":0.849333333333},"idStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0},"oodStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0}},{"id":"86bef54753b7ea14","name":"DT | N-gram (1-3 kata)","mode":"random (RI+RD)","phase":"A","family":"dt","seedCount":5,"idMetrics":{"F1_pasangan":0.536548383328,"presisi":0.554840226143,"recall":0.519642857143,"F1_pasangan_berbobot":0.519166815365,"F1_deteksi":0.721876909257,"F1_sentimen":0.367619336473,"F1_negatif":0.604814215667,"F1_netral":0.215787148995,"F1_positif":0.505373660981,"akurasi":0.854347826087},"oodMetrics":{"F1_pasangan":0.476114083041,"presisi":0.526784624261,"recall":0.434666666667,"F1_pasangan_berbobot":0.451461199238,"F1_deteksi":0.70097815172,"F1_sentimen":0.353581639552,"F1_negatif":0.471561785366,"F1_netral":0.096093373984,"F1_positif":0.602489044571,"akurasi":0.849866666667},"idStd":{"F1_pasangan":0.017306155292,"presisi":0.015717380631,"recall":0.0220067099,"F1_pasangan_berbobot":0.019607803855,"F1_deteksi":0.015071826212,"F1_sentimen":0.013086184276,"F1_negatif":0.019138489333,"F1_netral":0.025012267743,"F1_positif":0.015809841193,"akurasi":0.005179702339},"oodStd":{"F1_pasangan":0.017683429898,"presisi":0.017165317224,"recall":0.021807236312,"F1_pasangan_berbobot":0.013051443865,"F1_deteksi":0.018007715208,"F1_sentimen":0.025606575143,"F1_negatif":0.01936902467,"F1_netral":0.032556419792,"F1_positif":0.01745351496,"akurasi":0.003069563849}},{"id":"16a6925f6f265b0d","name":"DT | N-gram (1-3 kata)","mode":"semantik (SI+SD)","phase":"A","family":"dt","seedCount":5,"idMetrics":{"F1_pasangan":0.522767762198,"presisi":0.527877686483,"recall":0.517857142857,"F1_pasangan_berbobot":0.525843022508,"F1_deteksi":0.742632995877,"F1_sentimen":0.373233746445,"F1_negatif":0.596413244556,"F1_netral":0.220999282716,"F1_positif":0.496882241416,"akurasi":0.852355072464},"oodMetrics":{"F1_pasangan":0.494453585468,"presisi":0.538262836981,"recall":0.457333333333,"F1_pasangan_berbobot":0.487442855481,"F1_deteksi":0.713657283195,"F1_sentimen":0.369593132767,"F1_negatif":0.503118023848,"F1_netral":0.100963191425,"F1_positif":0.616599073323,"akurasi":0.8536},"idStd":{"F1_pasangan":0.011816433527,"presisi":0.013726478935,"recall":0.012626906807,"F1_pasangan_berbobot":0.020146130926,"F1_deteksi":0.008909861445,"F1_sentimen":0.012144252372,"F1_negatif":0.016350520272,"F1_netral":0.035229231828,"F1_positif":0.008621560964,"akurasi":0.003623188406},"oodStd":{"F1_pasangan":0.025502333924,"presisi":0.024084441479,"recall":0.026915505651,"F1_pasangan_berbobot":0.031411094195,"F1_deteksi":0.019827365357,"F1_sentimen":0.030631061573,"F1_negatif":0.022401446411,"F1_netral":0.051951721591,"F1_positif":0.036417346665,"akurasi":0.006693280212}},{"id":"b5fe8ba07798d932","name":"DT | N-gram (1-3 kata)","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"dt","seedCount":5,"idMetrics":{"F1_pasangan":0.53224351985,"presisi":0.549683098052,"recall":0.516071428571,"F1_pasangan_berbobot":0.519976330364,"F1_deteksi":0.73939579726,"F1_sentimen":0.371961887186,"F1_negatif":0.607943440264,"F1_netral":0.209549734634,"F1_positif":0.500043620006,"akurasi":0.856702898551},"oodMetrics":{"F1_pasangan":0.467988205925,"presisi":0.510673308586,"recall":0.432,"F1_pasangan_berbobot":0.436097575429,"F1_deteksi":0.710418787876,"F1_sentimen":0.346585584834,"F1_negatif":0.488033191086,"F1_netral":0.067534438061,"F1_positif":0.588922484715,"akurasi":0.848266666667},"idStd":{"F1_pasangan":0.018343519158,"presisi":0.021770280294,"recall":0.018834842062,"F1_pasangan_berbobot":0.010958637218,"F1_deteksi":0.00498191436,"F1_sentimen":0.008366814442,"F1_negatif":0.020803903232,"F1_netral":0.026839456184,"F1_positif":0.016568191887,"akurasi":0.004455932564},"oodStd":{"F1_pasangan":0.017190714865,"presisi":0.024352070033,"recall":0.012823589374,"F1_pasangan_berbobot":0.026797537016,"F1_deteksi":0.01047035901,"F1_sentimen":0.008348280637,"F1_negatif":0.015203067338,"F1_netral":0.021267150935,"F1_positif":0.035518473166,"akurasi":0.004844240567}},{"id":"6fc0610ac9d56abb","name":"DT | TF-IDF (1-2 kata)","mode":"duplikasi","phase":"A","family":"dt","seedCount":1,"idMetrics":{"F1_pasangan":0.510739856802,"presisi":0.548717948718,"recall":0.477678571429,"F1_pasangan_berbobot":0.513951982982,"F1_deteksi":0.72076372315,"F1_sentimen":0.331555154754,"F1_negatif":0.565517241379,"F1_netral":0.105263157895,"F1_positif":0.505494505495,"akurasi":0.854166666667},"oodMetrics":{"F1_pasangan":0.514492753623,"presisi":0.563492063492,"recall":0.473333333333,"F1_pasangan_berbobot":0.445926034297,"F1_deteksi":0.688405797101,"F1_sentimen":0.344032339059,"F1_negatif":0.5,"F1_netral":0,"F1_positif":0.689655172414,"akurasi":0.853333333333},"idStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0},"oodStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0}},{"id":"387d9b2f8b9033a5","name":"DT | TF-IDF (1-2 kata)","mode":"random (RI+RD)","phase":"A","family":"dt","seedCount":5,"idMetrics":{"F1_pasangan":0.51511931356,"presisi":0.547245974583,"recall":0.486607142857,"F1_pasangan_berbobot":0.483854170394,"F1_deteksi":0.693744664655,"F1_sentimen":0.352607134396,"F1_negatif":0.571257931082,"F1_netral":0.152860334696,"F1_positif":0.511780271472,"akurasi":0.848369565217},"oodMetrics":{"F1_pasangan":0.494923789846,"presisi":0.545122439969,"recall":0.453333333333,"F1_pasangan_berbobot":0.443134090709,"F1_deteksi":0.692803954032,"F1_sentimen":0.369941969349,"F1_negatif":0.488061809914,"F1_netral":0.107212458287,"F1_positif":0.637438872903,"akurasi":0.8512},"idStd":{"F1_pasangan":0.013420955493,"presisi":0.014827869697,"recall":0.013392857143,"F1_pasangan_berbobot":0.022129539885,"F1_deteksi":0.008188662292,"F1_sentimen":0.011394997595,"F1_negatif":0.022713552846,"F1_netral":0.020279019659,"F1_positif":0.022627568656,"akurasi":0.003767506222},"oodStd":{"F1_pasangan":0.009186307395,"presisi":0.014446405271,"recall":0.009428090416,"F1_pasangan_berbobot":0.023647592362,"F1_deteksi":0.016257632725,"F1_sentimen":0.026099713081,"F1_negatif":0.01193018814,"F1_netral":0.096086295348,"F1_positif":0.051283217222,"akurasi":0.00395530586}},{"id":"3400429543e06c8e","name":"DT | TF-IDF (1-2 kata)","mode":"semantik (SI+SD)","phase":"A","family":"dt","seedCount":5,"idMetrics":{"F1_pasangan":0.538689607745,"presisi":0.573450020871,"recall":0.508035714286,"F1_pasangan_berbobot":0.527956499694,"F1_deteksi":0.724964421775,"F1_sentimen":0.371587089165,"F1_negatif":0.599315781808,"F1_netral":0.199735849057,"F1_positif":0.524927041322,"akurasi":0.859057971014},"oodMetrics":{"F1_pasangan":0.497714030569,"presisi":0.532035353631,"recall":0.468,"F1_pasangan_berbobot":0.478097513464,"F1_deteksi":0.711387267884,"F1_sentimen":0.36121965413,"F1_negatif":0.488833133103,"F1_netral":0.039189928845,"F1_positif":0.666901689296,"akurasi":0.8512},"idStd":{"F1_pasangan":0.017495988667,"presisi":0.024640745751,"recall":0.013167751075,"F1_pasangan_berbobot":0.014696375435,"F1_deteksi":0.015156191202,"F1_sentimen":0.026475753722,"F1_negatif":0.014387108722,"F1_netral":0.036109087948,"F1_positif":0.027353448749,"akurasi":0.003821562158},"oodStd":{"F1_pasangan":0.013474071724,"presisi":0.026344369395,"recall":0.008692269874,"F1_pasangan_berbobot":0.006668551295,"F1_deteksi":0.012233588807,"F1_sentimen":0.019549119636,"F1_negatif":0.013000396241,"F1_netral":0.036281712072,"F1_positif":0.018993623864,"akurasi":0.004953113499}},{"id":"41ba659f3de6fa96","name":"DT | TF-IDF (1-2 kata)","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"dt","seedCount":5,"idMetrics":{"F1_pasangan":0.513256791027,"presisi":0.538700322258,"recall":0.490178571429,"F1_pasangan_berbobot":0.476385575645,"F1_deteksi":0.707795758986,"F1_sentimen":0.363968790803,"F1_negatif":0.568300369677,"F1_netral":0.15276482767,"F1_positif":0.518758626122,"akurasi":0.849094202899},"oodMetrics":{"F1_pasangan":0.488747736061,"presisi":0.521867745781,"recall":0.46,"F1_pasangan_berbobot":0.454814556325,"F1_deteksi":0.708036690874,"F1_sentimen":0.347721505373,"F1_negatif":0.495137022866,"F1_netral":0.015384615385,"F1_positif":0.630911116274,"akurasi":0.8488},"idStd":{"F1_pasangan":0.010213915127,"presisi":0.006408606449,"recall":0.013903938841,"F1_pasangan_berbobot":0.030005797699,"F1_deteksi":0.011874822986,"F1_sentimen":0.036111009827,"F1_negatif":0.010202249226,"F1_netral":0.051888219997,"F1_positif":0.011435170974,"akurasi":0.003176753246},"oodStd":{"F1_pasangan":0.004338562888,"presisi":0.018217129893,"recall":0.006666666667,"F1_pasangan_berbobot":0.020453489857,"F1_deteksi":0.013103539115,"F1_sentimen":0.010028955662,"F1_negatif":0.009641919656,"F1_netral":0.034401045808,"F1_positif":0.024054462994,"akurasi":0.003069563849}},{"id":"05723e34108be586","name":"BiLSTM | Acak","mode":"tanpa","phase":"A","family":"lstm","seedCount":5,"idMetrics":{"F1_pasangan":0.5634947946,"presisi":0.612264322633,"recall":0.522321428571,"F1_pasangan_berbobot":0.566815482853,"F1_deteksi":0.679375752831,"F1_sentimen":0.365899068134,"F1_negatif":0.604524628279,"F1_netral":0.131113108859,"F1_positif":0.650302116819,"akurasi":0.857608695652},"oodMetrics":{"F1_pasangan":0.49784036946,"presisi":0.543000096375,"recall":0.46,"F1_pasangan_berbobot":0.376645014086,"F1_deteksi":0.623275608886,"F1_sentimen":0.395464506086,"F1_negatif":0.538011554333,"F1_netral":0.150286569597,"F1_positif":0.549441904122,"akurasi":0.8376},"idStd":{"F1_pasangan":0.019827549572,"presisi":0.0226404281,"recall":0.023832763955,"F1_pasangan_berbobot":0.043385685079,"F1_deteksi":0.026877149961,"F1_sentimen":0.025576664598,"F1_negatif":0.02259514989,"F1_netral":0.043345766647,"F1_positif":0.02383358695,"akurasi":0.008237277206},"oodStd":{"F1_pasangan":0.026760370547,"presisi":0.033039150021,"recall":0.026666666667,"F1_pasangan_berbobot":0.035359329132,"F1_deteksi":0.022607218436,"F1_sentimen":0.084071509091,"F1_negatif":0.016913430769,"F1_netral":0.129613815966,"F1_positif":0.067180929454,"akurasi":0.009208691547}},{"id":"a47cced17e7d1238","name":"BiLSTM | Acak","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"lstm","seedCount":5,"idMetrics":{"F1_pasangan":0.585873826193,"presisi":0.618964036281,"recall":0.557142857143,"F1_pasangan_berbobot":0.606112758307,"F1_deteksi":0.6702956298,"F1_sentimen":0.361586359321,"F1_negatif":0.628648418327,"F1_netral":0.176390736635,"F1_positif":0.615701754386,"akurasi":0.85652173913},"oodMetrics":{"F1_pasangan":0.523553867345,"presisi":0.563283414301,"recall":0.490666666667,"F1_pasangan_berbobot":0.414697740187,"F1_deteksi":0.628118102967,"F1_sentimen":0.418145448268,"F1_negatif":0.553519171409,"F1_netral":0.123095238095,"F1_positif":0.605409973103,"akurasi":0.841066666667},"idStd":{"F1_pasangan":0.014578763853,"presisi":0.025900578594,"recall":0.023706996513,"F1_pasangan_berbobot":0.026474976163,"F1_deteksi":0.019000009476,"F1_sentimen":0.029405399594,"F1_negatif":0.015216378538,"F1_netral":0.069667406244,"F1_positif":0.034862765734,"akurasi":0.006975225836},"oodStd":{"F1_pasangan":0.031887518598,"presisi":0.044413910888,"recall":0.035465162875,"F1_pasangan_berbobot":0.013209319034,"F1_deteksi":0.026718467706,"F1_sentimen":0.034147468307,"F1_negatif":0.03144841952,"F1_netral":0.029828496929,"F1_positif":0.042244865424,"akurasi":0.010515596882}},{"id":"83c155e3bc94d56a","name":"BiLSTM | Word2Vec","mode":"tanpa","phase":"A","family":"lstm","seedCount":5,"idMetrics":{"F1_pasangan":0.644743726849,"presisi":0.652538568648,"recall":0.6375,"F1_pasangan_berbobot":0.642270478014,"F1_deteksi":0.731515007838,"F1_sentimen":0.478370123248,"F1_negatif":0.682220686912,"F1_netral":0.257061551526,"F1_positif":0.710116988423,"akurasi":0.875},"oodMetrics":{"F1_pasangan":0.547044103823,"presisi":0.557534192104,"recall":0.537333333333,"F1_pasangan_berbobot":0.419201253654,"F1_deteksi":0.670832367623,"F1_sentimen":0.429838380566,"F1_negatif":0.595762967627,"F1_netral":0.053533834586,"F1_positif":0.652272972927,"akurasi":0.8464},"idStd":{"F1_pasangan":0.01902328639,"presisi":0.010872139004,"recall":0.029511596216,"F1_pasangan_berbobot":0.0292571843,"F1_deteksi":0.019272630186,"F1_sentimen":0.028379574934,"F1_negatif":0.019334641368,"F1_netral":0.082477104417,"F1_positif":0.025340850447,"akurasi":0.005692846508},"oodStd":{"F1_pasangan":0.009311804348,"presisi":0.005838539445,"recall":0.019776529299,"F1_pasangan_berbobot":0.027374609506,"F1_deteksi":0.011170393249,"F1_sentimen":0.036766331914,"F1_negatif":0.021647653094,"F1_netral":0.064491821031,"F1_positif":0.033338096891,"akurasi":0.003699849847}},{"id":"1318b182f1c9593a","name":"BiLSTM | Word2Vec","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"lstm","seedCount":5,"idMetrics":{"F1_pasangan":0.640427260815,"presisi":0.647242295165,"recall":0.634821428571,"F1_pasangan_berbobot":0.624941805644,"F1_deteksi":0.737569610121,"F1_sentimen":0.456178113256,"F1_negatif":0.681349680952,"F1_netral":0.244976990186,"F1_positif":0.694634694631,"akurasi":0.875},"oodMetrics":{"F1_pasangan":0.536949989891,"presisi":0.551477144757,"recall":0.524,"F1_pasangan_berbobot":0.416298418159,"F1_deteksi":0.673269130104,"F1_sentimen":0.397405642377,"F1_negatif":0.550670981483,"F1_netral":0.057217737218,"F1_positif":0.69278087615,"akurasi":0.845866666667},"idStd":{"F1_pasangan":0.009090856027,"presisi":0.0186420629,"recall":0.026107484852,"F1_pasangan_berbobot":0.023205964156,"F1_deteksi":0.014758127812,"F1_sentimen":0.030190431277,"F1_negatif":0.005623085785,"F1_netral":0.046011424499,"F1_positif":0.035620156218,"akurasi":0.003328111064},"oodStd":{"F1_pasangan":0.023251771308,"presisi":0.031035841267,"recall":0.026076809621,"F1_pasangan_berbobot":0.034514927192,"F1_deteksi":0.013977644114,"F1_sentimen":0.030254359006,"F1_negatif":0.03070641417,"F1_netral":0.036495304138,"F1_positif":0.02552336187,"akurasi":0.007339391437}},{"id":"97b43e3338968b9d","name":"BiLSTM | FastText","mode":"tanpa","phase":"A","family":"lstm","seedCount":5,"idMetrics":{"F1_pasangan":0.64836681238,"presisi":0.667844838415,"recall":0.630357142857,"F1_pasangan_berbobot":0.643626998675,"F1_deteksi":0.743794089528,"F1_sentimen":0.440162837427,"F1_negatif":0.690708941211,"F1_netral":0.264948918546,"F1_positif":0.704928520716,"akurasi":0.880072463768},"oodMetrics":{"F1_pasangan":0.573487127195,"presisi":0.590143158339,"recall":0.558666666667,"F1_pasangan_berbobot":0.455337060862,"F1_deteksi":0.690945276754,"F1_sentimen":0.462841830082,"F1_negatif":0.594593366458,"F1_netral":0.156655045891,"F1_positif":0.68858765954,"akurasi":0.856533333333},"idStd":{"F1_pasangan":0.014658266825,"presisi":0.023066483408,"recall":0.01559307964,"F1_pasangan_berbobot":0.027586759709,"F1_deteksi":0.01655184406,"F1_sentimen":0.034331768565,"F1_negatif":0.017536427132,"F1_netral":0.055960850781,"F1_positif":0.014370948985,"akurasi":0.00629512694},"oodStd":{"F1_pasangan":0.025277132888,"presisi":0.039237160057,"recall":0.022803508502,"F1_pasangan_berbobot":0.033650462051,"F1_deteksi":0.014954943659,"F1_sentimen":0.021648101015,"F1_negatif":0.037601390984,"F1_netral":0.064472884205,"F1_positif":0.0378173184,"akurasi":0.009915195969}},{"id":"31c5253f4287fd23","name":"BiLSTM | FastText","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"lstm","seedCount":5,"idMetrics":{"F1_pasangan":0.65864010458,"presisi":0.670916051234,"recall":0.647321428571,"F1_pasangan_berbobot":0.667746992225,"F1_deteksi":0.741276621888,"F1_sentimen":0.463629564714,"F1_negatif":0.702001865752,"F1_netral":0.197190635452,"F1_positif":0.726328349195,"akurasi":0.880434782609},"oodMetrics":{"F1_pasangan":0.564293534465,"presisi":0.593099363482,"recall":0.538666666667,"F1_pasangan_berbobot":0.456630534354,"F1_deteksi":0.680645832925,"F1_sentimen":0.420010107678,"F1_negatif":0.585003305149,"F1_netral":0.1065898699,"F1_positif":0.67832563709,"akurasi":0.856},"idStd":{"F1_pasangan":0.020335705859,"presisi":0.019506484309,"recall":0.029103582166,"F1_pasangan_berbobot":0.03458353064,"F1_deteksi":0.013759107336,"F1_sentimen":0.030866770823,"F1_negatif":0.021802300631,"F1_netral":0.058069250443,"F1_positif":0.030128192515,"akurasi":0.005242679757},"oodStd":{"F1_pasangan":0.023250306662,"presisi":0.015782334472,"recall":0.033132729706,"F1_pasangan_berbobot":0.025246701448,"F1_deteksi":0.006993939346,"F1_sentimen":0.034085207563,"F1_negatif":0.028113837006,"F1_netral":0.04573654927,"F1_positif":0.030500354561,"akurasi":0.003399346342}},{"id":"eb5411c8efd6ffe0","name":"IndoBERT | CLS","mode":"tanpa","phase":"A","family":"bert","seedCount":3,"idMetrics":{"F1_pasangan":0.683423934293,"presisi":0.701195381661,"recall":0.666666666667,"F1_pasangan_berbobot":0.699962432808,"F1_deteksi":0.794800042491,"F1_sentimen":0.457958321342,"F1_negatif":0.734644340602,"F1_netral":0.158815958816,"F1_positif":0.72212500903,"akurasi":0.896739130435},"oodMetrics":{"F1_pasangan":0.699055209007,"presisi":0.74604112258,"recall":0.657777777778,"F1_pasangan_berbobot":0.641040797649,"F1_deteksi":0.786342384832,"F1_sentimen":0.487887718057,"F1_negatif":0.73079682754,"F1_netral":0.171497584541,"F1_positif":0.7802071235,"akurasi":0.903111111111},"idStd":{"F1_pasangan":0.009872286911,"presisi":0.01139159747,"recall":0.014350670775,"F1_pasangan_berbobot":0.02299433563,"F1_deteksi":0.002958944822,"F1_sentimen":0.051529347092,"F1_negatif":0.008580626106,"F1_netral":0.042955005547,"F1_positif":0.021548038474,"akurasi":0.002396513869},"oodStd":{"F1_pasangan":0.029758291465,"presisi":0.037559140566,"recall":0.025239592648,"F1_pasangan_berbobot":0.014661550457,"F1_deteksi":0.025461497103,"F1_sentimen":0.005999799975,"F1_negatif":0.05848126489,"F1_netral":0.004183697603,"F1_positif":0.027091079894,"akurasi":0.010777205025}},{"id":"990e16b4f6de5c28","name":"IndoBERT | CLS","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"bert","seedCount":3,"idMetrics":{"F1_pasangan":0.690090348281,"presisi":0.714140271493,"recall":0.668154761905,"F1_pasangan_berbobot":0.68936804608,"F1_deteksi":0.79310505474,"F1_sentimen":0.467621968653,"F1_negatif":0.737580875038,"F1_netral":0.212169312169,"F1_positif":0.721901805913,"akurasi":0.898550724638},"oodMetrics":{"F1_pasangan":0.69648923921,"presisi":0.743120438965,"recall":0.655555555556,"F1_pasangan_berbobot":0.605185600993,"F1_deteksi":0.791014385112,"F1_sentimen":0.470928877098,"F1_negatif":0.725393545425,"F1_netral":0.173913043478,"F1_positif":0.780366875512,"akurasi":0.903555555556},"idStd":{"F1_pasangan":0.009574617079,"presisi":0.009820802846,"recall":0.025385003139,"F1_pasangan_berbobot":0.025750209091,"F1_deteksi":0.008929038506,"F1_sentimen":0.06489949248,"F1_negatif":0.006659663438,"F1_netral":0.093264380821,"F1_positif":0.008544758945,"akurasi":0.000905797101},"oodStd":{"F1_pasangan":0.011882400934,"presisi":0.008332056205,"recall":0.019245008973,"F1_pasangan_berbobot":0.010649198312,"F1_deteksi":0.012687032999,"F1_sentimen":0.009575081858,"F1_negatif":0.025975384363,"F1_netral":0.086956521739,"F1_positif":0.014874680746,"akurasi":0.003849001795}},{"id":"5146cfa0e3a90651","name":"IndoBERT | mean-pool","mode":"tanpa","phase":"A","family":"bert","seedCount":3,"idMetrics":{"F1_pasangan":0.673798741743,"presisi":0.68449223417,"recall":0.66369047619,"F1_pasangan_berbobot":0.693764792849,"F1_deteksi":0.781069308406,"F1_sentimen":0.499436612525,"F1_negatif":0.715941344913,"F1_netral":0.131446262716,"F1_positif":0.743571467595,"akurasi":0.891002415459},"oodMetrics":{"F1_pasangan":0.676175965241,"presisi":0.708836592511,"recall":0.646666666667,"F1_pasangan_berbobot":0.607650425172,"F1_deteksi":0.759857770123,"F1_sentimen":0.501422580925,"F1_negatif":0.690310421949,"F1_netral":0.17987654321,"F1_positif":0.797878469942,"akurasi":0.892},"idStd":{"F1_pasangan":0.015074108521,"presisi":0.023282308165,"recall":0.01363861814,"F1_pasangan_berbobot":0.022703442819,"F1_deteksi":0.013900516949,"F1_sentimen":0.040160905688,"F1_negatif":0.00658415855,"F1_netral":0.035174977016,"F1_positif":0.033230506261,"akurasi":0.007035736834},"oodStd":{"F1_pasangan":0.018751555691,"presisi":0.033191318127,"recall":0.006666666667,"F1_pasangan_berbobot":0.030481992761,"F1_deteksi":0.024568583272,"F1_sentimen":0.039463757561,"F1_negatif":0.01880560527,"F1_netral":0.107863866174,"F1_positif":0.01480249828,"akurasi":0.010066445914}},{"id":"8f6e2a305bb95231","name":"IndoBERT | mean-pool","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"bert","seedCount":3,"idMetrics":{"F1_pasangan":0.695801651986,"presisi":0.707860932717,"recall":0.684523809524,"F1_pasangan_berbobot":0.674275375199,"F1_deteksi":0.800220926715,"F1_sentimen":0.513008696128,"F1_negatif":0.746574380678,"F1_netral":0.241565452092,"F1_positif":0.710535285844,"akurasi":0.899456521739},"oodMetrics":{"F1_pasangan":0.677766480258,"presisi":0.728909767078,"recall":0.633333333333,"F1_pasangan_berbobot":0.620332891113,"F1_deteksi":0.76337908829,"F1_sentimen":0.484018390453,"F1_negatif":0.695817536589,"F1_netral":0.142512077295,"F1_positif":0.791666666667,"akurasi":0.895555555556},"idStd":{"F1_pasangan":0.010099100089,"presisi":0.008400289789,"recall":0.022908934998,"F1_pasangan_berbobot":0.017940402323,"F1_deteksi":0.00611158948,"F1_sentimen":0.023184001389,"F1_negatif":0.007319400905,"F1_netral":0.031735427844,"F1_positif":0.018097412286,"akurasi":0.001568886601},"oodStd":{"F1_pasangan":0.007277653023,"presisi":0.008339329307,"recall":0.006666666667,"F1_pasangan_berbobot":0.016921121516,"F1_deteksi":0.007313434231,"F1_sentimen":0.022394288776,"F1_negatif":0.007868922215,"F1_netral":0.048248754482,"F1_positif":0.01443375673,"akurasi":0.002775554666}},{"id":"4d464051c3cefbc4","name":"IndoLEM | CLS","mode":"tanpa","phase":"A","family":"indolem","seedCount":3,"idMetrics":{"F1_pasangan":0.605647959018,"presisi":0.595779179651,"recall":0.616071428571,"F1_pasangan_berbobot":0.583989927676,"F1_deteksi":0.70661738482,"F1_sentimen":0.447052719917,"F1_negatif":0.65240410151,"F1_netral":0.123905723906,"F1_positif":0.626767676768,"akurasi":0.85809178744},"oodMetrics":{"F1_pasangan":0.56691645679,"presisi":0.578817895719,"recall":0.555555555556,"F1_pasangan_berbobot":0.462507467777,"F1_deteksi":0.639436662509,"F1_sentimen":0.421152638049,"F1_negatif":0.601893221591,"F1_netral":0.162781662782,"F1_positif":0.603900297042,"akurasi":0.844444444444},"idStd":{"F1_pasangan":0.010172495635,"presisi":0.009563547442,"recall":0.017857142857,"F1_pasangan_berbobot":0.002145458607,"F1_deteksi":0.009411267306,"F1_sentimen":0.052047353222,"F1_negatif":0.015862414926,"F1_netral":0.070572262061,"F1_positif":0.015899066908,"akurasi":0.003660735402},"oodStd":{"F1_pasangan":0.014685966248,"presisi":0.017305650827,"recall":0.01387777333,"F1_pasangan_berbobot":0.0447352011,"F1_deteksi":0.01596774148,"F1_sentimen":0.00414764807,"F1_negatif":0.024216925606,"F1_netral":0.070010960726,"F1_positif":0.018375488996,"akurasi":0.006012333004}},{"id":"d4a1b26fdc448e26","name":"IndoLEM | CLS","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"indolem","seedCount":3,"idMetrics":{"F1_pasangan":0.643779551877,"presisi":0.647862833764,"recall":0.639880952381,"F1_pasangan_berbobot":0.617461863793,"F1_deteksi":0.744043051582,"F1_sentimen":0.489673399904,"F1_negatif":0.683263237907,"F1_netral":0.244527829894,"F1_positif":0.685326438268,"akurasi":0.876509661836},"oodMetrics":{"F1_pasangan":0.616717338966,"presisi":0.661463026077,"recall":0.577777777778,"F1_pasangan_berbobot":0.506794088655,"F1_deteksi":0.709270885059,"F1_sentimen":0.430575938303,"F1_negatif":0.665311860536,"F1_netral":0.15771043771,"F1_positif":0.65101010101,"akurasi":0.873777777778},"idStd":{"F1_pasangan":0.01763107466,"presisi":0.022643618225,"recall":0.01567805618,"F1_pasangan_berbobot":0.007622042479,"F1_deteksi":0.012275058871,"F1_sentimen":0.018758584782,"F1_negatif":0.018210449739,"F1_netral":0.077070385754,"F1_positif":0.027592952532,"akurasi":0.006798508605},"oodStd":{"F1_pasangan":0.015160812751,"presisi":0.006970541806,"recall":0.021430335024,"F1_pasangan_berbobot":0.020770254296,"F1_deteksi":0.015230214679,"F1_sentimen":0.026672506322,"F1_negatif":0.029515670954,"F1_netral":0.065686499263,"F1_positif":0.015176746668,"akurasi":0.004073400618}},{"id":"ef649e23c77b9d69","name":"LogReg TF-IDF (pembanding) + semi-otomatis","mode":"gold+pseudo","phase":"B","family":"lr","seedCount":1,"idMetrics":{"F1_pasangan":0.696016771488,"presisi":0.656126482213,"recall":0.741071428571,"F1_pasangan_berbobot":0.706645459448,"F1_deteksi":0.800838574423,"F1_sentimen":0.507554446913,"F1_negatif":0.744985673352,"F1_netral":0.260869565217,"F1_positif":0.731707317073,"akurasi":0.891304347826},"oodMetrics":{"F1_pasangan":0.645569620253,"presisi":0.614457831325,"recall":0.68,"F1_pasangan_berbobot":0.55742591804,"F1_deteksi":0.76582278481,"F1_sentimen":0.453410097164,"F1_negatif":0.695652173913,"F1_netral":0.074074074074,"F1_positif":0.707317073171,"akurasi":0.876},"idStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0},"oodStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0}},{"id":"bd2587ff47cb96f8","name":"LogReg TF-IDF (pembanding) + semi-otomatis","mode":"gold+pseudo+EDA","phase":"B","family":"lr","seedCount":1,"idMetrics":{"F1_pasangan":0.689075630252,"presisi":0.650793650794,"recall":0.732142857143,"F1_pasangan_berbobot":0.71124925833,"F1_deteksi":0.802521008403,"F1_sentimen":0.490995966434,"F1_negatif":0.741379310345,"F1_netral":0.227272727273,"F1_positif":0.714285714286,"akurasi":0.890398550725},"oodMetrics":{"F1_pasangan":0.641509433962,"presisi":0.607142857143,"recall":0.68,"F1_pasangan_berbobot":0.559528720561,"F1_deteksi":0.754716981132,"F1_sentimen":0.454955627657,"F1_negatif":0.685714285714,"F1_netral":0.076923076923,"F1_positif":0.707317073171,"akurasi":0.872},"idStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0},"oodStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0}},{"id":"fc89f1389ec64982","name":"DT | N-gram (1-3 kata) + semi-otomatis","mode":"gold+pseudo","phase":"B","family":"dt","seedCount":1,"idMetrics":{"F1_pasangan":0.595482546201,"presisi":0.551330798479,"recall":0.647321428571,"F1_pasangan_berbobot":0.620078904649,"F1_deteksi":0.755646817248,"F1_sentimen":0.39848592406,"F1_negatif":0.683760683761,"F1_netral":0.130434782609,"F1_positif":0.488888888889,"akurasi":0.856884057971},"oodMetrics":{"F1_pasangan":0.556962025316,"presisi":0.530120481928,"recall":0.586666666667,"F1_pasangan_berbobot":0.533930421866,"F1_deteksi":0.746835443038,"F1_sentimen":0.401658194142,"F1_negatif":0.587064676617,"F1_netral":0.08,"F1_positif":0.622222222222,"akurasi":0.853333333333},"idStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0},"oodStd":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0}},{"id":"8fa49909a0ca7619","name":"DT | N-gram (1-3 kata) + semi-otomatis","mode":"gold+pseudo+EDA","phase":"B","family":"dt","seedCount":5,"idMetrics":{"F1_pasangan":0.590977985004,"presisi":0.548184180046,"recall":0.641071428571,"F1_pasangan_berbobot":0.600952854098,"F1_deteksi":0.746510536189,"F1_sentimen":0.398213122278,"F1_negatif":0.671192188044,"F1_netral":0.14165374677,"F1_positif":0.482501986154,"akurasi":0.854166666667},"oodMetrics":{"F1_pasangan":0.56393847636,"presisi":0.541797864382,"recall":0.588,"F1_pasangan_berbobot":0.537434464252,"F1_deteksi":0.758320260913,"F1_sentimen":0.428315377851,"F1_negatif":0.59487028574,"F1_netral":0.090118577075,"F1_positif":0.612513368984,"akurasi":0.858666666667},"idStd":{"F1_pasangan":0.014146203791,"presisi":0.014682698312,"recall":0.014327505836,"F1_pasangan_berbobot":0.014059238868,"F1_deteksi":0.006335902342,"F1_sentimen":0.016533024439,"F1_negatif":0.012113713977,"F1_netral":0.047103507275,"F1_positif":0.027747164056,"akurasi":0.00496125505},"oodStd":{"F1_pasangan":0.004061324047,"presisi":0.004949201191,"recall":0.00557773351,"F1_pasangan_berbobot":0.008882929482,"F1_deteksi":0.002474771345,"F1_sentimen":0.00351764949,"F1_negatif":0.002229350512,"F1_netral":0.00176764267,"F1_positif":0.014445185619,"akurasi":0.001333333333}},{"id":"1e19d0ff3f928999","name":"BiLSTM | Word2Vec + semi-otomatis","mode":"gold+pseudo","phase":"B","family":"lstm","seedCount":5,"idMetrics":{"F1_pasangan":0.705867585847,"presisi":0.666844342575,"recall":0.75,"F1_pasangan_berbobot":0.695662275754,"F1_deteksi":0.802510832721,"F1_sentimen":0.545116171507,"F1_negatif":0.758301627237,"F1_netral":0.275914627423,"F1_positif":0.731709460846,"akurasi":0.89402173913},"oodMetrics":{"F1_pasangan":0.670960513779,"presisi":0.638026857407,"recall":0.708,"F1_pasangan_berbobot":0.558024387578,"F1_deteksi":0.787089945433,"F1_sentimen":0.519213148199,"F1_negatif":0.695920278421,"F1_netral":0.158988373945,"F1_positif":0.776223676805,"akurasi":0.8856},"idStd":{"F1_pasangan":0.005320289252,"presisi":0.009177896235,"recall":0.013759852685,"F1_pasangan_berbobot":0.013528183867,"F1_deteksi":0.007515444224,"F1_sentimen":0.047998914569,"F1_negatif":0.011208216733,"F1_netral":0.060522921547,"F1_positif":0.041888765085,"akurasi":0.002640829663},"oodStd":{"F1_pasangan":0.025818049452,"presisi":0.029545206458,"recall":0.028828997747,"F1_pasangan_berbobot":0.037051919332,"F1_deteksi":0.021390997067,"F1_sentimen":0.037807338938,"F1_negatif":0.025932304933,"F1_netral":0.048116175111,"F1_positif":0.027858699008,"akurasi":0.010039920318}},{"id":"7ce782b4ce3aa8f6","name":"BiLSTM | Word2Vec + semi-otomatis","mode":"gold+pseudo+EDA","phase":"B","family":"lstm","seedCount":5,"idMetrics":{"F1_pasangan":0.705884562469,"presisi":0.65719597371,"recall":0.7625,"F1_pasangan_berbobot":0.70598188164,"F1_deteksi":0.799243162627,"F1_sentimen":0.566047223332,"F1_negatif":0.756296209134,"F1_netral":0.336730232402,"F1_positif":0.728327609276,"akurasi":0.891485507246},"oodMetrics":{"F1_pasangan":0.681433891857,"presisi":0.634854423392,"recall":0.736,"F1_pasangan_berbobot":0.542752157031,"F1_deteksi":0.79644303453,"F1_sentimen":0.557437055194,"F1_negatif":0.706306433657,"F1_netral":0.227133627712,"F1_positif":0.783965756506,"akurasi":0.8872},"idStd":{"F1_pasangan":0.013911157391,"presisi":0.018188480649,"recall":0.009678340799,"F1_pasangan_berbobot":0.019162482122,"F1_deteksi":0.010782192705,"F1_sentimen":0.045426083541,"F1_negatif":0.017956502054,"F1_netral":0.022657984045,"F1_positif":0.032371002182,"akurasi":0.006321139972},"oodStd":{"F1_pasangan":0.020869741365,"presisi":0.021657178855,"recall":0.030037014203,"F1_pasangan_berbobot":0.015097555765,"F1_deteksi":0.013555935991,"F1_sentimen":0.029050727826,"F1_negatif":0.017391809818,"F1_netral":0.035379131604,"F1_positif":0.014023400777,"akurasi":0.006837803416}},{"id":"363d884c7f5ff883","name":"IndoBERT | mean-pool + semi-otomatis","mode":"gold+pseudo","phase":"B","family":"bert","seedCount":3,"idMetrics":{"F1_pasangan":0.708304553484,"presisi":0.68356567721,"recall":0.735119047619,"F1_pasangan_berbobot":0.717893779064,"F1_deteksi":0.81875932883,"F1_sentimen":0.508354503293,"F1_negatif":0.768451039703,"F1_netral":0.241481481481,"F1_positif":0.726736213145,"akurasi":0.900362318841},"oodMetrics":{"F1_pasangan":0.707721186629,"presisi":0.678215645073,"recall":0.74,"F1_pasangan_berbobot":0.656435596242,"F1_deteksi":0.809787321477,"F1_sentimen":0.516957070529,"F1_negatif":0.748760056946,"F1_netral":0.189477654995,"F1_positif":0.80162085976,"akurasi":0.899111111111},"idStd":{"F1_pasangan":0.012926118303,"presisi":0.018976916375,"recall":0.012887282794,"F1_pasangan_berbobot":0.010391841978,"F1_deteksi":0.013711614404,"F1_sentimen":0.010746859723,"F1_negatif":0.016392168334,"F1_netral":0.055570368396,"F1_positif":0.02159963062,"akurasi":0.006531795789},"oodStd":{"F1_pasangan":0.006132120953,"presisi":0.002402590694,"recall":0.013333333333,"F1_pasangan_berbobot":0.013976467597,"F1_deteksi":0.00201283292,"F1_sentimen":0.009069888196,"F1_negatif":0.006620152979,"F1_netral":0.044651117277,"F1_positif":0.010680369673,"akurasi":0.000769800359}},{"id":"b701ac097c0cfe57","name":"IndoBERT | CLS + LoRA (r=8)","mode":"tanpa","phase":"A","family":"bert","seedCount":3,"idMetrics":{"F1_pasangan":0.672823969469,"presisi":0.673139944748,"recall":0.672619047619,"F1_pasangan_berbobot":0.643955131215,"F1_deteksi":0.767936968575,"F1_sentimen":0.489723052776,"F1_negatif":0.724253789655,"F1_netral":0.199601568023,"F1_positif":0.697694954478,"akurasi":0.886473429952},"oodMetrics":{"F1_pasangan":0.668255970498,"presisi":0.686704327813,"recall":0.651111111111,"F1_pasangan_berbobot":0.574299861452,"F1_deteksi":0.732075005883,"F1_sentimen":0.546109969242,"F1_negatif":0.69611521634,"F1_netral":0.239145299145,"F1_positif":0.734027466786,"akurasi":0.883111111111},"idStd":{"F1_pasangan":0.028926524768,"presisi":0.036038102103,"recall":0.022021798492,"F1_pasangan_berbobot":0.02999576263,"F1_deteksi":0.015748966875,"F1_sentimen":0.024987122873,"F1_negatif":0.024911803918,"F1_netral":0.092062533,"F1_positif":0.027509670017,"akurasi":0.009977482876},"oodStd":{"F1_pasangan":0.005238252202,"presisi":0.019290540596,"recall":0.007698003589,"F1_pasangan_berbobot":0.023019600684,"F1_deteksi":0.007385362617,"F1_sentimen":0.027088770363,"F1_negatif":0.016089095784,"F1_netral":0.077009068744,"F1_positif":0.028713304807,"akurasi":0.004073400618}},{"id":"6162041c01fa74e1","name":"IndoBERT | CLS + LoRA (r=8)","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"bert","seedCount":3,"idMetrics":{"F1_pasangan":0.68916997895,"presisi":0.698681786057,"recall":0.68005952381,"F1_pasangan_berbobot":0.682539376673,"F1_deteksi":0.787155193885,"F1_sentimen":0.501420627647,"F1_negatif":0.745194445195,"F1_netral":0.212562114888,"F1_positif":0.708379475821,"akurasi":0.895229468599},"oodMetrics":{"F1_pasangan":0.676094689678,"presisi":0.708703266395,"recall":0.646666666667,"F1_pasangan_berbobot":0.587395557193,"F1_deteksi":0.761849549824,"F1_sentimen":0.495610131743,"F1_negatif":0.700761954239,"F1_netral":0.203456790123,"F1_positif":0.772564313082,"akurasi":0.892444444444},"idStd":{"F1_pasangan":0.014506464668,"presisi":0.005803342935,"recall":0.022908934998,"F1_pasangan_berbobot":0.028180162235,"F1_deteksi":0.021973278675,"F1_sentimen":0.031605304639,"F1_negatif":0.012189010832,"F1_netral":0.017505866823,"F1_positif":0.03100939984,"akurasi":0.00603109431},"oodStd":{"F1_pasangan":0.027177663518,"presisi":0.036536755949,"recall":0.024037008503,"F1_pasangan_berbobot":0.026995847935,"F1_deteksi":0.011490227084,"F1_sentimen":0.032122838011,"F1_negatif":0.019908693872,"F1_netral":0.04871649365,"F1_positif":0.033318070565,"akurasi":0.007581654271}},{"id":"e04b49be9e0ad2fc","name":"IndoBERT | mean-pool + LoRA (r=8)","mode":"tanpa","phase":"A","family":"bert","seedCount":3,"idMetrics":{"F1_pasangan":0.662047645026,"presisi":0.646625483722,"recall":0.678571428571,"F1_pasangan_berbobot":0.645993778524,"F1_deteksi":0.762179517287,"F1_sentimen":0.506689710254,"F1_negatif":0.713605728191,"F1_netral":0.193573364305,"F1_positif":0.688943744562,"akurasi":0.880132850242},"oodMetrics":{"F1_pasangan":0.656736982853,"presisi":0.65630180233,"recall":0.657777777778,"F1_pasangan_berbobot":0.554124746425,"F1_deteksi":0.736534410382,"F1_sentimen":0.551815297883,"F1_negatif":0.68264523892,"F1_netral":0.226020892688,"F1_positif":0.731157241039,"akurasi":0.878222222222},"idStd":{"F1_pasangan":0.017644369551,"presisi":0.028641511979,"recall":0.007732369677,"F1_pasangan_berbobot":0.020846814767,"F1_deteksi":0.015249130118,"F1_sentimen":0.013855866711,"F1_negatif":0.018388437019,"F1_netral":0.097597839762,"F1_positif":0.026848187629,"akurasi":0.009163037986},"oodStd":{"F1_pasangan":0.038846759244,"presisi":0.050625945589,"recall":0.031505437508,"F1_pasangan_berbobot":0.020446622157,"F1_deteksi":0.025720238959,"F1_sentimen":0.051066883069,"F1_negatif":0.028705232688,"F1_netral":0.125010314696,"F1_positif":0.04371464562,"akurasi":0.01533816349}},{"id":"6f5bf0e6f660e55d","name":"IndoBERT | mean-pool + LoRA (r=8)","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"bert","seedCount":3,"idMetrics":{"F1_pasangan":0.681967943505,"presisi":0.655985378667,"recall":0.71130952381,"F1_pasangan_berbobot":0.676895002965,"F1_deteksi":0.776204630506,"F1_sentimen":0.539419676291,"F1_negatif":0.72997030688,"F1_netral":0.249358747768,"F1_positif":0.705540240177,"akurasi":0.885265700483},"oodMetrics":{"F1_pasangan":0.656729415267,"presisi":0.647441974864,"recall":0.668888888889,"F1_pasangan_berbobot":0.532736105088,"F1_deteksi":0.729296663252,"F1_sentimen":0.542280483423,"F1_negatif":0.656236731121,"F1_netral":0.229021842355,"F1_positif":0.783292642806,"akurasi":0.874666666667},"idStd":{"F1_pasangan":0.003992830498,"presisi":0.025039601234,"recall":0.022908934998,"F1_pasangan_berbobot":0.018617604564,"F1_deteksi":0.00715803712,"F1_sentimen":0.049159720714,"F1_negatif":0.021835753019,"F1_netral":0.085421858704,"F1_positif":0.029421543698,"akurasi":0.006552697589},"oodStd":{"F1_pasangan":0.015445399996,"presisi":0.044052910803,"recall":0.032885885749,"F1_pasangan_berbobot":0.037035302377,"F1_deteksi":0.023359137253,"F1_sentimen":0.01711121908,"F1_negatif":0.023528695715,"F1_netral":0.068164947889,"F1_positif":0.028100135729,"akurasi":0.013131810402}},{"id":"6f58bb0b03fa7050","name":"IndoLEM | CLS + LoRA (r=8)","mode":"tanpa","phase":"A","family":"indolem","seedCount":3,"idMetrics":{"F1_pasangan":0.610642644657,"presisi":0.586682871644,"recall":0.636904761905,"F1_pasangan_berbobot":0.622212410465,"F1_deteksi":0.720430866301,"F1_sentimen":0.488094830448,"F1_negatif":0.663977270263,"F1_netral":0.14245014245,"F1_positif":0.625742630385,"akurasi":0.858393719807},"oodMetrics":{"F1_pasangan":0.575454492588,"presisi":0.562150430623,"recall":0.591111111111,"F1_pasangan_berbobot":0.499972768833,"F1_deteksi":0.68122269584,"F1_sentimen":0.481498969827,"F1_negatif":0.61537871008,"F1_netral":0.138271604938,"F1_positif":0.615215053763,"akurasi":0.847555555556},"idStd":{"F1_pasangan":0.016258798814,"presisi":0.021558566229,"recall":0.01567805618,"F1_pasangan_berbobot":0.013603234167,"F1_deteksi":0.003585332213,"F1_sentimen":0.042681093063,"F1_negatif":0.008209302311,"F1_netral":0.077671258577,"F1_positif":0.024948001904,"akurasi":0.005893484691},"oodStd":{"F1_pasangan":0.014756755556,"presisi":0.018586764184,"recall":0.039063101847,"F1_pasangan_berbobot":0.026034505596,"F1_deteksi":0.031802511039,"F1_sentimen":0.051077551067,"F1_negatif":0.020453505164,"F1_netral":0.133607400084,"F1_positif":0.030863539966,"akurasi":0.007581654271}},{"id":"a47b9c411bd2d156","name":"IndoLEM | CLS + LoRA (r=8)","mode":"EDA lengkap (RI+RD+SI+SD)","phase":"A","family":"indolem","seedCount":3,"idMetrics":{"F1_pasangan":0.63419626327,"presisi":0.601336172125,"recall":0.671130952381,"F1_pasangan_berbobot":0.609788925664,"F1_deteksi":0.733916071995,"F1_sentimen":0.541940842644,"F1_negatif":0.676773035394,"F1_netral":0.277207977208,"F1_positif":0.671550671551,"akurasi":0.864130434783},"oodMetrics":{"F1_pasangan":0.621133180588,"presisi":0.603039350384,"recall":0.642222222222,"F1_pasangan_berbobot":0.528220863058,"F1_deteksi":0.728237073448,"F1_sentimen":0.508530276872,"F1_negatif":0.677167151743,"F1_netral":0.188888888889,"F1_positif":0.652203532804,"akurasi":0.865333333333},"idStd":{"F1_pasangan":0.031727059175,"presisi":0.038250436062,"recall":0.024587368515,"F1_pasangan_berbobot":0.023658315503,"F1_deteksi":0.024568820881,"F1_sentimen":0.016157623245,"F1_negatif":0.044514296234,"F1_netral":0.088230357045,"F1_positif":0.023777881983,"akurasi":0.014379083212},"oodStd":{"F1_pasangan":0.01008121461,"presisi":0.03715853477,"recall":0.020367003089,"F1_pasangan_berbobot":0.016338898975,"F1_deteksi":0.000636796675,"F1_sentimen":0.025986216027,"F1_negatif":0.010124680036,"F1_netral":0.105847549351,"F1_positif":0.050925180125,"akurasi":0.00811035004}},{"id":"964fbdbfb185d1e2","name":"IndoBERT | mean-pool + LoRA (r=4)","mode":"tanpa","phase":"A","family":"bert","seedCount":3,"idMetrics":{"F1_pasangan":0.668561524043,"presisi":0.652057770734,"recall":0.686011904762,"F1_pasangan_berbobot":0.672809569763,"F1_deteksi":0.781644353466,"F1_sentimen":0.532561890094,"F1_negatif":0.722905065282,"F1_netral":0.210372960373,"F1_positif":0.694365402333,"akurasi":0.88556763285},"oodMetrics":{"F1_pasangan":0.662088875554,"presisi":0.662044373305,"recall":0.662222222222,"F1_pasangan_berbobot":0.557876837932,"F1_deteksi":0.735382649376,"F1_sentimen":0.535249087673,"F1_negatif":0.691730785469,"F1_netral":0.18962962963,"F1_positif":0.745689270492,"akurasi":0.879555555556},"idStd":{"F1_pasangan":0.014356677111,"presisi":0.01288620976,"recall":0.018586303567,"F1_pasangan_berbobot":0.009129004083,"F1_deteksi":0.01499195131,"F1_sentimen":0.013155827476,"F1_negatif":0.009220422096,"F1_netral":0.050255269609,"F1_positif":0.035849146699,"akurasi":0.005229622004},"oodStd":{"F1_pasangan":0.02139099464,"presisi":0.015324220973,"recall":0.02775554666,"F1_pasangan_berbobot":0.005304462712,"F1_deteksi":0.027012007912,"F1_sentimen":0.030125806506,"F1_negatif":0.025851548541,"F1_netral":0.097508045463,"F1_positif":0.019802783902,"akurasi":0.00857213401}},{"id":"c66b2a659ba5942f","name":"IndoBERT | mean-pool + LoRA (r=16)","mode":"tanpa","phase":"A","family":"bert","seedCount":3,"idMetrics":{"F1_pasangan":0.671002117173,"presisi":0.678955169423,"recall":0.66369047619,"F1_pasangan_berbobot":0.660518405405,"F1_deteksi":0.768989734048,"F1_sentimen":0.494588659628,"F1_negatif":0.718236908875,"F1_netral":0.186628488954,"F1_positif":0.713238984242,"akurasi":0.88768115942},"oodMetrics":{"F1_pasangan":0.672559264492,"presisi":0.696020658339,"recall":0.651111111111,"F1_pasangan_berbobot":0.591312722661,"F1_deteksi":0.757412313408,"F1_sentimen":0.510163017953,"F1_negatif":0.697028965136,"F1_netral":0.187600644122,"F1_positif":0.761838049874,"akurasi":0.889777777778},"idStd":{"F1_pasangan":0.012158980503,"presisi":0.00458184385,"recall":0.026909436488,"F1_pasangan_berbobot":0.007436884629,"F1_deteksi":0.005243106758,"F1_sentimen":0.061440522012,"F1_negatif":0.004826142001,"F1_netral":0.065908424208,"F1_positif":0.045396719781,"akurasi":0.001568886601},"oodStd":{"F1_pasangan":0.023381390452,"presisi":0.018904511965,"recall":0.034210676263,"F1_pasangan_berbobot":0.025624534951,"F1_deteksi":0.024987115329,"F1_sentimen":0.022888478659,"F1_negatif":0.023285283677,"F1_netral":0.030201287172,"F1_positif":0.036468925969,"akurasi":0.007343427396}}]'), Tu = /* @__PURE__ */ JSON.parse('[{"name":"Kelas terbanyak","phase":"A","mode":"tanpa","family":"majority","id":"ca41c07a01b49db4","idMetrics":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0.8011363636363636},"oodMetrics":{"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0.8053221288515405}},{"name":"LogReg TF-IDF","phase":"A","mode":"tanpa","family":"lr","id":"bade677b966535de","idMetrics":{"F1_pasangan":0.6616161616161615,"presisi":0.7043010752688172,"recall":0.6238095238095238,"F1_pasangan_berbobot":0.6730735666886313,"F1_deteksi":0.7323232323232324,"F1_sentimen":0.36791027452259334,"F1_negatif":0.7322033898305085,"F1_netral":0.07142857142857142,"F1_positif":0.6027397260273972,"akurasi":0.8863636363636364},"oodMetrics":{"F1_pasangan":0.5619834710743803,"presisi":0.6601941747572816,"recall":0.4892086330935252,"F1_pasangan_berbobot":0.4943390450358223,"F1_deteksi":0.6363636363636364,"F1_sentimen":0.3748274672187715,"F1_negatif":0.6081081081081081,"F1_netral":0,"F1_positif":0.6052631578947368,"akurasi":0.8641456582633054}},{"name":"DT | BoW (kata tunggal)","phase":"A","mode":"tanpa","family":"dt","id":"a2ad93b688cc7564","idMetrics":{"F1_pasangan":0.570048309178744,"presisi":0.5784313725490197,"recall":0.5619047619047619,"F1_pasangan_berbobot":0.5882511217840575,"F1_deteksi":0.7342995169082126,"F1_sentimen":0.3516079761693797,"F1_negatif":0.6402640264026402,"F1_netral":0.06666666666666667,"F1_positif":0.49382716049382713,"akurasi":0.8636363636363636},"oodMetrics":{"F1_pasangan":0.45038167938931295,"presisi":0.4796747967479675,"recall":0.4244604316546763,"F1_pasangan_berbobot":0.4048271934963512,"F1_deteksi":0.6564885496183206,"F1_sentimen":0.3202923015014519,"F1_negatif":0.4840764331210191,"F1_netral":0.06666666666666667,"F1_positif":0.5333333333333333,"akurasi":0.8361344537815126}},{"name":"DT | BoW (kata tunggal)","phase":"A","mode":"duplikasi","family":"dt","id":"895a2d817aeefe8e","idMetrics":{"F1_pasangan":0.5169082125603865,"presisi":0.5245098039215687,"recall":0.5095238095238095,"F1_pasangan_berbobot":0.5135128450195182,"F1_deteksi":0.6908212560386473,"F1_sentimen":0.38508555306012915,"F1_negatif":0.5787545787545788,"F1_netral":0.13333333333333333,"F1_positif":0.5208333333333334,"akurasi":0.8446969696969697},"oodMetrics":{"F1_pasangan":0.46874999999999994,"presisi":0.5128205128205128,"recall":0.4316546762589928,"F1_pasangan_berbobot":0.4614895854756805,"F1_deteksi":0.6328125,"F1_sentimen":0.3510369435891258,"F1_negatif":0.4370860927152318,"F1_netral":0.08695652173913043,"F1_positif":0.6341463414634146,"akurasi":0.8389355742296919}},{"name":"DT | BoW (kata tunggal)","phase":"A","mode":"random (RI+RD)","family":"dt","id":"0b9c4665cf3c99ff","idMetrics":{"F1_pasangan":0.5047619047619047,"presisi":0.5047619047619047,"recall":0.5047619047619047,"F1_pasangan_berbobot":0.5224115029109995,"F1_deteksi":0.6904761904761905,"F1_sentimen":0.3720000649165882,"F1_negatif":0.5754385964912281,"F1_netral":0.13953488372093023,"F1_positif":0.45652173913043476,"akurasi":0.8399621212121212},"oodMetrics":{"F1_pasangan":0.4784313725490196,"presisi":0.5258620689655172,"recall":0.43884892086330934,"F1_pasangan_berbobot":0.4735901388943285,"F1_deteksi":0.6588235294117647,"F1_sentimen":0.3518093193615015,"F1_negatif":0.4657534246575342,"F1_netral":0.07692307692307693,"F1_positif":0.6265060240963856,"akurasi":0.8459383753501402}},{"name":"DT | BoW (kata tunggal)","phase":"A","mode":"semantik (SI+SD)","family":"dt","id":"0c852f3f1c0dd324","idMetrics":{"F1_pasangan":0.5305164319248825,"presisi":0.5231481481481481,"recall":0.5380952380952381,"F1_pasangan_berbobot":0.5446306473756208,"F1_deteksi":0.6948356807511737,"F1_sentimen":0.4133046859167717,"F1_negatif":0.5964912280701754,"F1_netral":0.18604651162790697,"F1_positif":0.4897959183673469,"akurasi":0.84375},"oodMetrics":{"F1_pasangan":0.4674329501915709,"presisi":0.5,"recall":0.43884892086330934,"F1_pasangan_berbobot":0.4584130611345897,"F1_deteksi":0.6896551724137931,"F1_sentimen":0.3698474781697842,"F1_negatif":0.4413793103448276,"F1_netral":0.07407407407407407,"F1_positif":0.6292134831460674,"akurasi":0.84593837535014}},{"name":"DT | BoW (kata tunggal)","phase":"A","mode":"EDA lengkap (RI+RD+SI+SD)","family":"dt","id":"9cf83738263c278e","idMetrics":{"F1_pasangan":0.494061757719715,"presisi":0.4928909952606635,"recall":0.49523809523809526,"F1_pasangan_berbobot":0.46673897342534987,"F1_deteksi":0.6935866983372921,"F1_sentimen":0.3724588808998183,"F1_negatif":0.5539568345323741,"F1_netral":0.13953488372093023,"F1_positif":0.48,"akurasi":0.8380681818181818},"oodMetrics":{"F1_pasangan":0.4627450980392157,"presisi":0.5086206896551724,"recall":0.4244604316546763,"F1_pasangan_berbobot":0.4587232608337098,"F1_deteksi":0.6823529411764706,"F1_sentimen":0.3481453700429449,"F1_negatif":0.4413793103448276,"F1_netral":0,"F1_positif":0.6352941176470588,"akurasi":0.8473389355742297}},{"name":"DT | N-gram (1-3 kata)","phase":"A","mode":"tanpa","family":"dt","id":"501f4fb5c7f8fef5","idMetrics":{"F1_pasangan":0.5454545454545454,"presisi":0.5480769230769231,"recall":0.5428571428571428,"F1_pasangan_berbobot":0.6069978412821163,"F1_deteksi":0.7177033492822966,"F1_sentimen":0.3389941221246026,"F1_negatif":0.6312292358803987,"F1_netral":0.18181818181818182,"F1_positif":0.38095238095238093,"akurasi":0.8541666666666666},"oodMetrics":{"F1_pasangan":0.47232472324723246,"presisi":0.48484848484848486,"recall":0.460431654676259,"F1_pasangan_berbobot":0.41880294887846164,"F1_deteksi":0.6642066420664207,"F1_sentimen":0.3429635602838217,"F1_negatif":0.4942528735632184,"F1_netral":0,"F1_positif":0.56,"akurasi":0.8361344537815126}},{"name":"DT | N-gram (1-3 kata)","phase":"A","mode":"duplikasi","family":"dt","id":"3a65ab09f8f77d8c","idMetrics":{"F1_pasangan":0.47368421052631576,"presisi":0.47596153846153844,"recall":0.4714285714285714,"F1_pasangan_berbobot":0.46401999188716386,"F1_deteksi":0.6507177033492823,"F1_sentimen":0.33672592898561066,"F1_negatif":0.5403508771929825,"F1_netral":0.13636363636363635,"F1_positif":0.42696629213483145,"akurasi":0.8267045454545455},"oodMetrics":{"F1_pasangan":0.4452554744525547,"presisi":0.45185185185185184,"recall":0.43884892086330934,"F1_pasangan_berbobot":0.42542451579684537,"F1_deteksi":0.6204379562043796,"F1_sentimen":0.3324675324675324,"F1_negatif":0.4539877300613497,"F1_netral":0,"F1_positif":0.5714285714285714,"akurasi":0.8207282913165267}},{"name":"DT | N-gram (1-3 kata)","phase":"A","mode":"random (RI+RD)","family":"dt","id":"3b789cb415e860ea","idMetrics":{"F1_pasangan":0.4939467312348668,"presisi":0.5024630541871922,"recall":0.4857142857142857,"F1_pasangan_berbobot":0.5252579724204021,"F1_deteksi":0.6585956416464891,"F1_sentimen":0.33776070621615856,"F1_negatif":0.5683453237410072,"F1_netral":0.18181818181818182,"F1_positif":0.4175824175824176,"akurasi":0.8342803030303031},"oodMetrics":{"F1_pasangan":0.46494464944649444,"presisi":0.4772727272727273,"recall":0.45323741007194246,"F1_pasangan_berbobot":0.44662949696695875,"F1_deteksi":0.6199261992619927,"F1_sentimen":0.35803393021018076,"F1_negatif":0.4774193548387097,"F1_netral":0,"F1_positif":0.5977011494252874,"akurasi":0.8263305322128852}},{"name":"DT | N-gram (1-3 kata)","phase":"A","mode":"semantik (SI+SD)","family":"dt","id":"c304994cc1332969","idMetrics":{"F1_pasangan":0.46976744186046515,"presisi":0.4590909090909091,"recall":0.48095238095238096,"F1_pasangan_berbobot":0.45747622790001263,"F1_deteksi":0.6837209302325581,"F1_sentimen":0.3404343782381443,"F1_negatif":0.5512367491166078,"F1_netral":0.12244897959183673,"F1_positif":0.40816326530612246,"akurasi":0.8276515151515151},"oodMetrics":{"F1_pasangan":0.45818181818181825,"presisi":0.4632352941176471,"recall":0.45323741007194246,"F1_pasangan_berbobot":0.43380474832986904,"F1_deteksi":0.6472727272727272,"F1_sentimen":0.37639206710314194,"F1_negatif":0.4528301886792453,"F1_netral":0.07692307692307693,"F1_positif":0.5777777777777777,"akurasi":0.8277310924369748}},{"name":"DT | N-gram (1-3 kata)","phase":"A","mode":"EDA lengkap (RI+RD+SI+SD)","family":"dt","id":"466d8a2db04a1d65","idMetrics":{"F1_pasangan":0.463302752293578,"presisi":0.4469026548672566,"recall":0.48095238095238096,"F1_pasangan_berbobot":0.45511041061171337,"F1_deteksi":0.6605504587155964,"F1_sentimen":0.3512891710282014,"F1_negatif":0.5379310344827586,"F1_netral":0.1702127659574468,"F1_positif":0.3838383838383838,"akurasi":0.819128787878788},"oodMetrics":{"F1_pasangan":0.4855072463768116,"presisi":0.48905109489051096,"recall":0.48201438848920863,"F1_pasangan_berbobot":0.48076409664793535,"F1_deteksi":0.6739130434782609,"F1_sentimen":0.3870014431487727,"F1_negatif":0.484472049689441,"F1_netral":0,"F1_positif":0.6292134831460674,"akurasi":0.8375350140056023}},{"name":"DT | TF-IDF (1-2 kata)","phase":"A","mode":"tanpa","family":"dt","id":"df47ea93c5231d98","idMetrics":{"F1_pasangan":0.5268292682926828,"presisi":0.54,"recall":0.5142857142857142,"F1_pasangan_berbobot":0.5595617360856802,"F1_deteksi":0.7268292682926829,"F1_sentimen":0.30577143593797945,"F1_negatif":0.6112956810631229,"F1_netral":0,"F1_positif":0.42105263157894735,"akurasi":0.8551136363636364},"oodMetrics":{"F1_pasangan":0.4868913857677903,"presisi":0.5078125,"recall":0.4676258992805755,"F1_pasangan_berbobot":0.4667206274064663,"F1_deteksi":0.6591760299625468,"F1_sentimen":0.31910599411118556,"F1_negatif":0.5084745762711864,"F1_netral":0,"F1_positif":0.6060606060606061,"akurasi":0.8403361344537815}},{"name":"DT | TF-IDF (1-2 kata)","phase":"A","mode":"duplikasi","family":"dt","id":"ce4bd447a7ab4c23","idMetrics":{"F1_pasangan":0.5606060606060607,"presisi":0.5967741935483871,"recall":0.5285714285714286,"F1_pasangan_berbobot":0.5445736251842879,"F1_deteksi":0.7171717171717171,"F1_sentimen":0.3680311708762018,"F1_negatif":0.6330935251798561,"F1_netral":0.15,"F1_positif":0.5128205128205128,"akurasi":0.8645833333333334},"oodMetrics":{"F1_pasangan":0.4032921810699589,"presisi":0.47115384615384615,"recall":0.35251798561151076,"F1_pasangan_berbobot":0.2861653151503874,"F1_deteksi":0.5843621399176955,"F1_sentimen":0.27214444911813335,"F1_negatif":0.3829787234042553,"F1_netral":0.07407407407407407,"F1_positif":0.56,"akurasi":0.8277310924369748}},{"name":"DT | TF-IDF (1-2 kata)","phase":"A","mode":"random (RI+RD)","family":"dt","id":"5cd6c3f780dccc00","idMetrics":{"F1_pasangan":0.5500000000000002,"presisi":0.5789473684210527,"recall":0.5238095238095238,"F1_pasangan_berbobot":0.5705133224566232,"F1_deteksi":0.7,"F1_sentimen":0.4194920326802695,"F1_negatif":0.6120996441281139,"F1_netral":0.18604651162790697,"F1_positif":0.5263157894736842,"akurasi":0.8579545454545455},"oodMetrics":{"F1_pasangan":0.45783132530120485,"presisi":0.5181818181818182,"recall":0.41007194244604317,"F1_pasangan_berbobot":0.38920794556099286,"F1_deteksi":0.6265060240963856,"F1_sentimen":0.33201802460114477,"F1_negatif":0.44594594594594594,"F1_netral":0.08,"F1_positif":0.6052631578947368,"akurasi":0.8403361344537815}},{"name":"DT | TF-IDF (1-2 kata)","phase":"A","mode":"semantik (SI+SD)","family":"dt","id":"518944969927e8d0","idMetrics":{"F1_pasangan":0.5239294710327457,"presisi":0.5561497326203209,"recall":0.49523809523809526,"F1_pasangan_berbobot":0.5455333518467662,"F1_deteksi":0.6750629722921915,"F1_sentimen":0.35882153263282435,"F1_negatif":0.5848375451263538,"F1_netral":0.15,"F1_positif":0.5,"akurasi":0.8494318181818183},"oodMetrics":{"F1_pasangan":0.4497991967871486,"presisi":0.509090909090909,"recall":0.4028776978417266,"F1_pasangan_berbobot":0.3362299215190442,"F1_deteksi":0.6024096385542169,"F1_sentimen":0.3320608444511953,"F1_negatif":0.40559440559440557,"F1_netral":0.08695652173913043,"F1_positif":0.6265060240963856,"akurasi":0.834733893557423}},{"name":"DT | TF-IDF (1-2 kata)","phase":"A","mode":"EDA lengkap (RI+RD+SI+SD)","family":"dt","id":"bedc7db4aec1880e","idMetrics":{"F1_pasangan":0.5508684863523573,"presisi":0.5751295336787565,"recall":0.5285714285714286,"F1_pasangan_berbobot":0.5609955168560294,"F1_deteksi":0.6997518610421837,"F1_sentimen":0.33432501950099297,"F1_negatif":0.6293706293706294,"F1_netral":0.05555555555555555,"F1_positif":0.49382716049382713,"akurasi":0.8570075757575758},"oodMetrics":{"F1_pasangan":0.46031746031746035,"presisi":0.5132743362831859,"recall":0.4172661870503597,"F1_pasangan_berbobot":0.35282789850843815,"F1_deteksi":0.6111111111111112,"F1_sentimen":0.33263963237081523,"F1_negatif":0.42953020134228187,"F1_netral":0.07142857142857142,"F1_positif":0.6666666666666666,"akurasi":0.8361344537815126}},{"name":"BiLSTM | Acak","phase":"A","mode":"tanpa","family":"lstm","id":"43735cf8a855f8d1","idMetrics":{"F1_pasangan":0.5727923627684964,"presisi":0.5741626794258373,"recall":0.5714285714285714,"F1_pasangan_berbobot":0.5944380396046467,"F1_deteksi":0.6634844868735084,"F1_sentimen":0.4170339031837574,"F1_negatif":0.6291390728476821,"F1_netral":0.20408163265306123,"F1_positif":0.5882352941176471,"akurasi":0.8484848484848483},"oodMetrics":{"F1_pasangan":0.4518518518518519,"presisi":0.46564885496183206,"recall":0.43884892086330934,"F1_pasangan_berbobot":0.34152765342722335,"F1_deteksi":0.6074074074074074,"F1_sentimen":0.327730582621887,"F1_negatif":0.5,"F1_netral":0.15,"F1_positif":0.5135135135135135,"akurasi":0.8221288515406163}},{"name":"BiLSTM | Acak","phase":"A","mode":"EDA lengkap (RI+RD+SI+SD)","family":"lstm","id":"f5e850146cd3eeeb","idMetrics":{"F1_pasangan":0.6029411764705882,"presisi":0.6212121212121212,"recall":0.5857142857142857,"F1_pasangan_berbobot":0.602066014545064,"F1_deteksi":0.6813725490196079,"F1_sentimen":0.3567893365835387,"F1_negatif":0.631578947368421,"F1_netral":0.18181818181818182,"F1_positif":0.676056338028169,"akurasi":0.8617424242424242},"oodMetrics":{"F1_pasangan":0.5263157894736842,"presisi":0.5511811023622047,"recall":0.5035971223021583,"F1_pasangan_berbobot":0.39537959890798086,"F1_deteksi":0.6090225563909775,"F1_sentimen":0.3751988618499655,"F1_negatif":0.5590062111801242,"F1_netral":0,"F1_positif":0.6024096385542169,"akurasi":0.838935574229692}},{"name":"BiLSTM | Word2Vec","phase":"A","mode":"tanpa","family":"lstm","id":"dfbbe9c48492f7b2","idMetrics":{"F1_pasangan":0.6225490196078431,"presisi":0.6414141414141414,"recall":0.6047619047619047,"F1_pasangan_berbobot":0.6654191168768985,"F1_deteksi":0.7303921568627451,"F1_sentimen":0.4361823361823362,"F1_negatif":0.6798679867986799,"F1_netral":0.15789473684210525,"F1_positif":0.6268656716417911,"akurasi":0.875},"oodMetrics":{"F1_pasangan":0.5886792452830187,"presisi":0.6190476190476191,"recall":0.5611510791366906,"F1_pasangan_berbobot":0.47362078238025385,"F1_deteksi":0.6792452830188679,"F1_sentimen":0.4051872556305587,"F1_negatif":0.6198830409356725,"F1_netral":0,"F1_positif":0.6944444444444444,"akurasi":0.8641456582633054}},{"name":"BiLSTM | Word2Vec","phase":"A","mode":"EDA lengkap (RI+RD+SI+SD)","family":"lstm","id":"ad2a584753515b4c","idMetrics":{"F1_pasangan":0.639618138424821,"presisi":0.6411483253588517,"recall":0.638095238095238,"F1_pasangan_berbobot":0.6147418927012188,"F1_deteksi":0.7255369928400954,"F1_sentimen":0.4187014605344914,"F1_negatif":0.673202614379085,"F1_netral":0.22857142857142856,"F1_positif":0.6923076923076923,"akurasi":0.8740530303030303},"oodMetrics":{"F1_pasangan":0.5639097744360901,"presisi":0.5905511811023622,"recall":0.539568345323741,"F1_pasangan_berbobot":0.4252873089132787,"F1_deteksi":0.6616541353383458,"F1_sentimen":0.4290826892820594,"F1_negatif":0.5432098765432098,"F1_netral":0.16,"F1_positif":0.7341772151898734,"akurasi":0.8557422969187676}},{"name":"BiLSTM | FastText","phase":"A","mode":"tanpa","family":"lstm","id":"45332abc603fe527","idMetrics":{"F1_pasangan":0.6291560102301791,"presisi":0.6795580110497238,"recall":0.5857142857142857,"F1_pasangan_berbobot":0.6326414579168954,"F1_deteksi":0.7161125319693095,"F1_sentimen":0.4238499786180714,"F1_negatif":0.6690647482014388,"F1_netral":0.23809523809523808,"F1_positif":0.704225352112676,"akurasi":0.8787878787878788},"oodMetrics":{"F1_pasangan":0.5593869731800766,"presisi":0.5983606557377049,"recall":0.5251798561151079,"F1_pasangan_berbobot":0.42026114537055453,"F1_deteksi":0.6819923371647509,"F1_sentimen":0.4012207807099448,"F1_negatif":0.5477707006369427,"F1_netral":0.07407407407407407,"F1_positif":0.7532467532467533,"akurasi":0.8613445378151261}},{"name":"BiLSTM | FastText","phase":"A","mode":"EDA lengkap (RI+RD+SI+SD)","family":"lstm","id":"51cd581d88b432df","idMetrics":{"F1_pasangan":0.6748166259168704,"presisi":0.6934673366834171,"recall":0.6571428571428571,"F1_pasangan_berbobot":0.6696948688454865,"F1_deteksi":0.7530562347188264,"F1_sentimen":0.4369463329460305,"F1_negatif":0.7181208053691275,"F1_netral":0.23529411764705882,"F1_positif":0.7012987012987013,"akurasi":0.8892045454545455},"oodMetrics":{"F1_pasangan":0.5984848484848484,"presisi":0.632,"recall":0.5683453237410072,"F1_pasangan_berbobot":0.4806497822762316,"F1_deteksi":0.6818181818181818,"F1_sentimen":0.42729893968929056,"F1_negatif":0.5975609756097561,"F1_netral":0.1,"F1_positif":0.725,"akurasi":0.8669467787114846}},{"name":"IndoBERT | CLS","phase":"A","mode":"tanpa","family":"bert","id":"a5ba7ab2776e594e","idMetrics":{"F1_pasangan":0.7096774193548387,"presisi":0.7409326424870466,"recall":0.680952380952381,"F1_pasangan_berbobot":0.6871739623942085,"F1_deteksi":0.7890818858560794,"F1_sentimen":0.4569074393403714,"F1_negatif":0.743421052631579,"F1_netral":0.20689655172413793,"F1_positif":0.7714285714285715,"akurasi":0.9043560606060607},"oodMetrics":{"F1_pasangan":0.6872586872586872,"presisi":0.7416666666666667,"recall":0.6402877697841727,"F1_pasangan_berbobot":0.6338622213295843,"F1_deteksi":0.7644787644787645,"F1_sentimen":0.4739937330517041,"F1_negatif":0.6993865030674846,"F1_netral":0.19047619047619047,"F1_positif":0.8,"akurasi":0.9005602240896359}},{"name":"IndoBERT | CLS","phase":"A","mode":"EDA lengkap (RI+RD+SI+SD)","family":"bert","id":"629807ed506f92da","idMetrics":{"F1_pasangan":0.6938775510204082,"presisi":0.6623376623376623,"recall":0.7285714285714285,"F1_pasangan_berbobot":0.6690643356848235,"F1_deteksi":0.780045351473923,"F1_sentimen":0.44584750022449127,"F1_negatif":0.7359050445103857,"F1_netral":0.25806451612903225,"F1_positif":0.684931506849315,"akurasi":0.8901515151515151},"oodMetrics":{"F1_pasangan":0.6552901023890785,"presisi":0.6233766233766234,"recall":0.6906474820143885,"F1_pasangan_berbobot":0.5542377223763825,"F1_deteksi":0.7440273037542662,"F1_sentimen":0.46990706201912186,"F1_negatif":0.6836734693877551,"F1_netral":0.10526315789473684,"F1_positif":0.717948717948718,"akurasi":0.876750700280112}},{"name":"IndoBERT | mean-pool","phase":"A","mode":"tanpa","family":"bert","id":"7ada3282d88bd89a","idMetrics":{"F1_pasangan":0.687960687960688,"presisi":0.7106598984771574,"recall":0.6666666666666666,"F1_pasangan_berbobot":0.6768970040744481,"F1_deteksi":0.7911547911547911,"F1_sentimen":0.45915194110049223,"F1_negatif":0.7254901960784313,"F1_netral":0.12903225806451613,"F1_positif":0.7714285714285715,"akurasi":0.899621212121212},"oodMetrics":{"F1_pasangan":0.7045454545454545,"presisi":0.744,"recall":0.6690647482014388,"F1_pasangan_berbobot":0.645344878340326,"F1_deteksi":0.7878787878787878,"F1_sentimen":0.48459457325024546,"F1_negatif":0.7218934911242604,"F1_netral":0.19047619047619047,"F1_positif":0.8108108108108109,"akurasi":0.9061624649859944}},{"name":"IndoBERT | mean-pool","phase":"A","mode":"EDA lengkap (RI+RD+SI+SD)","family":"bert","id":"218d391af0e2cee8","idMetrics":{"F1_pasangan":0.6864988558352403,"presisi":0.6607929515418502,"recall":0.7142857142857143,"F1_pasangan_berbobot":0.6718042071109686,"F1_deteksi":0.7734553775743707,"F1_sentimen":0.4639479591233977,"F1_negatif":0.7147147147147147,"F1_netral":0.20689655172413793,"F1_positif":0.7466666666666667,"akurasi":0.8882575757575758},"oodMetrics":{"F1_pasangan":0.6456140350877192,"presisi":0.6301369863013698,"recall":0.6618705035971223,"F1_pasangan_berbobot":0.5619259180179107,"F1_deteksi":0.7298245614035088,"F1_sentimen":0.4580721747388414,"F1_negatif":0.6526315789473685,"F1_netral":0.10526315789473684,"F1_positif":0.7631578947368421,"akurasi":0.8753501400560224}},{"name":"IndoLEM | CLS","phase":"A","mode":"tanpa","family":"bert","id":"360c46206de80d32","idMetrics":{"F1_pasangan":0.597285067873303,"presisi":0.5689655172413793,"recall":0.6285714285714286,"F1_pasangan_berbobot":0.5751907087194137,"F1_deteksi":0.6877828054298643,"F1_sentimen":0.4747616648437442,"F1_negatif":0.6412698412698413,"F1_netral":0.11428571428571428,"F1_positif":0.6304347826086957,"akurasi":0.8503787878787881},"oodMetrics":{"F1_pasangan":0.5517241379310345,"presisi":0.5298013245033113,"recall":0.5755395683453237,"F1_pasangan_berbobot":0.48596623133665656,"F1_deteksi":0.6344827586206897,"F1_sentimen":0.4660511434999191,"F1_negatif":0.6127167630057804,"F1_netral":0.16666666666666666,"F1_positif":0.5376344086021505,"akurasi":0.834733893557423}},{"name":"IndoLEM | CLS","phase":"A","mode":"EDA lengkap (RI+RD+SI+SD)","family":"bert","id":"b958089f63b01638","idMetrics":{"F1_pasangan":0.6585365853658537,"presisi":0.675,"recall":0.6428571428571429,"F1_pasangan_berbobot":0.6351220508924543,"F1_deteksi":0.7463414634146341,"F1_sentimen":0.4963872675157359,"F1_negatif":0.695364238410596,"F1_netral":0.25,"F1_positif":0.6842105263157895,"akurasi":0.8844696969696969},"oodMetrics":{"F1_pasangan":0.6159695817490495,"presisi":0.6532258064516129,"recall":0.5827338129496403,"F1_pasangan_berbobot":0.5557865488766912,"F1_deteksi":0.6996197718631179,"F1_sentimen":0.4152547634252215,"F1_negatif":0.6666666666666666,"F1_netral":0,"F1_positif":0.6666666666666666,"akurasi":0.8739495798319328}},{"name":"LogReg TF-IDF","phase":"B","mode":"gold+pseudo","family":"lr","id":"ddd40be67b6bcf72","idMetrics":{"F1_pasangan":0.6873614190687362,"presisi":0.6431535269709544,"recall":0.7380952380952381,"F1_pasangan_berbobot":0.6998285996103962,"F1_deteksi":0.7893569844789357,"F1_sentimen":0.45182055379512565,"F1_negatif":0.7374631268436578,"F1_netral":0.25,"F1_positif":0.65,"akurasi":0.8882575757575758},"oodMetrics":{"F1_pasangan":0.6551724137931034,"presisi":0.6291390728476821,"recall":0.6834532374100719,"F1_pasangan_berbobot":0.5342632631236341,"F1_deteksi":0.7655172413793103,"F1_sentimen":0.44312131677327754,"F1_negatif":0.6947368421052632,"F1_netral":0,"F1_positif":0.7160493827160493,"akurasi":0.8823529411764707}},{"name":"LogReg TF-IDF","phase":"B","mode":"gold+pseudo+EDA","family":"lr","id":"8db622107096cdfb","idMetrics":{"F1_pasangan":0.6917960088691797,"presisi":0.6473029045643154,"recall":0.7428571428571429,"F1_pasangan_berbobot":0.7086840062460565,"F1_deteksi":0.7937915742793792,"F1_sentimen":0.45280475477932663,"F1_negatif":0.7411764705882353,"F1_netral":0.25806451612903225,"F1_positif":0.65,"akurasi":0.8901515151515151},"oodMetrics":{"F1_pasangan":0.6552901023890785,"presisi":0.6233766233766234,"recall":0.6906474820143885,"F1_pasangan_berbobot":0.5317175142585865,"F1_deteksi":0.764505119453925,"F1_sentimen":0.44453635307203476,"F1_negatif":0.6907216494845361,"F1_netral":0,"F1_positif":0.725,"akurasi":0.880952380952381}},{"name":"DT | N-gram (1-3 kata)","phase":"B","mode":"gold+pseudo","family":"dt","id":"b399860313e2d480","idMetrics":{"F1_pasangan":0.6045454545454545,"presisi":0.5782608695652174,"recall":0.6333333333333333,"F1_pasangan_berbobot":0.6148659189309275,"F1_deteksi":0.7318181818181818,"F1_sentimen":0.3943735496970107,"F1_negatif":0.6606060606060606,"F1_netral":0.13333333333333333,"F1_positif":0.55,"akurasi":0.8617424242424242},"oodMetrics":{"F1_pasangan":0.5220338983050847,"presisi":0.4935897435897436,"recall":0.5539568345323741,"F1_pasangan_berbobot":0.4203219093678067,"F1_deteksi":0.7254237288135593,"F1_sentimen":0.39722671350916827,"F1_negatif":0.5463917525773195,"F1_netral":0.09090909090909091,"F1_positif":0.5822784810126582,"akurasi":0.8445378151260505}},{"name":"DT | N-gram (1-3 kata)","phase":"B","mode":"gold+pseudo+EDA","family":"dt","id":"113b3df3ad4cb2d3","idMetrics":{"F1_pasangan":0.6247191011235955,"presisi":0.5914893617021276,"recall":0.6619047619047619,"F1_pasangan_berbobot":0.6340238968372361,"F1_deteksi":0.7595505617977528,"F1_sentimen":0.4033356177595024,"F1_negatif":0.6863905325443787,"F1_netral":0.14285714285714285,"F1_positif":0.5316455696202531,"akurasi":0.8702651515151515},"oodMetrics":{"F1_pasangan":0.5314685314685316,"presisi":0.5170068027210885,"recall":0.5467625899280576,"F1_pasangan_berbobot":0.4198828221846225,"F1_deteksi":0.7202797202797203,"F1_sentimen":0.4009156387123363,"F1_negatif":0.5473684210526316,"F1_netral":0.10526315789473684,"F1_positif":0.5974025974025974,"akurasi":0.8501400560224089}},{"name":"BiLSTM | Word2Vec","phase":"B","mode":"gold+pseudo","family":"lstm","id":"02091d0912544663","idMetrics":{"F1_pasangan":0.7061611374407584,"presisi":0.7028301886792453,"recall":0.7095238095238096,"F1_pasangan_berbobot":0.6673693366962695,"F1_deteksi":0.8009478672985783,"F1_sentimen":0.5155890998404259,"F1_negatif":0.7476038338658147,"F1_netral":0.25806451612903225,"F1_positif":0.717948717948718,"akurasi":0.9015151515151515},"oodMetrics":{"F1_pasangan":0.6808510638297872,"presisi":0.6713286713286714,"recall":0.6906474820143885,"F1_pasangan_berbobot":0.5684510704945405,"F1_deteksi":0.8014184397163121,"F1_sentimen":0.5020547266049515,"F1_negatif":0.7011494252873564,"F1_netral":0.16666666666666666,"F1_positif":0.7857142857142857,"akurasi":0.8977591036414566}},{"name":"BiLSTM | Word2Vec","phase":"B","mode":"gold+pseudo+EDA","family":"lstm","id":"4b5b0db4d3f0279c","idMetrics":{"F1_pasangan":0.7172413793103448,"presisi":0.6933333333333334,"recall":0.7428571428571429,"F1_pasangan_berbobot":0.6915023151606341,"F1_deteksi":0.8045977011494253,"F1_sentimen":0.49465397595478894,"F1_negatif":0.7610062893081762,"F1_netral":0.35294117647058826,"F1_positif":0.6987951807228916,"akurasi":0.9015151515151515},"oodMetrics":{"F1_pasangan":0.6782006920415224,"presisi":0.6533333333333333,"recall":0.7050359712230215,"F1_pasangan_berbobot":0.5613403881078564,"F1_deteksi":0.7750865051903114,"F1_sentimen":0.5248070256155687,"F1_negatif":0.6888888888888889,"F1_netral":0.17391304347826086,"F1_positif":0.7906976744186046,"akurasi":0.8893557422969188}},{"name":"IndoBERT | mean-pool","phase":"B","mode":"gold+pseudo","family":"bert","id":"734c0ba772fa972b","idMetrics":{"F1_pasangan":0.7255813953488373,"presisi":0.7090909090909091,"recall":0.7428571428571429,"F1_pasangan_berbobot":0.7201111635733686,"F1_deteksi":0.827906976744186,"F1_sentimen":0.47831354079082433,"F1_negatif":0.7763975155279503,"F1_netral":0.1935483870967742,"F1_positif":0.7272727272727273,"akurasi":0.9090909090909092},"oodMetrics":{"F1_pasangan":0.7216494845360826,"presisi":0.6907894736842105,"recall":0.7553956834532374,"F1_pasangan_berbobot":0.6406079637140739,"F1_deteksi":0.8384879725085911,"F1_sentimen":0.496601391276227,"F1_negatif":0.7593582887700535,"F1_netral":0.18181818181818182,"F1_positif":0.7804878048780488,"akurasi":0.9103641456582633}}]'), ml = [
  [
    "BCA mobile",
    [
      [
        108,
        6,
        5,
        5
      ],
      [
        104,
        15,
        5,
        0
      ],
      [
        82,
        32,
        3,
        7
      ],
      [
        105,
        17,
        1,
        1
      ],
      [
        84,
        35,
        3,
        2
      ],
      [
        115,
        6,
        2,
        1
      ]
    ],
    [
      [
        7063,
        67,
        23,
        72
      ],
      [
        6219,
        879,
        121,
        6
      ],
      [
        3966,
        2881,
        71,
        307
      ],
      [
        6620,
        595,
        7,
        3
      ],
      [
        4355,
        2752,
        35,
        83
      ],
      [
        6837,
        379,
        5,
        4
      ]
    ]
  ],
  [
    "BNI Mobile",
    [
      [
        81,
        4,
        3,
        4
      ],
      [
        83,
        8,
        0,
        1
      ],
      [
        62,
        22,
        6,
        2
      ],
      [
        87,
        4,
        1,
        0
      ],
      [
        51,
        36,
        1,
        4
      ],
      [
        88,
        3,
        1,
        0
      ]
    ],
    [
      [
        7451,
        40,
        15,
        47
      ],
      [
        7049,
        388,
        114,
        2
      ],
      [
        5063,
        2240,
        53,
        197
      ],
      [
        7199,
        350,
        0,
        4
      ],
      [
        3962,
        3502,
        37,
        52
      ],
      [
        7396,
        144,
        10,
        3
      ]
    ]
  ],
  [
    "BRImo",
    [
      [
        76,
        5,
        2,
        6
      ],
      [
        77,
        10,
        1,
        1
      ],
      [
        63,
        6,
        0,
        20
      ],
      [
        76,
        12,
        0,
        1
      ],
      [
        67,
        18,
        0,
        4
      ],
      [
        77,
        10,
        0,
        2
      ]
    ],
    [
      [
        5291,
        62,
        16,
        144
      ],
      [
        5105,
        357,
        48,
        3
      ],
      [
        3863,
        847,
        57,
        746
      ],
      [
        4860,
        638,
        6,
        9
      ],
      [
        3851,
        1428,
        40,
        194
      ],
      [
        5221,
        270,
        5,
        17
      ]
    ]
  ],
  [
    "DANA",
    [
      [
        99,
        9,
        4,
        7
      ],
      [
        103,
        16,
        0,
        0
      ],
      [
        91,
        11,
        3,
        14
      ],
      [
        106,
        13,
        0,
        0
      ],
      [
        107,
        9,
        2,
        1
      ],
      [
        108,
        6,
        2,
        3
      ]
    ],
    [
      [
        4833,
        266,
        36,
        125
      ],
      [
        4278,
        903,
        69,
        10
      ],
      [
        3371,
        1417,
        36,
        436
      ],
      [
        4973,
        282,
        4,
        1
      ],
      [
        4521,
        661,
        18,
        60
      ],
      [
        4811,
        173,
        231,
        45
      ]
    ]
  ],
  [
    "GoPay",
    [
      [
        51,
        6,
        1,
        3
      ],
      [
        40,
        16,
        2,
        3
      ],
      [
        30,
        11,
        5,
        15
      ],
      [
        58,
        3,
        0,
        0
      ],
      [
        59,
        1,
        1,
        0
      ],
      [
        47,
        2,
        1,
        11
      ]
    ],
    [
      [
        4529,
        153,
        21,
        204
      ],
      [
        4214,
        631,
        56,
        6
      ],
      [
        3051,
        1226,
        33,
        597
      ],
      [
        4770,
        127,
        2,
        8
      ],
      [
        4378,
        415,
        7,
        107
      ],
      [
        4413,
        274,
        32,
        188
      ]
    ]
  ],
  [
    "Jenius",
    [
      [
        111,
        12,
        0,
        12
      ],
      [
        119,
        8,
        2,
        6
      ],
      [
        99,
        9,
        3,
        24
      ],
      [
        110,
        13,
        5,
        7
      ],
      [
        89,
        37,
        0,
        9
      ],
      [
        110,
        12,
        2,
        11
      ]
    ],
    [
      [
        7792,
        268,
        26,
        209
      ],
      [
        7727,
        339,
        98,
        131
      ],
      [
        6150,
        1081,
        85,
        979
      ],
      [
        7005,
        929,
        15,
        346
      ],
      [
        4829,
        2881,
        44,
        541
      ],
      [
        7303,
        761,
        122,
        109
      ]
    ]
  ],
  [
    "LinkAja",
    [
      [
        102,
        17,
        1,
        7
      ],
      [
        95,
        22,
        9,
        1
      ],
      [
        68,
        40,
        8,
        11
      ],
      [
        105,
        18,
        4,
        0
      ],
      [
        103,
        21,
        1,
        2
      ],
      [
        115,
        8,
        1,
        3
      ]
    ],
    [
      [
        6343,
        291,
        15,
        48
      ],
      [
        4929,
        1555,
        212,
        1
      ],
      [
        3759,
        2581,
        88,
        269
      ],
      [
        6098,
        586,
        9,
        4
      ],
      [
        4939,
        1673,
        39,
        46
      ],
      [
        6299,
        362,
        11,
        25
      ]
    ]
  ],
  [
    "Livin by Mandiri",
    [
      [
        50,
        7,
        3,
        4
      ],
      [
        57,
        6,
        1,
        0
      ],
      [
        52,
        6,
        2,
        4
      ],
      [
        49,
        12,
        3,
        0
      ],
      [
        47,
        14,
        0,
        3
      ],
      [
        60,
        3,
        1,
        0
      ]
    ],
    [
      [
        6165,
        340,
        72,
        47
      ],
      [
        6176,
        374,
        69,
        5
      ],
      [
        5830,
        535,
        63,
        196
      ],
      [
        4879,
        1737,
        5,
        3
      ],
      [
        5418,
        1121,
        25,
        60
      ],
      [
        6192,
        416,
        8,
        8
      ]
    ]
  ],
  [
    "OVO",
    [
      [
        141,
        20,
        1,
        0
      ],
      [
        108,
        50,
        1,
        3
      ],
      [
        86,
        57,
        16,
        3
      ],
      [
        152,
        10,
        0,
        0
      ],
      [
        131,
        30,
        1,
        0
      ],
      [
        115,
        44,
        3,
        0
      ]
    ],
    [
      [
        7623,
        357,
        15,
        34
      ],
      [
        5783,
        2031,
        212,
        3
      ],
      [
        4496,
        3158,
        234,
        141
      ],
      [
        7506,
        519,
        3,
        1
      ],
      [
        5779,
        2182,
        38,
        30
      ],
      [
        6728,
        1265,
        17,
        19
      ]
    ]
  ],
  [
    "myBCA",
    [
      [
        116,
        2,
        2,
        5
      ],
      [
        114,
        9,
        1,
        1
      ],
      [
        106,
        12,
        0,
        7
      ],
      [
        93,
        22,
        6,
        4
      ],
      [
        64,
        51,
        5,
        5
      ],
      [
        112,
        10,
        1,
        2
      ]
    ],
    [
      [
        7221,
        42,
        16,
        69
      ],
      [
        6660,
        577,
        99,
        12
      ],
      [
        5461,
        1562,
        54,
        271
      ],
      [
        6554,
        778,
        9,
        7
      ],
      [
        3558,
        3584,
        112,
        94
      ],
      [
        6997,
        330,
        13,
        8
      ]
    ]
  ]
], Vu = [
  [
    "BCA mobile",
    7349,
    "id"
  ],
  [
    "BNI Mobile",
    7645,
    "id"
  ],
  [
    "BRImo",
    5602,
    "id"
  ],
  [
    "DANA",
    5379,
    "id"
  ],
  [
    "GoPay",
    4968,
    "ood"
  ],
  [
    "Jenius",
    8430,
    "id"
  ],
  [
    "LinkAja",
    6824,
    "id"
  ],
  [
    "Livin by Mandiri",
    6688,
    "ood"
  ],
  [
    "OVO",
    8191,
    "id"
  ],
  [
    "myBCA",
    7473,
    "id"
  ]
], G8 = [
  [
    "LogReg TF-IDF (pembanding)",
    "ID",
    0.654,
    0.696,
    0.042
  ],
  [
    "LogReg TF-IDF (pembanding)",
    "OOD",
    0.562,
    0.646,
    0.084
  ],
  [
    "DT | N-gram (1-3 kata)",
    "ID",
    0.543,
    0.595,
    0.053
  ],
  [
    "DT | N-gram (1-3 kata)",
    "OOD",
    0.456,
    0.557,
    0.101
  ],
  [
    "BiLSTM | Word2Vec",
    "ID",
    0.642,
    0.702,
    0.06
  ],
  [
    "BiLSTM | Word2Vec",
    "OOD",
    0.551,
    0.673,
    0.122
  ],
  [
    "IndoBERT | mean-pool",
    "ID",
    0.659,
    0.694,
    0.034
  ],
  [
    "IndoBERT | mean-pool",
    "OOD",
    0.658,
    0.701,
    0.043
  ]
], Zs = /* @__PURE__ */ JSON.parse('[{"model":"Kelas terbanyak","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0.7971014492753623},{"model":"Kelas terbanyak","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0,"presisi":0,"recall":0,"F1_pasangan_berbobot":0,"F1_deteksi":0,"F1_sentimen":0,"F1_negatif":0,"F1_netral":0,"F1_positif":0,"akurasi":0.7999999999999999},{"model":"LogReg TF-IDF (pembanding)","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.6542056074766356,"presisi":0.6862745098039216,"recall":0.625,"F1_pasangan_berbobot":0.6574610715128585,"F1_deteksi":0.7289719626168224,"F1_sentimen":0.3793845058369256,"F1_negatif":0.7220447284345048,"F1_netral":0.1621621621621621,"F1_positif":0.6153846153846154,"akurasi":0.8804347826086957},{"model":"LogReg TF-IDF (pembanding)","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.5617977528089888,"presisi":0.6410256410256411,"recall":0.5,"F1_pasangan_berbobot":0.4823008993902936,"F1_deteksi":0.6292134831460674,"F1_sentimen":0.4119029608520093,"F1_negatif":0.6134969325153374,"F1_netral":0,"F1_positif":0.6172839506172839,"akurasi":0.856},{"model":"DT | BoW (kata tunggal)","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.4889867841409691,"presisi":0.4826086956521739,"recall":0.4955357142857143,"F1_pasangan_berbobot":0.4821828804641074,"F1_deteksi":0.6960352422907489,"F1_sentimen":0.3369548601512444,"F1_negatif":0.5632911392405063,"F1_netral":0.1153846153846153,"F1_positif":0.4418604651162791,"akurasi":0.8324275362318841},{"model":"DT | BoW (kata tunggal)","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.4784053156146179,"presisi":0.4768211920529801,"recall":0.48,"F1_pasangan_berbobot":0.4519526094119648,"F1_deteksi":0.6710963455149501,"F1_sentimen":0.4155055451314184,"F1_negatif":0.5212765957446809,"F1_netral":0.1764705882352941,"F1_positif":0.5063291139240507,"akurasi":0.8293333333333334},{"model":"DT | N-gram (1-3 kata)","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.5426008968609864,"presisi":0.545045045045045,"recall":0.5401785714285714,"F1_pasangan_berbobot":0.5485230233631972,"F1_deteksi":0.7443946188340808,"F1_sentimen":0.3866041864447729,"F1_negatif":0.610062893081761,"F1_netral":0.2127659574468085,"F1_positif":0.4691358024691358,"akurasi":0.8559782608695651},{"model":"DT | N-gram (1-3 kata)","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.4555160142348755,"presisi":0.4885496183206106,"recall":0.4266666666666667,"F1_pasangan_berbobot":0.3521285246401889,"F1_deteksi":0.6903914590747331,"F1_sentimen":0.3388781946218579,"F1_negatif":0.4912280701754385,"F1_netral":0.064516129032258,"F1_positif":0.5316455696202531,"akurasi":0.84},{"model":"DT | TF-IDF (1-2 kata)","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.5,"presisi":0.5141509433962265,"recall":0.4866071428571428,"F1_pasangan_berbobot":0.5256571438833462,"F1_deteksi":0.6972477064220184,"F1_sentimen":0.3804346841548685,"F1_negatif":0.567741935483871,"F1_netral":0.2857142857142857,"F1_positif":0.3636363636363636,"akurasi":0.8414855072463769},{"model":"DT | TF-IDF (1-2 kata)","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.4765342960288808,"presisi":0.5196850393700787,"recall":0.44,"F1_pasangan_berbobot":0.3828492938918846,"F1_deteksi":0.6859205776173285,"F1_sentimen":0.3361990340211756,"F1_negatif":0.4943820224719101,"F1_netral":0,"F1_positif":0.6111111111111112,"akurasi":0.8453333333333334},{"model":"DT | BoW (kata tunggal)","aug":"duplikasi","uji":"test_id","seed":0,"F1_pasangan":0.4636363636363635,"presisi":0.4722222222222222,"recall":0.4553571428571428,"F1_pasangan_berbobot":0.4298896058861292,"F1_deteksi":0.65,"F1_sentimen":0.3479443227196589,"F1_negatif":0.5084745762711864,"F1_netral":0.1785714285714285,"F1_positif":0.4943820224719101,"akurasi":0.8233695652173915},{"model":"DT | BoW (kata tunggal)","aug":"duplikasi","uji":"test_ood","seed":0,"F1_pasangan":0.4949152542372881,"presisi":0.503448275862069,"recall":0.4866666666666667,"F1_pasangan_berbobot":0.4740949209047256,"F1_deteksi":0.6915254237288135,"F1_sentimen":0.4018516024643475,"F1_negatif":0.5232558139534884,"F1_netral":0.1142857142857142,"F1_positif":0.5909090909090909,"akurasi":0.84},{"model":"DT | BoW (kata tunggal)","aug":"random (RI+RD)","uji":"test_id","seed":0,"F1_pasangan":0.5034013605442177,"presisi":0.511520737327189,"recall":0.4955357142857143,"F1_pasangan_berbobot":0.5138294124365017,"F1_deteksi":0.6938775510204082,"F1_sentimen":0.3992284697934415,"F1_negatif":0.5555555555555556,"F1_netral":0.1967213114754098,"F1_positif":0.5434782608695652,"akurasi":0.8396739130434782},{"model":"DT | BoW (kata tunggal)","aug":"random (RI+RD)","uji":"test_ood","seed":0,"F1_pasangan":0.5150501672240803,"presisi":0.5167785234899329,"recall":0.5133333333333333,"F1_pasangan_berbobot":0.4970739216447105,"F1_deteksi":0.7090301003344481,"F1_sentimen":0.3984905193616628,"F1_negatif":0.5325443786982249,"F1_netral":0.0606060606060606,"F1_positif":0.6391752577319587,"akurasi":0.8453333333333334},{"model":"DT | BoW (kata tunggal)","aug":"random (RI+RD)","uji":"test_id","seed":1,"F1_pasangan":0.4444444444444445,"presisi":0.4615384615384615,"recall":0.4285714285714285,"F1_pasangan_berbobot":0.4474916780213525,"F1_deteksi":0.6712962962962963,"F1_sentimen":0.3442922355786453,"F1_negatif":0.4927536231884058,"F1_netral":0.2222222222222222,"F1_positif":0.4516129032258064,"akurasi":0.8269927536231885},{"model":"DT | BoW (kata tunggal)","aug":"random (RI+RD)","uji":"test_ood","seed":1,"F1_pasangan":0.4899328859060403,"presisi":0.4932432432432432,"recall":0.4866666666666667,"F1_pasangan_berbobot":0.4563618323718602,"F1_deteksi":0.697986577181208,"F1_sentimen":0.4276966874237524,"F1_negatif":0.4941176470588235,"F1_netral":0.2352941176470588,"F1_positif":0.574468085106383,"akurasi":0.8386666666666667},{"model":"DT | BoW (kata tunggal)","aug":"random (RI+RD)","uji":"test_id","seed":2,"F1_pasangan":0.5241379310344828,"presisi":0.5402843601895735,"recall":0.5089285714285714,"F1_pasangan_berbobot":0.5331943187000735,"F1_deteksi":0.7080459770114943,"F1_sentimen":0.3566139104983743,"F1_negatif":0.593103448275862,"F1_netral":0.1851851851851851,"F1_positif":0.5054945054945055,"akurasi":0.8487318840579711},{"model":"DT | BoW (kata tunggal)","aug":"random (RI+RD)","uji":"test_ood","seed":2,"F1_pasangan":0.4844290657439446,"presisi":0.5035971223021583,"recall":0.4666666666666667,"F1_pasangan_berbobot":0.471281691963108,"F1_deteksi":0.6782006920415224,"F1_sentimen":0.3762856611581047,"F1_negatif":0.4942528735632184,"F1_netral":0.074074074074074,"F1_positif":0.5909090909090909,"akurasi":0.8386666666666667},{"model":"DT | BoW (kata tunggal)","aug":"random (RI+RD)","uji":"test_id","seed":3,"F1_pasangan":0.4825986078886311,"presisi":0.5024154589371981,"recall":0.4642857142857143,"F1_pasangan_berbobot":0.5001860626846794,"F1_deteksi":0.6960556844547564,"F1_sentimen":0.3624122341707588,"F1_negatif":0.5428571428571428,"F1_netral":0.1923076923076923,"F1_positif":0.4646464646464646,"akurasi":0.8396739130434782},{"model":"DT | BoW (kata tunggal)","aug":"random (RI+RD)","uji":"test_ood","seed":3,"F1_pasangan":0.4933333333333334,"presisi":0.4933333333333333,"recall":0.4933333333333333,"F1_pasangan_berbobot":0.4622805999755228,"F1_deteksi":0.7,"F1_sentimen":0.3989477651614849,"F1_negatif":0.5116279069767442,"F1_netral":0.074074074074074,"F1_positif":0.5742574257425742,"akurasi":0.8386666666666667},{"model":"DT | BoW (kata tunggal)","aug":"random (RI+RD)","uji":"test_id","seed":4,"F1_pasangan":0.4694835680751174,"presisi":0.495049504950495,"recall":0.4464285714285714,"F1_pasangan_berbobot":0.4003438176989322,"F1_deteksi":0.6713615023474179,"F1_sentimen":0.3677221999988646,"F1_negatif":0.5270758122743683,"F1_netral":0.1481481481481481,"F1_positif":0.4842105263157895,"akurasi":0.8342391304347826},{"model":"DT | BoW (kata tunggal)","aug":"random (RI+RD)","uji":"test_ood","seed":4,"F1_pasangan":0.4610169491525424,"presisi":0.4689655172413793,"recall":0.4533333333333333,"F1_pasangan_berbobot":0.4180879274249825,"F1_deteksi":0.6372881355932203,"F1_sentimen":0.3607829330051552,"F1_negatif":0.5,"F1_netral":0.064516129032258,"F1_positif":0.5227272727272727,"akurasi":0.8226666666666667},{"model":"DT | BoW (kata tunggal)","aug":"semantik (SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.4639639639639639,"presisi":0.4681818181818182,"recall":0.4598214285714285,"F1_pasangan_berbobot":0.3833983352370222,"F1_deteksi":0.6711711711711712,"F1_sentimen":0.3814439017655391,"F1_negatif":0.5156794425087108,"F1_netral":0.2181818181818181,"F1_positif":0.4509803921568627,"akurasi":0.8260869565217391},{"model":"DT | BoW (kata tunggal)","aug":"semantik (SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.4749163879598662,"presisi":0.4765100671140939,"recall":0.4733333333333333,"F1_pasangan_berbobot":0.4634657109530342,"F1_deteksi":0.6755852842809364,"F1_sentimen":0.3874986480631026,"F1_negatif":0.48,"F1_netral":0.08,"F1_positif":0.5656565656565656,"akurasi":0.8306666666666667},{"model":"DT | BoW (kata tunggal)","aug":"semantik (SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.4955357142857143,"presisi":0.4955357142857143,"recall":0.4955357142857143,"F1_pasangan_berbobot":0.4537551389067228,"F1_deteksi":0.7008928571428571,"F1_sentimen":0.4063236440832981,"F1_negatif":0.5547945205479452,"F1_netral":0.1851851851851851,"F1_positif":0.4901960784313725,"akurasi":0.8369565217391304},{"model":"DT | BoW (kata tunggal)","aug":"semantik (SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.4610169491525424,"presisi":0.4689655172413793,"recall":0.4533333333333333,"F1_pasangan_berbobot":0.3971579345439939,"F1_deteksi":0.6576271186440678,"F1_sentimen":0.3428643573655059,"F1_negatif":0.4916201117318435,"F1_netral":0,"F1_positif":0.5217391304347826,"akurasi":0.8266666666666667},{"model":"DT | BoW (kata tunggal)","aug":"semantik (SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.4956896551724138,"presisi":0.4791666666666667,"recall":0.5133928571428571,"F1_pasangan_berbobot":0.518997156624334,"F1_deteksi":0.6853448275862069,"F1_sentimen":0.3867896952258638,"F1_negatif":0.5559105431309904,"F1_netral":0.175438596491228,"F1_positif":0.4893617021276595,"akurasi":0.8278985507246377},{"model":"DT | BoW (kata tunggal)","aug":"semantik (SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.5190311418685121,"presisi":0.539568345323741,"recall":0.5,"F1_pasangan_berbobot":0.4875057774244282,"F1_deteksi":0.6920415224913494,"F1_sentimen":0.3943628686684242,"F1_negatif":0.5780346820809249,"F1_netral":0.08,"F1_positif":0.5274725274725275,"akurasi":0.848},{"model":"DT | BoW (kata tunggal)","aug":"semantik (SI+SD)","uji":"test_id","seed":3,"F1_pasangan":0.4824561403508772,"presisi":0.4741379310344827,"recall":0.4910714285714285,"F1_pasangan_berbobot":0.4904703470969785,"F1_deteksi":0.6885964912280702,"F1_sentimen":0.3658569364711654,"F1_negatif":0.5342019543973942,"F1_netral":0.1851851851851851,"F1_positif":0.4842105263157895,"akurasi":0.8288043478260869},{"model":"DT | BoW (kata tunggal)","aug":"semantik (SI+SD)","uji":"test_ood","seed":3,"F1_pasangan":0.5238095238095237,"presisi":0.5347222222222222,"recall":0.5133333333333333,"F1_pasangan_berbobot":0.468081893651174,"F1_deteksi":0.6802721088435374,"F1_sentimen":0.4341592118851127,"F1_negatif":0.5172413793103449,"F1_netral":0.2,"F1_positif":0.6444444444444445,"akurasi":0.844},{"model":"DT | BoW (kata tunggal)","aug":"semantik (SI+SD)","uji":"test_id","seed":4,"F1_pasangan":0.4901531728665208,"presisi":0.4806866952789699,"recall":0.5,"F1_pasangan_berbobot":0.5081934490841464,"F1_deteksi":0.7045951859956237,"F1_sentimen":0.4236797426716006,"F1_negatif":0.54,"F1_netral":0.2333333333333333,"F1_positif":0.4948453608247423,"akurasi":0.8333333333333331},{"model":"DT | BoW (kata tunggal)","aug":"semantik (SI+SD)","uji":"test_ood","seed":4,"F1_pasangan":0.4965986394557823,"presisi":0.5069444444444444,"recall":0.4866666666666667,"F1_pasangan_berbobot":0.4418379677838199,"F1_deteksi":0.6870748299319728,"F1_sentimen":0.4327482700289717,"F1_negatif":0.5,"F1_netral":0.1875,"F1_positif":0.5918367346938775,"akurasi":0.84},{"model":"DT | BoW (kata tunggal)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.445475638051044,"presisi":0.463768115942029,"recall":0.4285714285714285,"F1_pasangan_berbobot":0.4130675751109426,"F1_deteksi":0.6682134570765661,"F1_sentimen":0.3716976873839618,"F1_negatif":0.4835164835164835,"F1_netral":0.1694915254237288,"F1_positif":0.5050505050505051,"akurasi":0.8269927536231884},{"model":"DT | BoW (kata tunggal)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.5119453924914675,"presisi":0.5244755244755245,"recall":0.5,"F1_pasangan_berbobot":0.4380624300419379,"F1_deteksi":0.689419795221843,"F1_sentimen":0.4026831545103111,"F1_negatif":0.5357142857142857,"F1_netral":0.0689655172413793,"F1_positif":0.6041666666666666,"akurasi":0.844},{"model":"DT | BoW (kata tunggal)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.48,"presisi":0.4778761061946903,"recall":0.4821428571428571,"F1_pasangan_berbobot":0.4686111182050441,"F1_deteksi":0.7022222222222222,"F1_sentimen":0.4027310461877852,"F1_negatif":0.5374149659863946,"F1_netral":0.2105263157894736,"F1_positif":0.4646464646464646,"akurasi":0.8333333333333334},{"model":"DT | BoW (kata tunggal)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.4755700325732899,"presisi":0.464968152866242,"recall":0.4866666666666667,"F1_pasangan_berbobot":0.4657131981075643,"F1_deteksi":0.7166123778501629,"F1_sentimen":0.3928569767579055,"F1_negatif":0.5,"F1_netral":0.1052631578947368,"F1_positif":0.5742574257425742,"akurasi":0.8346666666666667},{"model":"DT | BoW (kata tunggal)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.5211267605633803,"presisi":0.5495049504950495,"recall":0.4955357142857143,"F1_pasangan_berbobot":0.4955000842678429,"F1_deteksi":0.6901408450704225,"F1_sentimen":0.3507797401270463,"F1_negatif":0.5793103448275863,"F1_netral":0.1777777777777777,"F1_positif":0.5054945054945055,"akurasi":0.8478260869565218},{"model":"DT | BoW (kata tunggal)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.5238095238095237,"presisi":0.5347222222222222,"recall":0.5133333333333333,"F1_pasangan_berbobot":0.5213438834253822,"F1_deteksi":0.7142857142857143,"F1_sentimen":0.4090457126488064,"F1_negatif":0.562874251497006,"F1_netral":0.0606060606060606,"F1_positif":0.6170212765957447,"akurasi":0.8506666666666667},{"model":"DT | BoW (kata tunggal)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":3,"F1_pasangan":0.4932126696832579,"presisi":0.5,"recall":0.4866071428571428,"F1_pasangan_berbobot":0.5301588702138911,"F1_deteksi":0.6877828054298643,"F1_sentimen":0.3657366150434309,"F1_negatif":0.5547945205479452,"F1_netral":0.1509433962264151,"F1_positif":0.4948453608247423,"akurasi":0.8360507246376812},{"model":"DT | BoW (kata tunggal)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":3,"F1_pasangan":0.4948453608247422,"presisi":0.5106382978723404,"recall":0.48,"F1_pasangan_berbobot":0.4472348134133087,"F1_deteksi":0.7079037800687286,"F1_sentimen":0.4093609850727048,"F1_negatif":0.5030674846625767,"F1_netral":0.0588235294117647,"F1_positif":0.6382978723404256,"akurasi":0.8453333333333334},{"model":"DT | BoW (kata tunggal)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":4,"F1_pasangan":0.4873563218390804,"presisi":0.5023696682464455,"recall":0.4732142857142857,"F1_pasangan_berbobot":0.4863509648113384,"F1_deteksi":0.7080459770114943,"F1_sentimen":0.3976461038961039,"F1_negatif":0.5434782608695652,"F1_netral":0.175438596491228,"F1_positif":0.5098039215686274,"akurasi":0.8414855072463768},{"model":"DT | BoW (kata tunggal)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":4,"F1_pasangan":0.4848484848484848,"presisi":0.4897959183673469,"recall":0.48,"F1_pasangan_berbobot":0.4766309227355119,"F1_deteksi":0.6868686868686869,"F1_sentimen":0.4055301073607709,"F1_negatif":0.4785276073619632,"F1_netral":0.1290322580645161,"F1_positif":0.6019417475728155,"akurasi":0.836},{"model":"DT | N-gram (1-3 kata)","aug":"duplikasi","uji":"test_id","seed":0,"F1_pasangan":0.5185185185185186,"presisi":0.5384615384615384,"recall":0.5,"F1_pasangan_berbobot":0.5050217959829415,"F1_deteksi":0.7222222222222222,"F1_sentimen":0.3648429877962282,"F1_negatif":0.5836298932384342,"F1_netral":0.2264150943396226,"F1_positif":0.4897959183673469,"akurasi":0.8514492753623188},{"model":"DT | N-gram (1-3 kata)","aug":"duplikasi","uji":"test_ood","seed":0,"F1_pasangan":0.4779411764705882,"presisi":0.5327868852459017,"recall":0.4333333333333333,"F1_pasangan_berbobot":0.4432969795782916,"F1_deteksi":0.6911764705882353,"F1_sentimen":0.3457711594966497,"F1_negatif":0.4836601307189542,"F1_netral":0.0714285714285714,"F1_positif":0.5934065934065934,"akurasi":0.8493333333333334},{"model":"DT | N-gram (1-3 kata)","aug":"random (RI+RD)","uji":"test_id","seed":0,"F1_pasangan":0.5578231292517007,"presisi":0.5668202764976958,"recall":0.5491071428571429,"F1_pasangan_berbobot":0.5387381133361357,"F1_deteksi":0.7482993197278912,"F1_sentimen":0.3780231409792884,"F1_negatif":0.6351351351351351,"F1_netral":0.1886792452830188,"F1_positif":0.5217391304347826,"akurasi":0.8614130434782609},{"model":"DT | N-gram (1-3 kata)","aug":"random (RI+RD)","uji":"test_ood","seed":0,"F1_pasangan":0.4927536231884057,"presisi":0.5396825396825397,"recall":0.4533333333333333,"F1_pasangan_berbobot":0.4698532243570542,"F1_deteksi":0.717391304347826,"F1_sentimen":0.379833291804396,"F1_negatif":0.4805194805194805,"F1_netral":0.0769230769230769,"F1_positif":0.625,"akurasi":0.8546666666666667},{"model":"DT | N-gram (1-3 kata)","aug":"random (RI+RD)","uji":"test_id","seed":1,"F1_pasangan":0.5491990846681922,"presisi":0.5633802816901409,"recall":0.5357142857142857,"F1_pasangan_berbobot":0.533164519605896,"F1_deteksi":0.7185354691075515,"F1_sentimen":0.3837965407071098,"F1_negatif":0.6081081081081081,"F1_netral":0.25,"F1_positif":0.5161290322580645,"akurasi":0.8550724637681159},{"model":"DT | N-gram (1-3 kata)","aug":"random (RI+RD)","uji":"test_ood","seed":1,"F1_pasangan":0.4926470588235294,"presisi":0.5491803278688525,"recall":0.4466666666666666,"F1_pasangan_berbobot":0.4538492722395917,"F1_deteksi":0.6838235294117647,"F1_sentimen":0.3687408927435973,"F1_negatif":0.4938271604938271,"F1_netral":0.1428571428571428,"F1_positif":0.6097560975609756,"akurasi":0.8506666666666667},{"model":"DT | N-gram (1-3 kata)","aug":"random (RI+RD)","uji":"test_id","seed":2,"F1_pasangan":0.5324074074074073,"presisi":0.5528846153846154,"recall":0.5133928571428571,"F1_pasangan_berbobot":0.4985961881523097,"F1_deteksi":0.7175925925925926,"F1_sentimen":0.3652010462670681,"F1_negatif":0.6007067137809188,"F1_netral":0.2307692307692307,"F1_positif":0.4948453608247423,"akurasi":0.8532608695652174},{"model":"DT | N-gram (1-3 kata)","aug":"random (RI+RD)","uji":"test_ood","seed":2,"F1_pasangan":0.463768115942029,"presisi":0.5079365079365079,"recall":0.4266666666666667,"F1_pasangan_berbobot":0.446889601860425,"F1_deteksi":0.7101449275362319,"F1_sentimen":0.3296806261718542,"F1_negatif":0.457516339869281,"F1_netral":0.0689655172413793,"F1_positif":0.5957446808510638,"akurasi":0.848},{"model":"DT | N-gram (1-3 kata)","aug":"random (RI+RD)","uji":"test_id","seed":3,"F1_pasangan":0.5137614678899083,"presisi":0.5283018867924528,"recall":0.5,"F1_pasangan_berbobot":0.4976465946190958,"F1_deteksi":0.7110091743119266,"F1_sentimen":0.358477805390541,"F1_negatif":0.5836298932384342,"F1_netral":0.1967213114754098,"F1_positif":0.5106382978723404,"akurasi":0.8469202898550724},{"model":"DT | N-gram (1-3 kata)","aug":"random (RI+RD)","uji":"test_ood","seed":3,"F1_pasangan":0.4785714285714285,"presisi":0.5153846153846153,"recall":0.4466666666666666,"F1_pasangan_berbobot":0.4529781238572565,"F1_deteksi":0.7142857142857143,"F1_sentimen":0.3669544810067686,"F1_negatif":0.48,"F1_netral":0.1176470588235294,"F1_positif":0.6041666666666666,"akurasi":0.8493333333333334},{"model":"DT | N-gram (1-3 kata)","aug":"random (RI+RD)","uji":"test_id","seed":4,"F1_pasangan":0.5295508274231678,"presisi":0.5628140703517588,"recall":0.5,"F1_pasangan_berbobot":0.5276886611119261,"F1_deteksi":0.7139479905437353,"F1_sentimen":0.3525981490198267,"F1_negatif":0.5964912280701754,"F1_netral":0.2127659574468085,"F1_positif":0.4835164835164835,"akurasi":0.8550724637681159},{"model":"DT | N-gram (1-3 kata)","aug":"random (RI+RD)","uji":"test_ood","seed":4,"F1_pasangan":0.4528301886792453,"presisi":0.5217391304347826,"recall":0.4,"F1_pasangan_berbobot":0.4337357738743139,"F1_deteksi":0.6792452830188679,"F1_sentimen":0.3226989060322393,"F1_negatif":0.4459459459459459,"F1_netral":0.074074074074074,"F1_positif":0.5777777777777777,"akurasi":0.8466666666666667},{"model":"DT | N-gram (1-3 kata)","aug":"semantik (SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.5263157894736842,"presisi":0.539906103286385,"recall":0.5133928571428571,"F1_pasangan_berbobot":0.5039481805472478,"F1_deteksi":0.7368421052631579,"F1_sentimen":0.3766723268793909,"F1_negatif":0.5992779783393501,"F1_netral":0.2727272727272727,"F1_positif":0.4893617021276595,"akurasi":0.8541666666666665},{"model":"DT | N-gram (1-3 kata)","aug":"semantik (SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.5198555956678701,"presisi":0.5669291338582677,"recall":0.48,"F1_pasangan_berbobot":0.4898745544096438,"F1_deteksi":0.7220216606498195,"F1_sentimen":0.3812146695778409,"F1_negatif":0.5316455696202531,"F1_netral":0.1818181818181818,"F1_positif":0.627906976744186,"akurasi":0.86},{"model":"DT | N-gram (1-3 kata)","aug":"semantik (SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.5203619909502263,"presisi":0.5275229357798165,"recall":0.5133928571428571,"F1_pasangan_berbobot":0.5174195634288732,"F1_deteksi":0.746606334841629,"F1_sentimen":0.3548363618205674,"F1_negatif":0.597864768683274,"F1_netral":0.2,"F1_positif":0.495049504950495,"akurasi":0.8532608695652173},{"model":"DT | N-gram (1-3 kata)","aug":"semantik (SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.4671532846715328,"presisi":0.5161290322580645,"recall":0.4266666666666667,"F1_pasangan_berbobot":0.4365659900298662,"F1_deteksi":0.6788321167883211,"F1_sentimen":0.3309905250694724,"F1_negatif":0.490566037735849,"F1_netral":0.064516129032258,"F1_positif":0.5714285714285714,"akurasi":0.844},{"model":"DT | N-gram (1-3 kata)","aug":"semantik (SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.5191873589164785,"presisi":0.5251141552511416,"recall":0.5133928571428571,"F1_pasangan_berbobot":0.5371392179205602,"F1_deteksi":0.7313769751693002,"F1_sentimen":0.3880440353769865,"F1_negatif":0.5853658536585366,"F1_netral":0.2413793103448276,"F1_positif":0.4897959183673469,"akurasi":0.8496376811594201},{"model":"DT | N-gram (1-3 kata)","aug":"semantik (SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.491103202846975,"presisi":0.5267175572519084,"recall":0.46,"F1_pasangan_berbobot":0.5008401454834205,"F1_deteksi":0.7188612099644128,"F1_sentimen":0.385739716588698,"F1_negatif":0.490566037735849,"F1_netral":0.064516129032258,"F1_positif":0.6373626373626373,"akurasi":0.852},{"model":"DT | N-gram (1-3 kata)","aug":"semantik (SI+SD)","uji":"test_id","seed":3,"F1_pasangan":0.5401785714285714,"presisi":0.5401785714285714,"recall":0.5401785714285714,"F1_pasangan_berbobot":0.5549066111651273,"F1_deteksi":0.7544642857142857,"F1_sentimen":0.3701230252944947,"F1_negatif":0.621160409556314,"F1_netral":0.2033898305084746,"F1_positif":0.5,"akurasi":0.8568840579710145},{"model":"DT | N-gram (1-3 kata)","aug":"semantik (SI+SD)","uji":"test_ood","seed":3,"F1_pasangan":0.4727272727272728,"presisi":0.52,"recall":0.4333333333333333,"F1_pasangan_berbobot":0.488254604288808,"F1_deteksi":0.72,"F1_sentimen":0.3449402826085241,"F1_negatif":0.4805194805194805,"F1_netral":0.0689655172413793,"F1_positif":0.5869565217391305,"akurasi":0.852},{"model":"DT | N-gram (1-3 kata)","aug":"semantik (SI+SD)","uji":"test_id","seed":4,"F1_pasangan":0.5077951002227171,"presisi":0.5066666666666667,"recall":0.5089285714285714,"F1_pasangan_berbobot":0.5158015394794488,"F1_deteksi":0.7438752783964365,"F1_sentimen":0.3764929828539822,"F1_negatif":0.578397212543554,"F1_netral":0.1875,"F1_positif":0.5102040816326531,"akurasi":0.8478260869565218},{"model":"DT | N-gram (1-3 kata)","aug":"semantik (SI+SD)","uji":"test_ood","seed":4,"F1_pasangan":0.5214285714285715,"presisi":0.5615384615384615,"recall":0.4866666666666667,"F1_pasangan_berbobot":0.521678983193098,"F1_deteksi":0.7285714285714285,"F1_sentimen":0.4050804699927506,"F1_negatif":0.5222929936305732,"F1_netral":0.125,"F1_positif":0.6593406593406593,"akurasi":0.86},{"model":"DT | N-gram (1-3 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.5150812064965198,"presisi":0.5362318840579711,"recall":0.4955357142857143,"F1_pasangan_berbobot":0.5114253816596688,"F1_deteksi":0.7331786542923434,"F1_sentimen":0.3612745548459304,"F1_negatif":0.592057761732852,"F1_netral":0.2033898305084746,"F1_positif":0.4842105263157895,"akurasi":0.8532608695652174},{"model":"DT | N-gram (1-3 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.4761904761904761,"presisi":0.5284552845528455,"recall":0.4333333333333333,"F1_pasangan_berbobot":0.4384778482942702,"F1_deteksi":0.7032967032967034,"F1_sentimen":0.3378257056791628,"F1_negatif":0.5,"F1_netral":0.0606060606060606,"F1_positif":0.5909090909090909,"akurasi":0.8506666666666667},{"model":"DT | N-gram (1-3 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.5372460496613995,"presisi":0.54337899543379,"recall":0.53125,"F1_pasangan_berbobot":0.534839853011152,"F1_deteksi":0.744920993227991,"F1_sentimen":0.3790719231437776,"F1_negatif":0.6132404181184669,"F1_netral":0.2372881355932203,"F1_positif":0.4948453608247423,"akurasi":0.8559782608695651},{"model":"DT | N-gram (1-3 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.4412811387900356,"presisi":0.4732824427480916,"recall":0.4133333333333333,"F1_pasangan_berbobot":0.4328861726185117,"F1_deteksi":0.7046263345195729,"F1_sentimen":0.3463321617068273,"F1_negatif":0.4736842105263157,"F1_netral":0.1052631578947368,"F1_positif":0.5274725274725275,"akurasi":0.84},{"model":"DT | N-gram (1-3 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.5539906103286385,"presisi":0.5841584158415841,"recall":0.5267857142857143,"F1_pasangan_berbobot":0.5265761950972223,"F1_deteksi":0.7417840375586855,"F1_sentimen":0.3680795893650848,"F1_negatif":0.6289752650176679,"F1_netral":0.1666666666666666,"F1_positif":0.5263157894736842,"akurasi":0.8641304347826088},{"model":"DT | N-gram (1-3 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.463768115942029,"presisi":0.5079365079365079,"recall":0.4266666666666667,"F1_pasangan_berbobot":0.3929980477828391,"F1_deteksi":0.7101449275362319,"F1_sentimen":0.359571783372953,"F1_negatif":0.4729729729729729,"F1_netral":0.054054054054054,"F1_positif":0.6153846153846154,"akurasi":0.848},{"model":"DT | N-gram (1-3 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":3,"F1_pasangan":0.511520737327189,"presisi":0.5285714285714286,"recall":0.4955357142857143,"F1_pasangan_berbobot":0.5080703340279981,"F1_deteksi":0.7419354838709677,"F1_sentimen":0.3817061519502934,"F1_negatif":0.5808823529411765,"F1_netral":0.2222222222222222,"F1_positif":0.5050505050505051,"akurasi":0.8532608695652174},{"model":"DT | N-gram (1-3 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":3,"F1_pasangan":0.4714285714285715,"presisi":0.5076923076923077,"recall":0.44,"F1_pasangan_berbobot":0.4621819169670417,"F1_deteksi":0.7285714285714285,"F1_sentimen":0.3481657981324267,"F1_negatif":0.4868421052631579,"F1_netral":0.0571428571428571,"F1_positif":0.6021505376344086,"akurasi":0.8506666666666667},{"model":"DT | N-gram (1-3 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":4,"F1_pasangan":0.54337899543379,"presisi":0.5560747663551402,"recall":0.53125,"F1_pasangan_berbobot":0.5189698880236422,"F1_deteksi":0.7351598173515982,"F1_sentimen":0.369677216622897,"F1_negatif":0.624561403508772,"F1_netral":0.2181818181818181,"F1_positif":0.4897959183673469,"akurasi":0.8568840579710145},{"model":"DT | N-gram (1-3 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":4,"F1_pasangan":0.4872727272727272,"presisi":0.536,"recall":0.4466666666666666,"F1_pasangan_berbobot":0.4539438914824276,"F1_deteksi":0.7054545454545454,"F1_sentimen":0.3410324752774014,"F1_negatif":0.5066666666666667,"F1_netral":0.0606060606060606,"F1_positif":0.6086956521739131,"akurasi":0.852},{"model":"DT | TF-IDF (1-2 kata)","aug":"duplikasi","uji":"test_id","seed":0,"F1_pasangan":0.5107398568019094,"presisi":0.5487179487179488,"recall":0.4776785714285714,"F1_pasangan_berbobot":0.5139519829821058,"F1_deteksi":0.720763723150358,"F1_sentimen":0.3315551547537865,"F1_negatif":0.5655172413793104,"F1_netral":0.1052631578947368,"F1_positif":0.5054945054945055,"akurasi":0.8541666666666665},{"model":"DT | TF-IDF (1-2 kata)","aug":"duplikasi","uji":"test_ood","seed":0,"F1_pasangan":0.5144927536231884,"presisi":0.5634920634920635,"recall":0.4733333333333333,"F1_pasangan_berbobot":0.4459260342971795,"F1_deteksi":0.6884057971014492,"F1_sentimen":0.3440323390586422,"F1_negatif":0.5,"F1_netral":0,"F1_positif":0.6896551724137931,"akurasi":0.8533333333333334},{"model":"DT | TF-IDF (1-2 kata)","aug":"random (RI+RD)","uji":"test_id","seed":0,"F1_pasangan":0.5152224824355971,"presisi":0.541871921182266,"recall":0.4910714285714285,"F1_pasangan_berbobot":0.4662891249923793,"F1_deteksi":0.702576112412178,"F1_sentimen":0.3499519219423323,"F1_negatif":0.5804195804195804,"F1_netral":0.1304347826086956,"F1_positif":0.5052631578947369,"akurasi":0.8487318840579711},{"model":"DT | TF-IDF (1-2 kata)","aug":"random (RI+RD)","uji":"test_ood","seed":0,"F1_pasangan":0.5054151624548737,"presisi":0.5511811023622047,"recall":0.4666666666666667,"F1_pasangan_berbobot":0.4839079589151369,"F1_deteksi":0.6931407942238267,"F1_sentimen":0.3362765574065884,"F1_negatif":0.4938271604938271,"F1_netral":0,"F1_positif":0.6976744186046512,"akurasi":0.852},{"model":"DT | TF-IDF (1-2 kata)","aug":"random (RI+RD)","uji":"test_id","seed":1,"F1_pasangan":0.520094562647754,"presisi":0.5527638190954773,"recall":0.4910714285714285,"F1_pasangan_berbobot":0.4978598634266906,"F1_deteksi":0.6997635933806147,"F1_sentimen":0.3527240912023263,"F1_negatif":0.564625850340136,"F1_netral":0.1777777777777777,"F1_positif":0.5476190476190477,"akurasi":0.8505434782608696},{"model":"DT | TF-IDF (1-2 kata)","aug":"random (RI+RD)","uji":"test_ood","seed":1,"F1_pasangan":0.5018450184501846,"presisi":0.5619834710743802,"recall":0.4533333333333333,"F1_pasangan_berbobot":0.4333175569244877,"F1_deteksi":0.7084870848708487,"F1_sentimen":0.4022211292867773,"F1_negatif":0.4903225806451612,"F1_netral":0.2580645161290322,"F1_positif":0.611764705882353,"akurasi":0.8573333333333334},{"model":"DT | TF-IDF (1-2 kata)","aug":"random (RI+RD)","uji":"test_id","seed":2,"F1_pasangan":0.5342789598108747,"presisi":0.5678391959798995,"recall":0.5044642857142857,"F1_pasangan_berbobot":0.5031990658388982,"F1_deteksi":0.6950354609929078,"F1_sentimen":0.36457285351562,"F1_negatif":0.6054421768707483,"F1_netral":0.1395348837209302,"F1_positif":0.4883720930232558,"akurasi":0.8523550724637681},{"model":"DT | TF-IDF (1-2 kata)","aug":"random (RI+RD)","uji":"test_ood","seed":2,"F1_pasangan":0.4852941176470588,"presisi":0.5409836065573771,"recall":0.44,"F1_pasangan_berbobot":0.440460974332111,"F1_deteksi":0.6691176470588235,"F1_sentimen":0.3862408364752587,"F1_negatif":0.5,"F1_netral":0.08,"F1_positif":0.5747126436781609,"akurasi":0.8466666666666667},{"model":"DT | TF-IDF (1-2 kata)","aug":"random (RI+RD)","uji":"test_id","seed":3,"F1_pasangan":0.4988235294117648,"presisi":0.527363184079602,"recall":0.4732142857142857,"F1_pasangan_berbobot":0.4541055161257178,"F1_deteksi":0.6823529411764706,"F1_sentimen":0.3606351270487893,"F1_negatif":0.5460750853242321,"F1_netral":0.1702127659574468,"F1_positif":0.5176470588235295,"akurasi":0.842391304347826},{"model":"DT | TF-IDF (1-2 kata)","aug":"random (RI+RD)","uji":"test_ood","seed":3,"F1_pasangan":0.4963503649635036,"presisi":0.5483870967741935,"recall":0.4533333333333333,"F1_pasangan_berbobot":0.42304144441082,"F1_deteksi":0.6861313868613139,"F1_sentimen":0.3531950792012712,"F1_negatif":0.4683544303797468,"F1_netral":0.1290322580645161,"F1_positif":0.6823529411764706,"akurasi":0.8506666666666667},{"model":"DT | TF-IDF (1-2 kata)","aug":"random (RI+RD)","uji":"test_id","seed":4,"F1_pasangan":0.507177033492823,"presisi":0.5463917525773195,"recall":0.4732142857142857,"F1_pasangan_berbobot":0.497817281587263,"F1_deteksi":0.6889952153110048,"F1_sentimen":0.3351516782699578,"F1_negatif":0.5597269624573379,"F1_netral":0.1463414634146341,"F1_positif":0.5,"akurasi":0.8478260869565216},{"model":"DT | TF-IDF (1-2 kata)","aug":"random (RI+RD)","uji":"test_ood","seed":4,"F1_pasangan":0.4857142857142857,"presisi":0.5230769230769231,"recall":0.4533333333333333,"F1_pasangan_berbobot":0.4349425189610362,"F1_deteksi":0.7071428571428572,"F1_sentimen":0.3717762443730879,"F1_negatif":0.4878048780487805,"F1_netral":0.0689655172413793,"F1_positif":0.6206896551724138,"akurasi":0.8493333333333334},{"model":"DT | TF-IDF (1-2 kata)","aug":"semantik (SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.5523809523809524,"presisi":0.5918367346938775,"recall":0.5178571428571429,"F1_pasangan_berbobot":0.5299325245093303,"F1_deteksi":0.7,"F1_sentimen":0.3702792255042446,"F1_negatif":0.6006825938566553,"F1_netral":0.2222222222222222,"F1_positif":0.5609756097560976,"akurasi":0.8577898550724637},{"model":"DT | TF-IDF (1-2 kata)","aug":"semantik (SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.5124555160142349,"presisi":0.549618320610687,"recall":0.48,"F1_pasangan_berbobot":0.4832641042037217,"F1_deteksi":0.7117437722419929,"F1_sentimen":0.3652661957925115,"F1_negatif":0.5119047619047619,"F1_netral":0,"F1_positif":0.6666666666666666,"akurasi":0.8546666666666667},{"model":"DT | TF-IDF (1-2 kata)","aug":"semantik (SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.5510688836104514,"presisi":0.5888324873096447,"recall":0.5178571428571429,"F1_pasangan_berbobot":0.545544125720546,"F1_deteksi":0.7220902612826603,"F1_sentimen":0.4151696439274961,"F1_negatif":0.6035087719298246,"F1_netral":0.25,"F1_positif":0.5454545454545454,"akurasi":0.8614130434782609},{"model":"DT | TF-IDF (1-2 kata)","aug":"semantik (SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.5035460992907801,"presisi":0.5378787878787878,"recall":0.4733333333333333,"F1_pasangan_berbobot":0.4733849231734308,"F1_deteksi":0.723404255319149,"F1_sentimen":0.3870426700922056,"F1_negatif":0.4848484848484848,"F1_netral":0.0714285714285714,"F1_positif":0.6741573033707865,"akurasi":0.8546666666666667},{"model":"DT | TF-IDF (1-2 kata)","aug":"semantik (SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.5093457943925234,"presisi":0.5343137254901961,"recall":0.4866071428571428,"F1_pasangan_berbobot":0.5046541546470127,"F1_deteksi":0.7336448598130841,"F1_sentimen":0.3491025802997214,"F1_negatif":0.5743944636678201,"F1_netral":0.16,"F1_positif":0.4943820224719101,"akurasi":0.8532608695652174},{"model":"DT | TF-IDF (1-2 kata)","aug":"semantik (SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.4778156996587031,"presisi":0.4895104895104895,"recall":0.4666666666666667,"F1_pasangan_berbobot":0.481417973935179,"F1_deteksi":0.7235494880546075,"F1_sentimen":0.3322810819058451,"F1_negatif":0.4819277108433735,"F1_netral":0.0555555555555555,"F1_positif":0.6373626373626373,"akurasi":0.844},{"model":"DT | TF-IDF (1-2 kata)","aug":"semantik (SI+SD)","uji":"test_id","seed":3,"F1_pasangan":0.5432692307692308,"presisi":0.5885416666666666,"recall":0.5044642857142857,"F1_pasangan_berbobot":0.5304243192115827,"F1_deteksi":0.7307692307692307,"F1_sentimen":0.3516587094949668,"F1_negatif":0.6089965397923875,"F1_netral":0.1777777777777777,"F1_positif":0.5121951219512195,"akurasi":0.8632246376811593},{"model":"DT | TF-IDF (1-2 kata)","aug":"semantik (SI+SD)","uji":"test_ood","seed":3,"F1_pasangan":0.5036496350364964,"presisi":0.5564516129032258,"recall":0.46,"F1_pasangan_berbobot":0.4687662450181944,"F1_deteksi":0.7007299270072993,"F1_sentimen":0.3627029215573716,"F1_negatif":0.4810126582278481,"F1_netral":0.0689655172413793,"F1_positif":0.6896551724137931,"akurasi":0.8546666666666667},{"model":"DT | TF-IDF (1-2 kata)","aug":"semantik (SI+SD)","uji":"test_id","seed":4,"F1_pasangan":0.5373831775700935,"presisi":0.5637254901960784,"recall":0.5133928571428571,"F1_pasangan_berbobot":0.5292273743822405,"F1_deteksi":0.7383177570093458,"F1_sentimen":0.371725286598553,"F1_negatif":0.6089965397923875,"F1_netral":0.1886792452830188,"F1_positif":0.5116279069767442,"akurasi":0.8596014492753623},{"model":"DT | TF-IDF (1-2 kata)","aug":"semantik (SI+SD)","uji":"test_ood","seed":4,"F1_pasangan":0.491103202846975,"presisi":0.5267175572519084,"recall":0.46,"F1_pasangan_berbobot":0.4836543209876544,"F1_deteksi":0.697508896797153,"F1_sentimen":0.3588054013028213,"F1_negatif":0.484472049689441,"F1_netral":0,"F1_positif":0.6666666666666666,"akurasi":0.848},{"model":"DT | TF-IDF (1-2 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.5219399538106235,"presisi":0.5406698564593302,"recall":0.5044642857142857,"F1_pasangan_berbobot":0.500512426194504,"F1_deteksi":0.7020785219399538,"F1_sentimen":0.4218793568829206,"F1_negatif":0.5753424657534246,"F1_netral":0.2352941176470588,"F1_positif":0.5111111111111111,"akurasi":0.8478260869565218},{"model":"DT | TF-IDF (1-2 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.4827586206896552,"presisi":0.5,"recall":0.4666666666666667,"F1_pasangan_berbobot":0.4415345506370376,"F1_deteksi":0.7103448275862069,"F1_sentimen":0.3652886424816249,"F1_negatif":0.4823529411764706,"F1_netral":0,"F1_positif":0.6590909090909091,"akurasi":0.844},{"model":"DT | TF-IDF (1-2 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.4964539007092198,"presisi":0.5276381909547738,"recall":0.46875,"F1_pasangan_berbobot":0.4522614928706142,"F1_deteksi":0.6950354609929078,"F1_sentimen":0.3251903778414349,"F1_negatif":0.5510204081632653,"F1_netral":0.0952380952380952,"F1_positif":0.5057471264367817,"akurasi":0.8451086956521738},{"model":"DT | TF-IDF (1-2 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.4927536231884057,"presisi":0.5396825396825397,"recall":0.4533333333333333,"F1_pasangan_berbobot":0.4360187569056392,"F1_deteksi":0.6884057971014492,"F1_sentimen":0.3442430341192895,"F1_negatif":0.5086705202312138,"F1_netral":0.0769230769230769,"F1_positif":0.5974025974025974,"akurasi":0.8493333333333334},{"model":"DT | TF-IDF (1-2 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.514018691588785,"presisi":0.5392156862745098,"recall":0.4910714285714285,"F1_pasangan_berbobot":0.4369903174890044,"F1_deteksi":0.7009345794392523,"F1_sentimen":0.3473882187743085,"F1_negatif":0.570446735395189,"F1_netral":0.1304347826086956,"F1_positif":0.5274725274725275,"akurasi":0.8478260869565218},{"model":"DT | TF-IDF (1-2 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.4927536231884057,"presisi":0.5396825396825397,"recall":0.4533333333333333,"F1_pasangan_berbobot":0.4431919406716226,"F1_deteksi":0.7028985507246377,"F1_sentimen":0.3414502205334124,"F1_negatif":0.4968944099378882,"F1_netral":0,"F1_positif":0.6436781609195402,"akurasi":0.852},{"model":"DT | TF-IDF (1-2 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":3,"F1_pasangan":0.5209302325581395,"presisi":0.5436893203883495,"recall":0.5,"F1_pasangan_berbobot":0.5034792792015556,"F1_deteksi":0.7209302325581395,"F1_sentimen":0.3563506625420828,"F1_negatif":0.576271186440678,"F1_netral":0.1428571428571428,"F1_positif":0.5161290322580645,"akurasi":0.8523550724637682},{"model":"DT | TF-IDF (1-2 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":3,"F1_pasangan":0.4893617021276596,"presisi":0.5227272727272727,"recall":0.46,"F1_pasangan_berbobot":0.4714734305232096,"F1_deteksi":0.7163120567375887,"F1_sentimen":0.3413909352505844,"F1_negatif":0.4907975460122699,"F1_netral":0,"F1_positif":0.6373626373626373,"akurasi":0.8506666666666667},{"model":"DT | TF-IDF (1-2 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":4,"F1_pasangan":0.5129411764705882,"presisi":0.5422885572139303,"recall":0.4866071428571428,"F1_pasangan_berbobot":0.488684362470389,"F1_deteksi":0.72,"F1_sentimen":0.3690353379752332,"F1_negatif":0.5684210526315789,"F1_netral":0.16,"F1_positif":0.5333333333333333,"akurasi":0.8523550724637681},{"model":"DT | TF-IDF (1-2 kata)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":4,"F1_pasangan":0.4861111111111111,"presisi":0.5072463768115942,"recall":0.4666666666666667,"F1_pasangan_berbobot":0.4818541028875782,"F1_deteksi":0.7222222222222222,"F1_sentimen":0.3462346944803086,"F1_negatif":0.4969696969696969,"F1_netral":0,"F1_positif":0.6170212765957447,"akurasi":0.848},{"model":"BiLSTM | Acak","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.5966587112171838,"presisi":0.6410256410256411,"recall":0.5580357142857143,"F1_pasangan_berbobot":0.6135182668454706,"F1_deteksi":0.6873508353221957,"F1_sentimen":0.3789171067591725,"F1_negatif":0.6354515050167224,"F1_netral":0.1904761904761904,"F1_positif":0.6666666666666666,"akurasi":0.8641304347826088},{"model":"BiLSTM | Acak","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.463768115942029,"presisi":0.5079365079365079,"recall":0.4266666666666667,"F1_pasangan_berbobot":0.3416174559979505,"F1_deteksi":0.6014492753623188,"F1_sentimen":0.3149923669188901,"F1_negatif":0.5185185185185185,"F1_netral":0.0606060606060606,"F1_positif":0.5185185185185185,"akurasi":0.828},{"model":"BiLSTM | Acak","aug":"tanpa","uji":"test_id","seed":1,"F1_pasangan":0.5607940446650124,"presisi":0.6312849162011173,"recall":0.5044642857142857,"F1_pasangan_berbobot":0.591613758359196,"F1_deteksi":0.7196029776674938,"F1_sentimen":0.3546809194273817,"F1_negatif":0.6197183098591549,"F1_netral":0.0869565217391304,"F1_positif":0.6301369863013698,"akurasi":0.8686594202898551},{"model":"BiLSTM | Acak","aug":"tanpa","uji":"test_ood","seed":1,"F1_pasangan":0.5239852398523985,"presisi":0.5867768595041323,"recall":0.4733333333333333,"F1_pasangan_berbobot":0.4102486236979901,"F1_deteksi":0.6346863468634686,"F1_sentimen":0.403757466876662,"F1_negatif":0.527027027027027,"F1_netral":0.2285714285714285,"F1_positif":0.6363636363636364,"akurasi":0.848},{"model":"BiLSTM | Acak","aug":"tanpa","uji":"test_id","seed":2,"F1_pasangan":0.5498783454987833,"presisi":0.6042780748663101,"recall":0.5044642857142857,"F1_pasangan_berbobot":0.5405696517486552,"F1_deteksi":0.6472019464720195,"F1_sentimen":0.3431040688456957,"F1_negatif":0.5945945945945946,"F1_netral":0.0952380952380952,"F1_positif":0.6301369863013698,"akurasi":0.8505434782608696},{"model":"BiLSTM | Acak","aug":"tanpa","uji":"test_ood","seed":2,"F1_pasangan":0.5109489051094891,"presisi":0.5645161290322581,"recall":0.4666666666666667,"F1_pasangan_berbobot":0.385581644548591,"F1_deteksi":0.635036496350365,"F1_sentimen":0.4057356668946385,"F1_negatif":0.5333333333333333,"F1_netral":0.1379310344827586,"F1_positif":0.6,"akurasi":0.844},{"model":"BiLSTM | Acak","aug":"tanpa","uji":"test_id","seed":3,"F1_pasangan":0.5633802816901409,"presisi":0.594059405940594,"recall":0.5357142857142857,"F1_pasangan_berbobot":0.583048547237492,"F1_deteksi":0.676056338028169,"F1_sentimen":0.3482777893060054,"F1_negatif":0.5935483870967742,"F1_netral":0.1578947368421052,"F1_positif":0.6410256410256411,"akurasi":0.8532608695652173},{"model":"BiLSTM | Acak","aug":"tanpa","uji":"test_ood","seed":3,"F1_pasangan":0.4748201438848921,"presisi":0.515625,"recall":0.44,"F1_pasangan_berbobot":0.3372732785094153,"F1_deteksi":0.5971223021582733,"F1_sentimen":0.3271568956059721,"F1_negatif":0.5542168674698795,"F1_netral":0,"F1_positif":0.4705882352941176,"akurasi":0.828},{"model":"BiLSTM | Acak","aug":"tanpa","uji":"test_id","seed":4,"F1_pasangan":0.5467625899280575,"presisi":0.5906735751295337,"recall":0.5089285714285714,"F1_pasangan_berbobot":0.5053271900746219,"F1_deteksi":0.6666666666666666,"F1_sentimen":0.4045154563340271,"F1_negatif":0.5793103448275863,"F1_netral":0.125,"F1_positif":0.6835443037974683,"akurasi":0.8514492753623188},{"model":"BiLSTM | Acak","aug":"tanpa","uji":"test_ood","seed":4,"F1_pasangan":0.5156794425087108,"presisi":0.5401459854014599,"recall":0.4933333333333333,"F1_pasangan_berbobot":0.4085040676764652,"F1_deteksi":0.6480836236933798,"F1_sentimen":0.5256801341360166,"F1_negatif":0.5569620253164557,"F1_netral":0.3243243243243243,"F1_positif":0.5217391304347826,"akurasi":0.84},{"model":"BiLSTM | Acak","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.5655172413793104,"presisi":0.5829383886255924,"recall":0.5491071428571429,"F1_pasangan_berbobot":0.5766951877866674,"F1_deteksi":0.6574712643678161,"F1_sentimen":0.3365084250305556,"F1_negatif":0.6158730158730159,"F1_netral":0.15,"F1_positif":0.575,"akurasi":0.8469202898550724},{"model":"BiLSTM | Acak","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.5142857142857142,"presisi":0.5538461538461539,"recall":0.48,"F1_pasangan_berbobot":0.415697881998457,"F1_deteksi":0.6071428571428571,"F1_sentimen":0.4180634759200738,"F1_negatif":0.5411764705882353,"F1_netral":0.1428571428571428,"F1_positif":0.5853658536585366,"akurasi":0.836},{"model":"BiLSTM | Acak","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.6023529411764706,"presisi":0.6368159203980099,"recall":0.5714285714285714,"F1_pasangan_berbobot":0.6256578470372576,"F1_deteksi":0.7011764705882353,"F1_sentimen":0.3745624745624745,"F1_negatif":0.6470588235294118,"F1_netral":0.1463414634146341,"F1_positif":0.6666666666666666,"akurasi":0.8659420289855072},{"model":"BiLSTM | Acak","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.5594405594405595,"presisi":0.5882352941176471,"recall":0.5333333333333333,"F1_pasangan_berbobot":0.4324670147551997,"F1_deteksi":0.6573426573426573,"F1_sentimen":0.4298973468088858,"F1_negatif":0.5875706214689266,"F1_netral":0.0714285714285714,"F1_positif":0.6666666666666666,"akurasi":0.8506666666666667},{"model":"BiLSTM | Acak","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.5792079207920792,"presisi":0.65,"recall":0.5223214285714286,"F1_pasangan_berbobot":0.5954356079984501,"F1_deteksi":0.6534653465346535,"F1_sentimen":0.3504463097962047,"F1_negatif":0.6101694915254238,"F1_netral":0.1818181818181818,"F1_positif":0.631578947368421,"akurasi":0.8596014492753623},{"model":"BiLSTM | Acak","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.5114503816793893,"presisi":0.5982142857142857,"recall":0.4466666666666666,"F1_pasangan_berbobot":0.4216101311077427,"F1_deteksi":0.5954198473282443,"F1_sentimen":0.4093461119458711,"F1_negatif":0.546583850931677,"F1_netral":0.1333333333333333,"F1_positif":0.5915492957746479,"akurasi":0.844},{"model":"BiLSTM | Acak","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":3,"F1_pasangan":0.5968109339407744,"presisi":0.6093023255813953,"recall":0.5848214285714286,"F1_pasangan_berbobot":0.6411983409122733,"F1_deteksi":0.6742596810933941,"F1_sentimen":0.4068765289353525,"F1_negatif":0.6352201257861635,"F1_netral":0.2926829268292683,"F1_positif":0.6,"akurasi":0.8550724637681159},{"model":"BiLSTM | Acak","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":3,"F1_pasangan":0.4813559322033898,"presisi":0.4896551724137931,"recall":0.4733333333333333,"F1_pasangan_berbobot":0.4005080827187908,"F1_deteksi":0.6305084745762712,"F1_sentimen":0.3695692153626534,"F1_negatif":0.5108695652173914,"F1_netral":0.125,"F1_positif":0.5569620253164557,"akurasi":0.8253333333333334},{"model":"BiLSTM | Acak","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":4,"F1_pasangan":0.5854800936768151,"presisi":0.6157635467980296,"recall":0.5580357142857143,"F1_pasangan_berbobot":0.5915768077990532,"F1_deteksi":0.6651053864168618,"F1_sentimen":0.3395380582783159,"F1_negatif":0.6349206349206349,"F1_netral":0.1111111111111111,"F1_positif":0.6052631578947368,"akurasi":0.8550724637681159},{"model":"BiLSTM | Acak","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":4,"F1_pasangan":0.5512367491166078,"presisi":0.5864661654135338,"recall":0.52,"F1_pasangan_berbobot":0.4032055903561751,"F1_deteksi":0.6501766784452296,"F1_sentimen":0.4638510913045684,"F1_negatif":0.5813953488372093,"F1_netral":0.1428571428571428,"F1_positif":0.6265060240963856,"akurasi":0.8493333333333334},{"model":"BiLSTM | Word2Vec","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.6422018348623852,"presisi":0.660377358490566,"recall":0.625,"F1_pasangan_berbobot":0.6365535592338908,"F1_deteksi":0.7247706422018348,"F1_sentimen":0.4739455063223305,"F1_negatif":0.6774193548387096,"F1_netral":0.238095238095238,"F1_positif":0.7142857142857143,"akurasi":0.875},{"model":"BiLSTM | Word2Vec","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.5510204081632654,"presisi":0.5625,"recall":0.54,"F1_pasangan_berbobot":0.4297358923480028,"F1_deteksi":0.6870748299319728,"F1_sentimen":0.416387861461603,"F1_negatif":0.5888888888888889,"F1_netral":0,"F1_positif":0.691358024691358,"akurasi":0.8506666666666667},{"model":"BiLSTM | Word2Vec","aug":"tanpa","uji":"test_id","seed":1,"F1_pasangan":0.6681514476614699,"presisi":0.6666666666666666,"recall":0.6696428571428571,"F1_pasangan_berbobot":0.6728385941246341,"F1_deteksi":0.7572383073496659,"F1_sentimen":0.5113477636099893,"F1_negatif":0.7133757961783439,"F1_netral":0.3043478260869565,"F1_positif":0.6966292134831461,"akurasi":0.8831521739130436},{"model":"BiLSTM | Word2Vec","aug":"tanpa","uji":"test_ood","seed":1,"F1_pasangan":0.5484949832775919,"presisi":0.5503355704697986,"recall":0.5466666666666666,"F1_pasangan_berbobot":0.4388034619376758,"F1_deteksi":0.6688963210702341,"F1_sentimen":0.4611084507632944,"F1_negatif":0.5714285714285714,"F1_netral":0.1578947368421052,"F1_positif":0.6744186046511628,"akurasi":0.844},{"model":"BiLSTM | Word2Vec","aug":"tanpa","uji":"test_id","seed":2,"F1_pasangan":0.6518847006651886,"presisi":0.6475770925110133,"recall":0.65625,"F1_pasangan_berbobot":0.6575429820835353,"F1_deteksi":0.7228381374722838,"F1_sentimen":0.5020095645095645,"F1_negatif":0.6791277258566978,"F1_netral":0.375,"F1_positif":0.7073170731707317,"akurasi":0.8722826086956523},{"model":"BiLSTM | Word2Vec","aug":"tanpa","uji":"test_ood","seed":2,"F1_pasangan":0.5562913907284769,"presisi":0.5526315789473685,"recall":0.56,"F1_pasangan_berbobot":0.4436185507147578,"F1_deteksi":0.6556291390728477,"F1_sentimen":0.4764476420552272,"F1_negatif":0.6304347826086957,"F1_netral":0.0526315789473684,"F1_positif":0.625,"akurasi":0.8413333333333334},{"model":"BiLSTM | Word2Vec","aug":"tanpa","uji":"test_id","seed":3,"F1_pasangan":0.6457399103139014,"presisi":0.6486486486486487,"recall":0.6428571428571429,"F1_pasangan_berbobot":0.6488416271673428,"F1_deteksi":0.7443946188340808,"F1_sentimen":0.4621138407516116,"F1_negatif":0.6811145510835913,"F1_netral":0.1860465116279069,"F1_positif":0.75,"akurasi":0.8768115942028984},{"model":"BiLSTM | Word2Vec","aug":"tanpa","uji":"test_ood","seed":3,"F1_pasangan":0.547945205479452,"presisi":0.5633802816901409,"recall":0.5333333333333333,"F1_pasangan_berbobot":0.4063804966680603,"F1_deteksi":0.6712328767123288,"F1_sentimen":0.397199890943441,"F1_negatif":0.5977011494252874,"F1_netral":0,"F1_positif":0.6588235294117647,"akurasi":0.848},{"model":"BiLSTM | Word2Vec","aug":"tanpa","uji":"test_id","seed":4,"F1_pasangan":0.6157407407407407,"presisi":0.6394230769230769,"recall":0.59375,"F1_pasangan_berbobot":0.595575627462889,"F1_deteksi":0.7083333333333334,"F1_sentimen":0.4424339410479521,"F1_negatif":0.6600660066006601,"F1_netral":0.1818181818181818,"F1_positif":0.6823529411764706,"akurasi":0.8677536231884059},{"model":"BiLSTM | Word2Vec","aug":"tanpa","uji":"test_ood","seed":4,"F1_pasangan":0.5314685314685315,"presisi":0.5588235294117647,"recall":0.5066666666666667,"F1_pasangan_berbobot":0.3774678666006416,"F1_deteksi":0.6713286713286714,"F1_sentimen":0.398048057606881,"F1_negatif":0.5903614457831325,"F1_netral":0.0571428571428571,"F1_positif":0.611764705882353,"akurasi":0.848},{"model":"BiLSTM | Word2Vec","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.6272727272727273,"presisi":0.6388888888888888,"recall":0.6160714285714286,"F1_pasangan_berbobot":0.5845085380382768,"F1_deteksi":0.7227272727272728,"F1_sentimen":0.4279063195729862,"F1_negatif":0.6753246753246753,"F1_netral":0.2439024390243902,"F1_positif":0.6373626373626373,"akurasi":0.8704710144927535},{"model":"BiLSTM | Word2Vec","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.5337837837837839,"presisi":0.541095890410959,"recall":0.5266666666666666,"F1_pasangan_berbobot":0.3616261339798771,"F1_deteksi":0.6824324324324325,"F1_sentimen":0.3847871400812577,"F1_negatif":0.5433526011560693,"F1_netral":0.0714285714285714,"F1_positif":0.6526315789473685,"akurasi":0.8453333333333334},{"model":"BiLSTM | Word2Vec","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.6442953020134228,"presisi":0.6457399103139013,"recall":0.6428571428571429,"F1_pasangan_berbobot":0.6409541839871802,"F1_deteksi":0.7293064876957495,"F1_sentimen":0.4861090554060425,"F1_negatif":0.6837060702875399,"F1_netral":0.2978723404255319,"F1_positif":0.6896551724137931,"akurasi":0.8731884057971014},{"model":"BiLSTM | Word2Vec","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.5306122448979592,"presisi":0.5416666666666666,"recall":0.52,"F1_pasangan_berbobot":0.42433100771635,"F1_deteksi":0.6666666666666666,"F1_sentimen":0.3770271003414969,"F1_negatif":0.5581395348837209,"F1_netral":0.054054054054054,"F1_positif":0.6823529411764706,"akurasi":0.8426666666666667},{"model":"BiLSTM | Word2Vec","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.6451612903225805,"presisi":0.6224066390041494,"recall":0.6696428571428571,"F1_pasangan_berbobot":0.6310326890737211,"F1_deteksi":0.7612903225806451,"F1_sentimen":0.4484819955024132,"F1_negatif":0.6845238095238095,"F1_netral":0.1818181818181818,"F1_positif":0.7294117647058823,"akurasi":0.875},{"model":"BiLSTM | Word2Vec","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.5197368421052633,"presisi":0.512987012987013,"recall":0.5266666666666666,"F1_pasangan_berbobot":0.4109189889825016,"F1_deteksi":0.6776315789473685,"F1_sentimen":0.4488206754724231,"F1_negatif":0.5274725274725275,"F1_netral":0.1,"F1_positif":0.7073170731707317,"akurasi":0.8373333333333334},{"model":"BiLSTM | Word2Vec","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":3,"F1_pasangan":0.6352941176470588,"presisi":0.6716417910447762,"recall":0.6026785714285714,"F1_pasangan_berbobot":0.6394793443836909,"F1_deteksi":0.7341176470588235,"F1_sentimen":0.4285923480376092,"F1_negatif":0.6754966887417219,"F1_netral":0.2222222222222222,"F1_positif":0.717948717948718,"akurasi":0.878623188405797},{"model":"BiLSTM | Word2Vec","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":3,"F1_pasangan":0.5232974910394265,"presisi":0.5658914728682171,"recall":0.4866666666666667,"F1_pasangan_berbobot":0.4551455570382071,"F1_deteksi":0.6523297491039427,"F1_sentimen":0.3764988576770186,"F1_negatif":0.524390243902439,"F1_netral":0.0606060606060606,"F1_positif":0.7073170731707317,"akurasi":0.8466666666666667},{"model":"BiLSTM | Word2Vec","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":4,"F1_pasangan":0.6501128668171559,"presisi":0.6575342465753424,"recall":0.6428571428571429,"F1_pasangan_berbobot":0.628734272736427,"F1_deteksi":0.7404063205417607,"F1_sentimen":0.4898008477610467,"F1_negatif":0.6876971608832808,"F1_netral":0.2790697674418604,"F1_positif":0.6987951807228916,"akurasi":0.8777173913043478},{"model":"BiLSTM | Word2Vec","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":4,"F1_pasangan":0.577319587628866,"presisi":0.5957446808510638,"recall":0.56,"F1_pasangan_berbobot":0.4294704030772842,"F1_deteksi":0.6872852233676976,"F1_sentimen":0.3998944383108918,"F1_negatif":0.6,"F1_netral":0,"F1_positif":0.7142857142857143,"akurasi":0.8573333333333334},{"model":"BiLSTM | FastText","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.6576576576576576,"presisi":0.6636363636363637,"recall":0.6517857142857143,"F1_pasangan_berbobot":0.6137932318808271,"F1_deteksi":0.7432432432432432,"F1_sentimen":0.4593376947754128,"F1_negatif":0.7009646302250804,"F1_netral":0.3396226415094339,"F1_positif":0.7,"akurasi":0.8795289855072465},{"model":"BiLSTM | FastText","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.54,"presisi":0.54,"recall":0.54,"F1_pasangan_berbobot":0.4030248247628637,"F1_deteksi":0.6933333333333334,"F1_sentimen":0.455705718371413,"F1_negatif":0.5666666666666667,"F1_netral":0.1052631578947368,"F1_positif":0.6829268292682927,"akurasi":0.8466666666666667},{"model":"BiLSTM | FastText","aug":"tanpa","uji":"test_id","seed":1,"F1_pasangan":0.6485260770975056,"presisi":0.6589861751152074,"recall":0.6383928571428571,"F1_pasangan_berbobot":0.6381901836191843,"F1_deteksi":0.7664399092970522,"F1_sentimen":0.4908835111608904,"F1_negatif":0.6950819672131148,"F1_netral":0.24,"F1_positif":0.7209302325581395,"akurasi":0.8831521739130435},{"model":"BiLSTM | FastText","aug":"tanpa","uji":"test_ood","seed":1,"F1_pasangan":0.5770491803278689,"presisi":0.567741935483871,"recall":0.5866666666666667,"F1_pasangan_berbobot":0.4400950313462561,"F1_deteksi":0.6819672131147541,"F1_sentimen":0.45229126914863,"F1_negatif":0.6033519553072626,"F1_netral":0.2285714285714285,"F1_positif":0.6593406593406593,"akurasi":0.8493333333333334},{"model":"BiLSTM | FastText","aug":"tanpa","uji":"test_id","seed":2,"F1_pasangan":0.6619718309859154,"presisi":0.698019801980198,"recall":0.6294642857142857,"F1_pasangan_berbobot":0.6796962431883802,"F1_deteksi":0.7464788732394366,"F1_sentimen":0.4106631037289006,"F1_negatif":0.7109634551495017,"F1_netral":0.1951219512195122,"F1_positif":0.7142857142857143,"akurasi":0.8858695652173915},{"model":"BiLSTM | FastText","aug":"tanpa","uji":"test_ood","seed":2,"F1_pasangan":0.5664335664335665,"presisi":0.5955882352941176,"recall":0.54,"F1_pasangan_berbobot":0.4728286257488048,"F1_deteksi":0.6783216783216783,"F1_sentimen":0.4792020887609123,"F1_negatif":0.5508982035928144,"F1_netral":0.1818181818181818,"F1_positif":0.7441860465116279,"akurasi":0.856},{"model":"BiLSTM | FastText","aug":"tanpa","uji":"test_id","seed":3,"F1_pasangan":0.649532710280374,"presisi":0.6813725490196079,"recall":0.6205357142857143,"F1_pasangan_berbobot":0.6635155370568016,"F1_deteksi":0.7429906542056075,"F1_sentimen":0.4266085417331622,"F1_negatif":0.6798679867986799,"F1_netral":0.3,"F1_positif":0.7058823529411765,"akurasi":0.8822463768115941},{"model":"BiLSTM | FastText","aug":"tanpa","uji":"test_ood","seed":3,"F1_pasangan":0.6105263157894737,"presisi":0.6444444444444445,"recall":0.58,"F1_pasangan_berbobot":0.4795219387734128,"F1_deteksi":0.7157894736842105,"F1_sentimen":0.4366369804455908,"F1_negatif":0.6473988439306358,"F1_netral":0.074074074074074,"F1_positif":0.7058823529411765,"akurasi":0.872},{"model":"BiLSTM | FastText","aug":"tanpa","uji":"test_id","seed":4,"F1_pasangan":0.6241457858769932,"presisi":0.6372093023255814,"recall":0.6116071428571429,"F1_pasangan_berbobot":0.6229397976281064,"F1_deteksi":0.7198177676537585,"F1_sentimen":0.4133213357381299,"F1_negatif":0.6666666666666666,"F1_netral":0.25,"F1_positif":0.6835443037974683,"akurasi":0.8695652173913043},{"model":"BiLSTM | FastText","aug":"tanpa","uji":"test_ood","seed":4,"F1_pasangan":0.5734265734265734,"presisi":0.6029411764705882,"recall":0.5466666666666666,"F1_pasangan_berbobot":0.4812148836789494,"F1_deteksi":0.6853146853146853,"F1_sentimen":0.4903730936819172,"F1_negatif":0.6046511627906976,"F1_netral":0.1935483870967742,"F1_positif":0.6506024096385542,"akurasi":0.8586666666666667},{"model":"BiLSTM | FastText","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.6430155210643015,"presisi":0.6387665198237885,"recall":0.6473214285714286,"F1_pasangan_berbobot":0.6594007061757823,"F1_deteksi":0.7450110864745011,"F1_sentimen":0.4650570175883071,"F1_negatif":0.69375,"F1_netral":0.217391304347826,"F1_positif":0.6823529411764706,"akurasi":0.875},{"model":"BiLSTM | FastText","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.5918367346938774,"presisi":0.6041666666666666,"recall":0.58,"F1_pasangan_berbobot":0.4976785113486374,"F1_deteksi":0.6870748299319728,"F1_sentimen":0.4558263060074654,"F1_negatif":0.6179775280898876,"F1_netral":0.08,"F1_positif":0.6813186813186813,"akurasi":0.8586666666666667},{"model":"BiLSTM | FastText","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.685968819599109,"presisi":0.6844444444444444,"recall":0.6875,"F1_pasangan_berbobot":0.6917688262248346,"F1_deteksi":0.7616926503340757,"F1_sentimen":0.5020596704145213,"F1_negatif":0.72782874617737,"F1_netral":0.2,"F1_positif":0.7560975609756098,"akurasi":0.8876811594202897},{"model":"BiLSTM | FastText","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.5734265734265734,"presisi":0.6029411764705882,"recall":0.5466666666666666,"F1_pasangan_berbobot":0.4372717947052312,"F1_deteksi":0.6713286713286714,"F1_sentimen":0.4369043998906428,"F1_negatif":0.5955056179775281,"F1_netral":0.1379310344827586,"F1_positif":0.6835443037974683,"akurasi":0.856},{"model":"BiLSTM | FastText","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.6401869158878505,"presisi":0.6715686274509803,"recall":0.6116071428571429,"F1_pasangan_berbobot":0.6167649364191172,"F1_deteksi":0.7289719626168224,"F1_sentimen":0.4456406204672218,"F1_negatif":0.6818181818181818,"F1_netral":0.1025641025641025,"F1_positif":0.7407407407407407,"akurasi":0.8777173913043477},{"model":"BiLSTM | FastText","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.5591397849462365,"presisi":0.6046511627906976,"recall":0.52,"F1_pasangan_berbobot":0.4394243690008075,"F1_deteksi":0.6881720430107527,"F1_sentimen":0.3727329315564609,"F1_negatif":0.5882352941176471,"F1_netral":0.0769230769230769,"F1_positif":0.6506024096385542,"akurasi":0.86},{"model":"BiLSTM | FastText","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":3,"F1_pasangan":0.6497695852534562,"presisi":0.6714285714285714,"recall":0.6294642857142857,"F1_pasangan_berbobot":0.664011831016699,"F1_deteksi":0.728110599078341,"F1_sentimen":0.482439158245122,"F1_negatif":0.6838709677419355,"F1_netral":0.2608695652173913,"F1_positif":0.7435897435897436,"akurasi":0.877717391304348},{"model":"BiLSTM | FastText","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":3,"F1_pasangan":0.5285714285714285,"presisi":0.5692307692307692,"recall":0.4933333333333333,"F1_pasangan_berbobot":0.4448029296514145,"F1_deteksi":0.6785714285714286,"F1_sentimen":0.3969329925702475,"F1_negatif":0.5408805031446541,"F1_netral":0.1714285714285714,"F1_positif":0.6511627906976745,"akurasi":0.852},{"model":"BiLSTM | FastText","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":4,"F1_pasangan":0.6742596810933941,"presisi":0.6883720930232559,"recall":0.6607142857142857,"F1_pasangan_berbobot":0.7067886612873321,"F1_deteksi":0.7425968109339408,"F1_sentimen":0.4229513568572791,"F1_negatif":0.7227414330218068,"F1_netral":0.2051282051282051,"F1_positif":0.7088607594936709,"akurasi":0.8840579710144928},{"model":"BiLSTM | FastText","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":4,"F1_pasangan":0.5684931506849314,"presisi":0.5845070422535211,"recall":0.5533333333333333,"F1_pasangan_berbobot":0.4639750670643407,"F1_deteksi":0.678082191780822,"F1_sentimen":0.4376539083646926,"F1_negatif":0.5824175824175825,"F1_netral":0.0666666666666666,"F1_positif":0.725,"akurasi":0.8533333333333334},{"model":"IndoBERT | CLS","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.6821345707656613,"presisi":0.7101449275362319,"recall":0.65625,"F1_pasangan_berbobot":0.6734402523426056,"F1_deteksi":0.7935034802784223,"F1_sentimen":0.4046211484688447,"F1_negatif":0.7375,"F1_netral":0.1142857142857142,"F1_positif":0.7105263157894737,"akurasi":0.8976449275362318},{"model":"IndoBERT | CLS","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.6713286713286714,"presisi":0.7058823529411765,"recall":0.64,"F1_pasangan_berbobot":0.6242719469890341,"F1_deteksi":0.7692307692307693,"F1_sentimen":0.4932886660818644,"F1_negatif":0.6741573033707865,"F1_netral":0.1666666666666666,"F1_positif":0.8095238095238095,"akurasi":0.8933333333333334},{"model":"IndoBERT | CLS","aug":"tanpa","uji":"test_id","seed":1,"F1_pasangan":0.6742596810933941,"presisi":0.6883720930232559,"recall":0.6607142857142857,"F1_pasangan_berbobot":0.7143051554099106,"F1_deteksi":0.7927107061503417,"F1_sentimen":0.4617876191685532,"F1_negatif":0.725,"F1_netral":0.2,"F1_positif":0.7088607594936709,"akurasi":0.8940217391304349},{"model":"IndoBERT | CLS","aug":"tanpa","uji":"test_ood","seed":1,"F1_pasangan":0.7304964539007092,"presisi":0.7803030303030303,"recall":0.6866666666666666,"F1_pasangan_berbobot":0.6474089646940373,"F1_deteksi":0.8156028368794326,"F1_sentimen":0.4814295958344806,"F1_negatif":0.7909604519774012,"F1_netral":0.1739130434782608,"F1_positif":0.7560975609756098,"akurasi":0.9146666666666668},{"model":"IndoBERT | CLS","aug":"tanpa","uji":"test_id","seed":2,"F1_pasangan":0.6938775510204082,"presisi":0.7050691244239631,"recall":0.6830357142857143,"F1_pasangan_berbobot":0.7121418906722069,"F1_deteksi":0.7981859410430839,"F1_sentimen":0.5074661963875252,"F1_negatif":0.7414330218068536,"F1_netral":0.1621621621621621,"F1_positif":0.7469879518072289,"akurasi":0.8985507246376812},{"model":"IndoBERT | CLS","aug":"tanpa","uji":"test_ood","seed":2,"F1_pasangan":0.6953405017921147,"presisi":0.751937984496124,"recall":0.6466666666666666,"F1_pasangan_berbobot":0.6514414812631993,"F1_deteksi":0.7741935483870968,"F1_sentimen":0.4889448922537158,"F1_negatif":0.7272727272727273,"F1_netral":0.1739130434782608,"F1_positif":0.775,"akurasi":0.9013333333333334},{"model":"IndoBERT | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.6839622641509434,"presisi":0.725,"recall":0.6473214285714286,"F1_pasangan_berbobot":0.6597074971950779,"F1_deteksi":0.7830188679245284,"F1_sentimen":0.3999365539405154,"F1_negatif":0.7395498392282959,"F1_netral":0.1142857142857142,"F1_positif":0.717948717948718,"akurasi":0.8976449275362319},{"model":"IndoBERT | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.6834532374100719,"presisi":0.7421875,"recall":0.6333333333333333,"F1_pasangan_berbobot":0.6169286701828051,"F1_deteksi":0.7841726618705036,"F1_sentimen":0.4777880115878219,"F1_negatif":0.7011494252873564,"F1_netral":0.2608695652173913,"F1_positif":0.7654320987654321,"akurasi":0.9013333333333334},{"model":"IndoBERT | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.6851851851851851,"presisi":0.7115384615384616,"recall":0.6607142857142857,"F1_pasangan_berbobot":0.7023921787356141,"F1_deteksi":0.7962962962962963,"F1_sentimen":0.4736086604906334,"F1_negatif":0.7301587301587301,"F1_netral":0.2222222222222222,"F1_positif":0.7160493827160493,"akurasi":0.8985507246376812},{"model":"IndoBERT | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.7067137809187278,"presisi":0.7518796992481203,"recall":0.6666666666666666,"F1_pasangan_berbobot":0.6024732861087767,"F1_deteksi":0.8056537102473498,"F1_sentimen":0.4599895563206457,"F1_negatif":0.7528089887640449,"F1_netral":0.0869565217391304,"F1_positif":0.7804878048780488,"akurasi":0.908},{"model":"IndoBERT | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.7011235955056181,"presisi":0.7058823529411765,"recall":0.6964285714285714,"F1_pasangan_berbobot":0.7060044623080144,"F1_deteksi":0.8,"F1_sentimen":0.5293206915275962,"F1_negatif":0.7430340557275542,"F1_netral":0.3,"F1_positif":0.7317073170731707,"akurasi":0.8994565217391305},{"model":"IndoBERT | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.6993006993006994,"presisi":0.7352941176470589,"recall":0.6666666666666666,"F1_pasangan_berbobot":0.5961548466866003,"F1_deteksi":0.7832167832167832,"F1_sentimen":0.4750090633862564,"F1_negatif":0.7222222222222222,"F1_netral":0.1739130434782608,"F1_positif":0.7951807228915663,"akurasi":0.9013333333333334},{"model":"IndoBERT | mean-pool","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.6592427616926503,"presisi":0.6577777777777778,"recall":0.6607142857142857,"F1_pasangan_berbobot":0.6699285097621317,"F1_deteksi":0.7661469933184856,"F1_sentimen":0.4606058824023142,"F1_negatif":0.7090909090909091,"F1_netral":0.1052631578947368,"F1_positif":0.7160493827160493,"akurasi":0.8831521739130436},{"model":"IndoBERT | mean-pool","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.6575342465753424,"presisi":0.676056338028169,"recall":0.64,"F1_pasangan_berbobot":0.5725765946760423,"F1_deteksi":0.7397260273972602,"F1_sentimen":0.4572706695513713,"F1_negatif":0.6772486772486772,"F1_netral":0.0833333333333333,"F1_positif":0.7848101265822784,"akurasi":0.8826666666666667},{"model":"IndoBERT | mean-pool","aug":"tanpa","uji":"test_id","seed":1,"F1_pasangan":0.6728110599078342,"presisi":0.6952380952380952,"recall":0.6517857142857143,"F1_pasangan_berbobot":0.6962320073317947,"F1_deteksi":0.783410138248848,"F1_sentimen":0.4968968154524253,"F1_negatif":0.7165109034267912,"F1_netral":0.1176470588235294,"F1_positif":0.7341772151898734,"akurasi":0.8931159420289857},{"model":"IndoBERT | mean-pool","aug":"tanpa","uji":"test_ood","seed":1,"F1_pasangan":0.6950354609929078,"presisi":0.7424242424242424,"recall":0.6533333333333333,"F1_pasangan_berbobot":0.6277411010732762,"F1_deteksi":0.7872340425531915,"F1_sentimen":0.5332629978033839,"F1_negatif":0.711864406779661,"F1_netral":0.2962962962962963,"F1_positif":0.7948717948717948,"akurasi":0.9026666666666668},{"model":"IndoBERT | mean-pool","aug":"tanpa","uji":"test_id","seed":2,"F1_pasangan":0.6893424036281179,"presisi":0.7004608294930875,"recall":0.6785714285714286,"F1_pasangan_berbobot":0.715133861452205,"F1_deteksi":0.7936507936507936,"F1_sentimen":0.5408071397201832,"F1_negatif":0.7222222222222222,"F1_netral":0.1714285714285714,"F1_positif":0.7804878048780488,"akurasi":0.8967391304347826},{"model":"IndoBERT | mean-pool","aug":"tanpa","uji":"test_ood","seed":2,"F1_pasangan":0.6759581881533101,"presisi":0.708029197080292,"recall":0.6466666666666666,"F1_pasangan_berbobot":0.6226335797657936,"F1_deteksi":0.7526132404181185,"F1_sentimen":0.5137340754208787,"F1_negatif":0.6818181818181818,"F1_netral":0.16,"F1_positif":0.813953488372093,"akurasi":0.8906666666666667},{"model":"IndoBERT | mean-pool","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.6850574712643678,"presisi":0.7061611374407583,"recall":0.6651785714285714,"F1_pasangan_berbobot":0.6535598448907297,"F1_deteksi":0.7954022988505747,"F1_sentimen":0.4940882206839654,"F1_negatif":0.7381703470031545,"F1_netral":0.2051282051282051,"F1_positif":0.7088607594936709,"akurasi":0.8976449275362319},{"model":"IndoBERT | mean-pool","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.6714285714285715,"presisi":0.7230769230769231,"recall":0.6266666666666667,"F1_pasangan_berbobot":0.6349393614901884,"F1_deteksi":0.7571428571428571,"F1_sentimen":0.4654977302574146,"F1_negatif":0.6892655367231638,"F1_netral":0.1739130434782608,"F1_positif":0.775,"akurasi":0.8933333333333334},{"model":"IndoBERT | mean-pool","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.6972477064220183,"presisi":0.7169811320754716,"recall":0.6785714285714286,"F1_pasangan_berbobot":0.6847233542998368,"F1_deteksi":0.7981651376146789,"F1_sentimen":0.5060674208984597,"F1_negatif":0.7515527950310559,"F1_netral":0.2564102564102564,"F1_positif":0.6933333333333334,"akurasi":0.9003623188405797},{"model":"IndoBERT | mean-pool","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.6857142857142857,"presisi":0.7384615384615385,"recall":0.64,"F1_pasangan_berbobot":0.6017907671575644,"F1_deteksi":0.7714285714285715,"F1_sentimen":0.5089069971422913,"F1_negatif":0.7045454545454546,"F1_netral":0.1666666666666666,"F1_positif":0.8,"akurasi":0.8986666666666667},{"model":"IndoBERT | mean-pool","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.70509977827051,"presisi":0.7004405286343612,"recall":0.7098214285714286,"F1_pasangan_berbobot":0.6845429264055628,"F1_deteksi":0.8070953436807096,"F1_sentimen":0.5388704468020016,"F1_negatif":0.75,"F1_netral":0.2631578947368421,"F1_positif":0.7294117647058823,"akurasi":0.9003623188405797},{"model":"IndoBERT | mean-pool","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.6761565836298932,"presisi":0.7251908396946565,"recall":0.6333333333333333,"F1_pasangan_berbobot":0.6242685446905153,"F1_deteksi":0.7615658362989324,"F1_sentimen":0.4776504439579152,"F1_negatif":0.6936416184971098,"F1_netral":0.0869565217391304,"F1_positif":0.8,"akurasi":0.8946666666666667},{"model":"IndoLEM | CLS","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.6173913043478261,"presisi":0.6016949152542372,"recall":0.6339285714285714,"F1_pasangan_berbobot":0.5830513921506754,"F1_deteksi":0.717391304347826,"F1_sentimen":0.4205141745221999,"F1_negatif":0.6706586826347305,"F1_netral":0.1111111111111111,"F1_positif":0.6222222222222222,"akurasi":0.8614130434782609},{"model":"IndoLEM | CLS","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.5656565656565656,"presisi":0.5714285714285714,"recall":0.56,"F1_pasangan_berbobot":0.431019224583398,"F1_deteksi":0.6464646464646465,"F1_sentimen":0.4249685807926585,"F1_negatif":0.5869565217391305,"F1_netral":0.2307692307692307,"F1_positif":0.6206896551724138,"akurasi":0.844},{"model":"IndoLEM | CLS","aug":"tanpa","uji":"test_id","seed":1,"F1_pasangan":0.6,"presisi":0.5847457627118644,"recall":0.6160714285714286,"F1_pasangan_berbobot":0.5864447321253232,"F1_deteksi":0.7,"F1_sentimen":0.4136239607104102,"F1_negatif":0.6445783132530121,"F1_netral":0.2,"F1_positif":0.6136363636363636,"akurasi":0.8541666666666666},{"model":"IndoLEM | CLS","aug":"tanpa","uji":"test_ood","seed":1,"F1_pasangan":0.5821917808219177,"presisi":0.5985915492957746,"recall":0.5666666666666667,"F1_pasangan_berbobot":0.5137143321173354,"F1_deteksi":0.6506849315068494,"F1_sentimen":0.4217510425972758,"F1_negatif":0.6298342541436464,"F1_netral":0.0909090909090909,"F1_positif":0.6067415730337079,"akurasi":0.8506666666666667},{"model":"IndoLEM | CLS","aug":"tanpa","uji":"test_id","seed":2,"F1_pasangan":0.5995525727069352,"presisi":0.600896860986547,"recall":0.5982142857142857,"F1_pasangan_berbobot":0.5824736587507856,"F1_deteksi":0.7024608501118568,"F1_sentimen":0.5070200245185121,"F1_negatif":0.6419753086419753,"F1_netral":0.0606060606060606,"F1_positif":0.6444444444444445,"akurasi":0.858695652173913},{"model":"IndoLEM | CLS","aug":"tanpa","uji":"test_ood","seed":2,"F1_pasangan":0.5529010238907851,"presisi":0.5664335664335665,"recall":0.54,"F1_pasangan_berbobot":0.4427888466317257,"F1_deteksi":0.621160409556314,"F1_sentimen":0.4167382907578986,"F1_negatif":0.5888888888888889,"F1_netral":0.1666666666666666,"F1_positif":0.5842696629213483,"akurasi":0.8386666666666667},{"model":"IndoLEM | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.65625,"presisi":0.65625,"recall":0.65625,"F1_pasangan_berbobot":0.623597979739247,"F1_deteksi":0.7544642857142857,"F1_sentimen":0.4874467167570616,"F1_negatif":0.7037037037037037,"F1_netral":0.2051282051282051,"F1_positif":0.6823529411764706,"akurasi":0.8804347826086955},{"model":"IndoLEM | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.6267605633802817,"presisi":0.664179104477612,"recall":0.5933333333333334,"F1_pasangan_berbobot":0.5255858704711478,"F1_deteksi":0.7112676056338029,"F1_sentimen":0.4565273672071918,"F1_negatif":0.6779661016949152,"F1_netral":0.2222222222222222,"F1_positif":0.65,"akurasi":0.8746666666666667},{"model":"IndoLEM | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.6514806378132119,"presisi":0.6651162790697674,"recall":0.6383928571428571,"F1_pasangan_berbobot":0.6198579244470837,"F1_deteksi":0.7471526195899773,"F1_sentimen":0.5094459460326296,"F1_negatif":0.6773162939297125,"F1_netral":0.3333333333333333,"F1_positif":0.7142857142857143,"akurasi":0.8804347826086957},{"model":"IndoLEM | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.59927797833935,"presisi":0.6535433070866141,"recall":0.5533333333333333,"F1_pasangan_berbobot":0.484492572398652,"F1_deteksi":0.6931407942238267,"F1_sentimen":0.4032365510306686,"F1_negatif":0.631578947368421,"F1_netral":0.0909090909090909,"F1_positif":0.6666666666666666,"akurasi":0.8693333333333334},{"model":"IndoLEM | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.623608017817372,"presisi":0.6222222222222222,"recall":0.625,"F1_pasangan_berbobot":0.6089296871929303,"F1_deteksi":0.7305122494432071,"F1_sentimen":0.4721275369222518,"F1_negatif":0.668769716088328,"F1_netral":0.1951219512195122,"F1_positif":0.6593406593406593,"akurasi":0.868659420289855},{"model":"IndoLEM | CLS","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.6241134751773049,"presisi":0.6666666666666666,"recall":0.5866666666666667,"F1_pasangan_berbobot":0.5103038230963399,"F1_deteksi":0.723404255319149,"F1_sentimen":0.4319638966697789,"F1_negatif":0.6863905325443787,"F1_netral":0.16,"F1_positif":0.6363636363636364,"akurasi":0.8773333333333334},{"model":"LogReg TF-IDF (pembanding) + semi-otomatis","aug":"gold+pseudo","uji":"test_id","seed":0,"F1_pasangan":0.6960167714884696,"presisi":0.6561264822134387,"recall":0.7410714285714286,"F1_pasangan_berbobot":0.7066454594478713,"F1_deteksi":0.80083857442348,"F1_sentimen":0.5075544469127019,"F1_negatif":0.7449856733524355,"F1_netral":0.2608695652173913,"F1_positif":0.7317073170731707,"akurasi":0.8913043478260869},{"model":"LogReg TF-IDF (pembanding) + semi-otomatis","aug":"gold+pseudo","uji":"test_ood","seed":0,"F1_pasangan":0.6455696202531646,"presisi":0.6144578313253012,"recall":0.68,"F1_pasangan_berbobot":0.5574259180396814,"F1_deteksi":0.7658227848101266,"F1_sentimen":0.4534100971636671,"F1_negatif":0.6956521739130435,"F1_netral":0.074074074074074,"F1_positif":0.7073170731707317,"akurasi":0.876},{"model":"LogReg TF-IDF (pembanding) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_id","seed":0,"F1_pasangan":0.6890756302521008,"presisi":0.6507936507936508,"recall":0.7321428571428571,"F1_pasangan_berbobot":0.7112492583303696,"F1_deteksi":0.8025210084033614,"F1_sentimen":0.4909959664341654,"F1_negatif":0.7413793103448276,"F1_netral":0.2272727272727272,"F1_positif":0.7142857142857143,"akurasi":0.8903985507246377},{"model":"LogReg TF-IDF (pembanding) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_ood","seed":0,"F1_pasangan":0.6415094339622641,"presisi":0.6071428571428571,"recall":0.68,"F1_pasangan_berbobot":0.5595287205614574,"F1_deteksi":0.7547169811320755,"F1_sentimen":0.454955627656566,"F1_negatif":0.6857142857142857,"F1_netral":0.0769230769230769,"F1_positif":0.7073170731707317,"akurasi":0.872},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo","uji":"test_id","seed":0,"F1_pasangan":0.595482546201232,"presisi":0.5513307984790875,"recall":0.6473214285714286,"F1_pasangan_berbobot":0.6200789046492048,"F1_deteksi":0.75564681724846,"F1_sentimen":0.3984859240602156,"F1_negatif":0.6837606837606838,"F1_netral":0.1304347826086956,"F1_positif":0.4888888888888889,"akurasi":0.8568840579710145},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo","uji":"test_ood","seed":0,"F1_pasangan":0.5569620253164557,"presisi":0.5301204819277109,"recall":0.5866666666666667,"F1_pasangan_berbobot":0.5339304218662393,"F1_deteksi":0.7468354430379747,"F1_sentimen":0.4016581941418543,"F1_negatif":0.5870646766169154,"F1_netral":0.08,"F1_positif":0.6222222222222222,"akurasi":0.8533333333333334},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_id","seed":0,"F1_pasangan":0.6090534979423868,"presisi":0.5648854961832062,"recall":0.6607142857142857,"F1_pasangan_berbobot":0.6137636800206255,"F1_deteksi":0.7530864197530864,"F1_sentimen":0.4240463729775324,"F1_negatif":0.6912181303116147,"F1_netral":0.1860465116279069,"F1_positif":0.4888888888888889,"akurasi":0.8596014492753623},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_ood","seed":0,"F1_pasangan":0.5623003194888179,"presisi":0.5398773006134969,"recall":0.5866666666666667,"F1_pasangan_berbobot":0.5365835902771353,"F1_deteksi":0.7603833865814696,"F1_sentimen":0.4260449328696783,"F1_negatif":0.5970149253731343,"F1_netral":0.0909090909090909,"F1_positif":0.6,"akurasi":0.8586666666666667},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_id","seed":1,"F1_pasangan":0.6008230452674898,"presisi":0.5572519083969466,"recall":0.6517857142857143,"F1_pasangan_berbobot":0.6185397009134328,"F1_deteksi":0.7530864197530864,"F1_sentimen":0.3990332721492142,"F1_negatif":0.6703296703296703,"F1_netral":0.1428571428571428,"F1_positif":0.525,"akurasi":0.8577898550724637},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_ood","seed":1,"F1_pasangan":0.5705128205128205,"presisi":0.5493827160493827,"recall":0.5933333333333334,"F1_pasangan_berbobot":0.5517575196696384,"F1_deteksi":0.7564102564102564,"F1_sentimen":0.4328685052104919,"F1_negatif":0.5951219512195122,"F1_netral":0.0909090909090909,"F1_positif":0.6352941176470588,"akurasi":0.86},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_id","seed":2,"F1_pasangan":0.5731707317073171,"presisi":0.5261194029850746,"recall":0.6294642857142857,"F1_pasangan_berbobot":0.5885152712088193,"F1_deteksi":0.7398373983739838,"F1_sentimen":0.383553626324545,"F1_negatif":0.659217877094972,"F1_netral":0.0888888888888888,"F1_positif":0.4719101123595505,"akurasi":0.8469202898550726},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_ood","seed":2,"F1_pasangan":0.5605095541401274,"presisi":0.5365853658536586,"recall":0.5866666666666667,"F1_pasangan_berbobot":0.5302147696669879,"F1_deteksi":0.7579617834394905,"F1_sentimen":0.4285140686721475,"F1_negatif":0.5911330049261084,"F1_netral":0.0869565217391304,"F1_positif":0.6136363636363636,"akurasi":0.8573333333333334},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_id","seed":3,"F1_pasangan":0.587991718426501,"presisi":0.5482625482625483,"recall":0.6339285714285714,"F1_pasangan_berbobot":0.5927660514828705,"F1_deteksi":0.7453416149068323,"F1_sentimen":0.3838943190535486,"F1_negatif":0.6704225352112676,"F1_netral":0.1,"F1_positif":0.4772727272727273,"akurasi":0.8541666666666666},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_ood","seed":3,"F1_pasangan":0.5612903225806452,"presisi":0.54375,"recall":0.58,"F1_pasangan_berbobot":0.5386717661621475,"F1_deteksi":0.7612903225806451,"F1_sentimen":0.423873796215783,"F1_negatif":0.5959595959595959,"F1_netral":0.0909090909090909,"F1_positif":0.6,"akurasi":0.86},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_id","seed":4,"F1_pasangan":0.5838509316770187,"presisi":0.5444015444015444,"recall":0.6294642857142857,"F1_pasangan_berbobot":0.5911795668663014,"F1_deteksi":0.7412008281573499,"F1_sentimen":0.4005380208840077,"F1_negatif":0.6647727272727273,"F1_netral":0.1904761904761904,"F1_positif":0.449438202247191,"akurasi":0.8523550724637682},{"model":"DT | N-gram (1-3 kata) + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_ood","seed":4,"F1_pasangan":0.5650793650793651,"presisi":0.5393939393939394,"recall":0.5933333333333334,"F1_pasangan_berbobot":0.5299446754817564,"F1_deteksi":0.7555555555555555,"F1_sentimen":0.4302755862873235,"F1_negatif":0.5951219512195122,"F1_netral":0.0909090909090909,"F1_positif":0.6136363636363636,"akurasi":0.8573333333333334},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo","uji":"test_id","seed":0,"F1_pasangan":0.7024793388429752,"presisi":0.6538461538461539,"recall":0.7589285714285714,"F1_pasangan_berbobot":0.713480250867017,"F1_deteksi":0.7975206611570248,"F1_sentimen":0.5483914131814847,"F1_negatif":0.7683284457478006,"F1_netral":0.3018867924528302,"F1_positif":0.6888888888888889,"akurasi":0.8903985507246377},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo","uji":"test_ood","seed":0,"F1_pasangan":0.6728395061728394,"presisi":0.6264367816091954,"recall":0.7266666666666667,"F1_pasangan_berbobot":0.537855253191653,"F1_deteksi":0.7777777777777778,"F1_sentimen":0.5531177302419132,"F1_negatif":0.7040816326530612,"F1_netral":0.2,"F1_positif":0.7551020408163265,"akurasi":0.8813333333333334},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo","uji":"test_id","seed":1,"F1_pasangan":0.7016806722689076,"presisi":0.6626984126984127,"recall":0.7455357142857143,"F1_pasangan_berbobot":0.6870269244256703,"F1_deteksi":0.8067226890756303,"F1_sentimen":0.5272957705636526,"F1_negatif":0.7521865889212828,"F1_netral":0.28,"F1_positif":0.7469879518072289,"akurasi":0.8940217391304349},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo","uji":"test_ood","seed":1,"F1_pasangan":0.6312499999999999,"presisi":0.5941176470588235,"recall":0.6733333333333333,"F1_pasangan_berbobot":0.5074390023110429,"F1_deteksi":0.76875,"F1_sentimen":0.5278865361218302,"F1_negatif":0.6666666666666666,"F1_netral":0.2051282051282051,"F1_positif":0.7415730337078652,"akurasi":0.872},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo","uji":"test_id","seed":2,"F1_pasangan":0.7091295116772823,"presisi":0.6761133603238867,"recall":0.7455357142857143,"F1_pasangan_berbobot":0.7000874184181772,"F1_deteksi":0.8110403397027601,"F1_sentimen":0.5308108697969246,"F1_negatif":0.7485380116959064,"F1_netral":0.2325581395348837,"F1_positif":0.7906976744186046,"akurasi":0.8976449275362318},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo","uji":"test_ood","seed":2,"F1_pasangan":0.6987179487179488,"presisi":0.6728395061728395,"recall":0.7266666666666667,"F1_pasangan_berbobot":0.6046583011365556,"F1_deteksi":0.8076923076923077,"F1_sentimen":0.5112039447767417,"F1_negatif":0.72,"F1_netral":0.0869565217391304,"F1_positif":0.8089887640449438,"akurasi":0.8973333333333334},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo","uji":"test_id","seed":3,"F1_pasangan":0.7136929460580912,"presisi":0.6666666666666666,"recall":0.7678571428571429,"F1_pasangan_berbobot":0.6995314886997711,"F1_deteksi":0.8049792531120332,"F1_sentimen":0.6238316543480863,"F1_negatif":0.7724550898203593,"F1_netral":0.36,"F1_positif":0.6938775510204082,"akurasi":0.8949275362318839},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo","uji":"test_ood","seed":3,"F1_pasangan":0.6875,"presisi":0.6470588235294118,"recall":0.7333333333333333,"F1_pasangan_berbobot":0.5646038144550002,"F1_deteksi":0.8125,"F1_sentimen":0.5456962415448748,"F1_negatif":0.71875,"F1_netral":0.1428571428571428,"F1_positif":0.78,"akurasi":0.8933333333333334},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo","uji":"test_id","seed":4,"F1_pasangan":0.702355460385439,"presisi":0.6748971193415638,"recall":0.7321428571428571,"F1_pasangan_berbobot":0.6781852963572805,"F1_deteksi":0.7922912205567452,"F1_sentimen":0.4952511496433985,"F1_negatif":0.75,"F1_netral":0.2051282051282051,"F1_positif":0.7380952380952381,"akurasi":0.8931159420289855},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo","uji":"test_ood","seed":4,"F1_pasangan":0.6644951140065146,"presisi":0.6496815286624203,"recall":0.68,"F1_pasangan_berbobot":0.5755655667975401,"F1_deteksi":0.7687296416938111,"F1_sentimen":0.4581612883083472,"F1_negatif":0.6701030927835051,"F1_netral":0.16,"F1_positif":0.7954545454545454,"akurasi":0.884},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_id","seed":0,"F1_pasangan":0.7166666666666668,"presisi":0.671875,"recall":0.7678571428571429,"F1_pasangan_berbobot":0.7094923757261749,"F1_deteksi":0.8083333333333333,"F1_sentimen":0.6149171553426873,"F1_negatif":0.771513353115727,"F1_netral":0.3137254901960784,"F1_positif":0.7391304347826086,"akurasi":0.8967391304347826},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_ood","seed":0,"F1_pasangan":0.7051671732522796,"presisi":0.6480446927374302,"recall":0.7733333333333333,"F1_pasangan_berbobot":0.5351259587032039,"F1_deteksi":0.8024316109422492,"F1_sentimen":0.5803451173530213,"F1_negatif":0.7309644670050761,"F1_netral":0.2580645161290322,"F1_positif":0.7920792079207921,"akurasi":0.892},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_id","seed":1,"F1_pasangan":0.6855983772819473,"presisi":0.6282527881040892,"recall":0.7544642857142857,"F1_pasangan_berbobot":0.6737536947782923,"F1_deteksi":0.7829614604462475,"F1_sentimen":0.5198624464038181,"F1_negatif":0.7262569832402235,"F1_netral":0.3636363636363636,"F1_positif":0.725,"akurasi":0.8813405797101449},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_ood","seed":1,"F1_pasangan":0.6566265060240963,"presisi":0.5989010989010989,"recall":0.7266666666666667,"F1_pasangan_berbobot":0.5237902868234622,"F1_deteksi":0.7891566265060241,"F1_sentimen":0.5670264185508088,"F1_negatif":0.6859903381642513,"F1_netral":0.2222222222222222,"F1_positif":0.7640449438202247,"akurasi":0.8773333333333334},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_id","seed":2,"F1_pasangan":0.709278350515464,"presisi":0.6590038314176245,"recall":0.7678571428571429,"F1_pasangan_berbobot":0.72439554279831,"F1_deteksi":0.8082474226804124,"F1_sentimen":0.543693527916409,"F1_negatif":0.7542857142857143,"F1_netral":0.3396226415094339,"F1_positif":0.7560975609756098,"akurasi":0.8940217391304347},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_ood","seed":2,"F1_pasangan":0.6918238993710691,"presisi":0.6547619047619048,"recall":0.7333333333333333,"F1_pasangan_berbobot":0.5532870836681342,"F1_deteksi":0.8113207547169812,"F1_sentimen":0.5492491404550369,"F1_negatif":0.711340206185567,"F1_netral":0.2068965517241379,"F1_positif":0.8,"akurasi":0.8946666666666667},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_id","seed":3,"F1_pasangan":0.7193347193347194,"presisi":0.6731517509727627,"recall":0.7723214285714286,"F1_pasangan_berbobot":0.7075510329436335,"F1_deteksi":0.8024948024948025,"F1_sentimen":0.6148667403923463,"F1_negatif":0.7669616519174042,"F1_netral":0.3529411764705882,"F1_positif":0.7472527472527473,"akurasi":0.8958333333333334},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_ood","seed":3,"F1_pasangan":0.6624203821656051,"presisi":0.6341463414634146,"recall":0.6933333333333334,"F1_pasangan_berbobot":0.5395049314602406,"F1_deteksi":0.802547770700637,"F1_sentimen":0.5106663653061216,"F1_negatif":0.6938775510204082,"F1_netral":0.1818181818181818,"F1_positif":0.7764705882352941,"akurasi":0.888},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_id","seed":4,"F1_pasangan":0.6985446985446987,"presisi":0.6536964980544747,"recall":0.75,"F1_pasangan_berbobot":0.7147167619534367,"F1_deteksi":0.7941787941787942,"F1_sentimen":0.5368962466070877,"F1_negatif":0.7624633431085044,"F1_netral":0.3137254901960784,"F1_positif":0.6741573033707865,"akurasi":0.8894927536231884},{"model":"BiLSTM | Word2Vec + semi-otomatis","aug":"gold+pseudo+EDA","uji":"test_ood","seed":4,"F1_pasangan":0.6911314984709481,"presisi":0.6384180790960452,"recall":0.7533333333333333,"F1_pasangan_berbobot":0.5620525244995264,"F1_deteksi":0.7767584097859327,"F1_sentimen":0.5798982343043646,"F1_negatif":0.7093596059113301,"F1_netral":0.2666666666666666,"F1_positif":0.7872340425531915,"akurasi":0.884},{"model":"IndoBERT | mean-pool + semi-otomatis","aug":"gold+pseudo","uji":"test_id","seed":0,"F1_pasangan":0.6936170212765957,"presisi":0.6626016260162602,"recall":0.7276785714285714,"F1_pasangan_berbobot":0.7295950454249768,"F1_deteksi":0.8042553191489362,"F1_sentimen":0.4980906905548207,"F1_negatif":0.7514792899408284,"F1_netral":0.28,"F1_positif":0.7073170731707317,"akurasi":0.8931159420289854},{"model":"IndoBERT | mean-pool + semi-otomatis","aug":"gold+pseudo","uji":"test_ood","seed":0,"F1_pasangan":0.7009646302250804,"presisi":0.6770186335403726,"recall":0.7266666666666667,"F1_pasangan_berbobot":0.6720173238572392,"F1_deteksi":0.8102893890675241,"F1_sentimen":0.5243820535487201,"F1_negatif":0.7526881720430108,"F1_netral":0.2162162162162162,"F1_positif":0.7954545454545454,"akurasi":0.8986666666666667},{"model":"IndoBERT | mean-pool + semi-otomatis","aug":"gold+pseudo","uji":"test_id","seed":1,"F1_pasangan":0.7133479212253829,"presisi":0.6995708154506438,"recall":0.7276785714285714,"F1_pasangan_berbobot":0.709740830993314,"F1_deteksi":0.8315098468271335,"F1_sentimen":0.507446078135578,"F1_negatif":0.78419452887538,"F1_netral":0.1777777777777777,"F1_positif":0.7228915662650602,"akurasi":0.9057971014492754},{"model":"IndoBERT | mean-pool + semi-otomatis","aug":"gold+pseudo","uji":"test_ood","seed":1,"F1_pasangan":0.7092651757188498,"presisi":0.6809815950920245,"recall":0.74,"F1_pasangan_berbobot":0.6522846458802402,"F1_deteksi":0.8115015974440895,"F1_sentimen":0.5196410696410696,"F1_negatif":0.7411167512690355,"F1_netral":0.2142857142857142,"F1_positif":0.7954545454545454,"akurasi":0.9},{"model":"IndoBERT | mean-pool + semi-otomatis","aug":"gold+pseudo","uji":"test_id","seed":2,"F1_pasangan":0.7179487179487181,"presisi":0.6885245901639344,"recall":0.75,"F1_pasangan_berbobot":0.7143454607722517,"F1_deteksi":0.8205128205128205,"F1_sentimen":0.5195267411892474,"F1_negatif":0.7696793002915452,"F1_netral":0.2666666666666666,"F1_positif":0.75,"akurasi":0.9021739130434782},{"model":"IndoBERT | mean-pool + semi-otomatis","aug":"gold+pseudo","uji":"test_ood","seed":2,"F1_pasangan":0.7129337539432177,"presisi":0.6766467065868264,"recall":0.7533333333333333,"F1_pasangan_berbobot":0.6450048189888785,"F1_deteksi":0.807570977917981,"F1_sentimen":0.5068480883984761,"F1_negatif":0.7524752475247525,"F1_netral":0.1379310344827586,"F1_positif":0.813953488372093,"akurasi":0.8986666666666667},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.6401766004415012,"presisi":0.6331877729257642,"recall":0.6473214285714286,"F1_pasangan_berbobot":0.6093203234598615,"F1_deteksi":0.7505518763796909,"F1_sentimen":0.4694151886340358,"F1_negatif":0.6975308641975309,"F1_netral":0.1025641025641025,"F1_positif":0.6666666666666666,"akurasi":0.875},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.6622073578595319,"presisi":0.6644295302013423,"recall":0.66,"F1_pasangan_berbobot":0.5894536639836485,"F1_deteksi":0.7290969899665551,"F1_sentimen":0.5425396607307177,"F1_negatif":0.7027027027027027,"F1_netral":0.2307692307692307,"F1_positif":0.7045454545454546,"akurasi":0.8786666666666667},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_id","seed":1,"F1_pasangan":0.6830357142857143,"presisi":0.6830357142857143,"recall":0.6830357142857143,"F1_pasangan_berbobot":0.6610111071866269,"F1_deteksi":0.78125,"F1_sentimen":0.5176266130118151,"F1_negatif":0.7283950617283951,"F1_netral":0.2857142857142857,"F1_positif":0.7073170731707317,"akurasi":0.8913043478260869},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_ood","seed":1,"F1_pasangan":0.671280276816609,"presisi":0.697841726618705,"recall":0.6466666666666666,"F1_pasangan_berbobot":0.5478106965116007,"F1_deteksi":0.726643598615917,"F1_sentimen":0.5748068524015707,"F1_negatif":0.6777777777777778,"F1_netral":0.32,"F1_positif":0.7619047619047619,"akurasi":0.884},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_id","seed":2,"F1_pasangan":0.6952595936794582,"presisi":0.7031963470319634,"recall":0.6875,"F1_pasangan_berbobot":0.6615339629999425,"F1_deteksi":0.7720090293453724,"F1_sentimen":0.4821273566822667,"F1_negatif":0.7468354430379747,"F1_netral":0.2105263157894736,"F1_positif":0.7191011235955056,"akurasi":0.8931159420289855},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_ood","seed":2,"F1_pasangan":0.671280276816609,"presisi":0.697841726618705,"recall":0.6466666666666666,"F1_pasangan_berbobot":0.5856352238595868,"F1_deteksi":0.740484429065744,"F1_sentimen":0.5209833945926056,"F1_negatif":0.7078651685393258,"F1_netral":0.1666666666666666,"F1_positif":0.735632183908046,"akurasi":0.8866666666666667},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.7053571428571429,"presisi":0.7053571428571429,"recall":0.7053571428571429,"F1_pasangan_berbobot":0.7080427388937847,"F1_deteksi":0.8125,"F1_sentimen":0.5377879682799591,"F1_negatif":0.7586206896551724,"F1_netral":0.2325581395348837,"F1_positif":0.7441860465116279,"akurasi":0.9021739130434782},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.6460481099656358,"presisi":0.6666666666666666,"recall":0.6266666666666667,"F1_pasangan_berbobot":0.5565620797919323,"F1_deteksi":0.7560137457044673,"F1_sentimen":0.4785138653616915,"F1_negatif":0.6777777777777778,"F1_netral":0.1481481481481481,"F1_positif":0.7380952380952381,"akurasi":0.884},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.6848072562358276,"presisi":0.695852534562212,"recall":0.6741071428571429,"F1_pasangan_berbobot":0.6872892792103582,"F1_deteksi":0.7755102040816326,"F1_sentimen":0.4858746993268891,"F1_negatif":0.7421383647798742,"F1_netral":0.2051282051282051,"F1_positif":0.6904761904761905,"akurasi":0.8922101449275361},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.698961937716263,"presisi":0.7266187050359713,"recall":0.6733333333333333,"F1_pasangan_berbobot":0.598843881945395,"F1_deteksi":0.7750865051903114,"F1_sentimen":0.5326655443322111,"F1_negatif":0.711864406779661,"F1_netral":0.24,"F1_positif":0.8045977011494253,"akurasi":0.8986666666666667},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.677345537757437,"presisi":0.6948356807511737,"recall":0.6607142857142857,"F1_pasangan_berbobot":0.6522861119159532,"F1_deteksi":0.7734553775743707,"F1_sentimen":0.4805992153354179,"F1_negatif":0.7348242811501597,"F1_netral":0.2,"F1_positif":0.6904761904761905,"akurasi":0.8913043478260869},{"model":"IndoBERT | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.6832740213523132,"presisi":0.732824427480916,"recall":0.64,"F1_pasangan_berbobot":0.6067807098406097,"F1_deteksi":0.7544483985765125,"F1_sentimen":0.4756509855347064,"F1_negatif":0.7126436781609196,"F1_netral":0.2222222222222222,"F1_positif":0.775,"akurasi":0.8946666666666667},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.6666666666666667,"presisi":0.6593886462882096,"recall":0.6741071428571429,"F1_pasangan_berbobot":0.6638183590593388,"F1_deteksi":0.7726269315673289,"F1_sentimen":0.4918015079305401,"F1_negatif":0.7306501547987616,"F1_netral":0.1904761904761904,"F1_positif":0.6590909090909091,"akurasi":0.884963768115942},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.6258064516129032,"presisi":0.60625,"recall":0.6466666666666666,"F1_pasangan_berbobot":0.5313268306997455,"F1_deteksi":0.7096774193548387,"F1_sentimen":0.5313785995696564,"F1_negatif":0.6530612244897959,"F1_netral":0.1538461538461538,"F1_positif":0.7045454545454546,"akurasi":0.8626666666666667},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"tanpa","uji":"test_id","seed":1,"F1_pasangan":0.676923076923077,"presisi":0.6666666666666666,"recall":0.6875,"F1_pasangan_berbobot":0.6510923030980467,"F1_deteksi":0.7692307692307693,"F1_sentimen":0.5192073817558213,"F1_negatif":0.7160493827160493,"F1_netral":0.2926829268292683,"F1_positif":0.7111111111111111,"akurasi":0.8858695652173912},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"tanpa","uji":"test_ood","seed":1,"F1_pasangan":0.7003367003367004,"presisi":0.7074829931972789,"recall":0.6933333333333334,"F1_pasangan_berbobot":0.5602081011645078,"F1_deteksi":0.7609427609427609,"F1_sentimen":0.6099354483412455,"F1_negatif":0.7103825136612022,"F1_netral":0.3703703703703703,"F1_positif":0.7816091954022989,"akurasi":0.8933333333333334},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"tanpa","uji":"test_id","seed":2,"F1_pasangan":0.6425531914893617,"presisi":0.6138211382113821,"recall":0.6741071428571429,"F1_pasangan_berbobot":0.623070673415858,"F1_deteksi":0.7446808510638298,"F1_sentimen":0.509060241076011,"F1_negatif":0.6941176470588235,"F1_netral":0.0975609756097561,"F1_positif":0.6966292134831461,"akurasi":0.8695652173913043},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"tanpa","uji":"test_ood","seed":2,"F1_pasangan":0.6440677966101694,"presisi":0.6551724137931034,"recall":0.6333333333333333,"F1_pasangan_berbobot":0.5708393074105784,"F1_deteksi":0.7389830508474576,"F1_sentimen":0.5141318457393562,"F1_negatif":0.6844919786096256,"F1_netral":0.1538461538461538,"F1_positif":0.7073170731707317,"akurasi":0.8786666666666667},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.6854663774403471,"presisi":0.6666666666666666,"recall":0.7053571428571429,"F1_pasangan_berbobot":0.6970492379935357,"F1_deteksi":0.7809110629067245,"F1_sentimen":0.5017003955869779,"F1_negatif":0.7484662576687117,"F1_netral":0.1951219512195122,"F1_positif":0.6808510638297872,"akurasi":0.8885869565217391},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.6405228758169934,"presisi":0.6282051282051282,"recall":0.6533333333333333,"F1_pasangan_berbobot":0.5220212142381102,"F1_deteksi":0.7254901960784313,"F1_sentimen":0.5576024130190796,"F1_negatif":0.6310160427807486,"F1_netral":0.2307692307692307,"F1_positif":0.7741935483870968,"akurasi":0.8706666666666667},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.6776180698151951,"presisi":0.6273764258555133,"recall":0.7366071428571429,"F1_pasangan_berbobot":0.6603394359812186,"F1_deteksi":0.7679671457905544,"F1_sentimen":0.5950164917941575,"F1_negatif":0.7058823529411765,"F1_netral":0.3478260869565217,"F1_positif":0.7380952380952381,"akurasi":0.8777173913043477},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.6583850931677019,"presisi":0.6162790697674418,"recall":0.7066666666666667,"F1_pasangan_berbobot":0.5022395834002362,"F1_deteksi":0.7080745341614907,"F1_sentimen":0.5454233454233456,"F1_negatif":0.6600985221674877,"F1_netral":0.2962962962962963,"F1_positif":0.7608695652173914,"akurasi":0.864},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.6828193832599119,"presisi":0.6739130434782609,"recall":0.6919642857142857,"F1_pasangan_berbobot":0.6732963349202583,"F1_deteksi":0.7797356828193832,"F1_sentimen":0.5215421414913971,"F1_negatif":0.7355623100303952,"F1_netral":0.2051282051282051,"F1_positif":0.6976744186046512,"akurasi":0.8894927536231885},{"model":"IndoBERT | mean-pool + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.671280276816609,"presisi":0.697841726618705,"recall":0.6466666666666666,"F1_pasangan_berbobot":0.5739475176261313,"F1_deteksi":0.754325259515571,"F1_sentimen":0.5238156918264445,"F1_negatif":0.6775956284153005,"F1_netral":0.16,"F1_positif":0.8148148148148148,"akurasi":0.8893333333333334},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.6030368763557484,"presisi":0.5864978902953587,"recall":0.6205357142857143,"F1_pasangan_berbobot":0.6105863755412935,"F1_deteksi":0.720173535791757,"F1_sentimen":0.4530918434011504,"F1_negatif":0.662613981762918,"F1_netral":0.0555555555555555,"F1_positif":0.6041666666666666,"akurasi":0.8586956521739131},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.5597269624573379,"presisi":0.5734265734265734,"recall":0.5466666666666666,"F1_pasangan_berbobot":0.4987039286545032,"F1_deteksi":0.6484641638225256,"F1_sentimen":0.4291814711919738,"F1_negatif":0.6179775280898876,"F1_netral":0,"F1_positif":0.5806451612903226,"akurasi":0.8453333333333334},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_id","seed":1,"F1_pasangan":0.59958071278826,"presisi":0.5652173913043478,"recall":0.6383928571428571,"F1_pasangan_berbobot":0.6188780532336842,"F1_deteksi":0.7169811320754716,"F1_sentimen":0.4755502114381149,"F1_negatif":0.6565349544072948,"F1_netral":0.1666666666666666,"F1_positif":0.62,"akurasi":0.8523550724637681},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_ood","seed":1,"F1_pasangan":0.5889967637540454,"presisi":0.5723270440251572,"recall":0.6066666666666667,"F1_pasangan_berbobot":0.5266184944464622,"F1_deteksi":0.7119741100323624,"F1_sentimen":0.4840764612174856,"F1_negatif":0.6344086021505376,"F1_netral":0.1481481481481481,"F1_positif":0.625,"akurasi":0.856},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_id","seed":2,"F1_pasangan":0.6293103448275862,"presisi":0.6083333333333333,"recall":0.6517857142857143,"F1_pasangan_berbobot":0.6371728026186081,"F1_deteksi":0.7241379310344828,"F1_sentimen":0.5356424365049084,"F1_negatif":0.672782874617737,"F1_netral":0.2051282051282051,"F1_positif":0.6530612244897959,"akurasi":0.8641304347826088},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"tanpa","uji":"test_ood","seed":2,"F1_pasangan":0.577639751552795,"presisi":0.5406976744186046,"recall":0.62,"F1_pasangan_berbobot":0.474595883397003,"F1_deteksi":0.6832298136645962,"F1_sentimen":0.5312389770723104,"F1_negatif":0.59375,"F1_netral":0.2666666666666666,"F1_positif":0.64,"akurasi":0.8413333333333334},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":0,"F1_pasangan":0.6610169491525423,"presisi":0.6290322580645161,"recall":0.6964285714285714,"F1_pasangan_berbobot":0.6363175450755727,"F1_deteksi":0.7542372881355932,"F1_sentimen":0.5567373086481467,"F1_negatif":0.7212121212121212,"F1_netral":0.3076923076923077,"F1_positif":0.6444444444444445,"akurasi":0.875},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":0,"F1_pasangan":0.6326530612244898,"presisi":0.6458333333333334,"recall":0.62,"F1_pasangan_berbobot":0.5346388719670743,"F1_deteksi":0.7278911564625851,"F1_sentimen":0.4935559720233843,"F1_negatif":0.6779661016949152,"F1_netral":0.25,"F1_positif":0.6823529411764706,"akurasi":0.8746666666666667},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":1,"F1_pasangan":0.5991735537190083,"presisi":0.5576923076923077,"recall":0.6473214285714286,"F1_pasangan_berbobot":0.5908774789373571,"F1_deteksi":0.7066115702479339,"F1_sentimen":0.524700494307413,"F1_negatif":0.632183908045977,"F1_netral":0.1777777777777777,"F1_positif":0.6813186813186813,"akurasi":0.8478260869565218},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":1,"F1_pasangan":0.616822429906542,"presisi":0.5789473684210527,"recall":0.66,"F1_pasangan_berbobot":0.5096474031640196,"F1_deteksi":0.7289719626168224,"F1_sentimen":0.538536556036556,"F1_negatif":0.6868686868686869,"F1_netral":0.25,"F1_positif":0.5934065934065934,"akurasi":0.86},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_id","seed":2,"F1_pasangan":0.6423982869379015,"presisi":0.6172839506172839,"recall":0.6696428571428571,"F1_pasangan_berbobot":0.6021717529803615,"F1_deteksi":0.7408993576017131,"F1_sentimen":0.5443847249763963,"F1_negatif":0.676923076923077,"F1_netral":0.3461538461538461,"F1_positif":0.6888888888888889,"akurasi":0.8695652173913043},{"model":"IndoLEM | CLS + LoRA (r=8)","aug":"EDA lengkap (RI+RD+SI+SD)","uji":"test_ood","seed":2,"F1_pasangan":0.6139240506329114,"presisi":0.5843373493975904,"recall":0.6466666666666666,"F1_pasangan_berbobot":0.5403763140415417,"F1_deteksi":0.7278481012658228,"F1_sentimen":0.4934983025562736,"F1_negatif":0.6666666666666666,"F1_netral":0.0666666666666666,"F1_positif":0.6808510638297872,"akurasi":0.8613333333333334},{"model":"IndoBERT | mean-pool + LoRA (r=4)","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.6520787746170679,"presisi":0.6394849785407726,"recall":0.6651785714285714,"F1_pasangan_berbobot":0.6627294616290094,"F1_deteksi":0.7658643326039387,"F1_sentimen":0.5176667866980605,"F1_negatif":0.7125,"F1_netral":0.1538461538461538,"F1_positif":0.6530612244897959,"akurasi":0.8795289855072465},{"model":"IndoBERT | mean-pool + LoRA (r=4)","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.6464646464646464,"presisi":0.6530612244897959,"recall":0.64,"F1_pasangan_berbobot":0.562238916588061,"F1_deteksi":0.7138047138047138,"F1_sentimen":0.5004629018695514,"F1_negatif":0.6702702702702703,"F1_netral":0.08,"F1_positif":0.7586206896551724,"akurasi":0.8733333333333334},{"model":"IndoBERT | mean-pool + LoRA (r=4)","aug":"tanpa","uji":"test_id","seed":1,"F1_pasangan":0.6752688172043011,"presisi":0.6514522821576764,"recall":0.7008928571428571,"F1_pasangan_berbobot":0.6805202568173792,"F1_deteksi":0.7956989247311828,"F1_sentimen":0.5374253137601727,"F1_negatif":0.7261538461538461,"F1_netral":0.25,"F1_positif":0.717391304347826,"akurasi":0.8885869565217391},{"model":"IndoBERT | mean-pool + LoRA (r=4)","aug":"tanpa","uji":"test_ood","seed":1,"F1_pasangan":0.6864686468646864,"presisi":0.6797385620915033,"recall":0.6933333333333334,"F1_pasangan_berbobot":0.5594195771970868,"F1_deteksi":0.7656765676567657,"F1_sentimen":0.5525702391206267,"F1_negatif":0.7204301075268817,"F1_netral":0.2222222222222222,"F1_positif":0.7555555555555555,"akurasi":0.8893333333333334},{"model":"IndoBERT | mean-pool + LoRA (r=4)","aug":"tanpa","uji":"test_id","seed":2,"F1_pasangan":0.6783369803063457,"presisi":0.6652360515021459,"recall":0.6919642857142857,"F1_pasangan_berbobot":0.6751789908430561,"F1_deteksi":0.7833698030634574,"F1_sentimen":0.5425935698241634,"F1_negatif":0.7300613496932515,"F1_netral":0.2272727272727272,"F1_positif":0.7126436781609196,"akurasi":0.8885869565217391},{"model":"IndoBERT | mean-pool + LoRA (r=4)","aug":"tanpa","uji":"test_ood","seed":2,"F1_pasangan":0.6533333333333333,"presisi":0.6533333333333333,"recall":0.6533333333333333,"F1_pasangan_berbobot":0.5519720200112973,"F1_deteksi":0.7266666666666667,"F1_sentimen":0.5527141220287892,"F1_negatif":0.6844919786096256,"F1_netral":0.2666666666666666,"F1_positif":0.7228915662650602,"akurasi":0.876},{"model":"IndoBERT | mean-pool + LoRA (r=16)","aug":"tanpa","uji":"test_id","seed":0,"F1_pasangan":0.6605080831408776,"presisi":0.6842105263157895,"recall":0.6383928571428571,"F1_pasangan_berbobot":0.6519378936704987,"F1_deteksi":0.7713625866050808,"F1_sentimen":0.4236619361260987,"F1_negatif":0.7174603174603175,"F1_netral":0.1111111111111111,"F1_positif":0.6829268292682927,"akurasi":0.8885869565217389},{"model":"IndoBERT | mean-pool + LoRA (r=16)","aug":"tanpa","uji":"test_ood","seed":0,"F1_pasangan":0.6875,"presisi":0.717391304347826,"recall":0.66,"F1_pasangan_berbobot":0.6207142803335618,"F1_deteksi":0.7638888888888888,"F1_sentimen":0.5303373523322372,"F1_negatif":0.7071823204419889,"F1_netral":0.1666666666666666,"F1_positif":0.7951807228915663,"akurasi":0.8946666666666667},{"model":"IndoBERT | mean-pool + LoRA (r=16)","aug":"tanpa","uji":"test_id","seed":1,"F1_pasangan":0.684326710816777,"presisi":0.6768558951965066,"recall":0.6919642857142857,"F1_pasangan_berbobot":0.6645113957913299,"F1_deteksi":0.7726269315673289,"F1_sentimen":0.528642175622715,"F1_negatif":0.723404255319149,"F1_netral":0.2325581395348837,"F1_positif":0.7654320987654321,"akurasi":0.8885869565217391},{"model":"IndoBERT | mean-pool + LoRA (r=16)","aug":"tanpa","uji":"test_ood","seed":1,"F1_pasangan":0.6845637583892618,"presisi":0.6891891891891891,"recall":0.68,"F1_pasangan_berbobot":0.5737347757236022,"F1_deteksi":0.7785234899328859,"F1_sentimen":0.5148619803980995,"F1_negatif":0.7135135135135136,"F1_netral":0.2222222222222222,"F1_positif":0.7674418604651163,"akurasi":0.8933333333333334},{"model":"IndoBERT | mean-pool + LoRA (r=16)","aug":"tanpa","uji":"test_id","seed":2,"F1_pasangan":0.6681715575620767,"presisi":0.6757990867579908,"recall":0.6607142857142857,"F1_pasangan_berbobot":0.6651059267536067,"F1_deteksi":0.7629796839729119,"F1_sentimen":0.5314618671343818,"F1_negatif":0.7138461538461538,"F1_netral":0.2162162162162162,"F1_positif":0.691358024691358,"akurasi":0.8858695652173915},{"model":"IndoBERT | mean-pool + LoRA (r=16)","aug":"tanpa","uji":"test_ood","seed":2,"F1_pasangan":0.6456140350877192,"presisi":0.6814814814814815,"recall":0.6133333333333333,"F1_pasangan_berbobot":0.5794891119266112,"F1_deteksi":0.7298245614035088,"F1_sentimen":0.4852897211278368,"F1_negatif":0.6703910614525139,"F1_netral":0.1739130434782608,"F1_positif":0.7228915662650602,"akurasi":0.8813333333333334}]'), _u = /* @__PURE__ */ JSON.parse('[{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Keamanan dan Penipuan","kelas":"tidak dibahas","presisi":0.9747,"recall":0.9872,"F1":0.9809,"support":156},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Keamanan dan Penipuan","kelas":"negatif","presisi":0.8,"recall":0.6667,"F1":0.7273,"support":12},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Keamanan dan Penipuan","kelas":"netral","presisi":0.5,"recall":0.3333,"F1":0.4,"support":6},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Keamanan dan Penipuan","kelas":"positif","presisi":0.6667,"recall":0.8,"F1":0.7273,"support":10},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Keamanan dan Penipuan","kelas":"macro avg (negatif, netral, positif)","presisi":0.6556,"recall":0.6,"F1":0.6182,"support":28},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Keamanan dan Penipuan","kelas":"weighted avg (negatif, netral, positif)","presisi":0.6881,"recall":0.6429,"F1":0.6571,"support":28},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Keamanan dan Penipuan","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.9348,"support":184},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Dana dan Saldo","kelas":"tidak dibahas","presisi":0.9615,"recall":0.974,"F1":0.9677,"support":154},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Dana dan Saldo","kelas":"negatif","presisi":0.7407,"recall":0.8696,"F1":0.8,"support":23},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Dana dan Saldo","kelas":"netral","presisi":0,"recall":0,"F1":0,"support":5},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Dana dan Saldo","kelas":"positif","presisi":0,"recall":0,"F1":0,"support":2},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Dana dan Saldo","kelas":"macro avg (negatif, netral, positif)","presisi":0.2469,"recall":0.2899,"F1":0.2667,"support":30},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Dana dan Saldo","kelas":"weighted avg (negatif, netral, positif)","presisi":0.5679,"recall":0.6667,"F1":0.6133,"support":30},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Dana dan Saldo","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.9239,"support":184},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Transaksi","kelas":"tidak dibahas","presisi":0.8661,"recall":0.9322,"F1":0.898,"support":118},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Transaksi","kelas":"negatif","presisi":0.7576,"recall":0.6757,"F1":0.7143,"support":37},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Transaksi","kelas":"netral","presisi":0,"recall":0,"F1":0,"support":10},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Transaksi","kelas":"positif","presisi":0.7826,"recall":0.9474,"F1":0.8571,"support":19},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Transaksi","kelas":"macro avg (negatif, netral, positif)","presisi":0.5134,"recall":0.541,"F1":0.5238,"support":66},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Transaksi","kelas":"weighted avg (negatif, netral, positif)","presisi":0.65,"recall":0.6515,"F1":0.6472,"support":66},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Transaksi","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.8315,"support":184},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Verifikasi dan Pemblokiran","kelas":"tidak dibahas","presisi":0.9809,"recall":0.9625,"F1":0.9716,"support":160},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Verifikasi dan Pemblokiran","kelas":"negatif","presisi":0.6818,"recall":0.7895,"F1":0.7317,"support":19},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Verifikasi dan Pemblokiran","kelas":"netral","presisi":0.5,"recall":0.5,"F1":0.5,"support":4},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Verifikasi dan Pemblokiran","kelas":"positif","presisi":1,"recall":1,"F1":1,"support":1},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Verifikasi dan Pemblokiran","kelas":"macro avg (negatif, netral, positif)","presisi":0.7273,"recall":0.7632,"F1":0.7439,"support":24},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Verifikasi dan Pemblokiran","kelas":"weighted avg (negatif, netral, positif)","presisi":0.6648,"recall":0.75,"F1":0.7043,"support":24},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Verifikasi dan Pemblokiran","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.9348,"support":184},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Akses dan Login","kelas":"tidak dibahas","presisi":0.8692,"recall":0.876,"F1":0.8726,"support":129},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Akses dan Login","kelas":"negatif","presisi":0.6792,"recall":0.72,"F1":0.699,"support":50},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Akses dan Login","kelas":"netral","presisi":0,"recall":0,"F1":0,"support":2},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Akses dan Login","kelas":"positif","presisi":0,"recall":0,"F1":0,"support":3},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Akses dan Login","kelas":"macro avg (negatif, netral, positif)","presisi":0.2264,"recall":0.24,"F1":0.233,"support":55},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Akses dan Login","kelas":"weighted avg (negatif, netral, positif)","presisi":0.6175,"recall":0.6545,"F1":0.6355,"support":55},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Akses dan Login","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.8098,"support":184},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Biaya dan Limit","kelas":"tidak dibahas","presisi":0.9758,"recall":0.9877,"F1":0.9817,"support":163},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Biaya dan Limit","kelas":"negatif","presisi":0.8125,"recall":0.8667,"F1":0.8387,"support":15},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Biaya dan Limit","kelas":"netral","presisi":0,"recall":0,"F1":0,"support":2},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Biaya dan Limit","kelas":"positif","presisi":0.5,"recall":0.25,"F1":0.3333,"support":4},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Biaya dan Limit","kelas":"macro avg (negatif, netral, positif)","presisi":0.4375,"recall":0.3722,"F1":0.3907,"support":21},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Biaya dan Limit","kelas":"weighted avg (negatif, netral, positif)","presisi":0.6756,"recall":0.6667,"F1":0.6626,"support":21},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_id","aspek":"Biaya dan Limit","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.9511,"support":184},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Keamanan dan Penipuan","kelas":"tidak dibahas","presisi":0.94,"recall":0.9307,"F1":0.9353,"support":101},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Keamanan dan Penipuan","kelas":"negatif","presisi":0.5,"recall":0.5385,"F1":0.5185,"support":13},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Keamanan dan Penipuan","kelas":"netral","presisi":1,"recall":0.25,"F1":0.4,"support":4},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Keamanan dan Penipuan","kelas":"positif","presisi":0.7,"recall":1,"F1":0.8235,"support":7},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Keamanan dan Penipuan","kelas":"macro avg (negatif, netral, positif)","presisi":0.7333,"recall":0.5962,"F1":0.5807,"support":24},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Keamanan dan Penipuan","kelas":"weighted avg (negatif, netral, positif)","presisi":0.6417,"recall":0.625,"F1":0.5877,"support":24},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Keamanan dan Penipuan","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.872,"support":125},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Dana dan Saldo","kelas":"tidak dibahas","presisi":0.91,"recall":0.9381,"F1":0.9239,"support":97},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Dana dan Saldo","kelas":"negatif","presisi":0.72,"recall":0.8182,"F1":0.766,"support":22},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Dana dan Saldo","kelas":"netral","presisi":0,"recall":0,"F1":0,"support":3},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Dana dan Saldo","kelas":"positif","presisi":0,"recall":0,"F1":0,"support":3},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Dana dan Saldo","kelas":"macro avg (negatif, netral, positif)","presisi":0.24,"recall":0.2727,"F1":0.2553,"support":28},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Dana dan Saldo","kelas":"weighted avg (negatif, netral, positif)","presisi":0.5657,"recall":0.6429,"F1":0.6018,"support":28},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Dana dan Saldo","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.872,"support":125},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Transaksi","kelas":"tidak dibahas","presisi":0.8478,"recall":0.9512,"F1":0.8966,"support":82},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Transaksi","kelas":"negatif","presisi":0.625,"recall":0.5882,"F1":0.6061,"support":17},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Transaksi","kelas":"netral","presisi":0.5,"recall":0.1429,"F1":0.2222,"support":7},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Transaksi","kelas":"positif","presisi":0.9333,"recall":0.7368,"F1":0.8235,"support":19},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Transaksi","kelas":"macro avg (negatif, netral, positif)","presisi":0.6861,"recall":0.4893,"F1":0.5506,"support":43},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Transaksi","kelas":"weighted avg (negatif, netral, positif)","presisi":0.7409,"recall":0.5814,"F1":0.6397,"support":43},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Transaksi","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.824,"support":125},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Verifikasi dan Pemblokiran","kelas":"tidak dibahas","presisi":0.9554,"recall":1,"F1":0.9772,"support":107},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Verifikasi dan Pemblokiran","kelas":"negatif","presisi":0.8462,"recall":0.7333,"F1":0.7857,"support":15},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Verifikasi dan Pemblokiran","kelas":"netral","presisi":0,"recall":0,"F1":0,"support":3},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Verifikasi dan Pemblokiran","kelas":"positif","presisi":0,"recall":0,"F1":0,"support":0},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Verifikasi dan Pemblokiran","kelas":"macro avg (negatif, netral, positif)","presisi":0.2821,"recall":0.2444,"F1":0.2619,"support":18},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Verifikasi dan Pemblokiran","kelas":"weighted avg (negatif, netral, positif)","presisi":0.7051,"recall":0.6111,"F1":0.6548,"support":18},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Verifikasi dan Pemblokiran","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.944,"support":125},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Akses dan Login","kelas":"tidak dibahas","presisi":0.9259,"recall":0.9434,"F1":0.9346,"support":106},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Akses dan Login","kelas":"negatif","presisi":0.7143,"recall":0.6667,"F1":0.6897,"support":15},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Akses dan Login","kelas":"netral","presisi":0,"recall":0,"F1":0,"support":1},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Akses dan Login","kelas":"positif","presisi":0.3333,"recall":0.3333,"F1":0.3333,"support":3},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Akses dan Login","kelas":"macro avg (negatif, netral, positif)","presisi":0.3492,"recall":0.3333,"F1":0.341,"support":19},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Akses dan Login","kelas":"weighted avg (negatif, netral, positif)","presisi":0.6165,"recall":0.5789,"F1":0.5971,"support":19},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Akses dan Login","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.888,"support":125},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Biaya dan Limit","kelas":"tidak dibahas","presisi":0.9815,"recall":0.9907,"F1":0.986,"support":107},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Biaya dan Limit","kelas":"negatif","presisi":0.625,"recall":1,"F1":0.7692,"support":5},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Biaya dan Limit","kelas":"netral","presisi":0,"recall":0,"F1":0,"support":2},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Biaya dan Limit","kelas":"positif","presisi":1,"recall":0.8182,"F1":0.9,"support":11},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Biaya dan Limit","kelas":"macro avg (negatif, netral, positif)","presisi":0.5417,"recall":0.6061,"F1":0.5564,"support":18},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Biaya dan Limit","kelas":"weighted avg (negatif, netral, positif)","presisi":0.7847,"recall":0.7778,"F1":0.7637,"support":18},{"model":"IndoBERT | mean-pool","data":"data aug","uji":"test_ood","aspek":"Biaya dan Limit","kelas":"akurasi (4 kelas)","presisi":null,"recall":null,"F1":0.96,"support":125}]'), Y8 = [
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_id",
    kelas: "tidak dibahas",
    presisi: 0.9342,
    recall: 0.9364,
    F1: 0.9353,
    support: 880
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_id",
    kelas: "negatif",
    presisi: 0.5988,
    recall: 0.6218,
    F1: 0.6101,
    support: 156
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_id",
    kelas: "netral",
    presisi: 0.2778,
    recall: 0.1724,
    F1: 0.2128,
    support: 29
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_id",
    kelas: "positif",
    presisi: 0.4524,
    recall: 0.4872,
    F1: 0.4691,
    support: 39
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_id",
    kelas: "macro avg (negatif, netral, positif)",
    presisi: 0.443,
    recall: 0.4271,
    F1: 0.4307,
    support: 224
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_id",
    kelas: "weighted avg (negatif, netral, positif)",
    presisi: 0.5317,
    recall: 0.5402,
    F1: 0.5341,
    support: 224
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_id",
    kelas: "akurasi (4 kelas)",
    presisi: null,
    recall: null,
    F1: 0.856,
    support: 1104
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_ood",
    kelas: "tidak dibahas",
    presisi: 0.9144,
    recall: 0.9433,
    F1: 0.9286,
    support: 600
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_ood",
    kelas: "negatif",
    presisi: 0.5,
    recall: 0.4828,
    F1: 0.4912,
    support: 87
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_ood",
    kelas: "netral",
    presisi: 0.0909,
    recall: 0.05,
    F1: 0.0645,
    support: 20
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_ood",
    kelas: "positif",
    presisi: 0.5833,
    recall: 0.4884,
    F1: 0.5316,
    support: 43
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_ood",
    kelas: "macro avg (negatif, netral, positif)",
    presisi: 0.3914,
    recall: 0.3404,
    F1: 0.3625,
    support: 150
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_ood",
    kelas: "weighted avg (negatif, netral, positif)",
    presisi: 0.4693,
    recall: 0.4267,
    F1: 0.4459,
    support: 150
  },
  {
    model: "DT | N-gram (1-3 kata)",
    data: "data ori",
    uji: "test_ood",
    kelas: "akurasi (4 kelas)",
    presisi: null,
    recall: null,
    F1: 0.84,
    support: 750
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_id",
    kelas: "tidak dibahas",
    presisi: 0.9361,
    recall: 0.933,
    F1: 0.9345,
    support: 880
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_id",
    kelas: "negatif",
    presisi: 0.6768,
    recall: 0.7115,
    F1: 0.6938,
    support: 156
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_id",
    kelas: "netral",
    presisi: 0.2941,
    recall: 0.1724,
    F1: 0.2174,
    support: 29
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_id",
    kelas: "positif",
    presisi: 0.6304,
    recall: 0.7436,
    F1: 0.6824,
    support: 39
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_id",
    kelas: "macro avg (negatif, netral, positif)",
    presisi: 0.5338,
    recall: 0.5425,
    F1: 0.5312,
    support: 224
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_id",
    kelas: "weighted avg (negatif, netral, positif)",
    presisi: 0.6192,
    recall: 0.6473,
    F1: 0.6301,
    support: 224
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_id",
    kelas: "akurasi (4 kelas)",
    presisi: null,
    recall: null,
    F1: 0.875,
    support: 1104
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_ood",
    kelas: "tidak dibahas",
    presisi: 0.9191,
    recall: 0.9283,
    F1: 0.9237,
    support: 600
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_ood",
    kelas: "negatif",
    presisi: 0.6044,
    recall: 0.6322,
    F1: 0.618,
    support: 87
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_ood",
    kelas: "netral",
    presisi: 0.2,
    recall: 0.05,
    F1: 0.08,
    support: 20
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_ood",
    kelas: "positif",
    presisi: 0.6458,
    recall: 0.7209,
    F1: 0.6813,
    support: 43
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_ood",
    kelas: "macro avg (negatif, netral, positif)",
    presisi: 0.4834,
    recall: 0.4677,
    F1: 0.4598,
    support: 150
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_ood",
    kelas: "weighted avg (negatif, netral, positif)",
    presisi: 0.5624,
    recall: 0.58,
    F1: 0.5644,
    support: 150
  },
  {
    model: "BiLSTM | FastText",
    data: "data aug",
    uji: "test_ood",
    kelas: "akurasi (4 kelas)",
    presisi: null,
    recall: null,
    F1: 0.8587,
    support: 750
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_id",
    kelas: "tidak dibahas",
    presisi: 0.9429,
    recall: 0.9568,
    F1: 0.9498,
    support: 880
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_id",
    kelas: "negatif",
    presisi: 0.7267,
    recall: 0.75,
    F1: 0.7382,
    support: 156
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_id",
    kelas: "netral",
    presisi: 0.4,
    recall: 0.1379,
    F1: 0.2051,
    support: 29
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_id",
    kelas: "positif",
    presisi: 0.7,
    recall: 0.7179,
    F1: 0.7089,
    support: 39
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_id",
    kelas: "macro avg (negatif, netral, positif)",
    presisi: 0.6089,
    recall: 0.5353,
    F1: 0.5507,
    support: 224
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_id",
    kelas: "weighted avg (negatif, netral, positif)",
    presisi: 0.6798,
    recall: 0.6652,
    F1: 0.6641,
    support: 224
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_id",
    kelas: "akurasi (4 kelas)",
    presisi: null,
    recall: null,
    F1: 0.8976,
    support: 1104
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_ood",
    kelas: "tidak dibahas",
    presisi: 0.929,
    recall: 0.96,
    F1: 0.9443,
    support: 600
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_ood",
    kelas: "negatif",
    presisi: 0.6778,
    recall: 0.7011,
    F1: 0.6893,
    support: 87
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_ood",
    kelas: "netral",
    presisi: 0.6667,
    recall: 0.1,
    F1: 0.1739,
    support: 20
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_ood",
    kelas: "positif",
    presisi: 0.8378,
    recall: 0.7209,
    F1: 0.775,
    support: 43
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_ood",
    kelas: "macro avg (negatif, netral, positif)",
    presisi: 0.7274,
    recall: 0.5074,
    F1: 0.5461,
    support: 150
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_ood",
    kelas: "weighted avg (negatif, netral, positif)",
    presisi: 0.7222,
    recall: 0.6267,
    F1: 0.6451,
    support: 150
  },
  {
    model: "IndoBERT | mean-pool",
    data: "data aug",
    uji: "test_ood",
    kelas: "akurasi (4 kelas)",
    presisi: null,
    recall: null,
    F1: 0.8933,
    support: 750
  }
], w8 = 68549, $8 = 44, a4 = 292, b0 = {
  clean_reviews: w8,
  research_configurations: $8,
  research_evaluations: a4
}, Se = ["a_keamanan", "a_dana", "a_transaksi", "a_blokir", "a_akses", "a_biaya"], Nt = ["Keamanan dan Penipuan", "Dana dan Saldo", "Transaksi", "Verifikasi dan Pemblokiran", "Akses dan Login", "Biaya dan Limit"], Us = ["Tidak dibahas", "Negatif", "Netral", "Positif"], qu = Vu.map(([F, _, D]) => ({ name: F, count: _, group: D })), kA = (F) => ml.reduce((_, D) => (D[F].forEach((o, j) => o.forEach((q, G) => {
  _[j][G] += q;
})), _), Array.from({ length: 6 }, () => [0, 0, 0, 0])), A4 = kA(2), e4 = kA(1), uA = (F) => Number(F).toLocaleString("id-ID"), yu = (F, _) => {
  const D = [0, 1, 2, 3].map((o) => F.reduce((j, q) => j + q[o], 0));
  return { not: D[0], neg: D[1], neu: D[2], pos: D[3], description: `${_} · ${uA(D.slice(1).reduce((o, j) => o + j, 0))} label aspek bersentimen; kelas tidak dibahas dikecualikan.` };
}, t4 = { model: yu(A4, "Prediksi model"), manual: yu(e4, "Anotasi manusia") }, Su = [
  { name: "Akses & Login", key: "akses", mentioned: kA(2)[4].slice(1).reduce((F, _) => F + _, 0) + kA(1)[4].slice(1).reduce((F, _) => F + _, 0) },
  { name: "Transaksi", key: "transaksi", mentioned: kA(2)[2].slice(1).reduce((F, _) => F + _, 0) + kA(1)[2].slice(1).reduce((F, _) => F + _, 0) },
  { name: "Dana & Saldo", key: "dana", mentioned: kA(2)[1].slice(1).reduce((F, _) => F + _, 0) + kA(1)[1].slice(1).reduce((F, _) => F + _, 0) },
  { name: "Verifikasi & Blokir", key: "blokir", mentioned: kA(2)[3].slice(1).reduce((F, _) => F + _, 0) + kA(1)[3].slice(1).reduce((F, _) => F + _, 0) },
  { name: "Biaya & Limit", key: "biaya", mentioned: kA(2)[5].slice(1).reduce((F, _) => F + _, 0) + kA(1)[5].slice(1).reduce((F, _) => F + _, 0) },
  { name: "Keamanan", key: "keamanan", mentioned: kA(2)[0].slice(1).reduce((F, _) => F + _, 0) + kA(1)[0].slice(1).reduce((F, _) => F + _, 0) }
], Xu = { ood: v0.map((F) => ({ ...F, stats: F.oodMetrics })).sort((F, _) => _.stats.F1_pasangan - F.stats.F1_pasangan).slice(0, 5), id: v0.map((F) => ({ ...F, stats: F.idMetrics })).sort((F, _) => _.stats.F1_pasangan - F.stats.F1_pasangan).slice(0, 5) }, St = (F) => (Number(F) * 100).toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%", Wa = (F) => Number(F).toLocaleString("id-ID", { minimumFractionDigits: 3, maximumFractionDigits: 3 }), at = (F, _) => {
  const D = "\uFEFF" + _.map((G) => G.map((z) => {
    const Z = String(z ?? "");
    return /[",\n\r]/.test(Z) ? '"' + Z.replaceAll('"', '""') + '"' : Z;
  }).join(",")).join(`\r
`), o = new Blob([D], { type: "text/csv;charset=utf-8" }), j = URL.createObjectURL(o), q = document.createElement("a");
  q.href = j, q.download = F, q.click(), setTimeout(() => URL.revokeObjectURL(j), 1e3);
};
function l4({ active: F }) {
  const [_, D] = K.useState("model"), [o, j] = K.useState("all"), [q, G] = K.useState("akses"), [z, Z] = K.useState("ood"), M = t4[_], T = M.neg + M.neu + M.pos, h = M.neg / T * 100, R = M.neu / T * 100, ra = qu.filter((E) => o === "all" || E.group === o).sort((E, X) => X.count - E.count), ua = Xu[z], w = Su.find((E) => E.key === q), x = {
    dominantPct: St(M.neg / T),
    sentimentLegend: [["Negatif", M.neg, "#f2663d"], ["Netral", M.neu, "#b8a18a"], ["Positif", M.pos, "#566977"]].map(([E, X, H]) => /* @__PURE__ */ r.jsxs("div", { className: "legend-row", children: [
      /* @__PURE__ */ r.jsx("span", { className: "legend-dot", style: { background: H } }),
      /* @__PURE__ */ r.jsx("span", { children: E }),
      /* @__PURE__ */ r.jsx("b", { children: St(X / T) })
    ] }, E)),
    sentimentFoot: M.description,
    aspectList: Su.map((E) => /* @__PURE__ */ r.jsxs("button", { type: "button", className: `aspect-item ${E.key === q ? "selected" : ""}`, onClick: () => G(E.key), title: `${E.name}: ${uA(E.mentioned)} ulasan`, children: [
      /* @__PURE__ */ r.jsx("span", { className: "aspect-name", children: E.name }),
      /* @__PURE__ */ r.jsx("span", { className: "aspect-bar", children: /* @__PURE__ */ r.jsx("span", { className: "aspect-fill", style: { display: "block", width: (E.mentioned / b0.clean_reviews * 100).toFixed(2) + "%", maxWidth: "100%" } }) }),
      /* @__PURE__ */ r.jsx("span", { className: "aspect-value", children: St(E.mentioned / b0.clean_reviews) })
    ] }, E.key)),
    aspectFoot: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("b", { children: w.name }),
      " dibahas pada ",
      uA(w.mentioned),
      " dari ",
      uA(b0.clean_reviews),
      " ulasan (",
      St(w.mentioned / b0.clean_reviews),
      ")."
    ] }),
    appList: ra.map((E) => /* @__PURE__ */ r.jsxs("div", { className: `app-item ${E.group === "ood" ? "ood" : ""}`, title: `${E.name}: ${uA(E.count)} ulasan bersih`, children: [
      /* @__PURE__ */ r.jsxs("div", { className: "app-info", children: [
        /* @__PURE__ */ r.jsx("span", { className: "app-name", children: E.name }),
        /* @__PURE__ */ r.jsx("span", { className: "app-count", children: uA(E.count) })
      ] }),
      /* @__PURE__ */ r.jsx("div", { className: "app-progress", children: /* @__PURE__ */ r.jsx("div", { className: "app-progress-fill", style: { width: (E.count / 8430 * 100).toFixed(1) + "%" } }) })
    ] }, E.name)),
    rankingRows: ua.map((E, X) => /* @__PURE__ */ r.jsxs("div", { className: "ranking-row", title: `${E.name} | ${E.mode} | Presisi ${Wa(E.stats.presisi)} | Recall ${Wa(E.stats.recall)}`, children: [
      /* @__PURE__ */ r.jsx("span", { className: "rank-index", children: String(X + 1).padStart(2, "0") }),
      /* @__PURE__ */ r.jsx("span", { className: "rank-model", children: E.name.replaceAll(" | ", " · ") }),
      /* @__PURE__ */ r.jsxs("span", { className: "phase-tag", children: [
        "Fase ",
        E.phase
      ] }),
      /* @__PURE__ */ r.jsx("span", { className: "f1-track", children: /* @__PURE__ */ r.jsx("span", { className: "f1-fill", style: { display: "block", width: (E.stats.F1_pasangan * 100).toFixed(2) + "%" } }) }),
      /* @__PURE__ */ r.jsx("span", { className: "f1-num", children: Wa(E.stats.F1_pasangan) })
    ] }, E.id)),
    rankFirst: `F1 terbaik: ${Wa(ua[0].stats.F1_pasangan)}`
  }, W = {
    overview: { hidden: !F },
    sourceModel: { className: _ === "model" ? "active" : "", "aria-pressed": _ === "model", onClick: () => D("model") },
    sourceManual: { className: _ === "manual" ? "active" : "", "aria-pressed": _ === "manual", onClick: () => D("manual") },
    sentimentDonut: { style: { background: `conic-gradient(#f2663d 0 ${h}%,#b8a18a ${h}% ${h + R}%,#566977 ${h + R}% 100%)` }, "aria-label": `Negatif ${St(M.neg / T)}, netral ${St(M.neu / T)}, positif ${St(M.pos / T)}` },
    downloadReport: { onClick: () => at(`finsight_top5_${z}.csv`, [["model", "fase", "mode", "F1_pasangan", "presisi", "recall"], ...ua.map((E) => [E.name, E.phase, E.mode, E.stats.F1_pasangan, E.stats.presisi, E.stats.recall])]) }
  }, la = (E, X) => {
    const H = E.props?.["data-app-filter"];
    H && (X.className = `filter-pill ${o === H ? "active" : ""}`, X["aria-pressed"] = o === H, X.onClick = () => j(H));
    const ga = E.props?.["data-model-split"];
    return ga && (X.className = z === ga ? "active" : "", X["aria-pressed"] = z === ga, X.onClick = () => Z(ga)), X;
  };
  return /* @__PURE__ */ r.jsx(MA, { tree: J8, slots: x, attributes: W, decorate: la });
}
const n4 = "main", i4 = { className: "main-content view-page", id: "prediction", hidden: !0 }, s4 = [{ tag: "section", props: { className: "hero" }, children: [{ tag: "div", props: {}, children: [{ tag: "div", props: { className: "eyebrow" }, children: ["Workspace / Prediction"] }, { tag: "h1", props: {}, children: ["Analisis Ulasan"] }, { tag: "p", props: {}, children: ["Kenali aspek dan polaritas sentimen dari sebuah ulasan aplikasi keuangan."] }] }, { tag: "span", props: { className: "pill" }, children: [{ tag: "i", props: {}, children: [] }, "Inferensi menggunakan backend Python"] }] }, { tag: "section", props: { className: "mod-grid a35" }, children: [{ tag: "article", props: { className: "panel stack" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Input Analisis"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Tulis ulasan, kemudian pilih konfigurasi model penelitian."] }] }, { tag: "span", props: { className: "subtle-icon" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-spark" }, children: [] }] }] }] }, { tag: "div", props: { className: "row-fields" }, children: [{ tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "livePhase" }, children: ["Fase eksperimen"] }, { tag: "select", props: { id: "livePhase" }, children: [{ tag: "option", props: { value: "B" }, children: ["Fase B — semi-supervised"] }, { tag: "option", props: { value: "A" }, children: ["Fase A — gold label"] }] }] }, { tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "liveModel" }, children: ["Konfigurasi model"] }, { tag: "select", props: { id: "liveModel" }, children: [] }] }] }, { tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "liveText" }, children: ["Teks ulasan"] }, { tag: "textarea", props: { id: "liveText", maxLength: 5e3, placeholder: "Contoh: Transfer sering gagal dan saldo saya terlambat masuk, padahal aplikasi mudah digunakan." }, children: [] }, { tag: "div", props: { style: { display: "flex", justifyContent: "space-between", gap: "12px" } }, children: [{ tag: "span", props: { className: "field-help" }, children: ["Masukkan teks ulasan berbahasa Indonesia."] }, { tag: "span", props: { className: "field-help", id: "liveCount" }, children: ["0 / 5.000"] }] }] }, { tag: "div", props: { className: "actions" }, children: [{ tag: "button", props: { className: "button-primary orange", id: "liveSubmit" }, children: [{ tag: "svg", props: { className: "icon small" }, children: [{ tag: "use", props: { href: "#ic-spark" }, children: [] }] }, "Analisis ulasan"] }, { tag: "button", props: { className: "button-quiet", id: "liveSample" }, children: ["Isi contoh ulasan"] }, { tag: "button", props: { className: "text-button", id: "liveReset" }, children: ["Bersihkan"] }] }, { tag: "div", props: { className: "status-note" }, children: [{ tag: "svg", props: { className: "icon small" }, children: [{ tag: "use", props: { href: "#ic-info" }, children: [] }] }, { tag: "div", props: {}, children: [{ tag: "strong", props: {}, children: ["Kesiapan inferensi."] }, " Prediksi diproses oleh backend Streamlit. Akses artefak model membutuhkan konfigurasi Hugging Face yang valid."] }] }] }, { tag: "article", props: { className: "panel stack" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Hasil Analisis"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Enam aspek, empat kemungkinan kelas per aspek."] }] }, { tag: "span", props: { className: "pill" }, children: [{ tag: "i", props: {}, children: [] }, "Inferensi menggunakan backend Python"] }] }, { tag: "div", props: { id: "liveStatus", className: "result-empty" }, children: [{ tag: "div", props: { className: "empty-icon" }, children: [{ tag: "svg", props: { className: "icon large" }, children: [{ tag: "use", props: { href: "#ic-chart" }, children: [] }] }] }, { tag: "strong", props: {}, children: ["Belum ada prediksi"] }, { tag: "p", props: {}, children: ["Pilih model dan masukkan ulasan untuk menampilkan probabilitas pada enam aspek."] }] }, { tag: "div", props: { className: "aspects-mini", id: "liveAspectCards" }, children: [] }, { tag: "div", props: { className: "panel-foot" }, children: ["Output model yang asli berbentuk probabilitas untuk 6 aspek × 4 kelas: Tidak dibahas, Negatif, Netral, Positif."] }] }] }, { tag: "section", props: { className: "mod-grid a23" }, children: [{ tag: "article", props: { className: "panel" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Cara Membaca Prediksi"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Satu ulasan dapat membahas lebih dari satu aspek."] }] }] }, { tag: "div", props: { className: "definition" }, children: [{ tag: "div", props: {}, children: [{ tag: "strong", props: {}, children: ["Tidak dibahas"] }, { tag: "span", props: {}, children: ["Aspek tidak teridentifikasi pada ulasan."] }] }, { tag: "div", props: {}, children: [{ tag: "strong", props: {}, children: ["Negatif"] }, { tag: "span", props: {}, children: ["Keluhan atau pengalaman yang kurang memuaskan."] }] }, { tag: "div", props: {}, children: [{ tag: "strong", props: {}, children: ["Netral"] }, { tag: "span", props: {}, children: ["Pernyataan tanpa polaritas kuat."] }] }, { tag: "div", props: {}, children: [{ tag: "strong", props: {}, children: ["Positif"] }, { tag: "span", props: {}, children: ["Pujian atau pengalaman yang memuaskan."] }] }] }] }, { tag: "article", props: { className: "panel" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Aspek yang Dianalisis"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Label standar sesuai registry model FinSight."] }] }] }, { tag: "div", props: { className: "aspects-mini", id: "predictionAspectKey", style: { marginTop: "18px" } }, children: [] }, { tag: "div", props: { className: "panel-foot" }, children: ["Probabilitas bukan ukuran kepastian mutlak. Interpretasi tetap perlu mengacu pada evaluasi model."] }] }] }, { tag: "footer", props: { className: "footer page-footer" }, children: [{ tag: "span", props: {}, children: ["FinSight · Prediction Workspace"] }, { tag: "span", props: {}, children: ["Prediksi asli dijalankan melalui model terdaftar dan backend Python."] }] }], r4 = {
  tag: n4,
  props: i4,
  children: s4
}, u4 = "".replace(/\/$/, "");
async function Bs(F, _ = {}) {
  let D;
  try {
    D = await fetch(`${u4}${F}`, { cache: "no-store", ..._ });
  } catch {
    throw new Error(
      "Backend tidak dapat dihubungi. Periksa alamat API dan status server."
    );
  }
  const o = await D.json().catch(() => null);
  if (!D.ok) {
    let j = o?.detail;
    throw Array.isArray(j) && (j = j.map((q) => q.msg).join("; ")), new Error(j || `Permintaan gagal (HTTP ${D.status}).`);
  }
  return o;
}
const o4 = () => Bs("/api/models"), d4 = (F, _) => Bs("/api/predict", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ model_id: F, text: _ })
}), p4 = (F, _) => Bs("/api/predict/batch", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ model_id: F, texts: _ })
}), zu = K.createContext(null), Os = () => K.useContext(zu);
function Du(F) {
  const _ = Os(), [D, o] = K.useState({ status: "loading", ids: null, maxBatch: 500, error: "" });
  return K.useEffect(() => {
    if (!F || _) return;
    let j = !1;
    return o4().then((q) => {
      j || o({ status: "ready", ids: new Set(q.models.map((G) => G.model_id)), maxBatch: q.max_batch ?? 500, error: "" });
    }).catch((q) => {
      j || o({ status: "error", ids: /* @__PURE__ */ new Set(), maxBatch: 500, error: q.message });
    }), () => {
      j = !0;
    };
  }, [F, _]), _ ? { status: "ready", ids: new Set(_.models.map((j) => j.model_id)), maxBatch: _.maxBatch, accessConfigured: _.access, error: _.access ? "" : "Akses model belum diatur. Tambahkan HF_TOKEN pada Streamlit Secrets atau FINSIGHT_MODEL_DIR untuk penggunaan lokal." } : D;
}
const c4 = "Saya sudah transfer tapi saldo tidak masuk. Aplikasinya sering error saat login, padahal biasanya lancar.";
function f4({ active: F, notify: _ }) {
  const [D, o] = K.useState("B"), [j, q] = K.useState(""), [G, z] = K.useState(""), [Z, M] = K.useState(null), [T, h] = K.useState(!1), [R, ra] = K.useState(""), [ua, w] = K.useState(null), [x, W] = K.useState(!1), la = K.useRef(0), E = Os(), X = Du(F), H = Tu.filter((J) => J.phase === D && (X.ids === null || X.ids.has(J.id))), ga = H.find((J) => J.family === "lr" && J.mode === "tanpa") || H.find((J) => J.family === "lr") || H[0], B = H.some((J) => J.id === j) ? j : ga?.id;
  function $() {
    la.current += 1, M(null), ra(""), h(!1), w(null);
  }
  async function $a() {
    if (!G.trim()) {
      _("Isi teks ulasan terlebih dahulu.");
      return;
    }
    if (!B || X.status !== "ready" || E && !X.accessConfigured) {
      _(X.error || "Daftar model backend belum siap.");
      return;
    }
    if (T) return;
    const J = ++la.current;
    h(!0), M(null), ra("");
    try {
      const ba = await (E ? E.predictReview(B, G) : d4(B, G));
      la.current === J && (M(ba.result), _("Prediksi berhasil diproses oleh model ABSA."));
    } catch (ba) {
      la.current === J && (ra(ba.message), _(ba.message));
    } finally {
      la.current === J && h(!1);
    }
  }
  async function Da() {
    if (!(!E || !B)) {
      W(!0), w(null);
      try {
        const J = await E.checkAccess(B);
        w({ ok: !0, text: J.message || "Artefak model dapat diakses." });
      } catch (J) {
        w({ ok: !1, text: J.message });
      } finally {
        W(!1);
      }
    }
  }
  const xa = Nt.map((J, ba) => /* @__PURE__ */ r.jsxs("div", { className: "aspect-mini", children: [
    /* @__PURE__ */ r.jsx("span", { className: "num", children: String(ba + 1).padStart(2, "0") }),
    /* @__PURE__ */ r.jsx("span", { children: J })
  ] }, J)), Ea = {
    prediction: { hidden: !F },
    livePhase: { value: D, disabled: T, onChange: (J) => {
      $(), o(J.target.value), q("");
    } },
    liveModel: { value: B, disabled: T, onChange: (J) => {
      $(), q(J.target.value);
    } },
    liveText: { value: G, disabled: T, onChange: (J) => {
      $(), z(J.target.value);
    } },
    liveSubmit: { disabled: T || X.status !== "ready" || !B || !!E && !X.accessConfigured, onClick: $a },
    liveSample: { disabled: T, onClick: () => {
      $(), z(c4);
    } },
    liveReset: { disabled: T, onClick: () => {
      $(), z("");
    } },
    liveStatus: { className: Z ? "fs-prediction-result" : "result-empty", "aria-live": "polite" }
  }, fA = {
    liveModel: H.length ? H.map((J) => /* @__PURE__ */ r.jsxs("option", { value: J.id, children: [
      J.name,
      " · ",
      J.mode
    ] }, J.id)) : /* @__PURE__ */ r.jsx("option", { value: "", children: X.status === "loading" ? "Memeriksa model backend…" : "Model belum tersedia pada backend" }),
    liveCount: `${uA(G.length)} / 5.000`,
    liveAspectCards: xa,
    predictionAspectKey: xa,
    liveStatus: Z ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("div", { className: "fs-status-caption", children: [
        /* @__PURE__ */ r.jsx("strong", { children: "Hasil prediksi model" }),
        /* @__PURE__ */ r.jsx("span", { children: "6 aspek · 4 kelas" })
      ] }),
      Z.aspects.map((J, ba) => /* @__PURE__ */ r.jsxs("div", { className: "fs-aspect-row", children: [
        /* @__PURE__ */ r.jsxs("div", { className: "fs-aspect-label", children: [
          /* @__PURE__ */ r.jsx("span", { className: "fs-aspect-num", children: String(ba + 1).padStart(2, "0") }),
          /* @__PURE__ */ r.jsx("b", { children: J.name })
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: "fs-aspect-state", children: [
          /* @__PURE__ */ r.jsx("span", { className: `fs-class fs-class-${J.class_id}`, children: J.sentiment }),
          /* @__PURE__ */ r.jsxs("strong", { children: [
            (J.confidence * 100).toFixed(1),
            "%"
          ] })
        ] }),
        /* @__PURE__ */ r.jsx("div", { className: "fs-prob-bars", title: Us.map((p, C) => `${p}: ${(J.probabilities[C] * 100).toFixed(1)}%`).join(" • "), children: J.probabilities.map((p, C) => /* @__PURE__ */ r.jsx("span", { style: { width: `${p * 100}%` }, className: `fs-prob-${C}` }, C)) })
      ] }, J.key)),
      /* @__PURE__ */ r.jsxs("div", { className: "fs-normalized", children: [
        "Normalisasi: ",
        /* @__PURE__ */ r.jsx("code", { children: Z.normalized })
      ] }),
      /* @__PURE__ */ r.jsx("p", { className: "fs-disclaimer", children: "Probabilitas menunjukkan estimasi model, bukan jaminan kebenaran." })
    ] }) : T ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("div", { className: "fs-loading" }),
      /* @__PURE__ */ r.jsx("strong", { children: "Memproses ulasan" }),
      /* @__PURE__ */ r.jsx("p", { children: "Model sedang dimuat atau melakukan inferensi. Saat pertama kali digunakan, proses dapat lebih lama." })
    ] }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("div", { className: "empty-icon", children: /* @__PURE__ */ r.jsx("svg", { className: "icon large", children: /* @__PURE__ */ r.jsx("use", { href: R ? "#ic-info" : "#ic-chart" }) }) }),
      /* @__PURE__ */ r.jsx("strong", { children: R || X.error ? "Periksa koneksi model" : "Siap menerima ulasan" }),
      /* @__PURE__ */ r.jsx("p", { children: R || X.error || "Masukkan teks dan pilih model untuk menjalankan prediksi." }),
      E && /* @__PURE__ */ r.jsxs("div", { className: "fs-access-tool", children: [
        /* @__PURE__ */ r.jsx("button", { type: "button", className: "outline-button", disabled: x || !B, onClick: Da, children: x ? "Memeriksa akses…" : "Periksa akses model" }),
        ua && /* @__PURE__ */ r.jsx("span", { className: ua.ok ? "fs-access-ok" : "fs-access-error", role: "status", children: ua.text })
      ] })
    ] })
  };
  return /* @__PURE__ */ r.jsx(MA, { tree: r4, slots: fA, attributes: Ea });
}
const g4 = "main", m4 = { className: "main-content view-page", id: "batch", hidden: !0 }, F4 = [{ tag: "section", props: { className: "hero" }, children: [{ tag: "div", props: {}, children: [{ tag: "div", props: { className: "eyebrow" }, children: ["Workspace / Batch Prediction"] }, { tag: "h1", props: {}, children: ["Analisis Batch"] }, { tag: "p", props: {}, children: ["Alur unggah, verifikasi format, analisis, dan ekspor untuk sejumlah ulasan."] }] }, { tag: "span", props: { className: "pill" }, children: [{ tag: "i", props: {}, children: [] }, "Maks. 500 ulasan · 5 MB"] }] }, { tag: "div", props: { className: "flow-steps" }, children: [{ tag: "div", props: { className: "flow-step active" }, children: [{ tag: "span", props: { className: "num" }, children: ["01"] }, "Unggah CSV"] }, { tag: "div", props: { className: "flow-step", id: "stepMap" }, children: [{ tag: "span", props: { className: "num" }, children: ["02"] }, "Periksa kolom"] }, { tag: "div", props: { className: "flow-step", id: "stepAnalyze" }, children: [{ tag: "span", props: { className: "num" }, children: ["03"] }, "Prediksi"] }, { tag: "div", props: { className: "flow-step", id: "stepExport" }, children: [{ tag: "span", props: { className: "num" }, children: ["04"] }, "Ekspor"] }] }, { tag: "section", props: { className: "mod-grid a35" }, children: [{ tag: "article", props: { className: "panel stack" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Unggah Dataset"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["File tetap dibaca lokal di browser untuk tahap pratinjau."] }] }, { tag: "span", props: { className: "subtle-icon" }, children: [{ tag: "svg", props: { className: "icon" }, children: [{ tag: "use", props: { href: "#ic-download" }, children: [] }] }] }] }, { tag: "div", props: { className: "upload-zone", id: "uploadZone" }, children: [{ tag: "div", props: { className: "upload-icon" }, children: [{ tag: "svg", props: { className: "icon large" }, children: [{ tag: "use", props: { href: "#ic-file" }, children: [] }] }] }, { tag: "strong", props: {}, children: ["Seret CSV ke area ini"] }, { tag: "span", props: {}, children: ["atau pilih berkas dari perangkat Anda"] }, { tag: "button", props: { type: "button", className: "button-quiet", id: "browseCsv" }, children: ["Pilih file CSV"] }, { tag: "input", props: { type: "file", id: "batchFile", accept: ".csv,text/csv", hidden: !0 }, children: [] }] }, { tag: "div", props: { className: "actions" }, children: [{ tag: "button", props: { className: "text-button", id: "downloadCsvSample" }, children: ["Contoh CSV"] }, { tag: "button", props: { className: "text-button", id: "downloadGoldSample" }, children: ["Contoh CSV berlabel gold"] }] }, { tag: "div", props: { className: "status-note" }, children: [{ tag: "svg", props: { className: "icon small" }, children: [{ tag: "use", props: { href: "#ic-info" }, children: [] }] }, { tag: "div", props: {}, children: [{ tag: "strong", props: {}, children: ["Privasi."] }, " Berkas CSV dibaca di browser; saat prediksi dijalankan, hanya teks ulasan yang dipilih dikirim ke backend Streamlit untuk inferensi. Hindari memasukkan data pribadi atau informasi sensitif."] }] }] }, { tag: "article", props: { className: "panel stack" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Pengaturan Proses"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Format yang dipakai aplikasi FinSight asli."] }] }] }, { tag: "div", props: { className: "row-fields" }, children: [{ tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "batchPhase" }, children: ["Fase eksperimen"] }, { tag: "select", props: { id: "batchPhase" }, children: [{ tag: "option", props: { value: "B" }, children: ["Fase B"] }, { tag: "option", props: { value: "A" }, children: ["Fase A"] }] }] }, { tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "batchModel" }, children: ["Konfigurasi model"] }, { tag: "select", props: { id: "batchModel" }, children: [] }] }] }, { tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "batchTextColumn" }, children: ["Kolom teks ulasan"] }, { tag: "select", props: { id: "batchTextColumn", disabled: !0 }, children: [{ tag: "option", props: {}, children: ["Unggah file terlebih dahulu"] }] }] }, { tag: "div", props: { className: "mod-grid three", style: { margin: "6px 0 0" } }, children: [{ tag: "div", props: { className: "micro-kpi" }, children: [{ tag: "div", props: { className: "title" }, children: ["Baris valid"] }, { tag: "strong", props: { id: "batchCount" }, children: ["—"] }, { tag: "span", props: { className: "hint" }, children: ["Maksimal 500 baris"] }] }, { tag: "div", props: { className: "micro-kpi" }, children: [{ tag: "div", props: { className: "title" }, children: ["Kolom"] }, { tag: "strong", props: { id: "batchCols" }, children: ["—"] }, { tag: "span", props: { className: "hint" }, children: ["Deteksi otomatis"] }] }, { tag: "div", props: { className: "micro-kpi" }, children: [{ tag: "div", props: { className: "title" }, children: ["Gold label"] }, { tag: "strong", props: { id: "batchGold" }, children: ["—"] }, { tag: "span", props: { className: "hint" }, children: ["Enam kolom opsional"] }] }] }, { tag: "div", props: { className: "soft-divider" }, children: [] }, { tag: "button", props: { className: "button-primary orange", id: "batchSubmit" }, children: [{ tag: "svg", props: { className: "icon small" }, children: [{ tag: "use", props: { href: "#ic-arrow" }, children: [] }] }, "Proses batch"] }, { tag: "p", props: { className: "field-help", id: "batchStatus" }, children: ["Belum ada file yang dipilih."] }] }] }, { tag: "section", props: { className: "panel", id: "batchPreviewPanel" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Pratinjau Dataset"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Menampilkan hingga delapan baris awal CSV yang dipilih."] }] }, { tag: "span", props: { className: "pill", id: "batchFilename" }, children: ["Belum ada file"] }] }, { tag: "div", props: { id: "batchPreview", className: "result-empty" }, children: [{ tag: "div", props: { className: "empty-icon" }, children: [{ tag: "svg", props: { className: "icon large" }, children: [{ tag: "use", props: { href: "#ic-data" }, children: [] }] }] }, { tag: "strong", props: {}, children: ["Pratinjau belum tersedia"] }, { tag: "p", props: {}, children: ["Setelah Anda memilih file CSV, struktur kolom dan contoh datanya akan muncul di bagian ini."] }] }] }, { tag: "footer", props: { className: "footer page-footer" }, children: [{ tag: "span", props: {}, children: ["FinSight · Batch Workspace"] }, { tag: "span", props: {}, children: ["Prediksi batch menggunakan model yang dipilih melalui backend Streamlit."] }] }], b4 = {
  tag: g4,
  props: m4,
  children: F4
};
function v4(F) {
  const _ = F.replace(/^\uFEFF/, "");
  let D = [], o = [], j = "", q = !1;
  for (let G = 0; G < _.length; G++) {
    const z = _[G];
    q ? z === '"' && _[G + 1] === '"' ? (j += '"', G++) : z === '"' ? q = !1 : j += z : z === '"' ? q = !0 : z === "," ? (o.push(j), j = "") : z === `
` || z === "\r" ? (z === "\r" && _[G + 1] === `
` && G++, o.push(j), j = "", o.some((Z) => Z !== "") && D.push(o), o = []) : j += z;
  }
  if (q) throw Error("Tanda petik pada CSV tidak lengkap.");
  return (j !== "" || o.length) && (o.push(j), D.push(o)), D;
}
function h4(F, _, D) {
  const o = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
  for (let z = 0; z < F.length; z++) o[Number(F[z][D])][_[z].aspects[D].class_id] += 1;
  const j = F.length, q = o.reduce((z, Z, M) => z + Z[M], 0), G = Array.from({ length: 4 }, (z, Z) => {
    const M = o[Z][Z], T = o.reduce((R, ra, ua) => R + (ua === Z ? 0 : ra[Z]), 0), h = o[Z].reduce((R, ra, ua) => R + (ua === Z ? 0 : ra), 0);
    return 2 * M + T + h ? 2 * M / (2 * M + T + h) : 0;
  }).reduce((z, Z) => z + Z, 0) / 4;
  return { cm: o, accuracy: j ? q / j : 0, macroF1: G };
}
function k4({ active: F, notify: _ }) {
  const D = K.useRef(null), [o, j] = K.useState("B"), [q, G] = K.useState(""), [z, Z] = K.useState(null), [M, T] = K.useState(""), [h, R] = K.useState(!1), [ra, ua] = K.useState(""), [w, x] = K.useState(!1), [W, la] = K.useState(null), [E, X] = K.useState(0), H = K.useRef(0), ga = Os(), B = Du(F), $ = Tu.filter((V) => V.phase === o && (B.ids === null || B.ids.has(V.id))), $a = $.find((V) => V.family === "lr" && V.mode === "tanpa") || $.find((V) => V.family === "lr") || $[0], Da = $.some((V) => V.id === q) ? q : $a?.id;
  function xa() {
    H.current += 1, la(null), T(""), x(!1);
  }
  async function Ea(V) {
    if (V) {
      xa(), Z(null);
      try {
        if (!V.name.toLowerCase().endsWith(".csv")) throw Error("Gunakan file berformat CSV.");
        if (V.size > 5e6) throw Error("Ukuran file melebihi 5 MB.");
        const na = v4(await V.text());
        if (na.length < 2) throw Error("CSV harus memiliki header dan minimal satu baris data.");
        if (na.length > 501) throw Error("Maksimum 500 baris data.");
        if (na.some((N) => N.length !== na[0].length)) throw Error("Jumlah kolom tidak konsisten pada setiap baris.");
        const va = na[0].map((N) => N.trim());
        if (new Set(va).size !== va.length) throw Error("Header kolom duplikat tidak didukung.");
        const Sa = Se.filter((N) => va.includes(N));
        if (Sa.length !== 0 && Sa.length !== 6) throw Error("Semua enam kolom gold diperlukan untuk evaluasi.");
        if (Sa.length === 6 && na.slice(1).some((N) => Sa.some((I) => !["0", "1", "2", "3"].includes(N[va.indexOf(I)].trim())))) throw Error("Gold label harus bernilai 0, 1, 2, atau 3.");
        const c = va.filter((N) => !Se.includes(N));
        if (!c.length) throw Error("Tidak ada kolom teks yang bisa dipilih.");
        Z({ cols: va, rows: na, filename: V.name, gold: Sa.length === 6, candidates: c }), ua(c.includes("ulasan") ? "ulasan" : c[0]), _(`CSV berhasil diperiksa: ${na.length - 1} ulasan.`);
      } catch (na) {
        T(na.message), _(na.message);
      }
    }
  }
  async function fA() {
    if (w) return;
    if (!z) {
      _("Pilih CSV yang valid terlebih dahulu.");
      return;
    }
    if (B.status !== "ready" || !Da || ga && !B.accessConfigured) {
      _(B.error || "Daftar model backend belum siap.");
      return;
    }
    if (z.rows.length - 1 > B.maxBatch) {
      _(`Server ini membatasi batch hingga ${B.maxBatch} ulasan.`);
      return;
    }
    const V = z.cols.indexOf(ra), na = z.rows.slice(1).map((Sa) => Sa[V] || "");
    if (V < 0 || na.some((Sa) => !Sa.trim() || Sa.length > 5e3)) {
      _("Kolom ulasan berisi teks kosong atau lebih dari 5.000 karakter.");
      return;
    }
    const va = ++H.current;
    x(!0), la(null), T("");
    try {
      const Sa = await (ga ? ga.predictBatch(Da, na) : p4(Da, na));
      if (H.current !== va) return;
      if (Sa.results.length !== na.length) throw Error("Jumlah hasil prediksi tidak sesuai dengan CSV.");
      la(Sa.results), _(`${Sa.count} ulasan berhasil diprediksi.`);
    } catch (Sa) {
      H.current === va && (T(Sa.message), _(Sa.message));
    } finally {
      H.current === va && x(!1);
    }
  }
  const J = W && z ? [...z.rows.slice(1).map((V, na) => [
    ...V,
    ...W[na].aspects.map((va) => va.sentiment),
    ...W[na].aspects.map((va) => va.confidence)
  ])] : [], ba = z ? [...z.cols, ...Se.map((V) => `pred_${V}`), ...Se.map((V) => `prob_${V}`)] : [];
  function p() {
    J.length && at("finsight_predictions.csv", [ba, ...J]);
  }
  let C = null;
  if (z?.gold && W) {
    const V = z.rows.slice(1).map((na) => Se.map((va) => na[z.cols.indexOf(va)]));
    C = h4(V, W, E);
  }
  const Aa = {
    batch: { hidden: !F },
    stepMap: { className: `flow-step ${z ? "active" : ""}` },
    stepAnalyze: { className: `flow-step ${W ? "active" : ""}` },
    stepExport: { className: `flow-step ${W ? "active" : ""}` },
    uploadZone: { className: `upload-zone ${h ? "drag" : ""}`, onDragOver: (V) => {
      V.preventDefault(), R(!0);
    }, onDragLeave: () => R(!1), onDrop: (V) => {
      V.preventDefault(), R(!1), Ea(V.dataTransfer.files?.[0]);
    } },
    browseCsv: { disabled: w, onClick: () => D.current?.click() },
    batchFile: { ref: D, disabled: w, onChange: (V) => Ea(V.target.files?.[0]) },
    downloadCsvSample: { onClick: () => at("finsight_contoh.csv", [["ulasan"], ["Transfer gagal"], ["Login mudah"]]) },
    downloadGoldSample: { onClick: () => at("finsight_contoh_gold.csv", [["ulasan", ...Se], ["Saldo hilang dan transfer gagal", 0, 1, 1, 0, 0, 0], ["Login mudah dan cepat", 0, 0, 0, 0, 3, 0]]) },
    batchPhase: { value: o, disabled: w, onChange: (V) => {
      xa(), j(V.target.value), G("");
    } },
    batchModel: { value: Da, disabled: w, onChange: (V) => {
      xa(), G(V.target.value);
    } },
    batchTextColumn: { value: ra, disabled: !z || w, onChange: (V) => {
      xa(), ua(V.target.value);
    } },
    batchSubmit: { disabled: w || B.status !== "ready" || !Da || !!ga && !B.accessConfigured, onClick: fA },
    batchPreview: { className: z ? "table-wrap" : "result-empty" }
  }, Ta = {
    batchModel: $.length ? $.map((V) => /* @__PURE__ */ r.jsxs("option", { value: V.id, children: [
      V.name,
      " · ",
      V.mode
    ] }, V.id)) : /* @__PURE__ */ r.jsx("option", { value: "", children: B.status === "loading" ? "Memeriksa model backend…" : "Model belum tersedia pada backend" }),
    batchTextColumn: z ? z.candidates.map((V) => /* @__PURE__ */ r.jsx("option", { value: V, children: V }, V)) : /* @__PURE__ */ r.jsx("option", { value: "", children: "Unggah file terlebih dahulu" }),
    batchCount: z ? uA(z.rows.length - 1) : "—",
    batchCols: z ? String(z.cols.length).padStart(2, "0") : "—",
    batchGold: z ? z.gold ? "Ya" : "Tidak" : "—",
    batchFilename: z?.filename || "Belum ada file",
    batchStatus: M || B.error || (w ? "Memproses model. Jangan tutup halaman sampai permintaan selesai." : W ? `${W.length} ulasan sudah diproses oleh model ABSA. Unduh hasil di panel pratinjau.` : z ? `File valid untuk pratinjau: ${z.rows.length - 1} baris.` : "Belum ada file yang dipilih."),
    batchPreview: z ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      W && /* @__PURE__ */ r.jsxs("div", { className: "fs-batch-actions", children: [
        /* @__PURE__ */ r.jsxs("span", { children: [
          "Hasil prediksi · ",
          uA(W.length),
          " ulasan"
        ] }),
        /* @__PURE__ */ r.jsx("button", { className: "button-primary orange", onClick: p, children: "Unduh hasil CSV" })
      ] }),
      /* @__PURE__ */ r.jsxs("table", { className: "data-table", children: [
        /* @__PURE__ */ r.jsx("thead", { children: /* @__PURE__ */ r.jsx("tr", { children: (W ? ba : z.cols).map((V) => /* @__PURE__ */ r.jsx("th", { children: V }, V)) }) }),
        /* @__PURE__ */ r.jsx("tbody", { children: (W ? J : z.rows.slice(1)).slice(0, 8).map((V, na) => /* @__PURE__ */ r.jsx("tr", { children: V.map((va, Sa) => /* @__PURE__ */ r.jsx("td", { children: String(va).length > 140 ? String(va).slice(0, 140) + "…" : String(va) }, Sa)) }, na)) })
      ] }),
      w && /* @__PURE__ */ r.jsx("p", { className: "fs-caption", children: "Sedang menjalankan inferensi; model bisa perlu diunduh terlebih dahulu." }),
      C && /* @__PURE__ */ r.jsxs("section", { className: "fs-batch-eval", children: [
        /* @__PURE__ */ r.jsxs("div", { className: "fs-status-caption", children: [
          /* @__PURE__ */ r.jsx("strong", { children: "Evaluasi batch berlabel" }),
          /* @__PURE__ */ r.jsx("span", { children: "CSV yang baru diproses" })
        ] }),
        /* @__PURE__ */ r.jsx("label", { htmlFor: "batchEvalAspect", children: "Aspek evaluasi" }),
        /* @__PURE__ */ r.jsx("select", { id: "batchEvalAspect", value: E, onChange: (V) => X(Number(V.target.value)), children: Nt.map((V, na) => /* @__PURE__ */ r.jsx("option", { value: na, children: V }, na)) }),
        /* @__PURE__ */ r.jsxs("p", { children: [
          "Akurasi: ",
          (C.accuracy * 100).toFixed(1),
          "% · Macro F1: ",
          C.macroF1.toFixed(3)
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: "fs-matrix", children: [
          /* @__PURE__ */ r.jsx("div", {}),
          /* @__PURE__ */ r.jsx(r.Fragment, { children: Us.map((V) => /* @__PURE__ */ r.jsx("b", { children: V }, V)) }),
          C.cm.map((V, na) => /* @__PURE__ */ r.jsxs(Cs.Fragment, { children: [
            /* @__PURE__ */ r.jsx("b", { children: Us[na] }),
            V.map((va, Sa) => /* @__PURE__ */ r.jsx("span", { className: na === Sa ? "correct" : "", children: va }, Sa))
          ] }, na))
        ] }),
        /* @__PURE__ */ r.jsx("p", { className: "fs-disclaimer", children: "Baris = gold label, kolom = prediksi. Ini evaluasi batch yang diunggah, bukan hasil Test ID/OOD penelitian." })
      ] })
    ] }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("div", { className: "empty-icon", children: /* @__PURE__ */ r.jsx("svg", { className: "icon large", children: /* @__PURE__ */ r.jsx("use", { href: "#ic-file" }) }) }),
      /* @__PURE__ */ r.jsx("strong", { children: M ? "File tidak valid" : "Belum ada pratinjau" }),
      /* @__PURE__ */ r.jsx("p", { children: M || "Unggah file CSV untuk menampilkan contoh data di sini." })
    ] })
  };
  return /* @__PURE__ */ r.jsx(MA, { tree: b4, slots: Ta, attributes: Aa });
}
const _4 = "main", y4 = { className: "main-content view-page", id: "evaluation", hidden: !0 }, S4 = [{ tag: "section", props: { className: "hero" }, children: [{ tag: "div", props: {}, children: [{ tag: "div", props: { className: "eyebrow" }, children: ["Research / Evaluation"] }, { tag: "h1", props: {}, children: ["Evaluasi Model"] }, { tag: "p", props: {}, children: ["Bandingkan performa 44 konfigurasi penelitian pada In-Domain dan Out-of-Domain."] }] }, { tag: "span", props: { className: "pill" }, children: [{ tag: "i", props: {}, children: [] }, "Data evaluasi · Multi-seed"] }] }, { tag: "section", props: { className: "mod-grid four" }, children: [{ tag: "div", props: { className: "micro-kpi" }, children: [{ tag: "div", props: { className: "title" }, children: ["Konfigurasi tersedia"] }, { tag: "strong", props: {}, children: ["44"] }, { tag: "span", props: { className: "hint" }, children: ["Fase A dan B"] }] }, { tag: "div", props: { className: "micro-kpi" }, children: [{ tag: "div", props: { className: "title" }, children: ["F1 terbaik · ID"] }, { tag: "strong", props: { id: "bestID" }, children: ["—"] }, { tag: "span", props: { className: "hint" }, children: ["F1 pasangan"] }] }, { tag: "div", props: { className: "micro-kpi" }, children: [{ tag: "div", props: { className: "title" }, children: ["F1 terbaik · OOD"] }, { tag: "strong", props: { id: "bestOOD" }, children: ["—"] }, { tag: "span", props: { className: "hint" }, children: ["F1 pasangan"] }] }, { tag: "div", props: { className: "micro-kpi" }, children: [{ tag: "div", props: { className: "title" }, children: ["Pembagian pengujian"] }, { tag: "strong", props: {}, children: ["02"] }, { tag: "span", props: { className: "hint" }, children: ["ID / OOD"] }] }] }, { tag: "section", props: { className: "panel", style: { marginBottom: "14px" } }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Filter Evaluasi"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Rerata F1/precision/recall pada tiap konfigurasi dan split, dari folder penelitian."] }] }] }, { tag: "div", props: { className: "row-fields", style: { gridTemplateColumns: "repeat(4,minmax(0,1fr))", marginTop: "18px" }, id: "evalFilters" }, children: [{ tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "evalSplit" }, children: ["Jenis pengujian"] }, { tag: "select", props: { id: "evalSplit" }, children: [{ tag: "option", props: { value: "test_ood" }, children: ["Out-of-Domain"] }, { tag: "option", props: { value: "test_id" }, children: ["In-Domain"] }] }] }, { tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "evalPhase" }, children: ["Fase"] }, { tag: "select", props: { id: "evalPhase" }, children: [{ tag: "option", props: { value: "all" }, children: ["Semua fase"] }, { tag: "option", props: { value: "A" }, children: ["Fase A"] }, { tag: "option", props: { value: "B" }, children: ["Fase B"] }] }] }, { tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "evalMetric" }, children: ["Metrik"] }, { tag: "select", props: { id: "evalMetric" }, children: [{ tag: "option", props: { value: "F1_pasangan" }, children: ["F1 pasangan"] }, { tag: "option", props: { value: "presisi" }, children: ["Presisi"] }, { tag: "option", props: { value: "recall" }, children: ["Recall"] }, { tag: "option", props: { value: "F1_deteksi" }, children: ["F1 deteksi"] }, { tag: "option", props: { value: "F1_sentimen" }, children: ["F1 sentimen"] }, { tag: "option", props: { value: "akurasi" }, children: ["Akurasi"] }] }] }, { tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "evalSearch" }, children: ["Cari konfigurasi"] }, { tag: "input", props: { id: "evalSearch", type: "search", placeholder: "Nama model / metode…" }, children: [] }] }] }] }, { tag: "section", props: { className: "mod-grid a35" }, children: [{ tag: "article", props: { className: "panel" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Peringkat Performa"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Sepuluh konfigurasi dengan skor tertinggi."] }] }] }, { tag: "div", props: { id: "evalChart", style: { marginTop: "14px" } }, children: [] }, { tag: "div", props: { className: "chart-note" }, children: ["Skor ditampilkan pada skala 0–1. F1 pasangan mengukur kecocokan aspek sekaligus polaritas."] }] }, { tag: "article", props: { className: "panel" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Detail Eksperimen"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Seluruh konfigurasi sesuai filter aktif."] }] }, { tag: "button", props: { className: "outline-button", id: "downloadEval" }, children: [{ tag: "svg", props: { className: "icon tiny" }, children: [{ tag: "use", props: { href: "#ic-download" }, children: [] }] }, "CSV"] }] }, { tag: "div", props: { className: "table-wrap" }, children: [{ tag: "table", props: { className: "data-table" }, children: [{ tag: "thead", props: {}, children: [{ tag: "tr", props: {}, children: [{ tag: "th", props: {}, children: ["Konfigurasi"] }, { tag: "th", props: {}, children: ["Fase"] }, { tag: "th", props: {}, children: ["Mode"] }, { tag: "th", props: {}, children: ["F1 pasangan"] }, { tag: "th", props: {}, children: ["Presisi"] }, { tag: "th", props: {}, children: ["Recall"] }] }] }, { tag: "tbody", props: { id: "evalRows" }, children: [] }] }] }, { tag: "div", props: { className: "table-toolbar" }, children: [{ tag: "p", props: { id: "evalCount" }, children: ["—"] }, { tag: "button", props: { className: "button-quiet", id: "evalMore" }, children: ["Lihat lebih banyak"] }] }] }] }, { tag: "section", props: { className: "panel", style: { marginTop: "14px" } }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Hasil Per Run"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Rincian eksperimen multi-seed dan ekspor seluruh hasil."] }] }] }, { tag: "div", props: { id: "runArchive" }, children: [] }] }, { tag: "section", props: { className: "panel", style: { marginTop: "14px" } }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Confusion Matrix · 6 Aspek"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Hasil evaluasi IndoBERT mean-pool + EDA lengkap, sesuai berkas Drive 3."] }] }] }, { tag: "div", props: { className: "field", style: { maxWidth: "260px", margin: "16px 0" } }, children: [{ tag: "label", props: { htmlFor: "cmSplit" }, children: ["Jenis pengujian"] }, { tag: "select", props: { id: "cmSplit" }, children: [{ tag: "option", props: { value: "test_id" }, children: ["In-Domain · 184 ulasan"] }, { tag: "option", props: { value: "test_ood" }, children: ["Out-of-Domain · 125 ulasan"] }] }] }, { tag: "div", props: { id: "cmReport" }, children: [] }] }, { tag: "section", props: { className: "panel", style: { marginTop: "14px" } }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Classification Report · Hasil Penelitian"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Laporan per aspek yang tersedia di hasil_final, bukan estimasi dari metrik ringkasan."] }] }] }, { tag: "div", props: { id: "researchReport" }, children: [] }] }, { tag: "footer", props: { className: "footer page-footer" }, children: [{ tag: "span", props: {}, children: ["FinSight · Model Evaluation"] }, { tag: "span", props: {}, children: ["Hasil evaluasi diperoleh dari rekap penelitian; matriks berasal dari eksperimen yang ditentukan."] }] }], N4 = {
  tag: _4,
  props: y4,
  children: S4
}, T4 = "data:image/png;base64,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+obh1q1blTt3bvPn6empatWqadOmTZKkdu3aqW/fvgnGkFHVqVNHderUsetev359eXh4SJLat2+vYsWK2ZWx7i93797V0aNHbfpZvxU6YMAAubu7xzntNm3ayNvbW1euXNGuXbsSHbOrq6v5vayEzge1a9dWgwYN7Lp7eHiYsSfnXBRbco859+7dk6enpwYPHhzneN977z15eHgoMjLS/CacNd6DBw+aZVxdXe2GbdmypWrUqCFJmjt3bvJnLg1FRkY+cJ+8e/duiqcTuw577do1u/7W7bRdu3bKkiWL2d1isej555+3KZOarON87rnnVKBAgTjL5M+f39x+4zvvJGcb//nnnxUdHa0sWbLojTfeiHO877//fuJmRNLff/+tWrVq6cCBA6pdu7Y2bdr0wO+WxyWx+3Vy9rnEOHfunCQpR44ciSo/f/5885yQK1cuZc6cWQ0aNND+/fslSf369VObNm2SFEN66N+/vxl3QECAvLy81L17d924cUPu7u6aNWuW8uTJkyrTetD+l9q+/PJLvf/++/Ly8pJhGNqzZ4++/PJLvfjiiypfvrxy586tAQMGpPj7x6nlueee07x588z95eTJk/r+++/1+uuvq3bt2vLz81PHjh1T9Vuo1nWS0PrInj27pJjvs2ZUKaljWK81MvL8STHH7r///ltSzPnexcX+dvZLL72kfPnypXdoAPDQI0EIAOnk+PHj5sVH48aN4y3XpEkTSTFJyePHj8dZ5rHHHouzu5ubm3khnx4XnrEVLVpUpUqVUmRkpB577DGNHTtWf/75p6KiopI1vodpeVlvPN4vV65ckmIuPosUKZJgmevXr8fZ/6+//lKfPn1UoUIFeXt7y8XFxfwAfJ8+fSRJZ86cSXbsVrVr107xOFq1amUmBfr06aNTp04pT548mjFjRorHHRQUFO9H7+vWrSs3NzdJ0s6dO83uW7ZskSQdPHjQJplx/2/kyJGSYm5ExKVYsWLKmTNniudh2bJl6tChg4oUKSIvLy9zPVosFjN5dP+6fPLJJ2WxWPTLL7+oefPmmjt3rnnTLjEcudwiIyPVtWtXjRs3TlmzZtXy5cvVuXPnRMeelpJ6TIiIiDBvrjZs2DDe8cbXLzWPZ926dTOTqIZhKDo6WlevXtUvv/yinDlz6rPPPlPt2rV1+fLleKcTGBhoM464fsOHD493+PuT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q7F161a74dLyvkPbtm2NTJkyGZcuXbIpGx0dbVy9etX8+/bt23ZlDMMw5syZY0gyZs6cadO9fv365v2TqKgoo2fPnoYkY/DgwTbllixZYkgyJk6caDfu2PfSDCPm3uH9yw5A/GhiFECi/Pbbb9q7d6+6deumAQMGxFlm6dKlOnv2rNmMUWzW5gF++ukns5u/v7+8vb3txmP9Pt369evjnM5HH30kF5f/H77at28vSapWrZqaNm1qds+dO7fq1KmjQ4cO6d69ezbd73/7zDpdwzBsmp60ypo1q13b7127dpUkm+/FuLi42M27JNWtW1dly5aNd56GDBli82ZhnTp1VLhw4UR9i2bTpk06deqUOnfurNKlS5vdvby89O6778Y5TOHChe265cyZU08//bS2bNmiiIgIu/5dunSxeZvR19dXrVq10r///qtbt249ME6rZcuWafjw4Ro+fLhefvlllSlTRhcuXNCTTz6poKAg7dy5Uzt37tRrr71m95R63759lTNnTpvtyKphw4Zq0aKF+beHh4c6dOig0NBQHTlyJFGxlSlTRp06dTL/dnFx0YgRIyTFPKWXXGm5zQEAkJry5s0rSbpy5YrZLTAw0O7N9SxZsqhr1646fvx4nE1uJ/a8nNz6YGxLlizR7du39eqrr5pP0UsxzZj3798/zmHiqguVLFlSDRo0iHea/fr1U6FChWzGUadOnUSfl7/++ms1adJE+/fv12uvvaby5cvL19dXTz31lJYuXWpXPjnLPbYffvhBkjRs2DC5uf2/8aD69evb1JmtZs+eLYvFojFjxthMt3nz5mrQoIH++OOPRNepAABA2mjXrp0ef/xxu+5pfd/B3d1d7u7uNt0sFov8/f3Nv728vJQjRw676XTs2FE+Pj7x1rEiIyPVuXNnffPNNxozZky8n7PJkiWLXbe4WukCkHg0MQogUSpVqqSTJ09q9uzZeuqpp8ykXGx//PGHpJimouL6kHLmzJl1+PBhm24rV67UxIkTtXPnTl27ds2mXfS42jz39/dXvnz5bLpZbwRVqFDBrnzu3LkVHR2tixcv2gw3Z84cTZs2TX/99Zdu3rxp853CuKZbvHhxu4qI9QbajRs3bLofOnRIH3zwgTZs2KALFy7YfGunRIkSduOWpIoVK9p1y5s3b6K+N7d3715JMpt0iC2ub9xYY/7oo4/0yy+/6Pjx43bf+Ll69ary5MmTqBit48uWLdsDY5Wk5cuXm9/OyZIli0qWLKlBgwbp9ddfl/T/7ejff/+Ncztyc3Oz244SE19ixFXJrlatmtzc3MzlnFxpuc0BAJDaYieIwsLCNH78eP300086evSoQkNDbcqeP3/eJnEmJe28nNT64P2SUxc6e/asPvjgA61evVqnT5+2eTgqU6ZMcQ4T3zxt2LDhgTFKMQ9jrV69Wvv379fKlSu1Y8cObdy40awbDRo0SB9//LFZPjnLPba9e/fKYrGoZs2adv1q166tVatW2ZXPnTu3ihUrZle+fv36Wr9+vf76669467MAACDtJfQZmrS67/DMM89o0aJFKl++vJ577jk1atRItWvXjjNht337dn388cf6/fffdfnyZZsH9uOr1z399NNavny5Jk+erD59+tj1r1evnnLmzKk+ffrot99+U/PmzRUUFKQCBQrEuywAJA4JQgCJUrJkSX399ddq3LixOnfuLHd3d7Vu3dqmjPWDw998802844l9Y2POnDl67rnnlDNnTjVr1kz58uUzn3YaMWKEwsPD7YaPKwnl6ur6wH6xk3Qffvih3n33XQUGBqpt27bKnTu3MmXKpBs3bmjixIlxTjeuJ9utT2JbP5gsxSQHa9SoocjISDVt2lTFihWTl5eX+SHpuMad0Phjjzs+ISEhkhTnU1o5c+a06xYeHq569epp//79qlOnjpo0aSIfHx+5uLgoODhYGzZsSNEyeJApU6aYbwXExbodLViwQAsWLEj0eFMjvriWoYuLi7Jnz24u5+RIy20OAIDUZL1xkz17drNb69attXr1alWtWlXdunWTv7+/XF1d9eeff2rJkiUpOo8lpz54v6TWha5cuaIaNWro4sWLaty4sVq1aqWsWbPKxcVFixcv1l9//RXndOKbp9gJzcQoV66cypUrJ0kyDEPLly9Xly5dNG7cOD333HNmIjI5yz22kJAQ+fj4xJnwjGu5hISEKDAwMM5x5cqVyywDAAAcJ65zuJS29x06deokFxcXffbZZ/r44481duxYeXp6qlOnTho/frx8fX0lSRs2bFCTJk2UOXNmNWvWTIUKFVLmzJklSRMmTIi37rJlyxb5+PioQYMGcfb39fXV1q1b9e6772rp0qVmC0/Vq1fX+PHjVadOnXiWFoAHIUEIINGqVaumlStX6okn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yd3/7kE+h+revbssFov279+f7PtWqFBBmTJl0rVr1yTd/oylf//+KleunDUbPPXUUxo7dux9f6YhSYZhaPz48SpcuLA8PT1VtGhRff7558lu+6CfqyXljuPHj2vkyJEKCgqSh4eHSpUqdd957kEkNwaP87Oouz//CwwMtGbpoKAg62eYdzeVAUfHFYSAk+vcubPGjRunmTNn6oUXXrBZl5CQoLlz58rHx0etW7eWJK1fv15NmjSRxWJRixYtlCtXLm3dulXh4eH67bfftGTJErsPHubNm6f169erRYsWqlevnnLlypVsLV26dFGZMmU0fvx4lS5dWi1atJB0O4A9iLffflvjxo3T66+/rs8++8z6AU6vXr1UvXp1NW3aVJkzZ9aRI0c0e/ZsrV69Wnv27JG/v7+k2wGpQYMG2r17txo1aqSWLVvq+vXrOnTokCZNmqSPPvrogepJsnv3boWGhiouLk7t27dX7ty5tWzZMtWrV0+3bt2y2/6zzz7Ttm3bVK1aNbVs2VIxMTFavHixnnnmGc2dO1ft27e3e862bds0evRoNW7cWK+++qrWrFmjsWPHyjAMjR079qHqvlvS+J45c0Y1atTQsWPH1LhxY7Vq1UoRERGaMWOG1qxZox07dih79uw2zz1+/Lhq1qypGjVqqEePHlqxYoXGjRsni8WiHDly6JNPPtGzzz6rmjVravbs2Wrbtq3279+f7Flgbdu21dGjR/Xiiy8qOjpa8+bNU926dbV27VpVrVr1nvuwevVqNW3aVG5ubmrfvr38/f21ZMkS9e7dW7t27frPD0w3bNigZs2aKXfu3Fq1apXy58//n1+3DRs2aMSIEWrcuLFef/11ubu7S7r9YeuoUaNUt25dVa5cWa6urtq+fbuGDRumnTt3aunSpXavdevWLdWvX19xcXF64YUX9M8//+i7776zNgmTuxoYAODclixZoujoaPXu3Vu+vr5q1qyZvvvuOx09elSFChX6z+endOzr16+fxo0bp7Jly+rll1+Wq6urIiIi9MMPP6hnz57WaZ6uX7+u2rVra/v27QoNDVXjxo117tw5ffvtt1q9erW2bNliPd7v2LFDoaGhypQpk1q0aKGcOXPqzJkz2rp1q5YsWaJmzZr9Z72dO3fWvHnzVLJkSXXo0EHnzp1T586dVadOHbtt//rrLw0cOFC1atVS69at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aG7p0KGDLl26pDFjxti8zvjx4+1mrAAAAA/m8uXL1sxUvXr1e277IJ9DJXFxcVGXLl20e/dujR49WlmyZLG7zU327Nnl6empLVu22GSqw4cPa+TIkfe9L+3bt5eLi4tGjx6tq1evWpcfOnTIOqvYo+5Pepc1a1ZJ0j///GNyJcDDY4pRAFZdunTR559/ri1btsjT01Pt2rWzWe/l5aX58+eradOmKlu2rJo0aaKiRYvqypUrOnr0qNavX68PP/xQxYsXN2kPpNq1a2vRokV69tlnVadOHa1fv165c+dW9+7d9b///U/VqlXTc889Jzc3N61evVqxsbEqXbq0Ll68aH2NPXv2qE2bNqpataqKFy8uf39/HTp0SIsXL1bOnDnVsWPHh6rt888/V/Xq1dW4cWO1b99euXPntl6NmDt3bpttK1eurDJlymj06NE6cOCAihUrpgMHDmj58uV69tlnTZ9iVJImT56sP/74Q506ddLEiRNVvnx5ubq6KjIyUuvWrVPlypUf6mrL+5U7d26VLl1aLVq0UHR0tObNmyd3d3d9/vnn93yeq6urpkyZoqZNm6patWpq3769/P39tWTJEv3xxx968cUX1bhx4xSf7+vrq+XLl6tu3bp66aWX5OHhYfez8iB69uypvn37qmzZsmratKkuXLigJUuWqEaNGjp06NBDvy4AAMuWLdO5c+fUsWPHZO+vIkklS5ZU2bJltXbtWv31118qUKCA3TYpHftu3LihKlWqKCQkRGXLllW+fPl07tw5LVy4UG5ubnrjjTesrzFixAht27ZNAwcO1IIFC1S1alV5e3vrxIkT2rhxo/z8/HTw4EFJ0qhRo/Trr7+qZs2aKliwoCwWi1avXq19+/apS5cu1g9jUlK/fn116NBB8+bNU7ly5dS4cWOdO3dO8+bNU+PGjbVs2TKb7Xv27KnVq1erXLlyat26tWJjY7Vs2TLlypVLefLkedAv+wPr3r279T44dypWrJj69+//QLmlf//++vbbbzVkyBBt27ZNpUuX1v79+7Vu3TrVqFEj2SsRAQCAvf379yssLEzS7WnHT506pcWLF+vs2bOqVauWWrdufc/nP8jnUHd66aWXNHz4cJ0+fVqvv/663Unqrq6u6tatmz7//HNVrFhRtWvX1i/kOSsAAIEnSURBVKlTp/TTTz+pfv36WrRo0X3tX7FixfTee+9p5MiRKlWqlFq1aqVr165p3rx5qlWrll1eetj9eVwGDBhgNxWqJGXLlk2ffPLJE33vlNSqVUtjxozRK6+8opYtW8rLy0s1a9ZUzZo1TakHeBg0CAFYlS9fXiVLltT+/fvVokWLZA+8NWvW1O7duzVq1CitXLlSy5YtU+bMmRUYGKiBAwc+dPPscWrYsKG+/fZbtW7d2npPwkqVKunnn3/WBx98oJkzZ8rb21sNGzbURx99pA4dOtgEmQoVKuidd97RL7/8ooULF+ratWvKly+fevbsqffeey/ZmzXfj7Jly2r9+vV699139e233ypjxoxq0qSJxo4dqwoVKths6+bmpp9//ll9+/bVmjVr9Msvv6hUqVL66aefFBUV5RANwpw5c+q3337TmDFj9P333+vrr7+Wu7u78uXLp44dO6pLly5P9P2//fZbvffee5o5c6YuXbqkcuXKafTo0XbTXSSnXr162rBhg8LDw/Xdd9/p5s2bKly4sMaNG6c333zzP5+fJUsWrVy5UrVq1dLzzz8vd3d3tWjR4qH2o0+fPnJxcdGXX36pL774Qrlz59Yrr7yiDz744KGuVgUAIEnSGe533lM6OZ07d9bu3bs1c+ZM61Vpd0vu2Ne0aVONHDlSq1at0po1axQdHa0cOXLo/9i78zCd6v+P4697ZsximRmzyD4zxpaxT4SyFyJCTJKy/CTZQvSNFjPWJBRlCSFrJVpFZEnJLmXszIjsY8Zuhpn79wcm07izjJlz5j7Px3V15T7n3Pf9Pj6dc17d77PUrVtXAwYMSL09vSTlzJlTq1at0vjx4zV37lx9+umnstlsKlSokBo2bJjmKriXX35ZuXPn1vr167Vs2TJ5eHioePHimjx5sjp16nTH6168eHFNnz5dH3zwgUqVKqWZM2fq0qVL6X7wevrppzVr1iy9++67+vjjj+Xn56cWLVpo+PDhqbffykyzZ8++5fTatWvr9ddfv6vc4uvrq59//ln9+/fXDz/8oJ9//llVq1bV6tWr9fbbbztsFAMAgLSio6MVHR2d+jpnzpwqVaqU+vbtq969e9/y5J6b3c3vUDcrVqyYqlevrrVr1zrMPe+99558fHw0d+5cjR8/XsHBwYqKilKLFi3uuEEoXXve9AMPPKDx48enfs7QoUNVtmzZdHnpXtfnfvnqq69uOT0oKMiwBuGTTz6pwYMHa9q0aRo5cqSSk5M1aNAgGoTIVmz2u30IBAAAAAAAyDZSUlIUGhqqgIAAbdy40ehyAACAA0lJSSpUqJAKFizI84MBZDqeQQgAAAAAgJM4duxYumljxoxRbGysmjZtakBFAADgTs2ZM0enTp1S586djS4FgAVwBSEAAAAAAE6iZMmSKlSokMqVKycXFxdt3LhRa9euVWhoqLZs2SJvb2+jSwQAAP8yceJExcbGatKkScqZM6f27dunXLlyGV0WACdHgxAAAAAAACcxYsQIffbZZ4qNjdXFixdVoEABPfnkkxo0aNA9P0sbAABkruDgYB05ckTlypXTRx99pGrVqhldEgALoEEIAAAAAAAAAAAAWAjPIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQN6MLAO6X/Pnz68KFCypatKjRpQAAspm//vpLuXLl0rFjx4wuBcg0ZCUAwL0iK8EKyEoAgHuVXbMSDUI4jQsXLuj8hUvaGXPC6FJwXangfEaXgJvYjC4A6TEoppF05Yp04YLRZQCZ6sKFCzp/8bJ2Hoo3uhRcV7ygr9El4CZurhyYTcdudAG4ISnpiiSyEpxb6u9KB7LXj7vOrHRIfqNLAMyN+Goa2fV3JRqEcBpFixbVzpgT8qjY2ehScN26n4YaXQJu4u7GXaXNxmYjyZlF5Qph5Go4vaJFi2rnoXh51I8yuhRct2zq80aXgJs84ONpdAn4F7udDqFZhFcoK6IrnF3RokW188AxeYRxfDaLzb+NNboEwNT4Xck8suvvSvxaDAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgITQIAQAAAAAAAAAAAAuhQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgIW5GFwA4o26tayj8wcIKf7CQShQJkIuLi3zrvKXEpKvpli2a31e7F/7P4WdVeHaM9hw86XB+7pzu2jy7t4rmz6svlm/TC2/Pvy/rYHW+OR3vHhd89Z0ea9AoC6uxtgkfjtPmTZu0edNG7d27R3a7XafPXpSnp6fRpVnaz6tXadiQKG3ZvEmurq56uFp1RQ0ZroqVKhldGoBsoFuTMIUXD1R48UCVKOgjFxebfCM+UeKV5HTLerm76qUnyuihEvkUXjxQwQ/k0bH4iwrpNOeWn10hxF89mpZV5dBAFfDLKY8crvrr5Dmt+P1vjV60TUdOX8zs1XMa0z/+SH9s3axtWzcrZv9e2e127Tocf8tj8KG/Dqpm5dIOP2v5b7+reIlSmVmu5XFsNg/yK4CM6vZMLYWHFVF4maIqUTTw2u9KNfrd8nelG7w8cqj38/X09OMVFVLIX5cTr2jfXyc1+7uNmvLlr6nLBebNrY4tquuhMkUVXqaICubz1YY/Y1W74/tZsGbWwHHAfBgT8yG7mgMNQiATjO7TVJJ08Gi8zpxPVF5vr9u+Z9ueI/p2zY500+MSLvzn+4Z2e0J+3jnvrVD8pyJFg9S23QvpphcLLW5ANdbVr29vSVLRoCD5+PgoISHB0Hog/bD4e7Vq0Uw+Pj567vn2kqTP589VvdqP6MefVuuhKlUMrhCA2Y3uXEOSdPDEOZ25mKS8uT0cLhvo46URHaopJcWufUfP6FKi4x/GJKlKyXyqX6GQ1u8+oRXbDutKcorCivqpa+MwPVO7uGr/72vtP3r2vq6Ps4oa2E+SVKhIUeXx9tHZMwm3fc+DZcurwRNN00338/O/3+XhJhybzYX8CiCjRvdvKUk6eOS0zpy/rLy3+d0nMG9uLZ7YTQ+G5Neydbv0w5po5fR0V6mQB9S4VliaBmHpYvkV1a2Jrl5N1s6Y4yqYzzczV8WSOA6YD2NiLmRX87BkgzA4OFh16tTRjBkz/nO5GTNmqGPHjoqJiVFwcPBdfUedOnV06tQpbd++/d4LvcVnStKqVaskSbGxsQoJCdH06dPVoUMHSVKHDh20YMECnT9//r59r81mU/fu3fXhhx/et890dk/1na7NOw8r7sxFLf3wRdWqXOy27/lj71ENm/bTXX3PIxWD9WLzqnp9/GK9+8qT91ouHCgaFKQBbw4yugzLW/TN9wp/qIoCAgLU8LG6WvPzaqNLsrSkpCT17N5Vnp6eWrXmN5Usde1qkJe79VCNh8PVq3tXrd2w2eAqcT+Ql+4OeenuPDXkB23ee1Jx5xK1dEgT1Spb0OGycecu64m3v9eW/Sd19uIV7ZrcRh45XB0u/+lPuzV16c5005+rW0JTe9VRv5YV9fJHP9+X9XB20+d/pQqVwuXnH6BnmjXQ+rVrbvueMmXLq8//3syC6nADx2bzIb9aA1np7pCV7s5TvSZrc/RfijtzQUsn91Ct8P8+UXlq1HMKKeSvhl0/1K9bD6SZ5+qa9glTu2OOqf7/faCtuw7rUuIVXdr0/v0u3/I4DpgPY2IeZFdzcdpnEK5du1aRkZGcDQBD/Lhuj+LOZO7tqzzd3TTx9af17c879PXq6Ez9LsBIDRs9oYCAAKPLwHU/LV+mvw8fVtvnnk8NcZJUqnRptXn2OW3dukW/b91qYIW4G+QlGOXHLYcVdy7xjpa9cPmqVv15RGcvXrmj5ZOuptxy+jfrYiVJIQ/kuaPPgVT3sYby8+cYbHYcm82H/Oo8yEowyo9rdyruzH/fUeqGRyoWU4MaD2rMpyvSNQclKTk5bTY6cfq81m6L0aXEO8tWuHscB8yHMTEPsqu5OO0VhGvXrlVUVJQ6dOggX1/fNPN2794tF5fs3xsNCgrSpUuXlCNHDqNLwX1QMNBbL7eqrlxe7jp8/IyWb9irU/9xe9G3X3xc+fxyq2GPb5TDzfFZ9Lh3CQkJ+mTKZMXHn9YD+QuoTr36Kly4iNFlAYb69ZdrV4/UqVc/3by69R/TJ9Om6Ndf1nDP+GyCvAQrebxSYUnSzkPxBlfi3I4fPaIZUybowoULKlSosGrWfUz+AYFGl+XUODYDmYeshOygRf0KkqSvVmxTkQd89UTNMOXJ5ak9sSf04287//O5hQCQ1ciu5uK0DcL/4uHh+Bkn2YnNZuNBqk6kftUSql+1ROrri5eTNGjSj/rw81/TLRv+YGH1fOYR9R37rY6eOqei+X2zsFLriP7zD/V9pXvqazc3N3Xr+Yqihr4jm81mYGWAcfbv3ydJKlYsNN28G9NuLIPsjbyE7K5aqXyqX7GwPN1dVaqwrxpVLqq9R87o3QW/G12aU/tl9Qr9snpF6mtPLy/1fyNK/9e1p4FVOTeOzYAxyEowi0oPXjuRuWbl4hrZp7k83P/5uffgkdNq/epU/bn3iFHlAUAaZFdzyf6nOt1CZGSk+vfvL0kKCQmRzWaTzWZTbGyspGv3ib9xX/UboqOjVa9ePXl5ealw4cIaOnSoUlLS357o66+/VpMmTVSwYEF5eHgoNDRUQ4YMUXJy8m3r+vHHH5UzZ049++yzunr1v8/e+fjjjxUaGiovLy9VrVpVa9akf95HbGysbDbbLe93f+DAATVs2FC5cuVSwYIFNXjwYNnt9jTLvPfee6pRo4b8/f3l5eWl8PBwLViwwGFNX331lcqWLSsPDw+FhYVpyZIlaeYfPHhQ3bp1U6lSpeTl5SV/f3+1bt069e/9hitXrigqKkolSpSQp6en/P399eijj2rZsmX/+XfirC4lXtGQqctV5fkPFFB/kIKfHKYOg+Yr4dwljer9pCIer5BmeTdXF00c0FIbog9pyqL1BlXt/Hr1eVUr16zTwaNxOnDouOYv+EohxUI1buxojX1vpNHlAYY5d/asJMnb2zvdvBvTzp45k6U14d6Ql8hLzq5a6Qf0Zptw9WtZUU2rBuvPg3FqGvWDjsZn7m3grcrLy0u9X3tTP6zeoOjYk9oQHaMPJk2Xj4+vhrz5mr7+8jOjS3RaHJuBzEFWIitlF/6+uSRJo15toTGf/qRijd5WcMO3FDVxsYrk99WXY1+UpwdXiAIwB7KruTjlFYQtW7bUnj17NG/ePI0dOzb1/sKBgbe+tc2xY8dUt25dXb16Va+//rpy5cqljz/+WF5eXumWnTFjhnLnzq2+ffsqd+7cWrFihd5++22dPXtWo0aNcljTd999p1atWumZZ57RJ598IldXx7eEnDZtml566SXVqFFDvXv31oEDB9SsWTP5+fmpSJHb394wOTlZjRo1UrVq1fTuu+9qyZIlGjRokK5evarBgwenLvfBBx+oWbNmeu6555SUlKT58+erdevW+u6779SkSZM0n/nLL79o4cKF6tatm/LkyaNx48bp6aef1l9//SV/f39J0saNG7V27Vq1adNGhQsXVmxsrCZOnKg6depox44dypkzp6RrIXvEiBHq3LmzqlatqrNnz2rTpk3asmWLHn/88duun7M5GX9Bwz/5KfX1hUtJ+mzZNu06eEJrpnbX6x3q6vNl21Lnv9a+rkoWDVS1DuONKNcyBg9L2wRs1PhJlStfUTWqVtT7o99Vz96vcgsWANkaeYm85Oze//pPvf/1n8rl6aYKIf4a3K6qfn2vuVoOXaoNe04YXZ7TCQjMp96vvZH6Olfu3HqqVRuFliyt5g1qavzod/TU088YWCEA3B2yElkpu3C5foejxT9v1+BJP6ROf2faj3qwWH5FNKysFvUraN7iTUaVCAAwKadsEJYvX16VK1fWvHnz1Lx5cwUHB//n8iNHjtTJkye1fv16Va1aVZLUvn17lShRIt2yc+fOTRPuunbtqq5du2rChAkaOnToLW8xsXDhQrVp00YdOnTQpEmT/vMe9VeuXNHAgQNVsWJFrVy5Uu7u7pKkMmXKqEuXLncU4i5fvqxGjRpp3LhxkqRu3bqpadOmGjlypHr16pUaavfs2ZNmXXr06KHKlStrzJgx6ULczp07tWPHDoWGXrvMt27duqpQoYLmzZunHj16SJKaNGmiVq1apXlf06ZNVb16dX355Zd6/vnnJUnff/+9GjdurI8//vi263IrYWFht5y+f/9+ySXPPX2mGW3bc1Tb9hzRQ2WKKE9OD527mKgSRQP02gt19N6s1doVyw9bWa1Q4cKqW+8xfbVwgXbv2qmy5cobXRKQ5fLcOJvr+hlfN7sxzdvHJ0trwr0hLzlvXvrPrOTud9efl91duHxVa3ceV4uhS7R94jOa0L2mHnrlS6PLsoyy5SsqrFwFbdu6WefOnVWePOnPFEbGcGwGMgdZyaJZyZbrrj/PaGfPX5Ykfb8mOt28xT9vV0TDyqpcuggNQgCmQHY1F6e8xejdWrx4sapVq5Ya4KRrZ4Q999xz6Za9OfScO3dOp06dUs2aNXXx4kXt2rUr3fLz5s3TM888o5deekmTJ0++7QOsN23apBMnTqhr166pAU6SOnToIJ+72DBuBCvp2v3ke/TooaSkJC1fvvyW6xIfH68zZ86oZs2a2rJlS7rPe+yxx1IDnHQtKHt7e+vAgQO3/LwrV64oLi5OxYsXl6+vb5rP9PX1VXR0tPbu3XvH62NVpxKu3QIrl9e1/xZKB+eTh7ub3vi/+rq0dkTqP7sX/k+S1PqxCrq0doQ+f6edYTU7O3//a/8TdPHiBYMrAYwRGlpcknTgwP50825Mu7EMnAt5ibyU3Z27dEVb9p1UWFE/+eZyv/0bcN/kvZ6fLl0gP2UGjs2AOZCVyEpG2fvXtRPIbzQKb3bm+jRPT+6ABMAcyK7mQoNQ1+5vfqszukqVKpVuWnR0tFq0aCEfHx95e3srMDBQ7dpda8ac+de9cWNiYtSuXTs9/fTTGj9+vGzXL/m/XS2S0tWTI0cOFStW7I7Wx8XFJd2yJUuWlKQ092z/7rvvVK1aNXl6esrPz0+BgYGaOHFiuvWQpKJFi6abljdvXsXHx6e+vnTpkt5++20VKVJEHh4eCggIUGBgoBISEtJ85uDBg5WQkKCSJUuqXLly6t+/v/744487Wjfp2hjc6p+bQ6YzcHN1UfkS+XXhUpJOJlz7MeXg0XhN/2Zjun++WH7tFqQH/o7T9G826qcNPMg1s2zdcu2MuyJFggyuBDDGI4/WlCStWvFTunkrf1qeZhk4F/JS9slLVslK9yJ/3mu3JUtOsd9mSdwvV65c0c7tf8grZ075Bdz6tnzIGI7NgDmQlchKRvl587XfgEqFPJBuXunr0w4di083DwCMQHY1FxqEdyEhIUG1a9fWtm3bNHjwYH377bdatmyZRo689qyyfz94ukCBAqpRo4YWL16sTZvMdRn/mjVr1KxZM3l6emrChAlavHixli1bprZt26Z74LQkh/e1v3nZnj17atiwYYqIiNDnn3+uH3/8UcuWLZO/v3+av5tatWpp//79+uSTT1S2bFlNnTpVlStX1tSpU+//imYDZUPzpwv4Li42jejRWAUDffT16mglJ1/7+/tj71F1e2dhun/enHDtod6bdx5Wt3cWavLCdVm+Hs5k184dSkpKSjd9/AdjtGXzJlWv8YgKFCxoQGWA8erVf0yFChfW3DmztGf37tTpu3ft0vx5c1SxYiVVrFTJwAphNPJSeuSlrFUhxP+W09vVLaGKxQK0fvdxnbt0JYurcn47o/9Mt30nJydreOQAHT92VI2aPCU3N6d8woXhODYD2QtZKT2yUsYsXL5Np89cUNeIR5Xf/59beQfmza1ubWopJSVFX6+48xPzASAzkV3NxWn/D+1Ozqi6ISgo6Ja3JNh903+gkrRq1SrFxcVp4cKFqlWrVur0mJiYW36up6envvvuO9WrV0+NGjXS6tWrHd7n/OZaJGnv3r2qV69e6vQrV64oJiZGFSpUuO36pKSk6MCBA6lndknX7gkvKfWe+V9++aU8PT21dOnSNPe2nz59+m0/35EFCxaoffv2Gj16dOq0y5cvKyEhId2yfn5+6tixozp27Kjz58+rVq1aioyMVOfOne/5+82k3/O1VbLotTOkSwZd+/eE11umNvoGfLhYcWeu3T707RcfU6VShbTuz7906HiCcnm5q2alED0Y8oD2HTqlAeMXG7MSFjbjk6n64rO5qvFITRUuUkTJySnauH6dtm7ZpIDAQL3/4SSjS7SU9959JzUw7N597XY73bt2Sf2fy+EjR6U+/wKZz8PDQ+M+nKjWLZ9SnZrVFdGmrSTp8/lzlZKSonEfsX1kJ+Ql8pJR+rWsoJKFfCUp9d8TutVMvbJvwIx1ijuXmLr8iPYPy9/bU5Lkn8dTri42fdyzdur8LuNXp/55cs/ayu3ppi37TunQqfPK6emm8NBAVSmZT6fPXVavSb9k8to5jwkfjNL+vde2i/37rv17QJ9ucrl+DH4jaoT8rt8+dMw7g7V921ZVrlJNhQoX0YULF7R+7Rrt27NLwSGhGhg1wpiVsACOzeZDfnUeZCWyklH6ta+vksHXrv4rGZRPkjThzWeUnHw9K73/teLOXLvb1Jnzl9R75ALNGPq81s3tr29X/6mUFLua1imrAgE+GjF1qXbHHk/z+R8PapvmdUjhgNRpcQnnNeCDbzJ1/ZwdxwHzYUzMg+xqLk7bIMyV69pDhW8VIP6tcePGev/997Vhw4bUe8WfPHlSc+bMSbPcjR3GzWc2JSUlacKECQ4/28fHR0uXLlWtWrX0+OOPa82aNf95y4KHHnpIgYGBmjRpkjp27Jh6r/gZM2bc0brc8OGHH6Y+SNput+vDDz9Ujhw5VL9+/dR1sdlsSk5OTn1PbGysvvrqqzv+jn9zdXVNd4bY+PHj03yHJMXFxcnf/58zu3Pnzq3ixYvr0KFD9/zdZvP4wyVVq3LaW3G0bfTPmQ9Dpy1PbRAuXLFdOdzc9HDZompS80HZ7XYd+Pu0Rkxfoffn/qyzFxKFrPXY4w10+NBf2vb7Vv20bKmSk5NVpGiQunbvpd59+yt/gQJGl2gpy35cqjU/r04zbd7c2al/fuOtQYS4LNa4yZNavHS5hg2J0uxPZ8jFxUXVazyiyMHDVKlyZaPLw10gL5GXjPJ4pcKqVTbt1fht6/xzG7Sh8zenaRC2qBGioHx50iz/fL1/frC8uUE47ps/1aJ6iKqVfkBNfYJkt0uxJ87pw2//1Niv/tCR0xfv9+o4rdU/LdP6tWvSTFv0xbzUP/d+7c3UBmGTZi115coVbd20XsuXfi+bzaag4GLq+errerF7b3l73/kzr3D3ODabC/nVeZCVyEpGebzGg6oVnvYZXG0bV0n989CPl6Q2CCXpix+36lTCBf2v0+N6pmFlubq6aMf+oxr4wTea/8PmdJ//fNOqaV4H5s2dOu3gkdM0CDOI44D5MCbmQnY1D6dtEIaHh0uS3njjDbVp00Y5cuRQ06ZNU8PdzV577TXNmjVLjRo10iuvvKJcuXLp448/VlBQUJr7l9eoUUN58+ZV+/bt1atXL9lsNs2aNeuWt024WUBAgJYtW6ZHH31Ujz32mH755RcVKlTolsvmyJFDQ4cO1UsvvaR69erpmWeeUUxMjKZPn37H94n39PTUkiVL1L59ez388MP64Ycf9P3332vgwIEKDLx2NVuTJk00ZswYNWrUSG3bttWJEyf00UcfqXjx4nf1PMCbPfnkk5o1a5Z8fHxUpkwZ/fbbb1q+fHmawCZJZcqUUZ06dRQeHi4/Pz9t2rRJCxYsSPPw6+yuYY8pd7zs/B9/1/wff8/Q9/11LEFeNQZk6DPwj8caNNJjDRoZXQauW7p8pdEl4BZq16mr2nXqGl0GMoi8RF4ySsO3vr+r5Uu/NP+Ol527aq/mrkp/BQfu3mff/HjHyzZv/ayat342E6vB7XBsNg/yq/MgK5GVjNLwpQ/v+j0rN+zRyg177mhZr4d63/Xn485xHDAfxsR8yK7m4LTPIKxSpYqGDBmibdu2qUOHDnr22Wd18uTJWy5boEABrVy5UuXLl9c777yj999/Xy+88IJeeeWVNMv5+/vru+++U4ECBfTmm2/qvffe0+OPP6533333tvUUKlRIy5cvV2Jioh5//HGdOnXK4bJdunTRhAkTdOTIEfXv319r1qzRN998oyJFitzRuru6umrJkiU6duyY+vfvr40bN2rQoEEaMmRI6jL16tXTtGnTdOzYMfXu3Vvz5s3TyJEj1aJFizv6jlv54IMP9MILL2jOnDl69dVXdfToUS1fvly5c+dOs1yvXr0UGxurESNGqFevXlq9erWGDh2a5vYRAAAg85GXyEsAAMAxshJZCQAAZ2az3+4UJSCbCAsL086YE/KomP3vNe8sjv001OgScBN3N6c9JyTbuptnmiBzVa4QJpuk6Ohoo0sBMk1YWJh2HoqXR/0oo0vBdbumPm90CbjJAz6eRpeAf+HnCvMIr1BWNhtZCc4tLCxMOw8ck0cYx2ezOP3bWKNLAEyN35XMI7v+rsSvxQAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgITQIAQAAAAAAAAAAAAuhQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACzEzegCgPupWJEAffflm0aXgetK9/7K6BJwk+1jnjK6BPxLLg8OwwCyVtF83po2ooXRZeC6Ru+tNroE3GTrkIZGl4B/sdlsRpeAGxgKWERo0ANasniE0WXgOv9npxtdAm5yen4no0sAcJ9xBSEAAAAAAAAAAABgITQIAQAAAAAAAAAAAAuhQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgITQIAQAAAAAAAAAAAAuhQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCFuRhcAWF1C/Gl9+N4w/bF1k/4+dFDnzp1VvgcKKKx8RXXp2U9h5SsZXaLT+r+6oaoYnFcVg/1ULF9uubjYFNx9kRKvpqRbtrB/Tm0c/oTDz6r59o/ad/xcZpZrWR9PGK+tWzZp6+bN2r9vj+x2uw6fOidPT0+jS7O0n1ev0rAhUdqyeZNcXV31cLXqihoyXBUrsc8CcO8WzfpYu//8Xbu3b9Xh2P2y2+1a/PshuXvcfp+fnJysnm0aac/231W6fLg+/GxJFlTs3Hy8cqjHY6EqX8RXhfJ6Ko9nDp04e1nRf5/Vx6titOPI2XTv8czhok41Q9So3AMq7JdTiVdTdPDUBX215Yjmrz9kwFpYB8dmc2E8AGSlo0cOa/E3C7Vq2RId2Ldbp+NOyT8wnx6tVU/d+w5QkaBgo0t0Wi83LqPw0ACFFw9QiQI+cnGxKe+zM5V4JTndskH5cqt/iwp6qHiACvrnUm5PNx2Ou6Dfdp3QqIXbtO9o+myF+4djs7kwHubAFYTIMpGRkbLZbGmmXb16Va+99pqKFCkiFxcXNW/e3JjiDHT61Ekt+nyOvH181eDJ5urQpacqhlfVmhXLFNG4tpZ8u9DoEp3W0DYV1apakDzcXHT20pU7es/2Qwl679sd6f45fT4xk6u1roGv9dUX8+cqMfGyvH18jC4Hkn5Y/L2eaFBff/6xTc89315t2rbTxg3rVa/2I9q0caPR5QHZmtXz0kfD39Dyb79QUmKicuXxvqv3Lpg+QX8d2JNJlVmTX253tQgvpLOXrujH7cc145dY/f7XGdUsFaDPu1dTw7IPpF0+l7s+61ZN3eqH6uiZy5q99qC+/f2ILiReVd0HAw1aC2vg2GwujAeQeayelRyZNW2yRgx6XSdOHFO9Bo3V8aWeCilWQgvmz9JTj9fQnp3RRpfotEZ3qqa2tYvLM4erzlxM+s9lSxb00VPVgnTo1AV98csBffj9DkX/Fa9nHi2m9e81V7VS+bKoauvh2GwujId5cAUh7quLFy/q3XffVZ06dVSnTp3bLv/JJ59o1KhR6t27typXrqyiRYtmfpEmUzQkVOt3HpabW9rN8cDe3WrZ8BGNGT5IjZq2NKg65/bcuF/0e2y8Tl9I0pd9a6lGqdv/cBV9KEGjv9uZBdXhhvkLv1Wlyg/JPyBAzRrV19pffja6JEtLSkpSz+5d5enpqVVrflPJUqUkSS9366EaD4erV/euWrths8FVAuZGXnJs+OR5KlWuknzy+qvvC0/pj41r7+h9h2P2a+aH76pT7zc0aeRbmVyldfwVd1EPD16h5BR7mukhgbm0sGd19W1UUku3H0+d/k5EORX281KHKRu1KTY+zXtcXdL+mIv7h2OzuTAeQMaRle5exfCH9Pl3K1S5SrU00z+ZNF7DB/1PI6IGaPr8bwyqzrk1H/ajNu87qbhziVoS9YRqhRVwuOyq7UdVpOPcdNNrhuXX0qjGeqtNZTWJ4i4Y9xvHZnNhPMyFKwhxX128eFFRUVFatWpVunlvvvmmLl26lGbaihUrVKhQIY0dO1bPP/+8ateunUWVmoebm1u65qAkFStRSsWKl9Lfhw7Kbrff4p3IqBXRx3X6wn+f3QXjPdagkfwDAowuA9f9tHyZ/j58WG2fez41xElSqdKl1ebZ57R16xb9vnWrgRUC5kdecqxqrcfkk9f/rt5jt9s1+q3eCi5RWi2efzGTKrOm5BR7uuagJMWcvKADJy6oUF6v1Gnhwb6qWTJA036OTdccvPFZyBwcm82F8QAyjqx09xo0fipdc1CSOnTpLi+vnNq8/jcDqrKGH7ceVty5O7ur1JVbPNJGktZEH9Ppc4kKyZfnfpaG6zg2mwvjYS40CJFl3Nzc0j0z7MSJE/L19TWmIJP7+9BBHTywT8VKlEp3+wwYJ7+vlzrVDVXPRqXUsmoR+ed2N7okIEv9+ssaSVKdevXTzatb/7E0ywC4e+Slu/fN3E+0Y9sm9R08Rq6urkaXYwkFfT0VFJBTB06cT53WoGx+SdKy7cdVwMdTz1Yros61QlS/TD65u/G/nZmJY7O5MB5A5iIr3T1XNze53uLEdJhHeGiA/PJ4aOfh9CdZIeM4NpsL42Eu/J9aNnPjXuv79u1Thw4d5OvrKx8fH3Xs2FEXL15Ms+zs2bMVHh4uLy8v+fn5qU2bNjp06FC6z/zoo49UrFgxeXl5qWrVqlqzZk262zgkJSXp7bffVnh4uHx8fJQrVy7VrFlTK1euTF0mNjZWgYHXbtEYFRUlm80mm82myMjINLXfWNZms2nlypWKjo5OXfZWZ4dZxYljR/Xhe8P0wbuDNaD3S2rxeA3JZtObQ98zujTcpHaZBzSsTUUNbFFWH/1fVW0c8YRerF/c6LKALLN//z5JUrFioenm3Zh2YxnAKOQl6zj+9yFNHTNErdq/rOIPljO6HKcVmMdD3euHqtfjxTW8VVkt6lVDkjT0212py4QVuvbMyCohebWkX029/VQZvfpESX34fCUt7vuoSuXnjPjMwrHZXBgPZAdkJetYvuRbnT93VtUftd5VlWZWurCv3oiopMhnwzWzTx0tHdxYx+Mv6q3Zm4wuzSlxbDYXxsNcOH0km4qIiFBISIhGjBihLVu2aOrUqcqXL59GjhwpSRo2bJjeeustRUREqHPnzjp58qTGjx+vWrVqaevWralnVk2cOFE9evRQzZo11adPH8XGxqp58+bKmzevChcunPp9Z8+e1dSpU/Xss8/qxRdf1Llz5zRt2jQ1bNhQGzZsUMWKFRUYGKiJEyfq5ZdfVosWLdSy5bXn5pUvXz5d/YGBgZo1a5aGDRum8+fPa8SIEZKkBx98MJP/5szrxPGj+mjMiNTXfv4BGjt5lh5+hBBnBpeSkjXq2x36YevfOnjqgnJ5uOnRUvn01tPlNDiigk6evayvNh42ukwg0507e1aS5O3tnW7ejWlnz5zJ0poAR8hLzm9s5KvKGxCoF3r0N7oUp5bP20M9HvvnhKi484nqM/dPbThwOnVa3pw5JEmvP1laU1fHaN66Q7Lb7WpdtbB61C+uCe0rqfHoX5To4NZauHccm82F8UB2QlZybqdOHFfUwFfl7uGh3q/xjGYzudEgvOHAsbNqN3qldhxKMK4oJ8ax2VwYD3OhQZhNVapUSdOmTUt9HRcXp2nTpmnkyJE6ePCgBg0apKFDh2rgwIGpy7Rs2VKVKlXShAkTNHDgQCUlJemtt95SlSpVtGLFitTn4JUvX14dOnRIE+Ly5s2r2NhYubv/czvFF198UaVLl9b48eM1bdo05cqVS61atdLLL7+s8uXLq127dg7rz5Url9q1a6epU6fK1dX1P5f9t7CwsFtO379/vwoHhdzx55hN2QqVtfPIeSUlJenQwQOaPmm8XmrXQm8OG602L3Q2ujzLizuXqDHf7Ux9fTExWYs2HtLeY2e1eEA99Wn8IA1CADAZq+al/8pK+QsH39FnZAc/fjVfm35ZqZHTFsjD0+v2b8A9i/77rB4csFQ5XG0q4pdTHWsGa3KHyhr6zU59tuFa/nFxuXY1x6qdJzVu2T9n/E5ccUCh+XKrSYUCaljuAX2z9agh6wAASI+slNb+/ftVJLjYHX2G2V28cEEvtY/Q8aNHNGz0Ryr54K3XGcb4al2scrb6RJ7uripdyFcDWlfU8qFN1H7sSn2/Kf0VugCQWbjFaDbVtWvXNK9r1qypuLg4nT17VgsXLlRKSooiIiJ06tSp1H/y58+vEiVKpN66YdOmTYqLi9OLL76YGuAk6bnnnlPevHnTfL6rq2tqgEtJSdHp06d19epVPfTQQ9qyZUsmr621uLu7K7REaQ0d/ZGq16yrEYP+p+NHjxhdFhzYfuiMtv+VoJIFvZXbk3Mu4Pzy3Dib6/oZXze7Mc3bxydLawIcIS85r7MJ8Zr4zlt6/KkIhdfgbgtZ5UqyXQdOXtBbC6P12/7TGvBkaeXz9pAknbt8VZK0cteJdO9bufOkJCmsEMeHzMCx2VwYD2QnZCXndPnSJXV5vpW2bdmo1wcN1zPtOhpdEhy4nJSs32Pi1Pa9FYo5fk4TXn5Unu48U/t+49hsLoyHufBrdjZVtGjRNK9vhK74+Hjt3btXdrtdJUqUuOV7c+S4dvufgwcPSpKKF0/7/DQ3NzcFBwene9/MmTM1evRo7dq1S1euXEmdHhKStVftRUdH33J6WFiY092y6OFHauuXVcv1x++b9HiBZkaXAwdOn0+SJOV0d9P56z+OAc4qNPTaMePAgf2qVLlymnkHDuxPswxgNKvmpf/KShcSk7Osjsx04uhhnTuToGVff65lX3+ebv6uPzbrsQcDFVo6TJMXrcr6Ai1g/f441SwZoPKFfbR8xwnFnrqgcoV9bpmFzl++ti14uHF+ambg2GwujAeyE7JSWmFhYUpKtmdZHZkhMTFRL3d8Rut+Xa1XXntTnbv1Nrok3IHkFLt+3XFMXRo9qFKFfLQt5vTt34Q7xrHZXBgPc6FBmE25ut76bBK73a6UlBTZbDb98MMPt1wud+7cd/19s2fPVocOHdS8eXP1799f+fLlk6urq0aMGKH9+/ff9efhzpw8cUyS5ObKpmpWbi42lSnso4uJVxV3PtHocoBM98ijNTV61EitWvGTnm7VOs28lT8tT10GMAPykvPy9vXTE08/d8t5P3w5R75+Aapet6HyFSh8y2WQcYF5rl05eDXl2g+pGw/Eq2nFgioWmFtS2qsIi+W7tj0dTbicpTVaBcdmc2E8kJ2QlZzLlStX1OvFdlqzcrm69Oirnq8OvP2bYBr58+aUJF3N5k1qM+LYbC6Mh7nQdXBCoaGhstvtCgkJUcmSJR0uFxQUJEnat2+f6tatmzr96tWrio2NTfMA6AULFqhYsWJauHChbDZb6vRBgwal+cyb5+HO7N29Q0EhxdPcg1+Sdu/YroXzZ8nLK6cqV61uUHW44cFC3tp15KzsN+U0F5v0dqtyKpDXSwvWHVRyCiEOzq9e/cdUqHBhzZ0zSz1f6aOSpUpJknbv2qX58+aoYsVKqlip0m0+BTAeeSl7y1egkF4d+v4t5/3w5RzlLxzkcD7uXPF8uXQw7qKu/OuHqpL5c6vlQ4V0MemqtsTGS5KW/HlMfRuV1HPVi2rh5sM6ee7aHRb8crmrXY2iSkmxa1n08SxfByvg2GwujAecBVkpe0lOTtar3Trpp6Xf64X/e1mvvTXU6JJwC+WC/LT9r9NpfluSpHrlC+qJ8CL6O+6CdhyKN6Y4J8ax2VwYD3MxpEF46dIlvfHGG6pbt66aNm1qRAlOrWXLlhowYICioqI0e/bsNMHKbrfr9OnT8vf310MPPSR/f39NmTJFHTt2TL1X/Jw5cxQfn/ZgdONsMbvdnvp569ev12+//ZbmlhQ5c1472yUhISEzV9GpfDFnhr79cr7Cq9ZQwSJF5erqqpj9e/XLymWy2+0a8t5H8vHNe/sPwl3r0bCkiufPI0mp/37v+cqpjb7BC/7U6QvXftx6rVmYyhX11aYDcfr79CXl8nBT9RIBKlnQWweOn1fUgj+NWQkL+GD0u9q7Z5ckad+e3ZKkPj1eSt0vRQ17V/4BAYbVZzUeHh4a9+FEtW75lOrUrK6INm0lSZ/Pn6uUlBSN+2iSwRU6B7JS5iMvmdO8KR/o0IG9kqRDMdf+PeatvnJxvXZrypdei5JPXn/D6rOa1lWLqGnFAtocG68jCZeVnGJXSGBOPVoiQDabTW8t3K6z128peu7yVQ35eodGPVNeC3vW0E87Tshut6t+mQcU6O2hiSv268DJCwavkXPi2GwujEfWICtlPrJS9jJ+9HAt/uZL5fUPkLevrz4Ylb5B+Er/Nw2ozPm92ry8Sl5/znKpgtf+/VHXR1J/Wxr46QbFnbt2x6k3n6mk8NAArd9zQgdPnlcOVxeVKZpXdcsV1OWkq3p5wi/pmofIOI7N5sJ4mIshDUIvLy9NnjxZZcqUMeLrnV5oaKiGDh2qAQMGKDY2Vs2bN1eePHkUExOjRYsWqUuXLurXr5/c3d0VGRmpnj17ql69eoqIiFBsbKxmzJih0NDQNOHvySef1MKFC9WiRQs1adJEMTExmjRpksqUKaPz58+nLufl5aUyZcros88+U8mSJeXn56eyZcuqbNmyRvxVZAsNmzTX2TMJ+n3zBv32yypduZKkgMAH1KhpS73wYneVr/SQ0SU6rbph+VWjVGCaaa2qBaX++b3vdqY2CL/dfFg5XF30UDF/NSjvIcmu2JMXNPb7nZr44x6d49mDmeanZUu19pef00z7Yv7c1D+/NvBtGoRZrHGTJ7V46XINGxKl2Z/OkIuLi6rXeESRg4elu3887g1ZKfORl8xp45oV+mPj2jTTln/7ReqfX+jxGg3CLLT0z2Py9nJTxaK+ql7cXzlcXXTqXKKW/Hlcn/56UH8ePpNm+cV/HFP8hSS9VDdUT1YsIBebTXuPn9eoH3br29+PGrQW1sCx2VwYj8xHVsp8ZKXs5cjhQ5Kk+LhT+nD0iFsuQ4MwczxeqZBqhRVIM61t7X+enzbs862pDcIZP+1R4pVkhRcPVMPKReRik/6Ou6jpy3frg2+2a8+RtNkK9w/HZnNhPMzDsFuMhoeHa/v27UZ9vdN7/fXXVbJkSY0dO1ZRUVGSpCJFiqhBgwZq1qxZ6nI9evSQ3W7X6NGj1a9fP1WoUEHffPONevXqJU9Pz9TlOnTooGPHjmny5MlaunSpypQpo9mzZ+uLL77QqlWr0nz31KlT1bNnT/Xp00dJSUkaNGgQIe4/hD9cQ+EP1zC6DEt6eszPt1/ouoUbDmnhhkOZWA0c+WbJT0aXgFuoXaeuatepe/sFcc/ISpmPvGQ+Yz79OsOfsXznyftQCSRpy8EEbTmYcFfv+W3/af22/3TmFIT/xLHZXBiPzEdWynxkpezj3XEf691xHxtdhiU1GvTDHS/7w+ZD+mEzvy0ZhWOzuTAe5mCz2425cHnLli1q3Lixhg4dqg4dOqTeggDGS0lJUWBgoFq2bKkpU6YYXc4dCwsLU+LVFH23apPRpeC6upFLjC4BN9k+5imjS8C/5PLg2GcWlSuEySYpOjra6FJSkZXMLTvmpbCwMF1ITNa0734xuhRc12PmZqNLwE22DmlodAmAaZGVcLeya1ZKSrZryc8cn82iXLd5RpeAm5ye38noEgDTMmNWuhOGpacOHTrIxcVFL730knr16qVChQrJy8srzTI2m03btm0zqEJruHz5sjw8PNLc8uHTTz/V6dOnVadOHeMKAwDA4shK5kFeAgDAfMhK5kFWAgAgezKsQejn5yd/f3+VKlXKqBIgad26derTp49at24tf39/bdmyRdOmTVPZsmXVunVro8sDAMCyyErmQV4CAMB8yErmQVYCACB7MqxB+O97i8MYwcHBKlKkiMaNG6fTp0/Lz89PL7zwgt555x25u7sbXR4AAJZFVjIP8hIAAOZDVjIPshIAANkTN2i3uODgYH3zzTdGlwEAAGBa5CUAAADHyEoAAGRPhjcIr1y5ol27dunMmTNKSUlJN79WrVoGVAUAAGAOZCUAAADHyEoAAAD3xrAGYUpKigYMGKAJEybo4sWLDpdLTk7OwqoAAADMgawEAADgGFkJAAAgY1yM+uLhw4dr1KhRateunT799FPZ7Xa98847mjRpksqXL68KFSpo6dKlRpUHAABgKLISAACAY2QlAACAjDGsQThjxgxFRERo4sSJatSokSQpPDxcL774otavXy+bzaYVK1YYVR4AAIChyEoAAACOkZUAAAAyxrAG4eHDh1WvXj1JkoeHhyTp8uXLkiR3d3e1a9dOs2bNMqo8AAAAQ5GVAAAAHCMrAQAAZIxhDUJ/f3+dP39ekpQ7d255e3vrwIEDaZaJj483ojQAAADDkZUAAAAcIysBAABkjJtRX1ypUiVt3Lgx9XXdunX1/vvvq1KlSkpJSdG4ceNUoUIFo8oDAAAwFFkJAADAMbISAABAxhh2BWGXLl2UmJioxMRESdKwYcOUkJCgWrVqqXbt2jp79qxGjx5tVHkAAACGIisBAAA4RlYCAADIGMOuIGzWrJmaNWuW+rpMmTLav3+/Vq1aJVdXV9WoUUN+fn5GlQcAAGAoshIAAIBjZCUAAICMMaxBeCs+Pj566qmnjC4DAADAlMhKAAAAjpGVAAAA7pzhDcJz587p4MGDio+Pl91uTze/Vq1aBlQFAABgDmQlAAAAx8hKAAAA98awBmFcXJx69OihL7/8UsnJyenm2+122Wy2W84DAABwdmQlAAAAx8hKAAAAGWNYg/DFF1/Ut99+q169eqlmzZrKmzevUaUAAACYDlkJAADAMbISAABAxhjWIPzxxx/Vp08fvfvuu0aVAAAAYFpkJQAAAMfISgAAABnjYtQX58yZU8HBwUZ9PQAAgKmRlQAAABwjKwEAAGSMYQ3Cdu3aadGiRUZ9PQAAgKmRlQAAABwjKwEAAGSMYbcYbdWqlVavXq1GjRqpS5cuKlKkiFxdXdMtV7lyZQOqAwAAMBZZCQAAwDGyEgAAQMYY1iB89NFHU/+8bNmydPPtdrtsNpuSk5OzsiwAAABTICsBAAA4RlYCAADIGMMahNOnTzfqqwEAAEyPrAQAAOAYWQkAACBjDGsQtm/f3qivBgAAMD2yEgAAgGNkJQAAgIxxMboASTp69Ki2bdumCxcuGF0KAACA6ZCVAAAAHCMrAQAA3D1DG4Rff/21SpcurcKFC6ty5cpav369JOnUqVOqVKmSFi1aZGR5AAAAhiIrAQAAOEZWAgAAuHeGNQi//fZbtWzZUgEBARo0aJDsdnvqvICAABUqVEgzZswwqjwAAABDkZUAAAAcIysBAABkjGENwsGDB6tWrVr65Zdf1L1793Tzq1evrq1btxpQGQAAgPHISgAAAI6RlQAAADLGsAbh9u3bFRER4XD+Aw88oBMnTmRhRQAAAOZBVgIAAHCMrAQAAJAxhjUIc+bM+Z8Pjz5w4ID8/f2zsCIAAADzICsBAAA4RlYCAADIGMMahHXr1tXMmTN19erVdPOOHTumKVOmqEGDBgZUBgAAYDyyEgAAgGNkJQAAgIwxrEE4bNgwHT58WFWqVNHkyZNls9m0dOlSvfnmmypXrpzsdrsGDRpkVHkAAACGIisBAAA4RlYCAADIGMMahKVKldIvv/wif39/vfXWW7Lb7Ro1apSGDx+ucuXKac2aNQoODjaqPAAAAEORlQAAABwjKwEAAGSMm5FfHhYWpuXLlys+Pl779u1TSkqKihUrpsDAQCPLAgAAMAWyEgAAgGNkJQAAgHtnaIPwhrx586pKlSpGlwEAAGBKZCUAAADHyEoAAAB3z7BbjErSyZMn1a9fP5UpU0Y5c+ZUzpw5VaZMGfXr10/Hjx83sjQAAADDkZUAAAAcIysBAADcO8MahNHR0SpXrpzGjBkjHx8ftW7dWq1bt5aPj4/GjBmj8uXLa/v27UaVBwAAYCiyEgAAgGNkJQAAgIwx7Baj3bt3V3JystavX5/uNhAbNmxQ48aN1bNnT61cudKgCgEAAIxDVgIAAHCMrAQAAJAxhl1BuGHDBr3yyiu3vEd81apV9corr2j9+vUGVAYAAGA8shIAAIBjZCUAAICMMaxBmC9fPnl6ejqc7+npqXz58mVhRQAAAOZBVgIAAHCMrAQAAJAxhjUIe/furYkTJ+rYsWPp5h05ckQTJ05U7969s74wAAAAEyArAQAAOEZWAgAAyJgsewbhmDFj0k3LnTu3ihcvrhYtWqh48eKSpL179+qrr75S8eLFZbfbs6o8AAAAQ5GVAAAAHCMrAQAA3F82exalJReXu79Y0WazKTk5OROqgTMKCwuTXdKWbdFGl4LrXv1mh9ElAKY2ulkZo0vAdZUrhMkmKTrauGMIWQmZjaxkPnmr9DC6BNwkfuOHRpcAmBZZCVZAVjIfflcyF37DMB+2EfOY90ozFfD2MDQr3Yssu4IwJiYmq74KAAAg2yErAQAAOEZWAgAAuL+yrEEYFBSUVV8FAACQ7ZCVAAAAHCMrAQAA3F93f38GAAAAAAAAAAAAANkWDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAsxC2rvqhTp053/R6bzaZp06ZlQjUAAADmQlYCAABwjKwEAABwf2VZg3DFihWy2Wx39Z67XR4AACC7IisBAAA4RlYCAAC4v7KsQRgbG5tVXwUAAJDtkJUAAAAcIysBAADcXzyDEAAAAAAAAAAAALCQLLuC0JF169Zp5cqVOnHihLp166YSJUro4sWL2rVrl0qWLKncuXMbXSIAAIBhyEoAAACOkZUAAADujWFXECYlJally5Z65JFH9MYbb2jcuHE6dOjQtaJcXNSgQQN98MEHRpUHAABgKLISAACAY2QlAACAjDGsQfjWW2/pu+++08SJE7V7927Z7fbUeZ6enmrdurW+/vpro8oDAAAwFFkJAADAMbISAABAxhjWIJw3b55efvlldenSRX5+funmP/jggzpw4IABlQEAABiPrAQAAOAYWQkAACBjDGsQnjhxQuXKlXM439XVVRcvXszCigAAAMyDrAQAAOAYWQkAACBjDGsQFilSRLt27XI4/9dff1Xx4sWzsCIAAADzICsBAAA4RlYCAADIGMMahG3bttXkyZP122+/pU6z2WySpClTpujzzz/XCy+8YFR5AAAAhiIrAQAAOEZWAgAAyBg3o774jTfe0Lp161SrVi09+OCDstls6tOnj06fPq3Dhw+rcePG6tOnj1HlAQAAGIqsBAAA4BhZCQAAIGMMu4LQ3d1dS5Ys0fTp01WsWDGVLl1aiYmJKl++vGbMmKFvv/1Wrq6uRpUHAABgKLISAACAY2QlAACAjDHsCkLp2q0f2rVrp3bt2hlZBgAAgCmRlQAAABwjKwEAANw7QxuEkpScnKzNmzcrNjZWkhQSEqLKlStzlhcAAIDISgAAAP+FrAQAAHBvDG0QzpgxQwMGDNCJEydkt9slXTv7KzAwUMOHD1enTp2MLA8AAMBQZCUAAADHyEoAAAD3zrAG4eTJk/Xyyy+rYsWKioyMVMmSJSVJu3fv1uTJk/Xiiy8qKSlJXbt2NapEAAAAw5CVAAAAHCMrAQAAZIzNfuMUqyxWrFgxFSlSRMuXL1eOHDnSzLty5Yrq1aunv//+WwcOHDCiPGRDYWFhskvasi3a6FJw3avf7DC6BMDURjcrY3QJuK5yhTDZJEVHm+cYQlbC/UZWMp+8VXoYXQJuEr/xQ6NLAEyLrAQrICuZD78rmQu/YZgP24h5zHulmQp4e5gqK90JF6O++NixY4qIiEgX4iQpR44catOmjY4fP25AZQAAAMYjKwEAADhGVgIAAMgYwxqElSpV0p49exzO37NnjypWrJh1BQEAAJgIWQkAAMAxshIAAEDGGPYMwvHjx6tJkyYqVqyYunTpIi8vL0nSpUuXNGnSJH3++edavHixUeUBAAAYiqwEAADgGFkJAAAgY7KsQVi+fPl001xdXdW3b1+99tprKliwoCTpyJEjunr1qgoUKKAOHTpo27ZtWVUiAACAYchKAAAAjpGVAAAA7q8saxD6+fnJZrOlmebv768SJUqkmRYcHJxVJQEAAJgGWQkAAMAxshIAAMD9lWUNwlWrVmXVVwEAAGQ7ZCUAAADHyEoAAAD3l4vRBQAAAAAAAAAAAADIOll2BaEjV65c0a5du3TmzBmlpKSkm1+rVi0DqgIAADAHshIAAIBjZCUAAIB7Y1iDMCUlRQMGDNCECRN08eJFh8slJydnYVUAAADmQFYCAABwjKwEAACQMYbdYnT48OEaNWqU2rVrp08//VR2u13vvPOOJk2apPLly6tChQpaunSpUeUBAAAYiqwEAADgGFkJAAAgYwxrEM6YMUMRERGaOHGiGjVqJEkKDw/Xiy++qPXr18tms2nFihVGlQcAAGAoshIAAIBjZCUAAICMMaxBePjwYdWrV0+S5OHhIUm6fPmyJMnd3V3t2rXTrFmzjCoPAADAUGQlAAAAx8hKAAAAGWNYg9Df31/nz5+XJOXOnVve3t46cOBAmmXi4+ONKA0AAMBwZCUAAADHyEoAAAAZ42bUF1eqVEkbN25MfV23bl29//77qlSpklJSUjRu3DhVqFDBqPIAAAAMRVYCAABwjKwEAACQMYZdQdilSxclJiYqMTFRkjRs2DAlJCSoVq1aql27ts6ePavRo0cbVR4AAIChyEoAAACOkZUAAAAyxrArCJs1a6ZmzZqlvi5Tpoz279+vVatWydXVVTVq1JCfn59R5QFZ7ufVqzRsSJS2bN4kV1dXPVytuqKGDFfFSpWMLs1yzscd075fl+jglp+V8HeMLp09LS+fABWpUF0Pteoq7wcKG12ipTAe5sQ+K/ORlYC02O+YR6F8vnq6QWU1ejRMpUIeUEDe3DoRd04/rdulEVOW6OCROKNLtCS2EXNhPDIfWQlIj32POfzx/Wyd2LddJ/ZtV8LRWMluV5d5W+Tm7mF0aZbG9mEebCPmYViD8FZ8fHz01FNPGV0GslhsbKxCQkI0ffp0dejQwehyDPHD4u/VqkUz+fj46Lnn20uSPp8/V/VqP6Iff1qth6pUMbhCa/lz8Vxt/Wqa8hYupqCH6sgjZ26d2B+tXSsWKWb9T2o+9FP5Fy1hdJmWwXiYD/ss45CVrImsxH7HbLq2qaV+HRto54Gj+v7n7Tp77pIqlymq9s2rq1m9Cnqs01jt2H/U6DIthW3EXBgP45CVrImsdA37HvP45ZMRkqQ8gQXlkTOPEi+cNbgisH2YC9uIeWRZg/Cvv/66p/cVLVr0PleCezF37lydOHFCvXv3NroUp5OUlKSe3bvK09NTq9b8ppKlSkmSXu7WQzUeDlev7l21dsNmg6u0lgdKlleLYbNVoHTaM4i2fTtTv854V2tnjlLTtz42qDrrYTzMhX1W5iErZW9kpczDfsd8Nv4Zq7odRmvdtpg003s+V1fv9ntaI/q00FM9JhhUnfWwjZgL45F5yErZG1kpc7HvMZcmb0xSvuJl5eWdV1+93UFHojfe/k3INGwf5sM2Yh5Z1iAMDg6WzWa76/clJydnQjW4W3PnztX27dsJcpngp+XL9Pfhw+r84kupByhJKlW6tNo8+5w+mTZFv2/dyuXuWajYw4/dcnr5Js9r/bzxOrprSxZXZG2Mh7mwz8o8ZKXsjayUedjvmM83K/+45fQP567SoO5Pqkal0CyuyNrYRsyF8cg8ZKXsjayUudj3mEtQ5ZpGl4CbsH2YD9uIeWRZg/CTTz65pyCH7Ofy5ctyd3eXi4uL0aVkC7/+skaSVKde/XTz6tZ/TJ9Mm6Jff1nDQcokXFxdJbEvMwvGI+uxz8o8ZCXrICvdHfY72cvVqymyy250GZbCNmIujEfmIStZB1np7rHvARxj+wAcy7IGoZXvAW6EyMhIRUVFae/evRo6dKi++uor2e12tWzZUh999JFy5syZuuzs2bM1duxY7dixQ15eXmrQoIFGjRqlIkWKSJLq1Kmj1atXS1JqGA8KClJsbKxWrVqlunXrat68edq+fbumT5+uo0eP6vTp00pJSdHw4cO1dOlSxcTEyMXFRY888ojeeecdVahQIev/Ukxq//59kqRixdKfaX1j2o1lYKyYjSuUdPG8Qhxc0YasxXgYg31W5iErZS2yUvbBfif7aFqnnHzyeOnrn343uhRLYRsxF8Yj85CVshZZKXth3wM4xvYBOJZlDUIYIyIiQiEhIRoxYoS2bNmiqVOnKl++fBo5cqQkadiwYXrrrbcUERGhzp076+TJkxo/frxq1aqlrVu3ytfXV2+88YbOnDmjw4cPa+zYsZKk3Llzp/meIUOGyN3dXf369VNiYqLc3d21Y8cOffXVV2rdurVCQkJ0/PhxTZ48WbVr19aOHTtUsGDBLP/7MKNzZ689hNXb2zvdvBvTzp45k6U1Ib2LCae0ZupwueZwV9U2PYwux/IYD+Owz4KzISuZH/ud7CGfXx6N+V9rXU68osETvze6HEthGzEXxgPOhqyUPbDvARxj+wAco0Ho5CpVqqRp06alvo6Li9O0adM0cuRIHTx4UIMGDdLQoUM1cODA1GVatmypSpUqacKECRo4cKAef/xxFSpUSPHx8WrXrt0tv+fy5cvatGmTvLy8UqeVK1dOe/bsSXNLiOeff16lS5fWtGnT9NZbb93TOoWFhd1y+v79+1UslOed4P67cvmifninpy6cPq46L0fJv2gJo0uyNMYDwP1EVgIyLqenu74Y20WFHsirlwfP0Y79R40uCQBwn5CVAABwXtzM28l17do1zeuaNWsqLi5OZ8+e1cKFC5WSkqKIiAidOnUq9Z/8+fOrRIkSWrly5R1/T/v27dOEOEny8PBIDXHJycmKi4tT7ty5VapUKW3ZsiXjK+ck8tw4U+X62Sw3uzHN28cnS2vCP64mXtbiEd11fO8fqv5CP5V5rJXRJVka42E89llwNmQl82O/Y26eHjn05QcvqWr5EA0Ys0gzFv1mdEmWwzZiLowHnA1ZKXtg3wM4xvYBOMYVhE6uaNGiaV7nzZtXkhQfH6+9e/fKbrerRIlbX32TI0eOO/6ekJCQdNNSUlL0wQcfaMKECYqJiVFycnLqPH9//zv+7H+Ljo6+5fSwsDDZ7/lTjRMaWlySdODAflWqXDnNvAMH9qdZBlkr+UqSfni3l/7evkFVnumuSk91NLokS2M8zIF9FpwNWcn82O+Yl3sON302+kXVqVpKgyd+p/dn/WR0SZbENmIujAecDVkpe2DfAzjG9gE4xhWETs7V1fWW0+12u1JSUmSz2bRkyRItW7Ys3T+TJ0++4+/591lekjR8+HD17dtXtWrV0uzZs7V06VItW7ZMYWFhSklJued1cjaPPFpTkrRqRfofVFb+tDzNMsg6yVevaOnovjr0+6+q1LyTqkR0M7okS2M8zIN9FpwNWcn82O+Yk5ubi2a/20kNHimj0dOXacTHS4wuybLYRsyF8YCzIStlD+x7AMfYPgDHuILQwkJDQ2W32xUSEqKSJUv+57I2m+2uP3/BggWqW7dumnvVS1JCQoICAgLu+vOcVb36j6lQ4cKaO2eWer7SRyVLlZIk7d61S/PnzVHFipVUsVIlg6u0lpTkZC3/4HXFblypco2fU/XnXzW6JEtjPMyFfRashKxkDux3zMfFxabpQ9uraZ3ymjBvld4c97XRJVka24i5MB6wErKSebDvARxj+wAco0FoYS1bttSAAQMUFRWl2bNnpwlrdrtdp0+fTr1lQ65cuXTmzJm7+nxXV1fZ7WlvzvDFF1/o77//VvHiXLZ9g4eHh8Z9OFGtWz6lOjWrK6JNW0nS5/PnKiUlReM+mmRwhdaz6YuJ2r92iTy988ojl7c2fPZRumWqPtPdgMqsifEwF/ZZsBKykjmw3zGfgV2eUKuG4ToZf07xZy/qjZcap1tm2OTFBlRmTWwj5sJ4wErISubBvsdctiycovi/YyRJ8X8fkCStmjhItuvP1KzRvr+8vPMaVp/VsH2YD9uIedAgtLDQ0FANHTpUAwYMUGxsrJo3b648efIoJiZGixYtUpcuXdSvXz9JUnh4uD777DP17dtXVapUUe7cudW0adP//Pwnn3xSgwcPVseOHVWjRg39+eefmjNnjooVK5YVq5etNG7ypBYvXa5hQ6I0+9MZcnFxUfUajyhy8LB098ZG5jt38ogk6fLZeG36YuItl6EhlXUYD/NhnwWrICuZB/sdcylawE+SFJg3zy2bgxINwqzGNmIujAesgqxkLux7zOOv33/VkeiNaabt+fnb1D9XeaY7zY8sxvZhLmwj5kGD0OJef/11lSxZUmPHjlVUVJQkqUiRImrQoIGaNWuWuly3bt30+++/a/r06Ro7dqyCgoJuG+QGDhyoCxcuaO7cufrss89UuXJlff/993r99dczdZ2yq9p16qp2nbpGlwFJ9XsOV/2ew40uA9cxHubEPgtWQVYyD/Y75tFl0Gx1GTTb6DLwL2wj5sJ4wCrISubCvsccmg+eYXQJuAW2D/NgGzEPm/3f1+oD2VRYWJjskrZsiza6FFz36jc7jC4BMLXRzcoYXQKuq1whTDZJ0dEcQ+C8yErmk7dKD6NLwE3iN35odAmAaZGVYAVkJfPhdyVz4TcM82EbMY95rzRTAW+PbJeVXIwuAAAAAAAAAAAAAEDWoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgITQIAQAAAAAAAAAAAAuhQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgITQIAQAAAAAAAAAAAAuhQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQtyMLgCA8xrdrIzRJQCmlrdKD6NLwHWJB47qwWIFjC4DyHS7Dhxl32Mi8Rs/NLoEAABwk2NnE/XqNzuMLgPXPVeO/0cD/gvbiHks9syerTauIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgITQIAQAAAAAAAAAAAAuhQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgITQIAQAAAAAAAAAAAAuhQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAETOLn1avU8LG6CsybR/kDfPXUk0/o961bjS7L0hgTc2E8zKPbs7U1bcgL+n3hm7qweZwubf1QHu5uRpcFwInl9c6pMf9rrTWz+ungTyOUsH6sdn4Xqbmj/k+VHixidHmWxbHZXBgPc2E8AGSl83HH9Ps3M/R1ZCfNfLGuJj1TQTO71NeKj97U2eOHjS7Pcr74dLIG9+uqZxs+rEdL+euRkn5KTLxsdFmWx7HZPNhGzIMGITLMZrMpMjLyjpYNDg5Whw4d0kzbu3evGjRoIB8fH9lsNn311Vf3vUaz+2Hx93qiQX39+cc2Pfd8e7Vp204bN6xXvdqPaNPGjUaXZ0mMibkwHuYy+rXWavtkVXl65NCZ8wQ44HbIShkX6JdH7Zo+rPizl7Ro+VaNm71S6/+IVYNHymjNrP5q+Vglo0u0HI7N5sJ4mAvjAdwdslLG/bl4rtbOHKWL8ScV9FAdVXjyBfkWDNKuFYv0Rf/Wivtrr9ElWsr7Qwdo6TefKynpsnLn8Ta6HIhjs9mwjZgHp/vjvlu7dq1+/PFH9e7dW76+vrddvn379oqJidGwYcPk6+urhx56KPOLNJGkpCT17N5Vnp6eWrXmN5UsVUqS9HK3HqrxcLh6de+qtRs2G1yltTAm5sJ4mM9TPSZoc/RBxSVc0NIpr6jWQyWMLgnIVshKd2//oZMqUPs1JSenpJleMvgBrZv3Pw3p1UwLl3P2b1bh2GwujIe5MB5AxpGV7t4DJcurxbDZKlA67UlT276dqV9nvKu1M0ep6VsfG1Sd9bw35TM9WK6yfP381aNdU23d8KvRJVkax2bzYRsxD64gRIZdunRJb775ZurrtWvXKioqSgkJCemW3b17t6ZMmZLmvb/99pv+7//+Tz169FC7du1UuHDhrCjbNH5avkx/Hz6sts89n3qAkqRSpUurzbPPaevWLVzunsUYE3NhPMznx193KC7hgtFlANkGWSnjkpNT0jUHJWlP7HHtijmuoIL+BlRlXRybzYXxMBfGA7h7ZKWMK/bwY+mag5JUvsnzcvPw0tFdWwyoyrqq135cvn7kU7Pg2Gw+bCPmQYMQGebp6Sk3tzu7GNXDw0M5cuRIfX3y5ElJuqMzwpzVr7+skSTVqVc/3by69R9LswyyBmNiLowHgOyOrJR5ihbwU4mgfNoVc8zoUiyFY7O5MB7mwngAd4+slLlcXF3l4sJN5GBdHJsBx2gQOpnIyEjZbDbt2rVLERER8vb2lr+/v1555RVdvvzPc6KuXr2qIUOGKDQ0VB4eHgoODtbAgQOVmJiY5vM2bdqkhg0bKiAgQF5eXgoJCVGnTp3SLHPzveIjIyPVv39/SVJISIhsNptsNptiY2Mlpb1XfGRkpIKCgiRJ/fv3l81mU3Bw8P3/SzG5/fv3SZKKFQtNN+/GtBvLIGswJubCeAC4n8hK2VuBQB+98VJjvd2tiT6Oaqf1n70uu92uviO/MLo0S+HYbC6Mh7kwHsjuyErOJWbjCiVdPK9C5R42uhTAMBybAcc4fcRJRUREKDg4WCNGjNC6des0btw4xcfH69NPP5Ukde7cWTNnzlSrVq306quvav369RoxYoR27typRYsWSZJOnDihBg0aKDAwUK+//rp8fX0VGxurhQsXOvzeli1bas+ePZo3b57Gjh2rgIAASVJgYOAtl/X19VWfPn307LPPqnHjxsqdO3cm/G2Y27mzZyVJ3t7pH8h6Y9rZM2eytCarY0zMhfEAkBnIStlTgUAfvdm1cerrE6fPqePAT/Tzpr0GVmU9HJvNhfEwF8YDzoKslP1dTDilNVOHyzWHu6q26WF0OYBhODYDjtEgdFIhISH6+uuvJUndu3eXt7e3JkyYoH79+slut2vmzJnq3Llz6n3bu3Xrpnz58um9997TypUrVbduXa1du1bx8fH68ccf0zzgeejQoQ6/t3z58qpcubLmzZun5s2b/+eZW+XLl5e3t7f69OmjypUrq127dne0bmFhYbecvn//fhULTX8mCAAAwL9ZNSvJlvOOPsOstuz4S16VeiiHm6uKFQnQK8/X19cfvqw+I7/Q1AW/GF0eAABOw6pZKWegczy/8Mrli/rhnZ66cPq46rwcJf+iJYwuCQBgQtxi1El17949zeuePXtKkhYvXqzFixdLkvr27ZtmmVdffVWS9P3330v65/7t3333na5cuZKZ5Vpanhtnqlw/m+VmN6Z5+/hkaU1Wx5iYC+MBIDOQlbK3K1eTtTvmuLoNnqsV63drVL+nVTCQY0FW4dhsLoyHuTAecBZkpezrauJlLR7RXcf3/qHqL/RTmcdaGV0SYCiOzYBjNAidVIkSac8MCg0NlYuLi2JjY3Xw4EG5uLioePHiaZbJnz+/fH19dfDgQUlS7dq19fTTTysqKkoBAQF66qmnNH369HT3k89q0dHRt/wnNJtePRgaem0cDhzYn27ejWk3lkHWYEzMhfEAkBnISs5j9cY98vTIoYfKBhldimVwbDYXxsNcGA84C7JS9pR8JUk/vNtLf2/foCrPdFelpzoaXRJgOI7NgGM0CC3CZrPd0bR/z1+wYIF+++039ejRQ3///bc6deqk8PBwnT9/PrNKtZxHHq0pSVq14qd081b+tDzNMsgajIm5MB4AsgJZKfvKH3DtjOCrySkGV2IdHJvNhfEwF8YDzoqsZH7JV69o6ei+OvT7r6rUvJOqRHQzuiTAFDg2A47RIHRSe/fuTfN63759SklJUXBwsIKCgpSSkpJumePHjyshIUFBQWnPvq5WrZqGDRumTZs2ac6cOYqOjtb8+fMdfvftAiLSqlf/MRUqXFhz58zSnt27U6fv3rVL8+fNUcWKlVSxUiUDK7QexsRcGA8AmYGslL08WCy/cri5pptetkRBvfBUdV24lKi1W9OfEYzMwbHZXBgPc2E84CzIStlLSnKyln/wumI3rlS5xs+p+vOvGl0SYBocmwHH3IwuAJnjo48+UoMGDVJfjx8/XpL0xBNPSJIGDhyo999/X5MnT05dZsyYMZKkJk2aSJLi4+Pl6+ubJphVrFhRkv7zdhC5cuWSJCUkJGR8RSzAw8ND4z6cqNYtn1KdmtUV0aatJOnz+XOVkpKicR9NMrhC62FMzIXxMJ9+HR9XyeAHJCn13xPeaqvklGtX7wwYu0hxCRcMqw+4E2Sl7KVTy0fUpnEV/fb7fh08clrJKSkqEfSAGtR4UDabTS8PnquEc5eMLtMyODabC+NhLowHnAVZKXvZ9MVE7V+7RJ7eeeWRy1sbPvso3TJVn+l+i3ciM8ya/L4OHrjWQL/x75Fv9JaL67UT3nr8b7B8/fwNq89qODabD9uIedAgdFIxMTFq1qyZGjVqpN9++02zZ89W27ZtVaFCBUlS+/bt9fHHHyshIUG1a9fWhg0bNHPmTDVv3lx169aVJM2cOVMTJkxQixYtFBoaqnPnzmnKlCny9vZW48aNHX53eHi4JOmNN95QmzZtlCNHDjVt2jQ14CG9xk2e1OKlyzVsSJRmfzpDLi4uql7jEUUOHqZKlSsbXZ4lMSbmwniYy+M1yqjWQ2mfSdL2yaqpfx46aTENQpgeWSl7WbR8q3y9c+rh8iGqU7WU3HO46njcOX25bKs+nLNSm6IPGl2i5XBsNhfGw1wYDzgDslL2cu7kEUnS5bPx2vTFxFsuQ4Mw66xf85O2bvg1zbSl33ye+uf/6/k/mh9ZjGOzubCNmAcNQif12Wef6e2339brr78uNzc39ejRQ6NGjUqdP3XqVBUrVkwzZszQokWLlD9/fg0YMECDBg1KXeZGwJs/f76OHz8uHx8fVa1aVXPmzFFISIjD765SpYqGDBmiSZMmacmSJUpJSVFMTAxB7jZq16mr2nXqGl0GbsKYmAvjYR4NX/zA6BKADCMrZS9rfz+gtb8fMLoM/AvHZnNhPMyF8UB2R1bKXur3HK76PYcbXQau+3D2t0aXgFvg2GwebCPmYbPb7Xaji8D9ExkZqaioKJ08eVIBAQFGl5OlwsLCZJe0ZVu00aUAwB3JW6WH0SXgusRdc/VgsQKKjuYY4uysnpV2Hjgqj9JtjS4F18Vv/NDoEgDgjlSuECabRFayAKtnpaNnE/XsB98YXQque65cAaNLwE0qh+Q1ugT8y5aYeKNLwHXPNa6unO6u2S4ruRhdAAAAAAAAAAAAAICsQ4MQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CB0MpGRkbLb7Za7TzwAAMCdICsBAAA4RlYCAMA6aBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgITQIAQAAAAAAAAAAAAuhQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgITQIAQAAAAAAAAAAAAuhQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC7HZ7Xa70UUA90OePHmUdOWKQkNDjS4FAO7IrgNHjS4B19kTzyh3rpw6d+6c0aUAmSZPnjw6f+GibB4+RpeC60oXK2B0CQBwR/bv3y/3HDnISnBqefLk0cXLifLJX9ToUnCdj6eb0SXgJl7urkaXgH+5lJRsdAm47u+/YuTh7p7tshJ7WTiNXLlySRcuyGZ0IRm0f/9+SaLRaRKMh7k423g86AQ/DDvLmPz115VrxxHAid34b7xo0ey973GW/Y6zYDzMhzExF2cZD/ccOchKcHo3/hsv4O1hcCUZ4yz7HWfBeJiPM41JTido2jrLeHi4u2fLrMQVhIDJhIWFSZKio6MNrgQS42E2jIf5MCYAshr7HXNhPMyHMTEXxgNAVmO/Yy6Mh/kwJubCeBiLZxACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgITa73W43uggAAAAAAAAAAAAAWYMrCAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBEzIZrMpMjIy9XVkZKRsNptOnTplXFEAAAAmQVYCAABwjKwEALgTNAiBLLB27VpFRkYqISHB6FIApzd37ly9//77RpcBALgLZCUg65CVACD7ISsBWYu8BKugQQhkgbVr1yoqKoogB2QBQhwAZD9kJSDrkJUAIPshKwFZi7wEq6BBCAAAAAAAAAAAAFgIDUIgk0VGRqp///6SpJCQENlsNtlsNsXGxioxMVF9+vRRYGCg8uTJo2bNmunw4cN39LkHDx5U8eLFVbZsWR0/fjwzV8Fp3Ljn/r59+9ShQwf5+vrKx8dHHTt21MWLF9MsO3v2bIWHh8vLy0t+fn5q06aNDh06lO4zP/roIxUrVkxeXl6qWrWq1qxZozp16qhOnTpZtFbZ3/0clzp16uj777/XwYMHU7e14ODgLF6j7OvGWOzatUsRERHy9vaWv7+/XnnlFV2+fDl1uatXr2rIkCEKDQ2Vh4eHgoODNXDgQCUmJqb5vE2bNqlhw4YKCAiQl5eXQkJC1KlTp6xeLQAmR1YyD7KSOZGVzIW8BCCrkZXMg6xkXuQl8yArZS9uRhcAOLuWLVtqz549mjdvnsaOHauAgABJUmBgoDp37qzZs2erbdu2qlGjhlasWKEmTZrc9jP379+vevXqyc/PT8uWLUv9TNyZiIgIhYSEaMSIEdqyZYumTp2qfPnyaeTIkZKkYcOG6a233lJERIQ6d+6skydPavz48apVq5a2bt0qX19fSdLEiRPVo0cP1axZU3369FFsbKyaN2+uvHnzqnDhwgauYfZ0P8bljTfe0JkzZ3T48GGNHTtWkpQ7d24jVytbioiIUHBwsEaMGKF169Zp3Lhxio+P16effipJ6ty5s2bOnKlWrVrp1Vdf1fr16zVixAjt3LlTixYtkiSdOHFCDRo0UGBgoF5//XX5+voqNjZWCxcuNHLVAJgQWcl8yErmRFYyF/ISgKxCVjIfspJ5kZfMg6yUTdgBZLpRo0bZJdljYmJSp/3+++92SfZu3bqlWbZt27Z2SfZBgwalThs0aJBdkv3kyZP2nTt32gsWLGivUqWK/fTp01m0Bs7hxt9jp06d0kxv0aKF3d/f32632+2xsbF2V1dX+7Bhw9Is8+eff9rd3NxSpycmJtr9/f3tVapUsV+5ciV1uRkzZtgl2WvXrp25K+NE7ue42O12e5MmTexBQUGZXrczujEWzZo1SzO9W7dudkn2bdu2pe67OnfunGaZfv362SXZV6xYYbfb7fZFixbZJdk3btyYZfUDyL7ISuZAVjInspK5kJcAGIGsZA5kJfMiL5kHWSl74RajgEEWL14sSerVq1ea6b1793b4nu3bt6t27doKDg7W8uXLlTdv3sws0Wl17do1zeuaNWsqLi5OZ8+e1cKFC5WSkqKIiAidOnUq9Z/8+fOrRIkSWrlypaRrl7fHxcXpxRdflJvbPxdjP/fcc4zLPbof44L7o3v37mle9+zZU9K1/daNfVffvn3TLPPqq69Kkr7//ntJSj0j8rvvvtOVK1cys1wAToqsZByykjmRlcyFvATAaGQl45CVzIu8ZB5kpeyBW4wCBjl48KBcXFwUGhqaZnqpUqUcvqdp06Z64IEHtHTpUi5tz4CiRYumeX0jeMXHx2vv3r2y2+0qUaLELd+bI0cOSdfGT5KKFy+eZr6bmxv3Jb9H92NccH/8++85NDRULi4uio2NlSS5uLik+28/f/788vX1Td02ateuraefflpRUVEaO3as6tSpo+bNm6tt27by8PDIkvUAkL2RlYxDVjInspK5kJcAGI2sZByyknmRl8yDrJQ90CAEspGnn35aM2fO1Jw5c/TSSy8ZXU625erqesvpdrtdKSkpstls+uGHH265HAE68zAu5mWz2e5o2r/nL1iwQOvWrdO3336rpUuXqlOnTho9erTWrVvHmAHIFGSl+4NjsjkxLuZGXgKQHZCV7g+OyebF2JgXWcmcaBACWeBWO7ugoCClpKRo//79ac7u2r17t8PPGTVqlNzc3NStWzflyZNHbdu2zZR6rSw0NFR2u10hISEqWbKkw+WCgoIkSfv27VPdunVTp1+9elWxsbEqX758ptdqJXc6LtLtwwVub+/evQoJCUl9vW/fPqWkpCg4ODg1VO/du1cPPvhg6jLHjx9XQkJC6rZxQ7Vq1VStWjUNGzZMc+fO1XPPPaf58+erc+fOWbY+AMyPrJR9kJXMiayU9chLALISWSn7ICuZF3kpa5GVsgeeQQhkgVy5ckmSEhISUqc98cQTkqRx48alWfb99993+Dk2m00ff/yxWrVqpfbt2+ubb76577VaXcuWLeXq6qqoqCjZ7fY08+x2u+Li4iRJDz30kPz9/TVlyhRdvXo1dZk5c+YoPj4+S2u2gjsdF+na9nbmzJmsLtGpfPTRR2lejx8/XtK1/Vbjxo0lpd9XjRkzRpLUpEkTSddu3/HvsapYsaIkKTEx8X6XDCCbIytlH2QlcyIrZT3yEoCsRFbKPshK5kVeylpkpeyBKwiBLBAeHi5JeuONN9SmTRvlyJFDTZs21bPPPqsJEybozJkzqlGjhn766Sft27fvPz/LxcVFs2fPVvPmzRUREaHFixerXr16WbEalhAaGqqhQ4dqwIABio2NVfPmzZUnTx7FxMRo0aJF6tKli/r16yd3d3dFRkaqZ8+eqlevniIiIhQbG6sZM2YoNDSUM43uszsdF+na9vbZZ5+pb9++qlKlinLnzq2mTZsavAbZS0xMjJo1a6ZGjRrpt99+0+zZs9W2bVtVqFBBktS+fXt9/PHHSkhIUO3atbVhwwbNnDlTzZs3Tz3zcebMmZowYYJatGih0NBQnTt3TlOmTJG3t3dqEASAG8hK2QdZyZzISlmPvAQgK5GVsg+yknmRl7IWWSmbsAPIEkOGDLEXKlTI7uLiYpdkj4mJsV+6dMneq1cvu7+/vz1Xrlz2pk2b2g8dOmSXZB80aFDqewcNGmSXZD958mTqtIsXL9pr165tz507t33dunUGrFH2c6u/R7vdbp8+fXrqmNzw5Zdf2h999FF7rly57Lly5bKXLl3a3r17d/vu3bvTvHfcuHH2oKAgu4eHh71q1ar2X3/91R4eHm5v1KhRVqySU7jf43L+/Hl727Zt7b6+vnZJ9qCgoCxak+zvxljs2LHD3qpVK3uePHnsefPmtffo0cN+6dKl1OWuXLlij4qKsoeEhNhz5MhhL1KkiH3AgAH2y5cvpy6zZcsW+7PPPmsvWrSo3cPDw54vXz77k08+ad+0aZMRqwYgGyArGY+sZE5kJXMhLwEwClnJeGQl8yIvmQdZKXux2e3/ukYTAHDPUlJSFBgYqJYtW2rKlClGlwPclcjISEVFRenkyZMKCAgwuhwAgBMiKyG7Iy8BADITWQnZHVkpe+EZhABwjy5fvpzuPtiffvqpTp8+rTp16hhTFAAAgEmQlQAAABwjKwEwGs8gBIB7tG7dOvXp00etW7eWv7+/tmzZomnTpqls2bJq3bq10eUBAAAYiqwEAADgGFkJgNFoEALAPQoODlaRIkU0btw4nT59Wn5+fnrhhRf0zjvvyN3d3ejyAAAADEVWAgAAcIysBMBoPIMQAAAAAAAAAAAAsBCeQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAD3qE6dOipbtux9+7zY2FjZbDa999579+0zs7MZM2bIZrMpNjb2rt8bGRkpm812/4sCAAB3jKyUuchKAABkb2SlzEVWAm6PBiEAS1q7dq0iIyOVkJBgdCkAAACmQ1YCAABwjKwEwBnQIARgSWvXrlVUVBRBDgAA4BbISgAAAI6RlQA4AxqEAAAAAAAAAAAAgIXQIARgOZGRkerfv78kKSQkRDabLd09yWfPnq3w8HB5eXnJz89Pbdq00aFDh275eZs3b1aNGjXk5eWlkJAQTZo0Kc38pKQkvf322woPD5ePj49y5cqlmjVrauXKlbet1W63q0uXLnJ3d9fChQslSX/88Yc6dOigYsWKydPTU/nz51enTp0UFxeXbj1tNpv27dunDh06yNfXVz4+PurYsaMuXrx42+++cS/8P/74Q7Vr11bOnDlVvHhxLViwQJK0evVqPfzww/Ly8lKpUqW0fPnydJ+xdetWPfHEE/L29lbu3LlVv359rVu3Lt1y0dHRqlevnry8vFS4cGENHTpUKSkpt6zrhx9+UM2aNZUrVy7lyZNHTZo0UXR09G3XBwAA3BmyElkJAAA4RlYiKwHOggYhAMtp2bKlnn32WUnS2LFjNWvWLM2aNUuBgYGS/r+9u4+psvzjOP6Rg4hyPIfWIBPrpAzN/MeyBS0EbE4c0HZwQaeaRm2l5R/xh7paM2I+EIfZarkKV1FShlvB2swn5tpaM2nmyFbDnB56GDNQMVEXD53v74/G/fP2oPmzH2ad92tj4/7e13Xd13Vg47NdN/ctrVu3TkuWLFFWVpZeeuklVVZWas+ePcrLy4t5dERvb6+Kioo0Z84chcNhTZkyRU8++aTefvttp83p06f15ptvqqCgQLW1tXrhhRfU09OjwsJCtbe3X3Sev//+uyoqKrR582a1tLRo0aJFkqTW1lYdPXpUjz76qF599VWFQiE1NTWpqKhIZhYzTnl5ufr6+lRTU6Py8nK98847qq6uvqzPqre3VyUlJcrOzlY4HNa4ceMUCoW0detWhUIhFRUV6cUXX9TZs2d1//33q6+vz+n77bffau7cufr666+1atUqrV69WpFIRAUFBWpra3PaHTt2TPPmzVN7e7ueeeYZVVZWavPmzXrllVdi5tPY2Kji4mJ5vV7V1tZq9erV+u6775Sbm3tFL50GAACxyEpkJQAAcHFkJbIS8K9hABCH6urqTJJFIhFXvbOz0zwej61bt85V/+abbywxMdFVz8/PN0m2YcMGp9bf32+zZ8+29PR0GxgYMDOzoaEh6+/vd43X29trN9xwgz322GNOLRKJmCSrq6uzwcFBe+CBB2z8+PG2a9cuV99z587FrOeDDz4wSfbZZ585taqqKpPkuoaZWWlpqV1//fWX+nhc69uyZYtT6+joMEmWkJBg+/btc+q7du0ySdbQ0ODUgsGgJSUl2ZEjR5xaV1eXTZw40fLy8pxaZWWlSbK2tjan1t3dbX6/3/Uz6uvrs9TUVHv88cdd8zx27Jj5/X5XfXjtAADgypCVyEoAAODiyEpkJeDfgP8gBIDzNDc3KxqNqry8XMePH3e+Jk2apKysrJjHNyQmJmrp0qXOcVJSkpYuXaru7m599dVXkiSPx6OkpCRJUjQa1cmTJzU0NKQ777xTBw4ciJnDwMCAysrKtG3bNm3fvl0LFixwnR8/frzz/W+//abjx48rJydHkkYcb9myZa7juXPn6sSJEzp9+vSffh5er1ehUMg5njFjhlJTUzVz5kxlZ2c79eHvjx49KumPu9R2796tYDCoadOmOe1uvPFGPfTQQ/r888+d62/fvl05OTm66667nHZpaWl6+OGHXXNpbW3VqVOn9OCDD7p+Nh6PR9nZ2Zf1aA0AAPDXkJXcyEoAAOB8ZCU3shJwbUv8uycAANeSw4cPy8yUlZU14vmxY8e6jidPnqyUlBRXbfr06ZKkzs5OJ2C9++672rBhgzo6OjQ4OOi0nTp1asw1ampqdObMGe3YsUMFBQUx50+ePKnq6mo1NTWpu7vbde7XX3+NaX/zzTe7jq+77jpJfzzmwefzjbjOYVOmTNGYMWNcNb/fr5tuuimmNjymJPX09OjcuXOaMWNGzJgzZ85UNBrVTz/9pFmzZumHH35whcJhF/Y9fPiwJOnee+8dca5/thYAAPDXkZXcyEoAAOB8ZCU3shJwbWODEADOE41GNWbMGO3YsUMejyfmvNfr/Z/HfO+991RRUaFgMKiVK1cqPT1dHo9HNTU1OnLkSEz7wsJC7dy5U+FwWAUFBUpOTnadLy8v1969e7Vy5UrNnj1bXq9X0WhUCxcuHPEFzCOtQ9KIz5W/3L5/ZcwrNby2xsZGTZo0KeZ8YiJ/0gAAGG1kpcvrS1YCACA+kZUury9ZCbg28FsPIC5dePfSsMzMTJmZpk6d6tyxdSldXV06e/as626v77//XpJ0yy23SJI+/PBDTZs2Tc3Nza7rVlVVjThmTk6Oli1bppKSEpWVlamlpcUJKb29vdqzZ4+qq6v1/PPPO32G74K6VqSlpWnChAk6dOhQzLmOjg4lJCQ4d4sFAoER539h38zMTElSenq65s+fPwqzBgAAw8hKo4usBADAPxtZaXSRlYCrg3cQAohLw8Hr1KlTrvqiRYvk8XhUXV0dc9eSmenEiROu2tDQkOrr653jgYEB1dfXKy0tTXPmzJH037uizh+vra1NX3zxxUXnN3/+fDU1NWnnzp1avHixc5fTSGNJ0ssvv/xnS76qPB6PFixYoI8//lidnZ1O/ZdfftGWLVuUm5vrPLqhqKhI+/bt05dffum06+np0fvvv+8as7CwUD6fT+vXr3c9TuP8PgAA4P+DrDS6yEoAAPyzkZVGF1kJuDr4D0IAcWk4ZD333HMKhUIaO3as7rvvPmVmZmrt2rV69tln1dnZqWAwqIkTJyoSiailpUVPPPGEVqxY4YwzefJk1dbWqrOzU9OnT9fWrVvV3t6uTZs2Oc+VLykpUXNzs0pLS1VcXKxIJKI33nhDt912m86cOXPROQaDQTU0NGjJkiXy+Xyqr6+Xz+dTXl6ewuGwBgcHlZGRod27dysSiYzuB3YF1q5dq9bWVuXm5uqpp55SYmKi6uvr1d/fr3A47LRbtWqVGhsbtXDhQj399NNKSUnRpk2bFAgEdPDgQaedz+fT66+/rsWLF+uOO+5QKBRSWlqafvzxR33yySe65557tHHjxr9jqQAA/OuQlUYfWQkAgH8ustLoIysBV4EBQJxas2aNZWRkWEJCgkmySCTinPvoo48sNzfXUlJSLCUlxW699VZbvny5HTp0yGmTn59vs2bNsv3799vdd99tycnJFggEbOPGja7rRKNRW79+vQUCARs3bpzdfvvttm3bNnvkkUcsEAg47SKRiEmyuro6V//XXnvNJNmKFSvMzOznn3+20tJSS01NNb/fb2VlZdbV1WWSrKqqyulXVVVlkqynp8c1XkNDQ8x6RzK8vgsFAgErLi6OqUuy5cuXu2oHDhywwsJC83q9NmHCBJs3b57t3bs3pu/BgwctPz/fkpOTLSMjw9asWWNvvfXWiPP89NNPrbCw0Px+vyUnJ1tmZqZVVFTY/v37Y9YOAACuHFkpYpdCVgIAIL6RlSJ2KWQl4No3xmwU3/wJAAAAAAAAAAAA4JrCOwgBAAAAAAAAAACAOMIGIQAAAAAAAAAAABBH2CAEAAAAAAAAAAAA4ggbhAAAAAAAAAAAAEAcYYMQAAAAAAAAAAAAiCNsEAIAAAAAAAAAAABxhA1CAAAAAAAAAAAAII6wQQgAAAAAAAAAAADEETYIAQAAAAAAAAAAgDjCBiEAAAAAAAAAAAAQR9ggBAAAAAAAAAAAAOIIG4QAAAAAAAAAAABAHGGDEAAAAAAAAAAAAIgjbBACAAAAAAAAAAAAcYQNQgAAAAAAAAAAACCOsEEIAAAAAAAAAAAAxBE2CAEAAAAAAAAAAIA4wgYhAAAAAAAAAAAAEEfYIAQAAAAAAAAAAADiyH8AJMF1sfEoTR8AAAAASUVORK5CYII=", V4 = "data:image/png;base64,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Ublz55anp6eCg4NVunRpPfvss1q6dKmzwwMAAA/Y3flZYn88/A0grXk4OwAAD6ebN2+qdevWWrFihXr37q0JEybIzY1nDnBvzZo1U+XKlWUYhk6fPq158+bp3XffVVhY2AO5MdamTRtVr15d+fLlu+/zAgAgvSlVqpTat28vKS6fO3nypNauXatFixZpyJAhmjJlipo1a+bkKB9NixcvVuvWrWUYhpo0aaISJUpIkvbu3atZs2bp3LlzatKkiZOjBAAAD9LAgQNt/n/16lWNGTNGISEhdgXB8uXLP7jAHlKrVq2Sp6ens8MAHhoUCAEk240bN9SsWTOtW7dOr776qkaNGpXmTQLg0dW8eXP16dPH/P+wYcNUvnx5LVu2TKtXr1b9+vXv6/z9/f3l7+9/X+cBAEB6Vbp0abvmNu/cuaMJEyaoX79+ateunTZs2KDKlSs7J8BHWN++fSVJa9euVc2aNW36RUREaMeOHc4ICwAAONHdednRo0c1ZswY5c+f/5FvIv1+KFSokLNDAB4qvO4DIFmuXbumRo0aad26dXr33Xc1evRou+Lg33//rc6dOytHjhzy9vZW4cKFNWjQILsmJC9cuKAhQ4aoevXqypo1q7y9vVW0aFF98MEHioyMtJt3/vz5lT9/fl2+fFnPPPOMsmbNqsyZM6t169Y6ffq0pLgbLrVr15avr69y5sypwYMHyzAMm+kcPXpU77zzjipWrKjAwEBlyJBBZcqU0ciRIxUbG2s3X4vFotDQUJ08eVJPPvmkAgIClClTJrVr105nzpyxGTY2NlZff/21mjRpojx58sjLy0u5c+dWz549dfLkSbtp9+jRQxaLRYcPH9bw4cNVoEABeXt7q2zZslq0aFHSNsp/li9frmrVqilDhgzKmTOnXn31Vd28edPhsEuWLNFTTz2lQoUKycfHR4GBgWratKk2bdpkN6y1adApU6Zo/vz5qlixonx8fJQvXz4NHz48WTE6kj17drVp00ZSXLNbVidOnFDv3r2VN29eeXt7K1++fHr99dd17do1m/Gt39wZNGiQ1q9fr1q1ailjxozKkSOH3njjDUVHRztcnvjf3Ik/jRUrVqhatWrKmDGjcuXKpbfeestufxw0aJAsFouOHj1qtzzWbRrf/dznAABILQ8PD/Xt21dDhgzR7du39c4779j037hxo3r16qVixYrJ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NSQZ7du3t5nvkiVLDElG1apVk7ScAAAg5aw5W926dW26W+9luLu7G5s2bbIb737ed2jTpo3h5eVlnD9/3mbY2NhY49KlS+b/b9y4YTeMYRjGjBkzDEnGlClTbLrXrVvXvH8SExNj9OrVy5BkvPPOOzbDLViwwJBkjBkzxm7a8e+lGUbcvcO71x2AhNHEKIAkWb16tXbt2qXu3burX79+DodZuHChTp06ZTZjFJ+1eYCff/7Z7BYUFKTMmTPbTcf6fbo1a9Y4nM8nn3wiN7f/n77at28vSapcubIaN25sds+RI4dq1aql/fv3686dOzbd7377zDpfwzBsmp608vPzs2v7vVu3bpJk870YNzc3u2WXpNq1a6tUqVIJLtOAAQNs3iysVauWChQokKRv0axfv17Hjx/XU089pRIlSpjdfX199d577zkcp0CBAnbdsmXLprZt22rjxo2Kioqy69+1a1ebtxkDAgLUsmVLHTp0SNevX79nnFaLFi3SoEGDNGjQID333HMqWbKkzp49qyeeeEKhoaHaunWrtm7dqpdfftnuKfW+ffsqW7ZsNvuRVf369dWsWTPz/97e3urYsaMiIiJ04MCBJMVWsmRJde7c2fy/m5ubBg8eLCnuKb2Uup/7HAAAaSlXrlySpIsXL5rdQkJC7N5cz5gxo7p166YjR444bHI7qdfllOaD8S1YsEA3btzQSy+9ZD5FL8U1Y/7qq686HMdRLlSsWDHVq1cvwXm+8soryp8/v800atWqleTr8rfffqtGjRppz549evnll1WmTBkFBASoefPmWrhwod3wKVnv8f3444+SpIEDB8rD4/+NB9WtW9cmZ7aaPn26LBaLhg8fbjPfpk2bql69evrzzz+TnFMBAID7o127dnrsscfsut/v+w6enp7y9PS06WaxWBQUFGT+39fXV1mzZrWbT6dOneTv759gjhUdHa2nnnpK3333nYYPH57g52wyZsxo181RK10Ako4mRgEkSfny5XXs2DFNnz5dzZs3N4ty8f3555+S4pqKcvQh5QwZMuiff/6x6bZ06VKNGTNGW7du1eXLl23aRXfU5nlQUJBy585t0816I6hs2bJ2w+fIkUOxsbE6d+6czXgzZszQxIkT9ddff+natWs23yl0NN8iRYrYJSLWG2hXr1616b5//3599NFHWrt2rc6ePWvzrZ2iRYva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Nm2q8+fPa+bMmWratKndeunZs6dmzZql2bNn6/Dhw+bNudmzZytz5sz65ptv0ny9AACA1Lvf9x369u2r8+fPq2bNmipQoIAiIyO1ePFinTlzxswrpbi8buXKlapYsaLatWun27dv67ffflOOHDmUK1eue86nXr16mjdvnlq1aqX69etr7dq1ypkzp5YvX663335btWvXVtGiRZU5c2bt3LlTy5YtU4kSJdSkSZNULR/gyniDEECKPf744/rll18UHR2tJ554Qn/88Yfq1KmjHTt2qHv37tqxY4dGjx6tX375RdeuXdOAAQNs3sJ6/fXXNXLkSBmGoXHjxiksLEzPP/+8Zs2adV/j/vzzz/Xee+/p8uXLGjt2rLZt26bBgwfriy++SPW0q1atqsWLF6tw4cL64YcfNHv2bFWuXFkbN240m6W8H6yFvWLFimnKlCmaPn26mjVrpjlz5tgNmzlzZq1atUqNGzfW8uXLNXHiRHl4eGjt2rVm857OVqJECe3cuVOvvPKKDh8+rHHjxmnGjBk6deqUXnzxxSQ9fZYSNWrU0MKFC3Xo0CGNHj1ap0+fVv/+/c329K0sFosWLlyoDh066Pfff9eECRPk5eWlTZs2qUCBAnbTvZ/7HAAAybF3714NHjxYgwcP1rhx47RhwwZVqFBBY8eO1cGDB+1usHh4eGjx4sXq1KmTNm/erK+//lpXrlzRr7/+qtatW6c6nrTKB59//nlNnz5dWbNm1TfffKP58+fr+eef15dffmk3bEhIiFavXq0qVapozpw5mjp1qvLkyaPff/9d+fPnT/UyOZI5c2YtXrxYvXv31uXLlzV9+nR9/vnnWrZsmapWrarp06ebbxFKabfep06dqg8++EBXrlzRmDFjtH37dk2dOlUdOnSwG9bNzU0LFy7U4MGDde3aNY0cOVK//fabWrVqpT/++EPly5dPgzUBAADuh/t53+Gdd97RY489pq1bt2rs2LGaNWuWcufOrdmzZ2vgwIHmcO3atdO0adMUFBSkiRMnauHChWrRooVWrFghT0/PJM2rcePG+vnnn3X06FE1aNBAFy5cUOPGjfX888/rwoULmjlzpsaOHatjx45pwIAB2rBhg3x8fFK9jICrshjx3zsGAMAFhYWFqV69eho4cKDN028AAAAAAAAA8CjiDUIAAAAAAAAAAADAhVAgBAAAAAAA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013v088//6wWLVooe/bs8vLyUrly5TRx4kQlJibe1ft37NihnDlzKigoSIcPH5aU8nONbh+btWvXqk6dOvLx8bH/WT5z5ozefvtt1ahRQ7ly5ZKHh4eKFy+uN998M8Upx4KCghQUFKTz58+rV69eypkzp7y9vfXoo4865ZQbAADncOPGDS1cuFClS5dWZGSkPD097TnvbqV07EtISNCUKVNUsWJF+fn5ycfHRyEhIerRo4dOnDjh8P6rV6/q7bffth/rAwIC1KFDB/3+++/Jvmvz5s1q0aKF8ufPLw8PD+XLl0+PPvqoli1bdle13rx5U8OGDVPhwoXl5eWlChUqaNGiRSlue/XqVb377rsKCwuz59ugoCC99NJLio2NTbb97VODDhw4UPnz55enp6dq1qypzZs331V99+pecsuJEyfUrVs35ciRQ9myZVPDhg21a9cu+zRYt0vpGYS3Z/ivvvpKlSpVkqenpwoXLqzRo0enyf4BAJARVKhQQQEBAYqJiXFYntLz7+7lPNQzzzwjm82mffv2pfi9VapUUbZs2XTlyhVJt86xDBo0SJUqVbJng7Jly2r8+PF3fU5DkgzD0MSJE1WsWDF5enqqRIkSmjJlSorb3ut5taTccfToUY0ePVrBwcHy8PBQuXLl7jrP3YuUxuBhnou68/xfUFCQPUsHBwfbz2He2VQGnB13EAIW1717d02YMEFz5szRE0884bAuISFBCxYskI+Pj9q1aydJ2rBhg5o1ayabzabWrVsrb9682rJliyIjI/Xzzz9r2bJlyU48LFy4UBs2bFDr1q3VsGFD5c2bN8VaevTooQoVKmjixIkqX768WrduLelWALsXr7zyiiZMmKA+ffpo8uTJ9hM4ffv2Ve3atdW8eXP5+/vr0KFDmjdvntasWaPdu3crICBA0q2A1KhRI+3atUtNmjRRmzZtdPXqVR08eFAfffSR3nnnnXuqJ8muXbsUFhammzdvqlOnTsqXL59WrFihhg0b6saNG8m2nzx5srZu3apatWqpTZs2io2N1dKlS9WyZUstWLBAnTp1SvaerVu3auzYsWratKmef/55rV27VuPHj5dhGBo/fvx91X2npPE9efKk6tSpoyNHjqhp06Zq27atoqKiNHv2bK1du1bbt29Xrly5HN579OhR1a1bV3Xq1NGzzz6rVatWacKECbLZbMqdO7feffddPfbYY6pbt67mzZunDh06aN++fSleBdahQwcdPnxYTz75pGJiYrRw4UI1aNBA69atU82aNf91H9asWaPmzZvLzc1NnTp1UkBAgJYtW6Z+/fpp586d/3nCdOPGjWrRooXy5cun1atXq1ChQv/5c9u4caNGjRqlpk2bqk+fPnJ3d5d062TrmDFj1KBBA1WvXl2urq7atm2bRowYoR07dmj58uXJPuvGjRt69NFHdfPmTT3xxBP666+/9MUXX9ibhCndDQwAsLZly5YpJiZG/fr1k6+vr1q0aKEvvvhChw8fVtGiRf/z/akd+wYOHKgJEyaoYsWKevrpp+Xq6qqoqCh99dVX6t27t32ap6tXr6pevXratm2bwsLC1LRpU50+fVqff/651qxZo82bN9uP99u3b1dYWJiyZcum1q1bK0+ePDp58qS2bNmiZcuWqUWLFv9Zb/fu3bVw4UKVKVNGnTt31unTp9W9e3fVr18/2bZ//PGHhgwZovDwcLVr107e3t765ZdfNGXKFG3cuFFbtmxJcXr1xx9/XL/++qvatWunS5cuaeHChWrUqJEOHDjwUKfsvJfccuHCBdWtW1eHDx9WkyZNVLFiRe3du1dhYWH3nKmXLFmi1atXq3Xr1goLC9PSpUs1ZMgQZc2aVS+99NJD2z8AADKKvXv3KiYmRrVq1frPbW/cuHHX56Gefvppffzxx5o1a5beffddh8/55ZdftGPHDvXs2dP+//orV67U1KlT1aBBA9WrV083b97Uxo0b9eqrr+rQoUP66KOP7mp/hg4dam/e9e3bV1euXNEbb7yhRx555IH253b9+/fX9u3b1aJFC9lsNi1cuFCtW7fWtm3bVKlSpbuq80E9zHNRSfr166dZs2Zpz549evnll+Xv7y9Jd31jA+A0DACWV6FCBcPFxcU4fvy4w/KVK1cakozu3bsbhmEY169fNwoUKGDkzZvXOHbsmMO2/fv3NyQZCxcutC+bOXOmIclwdXU1Nm3alOx7hw0bZkgyoqKi7MuioqIcvvN2gYGBRlhYmMOysLAwI+mfsoSEBKNXr16GJGPQoEEO2yUkJCSr2TAM44cffjBcXV2NiIgI+7I9e/YYkoz+/fsn2/7s2bPJvj8wMDDZdil55JFHDEnG2rVr7cvi4+ONRx991JCUbN+io6ONxMREh2VXrlwxKlSoYAQHBzssX7dunSHJkGQsW7bMvvz69etG6dKljaxZsxrXr1//zxqTPuf11193WH716lWjbNmyhiRj5syZhmEYRvv27Q0XFxdjxYoVDtt+/fXXhiTjueeesy9LGldJxrRp0xz2J3/+/Ianp6dRqFAh448//rCvW7JkiSHJeOGFFxw+P2nMy5cvb1y9etW+/McffzRsNptRqVIlh+3v/HMTHx9vBAYGGlmyZDF27NhhXx4XF2fUqVPHkGQsX77cvjzpz3HSfq9YscLw8vIyypcvb5w6dcrhu5K2XbduXbKfqSTjs88+M+4UExNjXLhwIdnyUaNGGZKM9evXJ9sfSUanTp2M+Ph4+/Lhw4cbkoy5c+cm+ywAAFq1amVIMo4cOWIYhmEsXrzYkGS8+eabyba9l2Nf9uzZjSpVqhgJCQkOy69du2ZcuXLF/nrAgAGGJGP69OkO223fvt3IkiWL0bhxY/uypFy5Z8+eZLXdmcVS8t133xmSjPr16xs3b960L1+/fr39mHz7sfry5cvG6dOnk33OggULDEnGrFmzHJYnZZGwsDCHfZw7d64hyRg+fPh/1nj751y7di3Vbe41twwaNMiQZLz11lsOn5OUK+48BZBSHk8af3d3d4fvjI2NNQICAoyQkJC72j8AADKipPMXoaGhxrBhw4xhw4YZQ4cONZ544gkjW7ZsRnBwsLF7926H9yT9f39SdjKMezsPZRiGUbp0aSNv3rwO2cUwDOOVV14xJBkbN260Lztx4kSK+eHZZ581bDabw3E9NQcOHDBcXFyM0qVLG5cuXXJY7uXl9cD70717d0OSUbJkSYf8tnHjRkOS8fTTT/9njbd/zm+//fav26U0Bg/7XNSd5/+SarubnzfgrJhiFIC6d++uxMREzZs3z2H5ndOLLl26VH/99Zd9uqbbJU3p+fnnnyf7/Hbt2v3nHV0P6ubNm+rSpYs+/vhjjR49Otn0Ry4uLinOF16nTh2FhoZq3bp1ydZ5e3snW5bS1VB3Izo6Wps2bVK9evUcrlx3dXXV22+/neJ7AgMDk92NmTTVZ1RUlMNUUEnq16+v5s2b2197eHjo8ccf15UrV1Kcvis1P/74oyIiIhQREaE+ffqoZMmS+uWXX1ShQgX7VfiLFy9Whw4d1KRJE4f3tmrVSlWqVNEXX3yR7HOLFSvm8Kwjb29vNWvWTNevX9dzzz3ncCdeq1at5O7unuoUG0OGDJGXl5f9da1atdSkSRPt3LlTBw8eTHXfNm7cqGPHjunxxx93uFrN3d1dI0aMkCTNnTs3xfd++eWXeuyxx1ShQgWtX79euXPnTvV77lStWjV16NAh2fIcOXLI19c32fLevXtLUop/NiXpnXfekaurq/110hSwu3btuuuaAADWcObMGa1YsULVq1dXkSJFJEnNmjWTv7+/5syZI8MwUn3v3Rz7PD095eLikmxZUpZKSEjQjBkzVL169WTPPKxcubIee+wxfffdd7pw4YLDuvvNYvPnz5ckDRs2TG5u/z9pTlhYmBo3bpxs+6xZsyab9UCSOnXqJD8/v1SPxcOHD3eosXPnznJzc3uox+J7zS0LFiyQr6+vBg4c6PA5/fr1u+cc261bN4fv9Pf3V6tWrXTkyBFdunTpfnYHAIAMY//+/YqMjFRkZKRGjhypuXPnKj4+Xp06dVJISMh/vv9ez0M9/fTTOnnypFauXGlfFh8fr/nz56tYsWKqXbu2fXnevHnl6emZ7LN79+4twzAcHnuSmoULFyoxMVGvv/66fHx87MtLlChhP7/wIPuTZMiQIQ4ZpHbt2goODk7XcxcP81wUkNkwxSgAde3aVa+99prmzp2r119/XZJ08eJFffXVVwoMDLTfHr9t2zZJt6ZETGlObS8vrxQbM+kxZUDbtm317bff6oMPPtALL7yQ4jYHDhzQyJEjtWHDBp08edLhuXzFixe3/7506dIqXbq0Ro0apb1796ply5YKDw9XsWLF7ru+vXv3SlKK0zRUq1bN4eRVkuvXr2v8+PH6/PPPdejQIftc80lOnDiR7PmH5cuXT/Y5+fPnlySdP3/+ruv96aef7M/z8/T0VHBwsIYMGaJBgwbJw8ND27dvV2JiomJiYlL8s3D16lXFxMTo7Nmzypkzp3152bJlkzU9k6acLVeunMNyFxcX5c6dO9nzDJOk9LOsWbOmVqxYob1796pEiRIpvi9pLOrUqZNsXa1ateTm5qY9e/YkW7do0SKtXr1aYWFh+uabb+55Gs9/+3uwcuVKTZw4Udu3b9e5c+ccnhlw5/ObJCl79uzJpjW9n3EGAFjD/Pnz7RdTJfHw8FC7du30ySefaP369apXr16y993Nsa9Dhw6aPn26qlSpog4dOqh+/fqqVKmSw0UsBw8e1IULF5SQkJBibvj7779lGIYOHTqkKlWqqF27dnr//fdVvXp1devWTQ0bNlTdunXl5+d3V/u7d+9e2Ww21ahRI9m6WrVqadWqVcmWb926Ve+88442b96sM2fO2J9JI6V8LJaS5y5XV1flyZPnoR6L7yW3XLhwQX/88Ydq1arlcKJPupXTy5cvr++///6uv/u/cmW2bNnu+rMAAMhoHn/8cX366aeSbj1/78SJE5o/f74GDx6stWvX6qeffkrxXM7t7vY8lCQ98cQTGjRokGbOnGmfTn358uU6depUilN7L1iwQNOnT9eePXt04cIFhwu+Ussut/u381S1atXStGnTHmh/kqSWJ+6mxoflYZ6LAjIbGoQAlCtXLjVt2lTffPONduzYocqVK+vzzz/XtWvX9OSTT9oPorGxsZKkjz/+ONXPurOJJeme7rK6Xz/99JP8/PxSPLkl3Qox1apV082bN9W4cWMVLVpUWbNmtT/AOC4uzr6tm5ub1q1bpzfeeENffvmlli5dKkkqWbKkxowZo8cee+ye67t48aIkpXh1uouLi0MTLUnS1fSVK1dW9+7dlSNHDrm6umr37t36+uuvHWpOktKdaEmBNSEh4a7rff311zVmzJhU1yf9WVizZo3WrFmT6nZXrlxx2LeUTiQlnUBMbd3tgfN2Kf0sk/6sJf28U5K0Lk+ePCl+X0BAQIrv37p1qxISEtSwYcP7esZfan8PFixYoK5duyp37txq0qSJChQoYL8SMDIyMk3HGQBgDbNnz5arq6sef/xxh+Vdu3bVJ598otmzZ6eYoe7m2Dd58mQVLlxYM2fO1KBBgyTdOkb369dPgwcPls1ms+eG7du3a/v27anWmZQja9WqpdWrV2vkyJH64IMPNGnSJLm5ually5aaNGmSChYs+K/7e/HiRfn5+dmf93u7lI7HGzZs0KOPPiovLy81adJEQUFB9lkK3n///RSPxVLqx+OHeSy+l9ySdFdfShlJuvdMTt4AAOAWFxcXFShQQK+99pr279+vOXPmaNGiReratWuq77mX81DSreN3q1attHTpUsXExCggIECzZs2Si4uLfWavJKNGjdLQoUMVGBioNm3aKG/evHJ3d9f58+c1ceLEVLPL7f7tPFVKmeFe9ydJeuSl//Iwz0UBmQ0NQgCSbk0j+s0332jOnDmqXLmy5syZI0kO0wokHTR//PHHu3ogc5I7r9JJCytXrtSjjz6qBg0aaMOGDcnu9ps0aZIuXbqkn376KdnVUYsWLdK1a9ccluXOnVvTp0/X1KlTtXv3bi1fvlwTJkxQ+/bttX379hSvgPo3SYHozJkzydYl3Yl3u23btum7777TM888o+nTpzusGzt2rL7++ut7+v6HLenPwogRIzR06FBTajhz5kyyE4SnT5+WlHIATZK07tSpU8nWJSQkKCYmJsUr30aOHKnPP/9cQ4YMUbZs2dS3b997qje1vwcjRoxQ/vz5tWfPHodm6qlTpxQZGXlP3wEAwJ327t2r3bt3S/r/K6Xv9OWXX+qDDz5I1gS8m2Ofu7u7hg4dqqFDh+ro0aNavXq1Jk6cqKFDh8rf318vvPCCPTf06tVLM2bMuKu6GzRooAYNGujixYvauHGj5s+fr4ULF+r48eP2WS1S4+vrq6NHj+rGjRvJmoRJWeF2Y8eOlZubm3bs2KGiRYvalxuGoXfeeeeu6k0r95Jbkn7OKeVNKeV9BwAA96Zq1aqaM2eOfv75539tEN7reSjp1jSjX375pRYsWKDOnTtr2bJlatSokQoUKGDfJj4+XmPGjFH58uW1efNmh0evbN26VRMnTryr/bj9PNWdszSklBnuZ38AOD+eQQhAktSiRQsFBARo4cKFOnTokDZu3KhatWo5nCSpWrWqpFuBw9lUq1ZNy5cv18WLF9WgQQNFRUU5rD969KgCAgKShZhTp07pyJEjqX6ui4uLKlWqpDfeeEMTJ05UfHy8w3zwdytpyoJNmzYlW7dt27ZkVyYdPXpU0q25z++UNPWnmapUqSKbzWbqn4WUfpabN2+WdGv6iNQkNXd//PHHFN8fHx+fYgPYy8tLS5cuVa1atfTSSy/d9QnO/3L06FHVrFkz2V2kzjDOAICMb9asWZKkJk2a6Omnn072q2bNmrp8+bK+/PLLZO+912NfkSJF9Nxzz+m7776TJPssDKVKlZKPj49+/vnnf33eYUp8fX3VvHlzLViwQA0aNNDPP/+cYrPsduXKlZNhGNqyZUuydSkdX48eParSpUs75F7p1nN9zT7ZdS+5xc/PT4ULF9a+ffuSzepx/fr1FKdQBwAA9yZpZoTbHw2Skvs5D9W4cWMVLFhQM2fOtE8R/9RTTzlsc/bsWV26dEkNGzZ0aA5K93Ye4d/OU6WWl+7nvFpmlvQM7v/6swA4MxqEACTduvq7c+fOOnPmjLp37y7DMJJNYdC6dWvly5dPI0aMSPFhvWfOnNFvv/2WXiUnU6tWLS1dulRnz55VgwYNdPz4cfu6QoUK6dy5cw713bhxQ3379k3WnIuOjtYff/yR7POTrqDy8PC459qCgoL0yCOPaN26dQ7PfklISNBbb72VbPuk58vdGcoWL15sP9lmpvz589unvpg/f36y9devX//Pq/sf1OjRox1O2v30009auXKlKlasqJIlS6b6vtq1ayswMFCffvqpw4mymzdv6o033pB0a+7/lGTNmlXLly9X1apV1bt3b82dO/eB96NQoULauXOnw76cOHFCQ4YMeeDPBgBYW3x8vObPny9vb2999tln+vjjj5P9SpqpYPbs2Sl+xr8d++Li4lK8WOjOzJQlSxY9/fTT2rNnj8aMGZOsSRgfH++QebZs2aIbN24k2+bcuXNycXFRlixZ/nW/k67mj4yMdHiW4IYNG1J8/mChQoV06NAhh6vlL168qJdffvlfvyc93Gtu6dy5sy5cuKD33nvP4XMmTpyYbMYKAABwby5evGjPTLVr1/7Xbe/lPFQSFxcX9ejRQ7t27dLYsWOVPXv2ZI+5yZUrlzw9PbV582aHTPX7779r9OjRd70vnTp1kouLi8aOHavLly/blx88eNA+q9iD7k9mlyNHDknSX3/9ZXIlwP1jilEAdj169NCUKVO0efNmeXp6qmPHjg7rvby89Omnn6p58+aqWLGimjVrphIlSujSpUs6fPiwNmzYoLffflulSpUyaQ+kevXqacmSJXrsscdUv359bdiwQfny5dMzzzyj//3vf6pVq5Yef/xxubm5ac2aNYqLi1P58uV1/vx5+2fs3r1b7du3V82aNVWqVCkFBATo4MGDWrp0qfLkyaMuXbrcV21TpkxR7dq11bRpU3Xq1En58uWz342YL18+h22rV6+uChUqaOzYsdq/f79Kliyp/fv3a+XKlXrsscdMn2JUkqZNm6Zff/1V3bp104cffqjKlSvL1dVV0dHRWr9+vapXr35fd1verXz58ql8+fJq3bq1YmJitHDhQrm7u2vKlCn/+j5XV1d9/PHHat68uWrVqqVOnTopICBAy5Yt06+//qonn3xSTZs2TfX9vr6+WrlypRo0aKCnnnpKHh4eyf6u3IvevXtrwIABqlixopo3b65z585p2bJlqlOnjg4ePHjfnwsAwIoVK3T69Gl16dIlxeerSFKZMmVUsWJFrVu3Tn/88YcKFy6cbJvUjn3Xrl1TjRo1FBoaqooVK6pgwYI6ffq0Fi9eLDc3N7344ov2zxg1apS2bt2qIUOGaNGiRapZs6ayZs2qY8eO6ccff5Sfn58OHDggSRozZox++OEH1a1bV0WKFJHNZtOaNWu0d+9e9ejRw34yJjWPPvqoOnfurIULF6pSpUpq2rSpTp8+rYULF6pp06ZasWKFw/a9e/fWmjVrVKlSJbVr105xcXFasWKF8ubNq/z589/rj/2ePfPMM/bn4NyuZMmSGjRo0D3llkGDBunzzz/XsGHDtHXrVpUvX1779u3T+vXrVadOnRTvRAQAAMnt27dPERERkm5NO/73339r6dKlOnXqlMLDw9WuXbt/ff+9nIe63VNPPaWRI0fqxIkT6tOnT7KL1F1dXdWrVy9NmTJFVatWVb169fT333/rm2++0aOPPqolS5bc1f6VLFlSr7/+ukaPHq1y5cqpbdu2unLlihYuXKjw8PBkeel+9+dhGTx4cLKpUCUpZ86cevfdd9P0u1MTHh6u9957T88995zatGkjLy8v1a1bV3Xr1jWlHuB+0CAEYFe5cmWVKVNG+/btU+vWrVM88NatW1e7du3SmDFj9N1332nFihXy9/dXUFCQhgwZct/Ns4epcePG+vzzz9WuXTv7MwmrVaumb7/9Vm+99ZbmzJmjrFmzqnHjxnrnnXfUuXNnhyBTpUoVvfrqq/r++++1ePFiXblyRQULFlTv3r31+uuvp/iw5rtRsWJFbdiwQa+99po+//xzeXt7q1mzZho/fryqVKnisK2bm5u+/fZbDRgwQGvXrtX333+vcuXK6ZtvvtGZM2ecokGYJ08e/fzzz3rvvff05ZdfasaMGXJ3d1fBggXVpUsX9ejRI02///PPP9frr7+uOXPm6MKFC6pUqZLGjh2bbLqLlDRs2FAbN25UZGSkvvjiC12/fl3FihXThAkT9NJLL/3n+7Nnz67vvvtO4eHh6tq1q9zd3dW6dev72o/+/fvLxcVFU6dO1QcffKB8+fLpueee01tvvXVfd6sCAJAk6Qr3258pnZLu3btr165dmjNnjv2utDuldOxr3ry5Ro8erdWrV2vt2rWKiYlR7ty5Va9ePQ0ePNg+Pb0keXt7a/369Zo8ebIWLFigOXPmyGazqUCBAmrcuLHDXXDPP/+8fHx8tHXrVq1evVoeHh4qWrSopk2bpp49e971vhctWlQzZ87UxIkTVaJECc2ePVvXrl1LdsKrXbt2mjt3rt555x1Nnz5dOXLkUJs2bTRq1Cj79Ftpad68eSkuDwsL06BBg+4pt/j7++uHH37QwIEDtWLFCv3www+qVq2aNmzYoLfeeivVRjEAAHC0f/9+7d+/3/7a29tbJUqU0CuvvKJ+/fqleHHP7e7lPNTtihQpopo1a2rTpk2p5p53331Xfn5+WrBggSZPnqygoCBFRkaqTZs2d90glG49bzpPnjyaPHmy/XNGjBihMmXKJMtL97s/D8tXX32V4vLAwEDTGoQtWrTQ22+/rU8++URjx45VQkKChg0bRoMQGYrNuNeHQAAAAAAAgAwjMTFRISEhypkzp37++WezywEAAKm4ceOGChQooPz58/P8YABpjmcQAgAAAACQSZw8eTLZsvHjxys6OlotW7Y0oSIAAHC35s+fr7Nnz6pXr15mlwLAAriDEAAAAACATKJ48eIqUKCAypYtKxcXF/3888/atGmTQkJCtHPnTvn6+ppdIgAAuMNHH32k6OhoTZ06Vd7e3jp8+LCyZs1qdlkAMjkahAAAAAAAZBKjR4/WokWLFB0dratXrypfvnxq0aKFhg0bdt/P0gYAAGkrKChIf//9t8qWLasPPvhANWrUMLskABZAgxAAAAAAAAAAAACwEJ5BCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCFuZhcAPCx58+bVlStXVLhwYbNLAQBkMH/88YeyZs2qkydPml0KkGbISgCA+0VWghWQlQAA9yujZiUahMg0rly5ostXruq3oyfMLgX/KFkkn9klAMBduXHzpnTlitllAGnqVla6pt+iz5hdCv5RIjCX2SXgNjab2RXgToZhdgVIcuPGTUlkJWRu9qx0NGOd3M3MSgbnNbsE3I6sBKQqo55XokGITKNw4cL67egJeZTsYnYp+MfOn6eYXQIA3JVK5UP5fx1keoULF9Zv0WfkUaWP2aXgH5tXvmF2CbiNZxZXs0vAHeITEs0uAf+oWrGsXAhLyORunVc6KY/S3cwuBf/Yvvl9s0vAbVw4EACpyqjnlXgGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBAAAAAAAAAAAACyEBiEAAAAAAAAAAABgITQIAQAAAAAAAAAAAAuhQQgAAAAAAAAAAABYCA1CAAAAAAAAAAAAwEJoEAIAAAAAAAAAAAAWQoMQAAAAAAAAAAAAsBAahAAAAAAAAAAAAICF0CAEAAAAAAAAAAAALIQGIQAAAAAAAAAAAGAhNAgBAAAAAAAAAAAAC6FBCAAAAAAAAAAAAFgIDUIAAAAAAAAAAADAQmgQAgAAAAAAAAAAABZCgxAAAAAAAAAAAACwEBqEAAAAAAAAAAAAgIXQIAQAAAAAAAAAAAAshAYhAAAAAAAAAAAAYCE0CAEAAAAAAAAAAAALoUEIAAAAAAAAAAAAWAgNQgAAAAAAAAAAAMBCaBACAAAAAAAAAAAAFkKDEAAAAAAAAAAAALAQGoQAAAAAAAAAAACAhdAgBNLAC53D9MnwJ7V78Ru6smOSru2aIg/3/2vv3uNzrv8/jj+vbXaw2cZMCm0zp6ycTzltVMgpxJKIfCWhovj+QmULCZVCDiHnQ31FB+QUSjmU0IHIYVOUMJuzMfv8/mBXrrbJadfns30e99vNLft83td1vT57u67Ps+v1OXhd9TGt7qukr2b2U9L6t3RgzQjNHtFV4cVCMo1bPvk5nd06Lts/pzaPyanNsp2vvlyrxvc3UGjBAipaOFgPNX9Q27ZuNbss22I+rIX5AHAzej5cQ1MHtdK2mb10es0rOvvlYPl4e171Ma3q36WvJvxHScsH6sCn/TU7rq3Cbw/Odvx/WlTVt+/30LEVA5Ww8AWN799CocH5b/GWIEPHRx5WwfxeKhtezOxSbIt9szUcPHBAY98ZreZNHsOydU8AAHYMSURBVFCZkiVUqICvykWG6enu/1FiQoLZ5QHIJXq2r6+pr3bUto8G6vR3o3X2+3f+/XulhhX11Yy+SvpmlA588Zpmv94ly++VMhQKyq/hfR7ST4teUvL6N/TbqmFa8d4zanN/pVu8NfYzftwY/eeJx1X5nrsU4Ospfx8PnTt3zuyybI+sZC3MhzVcfc8C4Ia8+d92kqT9fyTp+KlzKhh49S+jurWtq7GD2uvgX8ma8tHXCgzwVWzjaqpfvbTqdXxD+/9Ico6d9elGfbV5d6bnKBtxm9o1rqrVm3bd2o2xqc+XLlHb1i0VFBSkxzp1liR9OH+uGkbX0YovvlS16tVNrtBemA9rYT4A3Kw3n31QkrT/zxQdP31OBQv4XXV8t5ZVNfaF5jp4+ISmfLpZgf6+ir3vbtWvHK56T03R/kMpLuOHdL9P/R6rq19/O6oJC79VsdBAdWpSSfUqhaneU1OUcoovaG6lRR/9T58v+Uy+vr5ml2Jb7JutY9LEdzX6jZEqW+4uPdi0uQKDgrT1++81e+Z0Lf70Yy3/4kuVj7rb7DIBWNyb/R+WdB3fKz1cR2MHxurgXymasuAbBQb4KbZJFdWvVlr1Hn9T+/845jI+skSolk/qrcIFA/T5uu1auGqbggr46Z7Sd6hBjTJauGpbTm2aLfR/oY8k6c6wMAUFBSklJcXUekBWshrmwzochmEYZhfhbuHh4YqJidH06dOvOm769Ol64oknlJCQoPDw8Ot6jZiYGB09elQ///zzjReaxXNK0tq1ayVJiYmJioiI0LRp09SlSxdJUpcuXbRgwQKdOnXqlr2uw+FQr169NG7cuFv2nDkhKipKv+z7Uz7lOphdihrVKa/vt+9XUsppLZ/8nOpXK63gmn2Uej4t09jCBQP0y+J4nTx9TjUfGa4jyZfmrl7V0lr23jP6bM2Pat9vyr++5jsDH1H3dvXUZcB0fbBs8y3fphuR/J21/81k5/z58ypfNlLJx45pw7dbVKZsWUnSrp07VbtmVZUtW07rv/3e5Crtg/mwlrw6H1UqRskhafv27WaXYhnkpeuTG/JSVFSUfkk8Ip9qvcwuRY1qltL3Ow8q6fhZLX+7s+pXDlfwA0OVev5iprGFg/Lrl/nP6eTZVNXsOlFHUs5IkupVCtOy0Z312dc71f7lD53jy0eE6tupPbQj8Yiin56is6mX8leHxhU0dWBrjflwg/7v3RXu2dB/8eeyl8wu4aYdS0pSrar3qE3bR7R08adKPXdOuxIPml3WDfHNd/WzWK0qr+6bJSntYrrZJVy3Tz9ZpCJFblOte2u7LB835m0N+O8Luv+BRlr02ecmVXfjqle+Rx4OstKVyErXJ9dkpX2H5FO+o9mlqFHtu/T9jt8ufa80qfel75XufSHr75WC/fXLZ4N18sw51Ww/8orvlUpp2cRe+mztT2rf/33neC8vD62f3V+hBQPU9Ol39cu+Qy7P5+npoYsW+fxN2vC22SXckOXLPlfVatVVuHBhNXmggdZ99aWSjp/J9QdTeXg4zC7hhuTlrJQb5dX5yK3fK+XZS4yuX79ecXFxHKEBU6z4ZoeSUk5f09iHH6iigPw+Gj9vrTPESdK673dr9aZdahZ9j0KC/a/6HN75vNS2URUdP3lWn6z54aZqh/TFqpU6eOCAOjzWybmTkqSy5cqp/aOPaevWLZzy7kbMh7UwH3kLeQlmWbFpj5KOn72msQ83iFJAfm+NX7DJ2RyUpHXb9mv19/vUrHZZhQT9fQZix8aV5OnpoVGz1zmbg5I0d/mP+vW3o+rQqKI8PXPnlxtW9GL/vvL29tFLcUPMLsW22DdbS8uHWmdqDkpSz97PKn/+/Nqw/hsTqsKNIivBLCvW/3Id3ytVvvy90lf/+F5pj1Z/+6ua1b/b5Xuldo2q6J7Sd+ilsZ9mag5KskxzMDdr3ORBFS5c2OwycBlZyVqYD2vJ0w3C+Pj4LEPcrl27NHnyZPcXdYuFhYXp7Nmz6tSpk9ml4CbUqRIpSVqTxaVB12zaJS8vT9WqWPKqz9E8+h4VCvLXRyu36FzqhRyp006++XqdJCmm4X2Z1jW4736XMch5zIe1MB95C3kJuUGdCndKktZsyXzvrjXf75OXl4dqRZXIPP77LMZvSVDh4Py6Kyw0h6q1l+WfL9H/5s/Vm++MU0BAgNnl2Bb75tzDy8tLXl7c6SU3ISshN6hT+fL3St/+mmmd83ulChHOZa3vq6T09HR9uuZHlQ2/Tb0ejVbfTg31wL3lcu0ZYsDVkJWshfmwFlsmUx8fH7NLuCUcDkeuPzUdUskSl76g2nfgaKZ1GcsiS1z9S6zHWtSUJM3+dNMtrs6e9u7dI0kqWTIy07qMZRljkPOYD2thPuyDvASrKFmskCRp38FjmdbtO5gsSYosXshl/InTqTp6/Eym8QkZ44sV0s/7DudEubZx4sQJPf9sL7V+uJ0aP9jM7HJsjX1z7rD4s0904sQJtXioldml4BYhK8EqSpa4dKZa1t8rJUmSIkv8fTZblbtK6EjyafV6NFovP/WgPDz+Pn/kx18Pqm3fyfr9UHIOVw24D1nJWpgPa8mTZxDGxcWpf//+kqSIiAg5HA45HA4lJiZKunSd+IzrqmfYvn27GjZsKD8/PxUvXlxDhw5VenrmU+o/+eQTNWvWTHfccYd8fHwUGRmpIUOG6OLFzPdL+acVK1Yof/78evTRR5WWlvma4Vd67733FBkZKT8/P9WoUUPr1mXumicmJsrhcGR5vft9+/apcePG8vf31x133KFXX31V/7zd5BtvvKHatWsrJCREfn5+qlq1qhYsWJBtTR9//LHuvvtu+fj4KCoqSsuWLXNZv3//fvXs2VNly5aVn5+fQkJC1K5dO+fvPcOFCxcUHx+v0qVLy9fXVyEhIapbt65Wrlx51d9JXhXofymInzh9LtO6E6cuLQsMyD6sFylUQA/ce5f2/HZYG37YlzNF2szJEyckSYGBgZnWZSw7cfy4W2uyM+bDWpiPvIO8RF7KLQL9L30Be+JMaqZ1Gcsy8lTG+JOnM491GX+VbIVr88rA/9OZM6f1+htvm12K7bFvtr7Df/2l/s8/Jx8fH730SrzZ5eAakZXISrnFVb9XOp3xvdLfl2MPCfZXSFB+DejWWP3fXKTi9w1UmWZxmvjhOlUoU0xzRzzhnsIBNyErWQvzYS158gzCNm3a6Ndff9W8efM0evRo5zWfQ0OzPgvr0KFDatCggdLS0vTiiy/K399f7733nvz8/DKNnT59ugICAvT8888rICBAq1ev1iuvvKITJ05o1KhR2da0ePFitW3bVo888ojef/99eXp6Zjt26tSpeuqpp1S7dm316dNH+/btU8uWLVWoUCGVKFEi28dluHjxopo0aaJatWpp5MiRWrZsmQYPHqy0tDS9+uqrznHvvPOOWrZsqccee0znz5/X/Pnz1a5dOy1evFjNmrkeBfz1119r4cKF6tmzpwoUKKAxY8bo4Ycf1m+//aaQkBBJ0nfffaf169erffv2Kl68uBITEzVhwgTFxMRox44dyp8/v6RLIXv48OHq1q2batSooRMnTmjz5s3asmWLHnjggX/dPrhq37S68uXz1OzPOHsQAHDtyEvkJeBGff3VWs2cNkXvvDtJRW67zexyAEs7ffq0HmnXWn8cPKix4yepfNTdZpeEa0RWIivlVR4eDnl5eWrM7DUaP/8rSVKSTqvviAWqVLa4alWMUJ1KJfXNNg5CB4C8Lk82CCtUqKAqVapo3rx5atWqlcLDw686fsSIETpy5Ig2bdqkGjVqSJI6d+6s0qVLZxo7d+5cl3DXo0cP9ejRQ+PHj9fQoUOzvMTEwoUL1b59e3Xp0kUTJ050OXX/ny5cuKCBAweqUqVKWrNmjby9vSVJ5cuXV/fu3a8pxJ07d05NmjTRmDFjJEk9e/ZUixYtNGLECD377LPOUPvrr7+6bEvv3r1VpUoVvfXWW5lC3C+//KIdO3YoMvLSab4NGjRQxYoVNW/ePPXu3VuS1KxZM7Vt29blcS1atNC9996rjz76yHk9+yVLlqhp06Z67733/nVbshIVFZXl8r1790qO/Df0nGZyHs3l76vkE66Xwso4uj3jTMKsPNaihtLT0zV38bc5V6TNFMg4WuXyES1XylgWGBTk1prsjPmwFuYj7yAv5d28dNWs5Jn5KE2rO3H5bMDA/D5KPumaiQLzXz678Ioj5k+cTlUB/6wv++Ycf5VshatLS0vTsz2fUu269dSxM2cYWAH7Zus6e/asYts8pM3fbtLQ4SPVpWs3s0vCdSAr2TQrOfyv+/nMdtXvlTLOLjx11rns+KlzCi0YoCXrfs70XEvXbVetihGqfFcJGoTIM8hK1sJ8WEuevMTo9Vq6dKlq1arlDHDSpSPCHnvssUxjrww9J0+e1NGjR1WvXj2dOXNGO3fuzDR+3rx5euSRR/TUU09p0qRJVw1wkrR582YdPnxYPXr0cAY4SerSpYuCruONkRGspEvXk+/du7fOnz+vVatWZbktycnJOn78uOrVq6ctW7Zker7777/fGeCkS0E5MDBQ+/b9HRaufL4LFy4oKSlJpUqVUnBwsMtzBgcHa/v27dq9e/c1b09etu/3I5KkksULZ1qXsWzv5TH/VKFMMVUoU1xffreb68PfQpGRpSRJ+/btzbQuY1nGGOQ85sNamA/7Ii+Rl8ySce/BjHsRXqlksYKSpL0HjrmMD/T3UeGgzAeORWSMz+J+hrg2p0+dUsK+vfpm3Vcq5J9PBfN7Of/8/tt+HT78lwrm91LY7SFml2ob7JutKTU1VR1i2+irL9do0Mtxeq7vC2aXhBxGViIrmWXf75fuPZj190qX9sd7f//7/oR79l+6D3NWB0xlNBJ9ffPd8joBs5CVrIX5sBYahLp0ffOsjugqW7ZspmXbt29X69atFRQUpMDAQIWGhqpjx46SpOP/uDZuQkKCOnbsqIcfflhjx46Vw+G4plokZaonX758Klmy5DVtj4eHR6axZcqUkSSXa7YvXrxYtWrVkq+vrwoVKqTQ0FBNmDAh03ZI0p133plpWcGCBZWc/HdT6uzZs3rllVdUokQJ+fj4qHDhwgoNDVVKSorLc7766qtKSUlRmTJldM8996h///768ccfr2nbpEtzkNWfK0NmbvLNlksffA1qZv731qBmWaWlXdTGbO4t2LFFTUnS7MVcXvRWqlO3niRp7eovMq1b88UqlzHIecyHtTAf9kVeyj15Kc9lpR9/kyQ1qBKRaV2DqiWVlpaujdt/zzy+ahbjq0ToaMoZ/bI/64Ov8O+8fXzUqXPXLP8EBATIz89PnTp3VfsOncwu1TbYN1vPhQsX9Phjj2jVyhXq80J/vTjoZbNLghuQlchKZvlm6+XvlWqUybTO+b3SjwnOZV99v0eSVC4i82XCM5Yd4CB05CFkJWthPqyFBuF1SElJUXR0tH744Qe9+uqr+uyzz7Ry5UqNGDFCkjLdePr2229X7dq1tXTpUm3evNmMkrO1bt06tWzZUr6+vho/fryWLl2qlStXqkOHDpluOC0p2+vaXzn2mWee0bBhwxQbG6sPP/xQK1as0MqVKxUSEuLyu6lfv7727t2r999/X3fffbemTJmiKlWqaMqUKbd+Q3OBj1Zu0akzqer5aIxCCwY4l9etWkoNa5bVki9/UlLK6UyP8/T0UOyD1XTy9Dl9vGqbGyvO+xred7+KFS+uuXNm6dddu5zLd+3cqfnz5qhSpcqqVLmyiRXaC/NhLcwH/g15KTPy0s35aM12nTpzXj0frqnQ4L/PCqxbMUwNq5bUkvW7lHT878tmzV6+TRcvpqt/x3ry8/n7jgodGldQmTsLa+6KH3TxYub5w7Xx8/PTmAnvZfmnYKEQFSgQqDET3tOIN982u1TbYN9sLRcvXlS3Jzpp6eLP1KNnbw0Z9rrZJcFiyEqZkZVuzkcrt176Xql9fdfvlapEqmGNMlry1c8u3yvN/HSTzl9I0/Od73e5LHtkiVA91ryGTp1J1Yr1v7h1G4CcRFayFubDWvLkPQglXdMRVRnCwsKyvCTBriv+gUrS2rVrlZSUpIULF6p+/frO5QkJCf98qCTJ19dXixcvVsOGDdWkSRN9+eWX2V7n/MpaJGn37t1q2LChc/mFCxeUkJCgihUr/uv2pKena9++fc4ju6RL14SX5Lxm/kcffSRfX18tX77c5dr206ZN+9fnz86CBQvUuXNnvfnmm85l586dU0pKSqaxhQoV0hNPPKEnnnhCp06dUv369RUXF6du3fLGPRn6PfGAyoRfOuoq47/jX+6gi5fD7IDRi5zh7GjyKQ18e5HGDGyvDfP+Tx+t3KoC/r56pEk1JR0/rf97a1GWr9G4TnndFhKomZ9s1Jlz592wVfbh4+OjMeMmqF2bhxRT717Ftu8gSfpw/lylp6drzLsTTa7QXpgPa2E+8hbyEnnJLP061FGZOy9dBivjv+P7t3A27gZMWOFs+h09fkYDJ67UmOebacPkp/TR2u0qkN9Hj9x/j5JOnNH/vbvC5bl3JBzR2x9s0Asd6mjjlKe0+JtduqNwAbVtcLf2HEjS8BlfuXFLgZzHvtlaXh82RAsX/E8hhQsrOLigXhsSn2nMwJcHm1AZbgRZiaxkln5d7leZ8CKSrvhe6aX2f3+v9PYnf3+vlHJaA9/5RGMGxGrDnP6XvlcK8NUjTaoq6fgZ/d/oj12ee9+Bo4ofv0TDnntI3877P32+brv8fL3V6r4K8vfzVq9hH+jYcdd7GeL6vDHqdWfjY9euS5cN7vV0d2eT/LXXRznv44mcR1ayFubDWvLsGYT+/pduKpxVgPinpk2bauPGjfr222+dy44cOaI5c+a4jMv4EL/yyKbz589r/Pjx2T53UFCQli9friJFiuiBBx64dMPjq6hWrZpCQ0M1ceJEnT//d9Nn+vTp17QtGcaNG+f8u2EYGjdunPLly6f77rvPuS0Oh0MXL150jktMTNTHH398za/xT56enpmOEBs7dqzLa0hSUlKSy88BAQEqVaqUUlNTb/i1reaB2uXVqWUtdWpZS0ULX7rxaofmNZzL/P1cbzg++X9fq0P/KfrzyHF1e7iuHmpYUcu+/lnRj7+p/X8kZfUSzsuLzvpsY85ujE01bdZcS5ev0t33VNDsmdM1d/ZMVa9RU6u//EbVr7inBNyD+bAW5iPvIC+Rl8zyQI1S6vRgJXV6sJKKhlw60r1Do4rOZf5+3i7jJ3+yWR1e+VB/Jp1Ut5bV9FD9u7Rs46+Kfnqq9h9KyfT8L01apd5vLNb5tIvq2aamGlQtqdnLf1DDXu8rJYv77QC5Hftm6/jtt0uXdkw6elSvvzZEw4e9mukPcg+yElnJLA/cW06dWtRUpxY1//5eqVl157JM3yst+EYd/vv+pe+V2tbRQw0qaNnX2xXd5S3t/yPzvZffmrlanV6criPJJ/X4QzXVtlFl/bjroFo9O0nTP+Z7ppu1asVyzZk1Q3NmzdDhv/6SJM2fO9u57PSpUyZXaD9kJWthPqwjz55BWLVqVUnSoEGD1L59e+XLl08tWrRwhrsr/fe//9WsWbPUpEkTPffcc/L399d7772nsLAwl+uX165dWwULFlTnzp317LPPyuFwaNasWVleNuFKhQsX1sqVK1W3bl3df//9+vrrr1WsWLEsx+bLl09Dhw7VU089pYYNG+qRRx5RQkKCpk2bds3Xiff19dWyZcvUuXNn1axZU59//rmWLFmigQMHKjQ0VJLUrFkzvfXWW2rSpIk6dOigw4cP691331WpUqWu636AV2revLlmzZqloKAglS9fXhs2bNCqVasUEhLiMq58+fKKiYlR1apVVahQIW3evFkLFixwufl1btf4yXeu+zGLVm3Touu4VGiH/lOv+zVwfaJjGig6poHZZeAy5sNamI+8gbxEXjJL4z4zrvsxi778RYu+vPbLXU397HtN/ez7634d3Lgfd179C2vkLPbN1jBpyjRNmnLjZ0/BWshKZCWzNH5q3L8P+odFX/ygRV/8cM3jF6zcqgUrt1736+DfLVu5xuwSkAWykrUwH9aQZ88grF69uoYMGaIffvhBXbp00aOPPqojR45kOfb222/XmjVrVKFCBb3++ut6++239fjjj+u5555zGRcSEqLFixfr9ttv10svvaQ33nhDDzzwgEaOHPmv9RQrVkyrVq1SamqqHnjgAR09ejTbsd27d9f48eP1xx9/qH///lq3bp0+/fRTlShR4pq23dPTU8uWLdOhQ4fUv39/fffddxo8eLCGDBniHNOwYUNNnTpVhw4dUp8+fTRv3jyNGDFCrVu3vqbXyMo777yjxx9/XHPmzNELL7ygP//8U6tWrVJAQIDLuGeffVaJiYkaPny4nn32WX355ZcaOnSoy+UjAABAziMvkZcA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skdWAgAAuDleZr3woEGDtHHjRtWvX1933XWXHA6H+vbtq2PHjunAgQNq2rSp+vbta1Z5AAAApiIrAQAAZI+sBAAAcHNMO4PQ29tby5Yt07Rp01SyZEmVK1dOqampqlChgqZPn67PPvtMnp6eZpUHAABgKrISAABA9shKAAAAN8e0MwilS5d+6Nixozp27GhmGQAAAJZEVgIAAMgeWQkAAODGmdoglKSLFy/q+++/V2JioiQpIiJCVapU4SgvAAAAkZUAAACuhqwEAABwY0xtEE6fPl0DBgzQ4cOHZRiGpEtHf4WGhuq1115T165dzSwPAADAVGQlAACA7JGVAAAAbpxpDcJJkybp6aefVqVKlRQXF6cyZcpIknbt2qVJkybpySef1Pnz59WjRw+zSgQAADANWQkAACB7ZCUAAICb4zAyDrFys5IlS6pEiRJatWqV8uXL57LuwoULatiwoQ4ePKh9+/aZUR5yoaioKJ04l6bRH60xuxRc9say3WaXgCus7RdtdgmAZVWpGCWHpO3bt5tdihNZCbdaVFSUftn3p3zKdTC7FFyW/N04s0sAgGtCVoIdREVFyZC05Qfr/Du3u4LVe5tdAq5AdgWyZ8WsdC08zHrhQ4cOKTY2NlOIk6R8+fKpffv2+uuvv0yoDAAAwHxkJQAAgOyRlQAAAG6OaQ3CypUr69dff812/a+//qpKlSq5ryAAAAALISsBAABkj6wEAABwc0y7B+HYsWPVrFkzlSxZUt27d5efn58k6ezZs5o4caI+/PBDLV261KzyAAAATEVWAgAAyB5ZCQAA4Oa4rUFYoUKFTMs8PT31/PPP67///a/uuOMOSdIff/yhtLQ03X777erSpYt++OEHd5UIAABgGrISAABA9shKAAAAt5bbGoSFChWSw+FwWRYSEqLSpUu7LAsPD3dXSQAAAJZBVgIAAMgeWQkAAODWcluDcO3ate56KQAAgFyHrAQAAJA9shIAAMCt5WF2AQAAAAAAAAAAAADcx21nEGbnwoUL2rlzp44fP6709PRM6+vXr29CVQAAANZAVgIAAMgeWQkAAODGmNYgTE9P14ABAzR+/HidOXMm23EXL150Y1UAAADWQFYCAADIHlkJAADg5ph2idHXXntNo0aNUseOHTVz5kwZhqHXX39dEydOVIUKFVSxYkUtX77crPIAAABMRVYCAADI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";
function q4({ active: F }) {
  const [_, D] = K.useState("test_ood"), [o, j] = K.useState("all"), [q, G] = K.useState("F1_pasangan"), [z, Z] = K.useState(""), [M, T] = K.useState(10), [h, R] = K.useState("test_ood"), [ra, ua] = K.useState(12), [w, x] = K.useState("per_aspek"), [W, la] = K.useState(""), [E, X] = K.useState("Semua aspek"), [H, ga] = K.useState("test_id"), B = w === "per_aspek" ? _u : Y8, $ = [...new Set(B.map((p) => `${p.model} | ${p.data}`))], $a = $.includes(W) ? W : $[0], Da = B.filter((p) => `${p.model} | ${p.data}` === $a && p.uji === H && (w === "gabungan" || E === "Semua aspek" || p.aspek === E)), xa = ["Semua aspek", ...new Set(_u.map((p) => p.aspek))], Ea = K.useMemo(() => v0.filter((p) => (o === "all" || o === p.phase) && `${p.name} ${p.mode}`.toLowerCase().includes(z.toLowerCase().trim())).map((p) => ({ ...p, stats: _ === "test_id" ? p.idMetrics : p.oodMetrics })).sort((p, C) => C.stats[q] - p.stats[q]), [_, o, q, z]), fA = {
    studySize: `${b0.research_evaluations} evaluasi; ${b0.research_configurations} konfigurasi penelitian`,
    bestID: Wa(Math.max(...v0.map((p) => p.idMetrics.F1_pasangan))),
    bestOOD: Wa(Math.max(...v0.map((p) => p.oodMetrics.F1_pasangan))),
    evalChart: Ea.length ? Ea.slice(0, 10).map((p, C) => /* @__PURE__ */ r.jsxs("div", { className: "graph-row", title: p.name + " · " + p.mode, children: [
      /* @__PURE__ */ r.jsxs("span", { className: "name", children: [
        C + 1,
        ". ",
        p.name,
        " ",
        /* @__PURE__ */ r.jsx("small", { style: { color: "var(--muted)" }, children: p.phase })
      ] }),
      /* @__PURE__ */ r.jsx("div", { className: "mini-progress", children: /* @__PURE__ */ r.jsx("span", { style: { width: (100 * Number(p.stats[q])).toFixed(2) + "%" } }) }),
      /* @__PURE__ */ r.jsx("span", { className: "score", children: Wa(p.stats[q]) })
    ] }, p.id)) : /* @__PURE__ */ r.jsxs("div", { className: "result-empty", children: [
      /* @__PURE__ */ r.jsx("strong", { children: "Tidak ada model" }),
      /* @__PURE__ */ r.jsx("p", { children: "Ubah filter untuk menampilkan konfigurasi lain." })
    ] }),
    evalRows: Ea.slice(0, M).map((p) => /* @__PURE__ */ r.jsxs("tr", { children: [
      /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("strong", { children: p.name }) }),
      /* @__PURE__ */ r.jsx("td", { children: p.phase }),
      /* @__PURE__ */ r.jsx("td", { children: p.mode }),
      /* @__PURE__ */ r.jsxs("td", { children: [
        /* @__PURE__ */ r.jsx("strong", { children: Wa(p.stats.F1_pasangan) }),
        p.seedCount > 1 ? /* @__PURE__ */ r.jsxs("small", { style: { display: "block", color: "var(--muted)" }, children: [
          "± ",
          Wa((_ === "test_id" ? p.idStd : p.oodStd).F1_pasangan),
          " · n=",
          p.seedCount
        ] }) : null
      ] }),
      /* @__PURE__ */ r.jsx("td", { children: Wa(p.stats.presisi) }),
      /* @__PURE__ */ r.jsx("td", { children: Wa(p.stats.recall) })
    ] }, p.id)),
    evalCount: `Menampilkan ${Math.min(M, Ea.length)} dari ${Ea.length} konfigurasi · nilai rerata per run`,
    runArchive: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsxs("p", { className: "field-help", children: [
        Zs.length,
        " hasil evaluasi individual (termasuk pengulangan seed); pilih split dan fase melalui filter evaluasi di atas."
      ] }),
      /* @__PURE__ */ r.jsx("div", { className: "table-wrap", children: /* @__PURE__ */ r.jsxs("table", { className: "data-table", children: [
        /* @__PURE__ */ r.jsx("thead", { children: /* @__PURE__ */ r.jsxs("tr", { children: [
          /* @__PURE__ */ r.jsx("th", { children: "Model" }),
          /* @__PURE__ */ r.jsx("th", { children: "Augmentasi" }),
          /* @__PURE__ */ r.jsx("th", { children: "Seed" }),
          /* @__PURE__ */ r.jsx("th", { children: "Split" }),
          /* @__PURE__ */ r.jsx("th", { children: "F1 pasangan" }),
          /* @__PURE__ */ r.jsx("th", { children: "Presisi" }),
          /* @__PURE__ */ r.jsx("th", { children: "Recall" })
        ] }) }),
        /* @__PURE__ */ r.jsx("tbody", { children: Zs.filter((p) => p.uji === _ && (o === "all" || (p.aug.startsWith("gold+pseudo") || p.model.includes("+ semi-otomatis") ? "B" : "A") === o)).slice(0, ra).map((p, C) => /* @__PURE__ */ r.jsxs("tr", { children: [
          /* @__PURE__ */ r.jsx("td", { children: p.model }),
          /* @__PURE__ */ r.jsx("td", { children: p.aug }),
          /* @__PURE__ */ r.jsx("td", { children: p.seed }),
          /* @__PURE__ */ r.jsx("td", { children: p.uji }),
          /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("strong", { children: Wa(p.F1_pasangan) }) }),
          /* @__PURE__ */ r.jsx("td", { children: Wa(p.presisi) }),
          /* @__PURE__ */ r.jsx("td", { children: Wa(p.recall) })
        ] }, C)) })
      ] }) }),
      /* @__PURE__ */ r.jsxs("div", { className: "table-toolbar", style: { marginTop: 12 }, children: [
        /* @__PURE__ */ r.jsx("button", { type: "button", className: "outline-button", onClick: () => ua((p) => p + 24), children: "Tampilkan lebih banyak" }),
        /* @__PURE__ */ r.jsx("button", { type: "button", className: "outline-button", onClick: () => at("finsight_semua_run.csv", [["model", "aug", "uji", "seed", "F1_pasangan", "presisi", "recall", "F1_deteksi", "F1_sentimen", "akurasi"], ...Zs.map((p) => [p.model, p.aug, p.uji, p.seed, p.F1_pasangan, p.presisi, p.recall, p.F1_deteksi, p.F1_sentimen, p.akurasi])]), children: "Unduh seluruh 292 evaluasi" })
      ] })
    ] }),
    cmReport: /* @__PURE__ */ r.jsxs("div", { children: [
      /* @__PURE__ */ r.jsx("img", { src: h === "test_id" ? T4 : V4, alt: `Enam confusion matrix IndoBERT mean-pool EDA lengkap — ${h}`, style: { width: "100%", height: "auto", borderRadius: 8 }, loading: "lazy" }),
      /* @__PURE__ */ r.jsx("p", { className: "field-help", style: { marginTop: 10 }, children: "Matriks untuk IndoBERT mean-pool + EDA lengkap dari hasil penelitian folder 3, bukan matriks untuk seluruh konfigurasi." })
    ] }),
    researchReport: /* @__PURE__ */ r.jsxs("div", { className: "fs-report-workspace", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "fs-report-intro", children: [
        /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx("span", { className: "fs-kicker", children: "CLASSIFICATION REPORT" }),
          /* @__PURE__ */ r.jsx("h3", { children: "Laporan per kelas dan aspek" }),
          /* @__PURE__ */ r.jsx("p", { children: "Angka asli dari arsip penelitian Drive 3. Pilih jenis laporan, model, dan dataset uji." })
        ] }),
        /* @__PURE__ */ r.jsxs("span", { className: "fs-report-count", children: [
          Da.length,
          " baris"
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "fs-report-controls", children: [
        /* @__PURE__ */ r.jsxs("label", { className: "field", children: [
          "Jenis laporan",
          /* @__PURE__ */ r.jsxs("select", { value: w, onChange: (p) => {
            x(p.target.value), la("");
          }, children: [
            /* @__PURE__ */ r.jsx("option", { value: "per_aspek", children: "Per aspek (6 aspek)" }),
            /* @__PURE__ */ r.jsx("option", { value: "gabungan", children: "Gabungan (semua aspek)" })
          ] })
        ] }),
        /* @__PURE__ */ r.jsxs("label", { className: "field", children: [
          "Model tersedia",
          /* @__PURE__ */ r.jsx("select", { value: $a || "", onChange: (p) => la(p.target.value), children: $.map((p) => /* @__PURE__ */ r.jsx("option", { value: p, children: p }, p)) })
        ] }),
        /* @__PURE__ */ r.jsxs("label", { className: "field", children: [
          "Dataset uji",
          /* @__PURE__ */ r.jsxs("select", { value: H, onChange: (p) => ga(p.target.value), children: [
            /* @__PURE__ */ r.jsx("option", { value: "test_id", children: "In-Domain" }),
            /* @__PURE__ */ r.jsx("option", { value: "test_ood", children: "Out-of-Domain" })
          ] })
        ] }),
        w === "per_aspek" && /* @__PURE__ */ r.jsxs("label", { className: "field", children: [
          "Aspek",
          /* @__PURE__ */ r.jsx("select", { value: E, onChange: (p) => X(p.target.value), children: xa.map((p) => /* @__PURE__ */ r.jsx("option", { value: p, children: p }, p)) })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "fs-report-toolbar", children: [
        /* @__PURE__ */ r.jsx("span", { children: "Precision, recall, F1 dan support" }),
        /* @__PURE__ */ r.jsx("button", { type: "button", className: "outline-button", disabled: !Da.length, onClick: () => at(`finsight_classification_report_${w}_${H}.csv`, [[...Object.keys(Da[0] || {})], ...Da.map((p) => Object.values(p))]), children: "Unduh CSV terfilter" })
      ] }),
      Da.length ? /* @__PURE__ */ r.jsx("div", { className: "table-wrap fs-report-table", children: /* @__PURE__ */ r.jsxs("table", { className: "data-table", children: [
        /* @__PURE__ */ r.jsx("thead", { children: /* @__PURE__ */ r.jsxs("tr", { children: [
          w === "per_aspek" && /* @__PURE__ */ r.jsx("th", { children: "Aspek" }),
          /* @__PURE__ */ r.jsx("th", { children: "Kelas" }),
          /* @__PURE__ */ r.jsx("th", { children: "Precision" }),
          /* @__PURE__ */ r.jsx("th", { children: "Recall" }),
          /* @__PURE__ */ r.jsx("th", { children: "F1-score" }),
          /* @__PURE__ */ r.jsx("th", { children: "Support" })
        ] }) }),
        /* @__PURE__ */ r.jsx("tbody", { children: Da.map((p, C) => /* @__PURE__ */ r.jsxs("tr", { children: [
          w === "per_aspek" && /* @__PURE__ */ r.jsx("td", { children: p.aspek }),
          /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("strong", { children: p.kelas }) }),
          /* @__PURE__ */ r.jsx("td", { children: p.presisi == null ? "—" : Wa(p.presisi) }),
          /* @__PURE__ */ r.jsx("td", { children: p.recall == null ? "—" : Wa(p.recall) }),
          /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("strong", { children: p.F1 == null ? "—" : Wa(p.F1) }) }),
          /* @__PURE__ */ r.jsx("td", { children: uA(p.support) })
        ] }, C)) })
      ] }) }) : /* @__PURE__ */ r.jsx("div", { className: "fs-report-empty", children: "Belum tersedia classification report untuk kombinasi ini di folder penelitian." }),
      /* @__PURE__ */ r.jsx("p", { className: "field-help fs-report-note", children: "Laporan hanya ditampilkan untuk konfigurasi yang benar-benar memiliki file classification report di Drive 3. Angka ini tidak direkonstruksi dari metrik rata-rata atau bobot model inference." })
    ] }),
    phaseCompareRows: G8.map((p, C) => /* @__PURE__ */ r.jsxs("tr", { children: [
      /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("strong", { children: p[0] }) }),
      /* @__PURE__ */ r.jsx("td", { children: p[1] }),
      /* @__PURE__ */ r.jsx("td", { children: Wa(p[2]) }),
      /* @__PURE__ */ r.jsx("td", { children: Wa(p[3]) }),
      /* @__PURE__ */ r.jsxs("td", { style: { color: "var(--accent)", fontWeight: 700 }, children: [
        "+",
        Wa(p[4])
      ] })
    ] }, C))
  }, J = (p) => {
    p(), T(10);
  }, ba = {
    evaluation: { hidden: !F },
    evalSplit: { value: _, onChange: (p) => J(() => D(p.target.value)) },
    evalPhase: { value: o, onChange: (p) => J(() => j(p.target.value)) },
    evalMetric: { value: q, onChange: (p) => J(() => G(p.target.value)) },
    evalSearch: { value: z, onChange: (p) => J(() => Z(p.target.value)) },
    evalMore: { hidden: M >= Ea.length, onClick: () => T((p) => p + 10) },
    downloadEval: { onClick: () => at("finsight_evaluasi_rerata_" + _ + ".csv", [["model", "fase", "mode", "split", "n_run", "F1_pasangan_mean", "F1_pasangan_std", "presisi_mean", "recall_mean", "F1_deteksi_mean", "F1_sentimen_mean", "akurasi_mean"], ...Ea.map((p) => [p.name, p.phase, p.mode, _, p.seedCount, p.stats.F1_pasangan, (_ === "test_id" ? p.idStd : p.oodStd).F1_pasangan, p.stats.presisi, p.stats.recall, p.stats.F1_deteksi, p.stats.F1_sentimen, p.stats.akurasi])]) },
    cmSplit: { value: h, onChange: (p) => R(p.target.value) }
  };
  return /* @__PURE__ */ r.jsx(MA, { tree: N4, slots: fA, attributes: ba });
}
const X4 = "main", z4 = { className: "main-content view-page", id: "dataset", hidden: !0 }, D4 = [{ tag: "section", props: { className: "hero" }, children: [{ tag: "div", props: {}, children: [{ tag: "div", props: { className: "eyebrow" }, children: ["Research / Dataset Explorer"] }, { tag: "h1", props: {}, children: ["Eksplorasi Dataset"] }, { tag: "p", props: {}, children: ["Telusuri sebaran ulasan, sumber label, aspek, dan polaritas pada aplikasi keuangan."] }] }, { tag: "span", props: { className: "pill" }, children: [{ tag: "i", props: {}, children: [] }, "Agregat · Tanpa ulasan mentah"] }] }, { tag: "section", props: { className: "mod-grid four" }, children: [{ tag: "div", props: { className: "micro-kpi" }, children: [{ tag: "div", props: { className: "title" }, children: ["Ulasan dikumpulkan"] }, { tag: "strong", props: {}, children: ["100.000"] }, { tag: "span", props: { className: "hint" }, children: ["10 aplikasi"] }] }, { tag: "div", props: { className: "micro-kpi" }, children: [{ tag: "div", props: { className: "title" }, children: ["Ulasan bersih"] }, { tag: "strong", props: {}, children: ["68.549"] }, { tag: "span", props: { className: "hint" }, children: ["68,55% data awal"] }] }, { tag: "div", props: { className: "micro-kpi" }, children: [{ tag: "div", props: { className: "title" }, children: ["Gold label"] }, { tag: "strong", props: {}, children: ["1.098"] }, { tag: "span", props: { className: "hint" }, children: ["Label manual"] }] }, { tag: "div", props: { className: "micro-kpi" }, children: [{ tag: "div", props: { className: "title" }, children: ["Aplikasi OOD"] }, { tag: "strong", props: {}, children: ["02"] }, { tag: "span", props: { className: "hint" }, children: ["GoPay dan Livin by Mandiri"] }] }] }, { tag: "section", props: { className: "panel", style: { marginBottom: "14px" } }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Eksplorasi Terarah"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Sumber label manual dan model dipisahkan agar interpretasi tidak bias."] }] }, { tag: "button", props: { className: "outline-button", id: "downloadDataset" }, children: [{ tag: "svg", props: { className: "icon tiny" }, children: [{ tag: "use", props: { href: "#ic-download" }, children: [] }] }, "CSV"] }] }, { tag: "div", props: { className: "row-fields", style: { gridTemplateColumns: "repeat(3,minmax(0,1fr))", marginTop: "19px" }, id: "dataFilters" }, children: [{ tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "dataApp" }, children: ["Aplikasi"] }, { tag: "select", props: { id: "dataApp" }, children: [] }] }, { tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "dataSource" }, children: ["Sumber label"] }, { tag: "select", props: { id: "dataSource" }, children: [{ tag: "option", props: { value: "model" }, children: ["Prediksi model"] }, { tag: "option", props: { value: "manual" }, children: ["Anotasi manual"] }] }] }, { tag: "div", props: { className: "field" }, children: [{ tag: "label", props: { htmlFor: "dataClass" }, children: ["Kelas yang ditampilkan"] }, { tag: "select", props: { id: "dataClass" }, children: [{ tag: "option", props: { value: "mentioned" }, children: ["Hanya aspek dibahas"] }, { tag: "option", props: { value: "all" }, children: ["Termasuk tidak dibahas"] }] }] }] }] }, { tag: "section", props: { className: "mod-grid a35" }, children: [{ tag: "article", props: { className: "panel" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Komposisi Label"] }, { tag: "p", props: { className: "panel-subtitle", id: "datasetSummaryDesc" }, children: ["—"] }] }] }, { tag: "div", props: { id: "datasetSummary", className: "stack", style: { marginTop: "20px" } }, children: [] }, { tag: "div", props: { className: "panel-foot" }, children: ["Angka label bersifat ", { tag: "strong", props: {}, children: ["aspek × kelas"] }, ", bukan jumlah ulasan unik. Satu ulasan memiliki enam label aspek."] }] }, { tag: "article", props: { className: "panel" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Sebaran Enam Aspek"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Distribusi tiap aspek berdasarkan filter yang dipilih."] }] }] }, { tag: "div", props: { className: "category-key", style: { margin: "15px 0 10px" } }, children: [{ tag: "span", props: {}, children: [{ tag: "i", props: { style: { background: "#ec8060" } }, children: [] }, "Negatif"] }, { tag: "span", props: {}, children: [{ tag: "i", props: { style: { background: "#baaa92" } }, children: [] }, "Netral"] }, { tag: "span", props: {}, children: [{ tag: "i", props: { style: { background: "#5d7280" } }, children: [] }, "Positif"] }, { tag: "span", props: { id: "legendNot" }, children: [{ tag: "i", props: { style: { background: "#dededb" } }, children: [] }, "Tidak dibahas"] }] }, { tag: "div", props: { id: "datasetBars" }, children: [] }, { tag: "div", props: { className: "chart-note" }, children: ["Panjang tiap baris relatif terhadap total label pada aspek terpilih; tooltip menampilkan angka aktual."] }] }] }, { tag: "section", props: { className: "mod-grid a35" }, children: [{ tag: "article", props: { className: "panel" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Aplikasi dan Kelompok Uji"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Ulasan bersih dari sepuluh aplikasi."] }] }] }, { tag: "div", props: { id: "datasetApps", style: { marginTop: "19px" } }, children: [] }] }, { tag: "article", props: { className: "panel" }, children: [{ tag: "div", props: { className: "panel-head" }, children: [{ tag: "div", props: {}, children: [{ tag: "h2", props: { className: "panel-title" }, children: ["Tabel Label per Aspek"] }, { tag: "p", props: { className: "panel-subtitle" }, children: ["Jumlah masing-masing kelas pada subset data."] }] }] }, { tag: "div", props: { className: "table-wrap" }, children: [{ tag: "table", props: { className: "data-table" }, children: [{ tag: "thead", props: {}, children: [{ tag: "tr", props: {}, children: [{ tag: "th", props: {}, children: ["Aspek"] }, { tag: "th", props: {}, children: ["Tidak dibahas"] }, { tag: "th", props: {}, children: ["Negatif"] }, { tag: "th", props: {}, children: ["Netral"] }, { tag: "th", props: {}, children: ["Positif"] }] }] }, { tag: "tbody", props: { id: "datasetRows" }, children: [] }] }] }, { tag: "div", props: { className: "panel-foot" }, children: ["Berdasarkan ", { tag: "code", props: {}, children: ["distribusi.csv"] }, " dan ", { tag: "code", props: {}, children: ["ulasan_per_aplikasi.csv"] }, "; tidak menampilkan identitas pengguna."] }] }] }, { tag: "footer", props: { className: "footer page-footer" }, children: [{ tag: "span", props: {}, children: ["FinSight · Data Explorer"] }, { tag: "span", props: {}, children: ["Distribusi model dan anotasi manusia tidak digabung tanpa label."] }] }], j4 = {
  tag: X4,
  props: z4,
  children: D4
};
function E4({ active: F }) {
  const [_, D] = K.useState("all"), [o, j] = K.useState("model"), [q, G] = K.useState("mentioned"), z = _ === "all" ? ml : [ml[Number(_)]], Z = o === "manual" ? 1 : 2, M = Se.map((x, W) => [0, 1, 2, 3].map((la) => z.reduce((E, X) => E + X[Z][W][la], 0))), T = [0, 1, 2, 3].map((x) => M.reduce((W, la) => W + la[x], 0)), h = q === "mentioned", R = (h ? T.slice(1) : T).reduce((x, W) => x + W, 0), ra = [["Negatif", 1, "#ec8060"], ["Netral", 2, "#baaa92"], ["Positif", 3, "#5d7280"], ...h ? [] : [["Tidak dibahas", 0, "#bcbdb9"]]], ua = {
    dataApp: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("option", { value: "all", children: "Semua aplikasi (10)" }),
      ml.map((x, W) => /* @__PURE__ */ r.jsx("option", { value: String(W), children: x[0] }, x[0]))
    ] }),
    datasetSummaryDesc: `${_ === "all" ? "10 aplikasi" : ml[+_][0]} · ${o === "manual" ? "label manual" : "prediksi model"}`,
    datasetSummary: /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
      /* @__PURE__ */ r.jsx("div", { style: { fontSize: 36, letterSpacing: "-.06em", fontWeight: 760 }, children: uA(R) }),
      /* @__PURE__ */ r.jsxs("p", { className: "field-help", style: { margin: "-7px 0 8px" }, children: [
        "Total label aspek ",
        h ? "yang dibahas" : "termasuk tidak dibahas"
      ] }),
      ra.map(([x, W, la]) => /* @__PURE__ */ r.jsxs("div", { className: "graph-row", children: [
        /* @__PURE__ */ r.jsx("span", { className: "name", children: x }),
        /* @__PURE__ */ r.jsx("div", { className: "mini-progress", children: /* @__PURE__ */ r.jsx("span", { style: { width: (R ? T[W] / R * 100 : 0) + "%", background: la } }) }),
        /* @__PURE__ */ r.jsx("span", { className: "score", children: uA(T[W]) })
      ] }, x))
    ] }),
    datasetBars: M.map((x, W) => {
      const la = h ? [1, 2, 3] : [0, 1, 2, 3], E = la.reduce((H, ga) => H + x[ga], 0), X = ["not", "neg", "neu", "pos"];
      return /* @__PURE__ */ r.jsxs("div", { className: "stacked-row", children: [
        /* @__PURE__ */ r.jsx("span", { className: "name", children: Nt[W] }),
        /* @__PURE__ */ r.jsx("div", { className: "stacked", title: `${Nt[W]}: ${la.map((H) => `${X[H]} ${x[H]}`).join(", ")}`, children: la.map((H) => /* @__PURE__ */ r.jsx("span", { className: X[H], style: { width: (E ? x[H] / E * 100 : 0) + "%" } }, H)) }),
        /* @__PURE__ */ r.jsx("span", { className: "total", children: uA(E) })
      ] }, Se[W]);
    }),
    datasetRows: M.map((x, W) => /* @__PURE__ */ r.jsxs("tr", { children: [
      /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("strong", { children: Nt[W] }) }),
      x.map((la, E) => /* @__PURE__ */ r.jsx("td", { children: uA(la) }, E))
    ] }, Se[W])),
    datasetApps: Vu.map(([x, W, la]) => /* @__PURE__ */ r.jsxs("div", { className: "graph-row", children: [
      /* @__PURE__ */ r.jsxs("span", { className: "name", children: [
        x,
        " ",
        /* @__PURE__ */ r.jsx("small", { style: { color: "var(--muted)" }, children: la.toUpperCase() })
      ] }),
      /* @__PURE__ */ r.jsx("div", { className: "mini-progress", children: /* @__PURE__ */ r.jsx("span", { style: { width: W / 8430 * 100 + "%", background: la === "ood" ? "var(--accent)" : "#53534e" } }) }),
      /* @__PURE__ */ r.jsx("span", { className: "score", children: uA(W) })
    ] }, x))
  }, w = {
    dataset: { hidden: !F },
    dataApp: { value: _, onChange: (x) => D(x.target.value) },
    dataSource: { value: o, onChange: (x) => j(x.target.value) },
    dataClass: { value: q, onChange: (x) => G(x.target.value) },
    legendNot: { hidden: h },
    downloadDataset: { onClick: () => at("finsight_distribusi_" + o + ".csv", [["aspek", "tidak_dibahas", "negatif", "netral", "positif"], ...M.map((x, W) => [Nt[W], ...x])]) }
  };
  return /* @__PURE__ */ r.jsx(MA, { tree: j4, slots: ua, attributes: w });
}
const L4 = "main", R4 = { className: "main-content view-page", id: "methodology", hidden: !0 }, Z4 = /* @__PURE__ */ JSON.parse('[{"tag":"section","props":{"className":"hero"},"children":[{"tag":"div","props":{},"children":[{"tag":"div","props":{"className":"eyebrow"},"children":["Research / Methodology"]},{"tag":"h1","props":{},"children":["Metodologi Penelitian"]},{"tag":"p","props":{},"children":["Dari scraping hingga evaluasi dan inferensi pada enam aspek aplikasi keuangan."]}]},{"tag":"span","props":{"className":"pill"},"children":[{"tag":"i","props":{},"children":[]},"ABSA · 44 konfigurasi penelitian"]}]},{"tag":"section","props":{"className":"mod-grid a35"},"children":[{"tag":"article","props":{"className":"panel"},"children":[{"tag":"div","props":{"className":"panel-head"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Pipeline Penelitian"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["Alur eksperimen sesuai implementasi FinSight."]}]}]},{"tag":"div","props":{"className":"timeline"},"children":[{"tag":"div","props":{"className":"timeline-step"},"children":[{"tag":"span","props":{"className":"badge-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-data"},"children":[]}]}]},{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["Pengumpulan ulasan"]},{"tag":"p","props":{},"children":["Scraping sepuluh aplikasi keuangan digital Indonesia."]}]},{"tag":"span","props":{"className":"right"},"children":["100.000"]}]},{"tag":"div","props":{"className":"timeline-step"},"children":[{"tag":"span","props":{"className":"badge-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-filter"},"children":[]}]}]},{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["Cleaning dan normalisasi"]},{"tag":"p","props":{},"children":["Pembersihan data, pemrosesan teks dan penghapusan duplikasi."]}]},{"tag":"span","props":{"className":"right"},"children":["68.549"]}]},{"tag":"div","props":{"className":"timeline-step"},"children":[{"tag":"span","props":{"className":"badge-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-check"},"children":[]}]}]},{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["Anotasi gold"]},{"tag":"p","props":{},"children":["Label manual aspek dan sentimen, dengan pembagian train dan test."]}]},{"tag":"span","props":{"className":"right"},"children":["1.098"]}]},{"tag":"div","props":{"className":"timeline-step"},"children":[{"tag":"span","props":{"className":"badge-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-spark"},"children":[]}]}]},{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["Pelatihan dan pseudo-label"]},{"tag":"p","props":{},"children":["Fase A menggunakan data gold; Fase B memanfaatkan gold dan pseudo-label."]}]},{"tag":"span","props":{"className":"right"},"children":["36 model inferensi"]}]},{"tag":"div","props":{"className":"timeline-step"},"children":[{"tag":"span","props":{"className":"badge-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-chart"},"children":[]}]}]},{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["Evaluasi ID/OOD"]},{"tag":"p","props":{},"children":["Performa F1 pasangan, presisi, recall, dan confusion matrix."]}]},{"tag":"span","props":{"className":"right"},"children":["2 split"]}]},{"tag":"div","props":{"className":"timeline-step"},"children":[{"tag":"span","props":{"className":"badge-icon"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-arrow"},"children":[]}]}]},{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["Inferensi dan deployment"]},{"tag":"p","props":{},"children":["Artefak model tersimpan pada repository privat dan dimuat sesuai pilihan."]}]},{"tag":"span","props":{"className":"right"},"children":["6 × 4"]}]}]}]},{"tag":"article","props":{"className":"panel"},"children":[{"tag":"div","props":{"className":"panel-head"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Desain Eksperimen"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["Perbedaan dua fase pada studi ABSA ini."]}]}]},{"tag":"div","props":{"className":"stack","style":{"marginTop":"17px"}},"children":[{"tag":"div","props":{"className":"phase-box"},"children":[{"tag":"div","props":{"className":"phase-label"},"children":["Fase A / Supervised"]},{"tag":"h3","props":{},"children":["Gold label"]},{"tag":"p","props":{},"children":["Model dilatih menggunakan label gold. Dibandingkan pada data uji In-Domain dan Out-of-Domain."]}]},{"tag":"div","props":{"className":"phase-box"},"children":[{"tag":"div","props":{"className":"phase-label"},"children":["Fase B / Semi-supervised"]},{"tag":"h3","props":{},"children":["Gold + pseudo-label"]},{"tag":"p","props":{},"children":["Menambah data pseudo-label ke proses pelatihan dengan variasi konfigurasi dan augmentasi tertentu."]}]},{"tag":"div","props":{"className":"status-note"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-info"},"children":[]}]},{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["F1 pasangan"]}," merupakan metrik utama kecocokan aspek sekaligus polaritas. Akurasi saja bisa menyesatkan ketika kelas tidak dibahas mendominasi."]}]}]}]}]},{"tag":"section","props":{"className":"mod-grid a35"},"children":[{"tag":"article","props":{"className":"panel"},"children":[{"tag":"div","props":{"className":"panel-head"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Enam Aspek ABSA"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["Satu ulasan memiliki enam target klasifikasi."]}]}]},{"tag":"div","props":{"className":"aspects-mini","id":"methodAspectCards","style":{"marginTop":"18px"}},"children":[]},{"tag":"div","props":{"className":"panel-foot"},"children":["Setiap aspek memiliki kelas 0: Tidak dibahas; 1: Negatif; 2: Netral; 3: Positif."]}]},{"tag":"article","props":{"className":"panel"},"children":[{"tag":"div","props":{"className":"panel-head"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Registry Konfigurasi"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["44 konfigurasi penelitian yang tercatat di manifest penelitian."]}]},{"tag":"div","props":{"className":"field","style":{"minWidth":"150px"}},"children":[{"tag":"select","props":{"id":"methodFamily","aria-label":"Filter family model"},"children":[{"tag":"option","props":{"value":"all"},"children":["Semua keluarga"]},{"tag":"option","props":{"value":"majority"},"children":["Majority"]},{"tag":"option","props":{"value":"lr"},"children":["LogReg"]},{"tag":"option","props":{"value":"dt"},"children":["Decision Tree"]},{"tag":"option","props":{"value":"lstm"},"children":["BiLSTM"]},{"tag":"option","props":{"value":"bert"},"children":["Transformer"]}]}]}]},{"tag":"div","props":{"className":"table-wrap"},"children":[{"tag":"table","props":{"className":"data-table"},"children":[{"tag":"thead","props":{},"children":[{"tag":"tr","props":{},"children":[{"tag":"th","props":{},"children":["Model"]},{"tag":"th","props":{},"children":["Fase"]},{"tag":"th","props":{},"children":["Mode"]},{"tag":"th","props":{},"children":["ID artefak"]}]}]},{"tag":"tbody","props":{"id":"methodModels"},"children":[]}]}]},{"tag":"div","props":{"className":"table-toolbar"},"children":[{"tag":"p","props":{"id":"methodCount"},"children":["—"]},{"tag":"button","props":{"className":"button-quiet","id":"methodMore"},"children":["Lihat lebih banyak"]}]}]}]},{"tag":"section","props":{"className":"mod-grid a35"},"children":[{"tag":"article","props":{"className":"panel"},"children":[{"tag":"div","props":{"className":"panel-head"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Pembagian Data"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["Ringkasan dari data scraping dan gold label."]}]}]},{"tag":"div","props":{"className":"definition"},"children":[{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["100.000 ulasan"]},{"tag":"span","props":{},"children":["Dataset awal dari proses pengumpulan."]}]},{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["68.549 ulasan"]},{"tag":"span","props":{},"children":["Dataset setelah proses cleaning."]}]},{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["176 uji ID"]},{"tag":"span","props":{},"children":["Uji pada aplikasi yang digunakan untuk pengembangan."]}]},{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["119 uji OOD"]},{"tag":"span","props":{},"children":["Uji pada aplikasi baru yang tidak digunakan saat pelatihan."]}]}]}]},{"tag":"article","props":{"className":"panel"},"children":[{"tag":"div","props":{"className":"panel-head"},"children":[{"tag":"div","props":{},"children":[{"tag":"h2","props":{"className":"panel-title"},"children":["Sumber dan Validasi"]},{"tag":"p","props":{"className":"panel-subtitle"},"children":["Referensi kode dan artefak penelitian."]}]}]},{"tag":"p","props":{"className":"doc-intro"},"children":["Metrik dashboard dan confusion matrix bersumber dari ekspor hasil penelitian. Hasil penelitian dan pilihan model inferensi tersedia di modul terpisah."]},{"tag":"div","props":{"className":"stack","style":{"marginTop":"15px"}},"children":[{"tag":"a","props":{"className":"button-quiet","href":"https://github.com/Snatrboy/Finsight-2.0","target":"_blank","rel":"noopener noreferrer"},"children":["Buka repository penelitian ",{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-arrow"},"children":[]}]}]},{"tag":"div","props":{"className":"status-note"},"children":[{"tag":"svg","props":{"className":"icon small"},"children":[{"tag":"use","props":{"href":"#ic-check"},"children":[]}]},{"tag":"div","props":{},"children":[{"tag":"strong","props":{},"children":["Model dan dataset mentah tidak disertakan."]}," Aplikasi menampilkan hasil agregat, metrik eksperimen, serta metadata konfigurasi. Data mentah tidak dipublikasikan melalui dashboard."]}]}]}]}]},{"tag":"footer","props":{"className":"footer page-footer"},"children":[{"tag":"span","props":{},"children":["FinSight · Research Methodology"]},{"tag":"span","props":{},"children":["Desain menyajikan dokumen penelitian, bukan melatih ulang model."]}]}]'), C4 = {
  tag: L4,
  props: R4,
  children: Z4
};
function U4({ active: F }) {
  const [_, D] = K.useState("all"), [o, j] = K.useState(10), q = v0.filter((Z) => _ === "all" || (_ === "bert" ? ["bert", "indolem"].includes(Z.family) : Z.family === _)), G = {
    methodAspectCards: Nt.map((Z, M) => /* @__PURE__ */ r.jsxs("div", { className: "aspect-mini", children: [
      /* @__PURE__ */ r.jsx("span", { className: "num", children: String(M + 1).padStart(2, "0") }),
      /* @__PURE__ */ r.jsx("span", { children: Z })
    ] }, Z)),
    methodModels: q.slice(0, o).map((Z) => /* @__PURE__ */ r.jsxs("tr", { children: [
      /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("strong", { children: Z.name }) }),
      /* @__PURE__ */ r.jsx("td", { children: Z.phase }),
      /* @__PURE__ */ r.jsx("td", { children: Z.mode }),
      /* @__PURE__ */ r.jsx("td", { children: /* @__PURE__ */ r.jsx("code", { style: { fontSize: 10 }, children: Z.id }) })
    ] }, Z.id)),
    methodCount: `${Math.min(o, q.length)} dari ${q.length} konfigurasi`
  }, z = {
    methodology: { hidden: !F },
    methodFamily: { value: _, onChange: (Z) => {
      D(Z.target.value), j(10);
    } },
    methodMore: { hidden: o >= q.length, onClick: () => j((Z) => Z + 10) }
  };
  return /* @__PURE__ */ r.jsx(MA, { tree: C4, slots: G, attributes: z });
}
const ju = ["overview", "prediction", "batch", "evaluation", "dataset", "methodology"], x4 = { overview: "Overview", prediction: "Prediksi Langsung", batch: "Prediksi Batch", evaluation: "Evaluasi Model", dataset: "Eksplorasi Dataset", methodology: "Metodologi" }, Nu = () => {
  const F = window.location.hash.replace(/^#/, "");
  return ju.includes(F) ? F : "overview";
};
function B4() {
  const [F, _] = K.useState(Nu), [D, o] = K.useState(() => {
    try {
      return window.localStorage.getItem("finsight.theme") === "dark";
    } catch {
      return !1;
    }
  }), [j, q] = K.useState(""), [G, z] = K.useState(!1), [Z, M] = K.useState(""), T = K.useRef(null), h = K.useCallback((X) => q(X), []);
  K.useEffect(() => {
    if (!j) return;
    const X = setTimeout(() => q(""), 3600);
    return () => clearTimeout(X);
  }, [j]), K.useEffect(() => {
    try {
      window.localStorage.setItem("finsight.theme", D ? "dark" : "light");
    } catch {
    }
  }, [D]), K.useEffect(() => {
    const X = () => _(Nu());
    return window.addEventListener("hashchange", X), () => window.removeEventListener("hashchange", X);
  }, []), K.useEffect(() => {
    document.title = `FinSight — ${x4[F]}`, window.scrollTo({ top: 0, behavior: "instant" });
  }, [F]), K.useEffect(() => {
    G && T.current?.focus();
  }, [G]), K.useEffect(() => {
    const X = (H) => {
      H.key === "Escape" && z(!1), (H.ctrlKey || H.metaKey) && H.key.toLowerCase() === "k" && (H.preventDefault(), z(!0));
    };
    return window.addEventListener("keydown", X), () => window.removeEventListener("keydown", X);
  }, []);
  function R(X) {
    ju.includes(X) && (z(!1), _(X), window.location.hash !== "#" + X && (window.location.hash = X));
  }
  const ra = () => o((X) => !X), ua = Z.trim().toLocaleLowerCase("id"), w = ua ? [
    ...qu.filter((X) => X.name.toLocaleLowerCase("id").includes(ua)).map((X) => ({ key: "a" + X.name, name: X.name, meta: `Aplikasi ${X.group.toUpperCase()}`, value: uA(X.count), page: "dataset" })),
    ...Xu.ood.filter((X) => X.name.toLocaleLowerCase("id").includes(ua)).map((X) => ({ key: "m" + X.id, name: X.name, meta: `Fase ${X.phase}`, value: Wa(X.stats.F1_pasangan), page: "evaluation" }))
  ] : [], x = {
    openSearch: { onClick: () => {
      M(""), z(!0);
    } },
    openHelp: { onClick: () => h("FinSight 2.0 menggunakan data penelitian asli. Prediksi menggunakan Python di Streamlit; akses Hugging Face harus dikonfigurasi.") },
    sidebarHelp: { onClick: () => h("Label manual dan prediksi model ditampilkan terpisah. Lihat halaman Methodology.") },
    mobileTopTheme: { onClick: ra },
    themeButton: { onClick: ra },
    mobileTheme: { onClick: ra },
    themeIcon: { children: null },
    searchOverlay: { className: `search-overlay ${G ? "open" : ""}`, onClick: (X) => {
      X.target === X.currentTarget && z(!1);
    } },
    searchInput: { ref: T, value: Z, onChange: (X) => M(X.target.value) },
    closeSearch: { onClick: () => z(!1) },
    toast: { className: `toast ${j ? "show" : ""}` }
  }, W = {
    toast: j,
    searchResults: ua ? w.length ? w.map((X) => /* @__PURE__ */ r.jsxs("button", { className: "search-result", onClick: () => R(X.page), children: [
      /* @__PURE__ */ r.jsxs("span", { children: [
        X.name,
        " ",
        /* @__PURE__ */ r.jsxs("small", { style: { color: "var(--muted)" }, children: [
          "· ",
          X.meta
        ] })
      ] }),
      /* @__PURE__ */ r.jsx("b", { children: X.value })
    ] }, X.key)) : /* @__PURE__ */ r.jsx("div", { className: "search-hint", children: "Tidak ada kecocokan pada data yang tersedia." }) : /* @__PURE__ */ r.jsx("div", { className: "search-hint", children: "Ketik nama aplikasi atau model untuk mencari pada data FinSight." }),
    themeIcon: /* @__PURE__ */ r.jsx("use", { href: D ? "#ic-moon" : "#ic-sun" }),
    mobileTopThemeIcon: /* @__PURE__ */ r.jsx("use", { href: D ? "#ic-moon" : "#ic-sun" })
  }, E = { attributes: x, slots: W, decorate: (X, H) => {
    const ga = X.props?.["data-view"];
    ga && (H.className = [(H.className || "").replace(/\bactive\b/g, "").trim(), ga === F ? "active" : ""].filter(Boolean).join(" "), ga === F ? H["aria-current"] = "page" : delete H["aria-current"], H.onClick = () => R(ga));
    const B = X.props?.["data-upcoming"];
    return B && (H.onClick = () => h(`${B} belum tersedia pada aplikasi ini.`)), X.tag === "a" && X.props?.href === "#overview" && (H.onClick = ($) => {
      $.preventDefault(), R("overview");
    }), H;
  } };
  return /* @__PURE__ */ r.jsxs("div", { className: `fs-surface${D ? " dark" : ""}`, children: [
    /* @__PURE__ */ r.jsx(MA, { tree: F0.sprite }),
    /* @__PURE__ */ r.jsxs("div", { className: "workspace", children: [
      /* @__PURE__ */ r.jsx(MA, { tree: F0.header, ...E }),
      /* @__PURE__ */ r.jsxs("div", { className: "body-layout", children: [
        /* @__PURE__ */ r.jsx(MA, { tree: F0.rail, ...E }),
        /* @__PURE__ */ r.jsx(l4, { active: F === "overview" }),
        /* @__PURE__ */ r.jsx(f4, { active: F === "prediction", notify: h }),
        /* @__PURE__ */ r.jsx(k4, { active: F === "batch", notify: h }),
        /* @__PURE__ */ r.jsx(q4, { active: F === "evaluation" }),
        /* @__PURE__ */ r.jsx(E4, { active: F === "dataset" }),
        /* @__PURE__ */ r.jsx(U4, { active: F === "methodology" })
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(MA, { tree: F0.mobileActions, ...E }),
    /* @__PURE__ */ r.jsx(MA, { tree: F0.toast, ...E }),
    /* @__PURE__ */ r.jsx(MA, { tree: F0.searchOverlay, ...E })
  ] });
}
function O4({ bridge: F = null }) {
  return /* @__PURE__ */ r.jsx(zu.Provider, { value: F, children: /* @__PURE__ */ r.jsx(B4, {}) });
}
const Pn = /* @__PURE__ */ new WeakMap();
let M4 = 0;
function W4() {
  return {
    mode: "streamlit",
    models: [],
    maxBatch: 20,
    access: !1,
    queue: /* @__PURE__ */ new Map(),
    trigger: null,
    predictReview(F, _) {
      return this.send("predict", F, { text: _ });
    },
    predictBatch(F, _) {
      return this.send("batch", F, { texts: _ });
    },
    checkAccess(F) {
      return this.send("check_access", F, {});
    },
    send(F, _, D) {
      const o = `fs-${Date.now().toString(36)}-${++M4}`;
      return new Promise((j, q) => {
        this.queue.set(o, { resolve: j, reject: q });
        try {
          if (typeof this.trigger != "function") throw new Error("Koneksi komponen ke Streamlit belum siap. Muat ulang halaman.");
          this.trigger("action", { id: o, type: F, model_id: _, ...D });
        } catch (G) {
          this.queue.delete(o), q(G);
        }
      });
    },
    receive(F, _) {
      this.trigger = _, this.models = Array.isArray(F?.models) ? F.models : [], this.maxBatch = Number(F?.max_batch) || 20, this.access = !!F?.model_access_configured;
      const D = F?.response;
      if (D && this.queue.has(D.id)) {
        const o = this.queue.get(D.id);
        this.queue.delete(D.id), D.ok ? o.resolve(D.payload) : o.reject(new Error(D.error || "Inferensi belum berhasil."));
      }
    },
    close() {
      for (const F of this.queue.values()) F.reject(new Error("Halaman dimuat ulang sebelum permintaan selesai."));
      this.queue.clear();
    }
  };
}
function Q4({ parentElement: F, data: _, setTriggerValue: D }) {
  const o = F.querySelector("#finsight-root");
  if (!o) throw new Error("Root React FinSight tidak ditemukan");
  let j = Pn.get(F);
  if (!j) {
    const q = W4();
    j = { root: x8.createRoot(o), bridge: q }, Pn.set(F, j);
  }
  return j.bridge.receive(_, D), j.root.render(/* @__PURE__ */ r.jsx(O4, { bridge: j.bridge })), () => {
    const q = Pn.get(F);
    q && (q.bridge.close(), q.root.unmount(), Pn.delete(F));
  };
}
export {
  Q4 as default
};
